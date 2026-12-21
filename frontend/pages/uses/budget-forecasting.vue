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
    getWebPageSchema("Media budget forecasting tool | DRA", "A media budget forecasting tool that projects channel results before a dollar is spent and defends the budget to the CFO with trackable targets.", `${siteUrl}/uses/budget-forecasting`),
]);

useHead({
    title: "Media budget forecasting tool | DRA",
    meta: [
        { name: 'description', content: "A media budget forecasting tool that projects channel results before a dollar is spent and defends the budget to the CFO with trackable targets." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Media budget forecasting tool" },
        { property: 'og:description', content: "A media budget forecasting tool that projects channel results before a dollar is spent and defends the budget to the CFO with trackable targets." },
        { property: 'og:url', content: `${siteUrl}/uses/budget-forecasting` },
        { name: 'twitter:title', content: "Media budget forecasting tool" },
        { name: 'twitter:description', content: "A media budget forecasting tool that projects channel results before a dollar is spent and defends the budget to the CFO with trackable targets." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/budget-forecasting` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Media budget forecasting tool</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A media budget forecasting tool shows what channel results look like before a dollar is spent. DRA sets forecast targets per channel, then tracks actuals against them. The client approves a budget with a forecast attached, and you prove the actuals in the same view.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you forecast ad budget allocation?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Put a number on every channel before the campaign runs. DRA takes the website, the brief, and the total budget, then splits it across Search, Display, and Meta with expected performance per channel.</p>
                    <p>The forecast is not a guess. It is built on the market research, the audience view, and learned benchmarks from the platform. CTR, CPC, CPA, CPL, and ROAS targets fall out of the analysis. The client sees where the money goes and what it is expected to produce.</p>
                    <p>With a forecast attached, budget discussion changes. The client stops negotiating a lump sum and starts reviewing an allocation that maps to results.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does a media budget forecasting tool defend the budget to the CFO?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Show the forecast before the spend, then show the actuals against it. The CFO stops trusting vibes and starts trusting the plan versus actual view. DRA writes the forecast targets into campaign records, and real results sync back.</p>
                    <p>The defense is the loop, not the deck. You planned X, you spent X, and results tracked to the plan. When a channel underperforms, the variance shows early, and you reallocate with the data on the table.</p>
                    <p>That is how media budget proposals survive finance review. Every line has a forecast behind it and a proof mechanism in front of it.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Budget allocation view showing planned spend across channels" caption="Planned spend across channels, before a dollar is spent" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What is media budget forecasting used for?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>It is used to answer one question before the money moves: what will this spend produce? Agencies use it to set client expectations, structure proposals, and prove delivery after the fact.</p>
                    <p>It also protects against over-promising. The forecast is built on researched benchmarks, so the plan lands in a defensible range. If the market changes, the actuals show it, and the next forecast learns from it.</p>
                    <p>Forecasting turns the budget from a cost to be cut into a plan to be approved. That is the money conversation every agency wants.</p>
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
