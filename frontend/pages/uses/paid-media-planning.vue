<script setup lang="ts">
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getFAQSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

const deckOpen = ref(true);
const activeIndex = ref(0);

const deckPdfs = [
    { label: 'Strategy deck', src: '/plan-decks/00-digital-marketing-strategy-deck.pdf' },
    { label: 'Plan index', src: '/plan-decks/00-plan-index.pdf' },
    { label: 'Creative brief', src: '/plan-decks/01-creative-brief.pdf' },
    { label: 'Market research', src: '/plan-decks/02-market-research.pdf' },
    { label: 'Competitor research', src: '/plan-decks/03-competitor-paid-media-research.pdf' },
    { label: 'Paid media audit', src: '/plan-decks/03a-company-paid-media-audit.pdf' },
    { label: 'Audience analysis', src: '/plan-decks/04-audience-analysis-avatars.pdf' },
    { label: 'Keywords & URLs', src: '/plan-decks/05-keyword-destination-url-plan.pdf' },
    { label: 'Ad copy', src: '/plan-decks/06-ad-copy.pdf' },
    { label: 'Creatives', src: '/plan-decks/07-creatives.pdf' },
    { label: 'Landing page copy', src: '/plan-decks/08-landing-page-copy.pdf' },
    { label: 'Landing implementation', src: '/plan-decks/09-landing-page-implementation.pdf' },
    { label: 'Media plan', src: '/plan-decks/10-media-plan.pdf' },
    { label: 'Tracking setup', src: '/plan-decks/11-tracking-setup.pdf' },
    { label: 'Campaign build', src: '/plan-decks/12-campaign-build-guide.pdf' },
    { label: 'Setup checklist', src: '/plan-decks/13-setup-checklist.pdf' },
    { label: 'Results review', src: '/plan-decks/14-results-review.pdf' }
];

const activePdf = computed(() => deckPdfs[activeIndex.value]);

const faqData = [
    { question: 'What is a paid media planning tool for agencies?', answer: 'A paid media planning tool turns a client website and brief into a channel-by-channel plan your team can defend and your client can approve. DRA combines planning, forecasting, and plan-to-actual tracking in one place — one plan from strategy to proof.' },
    { question: 'How fast can an agency build a client\'s paid media plan?', answer: 'In minutes instead of a three-week strategy cycle. You paste a website, add a brief, and the Plan Studio runs 18 steps of research and planning around a market, channel, and audience view. The first 12 steps run on a website alone, with no signup required.' },
    { question: 'Does the tool track whether the plan actually worked?', answer: 'Yes — plan-to-actual tracking is built in. Targets land in campaign and ad set records, real results sync back, and learned benchmarks feed your next plan, so the plan is provable instead of a document that dies in a PDF.' },
    { question: 'What deliverables come with a paid media plan?', answer: 'A ZIP plan pack with Markdown, JSON, CSV, and XLSX media plan and checklists, plus a PPTX strategy deck and HTML copy. You also get the client-ready strategy deck, a media plan workbook, and setup checklists.' },
    { question: 'Do I need separate tools for forecasting and research?', answer: 'No. Forecasting, market and competitor research, audience analysis, and channel-by-channel allocation are built into the Plan Studio — not spread across a separate stack.' },
    { question: 'Is my team\'s judgment still in control?', answer: 'Yes. Five human gates keep your judgment in control at every major approval point. The tool does the drudgery; you approve every major gate and keep the decisions.' }
];

// Inject structured data during setup so it is present in SSR HTML.
injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getFAQSchema(faqData),
]);

