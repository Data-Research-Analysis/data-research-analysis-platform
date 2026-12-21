import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getAppDataSource } from '../datasources/PostgresDS.js';
import { GeminiService, IRunWithToolsEvent } from './GeminiService.js';
import { AICallTrackerService, AI_FEATURE_KEYS } from './AICallTrackerService.js';
import { SkillRegistryService, ISkillPack } from './SkillRegistryService.js';
import { SkillToolRegistry, ISkillToolContext } from './SkillToolRegistry.js';
import { PaidMediaPlanService } from './PaidMediaPlanService.js';
import { PlanStateService } from './PlanStateService.js';
import { PlanArtifactService, ICreateArtifactInput } from './PlanArtifactService.js';
import { PlanEventService } from './PlanEventService.js';
import { ProductAnalyticsService } from './ProductAnalyticsService.js';
import { NotificationHelperService } from './NotificationHelperService.js';
import { DRAPaidMediaPlanMessage } from '../models/DRAPaidMediaPlanMessage.js';
import { DRAPaidMediaPlanStep } from '../models/DRAPaidMediaPlanStep.js';
import { PlanArtifactKind } from '../types/IPaidMediaPlan.js';
import { isClarificationOnlyText } from '../utils/planOutputValidation.js';
import { CreditWalletService } from './CreditWalletService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const REPO_ROOT = join(__dirname, '..', '..', '..');
const { resolveSkillsRoot } = await import('./SkillRegistryService.js');
const SKILLS_BASE = resolveSkillsRoot();
const GUARDRAILS_FILE = join(SKILLS_BASE, '_shared', 'guardrails.md');
const TOOLS_FILE = join(SKILLS_BASE, '_shared', 'tools.md');

export interface IRunStepOptions {
    trigger: 'user' | 'auto';
    userId: number;
    /**
     * Start the step with a clean conversation instead of replaying its
     * persisted history. Used for user-initiated reruns: replaying the old
     * turn makes the model see "deliverable already saved" and refuse to
     * regenerate it.
     */
    fresh?: boolean;
}

export interface IRunStepResult {
    stepKey: string;
    status: 'completed' | 'waiting_for_input' | 'failed' | 'skipped';
    pausedAtGate: boolean;
    nextStepKey: string | null;
    error?: string;
}

export class GatePauseError extends Error {}

export class SkillRunnerService {
    private static instance: SkillRunnerService;

    private constructor() {}

    public static getInstance(): SkillRunnerService {
        if (!SkillRunnerService.instance) {
            SkillRunnerService.instance = new SkillRunnerService();
        }
        return SkillRunnerService.instance;
    }

    public static resetInstance(): void {
        SkillRunnerService.instance = null as any;
    }

    private readSharedFile(file: string): string {
        try {
            return readFileSync(file, 'utf-8');
        } catch {
            return '';
        }
    }

    private skillRegistry(): SkillRegistryService {
        return SkillRegistryService.getInstance();
    }

    // ===== Public entry points =====

    /**
     * Executes exactly one step. Continuation of the chain (next pending step,
     * retries, completion) is the job of the PlanExecutionEngine, which
     * re-enqueues the plan after every step. This keeps the 17-step run durable:
     * each step re-reads fresh DB state, so the loop survives page navigation and
     * backend restarts.
     */
    public async run(planId: number, stepKey: string, options: IRunStepOptions): Promise<IRunStepResult> {
        const service = PaidMediaPlanService.getInstance();
        const step = await service.getStep(planId, stepKey);
        if (step.status === 'running') {
            return { stepKey, status: 'failed', pausedAtGate: false, nextStepKey: null, error: 'Step is already running' };
        }
        return this.executeStep(planId, stepKey, options.trigger, planId, options.fresh === true);
    }

    public async autoApproveGate(planId: number, stepKey: string): Promise<IRunStepResult> {
        const service = PaidMediaPlanService.getInstance();
        const step = await service.getStep(planId, stepKey);

        if (step.status !== 'waiting_for_input') {
            throw new Error(`Step ${stepKey} is not waiting for input`);
        }

        const plan = await service.get(planId);
        const note = 'Auto-approved — basic mode runs without questions.';
        await service.addMessage(planId, step.id, 'user', note, { gateId: step.gate?.id ?? null });

        const answeredGate = step.gate
            ? { ...step.gate, answered: true, answer: 'auto-approved (basic mode)', answeredAt: new Date().toISOString() }
            : null;

        await PlanEventService.getInstance().record({
            planId,
            stepId: step.id,
            eventType: 'plan_gate_answered',
            message: 'Gate auto-approved (basic mode)',
            data: { gateId: step.gate?.id ?? null },
            socketEvent: 'plan:updated',
            socketData: { planId, stepKey, status: 'running' },
        });

        await service.updateStep(planId, stepKey, {
            status: 'running',
            startedAt: new Date(),
            gate: answeredGate,
        });

        return this.executeStep(planId, stepKey, 'user', planId);
    }

