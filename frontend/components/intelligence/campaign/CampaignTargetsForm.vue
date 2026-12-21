<script setup lang="ts">
/**
 * CampaignTargetsForm — Modal form for a CMO/manager to define (or edit) the
 * north-star metrics and targets for one campaign or ad set / ad group.
 *
 * Owns only local form state; persistence is delegated to the parent via the
 * `submit` event.
 */
import type {
    ICampaignTarget,
    ICampaignTargetEntity,
    ICampaignTargetScope,
} from '@/composables/useCampaignAnalysis';
import { useProjectsStore } from '@/stores/projects';
import { usePaidMediaPlansStore, type IPlanArtifact } from '@/stores/paid_media_plans';

interface Props {
    modelValue: boolean;
    entity: ICampaignTargetEntity;
    scope: ICampaignTargetScope;
    target?: ICampaignTarget | null;
    isSaving?: boolean;
    error?: string | null;
}

const props = withDefaults(defineProps<Props>(), {
    target: null,
    isSaving: false,
    error: null,
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: boolean): void;
    (e: 'submit', payload: Record<string, any>): void;
    (e: 'delete', id: number): void;
}>();

interface IFormState {
    buyingModel: string;
    audienceSize: number | null;
    targetCtr: number | null;
    targetClicks: number | null;
    targetImpressions: number | null;
    targetRoas: number | null;
    targetLeads: number | null;
    targetConversions: number | null;
    targetRevenue: number | null;
    targetCpc: number | null;
    targetCpm: number | null;
    targetCpa: number | null;
    targetCpl: number | null;
    targetFrequency: number | null;
    initialInvestment: number | null;
    dailyBudget: number | null;
    lifetimeBudget: number | null;
    currency: string;
    flightStartDate: string;
    flightEndDate: string;
    notes: string;
}

function emptyForm(): IFormState {
    return {
        buyingModel: '',
        audienceSize: null,
        targetCtr: null,
        targetClicks: null,
        targetImpressions: null,
        targetRoas: null,
        targetLeads: null,
        targetConversions: null,
        targetRevenue: null,
        targetCpc: null,
        targetCpm: null,
        targetCpa: null,
        targetCpl: null,
        targetFrequency: null,
        initialInvestment: null,
        dailyBudget: null,
        lifetimeBudget: null,
        currency: '',
        flightStartDate: '',
        flightEndDate: '',
        notes: '',
    };
}

function fromTarget(target: ICampaignTarget | null | undefined): IFormState {
    if (!target) return emptyForm();
    return {
        buyingModel: target.buyingModel ?? '',
        audienceSize: target.audienceSize,
        targetCtr: target.targetCtr,
        targetClicks: target.targetClicks,
        targetImpressions: target.targetImpressions,
        targetRoas: target.targetRoas,
        targetLeads: target.targetLeads,
        targetConversions: target.targetConversions,
        targetRevenue: target.targetRevenue,
        targetCpc: target.targetCpc,
        targetCpm: target.targetCpm,
        targetCpa: target.targetCpa,
        targetCpl: target.targetCpl,
        targetFrequency: target.targetFrequency,
        initialInvestment: target.initialInvestment,
        dailyBudget: target.dailyBudget,
        lifetimeBudget: target.lifetimeBudget,
        currency: target.currency ?? '',
        flightStartDate: target.flightStartDate ?? '',
        flightEndDate: target.flightEndDate ?? '',
        notes: target.notes ?? '',
    };
}

const form = reactive<IFormState>(emptyForm());

watch(
    () => [props.modelValue, props.target?.id] as const,
    ([open]) => {
        if (open) Object.assign(form, fromTarget(props.target));
    },
    { immediate: true },
);

function close() {
    emit('update:modelValue', false);
}

