<script setup lang="ts">
const router = useRouter();
const { $swal } = useNuxtApp();

interface State {
    label: string;
    slug: string;
    slugManuallyEdited: boolean;
    url: string;
    anchor: string;
    sort_order: number;
    active: number;
    submitting: boolean;
}

const state = reactive<State>({
    label: '',
    slug: '',
    slugManuallyEdited: false,
    url: '',
    anchor: '',
    sort_order: 0,
    active: 1,
    submitting: false,
});

useHead({
    title: 'Add Hub - Admin | Data Research Analysis',
    meta: [{ name: 'robots', content: 'noindex, nofollow' }],
});

const generateSlug = (text: string): string =>
    text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/[\s]+/g, '-')
        .replace(/-{2,}/g, '-')
        .replace(/^-|-$/g, '');

watch(() => state.label, (newLabel) => {
    if (!state.slugManuallyEdited) {
        state.slug = generateSlug(newLabel);
    }
});

function onSlugInput(e: Event): void {
    state.slugManuallyEdited = true;
    state.slug = generateSlug((e.target as HTMLInputElement).value);
}

const activeOptions = [
    { value: 1, label: 'Active' },
    { value: 0, label: 'Inactive' },
];

async function submitForm(): Promise<void> {
    if (!state.label.trim()) {
        $swal.fire({ icon: 'warning', title: 'Required', text: 'Label is required.' });
        return;
    }
    if (!state.url.trim().startsWith('/')) {
        $swal.fire({ icon: 'warning', title: 'Invalid URL', text: 'The URL must start with "/" (e.g. /prove-marketing-roi or /articles?category=ga4).' });
        return;
    }
    if (!state.anchor.trim()) {
        $swal.fire({ icon: 'warning', title: 'Required', text: 'Anchor text is required.' });
        return;
    }

    state.submitting = true;
    try {
        const token = getAuthToken();
        await $fetch(`${baseUrl()}/admin/hub/add`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Authorization-Type': 'auth',
            },
            body: {
                label: state.label.trim(),
                slug: state.slug || null,
                url: state.url.trim(),
                anchor: state.anchor.trim(),
                sort_order: Number(state.sort_order) || 0,
                active: state.active === 1,
            },
        });
        await $swal.fire({ icon: 'success', title: 'Success!', text: 'The hub has been added.' });
        router.push('/admin/hubs');
    } catch (e) {
        $swal.fire({ icon: 'error', title: 'Error!', text: 'The hub could not be added.' });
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
                <div class="font-bold text-2xl mb-5">
                    Add Hub
                </div>

                <form class="max-w-3xl" @submit.prevent="submitForm">
                    <BaseFormField label="Label" required>
                        <BaseInput id="label" v-model="state.label" placeholder="ROI" required />
                    </BaseFormField>

                    <BaseFormField label="Slug" hint="Machine key, unique. Auto-generated from the label.">
                        <BaseInput id="slug" v-model="state.slug" placeholder="roi" @input="onSlugInput" />
                    </BaseFormField>

                    <BaseFormField label="URL" required hint="A site path (/prove-marketing-roi) or a category listing (/articles?category=ga4).">
                        <BaseInput id="url" v-model="state.url" placeholder="/prove-marketing-roi" required />
                    </BaseFormField>

                    <BaseFormField label="Anchor text" required hint="The exact link text every article uses to link up to this hub.">
                        <BaseInput id="anchor" v-model="state.anchor" placeholder="prove marketing roi" required />
                    </BaseFormField>

                    <BaseFormField label="Sort order" hint="Lower numbers appear first in dropdowns and strips.">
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
                            {{ state.submitting ? 'Saving...' : 'Add Hub' }}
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
            </div>
        </div>
    </div>
</template>