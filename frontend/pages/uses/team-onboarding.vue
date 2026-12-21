<script setup lang="ts">
import screenshotImage from '/assets/images/plan-media-builder-3.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Marketing team onboarding tool | DRA", "A marketing team onboarding tool that keeps media planning centralized as you add new brands, regions, and team members onto one plan.", `${siteUrl}/uses/team-onboarding`),
]);

useHead({
    title: "Marketing team onboarding tool | DRA",
    meta: [
        { name: 'description', content: "A marketing team onboarding tool that keeps media planning centralized as you add new brands, regions, and team members onto one plan." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Marketing team onboarding tool" },
        { property: 'og:description', content: "A marketing team onboarding tool that keeps media planning centralized as you add new brands, regions, and team members onto one plan." },
        { property: 'og:url', content: `${siteUrl}/uses/team-onboarding` },
        { name: 'twitter:title', content: "Marketing team onboarding tool" },
        { name: 'twitter:description', content: "A marketing team onboarding tool that keeps media planning centralized as you add new brands, regions, and team members onto one plan." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/team-onboarding` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Marketing team onboarding tool</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A marketing team onboarding tool puts every brand, region, and new hire on one plan. DRA builds a fresh plan from each website and brief, then keeps the whole team on the same targets, the same processes, and the same proof.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you onboard new brands or regions quickly?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Create a plan from the brand's website and brief. DRA completes the research and planning in minutes. The brand gets a working channel plan before the integration team finishes its intro deck.</p>
                    <p>The new brand enters the same pipeline as every other brand. Same gates, same artifacts, same reporting. Centralized planning means the new region does not invent its own process on day one.</p>
                    <p>Speed here compounds. The faster a brand onboards, the quicker its targets land in the platforms, and the sooner leadership sees the new region on the same KPI report as the rest.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do new team members pick up the media plan?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>They read the plan, not a wiki. Every DRA plan ships as a readable package: strategy deck, media plan workbook, setup checklists, and the campaign structure. A new hire sees the target, the channel mix, and the proof loop in one artifact.</p>
                    <p>The plan answers the questions new analysts have: what are we trying to hit, where are we spending, and how do we know it works? No tribal knowledge required, because the plan is the source of truth.</p>
                    <p>That turns onboarding from weeks of shadowing into a guided read of the actual asset. The team scales without the senior people repeating the explanation for every hire.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Generated client briefing document" caption="Built client briefing document" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should a marketing team onboarding tool centralize?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>One workspace, one credit pool, unlimited seats. Every plan, target, and report lives in the same workspace. A growing team does not bolt on seats per person; the whole team works from the same source of truth.</p>
                    <p>Centralize the process, not the headcount. Each brand still gets its own plan and governance gates, but they share the pipeline and the measurement. The exec team sees all of it in one reporting view.</p>
                    <p>That is how planning stays centralized at 5 people and stays centralized at 30. The structure scales, and the process stays the same.</p>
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
