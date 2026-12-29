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
    getWebPageSchema("Media budget forecasting for in-house teams | DRA", "Media budget forecasting for in-house teams: set forecast targets per channel and show leadership what actuals delivered against them.", `${siteUrl}/uses/budget-forecasting-inhouse`),
]);

useHead({
    title: "Media budget forecasting for in-house teams | DRA",
    meta: [
        { name: 'description', content: "Media budget forecasting for in-house teams: set forecast targets per channel and show leadership what actuals delivered against them." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Media budget forecasting for in-house teams" },
        { property: 'og:description', content: "Media budget forecasting for in-house teams: set forecast targets per channel and show leadership what actuals delivered against them." },
        { property: 'og:url', content: `${siteUrl}/uses/budget-forecasting-inhouse` },
        { name: 'twitter:title', content: "Media budget forecasting for in-house teams" },
        { name: 'twitter:description', content: "Media budget forecasting for in-house teams: set forecast targets per channel and show leadership what actuals delivered against them." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/budget-forecasting-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Media budget forecasting for in-house teams</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Media budget forecasting for in-house teams sets forecast targets up front, then tracks actuals against them. DRA forecasts channel outcomes before spend and proves the result after. When finance asks what happened, you answer with the variance, not a shrug.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you forecast an internal media budget?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Forecast per channel, before the money moves. DRA takes the brand brief, the website, and the total budget, then allocates across Search, Display, and Meta with expected performance. CTR, CPC, CPA, CPL, and ROAS targets fall out of the researched analysis.</p>
                    <p>The internal team gets a forecast it can defend. Budget reviews shift from asking for money blind to showing what each channel is planned to produce. Leadership approves numbers attached to expectations.</p>
                    <p>The forecast is the baseline the actuals compare against. Every channel, every month, the plan holds the target. Variance shows where the forecast held and where the market moved.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does media budget forecasting for in-house teams handle a cut?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start with the forecast you set, then track every channel against it. DRA shows each channel's forecast and its contribution to the target. When a channel underdelivers, the plan surfaces the variance so the team reallocates within the floors and caps before the gap widens.</p>
                    <p>The team presents the plan-versus-actual view in the platform's own terms: the target, the spend, and the variance per channel. Leadership decides with the numbers in front of them instead of approving a blind reduction.</p>
                    <p>That is the difference between a cost dialogue and a business dialogue. Marketing shows what each channel is on track to deliver, in revenue units leadership already tracks.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Budget allocation view showing planned spend across channels" caption="Planned spend across channels, before a dollar is spent" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you defend the budget to the CFO?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Defend with actuals, not anecdotes. The CFO sees the plan with its forecast, then the actuals that came back against it. Every line item has a number behind it and a proof mechanism in front of it.</p>
                    <p>DRA syncs actuals back and compares them to the forecast. When channels beat target, the data argues for the budget. When they miss, the variance explains why and what changes next.</p>
                    <p>Budget defense becomes a monthly proof loop. Marketing and finance read the same plan, the same actuals, and the same variance. The trust conversation stops happening, because the numbers do the talking.</p>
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
