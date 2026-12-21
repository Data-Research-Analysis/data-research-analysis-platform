<script setup lang="ts">
import screenshotImage from '/assets/images/campaign-performance.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Marketing reporting software for in-house teams | DRA", "Marketing reporting software for in-house teams: one dashboard your CMO trusts, reporting media results against the plan leadership approved.", `${siteUrl}/uses/exec-reporting`),
]);

useHead({
    title: "Marketing reporting software for in-house teams | DRA",
    meta: [
        { name: 'description', content: "Marketing reporting software for in-house teams: one dashboard your CMO trusts, reporting media results against the plan leadership approved." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Marketing reporting software for in-house teams" },
        { property: 'og:description', content: "Marketing reporting software for in-house teams: one dashboard your CMO trusts, reporting media results against the plan leadership approved." },
        { property: 'og:url', content: `${siteUrl}/uses/exec-reporting` },
        { name: 'twitter:title', content: "Marketing reporting software for in-house teams" },
        { name: 'twitter:description', content: "Marketing reporting software for in-house teams: one dashboard your CMO trusts, reporting media results against the plan leadership approved." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/exec-reporting` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Marketing reporting software for in-house teams</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Marketing reporting software for in-house teams reports media results against the plan leadership approved. DRA maps actuals to plan targets, so the dashboard answers the question on the table: is the plan working? One view your CMO, your CFO, and your team all read.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you report media results to the CMO?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Report the plan, not the platform noise. The CMO approved a channel plan with targets. Show actual results against those targets, channel by channel, with the variance explained. DRA syncs the actuals and compares them to the plan automatically.</p>
                    <p>The CMO sees progress in the same units the board uses. CPA, CPL, ROAS, and revenue, against the forecast that was approved. No more translating platform dashboards into a story.</p>
                    <p>That stops the exec trust gap. Leadership stops guessing whether marketing works and starts reading a report that proves it, in their language, on their cadence.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should marketing reporting software for in-house teams show?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Spend, results, and variance against the plan. The dashboard opens with a status the executive can read in five seconds: where the plan stands, which channels over-deliver, which under-deliver, and what needs a decision.</p>
                    <p>DRA reports actuals against the approved targets and keeps the spend visible. Drill from the summary to the channel, the campaign, and the underlying data. The executive gets the headline, and the analyst gets the detail.</p>
                    <p>A good exec dashboard is not a wall of charts. It is a decision surface. The CMO sees what to act on, and the CFO sees the money reconciled to outcome.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign performance dashboard with spend, conversions, and ROAS by campaign" caption="Campaign performance against plan targets" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does reporting back internal KPIs?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Every KPI traces to the plan and its actuals. DRA sets the KPI targets in the plan, writes them into the campaigns, and compares the synced actuals back. Reporting is a review of progress, not a reconstruction after the month ends.</p>
                    <p>Internal KPI reporting used to cost the team hours of pull-and-paste. Teams waste 14.5 hours a week on that manual work. DRA closes it with automated sync and comparison. The analyst's time goes to strategy, not spreadsheet janitor work.</p>
                    <p>The KPI loop is stable month after month. Same metrics, same targets, same proof. Leadership learns the format, and trust replaces the monthly explanation meeting.</p>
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
