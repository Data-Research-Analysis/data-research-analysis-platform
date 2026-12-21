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
    getWebPageSchema("How to prove marketing ROI to the CFO | DRA", "Learn how to prove marketing ROI to the CFO: connect ad spend to revenue and present a plan-vs-actual report a CFO will actually sign off on.", `${siteUrl}/uses/roi-proof`),
]);

useHead({
    title: "How to prove marketing ROI to the CFO | DRA",
    meta: [
        { name: 'description', content: "Learn how to prove marketing ROI to the CFO: connect ad spend to revenue and present a plan-vs-actual report a CFO will actually sign off on." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "How to prove marketing ROI to the CFO" },
        { property: 'og:description', content: "Learn how to prove marketing ROI to the CFO: connect ad spend to revenue and present a plan-vs-actual report a CFO will actually sign off on." },
        { property: 'og:url', content: `${siteUrl}/uses/roi-proof` },
        { name: 'twitter:title', content: "How to prove marketing ROI to the CFO" },
        { name: 'twitter:description', content: "Learn how to prove marketing ROI to the CFO: connect ad spend to revenue and present a plan-vs-actual report a CFO will actually sign off on." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/roi-proof` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">How to prove marketing ROI to the CFO</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Prove ROI to the CFO with a plan the CFO already approved. DRA connects ad spend to revenue, shows which channels drive it, and tracks actuals against the plan targets. No dashboards that look great while the bank account says otherwise.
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
                    <p>Attribute the revenue to the channel, not to the platform's own numbers. DRA brings ad spend and revenue data into one model and allocates the credit across six attribution models, from first-touch to data-driven Shapley.</p>
                    <p>The CFO does not trust a single attribution story. They trust a plan with targets, actuals, and a variance. DRA shows each channel's spend against the revenue it produced, then reconciles it to the plan your client signed.</p>
                    <p>When the CFO asks which channel drove the pipeline, the answer is a model they can inspect, not a slide they have to take on faith.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How to prove marketing ROI to the CFO — what the report must show.</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The CFO wants four things. Spend per channel. Revenue per channel. A way to compare the two. And a reconciliation against the plan that was approved before the money moved.</p>
                    <p>DRA builds that in the plan versus actual view. Budget and flight dates sit next to the results that came back. The report opens with what the spend produced, and the CFO can drill from the summary to the model.</p>
                    <p>If the numbers do not match the bank account, the report is decoration. DRA connects the source data so the math tracks to the ledger, not to the marketing agency's optimism.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign Intelligence overview showing cross-channel spend, revenue, and ROAS" caption="Cross-channel spend, revenue, and ROAS in one view" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do agencies prove results to client executives?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Show the plan, the targets, the actuals, and the attribution in one view. The executive was asked to approve the budget. Show them what that approval produced.</p>
                    <p>DRA makes the proof repeatable across every client. The agency uses the same plan to prove the same loop, and the client executive learns to read the format. Replace the monthly trust conversation with a monthly proof conversation.</p>
                    <p>That proof is what renews the contract. ROI stops being an argument and becomes a report the agency can hand over and defend.</p>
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
