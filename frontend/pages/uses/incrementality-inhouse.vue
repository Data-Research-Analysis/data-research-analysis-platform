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
    getWebPageSchema("In-house media mix modeling software | DRA", "In-house media mix modeling software that puts MMM and incrementality inside your team — run measurement without an agency or a black box.", `${siteUrl}/uses/incrementality-inhouse`),
]);

useHead({
    title: "In-house media mix modeling software | DRA",
    meta: [
        { name: 'description', content: "In-house media mix modeling software that puts MMM and incrementality inside your team — run measurement without an agency or a black box." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "In-house media mix modeling software" },
        { property: 'og:description', content: "In-house media mix modeling software that puts MMM and incrementality inside your team — run measurement without an agency or a black box." },
        { property: 'og:url', content: `${siteUrl}/uses/incrementality-inhouse` },
        { name: 'twitter:title', content: "In-house media mix modeling software" },
        { name: 'twitter:description', content: "In-house media mix modeling software that puts MMM and incrementality inside your team — run measurement without an agency or a black box." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/incrementality-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">In-house media mix modeling software</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    In-house media mix modeling software puts MMM and incrementality inside the team. DRA measures each channel's true contribution to revenue, so leadership stops asking for an agency report and starts reading your own. Predictive and proven, all in one platform.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What should in-house media mix modeling software handle?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Run MMM where the spend data already lives. DRA connects the ad platforms and revenue into one unified model, then applies the media mix and attribution layer on top. No external data science partner required.</p>
                    <p>An in-house analyst runs the model from the workspace. The analysis uses the same campaigns, targets, and revenue the team already tracks. The model estimates contribution per channel and forecasts what budget moves would change.</p>
                    <p>The agency retainer becomes optional. The senior team keeps control of the measurement framework, and the proof stays inside the company.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do in-house teams measure incrementality?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Measure the lift the media itself caused, past last click. DRA runs incrementality testing against the plan and isolates what each channel added beyond the baseline. The CFO's hardest question gets a structural answer.</p>
                    <p>Six attribution models sit underneath, from first-touch to data-driven Shapley. The incrementality lens goes beyond them into the counterfactual the board actually cares about.</p>
                    <p>Measurement happens inside the platform, not in a separate experiment stack. Targets, spend, and measurement live on the same data, so the proof stays explainable end to end.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign Intelligence overview showing cross-channel spend, revenue, and ROAS" caption="Cross-channel spend, revenue, and ROAS in one view" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you build an internal measurement framework?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start from the plan targets, then layer the models. The framework sets what each channel must prove, then uses the attribution and MMM views to show it. Leadership reads the framework month after month, so trust builds by repetition.</p>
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
