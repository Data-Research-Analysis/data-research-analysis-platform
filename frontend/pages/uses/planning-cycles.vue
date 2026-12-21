<script setup lang="ts">
import screenshotImage from '/assets/images/budget-allocation.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Marketing planning software for QBRs | DRA", "Marketing planning software for QBRs that turns annual goals into monthly channel targets and proves the plan every quarterly review.", `${siteUrl}/uses/planning-cycles`),
]);

useHead({
    title: "Marketing planning software for QBRs | DRA",
    meta: [
        { name: 'description', content: "Marketing planning software for QBRs that turns annual goals into monthly channel targets and proves the plan every quarterly review." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Marketing planning software for QBRs" },
        { property: 'og:description', content: "Marketing planning software for QBRs that turns annual goals into monthly channel targets and proves the plan every quarterly review." },
        { property: 'og:url', content: `${siteUrl}/uses/planning-cycles` },
        { name: 'twitter:title', content: "Marketing planning software for QBRs" },
        { name: 'twitter:description', content: "Marketing planning software for QBRs that turns annual goals into monthly channel targets and proves the plan every quarterly review." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/planning-cycles` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Marketing planning software for QBRs</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Marketing planning software for QBRs turns client goals into a quarterly plan your team can present and your client can track. DRA runs the full planning cycle: strategy, channel allocation, targets, and the actuals to report against. One rhythm from kickoff to quarter-end.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you do quarterly media planning?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start with the client's goal, not last quarter's spreadsheet. What do they actually want: pipeline, revenue, new logos? Feed that into DRA with the website and the plan brief.</p>
                    <p>The Plan Studio produces the channel-by-channel plan with budget and flight dates. That becomes the QBR foundation. Every quarter you re-run against the current target, and the learned benchmarks from previous quarters sharpen the next allocation.</p>
                    <p>Quarterly planning becomes a repeatable rhythm instead of a scramble. Your team stops rebuilding the plan from scratch, and the client sees a cadence they can rely on.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you turn a yearly plan into monthly targets?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Break the annual number into a channel mix, then into months. DRA sets the targets per channel, per month, in the media plan. The client sees how the year becomes the quarter, and how the quarter becomes the month.</p>
                    <p>Those monthly targets are the same targets Publish writes into the campaign records. The platform runs against them. Actuals sync back. The client's QBR shows the plan, the targets, and the results in one view.</p>
                    <p>Monthly targets that track back to a yearly goal survive the quarter. The client stops challenging line items and starts reviewing progress against a plan they approved.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Budget allocation view showing planned spend across channels" caption="Planned spend across channels, ready to become monthly targets" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should marketing planning software for QBRs do?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>A tool that does the whole cycle, not a budgeting tab. Annual planning needs strategy, channel allocation, forecasts, and a way to prove results. Most martech covers one piece. DRA covers the front to back loop.</p>
                    <p>The annual plan becomes the source of truth. Each quarter re-runs against it, and the actuals update it. When the CFO asks where the money went, the answer is in the plan versus actual view, not a deck.</p>
                    <p>That closes the annual loop. Plan the year. Run the quarters. Prove the spend. Repeat with what you learned. DRA is built for that beat.</p>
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
