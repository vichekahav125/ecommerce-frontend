<template>
  <section class="py-8">
    <Breadcrumbs :items="[{ label: 'Shop', to: '/shop', name: 'shop' }, { label: product?.category?.name ?? 'Products' }, { label: product?.name ?? 'Product' }]" />

    <div v-if="loading" class="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
      <div class="aspect-square rounded-2xl bg-white/10 animate-pulse" />
      <div class="space-y-4">
        <div class="h-7 w-2/3 rounded bg-white/10" />
        <div class="h-4 w-1/3 rounded bg-white/10" />
        <div class="h-8 w-1/4 rounded bg-white/10" />
        <div class="h-24 w-full rounded bg-white/10" />
      </div>
    </div>

    <section v-else-if="product" class="py-8">
      <div class="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div class="space-y-4">
          <div class="aspect-square rounded-2xl overflow-hidden border border-white/10 bg-white/5">
            <img v-if="product.image" :src="imageUrl(product.image)" :alt="product.name" class="h-full w-full object-cover" />
            <div v-else class="h-full w-full grid place-items-center text-slate-400">No image</div>
          </div>
          <div class="grid grid-cols-3 gap-3">
            <div v-for="i in 3" :key="i" class="aspect-square rounded-xl border border-white/10 bg-white/5" />
          </div>
        </div>

        <div class="space-y-5">
          <div class="text-sm font-semibold text-muted uppercase tracking-wide">{{ product.category?.name ?? 'BRAND' }}</div>
          <h1 class="text-4xl font-extrabold text-foreground tracking-tight">{{ product.name }}</h1>

          <div class="flex items-center gap-2">
            <div class="flex items-center gap-1 text-amber-500">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" stroke="none"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              <span class="text-sm font-semibold text-muted">{{ ratingText(product.rating ?? 4.2) }}</span>
            </div>
            <span class="text-sm text-muted">Based on {{ reviews.length }} reviews for display in the details page.</span>
          </div>

          <div class="flex items-baseline gap-3">
            <span class="text-3xl font-extrabold text-brand">{{ currency(Number(product.price)) }}</span>
            <span v-if="discount > 0" class="text-sm text-muted line-through">{{ currency(Number(product.price) + Number(discount)) }}</span>
            <span v-if="discount > 0" class="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand">Save {{ discountPercent }}</span>
          </div>

          <p class="leading-relaxed text-muted">{{ product.description }}</p>

          <div class="space-y-3">
            <div>
              <div class="text-sm font-semibold text-foreground">Stock<span class="text-muted font-normal ml-2">In stock</span></div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div class="inline-flex items-center gap-1 rounded-xl border border-white/10 px-2 py-1.5">
              <button class="px-1" type="button" @click="qty = Math.max(1, qty - 1)">-</button>
              <span class="text-sm w-6 text-center">{{ qty }}</span>
              <button class="px-1" type="button" @click="qty += 1">+</button>
            </div>
            <button class="btn" type="button" @click="addToCart()">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="21" r="1.2" fill="currentColor" stroke="none"/><circle cx="20" cy="21" r="1.2" fill="currentColor" stroke="none"/></svg>
              Add to Cart
            </button>
            <button class="btn border border-white/15 !bg-white/5 text-foreground" type="button" @click="buyNow">Buy Now</button>
          </div>

          <div class="flex items-center gap-5 text-sm text-muted">
            <span class="inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 16V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6"/><path d="M13 16h6"/></svg>
              Express Delivery
            </span>
            <span class="inline-flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1v9" /><path d="M12 1a10 10 0 1 0 10 10"/><path d="M22 12h-9"/></svg>
              Quality Guaranteed
            </span>
          </div>
        </div>
      </div>

      <div class="mt-16">
        <div class="flex items-start gap-8 md:items-center">
          <div>
            <div class="text-3xl font-extrabold text-foreground">{{ ratingText(product.rating ?? 4.2) }}</div>
            <div class="flex items-center gap-1 text-amber-500">
              <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor" stroke="none"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            </div>
            <div class="mt-1 text-sm text-muted">Customer reviews</div>
          </div>
          <button class="btn-secondary ml-auto" type="button" @click="openReviewForm">Write a Review</button>
        </div>

        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div class="md:col-span-1 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div class="space-y-3 text-sm">
              <div class="flex items-center gap-2"><span class="w-10 text-muted">5 star</span><div class="h-2 flex-1 rounded-full bg-white/10"><div class="h-2 rounded-full bg-brand" style="width: 70%" /></div></div>
              <div class="flex items-center gap-2"><span class="w-10 text-muted">4 star</span><div class="h-2 flex-1 rounded-full bg-white/10"><div class="h-2 rounded-full bg-brand" style="width: 15%" /></div></div>
              <div class="flex items-center gap-2"><span class="w-10 text-muted">3 star</span><div class="h-2 flex-1 rounded-full bg-white/10"><div class="h-2 rounded-full bg-brand" style="width: 8%" /></div></div>
              <div class="flex items-center gap-2"><span class="w-10 text-muted">2 star</span><div class="h-2 flex-1 rounded-full bg-white/10"><div class="h-2 rounded-full bg-brand" style="width: 4%" /></div></div>
              <div class="flex items-center gap-2"><span class="w-10 text-muted">1 star</span><div class="h-2 flex-1 rounded-full bg-white/10"><div class="h-2 rounded-full bg-brand" style="width: 3%" /></div></div>
            </div>
          </div>

          <div class="md:col-span-2 space-y-4">
            <div v-if="showReviewForm" class="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div class="font-semibold text-foreground">Write Review</div>
              <div class="mt-2 flex items-center gap-2">
                <label class="text-sm text-muted">Rating</label>
                <select v-model="reviewRating" class="input text-sm">
                  <option :value="5">5</option>
                  <option :value="4">4</option>
                  <option :value="3">3</option>
                  <option :value="2">2</option>
                  <option :value="1">1</option>
                </select>
              </div>
              <textarea v-model="reviewText" class="input mt-2" rows="3" placeholder="Share your experience" />
              <button class="btn mt-2" type="button" @click="submitReview">Submit Review</button>
            </div>

            <div v-for="r in reviews" :key="String(r.id ?? `${r.created_at}-${r.comment}`)" class="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm font-bold text-foreground">{{ initials(r) }}</div>
                <div>
                  <div class="font-semibold text-foreground">{{ r.user_name || r.user || 'Customer' }}</div>
                  <div class="flex items-center gap-2 text-xs text-muted">{{ r.created_at ?? '2 weeks ago' }}</div>
                </div>
              </div>
              <div class="mt-2 font-semibold text-foreground">{{ r.title || 'Review' }}</div>
              <div class="mt-1 text-sm text-muted">{{ r.comment || 'No comment' }}</div>
            </div>

            <button class="text-sm font-semibold text-brand hover:underline" type="button" @click="loadReviews">Refresh Reviews</button>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { fetchProductDetails, fetchProductReviews, type Product, type Review } from '../../services/storefrontApi'
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'
import { useAuthStore } from '../../stores/auth'
import { userWishlistAdd, userWishlistRemove, userSubmitReview } from '../../services/userApi'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const ui = useUiStore()
const auth = useAuthStore()

