<script setup lang="ts">
import screenshotImage from '/assets/images/plan-media-builder-2.webp';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("Market research brief tool for in-house teams | DRA", "A market research brief tool for in-house teams: fast market, audience, and competitor grounding before a product launch, without leaving your stack.", `${siteUrl}/uses/market-briefs-inhouse`),
]);

useHead({
    title: "Market research brief tool for in-house teams | DRA",
    meta: [
        { name: 'description', content: "A market research brief tool for in-house teams: fast market, audience, and competitor grounding before a product launch, without leaving your stack." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Market research brief tool for in-house teams" },
        { property: 'og:description', content: "A market research brief tool for in-house teams: fast market, audience, and competitor grounding before a product launch, without leaving your stack." },
        { property: 'og:url', content: `${siteUrl}/uses/market-briefs-inhouse` },
        { name: 'twitter:title', content: "Market research brief tool for in-house teams" },
        { name: 'twitter:description', content: "A market research brief tool for in-house teams: fast market, audience, and competitor grounding before a product launch, without leaving your stack." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/market-briefs-inhouse` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Market research brief tool for in-house teams</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A market research brief tool for in-house teams grounds a category, audience, and competitor view before launch, in minutes. DRA turns a website into the market layer your media plan sits on. Launch with research, not gut feel.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What should a market research brief tool for in-house teams do?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start with the product page, not the blank template. Paste the website into the Plan Studio, note the audience and the launch goal, and let DRA run the research steps. The market, audience, and channel views form in minutes.</p>
                    <p>The brief becomes the launch foundation. It feeds the media plan with the researched context leadership expects: category, competitors, and the audience that will actually convert. No external research agency, no two-week wait.</p>
                    <p>Internal teams move faster when the brief is instant. The window between product approval and launch closes, and the plan reflects the real market instead of a stale internal deck.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How do research briefs feed internal strategy?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The brief is the bridge between market reality and the plan. DRA's research layer feeds the channel allocation, the audience targeting, and the forecast. Strategy stops being invented and starts being derived.</p>
                    <p>Each internal decision traces back to the brief. Launch markets, audience segments, and budget splits all cite the researched view. When leadership challenges a choice, the research answers instead of the presenter guessing.</p>
                    <p>That alignment keeps internal teams consistent across brands. One research layer, one language, and plans that all stand on the same market foundation.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Generated client briefing document" caption="Built client briefing document" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How fast can you brief a category before a product launch?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>In the time it takes to paste a URL and write a goal. The guest plan runs the first 12 steps on a website alone, so an internal team briefs a category in a single session, no signup required.</p>
                    <p>That speed changes the launch calendar. Research no longer blocks the plan; it accelerates it. The team can brief a new category, a new region, or a product variant without reserving a week of analyst time.</p>
                    <p>Fast briefing means more launches considered. When research stops being the bottleneck, product and marketing can test more markets and prove faster which ones to scale.</p>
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
