<script setup lang="ts">
import { useLoggedInUserStore } from "@/stores/logged_in_user";
const route = useRoute();
const loggedInUserStore = useLoggedInUserStore();
const subscriptionStore = useSubscriptionStore();

// Get auth token as a reactive reference
const authToken = useCookie('dra_auth_token');

interface State {
    drawerOpen: boolean
}
const state = reactive<State>({
    drawerOpen: false,
});

// Track client-side mount status to prevent hydration mismatches
const isMounted = ref(false);
onMounted(async () => {
    isMounted.value = true;
    // Skip usage/credit fetches for logged-out visitors (e.g. the landing page);
    // both endpoints require an auth token.
    if (!authToken.value) return;
    // Keep the header credit balance fresh.
    await Promise.allSettled([
        subscriptionStore.fetchUsageStats(),
        subscriptionStore.fetchCreditsWallet(),
    ]);
});

// Refresh the balance when navigating between pages (e.g. after consuming
// credits on a plan page).
watch(
    () => route.fullPath,
    () => {
        if (import.meta.client && subscriptionStore.creditsEnabled) {
            subscriptionStore.fetchCreditsWallet().catch(() => {});
        }
    }
);

// Computed property for authentication state based on cookie
const authenticated = computed(() => {
    // Check cookie value directly for reactivity
    return !!authToken.value;
});

const loggedInUser = computed(() => {
    return loggedInUserStore.getLoggedInUser();
});

const isUserAdmin = computed(() => {
    // Guard to prevent hydration mismatch - always return false during SSR
    if (!isMounted.value) return false;
    return loggedInUser.value?.user_type === 'admin';
});

const isPublicDashboard = computed(() => {
    return route.name === 'public-dashboard-dashboardkey';
});

const userNameFirstLetter = computed(() => {
    return loggedInUser.value?.first_name ? loggedInUser.value.first_name.charAt(0).toUpperCase() : '';
});

/** Live wallet balance, falling back to the (5-min cached) usage stats. */
const creditBalance = computed(() => {
    const wallet = subscriptionStore.creditsWallet?.wallet;
    if (wallet && wallet.balance_credits !== null && wallet.balance_credits !== undefined) {
        return Number(wallet.balance_credits);
    }
    return subscriptionStore.creditBalance ?? 0;
});

function formatCredits(value: number | null | undefined): string {
    return Number(value ?? 0).toLocaleString();
}

function openDrawer() {
    state.drawerOpen = true;
}

function closeDrawer() {
    state.drawerOpen = false;
}

