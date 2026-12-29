<script setup lang="ts">
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { getSoftwareApplicationSchema, getWebPageSchema, injectMultipleSchemas } = useStructuredData();

const runFreeClientPlan = () => {
    scrollToPlanBuilder();
};

interface UseCaseLink {
    label: string;
    to: string;
    description: string;
}

interface UseCaseGroup {
    heading: string;
    links: UseCaseLink[];
}

const agencyGroups: UseCaseGroup[] = [
    {
        heading: 'Plan for agencies',
        links: [
            { label: 'Paid media planning', to: '/uses/paid-media-planning', description: 'build a channel-by-channel plan with forecasting in minutes.' },
            { label: 'Client onboarding', to: '/uses/client-onboarding', description: 'get new accounts to billable faster.' },
            { label: 'New business pitches', to: '/uses/new-business-pitches', description: 'win with a plan you can defend before the client signs.' },
            { label: 'Quick market briefs', to: '/uses/market-briefs', description: 'brief a category before you pitch.' },
            { label: 'Quarterly and annual planning', to: '/uses/planning-cycles', description: 'turn client goals into monthly targets.' },
            { label: 'Budget forecasting', to: '/uses/budget-forecasting', description: 'defend budgets with a forecast you can prove.' }
        ]
    },
    {
        heading: 'Prove for agencies',
        links: [
            { label: 'Client reporting', to: '/uses/client-reporting', description: 'automate reports that tie results back to the plan.' },
            { label: 'ROI and CFO proof', to: '/uses/roi-proof', description: 'prove which channels drive revenue.' },
            { label: 'Plan vs. actual tracking', to: '/uses/plan-vs-actual', description: 'see targets versus live results in one view.' },
            { label: 'Post-campaign analysis', to: '/uses/campaign-reviews', description: 'cut what fails, scale what works.' },
            { label: 'Incrementality and MMM', to: '/uses/incrementality', description: 'go beyond last click.' }
        ]
    },
    {
        heading: 'Cross-cutting for agencies',
        links: [
            { label: 'White label', to: '/uses/white-label', description: 'deliver plans and reports under your brand.' },
            { label: 'Solo and fractional CMO', to: '/uses/fractional-cmo', description: 'full-stack planning and proof as one practitioner.' }
        ]
    }
];

const inHouseGroups: UseCaseGroup[] = [
    {
        heading: 'Plan for in-house teams',
        links: [
            { label: 'Paid media planning', to: '/uses/media-planning-inhouse', description: 'build one plan across brands, regions, and owners.' },
            { label: 'Team and brand onboarding', to: '/uses/team-onboarding', description: 'keep planning centralized as the team grows.' },
            { label: 'Executive buy-in', to: '/uses/executive-buy-in', description: 'get the budget with an exec-ready plan and forecast.' },
            { label: 'Quick market briefs', to: '/uses/market-briefs-inhouse', description: 'brief a category before launch.' },
            { label: 'Quarterly and annual planning', to: '/uses/planning-cycles-inhouse', description: 'align quarters across departments.' },
            { label: 'Budget forecasting', to: '/uses/budget-forecasting-inhouse', description: 'model budget shifts before they happen.' }
        ]
    },
    {
        heading: 'Prove for in-house teams',
        links: [
            { label: 'CMO and exec reporting', to: '/uses/exec-reporting', description: 'one dashboard your CMO trusts.' },
            { label: 'ROI and CFO proof', to: '/uses/roi-proof-inhouse', description: 'show the connection from spend to revenue.' },
            { label: 'Plan vs. actual tracking', to: '/uses/plan-vs-actual-inhouse', description: 'flag underperformance early.' },
            { label: 'Post-campaign analysis', to: '/uses/campaign-reviews-inhouse', description: 'run readouts leadership respects.' },
            { label: 'Incrementality and MMM', to: '/uses/incrementality-inhouse', description: 'run MMM without an agency.' }
        ]
    },
    {
        heading: 'Cross-cutting for in-house teams',
        links: [
            // { label: 'Compliance and procurement', to: '/uses/compliance-procurement', description: 'pass security review on day one.' },
            { label: 'Lean in-house teams', to: '/uses/lean-inhouse', description: 'small team, enterprise-grade proof.' }
        ]
    }
];

// Inject structured data during setup so it is present in SSR HTML.
injectMultipleSchemas([
    getSoftwareApplicationSchema(),
    getWebPageSchema('Uses: What DRA Can Do for Agencies and In-House Teams', 'See every way to use DRA, from client onboarding to MMM. Each use case has its own page with tools, tactics, and proof. Plan then prove.', `${siteUrl}/uses`),
]);