    public async resume(planId: number, stepKey: string, answer: string, options?: { persistMessage?: boolean }): Promise<IRunStepResult> {
        const service = PaidMediaPlanService.getInstance();
        const step = await service.getStep(planId, stepKey);

        if (step.status !== 'waiting_for_input') {
            throw new Error(`Step ${stepKey} is not waiting for input`);
        }

        const plan = await service.get(planId);
        // Callers that already persisted the user message (so it is visible
        // immediately, before an async resume finishes) can opt out here and
        // avoid duplicating the row.
        if (options?.persistMessage !== false) {
            await service.addMessage(planId, step.id, 'user', answer, { gateId: step.gate?.id ?? null });
        }
        // Gate answers are client-supplied facts: make them visible to every
        // current and future step via plan state.
        await service.addUserNote(planId, answer, 'gate_answer');

        const answeredGate = step.gate
            ? { ...step.gate, answered: true, answer, answeredAt: new Date().toISOString() }
            : null;

        await PlanEventService.getInstance().record({
            planId,
            stepId: step.id,
            eventType: 'plan_gate_answered',
            message: `Gate answered: ${answer}`,
            data: { gateId: step.gate?.id ?? null },
            socketEvent: 'plan:updated',
            socketData: { planId, stepKey, status: 'running' },
        });

        await service.updateStep(planId, stepKey, {
            status: 'running',
            startedAt: new Date(),
            gate: answeredGate,
        });

        const result = await this.executeStep(planId, stepKey, 'user', planId);
        await ProductAnalyticsService.getInstance().record({
            eventName: 'plan_gate_answered',
            userId: plan.createdBy,
            projectId: plan.projectId,
            organizationId: plan.organizationId,
            workspaceId: plan.workspaceId,
            planId,
        });

        return result;
    }

    public async skip(planId: number, stepKey: string, reason?: string): Promise<IRunStepResult> {
        const service = PaidMediaPlanService.getInstance();
        const step = await service.getStep(planId, stepKey);
        await service.updateStep(planId, stepKey, {
            status: 'skipped',
            completedAt: new Date(),
            outputSummary: reason?.slice(0, 200) ?? 'Skipped by user',
        });
        await PlanEventService.getInstance().record({
            planId,
            stepId: step.id,
            eventType: 'plan_step_skipped',
            message: `Step ${stepKey} skipped${reason ? `: ${reason}` : ''}`,
            socketEvent: 'plan:updated',
            socketData: { planId, stepKey, status: 'skipped' },
        });
        return { stepKey, status: 'skipped', pausedAtGate: false, nextStepKey: null };
    }

    // ===== Single step execution =====

