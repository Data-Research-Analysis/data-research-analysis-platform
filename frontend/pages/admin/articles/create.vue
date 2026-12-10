<script setup lang="ts">
import { useArticlesStore } from '@/stores/articles';
import { useAdminHubs } from '@/composables/useAdminHubs';
const router = useRouter();
const { $swal } = useNuxtApp();
const articlesStore = useArticlesStore();
const { revalidateContent } = useContentRevalidation();

// Fetch categories using SSR-compatible composable
const { categories, pending: categoriesPending, error: categoriesError } = useCategories();
const { authors, pending: authorsPending } = useAuthors();
const { data: hubs, pending: hubsPending } = useAdminHubs();

// SEO Meta Tags for Article Create Page
useHead({
    title: 'Create Article - Admin | Data Research Analysis',
    meta: [
        { name: 'robots', content: 'noindex, nofollow' }, // Don't index admin pages
    ]
});

interface State {
    title: string;
    content: string;
    contentMarkdown: string;
    menuFilteredData: any[];
    authorId: number | string;
    hubId: number | string;
}
const state = reactive<State>({
    title: '',
    content: '',
    contentMarkdown: '',  // NEW: Markdown content
    menuFilteredData: [],
    authorId: 0,
    hubId: 0,
})

// Track unsaved changes
const hasUnsavedChanges = ref<boolean>(false)
const lastSavedContent = ref<string>('')

// Watch for content changes
watch([() => state.content, () => state.title], () => {
    if (state.content || state.title) {
        hasUnsavedChanges.value = true
    }
})

// Prevent navigation if unsaved changes
onBeforeRouteLeave(async (to, from) => {
    if (hasUnsavedChanges.value) {
        const result = await $swal.fire({
            title: 'Unsaved Changes',
            text: 'You have unsaved changes. Are you sure you want to leave?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Leave',
            cancelButtonText: 'Stay',
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6'
        })
        if (!result.isConfirmed) {
            return false // Block navigation
        }
    }
})

// Compute categories keys from fetched data
const categoriesKeys = computed(() => {
    if (!categories.value) return [];
    return categories.value.map((category) => ({
        id: category.id,
        key: category.title.toLowerCase().replace(/\s+/g, '_'),
        label: category.title,
        showValues: true,
        isChild: false,
    }));
});

const filteredCategoriesKeys = computed(() => {
    return categoriesKeys.value.filter((item) => item.showValues);
});

const authorOptions = computed(() => {
    const options: { value: number; label: string }[] = [
        { value: 0, label: 'Data Research Analysis Team' },
    ];
    if (authors.value) {
        for (const author of authors.value) {
            options.push({ value: author.id, label: author.name });
        }
    }
    return options;
});

