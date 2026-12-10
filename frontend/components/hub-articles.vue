<script setup lang="ts">
import { useHubs } from '@/composables/useHubs';
import { usePublicArticles } from '@/composables/usePublicArticles';

/**
 * "From this hub" article strip.
 *
 * Resolves the current page back to its database-managed hub by matching the
 * route path against `hub.url`, then lists that hub's published articles with
 * descriptive (title) anchors. Adding a new hub page requires only:
 *   1. a hub row in the admin whose `url` equals the new page path, and
 *   2. this component dropped into that page.
 * No hard-coded hub map.
 */
const route = useRoute();

const { hubs } = useHubs();
const { articles: allArticles } = usePublicArticles();

const currentHub = computed(() => {
    const path = route.path.replace(/\/+$/, '') || '/';
    return hubs.value?.find((hub) => hub.url === path) ?? null;
});

const hubArticles = computed(() => {
    if (!currentHub.value || !allArticles.value) return [];
    const hubId = currentHub.value.id;
    return allArticles.value
        .filter((item: any) =>
            item.article.publish_status === 'published' &&
            (item.article.hub_id === hubId || item.article.hub?.id === hubId)
        )
        .sort((a: any, b: any) => {
            const dateA = new Date(a.article.updated_at || a.article.created_at);
            const dateB = new Date(b.article.updated_at || b.article.created_at);
            return dateB.getTime() - dateA.getTime();
        })
        .slice(0, 6);
});

function formatDate(dateString?: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}
</script>

<template>
    <section v-if="currentHub && hubArticles.length" class="bg-gray-50 w-full py-12 px-6 border-t border-gray-100" aria-label="From this hub">
        <div class="max-w-6xl mx-auto">
            <h2 class="text-2xl font-bold text-primary-blue-100 text-center mb-2">From this hub</h2>
            <p class="text-center text-gray-500 mb-8">More on {{ currentHub.label.toLowerCase() }}, from the Data Research Analysis team.</p>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <NuxtLink
                    v-for="item in hubArticles"
                    :key="item.article.id"
                    :to="`/articles/${item.article.slug}`"
                    class="flex flex-col justify-between bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                    <h3 class="text-lg font-bold text-primary-blue-100 hover:text-primary-blue-200 leading-snug">
                        {{ item.article.title }}
                    </h3>
                    <span v-if="formatDate(item.article.updated_at || item.article.created_at)" class="mt-3 text-sm text-gray-500">
                        {{ formatDate(item.article.updated_at || item.article.created_at) }}
                    </span>
                </NuxtLink>
            </div>
        </div>
    </section>
</template>