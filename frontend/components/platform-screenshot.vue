<script setup lang="ts">
withDefaults(defineProps<{ src: string; alt: string; caption?: string }>(), {
    caption: ''
});
</script>
<template>
    <figure class="mt-8 mb-12">
        <div class="rounded-2xl overflow-hidden border border-gray-200 shadow-2xl bg-gray-900 p-2">
            <div class="flex items-center gap-2 px-3 py-2 border-b border-gray-700">
                <span class="w-3 h-3 rounded-full bg-[#FF5F56]"></span>
                <span class="w-3 h-3 rounded-full bg-[#FFBD2E]"></span>
                <span class="w-3 h-3 rounded-full bg-[#27C93F]"></span>
                <span class="ml-3 text-xs text-gray-400 font-mono">dataresearchanalysis.com</span>
            </div>
            <img :src="src" :alt="alt" loading="lazy" class="w-full h-auto" />
        </div>
        <figcaption v-if="caption" class="text-sm text-gray-500 text-center mt-3">{{ caption }}</figcaption>
    </figure>
</template>