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
    getWebPageSchema("Media planning software for lean marketing teams | DRA", "Media planning software for lean marketing teams: a team of one or two gets enterprise-grade planning and proof without a big data team.", `${siteUrl}/uses/lean-inhouse`),
]);

useHead({
    title: "Media planning software for lean marketing teams | DRA",
    meta: [
        { name: 'description', content: "Media planning software for lean marketing teams: a team of one or two gets enterprise-grade planning and proof without a big data team." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Media planning software for lean marketing teams" },
        { property: 'og:description', content: "Media planning software for lean marketing teams: a team of one or two gets enterprise-grade planning and proof without a big data team." },
        { property: 'og:url', content: `${siteUrl}/uses/lean-inhouse` },
        { name: 'twitter:title', content: "Media planning software for lean marketing teams" },
        { name: 'twitter:description', content: "Media planning software for lean marketing teams: a team of one or two gets enterprise-grade planning and proof without a big data team." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/lean-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Media planning software for lean marketing teams</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Media planning software for lean marketing teams delivers enterprise-grade planning and proof without a big data team. DRA automates the research, the plan, and the reporting your small team cannot hire for. Two people, full-stack output.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What should media planning software for lean marketing teams do?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Work like a big team with a fraction of the payroll. DRA runs the 18-step planning pipeline from a website and a brief. Research, channel allocation, targets, and packaging come out automated, with human gates where judgment matters.</p>
                    <p>The team keeps the decisions. The tool removes the drudgery: the manual data pulling, the spreadsheet assembly, the report rebuilding that burns 14.5 hours a week. The team's hours go to strategy and review, not janitor work.</p>
                    <p>One plan, one workspace, unlimited seats. A lean team runs the whole loop without bolting on a tool per job.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What matters when you are a team of one or two?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Speed, coverage, and proof. One or two people cannot own five tools and a spreadsheet stack. The tool has to cover the whole loop, from the plan to the report, so nobody becomes the bottleneck.</p>
                    <p>Coverage matters. DRA handles market research, audience, channels, targets, tracking, and reporting in one workspace. The analyst is not building dashboards all week; the platform syncs and compares the data.</p>
                    <p>Proof matters most. A small team survives on defensible numbers. When the one analyst leaves, the plans and reports stay in the workspace. The knowledge is not trapped in one person.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="North Star targets versus actual performance" caption="Plan targets versus actual performance" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you do more with a small internal team?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Automate the pipeline and keep judgment in-house. DRA charges only when a run succeeds, so a small team pays for work done, not for idle infrastructure or per-seat licenses.</p>
                    <p>The credit pool is shared, so the whole team works on one balance without per-person costs. A lean team can run multiple brands on the same workspace and pool the planning work.</p>
                    <p>More output with fewer people is the lean promise. DRA delivers it by turning the manual hours into automated steps and the reports into a closed loop leadership reads.</p>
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