function handleSubmit() {
    const payload: Record<string, any> = {
        projectId: props.scope.projectId,
        dataSourceId: props.scope.dataSourceId,
        channel: props.scope.channel,
        entityLevel: props.entity.level,
        campaignId: props.entity.campaignId,
        entityId: props.entity.id,
        entityName: props.entity.name,
        buyingModel: form.buyingModel || null,
        audienceSize: form.audienceSize,
        targetCtr: form.targetCtr,
        targetClicks: form.targetClicks,
        targetImpressions: form.targetImpressions,
        targetRoas: form.targetRoas,
        targetLeads: form.targetLeads,
        targetConversions: form.targetConversions,
        targetRevenue: form.targetRevenue,
        targetCpc: form.targetCpc,
        targetCpm: form.targetCpm,
        targetCpa: form.targetCpa,
        targetCpl: form.targetCpl,
        targetFrequency: form.targetFrequency,
        initialInvestment: form.initialInvestment,
        dailyBudget: form.dailyBudget,
        lifetimeBudget: form.lifetimeBudget,
        currency: form.currency || null,
        flightStartDate: form.flightStartDate || null,
        flightEndDate: form.flightEndDate || null,
        notes: form.notes || null,
    };
    emit('submit', payload);
}

function handleDelete() {
    if (props.target) emit('delete', props.target.id);
}

// ── Apply from aligned paid media plan ─────────────────────────────────────
const projectsStore = useProjectsStore();
const paidMediaPlansStore = usePaidMediaPlansStore();
const applyingPlan = ref(false);
const planApplyMessage = ref('');