const product = ref<Product | null>(null)
const reviews = ref<Review[]>([])
const reviewText = ref('')
const reviewRating = ref(5)
const wishlisted = ref(false)
const notice = ref<string | null>(null)
const loading = ref(false)
const qty = ref(1)
const showReviewForm = ref(false)

const originalPrice = Number((product.value as any)?.original_price ?? 0)
const currentPrice = Number(product.value?.price ?? 0)
const discount = computed(() => originalPrice - currentPrice)
const base = originalPrice || currentPrice || 1
const discountPercent = computed(() => (discount.value ? `${Math.round((discount.value / base) * 100)}%` : ''))

function initials(r: Review) {
  return ((r.user_name || r.user || 'C').match(/\b([A-Za-z])/g) || []).slice(0, 2).map(x => x.toUpperCase()).join('') || 'C'
}
function ratingText(n: number) {
  return Number(n).toFixed(1)
}
function imageUrl(input?: string | null) {
  if (!input) return ''
  if (input.startsWith('http')) return input
  let path = input
  while (path.startsWith('/')) path = path.slice(1)
  return 'http://127.0.0.1:8000/' + path
}
function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

function addToCart() {
  if (!product.value) return
  if (!requireAuth()) return
  cart.upsert({ product_id: product.value.id, name: product.value.name, price: Number(product.value.price), quantity: qty.value, image: product.value.image || '' })
  ui.toast('Added to cart', 'success')
  try { void import('../../services/userApi').then(m => m.userCartAdd({ product_id: product.value.id, quantity: qty.value })) } catch {}
}
function buyNow() {
  if (!product.value) return
  if (!requireAuth()) return
  addToCart()
  router.push('/checkout')
}
async function toggleWishlist() {
  if (!product.value) return
  try {
    if (!wishlisted.value) {
      await userWishlistAdd({ product_id: product.value.id })
      wishlisted.value = true
      ui.toast('Added to wishlist', 'success')
    } else {
      await userWishlistRemove(product.value.id)
      wishlisted.value = false
      ui.toast('Removed from wishlist', 'success')
    }
  } catch (e: any) {
    ui.toast(e?.response?.data?.message ?? 'Wishlist failed', 'error')
  }
}
function openReviewForm() {
  if (!auth.token) {
    ui.toast('Please login to write a review', 'error')
    router.push('/login')
    return
  }
  showReviewForm.value = true
}
async function submitReview() {
  if (!product.value) return
  try {
    const record = await userSubmitReview(product.value.id, { rating: reviewRating.value, comment: reviewText.value || undefined })
    reviews.value.unshift({
      id: Date.now(),
      user_name: auth.user?.name || 'You',
      created_at: new Date().toLocaleString(),
      title: 'Review',
      comment: record.comment || reviewText.value,
    })
    reviewText.value = ''
    reviewRating.value = 5
    showReviewForm.value = false
    ui.toast('Review submitted', 'success')
  } catch (e: any) {
    ui.toast(e?.response?.data?.message ?? 'Review failed', 'error')
  }
}
async function loadReviews() {
  if (!product.value) return
  reviews.value = await fetchProductReviews(product.value.id)
}
async function load() {
  loading.value = true
  try {
    const id = Number(route.params.id)
    const p = await fetchProductDetails(id)
    product.value = p
    reviews.value = await fetchProductReviews(id)
  } catch (e: any) {
    notice.value = e?.response?.data?.message ?? 'Failed to load product'
  } finally {
    loading.value = false
  }
}

function requireAuth() {
  if (!auth.token) {
    ui.toast('Please create an account or login to continue', 'error')
    router.push('/register')
    return false
  }
  return true
}

onMounted(load)
</script>

