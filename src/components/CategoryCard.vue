<template>
  <router-link
    :to="`/categories/${category.id}`"
    class="group flex flex-col rounded-2xl border bg-white shadow-sm hover:shadow-md transition"
  >
    <div class="aspect-square w-full overflow-hidden rounded-t-2xl bg-slate-50">
      <img
        v-if="imageSrc"
        :src="imageSrc"
        :alt="category.name"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div v-else class="h-full w-full grid place-items-center text-slate-400 text-sm">No image</div>
    </div>
    <div class="p-3 text-center">
      <div class="font-semibold text-slate-900 line-clamp-1">{{ category.name }}</div>
      <div v-if="category.description" class="text-xs text-slate-500 mt-1 line-clamp-2">{{ category.description }}</div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import type { Category } from '../types.d.ts'

const props = defineProps<{ category: Category }>()

function imageSrcValue(): string {
  const input = (props.category as any).image || (props.category as any).icon || ''
  if (!input) return ''
  if (input.startsWith('http')) return input
  let path = input
  while (path.startsWith('/')) path = path.slice(1)
  return 'http://127.0.0.1:8000/' + path
}

const imageSrc = imageSrcValue()
</script>