    private async executeStep(planId: number, stepKey: string, trigger: 'user' | 'auto', initiatedByPlanId: number, fresh = false): Promise<IRunStepResult> {
        const service = PaidMediaPlanService.getInstance();
        const registry = this.skillRegistry();
        const step = await service.getStep(planId, stepKey);
        const plan = await service.get(planId);

        const skill = registry.get(stepKey);
        await this.assertPrerequisites(planId, skill);

        // On a rerun the deliverable must actually be regenerated: the version
        // that existed when the run started does not satisfy the step.
        const baselineVersions = fresh ? await this.captureBaselineVersions(planId, skill) : null;

        const startedAt = new Date();
        await service.updateStep(planId, stepKey, {
            status: 'running',
            startedAt,
            error: null,
            attempts: step.attempts + 1,
            gate: null,
        });
        await PlanEventService.getInstance().record({
            planId,
            stepId: step.id,
            eventType: 'plan_step_started',
            message: `Step ${stepKey} started`,
            data: { trigger },
            socketEvent: 'plan:step:started',
            socketData: { planId, stepKey, title: step.title, stepNumber: step.step_number },
        });

        // Step-level credit metering. Non-guest org plans are priced per step:
        // each step reserves its share of the plan-build price before the model
        // runs, settles it when the step's deliverables validate, and releases
        // it if the step fails. Guest plans and org-less plans are not metered
        // here (the guest funnel charges at claim time).
        const stepMeter = {
            active: false,
            refId: `plan:${planId}:step:${stepKey}`,
            orgId: plan.organizationId ?? null,
        };
        if (!plan.isGuest && stepMeter.orgId !== null && CreditWalletService.isEnabled()) {
            const totalSteps = Array.isArray(plan.steps) ? plan.steps.length : 0;
            const stepIndex = Math.max(0, Number(step.step_number ?? 1) - 1);
            const stepCost = await CreditWalletService.getInstance().stepBuildCredits(totalSteps, stepIndex);
            if (stepCost > 0) {
                await CreditWalletService.getInstance().ensureReserved(
                    stepMeter.orgId,
                    'plan_build',
                    stepMeter.refId,
                    undefined,
                    plan.createdBy ?? null,
                    stepCost
                );
                stepMeter.active = true;
            }
        }

        try {
            const result = await this.executeStepConversation(planId, stepKey, trigger, fresh);

            if (result.gate) {
                // An information gate (ask_user for facts the plan cannot
                // determine) must pause the step so the user's chat answer
                // resumes this same conversation. Only the step's own
                // confirmation gate requires the deliverable to exist first, so
                // the user never confirms a step that later fails validation.
                const isConfirmationGate = result.gate.purpose === 'confirm';
                if (isConfirmationGate) {
                    await this.validateOutputs(planId, skill, result.text);
                }
                await service.updatePlanCurrentStep(planId, stepKey, step.step_number);
                return {
                    stepKey,
                    status: 'waiting_for_input',
                    pausedAtGate: true,
                    nextStepKey: null,
                };
            }

            const artifacts = await this.validateOutputs(planId, skill, result.text, baselineVersions);
            const completedAt = new Date();
            const durationMs = completedAt.getTime() - startedAt.getTime();

            const outputSummary = artifacts.length > 0
                ? artifacts.map((a) => a.artifactKey).join(', ')
                : result.text.slice(0, 120);

            await service.updateStep(planId, stepKey, {
                status: 'completed',
                completedAt,
                durationMs: durationMs,
                outputSummary: outputSummary,
                runMeta: {
                    model: skill.model?.name,
                    toolCalls: result.toolCalls,
                    tokensIn: undefined,
                    tokensOut: undefined,
                    costEstimate: undefined,
                    startedAt: startedAt.toISOString(),
                    completedAt: completedAt.toISOString(),
                },
            });
            if (stepMeter.active && stepMeter.orgId !== null) {
                await CreditWalletService.getInstance()
                    .settle(stepMeter.orgId, 'plan_build', stepMeter.refId)
                    .catch(() => undefined);
                stepMeter.active = false;
            }
            await service.updatePlanCurrentStep(planId, stepKey, step.step_number);

            for (const artifact of artifacts) {
                await PlanEventService.getInstance().record({
                    planId,
                    stepId: step.id,
                    eventType: 'plan_artifact_generated',
                    message: `Artifact generated: ${artifact.artifactKey}`,
                    data: { artifactId: artifact.id, artifactKey: artifact.artifactKey, version: artifact.version },
                    socketEvent: 'plan:artifact',
                    socketData: { planId, stepKey, artifact },
                });
            }

            await PlanEventService.getInstance().record({
                planId,
                stepId: step.id,
                eventType: 'plan_step_completed',
                message: `Step ${stepKey} completed`,
                data: { durationMs, toolCalls: result.toolCalls, artifacts: artifacts.map((a) => a.artifactKey) },
                socketEvent: 'plan:step:completed',
                socketData: { planId, stepKey, status: 'completed', durationMs },
            });

            await this.maybeCompletePlan(planId);

            await ProductAnalyticsService.getInstance().record({
                eventName: 'plan_step_completed',
                userId: plan.createdBy,
                projectId: plan.projectId,
                organizationId: plan.organizationId,
                workspaceId: plan.workspaceId,
                planId,
                properties: { stepKey, durationMs, toolCalls: result.toolCalls, artifacts: artifacts.map((a) => a.artifactKey) },
            });

            return { stepKey, status: 'completed', pausedAtGate: false, nextStepKey: null };
        } catch (error: any) {
            if (stepMeter.active && stepMeter.orgId !== null) {
                await CreditWalletService.getInstance()
                    .release(stepMeter.orgId, 'plan_build', stepMeter.refId)
                    .catch(() => undefined);
                stepMeter.active = false;
            }
            const completedAt = new Date();
            const durationMs = completedAt.getTime() - startedAt.getTime();
            await service.updateStep(planId, stepKey, {
                status: 'failed',
                completedAt,
                durationMs: durationMs,
                error: error.message ?? String(error),
            });
            await PlanEventService.getInstance().record({
                planId,
                stepId: step.id,
                eventType: 'plan_step_failed',
                severity: 'error',
                message: `Step ${stepKey} failed: ${error.message ?? 'unknown error'}`,
                data: { durationMs },
                socketEvent: 'plan:step:failed',
                socketData: { planId, stepKey, status: 'failed', error: error.message ?? String(error) },
            });
            await NotificationHelperService.getInstance().notifyPlanStepFailed(
                plan.createdBy,
                plan.projectId,
                planId,
                stepKey,
                error.message ?? String(error)
            );
            return { stepKey, status: 'failed', pausedAtGate: false, nextStepKey: null, error: error.message ?? String(error) };
        }
    }

