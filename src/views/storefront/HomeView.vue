<template>
  <div>
    <section class="relative overflow-hidden bg-transparent border-b border-white/10">
      <div class="absolute inset-0 -z-10 opacity-90" style="background: radial-gradient(1200px 800px at 70% 0%, rgba(124,58,237,0.18), transparent 60%);" />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div class="grid grid-cols-1 gap-10 md:grid-cols-2 items-center">
          <div>
            <p class="text-sm font-bold tracking-wide uppercase text-brand">Fresh from local farms</p>
            <h1 class="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
Fresh Coffee & Drinks<br>Delivered To Your Door
            </h1>
            <p class="mt-4 text-muted">
Every cup starts with quality coffee and drink ingredients—fresh, bold, and delivered straight to you.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              <router-link to="/shop" class="btn px-5 py-2.5">Shop Now</router-link>
              <router-link to="/shop" class="btn-secondary px-5 py-2.5">Browse Categories</router-link>
            </div>
          </div>
          <div class="relative">
<img src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1000&q=80" alt="Coffee drinks" class="rounded-2xl shadow-2xl object-cover h-full" />
          </div>
        </div>
      </div>
    </section>

    <section class="section-gap bg-[var(--color-background)]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between gap-4">

          <div>
            <h2 class="text-2xl font-extrabold text-foreground">Categories</h2>
            <p class="mt-1 text-sm text-muted">Shop by category.</p>
          </div>
          <router-link to="/shop" class="text-sm font-semibold text-brand hover:underline">View all</router-link>
        </div>
        <div v-if="loading.categories" class="mt-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div v-for="n in 6" :key="n" class="rounded-2xl border border-white/10 p-4 animate-pulse"><div class="h-full w-full rounded-xl bg-white/5 h-32" /></div>
        </div>

        <div v-else-if="!categories.length" class="mt-8 text-sm text-muted">No categories yet.</div>

        <div v-else class="mt-8 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <CategoryCard v-for="c in categories" :key="c.id" :category="c" />
        </div>
      </div>
    </section>

    <section class="section-gap bg-[var(--color-background)]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between gap-4">

          <div>
            <h2 class="text-2xl font-extrabold text-foreground">Featured Products</h2>
            <p class="mt-1 text-sm text-muted">Fresh picks for the week.</p>

          </div>
          <router-link to="/shop" class="text-sm font-semibold text-brand hover:underline">View All</router-link>
        </div>

        <div v-if="loading.products" class="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <div v-for="i in 8" :key="i" class="rounded-2xl border border-white/10 bg-white/5 p-4 animate-pulse">
            <div class="aspect-square rounded-xl bg-white/5" />
            <div class="mt-3 h-4 rounded bg-white/5" />
            <div class="mt-2 h-4 w-2/3 rounded bg-white/5" />
          </div>

        </div>

          <div v-else class="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            <ProductCard v-for="p in products" :key="p.id" :product="p" @add-cart="addToCart" @toggle-wishlist="toggleWishlist" />
          </div>

      </div>
    </section>

    <section class="section-gap bg-[var(--color-background)]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10 shadow-sm">

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div class="rounded-2xl border border-gray-100 bg-gray-50 p-5 text-center md:text-left">
              <div class="text-2xl">☕️</div>
              <div class="mt-3 font-bold text-gray-900">Brew Daily</div>
              <div class="mt-1 text-sm text-gray-600">Brewed fresh and delivered every morning.</div>
            </div>
            <div class="rounded-2xl border border-gray-100 bg-gray-50 p-5 text-center md:text-left">
              <div class="text-2xl">🚚</div>
              <div class="mt-3 font-bold text-gray-900">Fast Delivery</div>
              <div class="mt-1 text-sm text-gray-600">Same-day and scheduled delivery slots.</div>
            </div>
            <div class="rounded-2xl border border-gray-100 bg-gray-50 p-5 text-center md:text-left">
              <div class="text-2xl">🌿</div>
              <div class="mt-3 font-bold text-gray-900">Quality Ingredients</div>
              <div class="mt-1 text-sm text-gray-600">Sourced for great taste and consistency.</div>
            </div>
            <div class="rounded-2xl border border-gray-100 bg-gray-50 p-5 text-center md:text-left">
              <div class="text-2xl">🔒</div>
              <div class="mt-3 font-bold text-gray-900">Secure Checkout</div>
              <div class="mt-1 text-sm text-gray-600">Safe checkout with multiple methods.</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-gap bg-[var(--color-background)] border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center">
            <div>
            <h2 class="text-2xl font-extrabold text-foreground">Join our coffee club</h2>
            <p class="mt-2 text-muted">Get updates on new drinks, offers, and seasonal favorites.</p>

            </div>
            <form class="flex w-full max-w-lg gap-3" @submit.prevent="subscribe">
              <input v-model="email" type="email" required placeholder="you@example.com" class="input flex-1" />
              <button type="submit" class="btn" :disabled="!email">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <footer class="border-t border-white/10 bg-[var(--color-background)]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">

        <div class="col-span-2 md:col-span-1">
            <div class="text-xl font-extrabold text-brand">BrewBuddy</div>
            <p class="mt-3 text-sm text-gray-600">Coffee & drinks delivered fresh to your door.</p>
          <div class="mt-4 flex gap-3 text-gray-500">
            <a href="#" class="hover:text-brand">Share</a>
            <a href="#" class="hover:text-brand">Follow</a>
            <a href="#" class="hover:text-brand">Support</a>
          </div>
        </div>
        <div>
          <div class="font-semibold text-gray-900">Company</div>
          <ul class="mt-3 space-y-2 text-sm text-gray-600">
            <li><a class="hover:text-brand" href="#">About us</a></li>
            <li><a class="hover:text-brand" href="#">Careers</a></li>
            <li><a class="hover:text-brand" href="#">Press</a></li>
          </ul>
        </div>
        <div>
          <div class="font-semibold text-gray-900">Customer service</div>
          <ul class="mt-3 space-y-2 text-sm text-gray-600">
            <li><a class="hover:text-brand" href="#">Help centre</a></li>
            <li><a class="hover:text-brand" href="#">Delivery information</a></li>
            <li><a class="hover:text-brand" href="#">Returns</a></li>
          </ul>
        </div>
        <div>
          <div class="font-semibold text-gray-900">Legal</div>
          <ul class="mt-3 space-y-2 text-sm text-gray-600">
            <li><a class="hover:text-brand" href="#">Privacy policy</a></li>
            <li><a class="hover:text-brand" href="#">Terms of service</a></li>
            <li><a class="hover:text-brand" href="#">Cookies</a></li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-100 py-6 text-center text-sm text-gray-500">© {{ new Date().getFullYear() }} BrewBuddy. All rights reserved.</div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { fetchCategories, fetchProducts } from '../../services/storefrontApi'
