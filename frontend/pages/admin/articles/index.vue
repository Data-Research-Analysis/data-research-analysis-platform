<script setup lang="ts">
import { NuxtLink } from '#components';
import { useArticlesStore } from '@/stores/articles';
const { $swal } = useNuxtApp();
const articlesStore = useArticlesStore();
const config = useRuntimeConfig();
const siteUrl = config.public.siteUrl || 'https://www.dataresearchanalysis.com';
const { revalidateContent } = useContentRevalidation();

// Fetch articles with client-side SSR
const { data: articlesList, pending, error, refresh } = useAdminArticles();

interface State {
    sortField: string;
    sortDirection: string;
}
const state = reactive<State>({
    sortField: 'created_at',
    sortDirection: 'desc'
});

const articles = computed(() => {
    if (!articlesList.value) return [];
    
    const sorted = [...articlesList.value].sort((a, b) => {
        let aVal, bVal;
        
        // Extract values based on sort field
        switch (state.sortField) {
            case 'id':
                aVal = a.article.id;
                bVal = b.article.id;
                break;
            case 'title':
                aVal = a.article.title.toLowerCase();
                bVal = b.article.title.toLowerCase();
                break;
            case 'status':
                aVal = a.article.publish_status;
                bVal = b.article.publish_status;
                break;
            case 'created_at':
                aVal = new Date(a.article.created_at);
                bVal = new Date(b.article.created_at);
                break;
            default:
                return 0;
        }
        
        // Compare values
        if (aVal < bVal) return state.sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return state.sortDirection === 'asc' ? 1 : -1;
        return 0;
    });
    
    return sorted;
});

