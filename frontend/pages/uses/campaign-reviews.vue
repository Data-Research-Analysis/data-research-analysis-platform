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
    getWebPageSchema("Post campaign analysis tool | DRA", "A post campaign analysis tool that benchmarks every campaign against its plan target, so cut-and-scale reviews are fast and objective.", `${siteUrl}/uses/campaign-reviews`),
]);

useHead({
    title: "Post campaign analysis tool | DRA",
    meta: [
        { name: 'description', content: "A post campaign analysis tool that benchmarks every campaign against its plan target, so cut-and-scale reviews are fast and objective." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Post campaign analysis tool" },
        { property: 'og:description', content: "A post campaign analysis tool that benchmarks every campaign against its plan target, so cut-and-scale reviews are fast and objective." },
        { property: 'og:url', content: `${siteUrl}/uses/campaign-reviews` },
        { name: 'twitter:title', content: "Post campaign analysis tool" },
        { name: 'twitter:description', content: "A post campaign analysis tool that benchmarks every campaign against its plan target, so cut-and-scale reviews are fast and objective." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/campaign-reviews` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Post campaign analysis tool</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A post campaign analysis tool benchmarks every campaign against its plan target, so reviews are fast, objective, and client-ready. Cut what failed. Scale what worked. DRA turns the post-campaign review into a repeatable winner.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What should a post campaign analysis tool measure?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Open with the plan target, not the story. DRA tracks each campaign against its own CTR, CPA, CPL, and ROAS target from the media plan. The review starts with which campaigns beat plan and which missed.</p>
                    <p>Variance analysis shows the why. Spend versus budget. Results versus forecast. The meeting stops debating opinion and starts deciding on gaps. Cut the losers, scale the winners, reallocate the rest.</p>
                    <p>A disciplined review repeats every cycle. The same format, the same targets, the same proof. Your team moves faster than the client, and the client trusts the process.</p>
                </div>
                <deliverable-proof src="/plan-decks/10-media-plan.pdf" title="DRA media plan workbook: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">Which campaigns get scaled and which get cut?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Campaigns that beat plan get budget. Campaigns that miss plan get reviewed. The rule is the plan target, set before launch, so the decision is math instead of mood.</p>
                    <p>Cut a campaign only after the review shows it cannot reach its target at a sane cost. Scale a campaign when it beats plan without burning budget. The variance report gives you the evidence for both calls.</p>
                    <p>Clients respect a decision with a number behind it. You show the target, the actual, and the recommendation. That is how a media plan review ends with a decision, not a debate.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Campaign performance dashboard with spend, conversions, and ROAS by campaign" caption="Campaign performance against plan targets" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do you run a campaign readout for clients?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Structure it like a plan review. Open with performance against the original plan targets. Show the winners with proof, the losers with a fix, and the budget moves with reasoning.</p>
                    <p>DRA gives you the variance view and the attribution to back each call. The readout becomes a clear, defensible report the client can take to their own leadership.</p>
                    <p>The readout is also the renewal. When every review proves the plan worked, the next quarter sells itself. Run the review on the plan, not on hope.</p>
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
