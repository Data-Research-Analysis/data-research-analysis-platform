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
    getWebPageSchema("Market research brief tool for agencies | DRA", "A market research brief tool for agencies: research the market, audience, and competitors, and turn it into a media plan foundation in minutes.", `${siteUrl}/uses/market-briefs`),
]);

useHead({
    title: "Market research brief tool for agencies | DRA",
    meta: [
        { name: 'description', content: "A market research brief tool for agencies: research the market, audience, and competitors, and turn it into a media plan foundation in minutes." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Market research brief tool for agencies" },
        { property: 'og:description', content: "A market research brief tool for agencies: research the market, audience, and competitors, and turn it into a media plan foundation in minutes." },
        { property: 'og:url', content: `${siteUrl}/uses/market-briefs` },
        { name: 'twitter:title', content: "Market research brief tool for agencies" },
        { name: 'twitter:description', content: "A market research brief tool for agencies: research the market, audience, and competitors, and turn it into a media plan foundation in minutes." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/market-briefs` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Market research brief tool for agencies</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A market research brief tool for agencies turns a website into a category, audience, and competitor view in minutes. Write the brief once. DRA does the research legwork and feeds it straight into the media plan. No paid research reports. No analyst on the clock.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you write a quick market brief?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Open with the business, not the bullet points. Paste the website into the Plan Studio. Add one page on who they sell to, what they sell, and which markets matter. DRA completes the research view from there.</p>
                    <p>The tool pulls the market landscape, the audience segments, and the competitive activity behind the category. Your brief becomes the client context, and the research becomes the evidence. You get a market brief that answers questions the client has not asked yet.</p>
                    <p>A quick brief is a defensible brief. When the client pushes back on a budget line, the research is already there to back it up.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does a market research brief tool for agencies feed a media plan?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The brief is the input. The Plan Studio runs 18 steps around it. Market, audience, and channel views form before the budget is set. Every number in the media plan traces back to the brief and the research.</p>
                    <p>A client's website holds most of the context already: the offer, the positioning, the pricing, the audience signals. DRA reads that and pulls the market layer. The media plan is not invented from a template. It is derived from the client's own business.</p>
                    <p>That is why the plan survives review. The client knows it is their business, researched properly, and turned into a channel-by-channel allocation they can understand.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Generated client briefing document" caption="Built client briefing document" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What should a client market brief include?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The non-negotiables come first. Who the client sells to, what they sell, the markets they operate in, and what they want the media to do. Add budget intent and any existing channel knowledge. Put that in the brief and the plan follows.</p>
                    <p>Do not overstuff the brief. DRA fills the research gaps itself. Market size, audience behavior, competitor activity, and channel benchmarks come from the analysis layer. The client gives the intent, not the homework.</p>
                    <p>A clean brief is a fast plan. The shorter the client input, the less friction in sign-off. Keep the brief tight and let the research do the talking.</p>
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
