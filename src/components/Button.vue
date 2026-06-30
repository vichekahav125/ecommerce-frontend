<script setup lang="ts">
const props = defineProps<{ type?: 'link' | 'text' }>()
</script>

<template>
  <component
    :is="type === 'link' ? 'router-link' : 'button'"
    class="inline-flex items-center justify-center rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-2 active:scale-[.98] disabled:opacity-60"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>
