<template>
  <section class="py-8">
    <Breadcrumbs :items="[{ label: 'Home', to: '/', name: 'home' }, { label: 'Wishlist' }]" />

    <h1 class="text-2xl font-extrabold mb-4">Your wishlist</h1>

    <div v-if="loading" class="text-muted">Loading wishlist...</div>

    <div v-else-if="!items.length" class="rounded-2xl border border-white/10 bg-white/5 p-6 text-muted">No wishlisted products yet.</div>


    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-5">
      <div v-for="p in items" :key="p.id" class="rounded-2xl border border-white/10 bg-white/5 overflow-hidden hover:shadow-lg transition">


        <router-link :to="{ name: 'product-details', params: { id: String(p.id) } }">
          <div class="aspect-square bg-slate-100">
            <img v-if="img(p.image)" :src="img(p.image)" :alt="p.name" class="h-full w-full object-cover" />
            <div v-else class="h-full w-full grid place-items-center text-slate-400">No image</div>
          </div>
          <div class="p-4">
            <div class="font-semibold line-clamp-1">{{ p.name }}</div>
            <div class="mt-1 text-sm text-slate-600">{{ currency(Number(p.price)) }}</div>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { userWishlist } from '../../services/userApi'

const items = ref<any[]>([])
const loading = ref(false)

function img(input?: string | null) {
  if (!input) return ''
  if (input.startsWith('http')) return input
  return 'http://127.0.0.1:8000/' + input.replace(/^\/+/, '')
}

function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

onMounted(async () => {
  loading.value = true
  try {
    items.value = await userWishlist()
  } catch {
    items.value = []
  } finally {
    loading.value = false
  }
})
</script>
