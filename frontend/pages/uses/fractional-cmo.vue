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
    getWebPageSchema("Fractional CMO toolbox | DRA", "A fractional CMO toolbox that gives one practitioner the planning and reporting firepower of a whole analytics team. Plan then prove.", `${siteUrl}/uses/fractional-cmo`),
]);

useHead({
    title: "Fractional CMO toolbox | DRA",
    meta: [
        { name: 'description', content: "A fractional CMO toolbox that gives one practitioner the planning and reporting firepower of a whole analytics team. Plan then prove." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Fractional CMO toolbox" },
        { property: 'og:description', content: "A fractional CMO toolbox that gives one practitioner the planning and reporting firepower of a whole analytics team. Plan then prove." },
        { property: 'og:url', content: `${siteUrl}/uses/fractional-cmo` },
        { name: 'twitter:title', content: "Fractional CMO toolbox" },
        { name: 'twitter:description', content: "A fractional CMO toolbox that gives one practitioner the planning and reporting firepower of a whole analytics team. Plan then prove." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/fractional-cmo` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Fractional CMO toolbox</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A fractional CMO toolbox gives one practitioner the planning and reporting firepower of a whole analytics team. DRA covers the full loop: research, channel plan, targets, tracking, and the proof you present to the CFO. Your client gets a team's output from one fractional hire.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What should a fractional CMO use for planning?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>You need one tool that covers the plan front to back. A fractional CMO cannot maintain five point solutions for markets, budgets, creative, and reporting. DRA runs the full planning pipeline from one brief.</p>
                    <p>The tool researches and plans a channel-by-channel strategy in minutes. It produces the deck, the media plan, and the checklists. Your time goes into client judgment, not into spreadsheet janitor work that burns 14.5 hours a week.</p>
                    <p>With a full planning stack in one place, a fractional CMO delivers like an in-house team. The output is executive-grade from day one.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do solo marketers plan paid media?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Plan inside the same tool you will prove with. The guest plan runs the first 12 steps on a website alone. A solo marketer builds a full channel plan in one session, no signup required, then keeps it on registration.</p>
                    <p>Solo planning falls apart when the plan cannot become campaigns and reports. DRA writes the targets into the platforms and syncs actuals back. One practitioner tracks the whole loop without a data team.</p>
                    <p>Your efficiency decides your billable rate. The faster the plan, the more clients you can carry, and the stronger the proof you bring to each board meeting.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Client briefing dialog to start a paid media plan" caption="Client briefing dialog" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What tools does a fractional CMO need?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>A plan builder, a target setter, a tracker, and a reporter. Those four jobs in one tool beat a stack of four tools that never talk to each other. DRA is built as that single loop.</p>
                    <p>You also need proof that survives finance. Plan versus actual, spend to outcome, and attribution that reconciles to the ledger. That is the layer that turns a fractional CMO into a trusted operator instead of a consultant with a deck.</p>
                    <p>One loop, one platform, one practitioner. That is a toolbox sized for the job.</p>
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
