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
    getWebPageSchema("Annual marketing planning software for in-house teams | DRA", "Annual marketing planning software for in-house teams that aligns quarters across departments and turns annual goals into monthly channel targets.", `${siteUrl}/uses/planning-cycles-inhouse`),
]);

useHead({
    title: "Annual marketing planning software for in-house teams | DRA",
    meta: [
        { name: 'description', content: "Annual marketing planning software for in-house teams that aligns quarters across departments and turns annual goals into monthly channel targets." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Annual marketing planning software for in-house teams" },
        { property: 'og:description', content: "Annual marketing planning software for in-house teams that aligns quarters across departments and turns annual goals into monthly channel targets." },
        { property: 'og:url', content: `${siteUrl}/uses/planning-cycles-inhouse` },
        { name: 'twitter:title', content: "Annual marketing planning software for in-house teams" },
        { name: 'twitter:description', content: "Annual marketing planning software for in-house teams that aligns quarters across departments and turns annual goals into monthly channel targets." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/planning-cycles-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Annual marketing planning software for in-house teams</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Annual marketing planning software for in-house teams turns company goals into channel targets every team can execute against. DRA builds the annual plan, breaks it into quarters and months, and carries the targets through to reporting. Alignment instead of aligned spreadsheets.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you plan marketing quarters across departments?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Build the annual plan once, then split it by quarter and channel. DRA takes the company goal and the brand websites, produces the channel-by-channel plan, and sets the targets that every department executes against.</p>
                    <p>Each quarter compares actuals to the planned targets. The plan becomes the shared reference across brand, acquisition, and demand teams. Everyone reports against the same numbers in the same tool.</p>
                    <p>Cross-department alignment falls out of the artifact. When the plan lives in one place with one set of numbers, quarterly alignment meetings become reviews of progress instead of debates over divergent spreadsheets.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you turn annual goals into monthly channel targets?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Break the year into quarters, then into months, and set a target per channel per period. DRA puts those monthly targets in the media plan and writes them into the campaign records at publish time.</p>
                    <p>Actuals sync back and compare against the monthly targets. The team sees pacing in real time, so a slow month surfaces early instead of showing up at the quarter-end readout.</p>
                    <p>Monthly targets that roll up to the annual number give leadership a straight line from goal to execution. The CFO follows the monthly actuals back to the quarter, and the quarter back to the year.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Budget allocation view showing planned spend across channels" caption="Planned spend across channels, ready to become monthly targets" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should annual marketing planning software for in-house teams handle?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The tool that keeps one plan authoritative from strategy to proof. DRA manages the annual plan as a single artifact with versioning, so the enterprise does not fork into regional copies that drift.</p>
                    <p>It also needs the reporting layer. Annual planning software that stops at the budget cannot prove the year. DRA's plan versus actual comparison holds every quarter accountable to the annual target.</p>
                    <p>Enterprise annual planning needs repeatability. The same rhythm every year, every quarter, every month. That is what a closed loop provides over a budgeting document.</p>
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
