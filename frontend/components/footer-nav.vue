<script setup lang="ts">
import secpImage from '/assets/images/secp.webp';
import psebImage from '/assets/images/pseb-logo.png';
import techDestinationImage from '/assets/images/tech-destination-logo.png';

const route = useRoute();

const isPublicDashboard = computed(() => {
    return route.name === 'public-dashboard-dashboardkey';
});

const showPeerPushBadge = computed(() => {
    const publicContentRoutes = [
        '/',
        '/pricing',
        '/about',
        '/agencies',
        '/features',
        '/for-in-house-teams',
        '/sample-plan',
        '/enterprise-contact',
        '/privacy-policy',
        '/terms-conditions',
        '/return-refund-policy',
        '/cancellation-policy',
        '/invisible-drain',
        '/prove-marketing-roi',
        '/connect-marketing-spend-to-revenue',
    ];

    const publicContentPatterns = [
        /^\/articles(\/.*)?$/,
        /^\/authors(\/.*)?$/,
        /^\/resources(\/.*)?$/,
        /^\/uses(\/.*)?$/,
    ];

    return (
        publicContentRoutes.includes(route.path) ||
        publicContentPatterns.some(pattern => pattern.test(route.path))
    );
});

// Five-column sitewide link-equity navigation. Every entry is a live, crawlable
// URL (no in-page fragments) so the three problem pages are reachable within
// one click from every page on the domain.
const footerColumns = [
    {
        title: 'Platform',
        links: [
            { label: 'Features', to: '/features' },
            { label: 'Uses', to: '/uses' },
            { label: 'Sample Plan', to: '/sample-plan' },
            { label: 'Pricing', to: '/pricing' },
        ],
    },
    {
        title: "Who it's for",
        links: [
            { label: 'Agencies', to: '/agencies' },
            { label: 'In-house Teams', to: '/for-in-house-teams' },
            { label: 'Enterprise', to: '/enterprise-contact' },
        ],
    },
    {
        title: 'Solutions',
        links: [
            { label: 'Prove Marketing ROI', to: '/prove-marketing-roi' },
            { label: 'Connect Spend to Revenue', to: '/connect-marketing-spend-to-revenue' },
            { label: 'Stop Data Drudgery', to: '/invisible-drain' },
        ],
    },
    {
        title: 'Learn',
        links: [
            { label: 'Blog', to: '/articles' },
            { label: 'Resources', to: '/resources' },
        ],
    },
    {
        title: 'Company',
        links: [
            { label: 'About', to: '/about' },
            { label: 'Enterprise Contact', to: '/enterprise-contact' },
            { label: 'Privacy Policy', to: '/privacy-policy' },
            { label: 'Terms & Conditions', to: '/terms-conditions' },
            { label: 'Return & Refund Policy', to: '/return-refund-policy' },
            { label: 'Cancellation Policy', to: '/cancellation-policy' },
        ],
    },
];

// Use a non-reactive value to avoid SSR/client mismatch at year boundaries
const currentYear = new Date().getFullYear();