useHead({
    title: 'Uses: What DRA Can Do for Agencies and In-House Teams | DRA',
    meta: [
        { name: 'description', content: 'See every way to use DRA, from client onboarding to MMM. Each use case has its own page with tools, tactics, and proof. Plan then prove.' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: 'What DRA can do' },
        { property: 'og:description', content: 'See every way to use DRA, from client onboarding to MMM. Each use case has its own page with tools, tactics, and proof.' },
        { property: 'og:url', content: `${siteUrl}/uses` },
        { name: 'twitter:title', content: 'What DRA can do' },
        { name: 'twitter:description', content: 'See every way to use DRA, from client onboarding to MMM. Each use case has its own page with tools, tactics, and proof.' }
    ],
    link: [{ rel: 'canonical', href: `${siteUrl}/uses` }]
});
</script>
<template>
    <div>
        <section class="bg-primary-blue-100 w-full relative flex flex-col items-center py-20 px-6">
            <div class="max-w-5xl mx-auto text-center">
                <h1 class="font-bold text-4xl md:text-5xl leading-tight mb-6 text-white">Uses</h1>
                <p class="text-xl max-w-2xl mx-auto mb-10 leading-relaxed text-blue-100">
                    Every way DRA helps you plan and prove paid media, in one place. Pick the use case that matches the job in front of you. Each one has its own page with tools, tactics, and proof. No dead ends. Every path ends in a plan you can defend.
                </p>
                <div class="w-72 mx-auto">
                    <combo-button label="Run a free client plan" color="white" class="w-full h-14 text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer" @click="runFreeClientPlan" />
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-7xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-center text-4xl mb-4">How does DRA help marketing agencies?</h2>
                <p class="text-gray-500 text-center text-lg mb-12 max-w-2xl mx-auto">
                    You run multiple clients, and every one needs a plan, a deck, and a proof story. DRA gives you a repeatable pipeline: faster onboarding, client-ready deliverables, and results you can show at renewal. Start where your agency hurts most.
                </p>
                <div class="space-y-12">
                    <div v-for="group in agencyGroups" :key="group.heading">
                        <h3 class="font-bold text-primary-blue-100 text-2xl mb-6">{{ group.heading }}</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <NuxtLink
                                v-for="link in group.links"
                                :key="link.to"
                                :to="link.to"
                                class="flex flex-col bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                            >
                                <span class="text-lg font-bold text-primary-blue-100 hover:text-primary-blue-200 leading-snug">{{ link.label }}</span>
                                <span class="mt-2 text-sm text-gray-600 leading-relaxed">{{ link.description }}</span>
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-primary-blue-100 w-full py-16 px-6">
            <div class="max-w-7xl mx-auto">
                <h2 class="font-bold text-white text-center text-4xl mb-4">How does DRA help in-house marketing teams?</h2>
                <p class="text-blue-100 text-center text-lg mb-12 max-w-2xl mx-auto">
                    You answer to leadership, and leadership answers to the CFO. DRA gives you an org-wide plan leadership approves, then proves it in the numbers they trust. Start where your team feels it most.
                </p>
                <div class="space-y-12">
                    <div v-for="group in inHouseGroups" :key="group.heading">
                        <h3 class="font-bold text-white text-2xl mb-6">{{ group.heading }}</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <NuxtLink
                                v-for="link in group.links"
                                :key="link.to"
                                :to="link.to"
                                class="flex flex-col bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                            >
                                <span class="text-lg font-bold text-primary-blue-100 hover:text-primary-blue-200 leading-snug">{{ link.label }}</span>
                                <span class="mt-2 text-sm text-gray-600 leading-relaxed">{{ link.description }}</span>
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="bg-white w-full py-16 px-6">
            <div class="max-w-3xl mx-auto">
                <h2 class="font-bold text-primary-blue-100 text-center text-4xl mb-8">How does Plan then Prove work?</h2>
                <div class="space-y-6 text-lg text-gray-600 leading-relaxed">
                    <p>
                        Plan then Prove is one closed loop. First you plan. DRA turns a website and a brief into a channel-by-channel plan: where to spend, how much, and what to create. Five human gates keep your judgment in control at every major decision.
                    </p>
                    <p>
                        Then you launch. Publish writes your targets, CTR, CPC, CPA, CPL, ROAS, budgets, and flight dates, into the platforms. Then you prove. Actuals sync back, and you compare them against the plan.
                    </p>
                    <p>
                        Most tools stop at the plan. Measurement platforms start after the plan. DRA is the only one that closes the loop. See a real one:
                    </p>
                </div>
                <div class="mt-8">
                    <NuxtLink
                        to="/uses/paid-media-planning#proof-see-the-actual-deliverable"
                        class="flex items-start gap-4 bg-primary-blue-100 p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300"
                    >
                        <div class="w-12 h-12 shrink-0 bg-white/20 rounded-full flex items-center justify-center text-white text-xl">
                            <font-awesome icon="fas fa-file-pdf" />
                        </div>
                        <div>
                            <span class="text-lg font-bold text-white block">Actual plan deliverable</span>
                            <span class="text-blue-100">a client-ready strategy deck DRA built, embedded live.</span>
                        </div>
                    </NuxtLink>
                </div>
                <p class="mt-8 text-lg text-gray-600 leading-relaxed">
                    That closed loop is the whole story. Plan it. Launch it. Prove it. Re-plan with what you learned.
                </p>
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