function scrollToPricing(event: any) {
    event.preventDefault();
    if (import.meta.client) {
        const currentRoute = route.name;
        if (currentRoute === 'index') {
            // Already on homepage, just scroll
            const pricingSection = document.getElementById('pricing');
            if (pricingSection) {
                pricingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        } else {
            // Navigate to homepage with hash
            navigateTo('/#pricing');
        }
    }
}

// Header navigation structure (fixes the IA: Platform and Solutions dropdowns).
const platformNavItems = [
    { label: 'Features', to: '/features' },
    { label: 'Uses', to: '/uses' },
    { label: 'Sample Plan', to: '/sample-plan' },
    { label: 'Pricing', to: '/#pricing' },
];

const solutionsNavItems = [
    { label: 'Prove Marketing ROI', to: '/prove-marketing-roi' },
    { label: 'Connect Spend to Revenue', to: '/connect-marketing-spend-to-revenue' },
    { label: 'Stop Data Drudgery', to: '/invisible-drain' },
];
</script>
<template>
    <div class="relative bg-primary-blue-100 text-white h-10 lg:h-15 shadow-lg z-10" id="top">
        <img src="/logo-words.svg" class="absolute top-0 -left-1 h-18 lg:h-22 bg-black p-2 pl-5 pr-[130px] [clip-path:polygon(0_0,100%_0,70%_100%,0_100%)]" fetchpriority="high" alt="Data Research Analysis" />
        <div class="absolute top-[5px] right-5 w-3/5 flex flex-row justify-end flex xl:hidden">
            <button type="button" aria-label="Open menu" class="text-2xl cursor-pointer hover:text-gray-300" @click="openDrawer">
                <font-awesome icon="fas fa-bars" />
            </button>
        </div>
        <div v-if="!isPublicDashboard" class="absolute xl:top-2 xl:right-10 xl:h-10 hidden xl:block">
            <div v-if="!authenticated" class="flex flex-row justify-between items-center h-full">
                <div class="flex flex-row items-center">
                    <div class="text-xl font-bold hover:text-gray-300 cursor-pointer">
                        <NuxtLink to="/">Home</NuxtLink>
                    </div>
                    <nav-dropdown label="Platform" :items="platformNavItems" class="ml-5" />
                    <div class="text-xl font-bold hover:text-gray-300 cursor-pointer ml-5">
                        <NuxtLink to="/agencies">Agencies</NuxtLink>
                    </div>
                    <div class="text-xl font-bold hover:text-gray-300 cursor-pointer ml-5">
                        <NuxtLink to="/for-in-house-teams">In-house</NuxtLink>
                    </div>
                    <nav-dropdown label="Solutions" :items="solutionsNavItems" class="ml-5" />
                    <div class="text-xl font-bold hover:text-gray-300 cursor-pointer ml-5">
                        <NuxtLink to="/articles">Blog</NuxtLink>
                    </div>
                    <div class="text-xl font-bold hover:text-gray-300 cursor-pointer ml-5">
                        <NuxtLink to="/#pricing">Pricing</NuxtLink>
                    </div>
                    <div class="text-xl font-bold hover:text-gray-300 cursor-pointer ml-5 mr-8">
                        <NuxtLink to="/login" class="text-xl font-bold hover:text-gray-300">Login</NuxtLink>
                    </div>
                </div>
                <div class="flex flex-row items-center h-full">
                    <div class="flex flex-row mr-5 hidden lg:block">
                        <combo-button label="Start free" color="white" class="w-full h-10 mr-2 shadow-lg cursor-pointer" @click="gotoRegister()"/>
                    </div>
                </div>
            </div>
            <div v-else class="flex flex-row items-center h-full justify-between">
                <div class="flex flex-row justify-start">
                    <div v-if="isUserAdmin" class="text-xl font-bold hover:text-gray-300 cursor-pointer">
                        <NuxtLink to="/admin">Admin</NuxtLink>
                    </div>
                    <div class="text-xl font-bold hover:text-gray-300 cursor-pointer" :class="{'ml-5 mr-5': isUserAdmin, 'mr-5': !isUserAdmin}">
                        <NuxtLink to="/projects">Projects</NuxtLink>
                    </div>
                </div>
                <!-- Organization Switcher -->
                <div class="mr-4">
                    <organization-switcher />
                </div>
                <!-- Workspace Switcher -->
                <div class="mr-4">
                    <workspace-switcher />
                </div>
                <!-- Credit Balance -->
                <div v-if="subscriptionStore.creditsEnabled" class="mr-4">
                    <NuxtLink
                        to="/billing"
                        class="flex flex-row items-center gap-2 rounded-full bg-blue-700 hover:bg-blue-600 px-3 py-1 text-sm font-semibold cursor-pointer"
                        aria-label="View credit balance in billing"
                    >
                        <font-awesome-icon :icon="['fas', 'coins']" class="text-sm" />
                        <span>{{ formatCredits(creditBalance) }}</span>
                    </NuxtLink>
                </div>
                <!-- Notification Bell -->
                <div class="mr-4">
                    <NotificationBell />
                </div>
                <ClientOnly>
                    <menu-dropdown>
                        <template #menuItem="{ onClick }">
                            <div @click="onClick" class="flex flex-col justify-center items-center w-10 h-10 bg-gray-200 border border-primary-blue-100 border-solid p-1 rounded-full cursor-pointer hover:bg-gray-300 font-bold text-center text-black text-none">
                                {{ userNameFirstLetter }}
                            </div>
                        </template>
                        <template #dropdownMenu="{ onClick }">
                            <div class="flex flex-col w-40 text-center">
                                <NuxtLink to="/billing">
                                    <div @click="onClick" class="text-xl font-bold text-black hover:bg-gray-200 cursor-pointer pt-1 pb-1">
                                        Billing
                                    </div>
                                </NuxtLink>
                                <NuxtLink to="/logout">
                                    <div @click="onClick" class="text-xl font-bold text-black hover:bg-gray-200 cursor-pointer pt-1 pb-1">
                                        Logout
                                    </div>
                                </NuxtLink>
                            </div>
                        </template>
                    </menu-dropdown>
                    <template #fallback>
                        <div class="flex flex-col justify-center items-center w-10 h-10 bg-gray-200 border border-primary-blue-100 border-solid p-1 rounded-full">
                            <div class="animate-pulse h-4 w-4 bg-gray-300 rounded"></div>
                        </div>
                    </template>
                </ClientOnly>
            </div>
        </div>
       <navigation-drawer :drawer-open="state.drawerOpen" @close-drawer="closeDrawer" />
    </div>
</template>