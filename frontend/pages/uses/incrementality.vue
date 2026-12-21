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
    getWebPageSchema("Incrementality testing tool for agencies | DRA", "An incrementality testing tool for agencies: MMM, incrementality, and media analytics in one platform, so you know what truly drove results.", `${siteUrl}/uses/incrementality`),
]);

useHead({
    title: "Incrementality testing tool for agencies | DRA",
    meta: [
        { name: 'description', content: "An incrementality testing tool for agencies: MMM, incrementality, and media analytics in one platform, so you know what truly drove results." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Incrementality testing tool for agencies" },
        { property: 'og:description', content: "An incrementality testing tool for agencies: MMM, incrementality, and media analytics in one platform, so you know what truly drove results." },
        { property: 'og:url', content: `${siteUrl}/uses/incrementality` },
        { name: 'twitter:title', content: "Incrementality testing tool for agencies" },
        { name: 'twitter:description', content: "An incrementality testing tool for agencies: MMM, incrementality, and media analytics in one platform, so you know what truly drove results." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/incrementality` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Incrementality testing tool for agencies</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    An incrementality testing tool for agencies answers what actually drove revenue, past last click. DRA brings media mix modeling, incrementality testing, and media analytics into one platform. The client sees what the spend produced, not what the last click claimed.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you run media mix modeling?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>You run the analysis where the spend data already lives. DRA connects the ad platforms and the revenue data into one model, then applies the attribution and MMM lens on top of that unified view.</p>
                    <p>The model estimates each channel's contribution to revenue across the full mix. Budget shifts produce a forecast of what changes. The CFO gets a defensible answer about what to protect, and the agency gets a basis for reallocation advice that holds up.</p>
                    <p>MMM without an agency is now practical. A small data team or a solo analyst can run the model without a dedicated econometrics stack.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should an incrementality testing tool for agencies measure?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Compare what happens with the ads against what would happen without them. Incrementality testing isolates the lift the media itself caused. DRA structures the test against the plan and measures it on the same data the plan uses.</p>
                    <p>Six attribution models sit underneath, from first-touch to data-driven Shapley. The incrementality view lifts beyond attribution into the question the CFO asks: would revenue have happened anyway?</p>
                    <p>Operate the test inside the platform, not through a separate experiment stack. The plan targets, the ad spend, and the measurement live in one place, so the proof is explainable.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign Intelligence overview showing cross-channel spend, revenue, and ROAS" caption="Cross-channel spend, revenue, and ROAS in one view" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What is MMM used for at an agency?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>MMM is used to defend media budgets with a causal story. The CFO stops asking about last-click CPA and starts asking about overall contribution. MMM answers with spend-to-outcome across the whole mix.</p>
                    <p>Agencies use it to move budget with evidence. Cut the channel with flat incrementality. Protect the channel with the highest contribution. The advice becomes harder to argue with, which is exactly what a retainer needs.</p>
                    <p>Run MMM in-house or hand it to the client as a proof artifact. Either way, it turns media analytics from reporting into an argument the agency wins.</p>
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
