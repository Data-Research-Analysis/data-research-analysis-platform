<script setup lang="ts">
import targetsFormImage from '/assets/images/north_star_targets_form.webp';
import targetsVsActualImage from '/assets/images/north_star_targets_vs_actual.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Track media plan vs actuals in-house | DRA", "Track media plan vs actuals in-house: compare targets to live results, flag underperformance early, and show leadership the plan is on track.", `${siteUrl}/uses/plan-vs-actual-inhouse`),
]);

useHead({
    title: "Track media plan vs actuals in-house | DRA",
    meta: [
        { name: 'description', content: "Track media plan vs actuals in-house: compare targets to live results, flag underperformance early, and show leadership the plan is on track." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Track media plan vs actuals in-house" },
        { property: 'og:description', content: "Track media plan vs actuals in-house: compare targets to live results, flag underperformance early, and show leadership the plan is on track." },
        { property: 'og:url', content: `${siteUrl}/uses/plan-vs-actual-inhouse` },
        { name: 'twitter:title', content: "Track media plan vs actuals in-house" },
        { name: 'twitter:description', content: "Track media plan vs actuals in-house: compare targets to live results, flag underperformance early, and show leadership the plan is on track." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/plan-vs-actual-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Track media plan vs actuals in-house</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Tracking media plan vs actuals in-house means seeing targets and live results in one view. DRA flags channel underperformance early, so the team corrects course before the month ends and leadership hears about it at readout.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you compare media plan targets to actuals internally?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Write the targets into the campaigns first. DRA pushes CTR, CPC, CPA, CPL, ROAS, budgets, and flight dates into campaign and ad set records. Actuals sync back and compare against those same records.</p>
                    <p>The internal view shows pacing per channel in real time. Green where the channel beats plan. Red where it falls behind. Variance on every target. Your team works from the live gap instead of the monthly reconstruction.</p>
                    <p>Internal tracking changes the readout. Leadership hears about problems the team already found, with a fix attached, instead of the reverse.</p>
                </div>
                <platform-screenshot :src="targetsFormImage" alt="Set Ad set / Ad group Targets form for defining north-star metrics" caption="Set North Star targets for a campaign or ad set" />
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you flag channel underperformance early?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Flag it by comparing actuals to plan continuously. When a channel's CPA or ROAS drifts from target, the variance shows the moment the data lands. The team sees it in the plan versus actual view, not at the end of the quarter.</p>
                    <p>The comparison is structural because the plan set the targets. There is no debate about what success meant. The target was written at launch, and the variance is math.</p>
                    <p>Early flags make the fix cheap. Reallocate budget, adjust creative, or cut the loser while the month still has room to recover. Underperformance becomes a course correction instead of an explanation.</p>
                </div>
                <platform-screenshot :src="targetsVsActualImage" alt="North Star targets versus actual performance comparison" caption="Plan targets versus actual performance" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you show leadership the plan is on track?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Show pacing against target in the plan's own terms. The leadership view opens with where the plan stands, which channels carry it, and which need attention. The numbers match the plan they approved.</p>
                    <p>DRA keeps the report consistent. Same targets, same actuals, same variance format, month to month. Leadership learns to read it fast and stop asking for a new story every month.</p>
                    <p>On track, off track, and why. That is the whole leadership conversation. The plan versus actual loop delivers it continuously, with proof behind each status.</p>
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
