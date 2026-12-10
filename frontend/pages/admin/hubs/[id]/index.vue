<script setup lang="ts">
import { useAdminHub } from '@/composables/useAdminHubs';

const router = useRouter();
const route = useRoute();
const { $swal } = useNuxtApp();

const hubId = computed(() => Number(route.params.id));
const { data: hubData, pending: hubPending, error: hubError } = useAdminHub(hubId.value);

interface State {
    label: string;
    slug: string;
    url: string;
    anchor: string;
    sort_order: number;
    active: number;
    submitting: boolean;
}

const state = reactive<State>({
    label: '',
    slug: '',
    url: '',
    anchor: '',
    sort_order: 0,
    active: 1,
    submitting: false,
});

useHead({
    title: 'Edit Hub - Admin | Data Research Analysis',
    meta: [{ name: 'robots', content: 'noindex, nofollow' }],
});

const activeOptions = [
    { value: 1, label: 'Active' },
    { value: 0, label: 'Inactive' },
];

watchEffect(() => {
    if (hubData.value && !state.label) {
        state.label = hubData.value.label || '';
        state.slug = hubData.value.slug || '';
        state.url = hubData.value.url || '';
        state.anchor = hubData.value.anchor || '';
        state.sort_order = hubData.value.sort_order ?? 0;
        state.active = hubData.value.active === false ? 0 : 1;
    }
});

async function submitForm(): Promise<void> {
    if (!state.label.trim()) {
        $swal.fire({ icon: 'warning', title: 'Required', text: 'Label is required.' });
        return;
    }
    if (!state.url.trim().startsWith('/')) {
        $swal.fire({ icon: 'warning', title: 'Invalid URL', text: 'The URL must start with "/".' });
        return;
    }
    if (!state.anchor.trim()) {
        $swal.fire({ icon: 'warning', title: 'Required', text: 'Anchor text is required.' });
        return;
    }

    state.submitting = true;
    try {
        const token = getAuthToken();
        await $fetch(`${baseUrl()}/admin/hub/edit`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Authorization-Type': 'auth',
            },
            body: {
                hub_id: hubId.value,
                label: state.label.trim(),
                slug: state.slug ? state.slug.trim() : null,
                url: state.url.trim(),
                anchor: state.anchor.trim(),
                sort_order: Number(state.sort_order) || 0,
                active: state.active === 1,
            },
        });
        await $swal.fire({ icon: 'success', title: 'Success!', text: 'The hub has been updated.' });
        router.push('/admin/hubs');
    } catch (e) {
        $swal.fire({ icon: 'error', title: 'Error!', text: 'The hub could not be updated.' });
    } finally {
        state.submitting = false;
    }
}
</script>

<template>
    <div class="flex flex-row">
        <sidebar-admin class="w-1/6" />
        <div class="w-5/6">
            <div class="min-h-100 flex flex-col ml-4 mr-4 mb-10 md:ml-10 md:mr-10 mt-5 border border-primary-blue-100 border-solid p-10 shadow-md rounded-lg">
                <div v-if="hubPending" class="text-gray-500 p-2">Loading hub...</div>
                <div v-else-if="hubError" class="text-red-500 p-2">Error loading hub. Please refresh the page.</div>
                <template v-else>
                    <div class="font-bold text-2xl mb-5">
                        Edit Hub
                    </div>

                    <form class="max-w-3xl" @submit.prevent="submitForm">
                        <BaseFormField label="Label" required>
                            <BaseInput id="label" v-model="state.label" placeholder="ROI" required />
                        </BaseFormField>

                        <BaseFormField label="Slug" hint="Machine key, unique.">
                            <BaseInput id="slug" v-model="state.slug" placeholder="roi" />
                        </BaseFormField>

                        <BaseFormField label="URL" required hint="A site path (/prove-marketing-roi) or a category listing (/articles?category=ga4).">
                            <BaseInput id="url" v-model="state.url" placeholder="/prove-marketing-roi" required />
                        </BaseFormField>

                        <BaseFormField label="Anchor text" required hint="The exact link text every article uses to link up to this hub.">
                            <BaseInput id="anchor" v-model="state.anchor" placeholder="prove marketing roi" required />
                        </BaseFormField>

                        <BaseFormField label="Sort order">
                            <BaseInput id="sort_order" v-model="state.sort_order" type="number" placeholder="0" />
                        </BaseFormField>

                        <BaseFormField label="Status">
                            <BaseSelect id="active" v-model="state.active" :options="activeOptions" />
                        </BaseFormField>

                        <div class="flex gap-3 mt-6">
                            <button
                                type="submit"
                                :disabled="state.submitting"
                                class="px-6 py-2 text-sm bg-primary-blue-100 text-white hover:bg-primary-blue-300 font-bold shadow-md rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {{ state.submitting ? 'Saving...' : 'Update Hub' }}
                            </button>
                            <button
                                type="button"
                                class="px-6 py-2 text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 font-bold shadow-md rounded-lg cursor-pointer"
                                @click="router.push('/admin/hubs')"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </template>
            </div>
        </div>
    </div>
</template>