function formatDate(dateString: string): string {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function toggleSort(field: string): void {
    if (state.sortField === field) {
        // Toggle direction if same field
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        // New field, default to ascending (except created_at defaults to desc)
        state.sortField = field;
        state.sortDirection = field === 'created_at' ? 'desc' : 'asc';
    }
}

function getSortIcon(field: string): string {
    if (state.sortField !== field) {
        return 'fa-sort'; // Neutral/unsorted icon
    }
    return state.sortDirection === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
}

// The public URL key is derived from the slug, resolved before a delete drops
// the article from the freshly-refreshed list.
function articleSlugFor(articleId: number): string | undefined {
    return articlesList.value?.find((entry: any) => entry.article.id === articleId)?.article.slug;
}

async function deleteArticle(articleId: number): Promise<void> {
    const { value: confirmDelete } = await $swal.fire({
        title: "Are you sure you want to delete the article?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3C8DBC",
        cancelButtonColor: "#DD4B39",
        confirmButtonText: "Yes, delete it!",
    });
    if (!confirmDelete) {
        return;
    }
    
    const articleSlug = articleSlugFor(articleId);
    const { execute } = useAuthenticatedMutation();
    const data = await execute(`/admin/article/delete/${articleId}`, {
        method: 'DELETE'
    });
    
    if (data) {
        $swal.fire(`The article has been deleted successfully.`);
        await refresh(); // Refresh articles list
        await revalidateContent({ articleSlug });
    } else {
        $swal.fire(`There was an error deleting the article.`);
    }
}

async function publishArticle(articleId: number): Promise<void> {
    const { value: confirmPublish } = await $swal.fire({
        title: "Are you sure you want to publish the article?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3C8DBC",
        cancelButtonColor: "#DD4B39",
        confirmButtonText: "Yes, publish it!",
    });
    if (!confirmPublish) {
        return;
    }
    
    const articleSlug = articleSlugFor(articleId);
    const { execute } = useAuthenticatedMutation();
    const data = await execute(`/admin/article/publish/${articleId}`, {
        method: 'GET' as any
    });
    
    if (data) {
        $swal.fire(`The article has been published successfully.`);
        await refresh(); // Refresh articles list
        await revalidateContent({ articleSlug });
    } else {
        $swal.fire(`There was an error publishing the article.`);
    }
}

async function unpublishArticle(articleId: number): Promise<void> {
    const { value: confirmUnpublish } = await $swal.fire({
        title: "Are you sure you want to unpublish the article?",
        text: "This will make the article a draft",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3C8DBC",
        cancelButtonColor: "#DD4B39",
        confirmButtonText: "Yes, unpublish it!",
    });
    if (!confirmUnpublish) {
        return;
    }
    
    const articleSlug = articleSlugFor(articleId);
    const { execute } = useAuthenticatedMutation();
    const data = await execute(`/admin/article/unpublish/${articleId}`, {
        method: 'GET' as any
    });
    
    if (data) {
        $swal.fire(`The article has been unpublished successfully.`);
        await refresh(); // Refresh articles list
        await revalidateContent({ articleSlug });
    } else {
        $swal.fire(`There was an error unpublishing the article.`);
    }
}
</script>
<template>
    <div class="flex flex-row">
        <sidebar-admin class="w-1/6" />
        <div class="w-5/6">
            <!-- Loading State -->
            <div v-if="pending" class="min-h-100 flex flex-col ml-4 mr-4 mb-10 md:ml-10 md:mr-10 mt-5 border border-primary-blue-100 border-solid p-10 shadow-md rounded-lg">
                <div class="flex items-center justify-center py-20">
                    <div class="text-center">
                        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue-500 mb-4"></div>
                        <p class="text-gray-600">Loading articles...</p>
                    </div>
                </div>
            </div>
            
            <!-- Error State -->
            <div v-else-if="error" class="min-h-100 flex flex-col ml-4 mr-4 mb-10 md:ml-10 md:mr-10 mt-5 border border-red-200 border-solid p-10 shadow-md bg-red-50">
                <div class="flex items-center justify-center py-20">
                    <div class="text-center">
                        <font-awesome icon="fas fa-exclamation-triangle" class="text-5xl text-red-500 mb-4" />
                        <p class="text-red-600 font-semibold mb-2">Error loading articles</p>
                        <p class="text-gray-600 text-sm">{{ error.message }}</p>
                        <button @click="refresh()" class="mt-4 px-4 py-2 bg-primary-blue-500 text-white hover:bg-primary-blue-600 rounded-lg">
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Articles Content -->
            <div v-else class="min-h-100 flex flex-col ml-4 mr-4 mb-10 md:ml-10 md:mr-10 mt-5 border border-primary-blue-100 border-solid p-10 shadow-md rounded-lg">
                <div class="flex flex-row">
                    <div class="font-bold text-2xl mb-5">
                        List Articles
                    </div>
                    <NuxtLink
                        class="w-28 text-center self-center text-sm p-1 ml-2 mb-4 bg-primary-blue-100 text-white hover:bg-primary-blue-300 cursor-pointer font-bold shadow-md rounded-lg"
                        to="/admin/articles/create"
                    >
                        Add Article
                    </NuxtLink>
                </div>
                <div class="bg-white shadow-md overflow-hidden rounded-lg ring-1 ring-gray-200 ring-inset">
                    <div class="overflow-x-auto">
                        <table v-if="articles && articles.length" class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none" @click="toggleSort('id')">
                                        <div class="flex items-center gap-2">
                                            <span>ID</span>
                                            <font-awesome :icon="`fas ${getSortIcon('id')}`" class="text-xs" />
                                        </div>
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none" @click="toggleSort('title')">
                                        <div class="flex items-center gap-2">
                                            <span>Title</span>
                                            <font-awesome :icon="`fas ${getSortIcon('title')}`" class="text-xs" />
                                        </div>
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none" @click="toggleSort('status')">
                                        <div class="flex items-center gap-2">
                                            <span>Status</span>
                                            <font-awesome :icon="`fas ${getSortIcon('status')}`" class="text-xs" />
                                        </div>
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categories</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hub</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none" @click="toggleSort('created_at')">
                                        <div class="flex items-center gap-2">
                                            <span>Created/Updated</span>
                                            <font-awesome :icon="`fas ${getSortIcon('created_at')}`" class="text-xs" />
                                        </div>
                                    </th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-200">
                                <tr v-for="article in articles" :key="article.article.id" class="hover:bg-gray-50">
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {{ article.article.id }}
                                    </td>
                                    <td class="px-6 py-4 text-sm text-gray-900">
                                        {{ article.article.title }}
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm">
                                        <span :class="{
                                            'bg-green-100 text-green-800 px-2 py-1 rounded-lg text-xs font-medium': article.article.publish_status === 'published', 
                                            'bg-yellow-100 text-yellow-800 px-2 py-1 rounded-lg text-xs font-medium': article.article.publish_status === 'draft'
                                        }">
                                            {{ article.article.publish_status.toUpperCase() }}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 text-sm">
                                        <div v-if="article.categories && article.categories.length" class="flex flex-wrap gap-1">
                                            <span v-for="category in article.categories" :key="category.id" class="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                                                {{ category.title }}
                                            </span>
                                        </div>
                                        <div v-else class="text-gray-400 text-xs">No categories</div>
                                    </td>
                                    <td class="px-6 py-4 text-sm">
                                        <span v-if="article.article.hub" class="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-medium">
                                            {{ article.article.hub.label }}
                                        </span>
                                        <span v-else class="text-gray-400 text-xs">None</span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <div class="text-xs">
                                            <div>Created: {{ formatDate(article.article.created_at) }}</div>
                                            <div v-if="article.article.updated_at">Updated: {{ formatDate(article.article.updated_at) }}</div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-medium">
                                        <div class="flex flex-col items-end gap-2">
                                            <button v-if="article.article.publish_status === 'draft'" @click="publishArticle(article.article.id)" class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-green-100 hover:bg-green-200 text-green-700 hover:text-green-900 cursor-pointer">
                                                <font-awesome icon="fas fa-paper-plane" class="text-base" />
                                                <span>Publish</span>
                                            </button>
                                            <button v-if="article.article.publish_status === 'published'" @click="unpublishArticle(article.article.id)" class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-orange-100 hover:bg-orange-200 text-orange-700 hover:text-orange-900 cursor-pointer">
                                                <font-awesome icon="fas fa-file-archive" class="text-base" />
                                                <span>Unpublish</span>
                                            </button>
                                            <a 
                                                v-if="article.article.publish_status === 'published'"
                                                :href="`${siteUrl}/articles/${article.article.slug}`"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label="View published article"
                                                class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-purple-100 hover:bg-purple-200 text-purple-700 hover:text-purple-900 cursor-pointer"
                                            >
                                                <font-awesome icon="fas fa-external-link-alt" class="text-base" />
                                                <span>View Public</span>
                                            </a>
                                            <NuxtLink :to="`/admin/articles/${article.article.id}`" class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-blue-100 hover:bg-blue-200 text-blue-700 hover:text-blue-900 cursor-pointer">
                                                <font-awesome icon="fas fa-edit" class="text-base" />
                                                <span>Edit</span>
                                            </NuxtLink>
                                            <button @click="deleteArticle(article.article.id)" class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-red-100 hover:bg-red-200 text-red-700 hover:text-red-900 cursor-pointer">
                                                <font-awesome icon="fas fa-trash" class="text-base" />
                                                <span>Delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div v-else class="text-center py-12">
                            <font-awesome icon="fas fa-newspaper" class="text-gray-400 text-6xl mb-4" />
                            <p class="text-xl font-semibold text-gray-900">No articles found</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>