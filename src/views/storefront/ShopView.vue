<template>
  <section class="bg-[var(--color-background)] border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">

      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 class="text-3xl font-extrabold text-gray-900">Shop</h1>
          <p class="mt-1 text-sm text-gray-600">{{ totalLabel }}</p>
        </div>
        <div class="flex items-center gap-3">
          <select v-model="sortKey" class="input text-sm">
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Popular</option>
          </select>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <aside class="lg:col-span-1">
          <div class="card p-4">
            <div class="flex items-center justify-between">
              <h2 class="text-lg font-bold text-gray-900">Categories</h2>
              <button v-if="categoryId !== null" class="text-xs font-semibold text-brand hover:underline" @click="categoryId = null">Clear All</button>
            </div>
            <ul class="mt-3 space-y-1 text-sm">
              <li>
                <button class="w-full text-left rounded-lg px-3 py-2" :class="categoryId === null ? 'bg-brand/10 text-brand font-semibold' : 'hover:bg-gray-50'" @click="categoryId = null">All</button>
              </li>
              <li v-for="c in categories" :key="c.id">
                <button class="w-full text-left rounded-lg px-3 py-2" :class="categoryId === c.id ? 'bg-brand/10 text-brand font-semibold' : 'hover:bg-gray-50'" @click="categoryId = c.id">{{ c.name }}</button>
              </li>
            </ul>
          </div>
        </aside>

        <div class="lg:col-span-3">
          <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 gap-5">
            <div v-for="i in 6" :key="i" class="card p-4 animate-pulse">
              <div class="aspect-square rounded-xl bg-slate-100" />
              <div class="mt-4 h-4 rounded bg-slate-100" />
              <div class="mt-3 h-4 w-2/3 rounded bg-slate-100" />
            </div>
          </div>

          <div v-else-if="paginated.length" class="grid grid-cols-2 md:grid-cols-3 gap-5">
            <div v-for="p in paginated" :key="p.id" class="card hover:shadow-lg transition">
              <div class="aspect-square overflow-hidden rounded-t-2xl bg-slate-50 relative">
                <img v-if="img(p.image)" :src="img(p.image)" :alt="p.name" class="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                <div v-else class="h-full w-full grid place-items-center text-slate-400 text-sm">No image</div>
                <button class="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow hover:bg-white" @click="onWishlist(p)">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>
              </div>
              <div class="p-4">
                <div class="text-xs text-gray-500 mb-1">{{ p.category?.name }}</div>
                <div class="font-semibold text-gray-900 line-clamp-1">{{ p.name }}</div>
                <div class="mt-2 flex items-baseline gap-2">
                  <div class="text-base font-bold text-brand">{{ currency(Number(p.price)) }}</div>
                  <div v-if="(p as any).discount > 0" class="text-xs text-gray-500 line-through">{{ currency(Number((p as any).original_price ?? p.price)) }}</div>
                </div>
                <div v-if="p.description" class="mt-2 text-sm text-gray-600 line-clamp-2">{{ p.description }}</div>
                <div class="mt-4">
                  <button class="btn w-full" @click="addCart(p)">Add to cart</button>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="card p-8 text-center text-muted">No products found for the selected filters.</div>


          <div v-if="totalPages > 1" class="mt-8 flex items-center justify-center gap-2">
            <button class="btn-secondary px-3 py-2 text-sm" :disabled="page === 1" @click="page--">‹</button>
            <template v-for="n in visiblePages" :key="String(n)">
              <span v-if="n === '...'" class="px-2 text-gray-500">…</span>
              <button v-else class="rounded-lg px-3 py-2 text-sm" :class="page === n ? 'bg-slate-900 text-white' : 'hover:bg-gray-100'" @click="page = Number(n)">{{ n }}</button>
            </template>
            <button class="btn-secondary px-3 py-2 text-sm" :disabled="page === totalPages" @click="page++">›</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { fetchCategories, fetchProducts, searchProducts } from '../../services/storefrontApi'
import type { Category, Product } from '../types.d.ts'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()

const categories = ref<Category[]>([])
const allProducts = ref<Product[]>([])
const loading = ref(false)
const categoryId = ref<number | null>(null)
const sortKey = ref<'newest' | 'price_asc' | 'price_desc' | 'popular'>('newest')
const page = ref(1)
const perPage = 9

async function loadProducts() {
  loading.value = true
  try {
    if (!categories.value.length) categories.value = await fetchCategories()
    const source = sortKey.value === 'popular'
      ? fetchProducts({ categoryId: categoryId.value ?? undefined, perPage })
      : fetchProducts({ categoryId: categoryId.value ?? undefined, perPage })
    const res = await source
    let items = ((res as any)?.data ?? (Array.isArray(res) ? res : [])) as Product[]

    if (sortKey.value === 'price_asc') items = [...items].sort((a, b) => Number(a.price) - Number(b.price))
    else if (sortKey.value === 'price_desc') items = [...items].sort((a, b) => Number(b.price) - Number(a.price))
    else if (sortKey.value === 'popular') items = [...items].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))

    allProducts.value = items
    page.value = 1
  } finally {
    loading.value = false
  }
}

watch([categoryId, sortKey], loadProducts)

const paginated = computed(() => {
  const start = (page.value - 1) * perPage
  return allProducts.value.slice(start, start + perPage)
})

const totalPages = computed(() => Math.max(1, Math.ceil(allProducts.value.length / perPage)))
const totalLabel = computed(() => `${allProducts.value.length.toLocaleString()} items found`)
const visiblePages = computed(() => {
  const total = totalPages.value
  const current = page.value
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages: (number | string)[] = [1]
  if (current > 3) pages.push('...')
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i)
  if (current < total - 2) pages.push('...')
  pages.push(total)
  return pages
})

function addCart(product: Product) {
  try { void import('../../services/userApi').then(m => m.userCartAdd({ product_id: product.id, quantity: 1 })) } catch {}
  cart.upsert({ product_id: product.id, name: product.name, price: Number(product.price ?? 0), quantity: 1, image: product.image || '' })
}

function onWishlist(_p: Product) {
  // Toggle wishlist through product detail for consistent API handling
}

function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

function img(p?: string | null) {
  if (!p) return ''
  if (p.startsWith('http')) return p
  return 'http://127.0.0.1:8000/' + (p.startsWith('/') ? p.slice(1) : p)
}

onMounted(loadProducts)
</script>