const hubOptions = computed(() => {
    const options: { value: number; label: string }[] = [
        { value: 0, label: 'None' },
    ];
    if (hubs.value) {
        for (const hub of hubs.value) {
            if (hub.active === false) continue;
            options.push({ value: hub.id, label: `${hub.label} — ${hub.url}` });
        }
    }
    return options;
});
function updateContent(content: string): void {
    state.content = content;
}
function updateMarkdown(markdown: string): void {  // NEW
    state.contentMarkdown = markdown;
}
function menuFilteredData(menuData: any[]): void {
  state.menuFilteredData = menuData;
}
async function postData(publishStatus: string): Promise<any> {
    const token = getAuthToken();
    let url = `${baseUrl()}/admin/article/add`;
    const title = state.title;
    const content = state.content;
    const categories = state.menuFilteredData.map((item) => item.id);
    const response = await $fetch(url, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Authorization-Type": "auth",
        },
        body: {
            title: title,
            content: content,
            content_markdown: state.contentMarkdown,  // NEW: Send markdown
            categories: categories,
            author_id: state.authorId ? Number(state.authorId) : null,
            hub_id: state.hubId ? Number(state.hubId) : null,
            publish_status: publishStatus,
        }
    });
    return response;
}
async function publishArticle() {
    try {
        await postData("published");
        hasUnsavedChanges.value = false // Clear unsaved changes flag
        $swal.fire({
            icon: 'success',
            title: `Success! `,
            text: 'The article has been successfully published.',
        });
        clearNuxtData('admin-articles-list');
        await revalidateContent();
        router.push(`/admin/articles`);
    } catch (error) {
        $swal.fire({
            icon: 'error',
            title: `Error! `,
            text: 'Unfortunately, we encountered an error! The article could not be published.',
        });
    }
}
async function saveAsDraft() {
    try {
        await postData('draft');
        hasUnsavedChanges.value = false; // Clear unsaved changes flag
        $swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'The article has been saved as a draft.',
        });
        clearNuxtData('admin-articles-list');
        await revalidateContent();
        router.push('/admin/articles');
    } catch (error) {
        $swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Unfortunately, we encountered an error! The article could not be saved as a draft.',
        });
    }
}
</script>
<template>
    <div class="flex flex-row">
        <sidebar-admin
            class="w-1/6"
        />
        <div class="w-5/6">
            <div class="min-h-100 flex flex-col ml-4 mr-4 mb-10 md:ml-10 md:mr-10 mt-5 border border-primary-blue-100 border-solid p-10 shadow-md rounded-lg">
                <div class="flex flex-row">
                    <div class="font-bold text-2xl mb-5">
                        Create New Blog Article
                    </div>
                    <div
                        class="w-28 text-center self-center text-sm p-1 ml-2 mb-4 bg-primary-blue-100 text-white hover:bg-primary-blue-300 cursor-pointer font-bold shadow-md rounded-lg"
                        @click="saveAsDraft"
                    >
                        Save As Draft
                    </div>
                    <div
                        class="w-18 text-center self-center text-sm p-1 ml-2 mb-4 bg-primary-blue-100 text-white hover:bg-primary-blue-300 cursor-pointer font-bold shadow-md rounded-lg"
                        @click="publishArticle"
                    >
                        Publish
                    </div>
                </div>
                <div>
                    <input 
                        v-model="state.title"
                        type="text"
                        class="w-full p-2 border border-gray-300 mb-3 rounded-lg"
                        placeholder="Article Title"
                    />
                </div>
                <div class="mb-3">
                    <BaseFormField label="Author">
                        <BaseSelect
                            id="author"
                            v-model="state.authorId"
                            :options="authorOptions"
                            :disabled="authorsPending"
                        />
                    </BaseFormField>
                </div>
                <div class="mb-3">
                    <div v-if="categoriesPending" class="text-gray-500 p-2">
                        Loading categories...
                    </div>
                    <div v-else-if="categoriesError" class="text-red-500 p-2">
                        Error loading categories. Please refresh the page.
                    </div>
                    <multi-select
                        v-else-if="filteredCategoriesKeys.length"
                        :options="filteredCategoriesKeys"
                        :default-options="[filteredCategoriesKeys[0]]"
                        :searchable="true"
                        :close-on-select="false"
                        placeholder="Select Categories"
                        @multi-select-filtered-data="
                            (filteredData) => menuFilteredData(filteredData)
                        "
                    />
                    <div v-else class="text-gray-500 p-2">
                        No categories available.
                    </div>
                </div>
                <div class="mb-3">
                    <BaseFormField label="Hub" hint="Links this article up to a topic hub (used for the up-link and hub page cluster).">
                        <BaseSelect
                            id="hub"
                            v-model="state.hubId"
                            :options="hubOptions"
                            :disabled="hubsPending"
                        />
                    </BaseFormField>
                </div>
                <div>
                    <text-editor 
                        :buttons="['bold', 'italic', 'heading', 'strike', 'underline', 'link', 'code', 'image', 'ordered-list', 'bullet-list', 'undo', 'redo', 'block-quote']" 
                        minHeight="800" 
                        inputFormat="markdown"
                        @update:content="(content) => { updateContent(content); }" 
                        @update:markdown="(markdown) => { updateMarkdown(markdown); }"
                    />
                </div>
            </div>
        </div>
    </div>
</template>