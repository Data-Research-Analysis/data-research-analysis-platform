<script setup lang="ts">
import screenshotImage from '/assets/images/north_star_targets_vs_actual.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Marketing analytics software with SOC 2 | DRA", "Marketing analytics software with SOC 2 that meets enterprise security, procurement, and data governance requirements from day one — approved faster.", `${siteUrl}/uses/compliance-procurement`),
]);

useHead({
    title: "Marketing analytics software with SOC 2 | DRA",
    meta: [
        { name: 'description', content: "Marketing analytics software with SOC 2 that meets enterprise security, procurement, and data governance requirements from day one — approved faster." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Marketing analytics software with SOC 2" },
        { property: 'og:description', content: "Marketing analytics software with SOC 2 that meets enterprise security, procurement, and data governance requirements from day one — approved faster." },
        { property: 'og:url', content: `${siteUrl}/uses/compliance-procurement` },
        { name: 'twitter:title', content: "Marketing analytics software with SOC 2" },
        { name: 'twitter:description', content: "Marketing analytics software with SOC 2 that meets enterprise security, procurement, and data governance requirements from day one — approved faster." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/compliance-procurement` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Marketing analytics software with SOC 2</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Marketing analytics software with SOC 2 passes procurement on day one. DRA meets enterprise security, SOC 2, and data governance requirements, so the tool review never stalls the media plan.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you pass a security questionnaire for marketing tools?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Answer fast, because the review waits for no one. DRA ships the enterprise credentials the questionnaire checks for: SOC 2 posture, data governance, and clear handling of the ad and revenue data feeding the plan.</p>
                    <p>Document the controls up front. Who touches the data, where it lives, how it is protected, and how it is governed. DRA is hosted infrastructure with an open-source core, so the compliance conversation is direct.</p>
                    <p>Passing procurement changes the account story. The marketing team stops explaining the tool and starts explaining the plan, because security already passed.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should marketing analytics software with SOC 2 include?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The credentials first: security posture, SOC 2, and data governance. Then the operational evidence: who accesses the data, what the data is used for, and how deletions and retention work. DRA documents the plan data path from source to report.</p>
                    <p>It also includes predictable commercial terms. Credit-based pricing with an immutable ledger and spend caps is easier for procurement to model than open-ended seats. Every run charges only on success, and the ledger reconciles.</p>
                    <p>Procurement-ready means the platform works with enterprise review, not around it. The questionnaire is a passing checklist, and the evidence is clear enough for legal, security, and finance.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="North Star targets versus actual performance" caption="Plan targets versus actual performance" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you meet enterprise data governance requirements?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Meet them by design, not by retrofit. Data flows through governed connections, models, and reports with a clear lineage. The workspace owns one credit pool and the access controls sit with the admin.</p>
                    <p>The open-source core gives enterprises full visibility into what the software does. Self-hosting is available for full data ownership, which answers the strictest data residency questions on the table.</p>
                    <p>Governance is a business advantage here. When security clears early, the media plan starts on time. The tool becomes the one that does not slow enterprise marketing down.</p>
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