async function applyFromPlan() {
    applyingPlan.value = true;
    planApplyMessage.value = '';
    try {
        const projectId = props.scope.projectId;
        if (!projectId) {
            planApplyMessage.value = 'This entity is not linked to a project.';
            return;
        }
        // Always refresh, not only when the list is empty: the projects store
        // can be hydrated from localStorage (or fetched before the plan was
        // aligned) with a stale/null `current_plan_id`.
        if (import.meta.client) {
            await projectsStore.retrieveProjects();
        }
        const project = projectsStore.projects.find(p => Number(p.id) === Number(projectId));

        // Prefer the explicitly aligned plan; fall back to the most recently
        // updated plan of the same project (same rule as the overview).
        let currentPlanId: number | null = project?.current_plan_id ?? null;
        if (!currentPlanId && paidMediaPlansStore.plans.length === 0) {
            await paidMediaPlansStore.fetchPlans(projectId);
        }
        if (!currentPlanId) {
            const owned = paidMediaPlansStore.plans.filter(p => Number(p.projectId) === Number(projectId));
            currentPlanId = [...owned].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())[0]?.id ?? null;
        }
        if (!currentPlanId) {
            planApplyMessage.value = 'No plan is aligned with this project. Align one from the Plan page first.';
            return;
        }

        // Fetch the full aligned plan directly (not the summary list, which may
        // be stale or belong to another project). Budget, platforms, currency,
        // and flight dates live in the plan's denormalized columns and/or its
        // `state.core_facts`, so read both with the row columns as fallback.
        await paidMediaPlansStore.fetchPlan(currentPlanId);
        const plan = paidMediaPlansStore.currentPlan;
        if (!plan || Number(plan.id) !== Number(currentPlanId)) {
            planApplyMessage.value = 'The aligned plan could not be found.';
            return;
        }

        const core = plan.state?.core_facts ?? {};
        const coreBudget = core.budget ?? {};
        const coreDates = core.dates ?? {};

        const platforms = Array.isArray(core.platforms) && core.platforms.length > 0
            ? core.platforms
            : (Array.isArray(plan.platforms) ? plan.platforms : []);

        const budgetTotal = toFiniteNumber(coreBudget.total ?? plan.budgetTotal);
        const currency = String(coreBudget.currency || plan.currency || '');
        const startDate = toDateValue(coreDates.start ?? plan.startDate);
        const endDate = toDateValue(coreDates.end ?? plan.endDate);

        // The north-star metrics (buying model, audience size, impressions,
        // clicks, CTR, CPC/CPM, CPL, leads) are not stored on the plan row or
        // in `state` — they live in the "10-media-plan" markdown artifact's
        // Financials tables. Parse them for the current entity's channel.
        const planMetrics = extractPlanChannelMetrics(
            paidMediaPlansStore.artifacts,
            props.scope.channel,
            startDate,
            endDate,
        );

        // Frequency, conversions, CPA, revenue, and ROAS are persisted to
        // `core_facts.targets` during the media plan step. Prefer that
        // structured data; fall back to parsing the media plan tables for
        // legacy plans.
        const channelCost = planMetrics.lifetimeBudget ?? budgetTotal;
        const stateTargets = readChannelTargetsFromState(core.targets, props.scope.channel, channelCost);

        // Overwrite (not just fill-when-empty): "apply from aligned plan" means
        // the plan's values replace whatever is currently in the form.
        if (planMetrics.lifetimeBudget != null) form.lifetimeBudget = planMetrics.lifetimeBudget;
        else if (budgetTotal != null) form.lifetimeBudget = budgetTotal;
        if (planMetrics.dailyBudget != null) form.dailyBudget = planMetrics.dailyBudget;
        else if (budgetTotal != null) form.dailyBudget = budgetTotal;
        if (currency) form.currency = currency;
        form.flightStartDate = startDate;
        form.flightEndDate = endDate;

        if (planMetrics.buyingModel) form.buyingModel = planMetrics.buyingModel;
        if (planMetrics.audienceSize != null) form.audienceSize = planMetrics.audienceSize;
        if (planMetrics.impressions != null) form.targetImpressions = planMetrics.impressions;
        if (planMetrics.clicks != null) form.targetClicks = planMetrics.clicks;
        if (planMetrics.ctr != null) form.targetCtr = planMetrics.ctr;
        if (planMetrics.cpc != null) form.targetCpc = planMetrics.cpc;
        if (planMetrics.cpm != null) form.targetCpm = planMetrics.cpm;
        if (planMetrics.cpl != null) form.targetCpl = planMetrics.cpl;
        if (planMetrics.leads != null) form.targetLeads = planMetrics.leads;
        if (planMetrics.initialInvestment != null) form.initialInvestment = planMetrics.initialInvestment;

        const freq = stateTargets.frequency ?? planMetrics.frequency;
        const conv = stateTargets.conversions ?? planMetrics.conversions;
        const cpa = stateTargets.cpa ?? planMetrics.cpa;
        const rev = stateTargets.revenue ?? planMetrics.revenue;
        const roas = stateTargets.roas ?? planMetrics.roas;
        if (freq != null) form.targetFrequency = freq;
        if (conv != null) form.targetConversions = conv;
        if (cpa != null) form.targetCpa = cpa;
        if (rev != null) form.targetRevenue = rev;
        if (roas != null) form.targetRoas = roas;

        planApplyMessage.value = `Filled from "${plan.name}" — ${platforms.join(', ') || 'no platforms'}${budgetTotal != null ? `, total ${currency || 'USD'} ${budgetTotal.toLocaleString()}` : ''}.`;
    } catch (e) {
        console.error('[applyFromPlan] failed to apply aligned plan:', e);
        planApplyMessage.value = 'Could not load the aligned plan.';
    } finally {
        applyingPlan.value = false;
    }
}

