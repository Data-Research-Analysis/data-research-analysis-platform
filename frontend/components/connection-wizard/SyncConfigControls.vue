<script setup lang="ts">
/**
 * Shared connect-screen controls so Google Ads, Google Analytics, Meta Ads and
 * LinkedIn Ads all offer the same options:
 *   - sync frequency (manual / daily / weekly / hourly), and
 *   - an import date range: presets (last 7/30/90/365 days) or a custom
 *     from/to range capped to the last `maxLookbackDays` days.
 *
 * Bind with v-model:frequency, v-model:range, v-model:startDate, v-model:endDate.
 */
import { computed } from 'vue';

interface Props {
    frequency?: string;
    range?: string;
    startDate?: string;
    endDate?: string;
    maxLookbackDays?: number;
}

const props = withDefaults(defineProps<Props>(), {
    frequency: 'weekly',
    range: 'last_90_days',
    startDate: '',
    endDate: '',
    maxLookbackDays: 365,
});

const emit = defineEmits<{
    (e: 'update:frequency', value: string): void;
    (e: 'update:range', value: string): void;
    (e: 'update:startDate', value: string): void;
    (e: 'update:endDate', value: string): void;
}>();

const todayIso = new Date().toISOString().split('T')[0];

const minDate = computed(() => {
    const d = new Date();
    d.setDate(d.getDate() - props.maxLookbackDays);
    return d.toISOString().split('T')[0];
});

const presets = [
    { value: 'last_7_days', days: 7, label: 'Last 7 days' },
    { value: 'last_30_days', days: 30, label: 'Last 30 days' },
    { value: 'last_90_days', days: 90, label: 'Last 90 days' },
    { value: 'last_365_days', days: 365, label: 'Last 365 days' },
];

function selectPreset(value: string): void {
    emit('update:range', value);
}

function selectCustom(): void {
    emit('update:range', 'custom');
    // Seed sensible defaults the first time Custom is chosen.
    if (!props.endDate) emit('update:endDate', todayIso);
    if (!props.startDate) {
        const start = new Date();
        start.setDate(start.getDate() - 30);
        emit('update:startDate', start.toISOString().split('T')[0]);
    }
}

function clamp(value: string): string {
    if (!value) return value;
    if (value < minDate.value) return minDate.value;
    if (value > todayIso) return todayIso;
    return value;
}
</script>

<template>
    <div>
        <!-- Sync Frequency -->
        <div class="mb-6">
            <label class="block text-sm font-semibold text-gray-800 mb-2">Sync Frequency</label>
            <div class="flex flex-col gap-3">
                <label
                    v-for="opt in [
                        { value: 'manual', label: 'Manual (sync on demand)' },
                        { value: 'daily', label: 'Daily (every night at 2 AM)' },
                        { value: 'weekly', label: 'Weekly (every Sunday at 2 AM)' },
                        { value: 'hourly', label: 'Hourly' },
                    ]"
                    :key="opt.value"
                    class="flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-gray-400 hover:bg-gray-50"
                    :class="props.frequency === opt.value ? 'border-primary-blue-100 bg-blue-50' : 'border-gray-300'">
                    <input type="radio" name="sync-frequency" :value="opt.value" :checked="props.frequency === opt.value"
                        class="cursor-pointer" @change="emit('update:frequency', opt.value)" />
                    <span>{{ opt.label }}</span>
                </label>
            </div>
        </div>

        <!-- Import Date Range -->
        <div class="mb-6">
            <label class="block text-sm font-semibold text-gray-800 mb-2">Date Range to Import</label>
            <p class="text-xs text-gray-500 mb-3">
                How far back to import data. Only the last {{ props.maxLookbackDays }} days are available.
            </p>
            <div class="flex flex-col gap-3">
                <label v-for="preset in presets" :key="preset.value"
                    class="flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-gray-400 hover:bg-gray-50"
                    :class="props.range === preset.value ? 'border-primary-blue-100 bg-blue-50' : 'border-gray-300'">
                    <input type="radio" name="import-range" :value="preset.value" :checked="props.range === preset.value"
                        class="cursor-pointer" @change="selectPreset(preset.value)" />
                    <span>{{ preset.label }}</span>
                </label>
                <label
                    class="flex items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-gray-400 hover:bg-gray-50"
                    :class="props.range === 'custom' ? 'border-primary-blue-100 bg-blue-50' : 'border-gray-300'">
                    <input type="radio" name="import-range" value="custom" :checked="props.range === 'custom'"
                        class="cursor-pointer" @change="selectCustom()" />
                    <span>Custom range</span>
                </label>
            </div>

            <div v-if="props.range === 'custom'" class="grid grid-cols-2 gap-4 mt-3">
                <div>
                    <label class="block text-sm font-semibold text-gray-800 mb-2">Start Date</label>
                    <input type="date" :value="props.startDate" :min="minDate" :max="todayIso"
                        class="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-lg transition-all duration-200 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
                        @change="emit('update:startDate', clamp(($event.target as HTMLInputElement).value))" />
                </div>
                <div>
                    <label class="block text-sm font-semibold text-gray-800 mb-2">End Date</label>
                    <input type="date" :value="props.endDate" :min="minDate" :max="todayIso"
                        class="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-lg transition-all duration-200 focus:outline-none focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
                        @change="emit('update:endDate', clamp(($event.target as HTMLInputElement).value))" />
                </div>
            </div>
        </div>
    </div>
</template>