    private async assertPrerequisites(planId: number, skill: ISkillPack): Promise<void> {
        const service = PaidMediaPlanService.getInstance();
        for (const requiredStepKey of skill.requires) {
            const step = await service.getStep(planId, requiredStepKey).catch(() => null);
            if (!step || step.status !== 'completed') {
                throw new Error(`Prerequisite step ${requiredStepKey} must be completed before ${skill.stepKey}`);
            }
        }
    }

    // ===== Conversation loop =====

    private async executeStepConversation(planId: number, stepKey: string, trigger: 'user' | 'auto', fresh = false): Promise<{ text: string; toolCalls: number; gate: Record<string, any> | null }> {
        const service = PaidMediaPlanService.getInstance();
        const registry = SkillRegistryService.getInstance();
        const step = await service.getStep(planId, stepKey);
        const plan = await service.get(planId);
        const skill = registry.get(stepKey);

        const isBasic = plan.mode === 'basic';
        const systemInstruction = await this.buildSystemPrompt(skill, plan.state, plan, Boolean(step.gate?.answered), isBasic);

        // A rerun starts with a clean conversation: replaying the previous
        // run's "deliverable saved" turns makes the model conclude the step is
        // already complete and refuse to regenerate the artifact. Clear the
        // step's persisted messages so a subsequent engine retry also sees a
        // fresh thread.
        if (fresh) {
            const dataSource = await getAppDataSource();
            await dataSource
                .getRepository(DRAPaidMediaPlanMessage)
                .createQueryBuilder()
                .delete()
                .where('plan_id = :planId AND step_id = :stepId', { planId, stepId: step.id })
                .execute();
        }

        const contents = fresh ? [] : await this.buildConversationContents(planId, stepKey);

        if (contents.length === 0) {
            const userPrompt = this.buildUserPrompt(skill, plan);
            await service.addMessage(planId, step.id, 'user', userPrompt, { trigger });
            contents.push({ role: 'user', parts: [{ text: userPrompt }] });
        }

        // Everything already in `contents` came from persisted messages; only
        // turns produced by this run should be persisted again. Re-persisting
        // the whole history duplicates it on every retry (exponentially).
        const turnStartIndex = contents.length;

        const tools = SkillToolRegistry.getInstance()
            .getToolDefinitions(skill)
            .filter((tool) => !(isBasic && tool.name === 'ask_user'));

        let assistantBuffer = '';
        let turnHasToolCall = false;
        let toolCallCount = 0;
        const creatorId = plan.createdBy;
        const streamingMessageId = `plan-${stepKey}-${Date.now()}`;
        let streamingStarted = false;
        const eventService = PlanEventService.getInstance();

        const toolContext: ISkillToolContext = {
            planId,
            stepId: step.id,
            stepKey,
            projectId: plan.projectId,
            organizationId: plan.organizationId,
            workspaceId: plan.workspaceId,
            userId: plan.createdBy,
            askUser: async (args) => {
                const gateId = `${stepKey}-${Date.now()}`;
                const purpose: 'info' | 'confirm' = args.purpose === 'confirm' ? 'confirm' : 'info';
                const gate = {
                    id: gateId,
                    stepKey,
                    question: args.question,
                    options: args.options ?? null,
                    purpose,
                    answered: false,
                    answer: null,
                };
                await service.updateStep(planId, stepKey, { status: 'waiting_for_input', gate });
                await PlanEventService.getInstance().record({
                    planId,
                    stepId: step.id,
                    eventType: 'plan_gate_raised',
                    message: `Gate raised: ${args.question}`,
                    data: { gateId },
                    socketEvent: 'plan:step:gate',
                    socketData: { planId, stepKey, gate },
                });
                await NotificationHelperService.getInstance().notifyPlanGateRaised(
                    plan.createdBy,
                    plan.projectId,
                    planId,
                    stepKey,
                    args.question
                );
                return { __plan_gate: true, gateId, question: args.question, options: args.options ?? [], purpose, stepKey };
            },
        };

        const executeTool = async (name: string, args: any): Promise<any> => {
            toolCallCount += 1;
            await PlanEventService.getInstance().record({
                planId,
                stepId: step.id,
                eventType: 'tool_call',
                message: `Tool: ${name}`,
                data: { toolName: name, toolArgs: args },
                socketEvent: 'plan:step:progress',
                socketData: { planId, stepKey, toolName: name, toolArgs: args },
            });
            return SkillToolRegistry.getInstance().execute(name, args, toolContext);
        };

        const onEvent = async (event: IRunWithToolsEvent): Promise<void> => {
            if (event.type === 'text_delta') {
                assistantBuffer += event.text ?? '';
                streamingStarted = true;
                await eventService.emitToUser(creatorId, 'plan:message', {
                    planId,
                    stepKey,
                    messageId: streamingMessageId,
                    delta: event.text,
                    done: false,
                });
            }
            if (event.type === 'tool_call') {
                turnHasToolCall = true;
            }
        };

        const geminiService = new GeminiService();
        const result = await geminiService.runWithTools({
            systemInstruction,
            contents,
            tools,
            executeTool,
            onEvent,
            maxToolCalls: skill.maxToolCalls ?? 40,
            maxOutputTokens: skill.model?.maxOutputTokens ?? 32768,
            model: skill.model?.name,
            temperature: skill.model?.temperature,
        }, {
            featureKey: AI_FEATURE_KEYS.PLAN_BUILD,
            actionId: String(planId),
            userId: plan.createdBy ?? null,
            orgId: plan.organizationId ?? null,
            projectId: plan.projectId ?? null,
        });

        if (streamingStarted) {
            await eventService.emitToUser(creatorId, 'plan:message', {
                planId,
                stepKey,
                messageId: streamingMessageId,
                text: assistantBuffer,
                done: true,
            });
        }

        await this.persistTurn(planId, step.id, assistantBuffer, turnHasToolCall, result.contents, toolCallCount, turnStartIndex);

        return { text: result.text, toolCalls: result.toolCalls, gate: result.gate ?? null };
    }