import type { Product, Category } from '@/types.d.ts'
import { useCartStore } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import CategoryCard from '@/components/CategoryCard.vue'
import ProductCard from '@/components/ProductCard.vue'

const categories = ref<Category[]>([])
const products = ref<Product[]>([])
const loading = reactive({ categories: false, products: false })
const email = ref('')

const cart = useCartStore()
const ui = useUiStore()
const auth = useAuthStore()
const router = useRouter()

function requireAuth() {
  if (!auth.token) {
    ui.toast('Please create an account or login to continue', 'error')
    router.push('/register')
    return false
  }
  return true
}

function addToCart(product: Product) {
  if (!requireAuth()) return
  cart.upsert({ product_id: product.id, name: product.name, price: Number(product.price ?? 0), quantity: 1, image: product.image || '' })
  ui.toast('Added to cart', 'success')
  try { void import('../../services/userApi').then(m => m.userCartAdd({ product_id: product.id, quantity: 1 })) } catch {}
}

function toggleWishlist(product: Product) {
  ui.toast('Open product to manage wishlist', 'success')
}

function subscribe() {
  if (!email.value) return
  ui.toast('Subscribed with ' + email.value, 'success')
  email.value = ''
}

onMounted(async () => {
  loading.categories = true
  try { categories.value = await fetchCategories() } finally { loading.categories = false }
  loading.products = true
  try {
    const body = await fetchProducts({ perPage: 12 })
    products.value = ((body as any)?.data ?? body) as Product[]
  } finally { loading.products = false }
})
</script>
