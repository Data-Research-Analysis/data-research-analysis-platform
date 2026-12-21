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
    getWebPageSchema("Media plan tracking software | DRA", "Media plan tracking software that compares targets to live results in one view and flags over- and under-performing channels against the plan.", `${siteUrl}/uses/plan-vs-actual`),
]);

useHead({
    title: "Media plan tracking software | DRA",
    meta: [
        { name: 'description', content: "Media plan tracking software that compares targets to live results in one view and flags over- and under-performing channels against the plan." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Media plan tracking software" },
        { property: 'og:description', content: "Media plan tracking software that compares targets to live results in one view and flags over- and under-performing channels against the plan." },
        { property: 'og:url', content: `${siteUrl}/uses/plan-vs-actual` },
        { name: 'twitter:title', content: "Media plan tracking software" },
        { name: 'twitter:description', content: "Media plan tracking software that compares targets to live results in one view and flags over- and under-performing channels against the plan." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/plan-vs-actual` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Media plan tracking software</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Media plan tracking software shows plan targets and live results in one view. DRA flags over- and under-performing channels against your plan in real time, so you reallocate before the client asks why a channel missed.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you track a media plan against actuals?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Write the plan targets into the campaigns first. DRA pushes CTR, CPC, CPA, CPL, ROAS, budgets, and flight dates into campaign and ad set records. Then actuals sync back against those records.</p>
                    <p>The plan versus actual view compares them continuously. A channel pacing ahead of plan shows green. A channel falling behind shows the variance. Your team works from the gap instead of hunting through platform dashboards.</p>
                    <p>Real-time tracking changes the meeting. The client gets a status update pulled from the plan, not a screenshot someone made on Friday.</p>
                </div>
                <platform-screenshot :src="targetsFormImage" alt="Set Ad set / Ad group Targets form for defining north-star metrics" caption="Set North Star targets for a campaign or ad set" />
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should media plan tracking software compare?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The tool needs three things: the plan targets, the live actuals, and a comparison that flags variance. Most tools have live actuals but no plan to compare against. Most plan tools stop before the actuals exist.</p>
                    <p>DRA has both sides because it built the plan. The media plan sets the target. The platform brings the results back. The comparison is structural, not stitched together from two databases.</p>
                    <p>That structural link is the difference. You are not comparing your plan to a stranger's baseline. You are comparing the targets you set to the results that came from them.</p>
                </div>
                <platform-screenshot :src="targetsVsActualImage" alt="North Star targets versus actual performance comparison" caption="Plan targets versus actual performance" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">Why track live results against plan targets?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Because a plan with no live check is a wish. Early variance is the only chance to fix a month before it ends. Live tracking shows where budget should move while the move still matters.</p>
                    <p>It also protects the renewal. The client sees the plan pacing against targets every week. When a channel needs a change, the agency leads with the data instead of reacting to a client complaint.</p>
                    <p>Tracking turns the plan into a steering wheel. Forecast, compare, adjust, prove. That is the loop that keeps spend defensible from kickoff to close.</p>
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
