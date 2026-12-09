<script setup lang="ts">
interface Props {
    /** Key of the current problem page so it is excluded from the strip. */
    self: 'roi' | 'spend' | 'drain';
}

const props = defineProps<Props>();

const problems = [
    { key: 'roi', label: 'Prove Marketing ROI', to: '/prove-marketing-roi', icon: 'fas fa-chart-line' },
    { key: 'spend', label: 'Connect Marketing Spend to Revenue', to: '/connect-marketing-spend-to-revenue', icon: 'fas fa-arrow-right-arrow-left' },
    { key: 'drain', label: 'Stop Data Drudgery', to: '/invisible-drain', icon: 'fas fa-hourglass-half' },
];

const related = computed(() => problems.filter((problem) => problem.key !== props.self));
</script>
<template>
    <section class="bg-gray-50 w-full py-12 px-6 border-t border-gray-100" aria-label="Related problems">
        <div class="max-w-6xl mx-auto">
            <h2 class="text-2xl font-bold text-primary-blue-100 text-center mb-8">Related problems</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <NuxtLink
                    v-for="problem in related"
                    :key="problem.key"
                    :to="problem.to"
                    class="flex items-center gap-4 bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >
                    <div class="w-12 h-12 shrink-0 bg-blue-50 rounded-full flex items-center justify-center text-primary-blue-100 text-xl">
                        <font-awesome :icon="problem.icon" />
                    </div>
                    <span class="text-lg font-bold text-primary-blue-100 hover:text-primary-blue-200">{{ problem.label }}</span>
                </NuxtLink>
            </div>
        </div>
    </section>
</template>