    private async persistTurn(
        planId: number,
        stepId: number | null,
        assistantText: string,
        turnHasToolCall: boolean,
        finalContents: any[],
        toolCallCount: number,
        turnStartIndex: number
    ): Promise<void> {
        const service = PaidMediaPlanService.getInstance();

        const newContents = finalContents.slice(turnStartIndex);
        const modelTurns = newContents.filter((content) => content.role === 'model');
        const toolResponses = newContents.filter((content) =>
            content.parts?.some((part: any) => part.functionResponse)
        );

        for (const modelTurn of modelTurns) {
            const functionCallParts = modelTurn.parts.filter((part: any) => part.functionCall);
            if (functionCallParts.length > 0) {
                const call = functionCallParts[0].functionCall;
                await service.addMessage(planId, stepId, 'assistant', '', {
                    tool_call: true,
                    tool_name: call.name,
                    tool_args: call.args,
                    tool_call_id: call.id ?? null,
                    thought_signature: functionCallParts[0].thoughtSignature ?? null,
                });
            } else {
                const text = modelTurn.parts.map((part: any) => part.text ?? '').join('');
                if (text.trim()) {
                    await service.addMessage(planId, stepId, 'assistant', text);
                }
            }
        }

        for (const toolResponse of toolResponses) {
            for (const part of toolResponse.parts.filter((p: any) => p.functionResponse)) {
                const fr = part.functionResponse;
                await service.addMessage(planId, stepId, 'tool', typeof fr.response === 'string' ? fr.response : JSON.stringify(fr.response ?? {}), {
                    tool_name: fr.name,
                });
            }
        }

        if (assistantText.trim() && modelTurns.filter((t) => !t.parts?.some((p: any) => p.functionCall)).length === 0) {
            await service.addMessage(planId, stepId, 'assistant', assistantText);
        }
    }

    private async buildConversationContents(planId: number, stepKey: string): Promise<any[]> {
        const dataSource = await getAppDataSource();
        const step = await PaidMediaPlanService.getInstance().getStep(planId, stepKey);
        const rows = await dataSource.getRepository(DRAPaidMediaPlanMessage).find({
            where: { plan_id: planId, step_id: step.id },
            order: { id: 'ASC' },
        });
        const contents: any[] = [];
        for (const row of rows) {
            const metadata = row.metadata ?? {};
            if (row.role === 'user') {
                contents.push({ role: 'user', parts: [{ text: row.content }] });
            } else if (row.role === 'assistant') {
                if (metadata.tool_call) {
                    const functionCall: any = { name: metadata.tool_name, args: metadata.tool_args ?? {} };
                    if (metadata.tool_call_id) functionCall.id = metadata.tool_call_id;
                    const part: any = { functionCall };
                    if (metadata.thought_signature) part.thoughtSignature = metadata.thought_signature;
                    contents.push({ role: 'model', parts: [part] });
                } else if (row.content.trim()) {
                    contents.push({ role: 'model', parts: [{ text: row.content }] });
                }
            } else if (row.role === 'tool') {
                let response: any = {};
                try {
                    response = JSON.parse(row.content);
                } catch {
                    response = { text: row.content };
                }
                contents.push({ role: 'user', parts: [{ functionResponse: { name: metadata.tool_name ?? 'unknown', response } }] });
            }
        }
        return contents;
    }

