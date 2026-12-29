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
    getWebPageSchema("Incrementality and MMM for agencies | DRA", "DRA's measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof. See what ships today and what is coming.", `${siteUrl}/uses/incrementality`),
]);

useHead({
    title: "Incrementality and MMM for agencies | DRA",
    meta: [
        { name: 'description', content: "DRA's measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof. See what ships today and what is coming." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Incrementality and MMM for agencies" },
        { property: 'og:description', content: "DRA's measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof." },
        { property: 'og:url', content: `${siteUrl}/uses/incrementality` },
        { name: 'twitter:title', content: "Incrementality and MMM for agencies" },
        { name: 'twitter:description', content: "DRA's measurement roadmap: media mix modeling and incrementality testing built on six attribution models and plan-versus-actual proof." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/incrementality` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Incrementality and MMM for agencies</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Go past last click. DRA measures true revenue contribution in stages: six attribution models and plan-versus-actual proof ship today, and incrementality testing and media mix modeling are the next step. The client sees what the spend produced, not what the last click claimed.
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
                    <p>Before incrementality, you stare down last-click bias. DRA already replaces it with six attribution models on the same data the plan uses: first-touch, last-touch, linear, time-decay, position-based, and data-driven Shapley. Compare them side by side and see where single-touch models lie.</p>
                    <p>Attribution answers who touched the conversion. Plan-versus-actual answers whether the targets held. DRA tracks actuals against the plan's targets, so every channel's over- or under-performance is visible in one view.</p>
                    <p>From there, the Budget Optimizer recommends reallocation within channel floors and caps. It is not last-click CPA dressed up as certainty — it is the first step toward defensible budget decisions.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What's next: incrementality and MMM</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Incrementality testing measures the lift the media itself caused. It compares what happened with the ads against what would have happened without them. DRA is building this on top of the same unified spend-and-revenue data the plan already uses, so the test checks the plan rather than a separate experiment stack.</p>
                    <p>Media mix modeling is the next layer: estimate each channel's contribution to revenue across the full mix and turn a budget shift into a forecast of what changes. This is on the DRA roadmap, delivered as a self-serve view so a small team can run it without a dedicated econometrics stack.</p>
                    <p>Both are in active development. When they ship, they will sit alongside the six attribution models and the plan-versus-actual loop, not replace them.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign Intelligence overview showing cross-channel spend, revenue, and ROAS" caption="Cross-channel spend, revenue, and ROAS in one view" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">Why it matters for your agency</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The goal is the same one your CFO is chasing: stop defending last-click CPA and start defending overall contribution. Six attribution models get you most of the way today. Incrementality and MMM will answer the harder question — would revenue have happened anyway?</p>
                    <p>Agencies move budget with evidence. Cut the channel with the flat contribution, protect the channel that drives it. When the measurement is grounded in the plan, the reallocation advice becomes harder to argue with — which is exactly what a retainer needs.</p>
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
