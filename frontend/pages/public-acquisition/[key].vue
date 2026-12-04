<script setup lang="ts">
import { useGA4Overview } from '@/composables/useGA4Overview';
import { useBranding } from '@/composables/useBranding';

definePageMeta({ layout: false });

const route = useRoute();
const ga4 = useGA4Overview();
const { applyBranding } = useBranding();
const key = String(route.params.key);

const loading = ref(true);
const notFound = ref(false);
const overviewData = ref<any>(null);
const branding = ref<any>(null);
const projectId = ref<number | null>(null);
const engagedTrafficOnly = ref(true);
const section = ref('traffic');

async function load() {
    loading.value = true;
    const res = await ga4.getPublicOverview(key);
    if (!res) {
        notFound.value = true;
    } else {
        overviewData.value = res.data;
        branding.value = res.branding ?? null;
        projectId.value = res.projectId;
        engagedTrafficOnly.value = res.engagedTrafficOnly;
        if (import.meta.client && branding.value) {
            applyBranding(branding.value);
        }
    }
    loading.value = false;
}

function printView() {
    if (import.meta.client) window.print();
}

useHead(() => {
    const title = 'Shared Acquisition Report';
    const description = 'Shared Google Analytics acquisition view from Data Research Analysis';
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
    const brandedLogo = branding.value?.enabled && branding.value?.logoUrl
        ? branding.value.logoUrl
        : 'https://dataresearchanalysis.com/images/dashboard-preview.png';

    return {
        title,
        description,
        meta: [
            { name: 'robots', content: 'noindex, follow' },
            { property: 'og:type', content: 'website' },
            { property: 'og:url', content: currentUrl },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
            { property: 'og:image', content: brandedLogo },
            { name: 'twitter:card', content: 'summary_large_image' },
            { name: 'twitter:url', content: currentUrl },
            { name: 'twitter:title', content: title },
            { name: 'twitter:description', content: description },
            { name: 'twitter:image', content: brandedLogo },
        ],
        link: [
            { rel: 'canonical', href: currentUrl },
        ],
    };
});

onMounted(() => {
    load();
});
</script>

<template>
    <div class="min-h-screen bg-gray-50">
        <!-- Print-only branded header -->
        <div
            class="hidden print:flex items-center justify-between px-6 py-4 border-b"
            :style="branding?.enabled && branding?.primaryColor
                ? { backgroundColor: branding.primaryColor, borderColor: 'transparent' }
                : { backgroundColor: '#1e293b', borderColor: 'transparent' }"
        >
            <div class="flex items-center gap-3">
                <img
                    v-if="branding?.enabled && branding?.logoUrl"
                    :src="branding.logoUrl"
                    class="h-6 w-auto object-contain"
                    :alt="branding?.orgName ?? 'Logo'"
                />
                <img
                    v-else
                    src="/logo.png"
                    class="h-6 w-6 object-contain"
                    alt="Data Research Analysis"
                />
            </div>
            <span class="text-xs text-gray-400">Printed {{ new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) }}</span>
        </div>

        <!-- Interactive header bar (hidden in print) -->
        <div
            class="border-b px-6 py-4 flex items-center justify-between print:hidden"
            :style="branding?.enabled && branding?.primaryColor
                ? { backgroundColor: branding.primaryColor, borderColor: 'transparent' }
                : { backgroundColor: '#ffffff', borderColor: '#e5e7eb' }"
        >
            <div class="flex items-center gap-3">
                <img
                    v-if="branding?.enabled && branding?.logoUrl"
                    :src="branding.logoUrl"
                    class="h-6 w-auto object-contain"
                    :alt="branding?.orgName ?? 'Logo'"
                />
                <img
                    v-else
                    src="/logo.png"
                    class="h-7 w-7 object-contain"
                    alt="Data Research Analysis"
                />
                <span
                    class="text-sm font-medium"
                    :class="branding?.enabled ? 'text-white/80' : 'text-gray-600'"
                >
                    Shared Acquisition Report
                </span>
            </div>
            <button
                class="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors cursor-pointer"
                :class="branding?.enabled
                    ? 'text-white bg-white/10 border border-white/30 hover:bg-white/20'
                    : 'text-gray-600 bg-white border border-gray-300 hover:bg-gray-50'"
                @click="printView"
            >
                <font-awesome-icon :icon="['fas', 'print']" />
                Print / Save as PDF
            </button>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="flex justify-center items-center py-24">
            <font-awesome-icon :icon="['fas', 'spinner']" class="animate-spin text-4xl text-gray-300" />
        </div>

        <!-- Not found / expired -->
        <div v-else-if="notFound" class="flex flex-col items-center justify-center py-24 px-4 text-center">
            <font-awesome-icon :icon="['fas', 'link-slash']" class="text-5xl text-gray-300 mb-4" />
            <h1 class="text-xl font-bold text-gray-700 mb-2">Link not found or expired</h1>
            <p class="text-sm text-gray-500 max-w-sm">
                This acquisition link is invalid or has expired. Please ask the owner to share a new link.
            </p>
        </div>

        <!-- Content -->
        <div v-else-if="overviewData && projectId" class="max-w-6xl mx-auto py-6 px-4 print:py-4 print:px-8">
            <ClientOnly>
                <GA4OverviewReport
                    :project-id="projectId"
                    :public-overview="overviewData"
                    :public-engaged-traffic-only="engagedTrafficOnly"
                    :section="section"
                    @update:section="section = $event"
                />
            </ClientOnly>

            <!-- Print-visible platform attribution -->
            <div class="hidden print:block mt-6 pt-3 border-t border-gray-200 text-center">
                <p class="text-xs text-gray-400">Shared using Data Research Analysis</p>
            </div>

            <!-- Interactive platform attribution -->
            <div class="mt-8 pt-6 border-t border-gray-200 text-center print:hidden">
                <p class="text-xs text-gray-400">
                    This acquisition view was shared using Data Research Analysis.
                </p>
            </div>
        </div>
    </div>
</template>
