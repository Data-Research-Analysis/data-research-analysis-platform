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
    getWebPageSchema("Post campaign analysis tool for in-house teams | DRA", "A post campaign analysis tool for in-house teams that reviews every campaign against its plan target and shows leadership what gets scaled.", `${siteUrl}/uses/campaign-reviews-inhouse`),
]);

useHead({
    title: "Post campaign analysis tool for in-house teams | DRA",
    meta: [
        { name: 'description', content: "A post campaign analysis tool for in-house teams that reviews every campaign against its plan target and shows leadership what gets scaled." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Post campaign analysis tool for in-house teams" },
        { property: 'og:description', content: "A post campaign analysis tool for in-house teams that reviews every campaign against its plan target and shows leadership what gets scaled." },
        { property: 'og:url', content: `${siteUrl}/uses/campaign-reviews-inhouse` },
        { name: 'twitter:title', content: "Post campaign analysis tool for in-house teams" },
        { name: 'twitter:description', content: "A post campaign analysis tool for in-house teams that reviews every campaign against its plan target and shows leadership what gets scaled." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/campaign-reviews-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Post campaign analysis tool for in-house teams</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A post campaign analysis tool for in-house teams reviews every campaign against its own plan target. DRA shows what gets scaled, what gets cut, and what needs a fix. Readouts become objective, fast, and respected by leadership.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What should a post campaign analysis tool for in-house teams review?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Review against the plan target, not against a vibe. DRA compares each campaign's actual CTR, CPA, CPL, and ROAS to the target set at launch. The review starts with the variance, and the variance decides the conversation.</p>
                    <p>Winners get scaled. Losers get reviewed. Borderline cases get a fix and a re-test window. The variance report gives the internal team a clear, repeatable decision rule every cycle.</p>
                    <p>Internal reviews with a rule beat internal politics. The data decides, and the team argues about the fix, not about who was right.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you decide what to scale vs cut?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Scale what beats plan. Cut what cannot reach plan at a sane cost. The rule is set at planning time, so the decision at review time is mechanical. The variance report is the evidence.</p>
                    <p>Before scaling, check the constraints. Budget headroom, creative supply, audience capacity. DRA keeps the spend and the forecast visible, so a scale decision accounts for what a bigger budget is expected to produce.</p>
                    <p>Cutting with evidence protects the team. Nobody is playing favorites. The campaign missed its own target, and the report says so in numbers leadership can see.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign performance dashboard with spend, conversions, and ROAS by campaign" caption="Campaign performance against plan targets" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you run campaign readouts with leadership?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Structure the readout like a plan review. Open with performance against the approved targets. Show the winners with proof, the losers with a fix, and the budget moves with reasoning.</p>
                    <p>DRA gives the variance view and the attribution behind each call. The readout becomes a clear, defensible report leadership can take to the board. Same format every cycle builds trust in the process.</p>
                    <p>The readout is also the alignment moment. Leadership sees exactly what marketing learned, what changed, and what the next period is expected to deliver. Speed and evidence replace the annual trust argument.</p>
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
