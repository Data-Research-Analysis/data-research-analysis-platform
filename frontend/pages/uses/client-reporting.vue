<script setup lang="ts">
import screenshotImage from '/assets/images/template-ai.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Client reporting tool for agencies | DRA", "Automate client reporting that ties results back to the plan. DRA maps actuals to plan targets so every report proves what the spend delivered.", `${siteUrl}/uses/client-reporting`),
]);

useHead({
    title: "Client reporting tool for agencies | DRA",
    meta: [
        { name: 'description', content: "Automate client reporting that ties results back to the plan. DRA maps actuals to plan targets so every report proves what the spend delivered." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Client reporting tool for agencies" },
        { property: 'og:description', content: "Automate client reporting that ties results back to the plan. DRA maps actuals to plan targets so every report proves what the spend delivered." },
        { property: 'og:url', content: `${siteUrl}/uses/client-reporting` },
        { name: 'twitter:title', content: "Client reporting tool for agencies" },
        { name: 'twitter:description', content: "Automate client reporting that ties results back to the plan. DRA maps actuals to plan targets so every report proves what the spend delivered." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/client-reporting` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Client reporting tool for agencies</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A client reporting tool for agencies maps actual results back to the plan your client approved. DRA reports against targets, not against a generic baseline. Every client report proves what the spend delivered, in one view your client and your CFO both trust.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What is automated client reporting used for?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>It is used to end the month-end scramble. Teams waste 14.5 hours a week pulling data and building reports by hand. That time disappears when the report is planned the same way the campaigns are.</p>
                    <p>DRA compares the actuals against the plan targets you set at launch. CPA, CPL, CTR, and ROAS show as measured against the forecast. The client sees progress, not a pile of disconnected numbers.</p>
                    <p>Automated reporting also protects the account. When a channel underperforms, the report shows it against the target early. You fix it before renewal conversation, not after.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you report media results to clients?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Report the plan, not the platform activity. The client approved a channel plan with targets. Show results against those targets, channel by channel, with the variance explained.</p>
                    <p>DRA keeps the actuals syncing back from the ad platforms. Your report builds itself from that data. Add the commentary and the recommendation, and the client gets a report that reads like a strategy update, not a data dump.</p>
                    <p>Recurring reporting becomes repeatable. Same format, same targets, same proof. The client learns how to read it, which means less back-and-forth for your team.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Report template preview in the report builder" caption="A report template, build-ready for client readout" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does reporting tie back to the media plan?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The plan sets the targets. Reporting measures against them. DRA writes CTR, CPC, CPA, CPL, ROAS, budgets, and flight dates into campaign records at launch. Actuals sync back against those same records.</p>
                    <p>That closes the loop from strategy to proof. The channel that beat its plan target gets more budget. The channel that missed gets reviewed. Every decision cites the plan, so every report is defensible.</p>
                    <p>Most reporting tools start after the plan. DRA starts at the plan and reports against it. The client's story is consistent from kickoff to quarter-end.</p>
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