    private async buildSystemPrompt(skill: ISkillPack, state: Record<string, any>, plan: Record<string, any>, gateAnswered = false, isBasic = false): Promise<string> {
        const guardrails = this.readSharedFile(GUARDRAILS_FILE);
        const toolsDoc = this.readSharedFile(TOOLS_FILE);
        const stateService = PlanStateService.getInstance();
        const stateMarkdown = stateService.stateToMarkdown('Plan', state as any, true);

        // Basic mode never asks the user anything: no confirmation gates, no
        // ask_user questions. The AI researches everything and uses defaults
        // (labelled ESTIMATE) for facts it cannot verify.
        const gateInstruction = !isBasic && skill.gate && !gateAnswered
            ? `\n\nAfter producing the deliverable for this step, call the ask_user tool with purpose "confirm" and this confirmation gate:\n"${skill.gate.question}"\nThe user must confirm before the step is complete.`
            : '';
        const resumeInstruction = gateAnswered
            ? '\n\nThe user has answered your question. Continue this step now and produce the required deliverable. Do not ask the same question again.'
            : '';

        const askPolicy = isBasic
            ? 'Do not ask the user any questions. This plan runs end-to-end without user input: never call ask_user, never stop for confirmation, and never write questions, clarification prompts, or requests for input into your response text or deliverables. Where the skill definition above tells you to ask the user or confirm facts with the user, ignore that instruction — derive the facts yourself from the website and the prior deliverables. Where a fact cannot be verified, set a sensible default and label it ESTIMATE or NOT VERIFIED in state and in the deliverable. Produce the required deliverable now.'
            : 'If you need information from the client, first check the plan state — especially the "Client brief (authoritative — set via the Client Brief form)", "Client briefing form — already answered (DO NOT ASK AGAIN)", "Client-supplied information", and "Core facts" sections — and the prior deliverables listed above; read the exact artifact key you need with read_artifact. Never ask the user for data that already exists in any of those. If the data is genuinely missing, call the ask_user tool once with purpose "info" and a single concise question, then STOP — never bundle multiple questions, never write questions into your response text, and never repeat the same question. Never ask for secrets, credentials, API keys, access tokens, passwords, tracking/pixel IDs (GA4 Measurement ID, GTM Container ID, Meta Pixel ID), or other private identifiers: ask only whether a setup exists and use placeholders such as <GA4_MEASUREMENT_ID>, <GTM_CONTAINER_ID>, and <META_PIXEL_ID> in the deliverable.';

        const needsBenchmarks = skill.tools.includes('read_benchmarks') ||
            ['pm-media-plan', 'pm-keyword-research', 'pm-results-review'].includes(skill.stepKey);
        const benchmarkSection = needsBenchmarks ? await this.buildBenchmarkContext(plan) : '';
        const deliverablesSection = await this.buildDeliverablesContext(plan.id);

        const platforms = this.resolvePlatforms(plan);
        const platformSection = platforms.length > 0
            ? [
                  '---',
                  '## Confirmed platform set (authoritative)',
                  `The client selected: ${platforms.join(', ')}.`,
                  'Every platform-specific deliverable must cover exactly the platforms in this set: do not drop a selected platform, and do not add a platform the client did not select. If the skill definition shows a default or example platform list, treat it as a format example only — the confirmed set above always wins.',
              ].join('\n')
            : '';

        return [
            skill.content,
            '---',
            toolsDoc,
            '---',
            guardrails,
            '---',
            '## Current plan state (read-only summary; use read_state for the authoritative state)',
            stateMarkdown,
            platformSection,
            deliverablesSection,
            benchmarkSection,
            gateInstruction,
            resumeInstruction,
            '---',
            'You are executing this step inside the DRA Paid Media Loop. Follow the skill definition exactly. Merge structured facts with write_state. Never fabricate research: label every volume, benchmark, and competitor claim VERIFIED, ESTIMATE, or NOT VERIFIED with its source.',
            '---',
            'The step FAILS if any required deliverable is missing. For text deliverables (markdown/json/csv/html) you MUST call write_artifact once per deliverable listed for this step using its exact artifact key and full content. For binary deliverables (pptx/xlsx) you MUST call run_script with the registered script id and the deliverable content as inputs, and confirm the build succeeded before finishing — never finish without every deliverable written.',
            '---',
            askPolicy,
        ].join('\n');
    }

    private async buildDeliverablesContext(planId: number): Promise<string> {
        try {
            const artifacts = await PlanArtifactService.getInstance().list(planId);
            const current = artifacts.filter((artifact) => artifact.isCurrent);
            if (current.length === 0) return '';
            const lines = current.map(
                (artifact) => `- ${artifact.artifactKey} — ${artifact.title} (${artifact.kind}, ${artifact.byteSize} bytes)`
            );
            return [
                '',
                '## Prior deliverables already built for this plan',
                'Use read_artifact with the exact key below. Do not guess keys and do not ask the user for data that already exists here.',
                ...lines,
                '',
            ].join('\n');
        } catch {
            return '';
        }
    }

