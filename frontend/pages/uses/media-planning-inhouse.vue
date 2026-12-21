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
    getWebPageSchema("Media planning software for in-house teams | DRA", "Media planning software for in-house teams that builds one org-wide paid media plan aligned to internal marketing KPIs that survives leadership review.", `${siteUrl}/uses/media-planning-inhouse`),
]);

useHead({
    title: "Media planning software for in-house teams | DRA",
    meta: [
        { name: 'description', content: "Media planning software for in-house teams that builds one org-wide paid media plan aligned to internal marketing KPIs that survives leadership review." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Media planning software for in-house teams" },
        { property: 'og:description', content: "Media planning software for in-house teams that builds one org-wide paid media plan aligned to internal marketing KPIs that survives leadership review." },
        { property: 'og:url', content: `${siteUrl}/uses/media-planning-inhouse` },
        { name: 'twitter:title', content: "Media planning software for in-house teams" },
        { name: 'twitter:description', content: "Media planning software for in-house teams that builds one org-wide paid media plan aligned to internal marketing KPIs that survives leadership review." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/media-planning-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Media planning software for in-house teams</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Media planning software for in-house teams builds an org-wide plan that survives leadership review. DRA turns your websites and briefs into a channel-by-channel plan aligned to your marketing KPIs, then tracks actuals against it. One plan across brands, regions, and owners.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do in-house teams build an org-wide media plan?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start with the goals, then allocate channels to match. DRA takes each brand or business unit website and brief, runs the 18-step planning pipeline, and produces a channel-by-channel plan with the internal KPIs mapped to it.</p>
                    <p>The plan covers budget, flight dates, creative direction, and targets per channel. Leadership sees where money goes and what each channel is expected to produce. Your team gets one source of truth instead of five regional spreadsheets.</p>
                    <p>An org-wide plan changes the internal conversation. Marketing stops fighting for budget and starts presenting a plan that meets the CFO halfway.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you align channels to internal marketing KPIs?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Map every channel output to a KPI your leadership recognizes. Pipeline, revenue, CPL, ROAS. DRA sets targets per channel and ties them to the plan, so each channel is accountable to a number your team reports against.</p>
                    <p>The targets carry through to the platforms. Publish writes CTR, CPC, CPA, CPL, ROAS, budgets, and flight dates into campaign records. Actuals come back and compare against the same KPIs.</p>
                    <p>KPI alignment removes the disconnect between strategy and execution. The channel owner knows the number, the plan shows the number, and leadership sees progress in the same units they report to the board.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Client briefing dialog to start a paid media plan" caption="Client briefing dialog" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should media planning software for in-house teams manage?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>It should manage the full loop, not just the budget tab. Strategy, channel allocation, targets, campaign build, tracking, and the report that proves it. Most internal tools cover one slice, and the team stitches the rest together.</p>
                    <p>DRA manages the plan as one artifact. Versioned, packaged as a ZIP with XLSX, CSVs, a deck, and HTML. Everyone from media buyer to CFO reads the same plan, in the same numbers.</p>
                    <p>One managed loop shrinks the internal tax. Fewer meetings to reconcile spreadsheets, fewer surprises at readout, and a plan that holds up when leadership asks hard questions.</p>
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
