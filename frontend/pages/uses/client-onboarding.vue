<script setup lang="ts">
import screenshotImage from '/assets/images/plan-media-builder-1.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Paid media onboarding tool for agencies | DRA", "Stand up new client accounts fast. DRA converts a client brief and website into a launch-ready media plan at onboarding, so you start billing sooner.", `${siteUrl}/uses/client-onboarding`),
]);

useHead({
    title: "Paid media onboarding tool for agencies | DRA",
    meta: [
        { name: 'description', content: "Stand up new client accounts fast. DRA converts a client brief and website into a launch-ready media plan at onboarding, so you start billing sooner." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Paid media onboarding tool for agencies" },
        { property: 'og:description', content: "Stand up new client accounts fast. DRA converts a client brief and website into a launch-ready media plan at onboarding, so you start billing sooner." },
        { property: 'og:url', content: `${siteUrl}/uses/client-onboarding` },
        { name: 'twitter:title', content: "Paid media onboarding tool for agencies" },
        { name: 'twitter:description', content: "Stand up new client accounts fast. DRA converts a client brief and website into a launch-ready media plan at onboarding, so you start billing sooner." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/client-onboarding` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Paid media onboarding tool for agencies</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A paid media onboarding tool for agencies turns a new client's website and brief into a launch-ready plan before the kickoff momentum fades. Stand up the account. Set the targets. Start billing sooner. No four-week research cycle at the start of every engagement.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you speed up marketing client onboarding?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Automate the discovery grind. The slow way is a four-week onboarding: kickoff deck, spreadsheet research, budget draft, client redlines, then the real plan. Every new account repeats the same work from zero.</p>
                    <p>DRA runs the first 12 planning steps on a website alone. Paste the URL. Add a one-page brief. The Plan Studio researches the market, audience, and channels, then delivers a channel-by-channel plan. Your team reviews the gates and approves. The client sees a real plan in days, not weeks.</p>
                    <p>Faster onboarding is a billing lever. New accounts become billable sooner. Your delivery team stops rebuilding the same research for the fifth time. Speed compounds across your whole roster.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does onboarding software build a plan from a brief?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The brief sets the direction. The tool does the legwork. You type what the client wants: markets, channels, budget, and goals. DRA matches that brief to the researched website and runs the fixed 18-step pipeline.</p>
                    <p>Each step produces a working artifact: market view, audience view, channel allocation, budget and flight dates, creative brief, ad copy, tracking setup, and a QA checklist. Five human gates sit between the steps. Your planner approves every major decision. The tool never acts without you.</p>
                    <p>The output is a ZIP plan pack. Markdown, JSON, CSV, XLSX media plan and checklists, a PPTX strategy deck, and HTML. That pack is the onboarding handoff: account team, media buyer, and client all read the same plan.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Client briefing dialog to start a paid media plan" caption="Client briefing dialog" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What does a marketing onboarding tool do for agencies?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>A real one ends with a launchable plan, not a PDF. It writes the targets into campaign records. CTR, CPC, CPA, CPL, ROAS, budgets, and flight dates land in the platforms. The client's first month starts with targets already set.</p>
                    <p>It also flags what a human would miss. Budgets that do not match the brief. Channels with no audience. Targets that contradict the market research. Your planner fixes those before launch, not after the first bad week.</p>
                    <p>That is the difference between an onboarding tool and a document generator. One stands the account up. The other leaves you holding a PDF and a clock that is already running.</p>
                </div>

            </div>
        </section>

        <section class="bg-primary-blue-100 w-full py-20 px-6">
            <div class="max-w-3xl mx-auto text-center">
                <div class="w-72 mx-auto mb-6">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
                <p class="text-blue-100 text-lg leading-relaxed">
                    Run a free client plan now. The first 12 steps run on a website alone, no signup required. Keep the plan when you register. Prove the next one to your CFO.
                </p>
            </div>
        </section>

        <partner-trust-badges />
        <hub-articles />
    </div>
</template>
