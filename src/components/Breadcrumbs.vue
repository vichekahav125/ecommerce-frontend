<template>
  <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-sm text-slate-600">
    <router-link v-for="(item, idx) in items" :key="idx" :to="item.to" class="hover:text-indigo-600">
      {{ item.label }}
    </router-link>
    <span v-if="items.length" aria-hidden="true">/</span>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  items: Array<{ label: string; to?: { name: string } }>
}>()
</script>
