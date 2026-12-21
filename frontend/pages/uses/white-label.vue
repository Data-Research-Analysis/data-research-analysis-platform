<script setup lang="ts">
import screenshotImage from '/assets/images/dashboard.png';
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema("White label media planning tool | DRA", "A white label media planning tool that puts your agency brand on DRA plans, decks, and reports — delivered to clients as your own.", `${siteUrl}/uses/white-label`),
]);

useHead({
    title: "White label media planning tool | DRA",
    meta: [
        { name: 'description', content: "A white label media planning tool that puts your agency brand on DRA plans, decks, and reports — delivered to clients as your own." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "White label media planning tool" },
        { property: 'og:description', content: "A white label media planning tool that puts your agency brand on DRA plans, decks, and reports — delivered to clients as your own." },
        { property: 'og:url', content: `${siteUrl}/uses/white-label` },
        { name: 'twitter:title', content: "White label media planning tool" },
        { name: 'twitter:description', content: "A white label media planning tool that puts your agency brand on DRA plans, decks, and reports — delivered to clients as your own." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/white-label` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">White label media planning tool</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A white label media planning tool delivers DRA's plans, decks, and reports under your agency's brand. Your clients see your name and your strategy. DRA runs the engine in the background. You own the relationship.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">What can a white label media planning tool deliver under your brand?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>White labeling means the client sees your brand, not the tool's. DRA produces branded decks and share links that carry your agency's name. The plans and reports look like your own output.</p>
                    <p>The open-source core can be self-hosted on-prem as well. That is full white-label ownership for agencies that want complete control of the stack and the data. Host it, brand it, run it.</p>
                    <p>Two levels, one outcome. Either path, your agency looks bigger than its headcount. The client sees a full planning and reporting product with your logo on it.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What can you white label for clients?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The client-facing surface goes under your brand. The strategy deck, the media plan workbook, the setup checklist, the dashboards, and the share links. Everything the client opens carries your name.</p>
                    <p>DRA ships those as branded artifact links. A client opens a plan, sees your agency's look, and shares it with their own leadership. The trust lands on you, not on a tool nobody has heard of.</p>
                    <p>That is the difference for a boutique agency. You get the firepower of a business unit without the payroll, and the brand stays yours.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Marketing dashboard ready for white-label delivery" caption="A client-facing dashboard ready to brand" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does white labeling work for agencies?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>You build the plan with DRA, then deliver it as your own product. The brand layer applies at export and at share time. Your team keeps the workflow; the client sees only the outcome.</p>
                    <p>White labeling also scales your margin. Client work that took three weeks now runs in minutes under your brand. You can take on more accounts without more planners, and the quality stays consistent.</p>
                    <p>The relationship is the moat. The client never sees the machinery, only a platform that carries your name and delivers your strategy.</p>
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