function scrollToTop(): void {
    // Only access window on client side for SSR compatibility
    if (import.meta.client) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

onMounted(() => {
    // Only access window/document on client side for SSR compatibility
    if (import.meta.client) {
        document.addEventListener("scroll", () => {
            const scrollButton = document.getElementById("scroll_to_top_button");
            if (window.scrollY > 100) {
                scrollButton?.classList?.remove("hidden", "opacity-0", "translate-y-2");
                scrollButton?.classList?.add("opacity-100", "translate-y-0");
            } else {
                scrollButton?.classList?.add("opacity-0", "translate-y-2");
                scrollButton?.classList?.remove("opacity-100", "translate-y-0");
                setTimeout(() => {
                    if (window.scrollY <= 100) {
                        scrollButton?.classList?.add("hidden");
                    }
                }, 300);
            }
        })
    }
})
</script>
<template>
    <div>
        <div class="bg-primary-blue-100 text-white font-sans w-full">
            <div class="max-w-7xl mx-auto px-6 py-12">

                <!-- Brand / Description -->
                <div class="text-center lg:text-left">
                    <p class="hover:text-gray-200 cursor-pointer text-lg leading-relaxed font-bold" @click="openGithub()">
                        DRA is an AI paid-media operating system built around one loop: Plan → Prove. Plan Studio builds a channel-by-channel plan from your website — budgets, targets, and creative direction. Campaign Intelligence then tracks actuals against the plan, attributes revenue, and proves ROI. Built for marketing agencies and in-house teams. Open source (MIT).
                    </p>
                </div>

                <!-- Divider -->
                <div class="w-full h-px bg-white/20 my-8"></div>

                <!-- Five-column navigation -->
                <div v-if="!isPublicDashboard" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    <div v-for="column in footerColumns" :key="column.title" class="flex flex-col items-center lg:items-start space-y-3">
                        <h3 class="font-bold text-xl mb-2 opacity-90">{{ column.title }}</h3>
                        <NuxtLink
                            v-for="link in column.links"
                            :key="link.to"
                            :to="link.to"
                            class="text-base hover:text-gray-300 hover:underline opacity-90 hover:opacity-100 transition duration-200"
                        >
                            {{ link.label }}
                        </NuxtLink>
                    </div>
                </div>

                <!-- Divider -->
                <div class="w-full h-px bg-white/20 my-8"></div>

                <!-- Trust Badges ("Registered with") -->
                <div class="flex flex-col lg:flex-row lg:justify-between gap-10">
                    <div class="w-full lg:w-1/2 flex flex-col items-center lg:items-start">
                        <h3 class="text-sm uppercase tracking-wider mb-4 opacity-80 font-bold">Registered With</h3>
                        <div class="flex flex-row gap-4 items-center bg-white/5 p-4 rounded-xl">
                            <a href="https://www.secp.gov.pk/" target="_blank" title="Securities Exchange Commission Pakistan" class="hover:opacity-80 transition duration-200">
                                <img :src="secpImage" class="h-16 w-auto" alt="Securities Exchange Commission Pakistan" loading="lazy" />
                            </a>
                            <a href="https://www.techdestination.com/" target="_blank" title="Pakistan Software Export Board" class="hover:opacity-80 transition duration-200">
                                <img :src="psebImage" class="h-16 w-auto" alt="Pakistan Software Export Board" loading="lazy" />
                            </a>
                            <a href="https://www.techdestination.com/" target="_blank" title="Tech Destination Pakistan" class="hover:opacity-80 transition duration-200">
                                <img :src="techDestinationImage" class="h-12 w-auto" alt="Tech Destination Pakistan" loading="lazy" />
                            </a>
                        </div>
                        <div class="text-md leading-relaxed font-bold mt-4">
                            Built by a global team, proudly headquartered in Pakistan. We are on a mission to democratize data analytics and empower businesses worldwide with actionable insights.
                        </div>
                        <div v-if="showPeerPushBadge" class="mt-4">
                            <a href="https://peerpush.com/p/data-research-analysis" target="_blank" rel="noopener">
                                <img
                                    src="https://peerpush.com/p/data-research-analysis/badge.png"
                                    alt="Data Research Analysis on PeerPush"
                                    style="width: 230px;"
                                />
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Divider -->
                <div class="w-full h-px bg-white/20 my-8"></div>

                <!-- Copyright -->
                <div class="text-center text-sm opacity-80">
                    COPYRIGHT 2024 - {{ currentYear }} Data Research Analysis (SMC-Private) Limited
                </div>
            </div>
        </div>
        <button
            id="scroll_to_top_button"
            @click="scrollToTop"
            aria-label="Scroll to top"
            class="hidden fixed right-20 bottom-5 w-12 p-2 rounded-lg mb-2 ml-2 flex flex-row cursor-pointer bg-red-500 hover:bg-red-700 text-white text-lg justify-center z-10 transition duration-150 ease-in-out"
        >
            <font-awesome icon="fas fa-arrow-up" />
        </button>
    </div>
</template>