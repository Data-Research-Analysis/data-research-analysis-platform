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
    getWebPageSchema("In-house measurement roadmap: MMM and incrementality | DRA", "DRA's in-house measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof. See what ships today.", `${siteUrl}/uses/incrementality-inhouse`),
]);

useHead({
    title: "In-house measurement roadmap: MMM and incrementality | DRA",
    meta: [
        { name: 'description', content: "DRA's in-house measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof. See what ships today." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "In-house measurement roadmap: MMM and incrementality" },
        { property: 'og:description', content: "DRA's in-house measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof." },
        { property: 'og:url', content: `${siteUrl}/uses/incrementality-inhouse` },
        { name: 'twitter:title', content: "In-house measurement roadmap: MMM and incrementality" },
        { name: 'twitter:description', content: "DRA's in-house measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/incrementality-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">In-house measurement roadmap: MMM and incrementality</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Move past last click inside your own team. DRA measures true revenue contribution in stages: six attribution models and plan-versus-actual proof ship today, and media mix modeling and incrementality testing are the next step. Predictive and proven, all in one platform.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What DRA measures today</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start where your spend data already lives. DRA connects the ad platforms and revenue into one unified view, then applies six attribution models on top: first-touch, last-touch, linear, time-decay, position-based, and data-driven Shapley. Compare them side by side and see where single-touch models lie.</p>
                    <p>An in-house analyst runs the analysis from the workspace, on the same campaigns, targets, and revenue the team already tracks. Plan-versus-actual shows whether the targets held, and learned benchmarks sharpen the next plan.</p>
                    <p>The agency retainer becomes optional for the daily measurement loop. Your team keeps control of the numbers, and the proof stays inside the company.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What's next: MMM and incrementality</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Incrementality measures the lift the media itself caused, past last click. It isolates what each channel added beyond the baseline. That is on the DRA roadmap, built against the plan so the test checks the plan rather than a separate experiment stack.</p>
                    <p>Media mix modeling is the next layer: estimate each channel's contribution to revenue across the full mix and forecast what a budget move would change. The CFO's hardest question — would revenue have happened anyway? — gets a structural answer.</p>
                    <p>Both are in active development. When they ship, they will sit alongside the six attribution models and the plan-versus-actual loop, not replace them.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign Intelligence overview showing cross-channel spend, revenue, and ROAS" caption="Cross-channel spend, revenue, and ROAS in one view" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you build an internal measurement framework?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start from the plan targets, then layer the models. The framework sets what each channel must prove, then uses the attribution views to show it today — and will add the MMM view when it ships. Leadership reads the framework month after month, so trust builds by repetition.</p>
                    <p>Companies without a dedicated data team can run it. The workspace pools credits and seats, so a small analytics function runs the full measurement loop without engineering support.</p>
                    <p>The framework becomes the internal source of truth. Budget asks, campaign reviews, and readouts all cite the same models. The measurement discussion ends, and the revenue discussion starts.</p>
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