    private async buildBenchmarkContext(plan: Record<string, any>): Promise<string> {
        try {
            const { PlanBenchmarkService } = await import('./PlanBenchmarkService.js');
            const benchmarks = await PlanBenchmarkService.getInstance().getForPlan(plan);
            if (benchmarks.length === 0) return '';
            const lines = benchmarks.map((b) => `- ${b.platform} / ${b.market} / ${b.metric}: ${b.value} (sample ${b.sampleSize}, confidence ${b.confidence})`);
            return [
                '',
                '## Learned benchmarks (from past plan outcomes)',
                'Use these to set bid caps, forecast volumes, and calibrate winner criteria instead of generic assumptions.',
                ...lines,
                '',
            ].join('\n');
        } catch {
            return '';
        }
    }

    /**
     * The plan row and the plan state can drift (for example when the client
     * edits platforms in the Client Brief form). The state is authoritative for
     * the loop, so read the platform set from there first and fall back to the
     * row only when state has nothing.
     */
    private resolvePlatforms(plan: Record<string, any>): string[] {
        const statePlatforms = plan?.state?.core_facts?.platforms;
        if (Array.isArray(statePlatforms) && statePlatforms.length > 0) {
            return statePlatforms.map((platform: any) => String(platform));
        }
        if (Array.isArray(plan?.platforms) && plan.platforms.length > 0) {
            return plan.platforms.map((platform: any) => String(platform));
        }
        return [];
    }

    private buildUserPrompt(skill: ISkillPack, plan: Record<string, any>): string {
        const artifactList = skill.artifacts.map((a) => `${a.key} (${a.kind})`).join(', ') || 'no deliverable (state only)';
        const coreFacts = (plan?.state?.core_facts ?? {}) as Record<string, any>;
        const platforms = this.resolvePlatforms(plan);
        const markets = Array.isArray(coreFacts.markets) ? coreFacts.markets : (plan as any).markets;
        const budgetTotal = coreFacts.budget?.total ?? (plan as any).budgetTotal;
        const currency = coreFacts.budget?.currency ?? (plan as any).currency ?? 'USD';
        return `Run step ${skill.stepNumber} "${skill.title}".\n\nCompany/website: ${(plan as any).name}\nMarkets: ${markets?.join(', ') || 'not set'}\nPlatforms: ${platforms.join(', ') || 'not set'}\nBudget: ${budgetTotal ?? 'not set'} ${currency}\nMode: ${(plan as any).mode}\nFunnel coverage: ${(plan as any).funnelCoverage}\nBuild mode: ${(plan as any).buildMode}\n\nDeliverable(s) for this step: ${artifactList}.\n\nProduce the deliverable now.`;
    }

    private async captureBaselineVersions(planId: number, skill: ISkillPack): Promise<Record<string, number> | null> {
        const artifacts = await PlanArtifactService.getInstance().list(planId);
        const baseline: Record<string, number> = {};
        for (const contract of skill.artifacts) {
            const artifact = artifacts.find((a) => a.artifactKey === contract.key && a.isCurrent);
            if (artifact) baseline[contract.key] = artifact.version;
        }
        return Object.keys(baseline).length > 0 ? baseline : null;
    }

