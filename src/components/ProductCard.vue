<template>
  <div class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg group">
    <router-link :to="`/products/${product.id}`" class="block relative">
      <div class="aspect-square overflow-hidden bg-slate-50">
        <img
          v-if="imageUrl(product.image)"
          :src="imageUrl(product.image)"
          :alt="product.name"
          class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div v-else class="h-full w-full grid place-items-center text-slate-400 text-sm">No image</div>
      </div>
      <button
        type="button"
        class="absolute right-3 top-3 rounded-full bg-white p-2 shadow hover:bg-white"
        @click.prevent="$emit('toggle-wishlist', product)"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" :class="wishlisted ? 'text-red-500 fill-red-500' : 'text-slate-600'" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </router-link>

    <div class="p-4">
      <div class="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">{{ product.category?.name ?? 'Brand' }}</div>
      <router-link :to="`/products/${product.id}`">
        <div class="font-semibold text-slate-900 line-clamp-1">{{ product.name }}</div>
      </router-link>
      <div class="mt-2 flex items-baseline gap-2">
        <div class="text-base font-bold text-brand">{{ currency(Number(product.price)) }}</div>
        <div v-if="Number(product.discount || 0) > 0" class="text-xs text-slate-500 line-through">{{ currency(Number(product.original_price || product.price)) }}</div>
      </div>
      <div class="mt-1 flex items-center gap-1 text-sm text-amber-500">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" stroke="none"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
        <span class="font-semibold text-slate-700">{{ product.rating ?? '4.0' }}</span>
      </div>
      <div class="mt-3">
        <button class="btn w-full text-sm" @click="$emit('add-cart', product)">Add to cart</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Product } from '../types.d.ts'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{
  (e: 'add-cart', product: Product): void
  (e: 'toggle-wishlist', product: Product): void
}>()

const wishlisted = ref(false)

function imageUrl(input?: string | null) {
  if (!input) return ''
  if (input.startsWith('http')) return input
  let path = input
  while (path.startsWith('/')) path = path.slice(1)
  return 'http://127.0.0.1:8000/' + path
}

function currency(value: number) {
  return '$' + Number(value).toFixed(2)
}
</script>
