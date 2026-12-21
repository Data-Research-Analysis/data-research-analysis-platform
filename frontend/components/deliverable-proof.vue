<script setup lang="ts">
defineProps<{
    src: string;
    title: string;
}>();
</script>
<template>
    <div class="mt-12 mb-4">
        <h3 class="font-bold text-primary-blue-100 text-3xl mb-4">Proof: see the actual deliverable</h3>
        <p class="text-gray-500 text-lg mb-8 max-w-2xl">
            This is a real plan DRA built. Research, channel budgets, creative brief, copy, tracking, QA, and the client-ready deck. No demo screenshots. No staging data.
        </p>

        <div class="rounded-2xl overflow-hidden border border-gray-200 shadow-2xl bg-gray-50 mb-6">
            <iframe :src="src" :title="title" loading="lazy" class="w-full h-[80vh] border rounded-2xl"></iframe>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
            <span class="text-xs text-gray-400">Also download (same files the homepage links):</span>
            <a
                href="/plan-decks/00-digital-marketing-strategy-deck.pdf"
                download
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
            >
                <font-awesome icon="fas fa-file-pdf" class="text-red-500" /> Strategy deck (PDF)
            </a>
            <a
                href="/plan-decks/00-digital-marketing-strategy-deck.pptx"
                download
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
            >
                <font-awesome icon="fas fa-file-powerpoint" class="text-orange-500" /> Strategy deck (PPTX)
            </a>
            <a
                href="/plan-decks/10-media-plan.xlsx"
                download
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
            >
                <font-awesome icon="fas fa-file-excel" class="text-green-600" /> Media plan (XLSX)
            </a>
            <a
                href="/plan-decks/13-setup-checklist.xlsx"
                download
                class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-primary-blue-100 font-semibold hover:bg-gray-50 transition-colors"
            >
                <font-awesome icon="fas fa-file-excel" class="text-green-600" /> Setup checklist (XLSX)
            </a>
        </div>
    </div>
</template>