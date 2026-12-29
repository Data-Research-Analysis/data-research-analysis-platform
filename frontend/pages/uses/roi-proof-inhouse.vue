<script setup lang="ts">
import screenshotImage from '/assets/images/intelligence-overview.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("How to prove marketing ROI to the CFO | DRA", "How to prove marketing ROI to the CFO with in-house data: tie media spend to company revenue with attribution and plan-versus-actual proof.", `${siteUrl}/uses/roi-proof-inhouse`),
]);

useHead({
    title: "How to prove marketing ROI to the CFO | DRA",
    meta: [
        { name: 'description', content: "How to prove marketing ROI to the CFO with in-house data: tie media spend to company revenue with attribution and plan-versus-actual proof." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "How to prove marketing ROI to the CFO" },
        { property: 'og:description', content: "How to prove marketing ROI to the CFO with in-house data: tie media spend to company revenue with attribution and plan-versus-actual proof." },
        { property: 'og:url', content: `${siteUrl}/uses/roi-proof-inhouse` },
        { name: 'twitter:title', content: "How to prove marketing ROI to the CFO" },
        { name: 'twitter:description', content: "How to prove marketing ROI to the CFO with in-house data: tie media spend to company revenue with attribution and plan-versus-actual proof." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/roi-proof-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">How to prove marketing ROI to the CFO</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Prove marketing ROI to the CFO by connecting spend to revenue in a model they can inspect. DRA attributes revenue across channels and compares actuals to the plan targets finance already approved. The CFO gets a number that reconciles, not a deck that deflects.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you prove which channels drive revenue?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Attribute revenue across the full channel mix. DRA brings ad spend and revenue into one model and allocates credit across six attribution models, from first-touch to data-driven Shapley. The answer survives changing the attribution story.</p>
                    <p>Then show the plan context. The channel budget from the approved plan, the revenue each produced, and the variance. The CFO sees spend, outcome, and reconciliation in one view.</p>
                    <p>When the CFO asks which channel drove the pipeline, the answer is a model they can run, not a slide they must trust.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you tie media spend to company revenue?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Connect the spend data to the revenue data in one place. DRA ingests the ad platforms and the revenue source into a unified model, so every dollar of spend is joinable to a dollar of outcome.</p>
                    <p>Attribution models then split the credit honestly. The funnel, the UTM structure, and the gclid matching keep the joins correct. The CFO sees marketing spend mapped to revenue, and the mapping is auditable.</p>
                    <p>That is the moat a generic BI tool lacks. DRA is built for the paid media loop from plan to revenue, not a generic chart builder left for the analyst to wire up.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign Intelligence overview showing cross-channel spend, revenue, and ROAS" caption="Cross-channel spend, revenue, and ROAS in one view" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How to prove marketing ROI to the CFO with in-house measurement.</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Prove it with attribution and the plan the CFO already approved. In-house teams run the analysis in the platform: ad spend joined to revenue, credit allocated across six attribution models, and actuals compared to the plan targets. No separate experiment stack.</p>
                    <p>That is the payoff of working inside the same tool that built the plan. The analysis uses the campaign data, the plan targets, and the revenue the company already tracks. The CFO's hardest question is answered with the numbers, not a retainer's slide.</p>
                    <p>The proof changes the budget conversation. Marketing stops defending spend as a cost center and starts showing the revenue contribution of each channel. The CFO's questions become easier, because the answers are structural.</p>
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