/** Coerce a possibly-string/null budget number to a finite number or null. */
function toFiniteNumber(value: unknown): number | null {
    if (value === null || value === undefined || value === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
}

/** Normalize a date string/Date to ISO `YYYY-MM-DD` for `<input type="date">`. */
function toDateValue(value: unknown): string {
    if (!value) return '';
    if (value instanceof Date) return value.toISOString().slice(0, 10);
    return String(value).slice(0, 10);
}

// ── Media-plan (10-media-plan) parsing ──────────────────────────────────────
// The north-star metrics for a plan live in the "10-media-plan" markdown
// artifact's "Financials" tables, not in structured plan columns/state. We
// parse the first Financials table (the near-term "Test Run" that matches the
// plan's flight dates) and aggregate the rows for the current channel.

interface IPlanChannelMetrics {
    buyingModel: string;
    audienceSize: number | null;
    impressions: number | null;
    clicks: number | null;
    ctr: number | null;
    cpc: number | null;
    cpm: number | null;
    cpl: number | null;
    leads: number | null;
    frequency: number | null;
    conversions: number | null;
    cpa: number | null;
    revenue: number | null;
    roas: number | null;
    initialInvestment: number | null;
    dailyBudget: number | null;
    lifetimeBudget: number | null;
}

const EMPTY_CHANNEL_METRICS: IPlanChannelMetrics = {
    buyingModel: '',
    audienceSize: null,
    impressions: null,
    clicks: null,
    ctr: null,
    cpc: null,
    cpm: null,
    cpl: null,
    leads: null,
    frequency: null,
    conversions: null,
    cpa: null,
    revenue: null,
    roas: null,
    initialInvestment: null,
    dailyBudget: null,
    lifetimeBudget: null,
};

/** Map a data-source channel to the platform labels used in the media plan. */
const CHANNEL_TO_MEDIA_PLATFORMS: Record<string, string[]> = {
    google_ads: ['google search', 'google display'],
    meta_ads: ['meta ads', 'facebook', 'instagram'],
    linkedin_ads: ['linkedin ads', 'linkedin'],
    tiktok_ads: ['tiktok ads', 'tik tok ads'],
};

/** Map a data-source channel to the plan's `core_facts.platforms` keys. */
const CHANNEL_TO_PLAN_PLATFORMS: Record<string, string[]> = {
    google_ads: ['google_search', 'google_display'],
    meta_ads: ['meta_ads'],
    linkedin_ads: ['linkedin_ads'],
    tiktok_ads: ['tiktok_ads'],
};

interface IMarkdownTable {
    header: string[];
    rows: string[][];
}

function splitTableRow(line: string): string[] {
    let cells = line.split('|');
    if (cells.length && cells[0].trim() === '') cells.shift();
    if (cells.length && cells[cells.length - 1].trim() === '') cells.pop();
    return cells.map(c => c.trim());
}

function isTableSeparatorRow(line: string): boolean {
    return /^\|?(\s*:?-{3,}:?\s*\|)+\s*$/.test(line);
}

/** Extract every markdown table (consecutive `|` rows) from the content. */
function parseMarkdownTables(content: string): IMarkdownTable[] {
    const tables: IMarkdownTable[] = [];
    const lines = content.split('\n');
    let i = 0;
    while (i < lines.length) {
        const line = lines[i].trim();
        if (!line.startsWith('|')) { i += 1; continue; }
        if (i + 1 >= lines.length || !isTableSeparatorRow(lines[i + 1].trim())) { i += 1; continue; }

        const header = splitTableRow(line);
        const rows: string[][] = [];
        let j = i + 2;
        while (j < lines.length && lines[j].trim().startsWith('|')) {
            rows.push(splitTableRow(lines[j].trim()));
            j += 1;
        }
        tables.push({ header, rows });
        i = j;
    }
    return tables;
}

/** Parse "100 PKR", "3,333.33", "3.0%", "2,667", "15M+", "6.5k" etc. to a number, else null. */
function parsePlanNumber(value: string | undefined): number | null {
    if (!value) return null;
    const raw = String(value).trim();
    if (!raw) return null;
    let multiplier = 1;
    let numeric = raw;
    // Magnitude suffix: "15M+", "6.5k", "2B" → million / thousand / billion.
    const mag = raw.match(/^(-?\d[\d,.]*)\s*([kKmMbB])\+?$/);
    if (mag) {
        numeric = mag[1];
        const unit = mag[2].toLowerCase();
        multiplier = unit === 'k' ? 1e3 : unit === 'm' ? 1e6 : 1e9;
    }
    const cleaned = numeric.replace(/[^\d.\-]/g, '').replace(/,/g, '');
    if (!cleaned || cleaned === '-' || cleaned === '.' || cleaned === '-.') return null;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n * multiplier : null;
}

function round2(n: number): number {
    return Math.round(n * 100) / 100;
}

/** Inclusive number of days between two `YYYY-MM-DD` dates, or 0. */
function flightDays(start: string, end: string): number {
    if (!start || !end) return 0;
    const s = new Date(start).getTime();
    const e = new Date(end).getTime();
    if (Number.isNaN(s) || Number.isNaN(e) || e <= s) return 0;
    return Math.round((e - s) / 86400000) + 1;
}

function extractPlanChannelMetrics(
    artifacts: IPlanArtifact[],
    channel: string | null,
    startDate: string,
    endDate: string,
): IPlanChannelMetrics {
    if (!channel) return EMPTY_CHANNEL_METRICS;
    const mediaArtifact = artifacts.find(a => (
        a.kind === 'markdown' && (a.artifactKey || '').includes('media-plan')
    ));
    const content = mediaArtifact?.content;
    if (!content) return EMPTY_CHANNEL_METRICS;

    const tables = parseMarkdownTables(content);
    const financial = tables.find(t =>
        t.header.some(h => /buying\s*model/i.test(h)) &&
        t.header.some(h => /audience\s*size/i.test(h)),
    );
    if (!financial) return EMPTY_CHANNEL_METRICS;

    const colIndex = (re: RegExp) => financial.header.findIndex(h => re.test(h));
    const cPlatform = colIndex(/^platform$/i);
    const cBuyingModel = colIndex(/buying\s*model/i);
    const cAudience = colIndex(/audience\s*size/i);
    const cCost = colIndex(/cost\s*to\s*client/i);
    const cClicks = colIndex(/^clicks$/i);
    const cImpressions = colIndex(/^impressions$/i);
    const cLeads = colIndex(/^leads$/i);
    const cFrequency = colIndex(/^frequency$/i);
    const cConversions = colIndex(/^conversions$/i);
    const cRevenue = colIndex(/^revenue$/i);
    if (cPlatform === -1 || cCost === -1) return EMPTY_CHANNEL_METRICS;

    const allowed = CHANNEL_TO_MEDIA_PLATFORMS[channel] ?? [channel.toLowerCase().replace(/_/g, ' ')];
    let cost = 0;
    let clicks = 0;
    let impressions = 0;
    let leads = 0;
    let conversions = 0;
    let revenue = 0;
    let audienceSize = 0;
    let frequency: number | null = null;
    const buyingModels = new Set<string>();

    for (const row of financial.rows) {
        const platform = (row[cPlatform] ?? '').toLowerCase();
        if (platform && !allowed.includes(platform)) continue;
        const c = parsePlanNumber(row[cCost]);
        const cl = cClicks !== -1 ? parsePlanNumber(row[cClicks]) : null;
        const im = cImpressions !== -1 ? parsePlanNumber(row[cImpressions]) : null;
        const l = cLeads !== -1 ? parsePlanNumber(row[cLeads]) : null;
        const conv = cConversions !== -1 ? parsePlanNumber(row[cConversions]) : null;
        const rev = cRevenue !== -1 ? parsePlanNumber(row[cRevenue]) : null;
        if (c != null) cost += c;
        if (cl != null) clicks += cl;
        if (im != null) impressions += im;
        if (l != null) leads += l;
        if (conv != null) conversions += conv;
        if (rev != null) revenue += rev;
        const bm = (cBuyingModel !== -1 ? (row[cBuyingModel] ?? '') : '').trim();
        if (bm && /[a-z]/i.test(bm)) buyingModels.add(bm);
        if (cAudience !== -1) {
            const aud = parsePlanNumber(row[cAudience]);
            if (aud != null) audienceSize += aud;
        }
        if (frequency == null && cFrequency !== -1) {
            frequency = parsePlanNumber(row[cFrequency]);
        }
    }

    if (cost === 0 && clicks === 0 && impressions === 0 && leads === 0) return EMPTY_CHANNEL_METRICS;

    const days = flightDays(startDate, endDate);
    return {
        buyingModel: [...buyingModels].join(', '),
        audienceSize: audienceSize > 0 ? Math.round(audienceSize) : null,
        impressions: impressions > 0 ? Math.round(impressions) : null,
        clicks: clicks > 0 ? Math.round(clicks) : null,
        ctr: impressions > 0 ? round2((clicks / impressions) * 100) : null,
        cpc: clicks > 0 ? round2(cost / clicks) : null,
        cpm: impressions > 0 ? round2(cost / (impressions / 1000)) : null,
        cpl: leads > 0 ? round2(cost / leads) : null,
        leads: leads > 0 ? Math.round(leads) : null,
        frequency: frequency != null && frequency > 0 ? frequency : null,
        conversions: conversions > 0 ? Math.round(conversions) : null,
        cpa: conversions > 0 ? round2(cost / conversions) : null,
        revenue: revenue > 0 ? round2(revenue) : null,
        roas: cost > 0 && revenue > 0 ? round2(revenue / cost) : null,
        initialInvestment: round2(cost),
        lifetimeBudget: round2(cost),
        dailyBudget: days > 0 ? round2(cost / days) : null,
    };
}

/** Read `core_facts.targets` from the plan state for the entity's channel. */
function readChannelTargetsFromState(
    targets: Record<string, any> | undefined | null,
    channel: string | null,
    channelCost: number | null,
): { frequency: number | null; conversions: number | null; cpa: number | null; revenue: number | null; roas: number | null } {
    const empty = { frequency: null, conversions: null, cpa: null, revenue: null, roas: null };
    if (!channel || !targets || typeof targets !== 'object') return empty;

    const keys = CHANNEL_TO_PLAN_PLATFORMS[channel] ?? [channel.toLowerCase()];
    let conversions = 0;
    let revenue = 0;
    let hasConversions = false;
    let hasRevenue = false;
    let frequency: number | null = null;

    for (const key of keys) {
        const t = targets[key];
        if (!t || typeof t !== 'object') continue;
        if (frequency == null && t.frequency != null) {
            const f = Number(t.frequency);
            if (Number.isFinite(f)) frequency = f;
        }
        if (t.conversions != null) {
            const c = Number(t.conversions);
            if (Number.isFinite(c)) { conversions += c; hasConversions = true; }
        }
        if (t.revenue != null) {
            const r = Number(t.revenue);
            if (Number.isFinite(r)) { revenue += r; hasRevenue = true; }
        }
    }

    const conv = hasConversions ? Math.round(conversions) : null;
    const rev = hasRevenue ? round2(revenue) : null;
    return {
        frequency: frequency != null && frequency > 0 ? frequency : null,
        conversions: conv,
        revenue: rev,
        cpa: conv != null && channelCost != null && channelCost > 0 ? round2(channelCost / conv) : null,
        roas: rev != null && channelCost != null && channelCost > 0 ? round2(rev / channelCost) : null,
    };
}

interface IFieldDef {
    key: keyof IFormState;
    label: string;
    type?: 'number' | 'select';
    options?: string[];
    step?: string;
    prefix?: string;
    suffix?: string;
    placeholder?: string;
}

interface IFieldGroup {
    title: string;
    fields: IFieldDef[];
}

/** Categorical media-buying models selectable for a target. */
const BUYING_MODELS = [
    'Auction',
    'Reservation',
    'Reach & Frequency',
    'Programmatic Guaranteed',
    'Preferred Deal',
    'Private Marketplace',
    'Open Exchange',
    'Fixed CPM',
    'CPC',
    'CPA / CPL',
    'Hybrid',
    'Other',
];

const fieldGroups: IFieldGroup[] = [
    {
        title: 'Strategy & Audience',
        fields: [
            { key: 'buyingModel', label: 'Buying Model', type: 'select', options: BUYING_MODELS },
            { key: 'audienceSize', label: 'Audience Size', placeholder: 'e.g. 1500000' },
        ],
    },
    {
        title: 'Delivery Targets',
        fields: [
            { key: 'targetImpressions', label: 'Target Impressions', placeholder: '0' },
            { key: 'targetClicks', label: 'Target Clicks', placeholder: '0' },
            { key: 'targetCtr', label: 'Target CTR', suffix: '%', step: '0.01' },
            { key: 'targetFrequency', label: 'Target Frequency', step: '0.01' },
        ],
    },
    {
        title: 'Efficiency Targets',
        fields: [
            { key: 'targetCpc', label: 'Target CPC', prefix: '$', step: '0.01' },
            { key: 'targetCpm', label: 'Target CPM', prefix: '$', step: '0.01' },
            { key: 'targetCpa', label: 'Target CPA', prefix: '$', step: '0.01' },
            { key: 'targetCpl', label: 'Target CPL', prefix: '$', step: '0.01' },
        ],
    },
    {
        title: 'Outcome Targets',
        fields: [
            { key: 'targetRoas', label: 'Target ROAS', suffix: 'x', step: '0.01' },
            { key: 'targetLeads', label: 'Target Leads', placeholder: '0' },
            { key: 'targetConversions', label: 'Target Conversions', placeholder: '0' },
            { key: 'targetRevenue', label: 'Target Revenue', prefix: '$', step: '0.01' },
        ],
    },
    {
        title: 'Budget & Flight',
        fields: [
            { key: 'initialInvestment', label: 'Initial Investment', prefix: '$', step: '0.01' },
            { key: 'dailyBudget', label: 'Daily Budget', prefix: '$', step: '0.01' },
            { key: 'lifetimeBudget', label: 'Lifetime Budget', prefix: '$', step: '0.01' },
        ],
    },
];

/**
 * Options for a select field, including the currently-saved value when it is
 * not part of the predefined list (so older/custom values are preserved).
 */
function selectOptions(field: IFieldDef): string[] {
    const options = [...(field.options || [])];
    const current = String((form as any)[field.key] ?? '').trim();
    if (current && !options.includes(current)) options.push(current);
    return options;
}

const scopeLabel = 'Ad set / Ad group';
</script>

<template>
    <Teleport to="body">
        <div
            v-if="modelValue"
            class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:p-8"
            @click.self="close"
        >
            <div class="w-full max-w-3xl rounded-xl bg-white shadow-xl">
                <!-- Header -->
                <div class="flex items-start justify-between gap-3 border-b border-gray-100 p-5">
                    <div>
                        <h3 class="text-base font-semibold text-gray-900">
                            {{ target ? 'Edit' : 'Set' }} {{ scopeLabel }} Targets
                        </h3>
                        <p class="mt-0.5 text-xs text-gray-500">
                            {{ entity.name || entity.id }}
                            <span class="text-gray-400">·</span>
                            {{ scope.channel || 'unknown channel' }}
                        </p>
                    </div>
                    <button
                        class="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 cursor-pointer"
                        @click="close"
                    >
                        <font-awesome-icon :icon="['fas', 'times']" />
                    </button>
                </div>

                <!-- Body -->
                <div class="max-h-[70vh] space-y-5 overflow-y-auto p-5">
                    <div v-if="error" class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{{ error }}</div>

                    <!-- Apply from aligned plan -->
                    <div class="flex items-start justify-between gap-3 rounded-lg border border-indigo-100 bg-indigo-50/60 px-3 py-2.5">
                        <p v-if="planApplyMessage" class="text-xs text-indigo-900">{{ planApplyMessage }}</p>
                        <p v-else class="text-xs text-indigo-700">
                            Pre-fill budget, currency, and flight dates from the paid media plan aligned with this project.
                        </p>
                        <button
                            type="button"
                            class="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            :disabled="applyingPlan"
                            @click="applyFromPlan"
                        >
                            <font-awesome-icon :icon="['fas', 'bullseye']" class="w-3 h-3" />
                            {{ applyingPlan ? 'Applying…' : 'Apply from aligned plan' }}
                        </button>
                    </div>

                    <div v-for="group in fieldGroups" :key="group.title">
                        <h4 class="mb-2 text-[11px] font-semibold uppercase tracking-wide text-gray-500">{{ group.title }}</h4>
                        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            <div v-for="field in group.fields" :key="field.key">
                                <label class="mb-1 block text-[11px] font-medium text-gray-600">{{ field.label }}</label>
                                <select
                                    v-if="field.type === 'select'"
                                    v-model="(form as any)[field.key]"
                                    class="w-full rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-sm text-gray-900 focus:border-indigo-400 focus:outline-none"
                                >
                                    <option value="">Select…</option>
                                    <option v-for="opt in selectOptions(field)" :key="opt" :value="opt">{{ opt }}</option>
                                </select>
                                <div
                                    v-else
                                    class="flex items-center rounded-lg border border-gray-200 focus-within:border-indigo-400 focus-within:ring-1 focus-within:ring-indigo-200"
                                >
                                    <span v-if="field.prefix" class="pl-2.5 text-xs text-gray-400">{{ field.prefix }}</span>
                                    <input
                                        v-model.number="(form as any)[field.key]"
                                        type="number"
                                        :step="field.step || '1'"
                                        :placeholder="field.placeholder"
                                        class="w-full bg-transparent px-2.5 py-2 text-sm text-gray-900 focus:outline-none"
                                    >
                                    <span v-if="field.suffix" class="pr-2.5 text-xs text-gray-400">{{ field.suffix }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Flight dates + currency -->
                    <div>
                        <h4 class="mb-2 text-[11px] font-semibold uppercase tracking-wide text-gray-500">Timeline & Currency</h4>
                        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-gray-600">Flight Start</label>
                                <input v-model="form.flightStartDate" type="date" class="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-sm focus:border-indigo-400 focus:outline-none">
                            </div>
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-gray-600">Flight End</label>
                                <input v-model="form.flightEndDate" type="date" class="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-sm focus:border-indigo-400 focus:outline-none">
                            </div>
                            <div>
                                <label class="mb-1 block text-[11px] font-medium text-gray-600">Currency</label>
                                <input v-model="form.currency" type="text" placeholder="USD" maxlength="10" class="w-full rounded-lg border border-gray-200 px-2.5 py-2 text-sm focus:border-indigo-400 focus:outline-none">
                            </div>
                        </div>
                    </div>

                    <!-- Notes -->
                    <div>
                        <label class="mb-1 block text-[11px] font-medium text-gray-600">Notes</label>
                        <textarea
                            v-model="form.notes"
                            rows="3"
                            placeholder="Assumptions, benchmarks, context for these targets…"
                            class="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-indigo-400 focus:outline-none"
                        />
                    </div>
                </div>

                <!-- Footer -->
                <div class="flex items-center justify-between gap-3 border-t border-gray-100 p-4">
                    <button
                        v-if="target"
                        class="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                        :disabled="isSaving"
                        @click="handleDelete"
                    >
                        Delete targets
                    </button>
                    <span v-else />

                    <div class="flex items-center gap-2">
                        <button
                            class="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 cursor-pointer"
                            :disabled="isSaving"
                            @click="close"
                        >
                            Cancel
                        </button>
                        <button
                            class="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
                            :disabled="isSaving || !scope.projectId"
                            @click="handleSubmit"
                        >
                            {{ isSaving ? 'Saving…' : 'Save targets' }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>
