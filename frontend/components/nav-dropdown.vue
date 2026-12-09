<script setup lang="ts">
interface NavDropdownItem {
    label: string;
    to: string;
}

interface Props {
    label: string;
    items: NavDropdownItem[];
}

const props = defineProps<Props>();

const open = ref(false);
const root = ref<HTMLElement | null>(null);

function toggle() {
    open.value = !open.value;
}

function close() {
    open.value = false;
}

function onDocumentClick(event: MouseEvent) {
    if (root.value && !root.value.contains(event.target as Node)) {
        close();
    }
}

function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
        close();
    }
}

onMounted(() => {
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', onDocumentClick);
    document.removeEventListener('keydown', onKeydown);
});
</script>
<template>
    <div ref="root" class="relative select-none">
        <button
            type="button"
            class="flex items-center text-xl font-bold hover:text-gray-300 cursor-pointer"
            :aria-expanded="open"
            :aria-haspopup="true"
            @click.stop="toggle"
        >
            {{ label }}
            <font-awesome icon="fas fa-chevron-down" class="text-xs ml-1" />
        </button>
        <div
            v-if="open"
            class="absolute left-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-40 py-1 text-left"
        >
            <NuxtLink
                v-for="item in props.items"
                :key="item.to"
                :to="item.to"
                class="block px-4 py-2 text-base font-semibold text-primary-blue-100 hover:bg-gray-100 hover:text-primary-blue-200"
                @click="close"
            >
                {{ item.label }}
            </NuxtLink>
        </div>
    </div>
</template>