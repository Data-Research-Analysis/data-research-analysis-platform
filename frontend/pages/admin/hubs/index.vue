<script setup lang="ts">
import { useAdminHubs } from '@/composables/useAdminHubs';

const { $swal } = useNuxtApp();
const { data: hubs, pending, error, refresh } = useAdminHubs();

useHead({
    title: 'List Hubs - Admin | Data Research Analysis',
    meta: [{ name: 'robots', content: 'noindex, nofollow' }],
});

async function deleteHub(hub: { id: number; label: string; article_count?: number }): Promise<void> {
    const note = hub.article_count
        ? `This hub still has ${hub.article_count} article(s), so it will be deactivated instead of deleted.`
        : 'This hub has no articles and will be deleted.';
    const { value: confirmDelete } = await $swal.fire({
        title: `Delete hub "${hub.label}"?`,
        text: note,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#DD4B39',
        cancelButtonColor: '#3C8DBC',
        confirmButtonText: 'Yes, continue',
    });
    if (!confirmDelete) {
        return;
    }

    const token = getAuthToken();
    try {
        const response = await $fetch<any>(`${baseUrl()}/admin/hub/delete/${hub.id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Authorization-Type': 'auth',
            },
        });
        $swal.fire({ title: response?.message || 'The hub has been deleted.' });
        await refresh();
    } catch (error) {
        $swal.fire({ icon: 'error', title: 'There was an error deleting the hub.' });
    }
}
</script>

<template>
    <div class="flex flex-row">
        <sidebar-admin class="w-1/6" />
        <div class="w-5/6">
            <div class="min-h-100 flex flex-col ml-4 mr-4 mb-10 md:ml-10 md:mr-10 mt-5 border border-primary-blue-100 border-solid p-10 shadow-md rounded-lg">
                <div class="flex flex-row">
                    <div class="font-bold text-2xl mb-5">
                        List Hubs
                    </div>
                    <NuxtLink
                        class="w-28 text-center self-center text-sm p-1 ml-2 mb-4 bg-primary-blue-100 text-white hover:bg-primary-blue-300 cursor-pointer font-bold shadow-md rounded-lg"
                        to="/admin/hubs/create"
                    >
                        Add Hub
                    </NuxtLink>
                </div>

                <div v-if="pending" class="text-gray-500 p-2">Loading hubs...</div>
                <div v-else-if="error" class="text-red-500 p-2">Error loading hubs. Please refresh the page.</div>
                <div v-else class="bg-white shadow-md overflow-hidden rounded-lg ring-1 ring-gray-200 ring-inset">
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Label</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">URL</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Anchor</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sort</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Articles</th>
                                    <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="bg-white divide-y divide-gray-200">
                                <tr v-for="hub in hubs" :key="hub.id" class="hover:bg-gray-50">
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {{ hub.label }}
                                        <span class="block text-xs text-gray-400 font-mono">{{ hub.slug }}</span>
                                    </td>
                                    <td class="px-6 py-4 text-sm text-gray-700 font-mono">{{ hub.url }}</td>
                                    <td class="px-6 py-4 text-sm text-gray-700">{{ hub.anchor }}</td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ hub.sort_order }}</td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm">
                                        <span
                                            :class="hub.active
                                                ? 'bg-green-100 text-green-800 px-2 py-1 rounded-lg text-xs font-medium'
                                                : 'bg-gray-100 text-gray-600 px-2 py-1 rounded-lg text-xs font-medium'"
                                        >
                                            {{ hub.active ? 'Active' : 'Inactive' }}
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{{ hub.article_count ?? 0 }}</td>
                                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div class="flex justify-end gap-2">
                                            <NuxtLink
                                                :to="`/admin/hubs/${hub.id}`"
                                                class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-blue-100 hover:bg-blue-200 text-blue-700 hover:text-blue-900 cursor-pointer"
                                            >
                                                <font-awesome icon="fas fa-edit" class="text-base" />
                                                <span>Edit</span>
                                            </NuxtLink>
                                            <button
                                                @click="deleteHub(hub)"
                                                class="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors bg-red-100 hover:bg-red-200 text-red-700 hover:text-red-900 cursor-pointer"
                                            >
                                                <font-awesome icon="fas fa-trash" class="text-base" />
                                                <span>Delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                <tr v-if="!hubs || !hubs.length">
                                    <td colspan="7" class="px-6 py-8 text-center text-gray-400">No hubs found.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>