useHead({
    title: 'Paid media planning tool for agencies | DRA',
    meta: [
        { name: 'description', content: "A paid media planning tool for agencies that turns a website and brief into a channel-by-channel plan with forecast targets you can defend. Plan then prove." },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: 'Paid media planning tool for agencies | DRA' },
        { property: 'og:description', content: "A paid media planning tool for agencies that turns a website and brief into a channel-by-channel plan with forecast targets you can defend. Plan then prove." },
        { property: 'og:url', content: `${siteUrl}/uses/paid-media-planning` },
        { name: 'twitter:title', content: 'Paid media planning tool for agencies | DRA' },
        { name: 'twitter:description', content: "A paid media planning tool for agencies that turns a website and brief into a channel-by-channel plan with forecast targets you can defend. Plan then prove." }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses/paid-media-planning` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">
                    Paid media planning tool for agencies
                </h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    A paid media planning tool for agencies turns a client website and brief into a channel-by-channel plan your team can defend, and your client can approve. One all-in-one tool: planning, forecasting, and plan-to-actual tracking. No three-week strategy cycle. No spreadsheet graveyard. One plan from strategy to proof.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-7xl mx-auto">
                <div class="max-w-3xl mx-auto">
                    <h2 class="font-bold text-primary-blue-100 text-center text-4xl mb-8">How do agencies build paid media plans faster?</h2>
                    <div class="space-y-6 text-lg text-gray-600 leading-relaxed">
                        <p>
                            The slow way is manual. Pull website data. Research the market. Sketch budgets. Redraw them for client review. Repeat for every account you manage. Agencies burn weeks per client, and the plan usually dies in a PDF anyway.
                        </p>
                        <p>
                            DRA automates that pipeline. You paste a website, add a brief, and the Plan Studio runs 18 steps of research and planning around a market, channel, and audience view. What took your team three weeks now happens in minutes. You keep the judgment. You approve every major gate. The tool does the drudgery.
                        </p>
                        <p>
                            Faster plans mean faster onboarding. New clients are billable sooner. Your delivery team stops rebuilding the same research for the fifth account. Speed here compounds across every client on your roster.
                        </p>
                    </div>
                </div>

                <div id="proof-see-the-actual-deliverable" class="max-w-5xl mx-auto mt-16 scroll-mt-24">
                    <h3 class="font-bold text-primary-blue-100 text-center text-3xl mb-4">Proof: see the actual deliverable</h3>
                    <p class="text-gray-500 text-center text-lg mb-8 max-w-2xl mx-auto">
                        This is a real plan DRA built. Research, channel budgets, creative brief, copy, tracking, QA, and the client-ready deck. No demo screenshots. No staging data.
                    </p>

                    <div v-if="!deckOpen" class="flex flex-col items-center gap-3">
                        <combo-button label="View the full deck" color="primary" class="h-14 px-8 text-lg shadow-lg cursor-pointer" @click="deckOpen = true" />
                    </div>

                    <div v-else class="text-left">
                        <div class="flex flex-wrap gap-2 justify-center mb-6">
                            <button
                                v-for="(pdf, i) in deckPdfs"
                                :key="pdf.src"
                                type="button"
                                class="px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer"
                                :class="i === activeIndex ? 'bg-primary-blue-100 text-white border-primary-blue-100' : 'bg-white text-primary-blue-100 border-gray-200 hover:border-primary-blue-100'"
                                @click="activeIndex = i"
                            >
                                {{ pdf.label }}
                            </button>
                        </div>

                        <div class="rounded-2xl overflow-hidden border border-gray-200 shadow-2xl bg-gray-50">
                            <iframe
                                :src="activePdf.src"
                                :title="activePdf.label"
                                loading="lazy"
                                class="w-full h-[80vh] border rounded-2xl"
                            ></iframe>
                        </div>

                        <div class="flex flex-wrap items-center justify-center gap-4 mt-6">
                            <a
                                :href="activePdf.src"
                                download
                                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-blue-100 text-white font-semibold hover:bg-primary-blue-300 transition-colors"
                            >
                                <font-awesome icon="fas fa-download" /> Download PDF
                            </a>
                            <a
                                :href="activePdf.src"
                                target="_blank"
                                rel="noopener"
                                class="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
                            >
                                Open in new tab
                            </a>
                            <button type="button" class="text-sm text-gray-500 hover:text-gray-700 underline" @click="deckOpen = false">
                                Close
                            </button>
                        </div>

                        <div class="flex flex-wrap items-center justify-center gap-3 mt-4">
                            <span class="text-xs text-gray-400">Also download (same files the homepage links):</span>
                            <a
                                href="/plan-decks/00-digital-marketing-strategy-deck.pdf"
                                download
                                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
                            >
                                <font-awesome icon="fas fa-file-pdf" class="text-red-500" /> Strategy deck (PDF)
                            </a>
                            <a
                                href="/plan-decks/00-digital-marketing-strategy-deck.pptx"
                                download
                                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
                            >
                                <font-awesome icon="fas fa-file-powerpoint" class="text-orange-500" /> Strategy deck (PPTX)
                            </a>
                            <a
                                href="/plan-decks/10-media-plan.xlsx"
                                download
                                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
                            >
                                <font-awesome icon="fas fa-file-excel" class="text-green-600" /> Media plan (XLSX)
                            </a>
                            <a
                                href="/plan-decks/13-setup-checklist.xlsx"
                                download
                                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
                            >
                                <font-awesome icon="fas fa-file-excel" class="text-green-600" /> Setup checklist (XLSX)
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-primary-blue-100 w-full py-16 px-6">
            <div class="max-w-7xl mx-auto">
                <h2 class="font-bold text-white text-center text-4xl mb-4">What should a paid media planning tool for agencies include?</h2>
                <p class="text-blue-100 text-center text-lg mb-12 max-w-2xl mx-auto">
                    A real one starts at the plan and ends at proof. Many tools stop at a document. That is half a tool. Fail the test if it cannot track what it plans.
                </p>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div class="text-3xl text-primary-blue-100 mb-4"><font-awesome icon="fas fa-bullseye" /></div>
                        <h3 class="text-xl font-bold text-primary-blue-100 mb-2">Forecasting built in</h3>
                        <p class="text-primary-blue-100/80 leading-relaxed">The tool sets channel targets before a dollar is spent, then tells you where the plan will land.</p>
                    </div>
                    <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div class="text-3xl text-primary-blue-100 mb-4"><font-awesome icon="fas fa-search" /></div>
                        <h3 class="text-xl font-bold text-primary-blue-100 mb-2">Market and competitor research built in</h3>
                        <p class="text-primary-blue-100/80 leading-relaxed">The tool researches the category, audience, and competitors, not you doing it in a separate stack.</p>
                    </div>
                    <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div class="text-3xl text-primary-blue-100 mb-4"><font-awesome icon="fas fa-layer-group" /></div>
                        <h3 class="text-xl font-bold text-primary-blue-100 mb-2">Channel-by-channel allocation</h3>
                        <p class="text-primary-blue-100/80 leading-relaxed">Where to spend, how much, and what to create, per market, not one blended guess.</p>
                    </div>
                    <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div class="text-3xl text-primary-blue-100 mb-4"><font-awesome icon="fas fa-calendar-alt" /></div>
                        <h3 class="text-xl font-bold text-primary-blue-100 mb-2">Budget and flight dates per channel</h3>
                        <p class="text-primary-blue-100/80 leading-relaxed">Targets your client can actually hold you to.</p>
                    </div>
                    <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div class="text-3xl text-primary-blue-100 mb-4"><font-awesome icon="fas fa-file-export" /></div>
                        <h3 class="text-xl font-bold text-primary-blue-100 mb-2">Client-ready artifacts</h3>
                        <p class="text-primary-blue-100/80 leading-relaxed">A media plan workbook, setup checklists, and a strategy deck, exported without a designer.</p>
                    </div>
                    <div class="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition duration-300 hover:-translate-y-1">
                        <div class="text-3xl text-primary-blue-100 mb-4"><font-awesome icon="fas fa-arrows-spin" /></div>
                        <h3 class="text-xl font-bold text-primary-blue-100 mb-2">Plan-to-actual tracking</h3>
                        <p class="text-primary-blue-100/80 leading-relaxed">The tool writes your targets into campaign records, then syncs real results back so you can prove the plan worked.</p>
                    </div>
                </div>
                <p class="text-blue-100 text-center text-lg mt-12 max-w-2xl mx-auto font-semibold">
                    If it cannot do the last one, it cannot prove the first four.
                </p>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-7xl mx-auto">
                <div class="max-w-3xl mx-auto">
                    <h2 class="font-bold text-primary-blue-100 text-center text-4xl mb-8">How does a media plan builder work for agencies?</h2>
                    <div class="space-y-6 text-lg text-gray-600 leading-relaxed">
                        <p>
                            DRA's media plan builder runs a fixed sequence. A website and a brief enter the Plan Studio. Eighteen steps turn them into a channel-by-channel plan. Five human gates keep your judgment in control. The rest is automated.
                        </p>
                        <p>
                            Output is versioned and packaged. You get a ZIP plan pack: Markdown, JSON, CSV, and XLSX media plan and checklists, plus a PPTX strategy deck and an HTML copy. Publish pushes your targets out. CTR, CPC, CPA, CPL, ROAS, budgets, and flight dates land in campaign and ad set records. Results sync back, and learned benchmarks feed your next plan.
                        </p>
                        <p>
                            That closed loop is the difference. Most plan tools hand you a document and wave goodbye. DRA carries the plan into the platforms and brings the actuals home.
                        </p>
                    </div>
                </div>
                <div class="max-w-5xl mx-auto text-center mt-16">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="bg-primary-blue-100 rounded-xl p-6">
                            <div class="text-4xl font-bold text-white mb-2">18 steps</div>
                            <p class="text-blue-100">Turn a website and brief into a channel-by-channel plan</p>
                        </div>
                        <div class="bg-primary-blue-100 rounded-xl p-6">
                            <div class="text-4xl font-bold text-white mb-2">5 gates</div>
                            <p class="text-blue-100">Human approval points keep your judgment in control</p>
                        </div>
                        <div class="bg-primary-blue-100 rounded-xl p-6">
                            <div class="text-4xl font-bold text-white mb-2">1 loop</div>
                            <p class="text-blue-100">Publish targets, sync actuals, feed the next plan</p>
                        </div>
                    </div>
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
        <pricing-section id="pricing" hide-faq />
        <section id="faq" class="py-16 px-6 bg-white">
            <div class="container mx-auto px-4 max-w-4xl">
                <h2 class="text-3xl font-bold text-primary-blue-100 text-center mb-12">Frequently Asked Questions</h2>
                <div class="space-y-6">
                    <div v-for="(faq, index) in faqData" :key="index" class="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                        <h3 class="text-xl font-semibold mb-3 text-primary-blue-100">{{ faq.question }}</h3>
                        <p class="text-gray-700">{{ faq.answer }}</p>
                    </div>
                </div>
            </div>
        </section>
        <hub-articles />
    </div>
</template>