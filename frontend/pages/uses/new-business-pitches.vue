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
    getWebPageSchema("Marketing agency pitch deck tool | DRA", "A marketing agency pitch deck tool that turns a website and brief into a pitch-ready media plan, targets, and forecast before the client signs.", `${siteUrl}/uses/new-business-pitches`),
]);

useHead({
    title: "Marketing agency pitch deck tool | DRA",
    meta: [
        { name: 'description', content: "A marketing agency pitch deck tool that turns a website and brief into a pitch-ready media plan, targets, and forecast before the client signs." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: "Marketing agency pitch deck tool" },
        { property: 'og:description', content: "A marketing agency pitch deck tool that turns a website and brief into a pitch-ready media plan, targets, and forecast before the client signs." },
        { property: 'og:url', content: `${siteUrl}/uses/new-business-pitches` },
        { name: 'twitter:title', content: "Marketing agency pitch deck tool" },
        { name: 'twitter:description', content: "A marketing agency pitch deck tool that turns a website and brief into a pitch-ready media plan, targets, and forecast before the client signs." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/new-business-pitches` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Marketing agency pitch deck tool</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A marketing agency pitch deck tool turns a prospect's website into a live media plan your team can defend in the room. Show the channel plan, the forecast, and the targets before the client signs. Close the deal with strategy, not slides.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6">How do you build a media strategy for a pitch?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Start from the prospect's actual website, not a template. Paste the URL into the Plan Studio. Add the brief: what they sell, which markets, how much they plan to spend. DRA runs 18 steps of research and planning around that real business.</p>
                    <p>The output is a channel-by-channel plan with budget allocation, forecast targets, and creative direction. That plan becomes your pitch deck. Your strategy talk track is the research itself, so you answer follow-ups from memory instead of shuffling slides.</p>
                    <p>Pitches win on specifics. A generic framework loses to a plan that names the channel, the audience, and the target CPA for this exact business.</p>
                </div>
                <deliverable-proof src="/plan-decks/00-digital-marketing-strategy-deck.pdf" title="DRA digital marketing strategy deck: free sample client plan" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">How does a marketing agency pitch deck tool build a pitch-ready plan?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>Minutes, not weeks. The first 12 steps run on a website alone, no signup required. You keep the plan when you register. Add your briefing notes and the pipeline finishes the channel plan, forecast, and packaging.</p>
                    <p>Agency owners use the guest plan to test the tool and the prospect in the same afternoon. Send the website, get the plan, build the deck. The client sees speed before they sign, and speed is a buying signal.</p>
                    <p>Every agency claims fast onboarding. DRA lets you prove it during the pitch. Watch the plan appear in front of the client, and the objection about timeline disappears.</p>
                </div>
                <platform-screenshot :src="screenshotImage" alt="Generated client briefing document" caption="Built client briefing document" />
                <h2 class="font-bold text-primary-blue-100 text-3xl mb-6 mt-16">What tool helps agencies land new ad accounts?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-12">
                    <p>The tool that turns the pitch into the first 30 days. A pitch deck that cannot become a working plan dies after the signature. DRA's plan is the launch pack: media plan workbook, setup checklists, and targets that go straight into the ad platforms.</p>
                    <p>Present the plan. Then tell the client what happens next. Publish pushes targets into campaign records. Actuals sync back. The first report already proves the plan you sold.</p>
                    <p>That is how a pitch becomes a retained account. You win on the plan, deliver on the plan, and report against the plan. The deck is just the cover page.</p>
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