    private async validateOutputs(planId: number, skill: ISkillPack, finalText: string, baselineVersions: Record<string, number> | null = null): Promise<Array<{ id: number; artifactKey: string; version: number }>> {
        const service = PlanArtifactService.getInstance();
        const artifacts = await service.list(planId);
        const current = artifacts.filter((artifact) => artifact.isCurrent);
        const written = skill.artifacts
            .map((contract) => current.find((a) => a.artifactKey === contract.key))
            .filter((artifact): artifact is NonNullable<typeof artifact> => Boolean(artifact));

        // A step must end with a deliverable, never with a request for input.
        // If the model wrote a clarification (questions/confirm requests) as an
        // artifact, fail the step instead of shipping it as a deliverable.
        const clarificationArtifact = written.find((artifact) =>
            (artifact.kind === 'markdown' || artifact.kind === 'html') &&
            typeof artifact.content === 'string' &&
            artifact.content.trim().length >= 40 &&
            isClarificationOnlyText(artifact.content)
        );
        if (clarificationArtifact) {
            throw new Error(
                `Step ${skill.stepKey} wrote a request for input instead of the deliverable (artifact "${clarificationArtifact.artifactKey}"). Produce the deliverable with ESTIMATE/NOT VERIFIED labels for unverifiable facts; never ask questions in a deliverable.`
            );
        }

        const requiredTextContracts = skill.artifacts.filter((contract) =>
            ['markdown', 'json', 'csv', 'html'].includes(contract.kind)
        );

        if (requiredTextContracts.length > 0) {
            const writtenKeys = written.map((a) => a.artifactKey);
            let missing = requiredTextContracts.filter((c) => !writtenKeys.includes(c.key));
            if (baselineVersions) {
                // A rerun must produce a NEW version of each of its own
                // deliverables during this run; the version that already
                // existed when the run started does not count.
                const unchanged = requiredTextContracts.filter((c) => {
                    const baseline = baselineVersions[c.key];
                    if (baseline == null) return false;
                    const latest = current.find((a) => a.artifactKey === c.key);
                    return latest ? latest.version === baseline : false;
                });
                missing = missing.concat(unchanged);
            }
            if (missing.length > 0) {
                // The model sometimes writes the complete deliverable as its
                // final text instead of calling write_artifact. Salvage that
                // text for a single text deliverable rather than failing the
                // step and losing the work.
                const contract = missing.length === 1 ? missing[0] : null;
                if (contract && isClarificationOnlyText(finalText)) {
                    throw new Error(
                        `Step ${skill.stepKey} asked for input instead of producing the deliverable artifact "${contract.key}". Never write questions into the response; produce the deliverable with ESTIMATE/NOT VERIFIED labels for unverifiable facts.`
                    );
                }
                const salvageable = contract && finalText.trim().length >= 200;
                if (!salvageable || !contract) {
                    throw new Error(`Step ${skill.stepKey} is missing deliverable artifact(s): ${missing.map((c) => c.key).join(', ')}`);
                }
                const step = await PaidMediaPlanService.getInstance().getStep(planId, skill.stepKey);
                const created = await service.create({
                    planId,
                    stepId: step.id,
                    artifactKey: contract.key,
                    title: contract.title ?? contract.key,
                    kind: contract.kind as PlanArtifactKind,
                    content: this.stripCodeFence(finalText),
                    metadata: { salvagedFromText: true },
                });
                written.push(created);
            }
        }

        // Binary deliverables (xlsx/pptx) exist only when the model calls
        // run_script with the registered script id. Unlike text artifacts they
        // cannot be salvaged from the final text, so the step must be failed
        // when one is missing (or, on a rerun, not regenerated this run).
        const scriptContracts = skill.artifacts.filter((contract) => Boolean(contract.script));
        if (scriptContracts.length > 0) {
            const writtenKeys = written.map((a) => a.artifactKey);
            let missingScripts = scriptContracts.filter((c) => !writtenKeys.includes(c.key));
            if (baselineVersions) {
                const unchanged = scriptContracts.filter((c) => {
                    const baseline = baselineVersions[c.key];
                    if (baseline == null) return false;
                    const latest = current.find((a) => a.artifactKey === c.key);
                    return latest ? latest.version === baseline : false;
                });
                missingScripts = missingScripts.concat(unchanged);
            }
            if (missingScripts.length > 0) {
                throw new Error(
                    `Step ${skill.stepKey} is missing binary deliverable(s): ${missingScripts.map((c) => `${c.key} (${c.kind})`).join(', ')}. ` +
                    `Each binary deliverable requires a successful run_script call. Call run_script with the registered script id (${missingScripts.map((c) => c.script).filter(Boolean).join(', ')}) and the step's content as inputs, then confirm the build succeeded — never finish the step without the file.`
                );
            }
        }

        const contract = skill.outputContract;
        if (contract.type === 'markdown' && written.length > 0) {
            const content = written[0].content ?? '';
            if (content.trim().length < 40) {
                throw new Error(`Step ${skill.stepKey} deliverable is too short to be valid`);
            }
        }
        return written.map((a) => ({ id: a.id, artifactKey: a.artifactKey, version: a.version }));
    }

    private stripCodeFence(text: string): string {
        return text
            .trim()
            .replace(/^```(?:markdown|md|json|csv|html)?\s*\n?/i, '')
            .replace(/\n?```\s*$/i, '')
            .trim();
    }

    private async maybeCompletePlan(planId: number): Promise<void> {
        const service = PaidMediaPlanService.getInstance();
        const plan = await service.get(planId);
        const allDone = (plan.steps ?? []).every((step) => step.status === 'completed' || step.status === 'skipped');
        if (allDone && plan.status !== 'completed') {
            await service.setStatus(planId, 'completed');
            await PlanEventService.getInstance().record({
                planId,
                stepId: null,
                eventType: 'plan_completed',
                message: 'Plan completed',
                socketEvent: 'plan:updated',
                socketData: { planId, status: 'completed' },
            });
            await NotificationHelperService.getInstance().notifyPlanComplete(
                plan.createdBy,
                plan.projectId,
                planId,
                plan.artifactCount ?? 0
            );
            await ProductAnalyticsService.getInstance().record({
                eventName: 'plan_completed',
                userId: plan.createdBy,
                projectId: plan.projectId,
                organizationId: plan.organizationId,
                workspaceId: plan.workspaceId,
                planId,
            });
        }
    }
}
