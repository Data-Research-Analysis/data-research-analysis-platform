<script setup lang="ts">
import screenshotImage from '/assets/images/plan-media-builder-4.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("How to get executive buy-in for a media budget | DRA", "Learn how to get executive buy-in for a media budget with an exec-ready media plan and forecast that makes leadership approval a foregone conclusion.", `${siteUrl}/uses/executive-buy-in`),
]);

useHead({
    title: "How to get executive buy-in for a media budget | DRA",
    meta: [
        { name: 'description', content: "Learn how to get executive buy-in for a media budget with an exec-ready media plan and forecast that makes leadership approval a foregone conclusion." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "How to get executive buy-in for a media budget" },
        { property: 'og:description', content: "Learn how to get executive buy-in for a media budget with an exec-ready media plan and forecast that makes leadership approval a foregone conclusion." },
        { property: 'og:url', content: `${siteUrl}/uses/executive-buy-in` },
        { name: 'twitter:title', content: "How to get executive buy-in for a media budget" },
        { name: 'twitter:description', content: "Learn how to get executive buy-in for a media budget with an exec-ready media plan and forecast that makes leadership approval a foregone conclusion." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/executive-buy-in` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">How to get executive buy-in for a media budget</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Get executive buy-in with an exec-ready plan and forecast, not a pitch deck built on hope. DRA produces the channel plan, the numbers, and the proof mechanism leadership wants to see. Buy-in becomes the obvious outcome.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you pitch a media plan to leadership?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Pitch the plan leadership can verify, not the plan you hope they like. DRA produces a strategy deck, a channel-by-channel media plan, and a forecast with targets. The pitch is grounded in researched numbers before the meeting starts.</p>
                    <p>Structure the pitch around outcome. Show the market, the channel allocation, the forecast, and how results will be measured against it. Leadership buys a plan with a proof loop attached, not a promise.</p>
                    <p>An exec-ready deck also shortens the decision. When the numbers are consistent and the measurement is defined, the question stops being whether to fund and becomes what to start first.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How to get executive buy-in for a media budget with one plan.</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>A channel-by-channel allocation, a forecast with targets, and the proof mechanism. Leadership wants to see where the money goes, what it is expected to produce, and how they will know it worked.</p>
                    <p>DRA packages that as the strategy deck plus the XLSX media plan. Targets like CTR, CPC, CPA, CPL, and ROAS are written per channel. The plan communicates in the units finance already uses.</p>
                    <p>The exec-ready plan also includes variance. Leadership sees the channel allocations and knows the actuals will be compared against them. That is the difference between a budget ask and a business plan.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Build Studio results overview showing the list of generated files" caption="Build Studio results — generated files" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you justify tooling to the C-suite?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Justify tooling with work removed, not features added. A team that wastes 14.5 hours a week on manual data work buys back a full headcount worth of time with DRA. The C-suite funds time, accuracy, and defensible numbers.</p>
                    <p>Show the pipeline. The plan is built in minutes, targets go straight into the platforms, actuals sync back, and reporting is automated. Fewer tools, fewer meetings, fewer spreadsheets.</p>
                    <p>Tooling that closes the plan to proof loop earns its keep. The ROI story is the plan, the variance on it, and the CEO seeing marketing answer the CFO with actuals instead of anecdotes.</p>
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
