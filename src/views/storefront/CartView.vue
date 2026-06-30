<template>
  <section class="py-8">
    <div class="mx-auto max-w-7xl px-4">
      <h1 class="text-3xl font-extrabold text-foreground">Your Shopping Cart</h1>
      <p v-if="$cart.count > 0" class="mt-1 text-muted">{{ $cart.count }} items in your bag</p>


      <div v-if="loading" class="mt-8 space-y-4">
        <div v-for="i in 2" :key="i" class="rounded-2xl border border-white/10 bg-white/5 p-4 animate-pulse">

          <div class="flex items-center gap-4">
            <div class="h-20 w-20 rounded-xl bg-white/5" />
            <div class="flex-1 space-y-2"><div class="h-4 w-2/3 rounded bg-white/5" /><div class="h-4 w-1/3 rounded bg-white/5" /></div>

          </div>
        </div>
      </div>

      <div v-else-if="!items.length" class="mt-10 rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-muted">

        Your cart is empty.
        <router-link to="/shop" class="ml-2 font-semibold text-brand hover:underline">Browse products</router-link>
      </div>

      <div v-else class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div class="lg:col-span-2 space-y-4">
          <div v-for="item in items" :key="item.product_id" class="rounded-2xl border border-white/10 bg-white/5 p-4">

            <div class="flex flex-wrap items-center gap-4">
              <div class="h-24 w-24 overflow-hidden rounded-xl bg-white/5">

                <img v-if="img(item.image)" :src="img(item.image)" class="h-full w-full object-cover" />
              </div>
              <div class="flex-1">
                <div class="font-semibold text-foreground">{{ item.name }}</div>

                <div v-if="(item as any).color || (item as any).size" class="text-xs text-muted">

                  <span v-if="(item as any).color">Color: {{ (item as any).color }}</span>
                  <span v-if="(item as any).size" class="ml-2">Size: {{ (item as any).size }}</span>
                </div>

                <div class="mt-2 inline-flex items-center gap-2 rounded-lg border border-white/10 px-2 py-1">

                  <button class="px-1" @click="setQty(item.product_id, item.quantity - 1)">-</button>
                  <span class="text-sm w-6 text-center">{{ item.quantity }}</span>
                  <button class="px-1" @click="setQty(item.product_id, item.quantity + 1)">+</button>
                </div>
              </div>
              <div class="text-right">
                <div class="font-extrabold text-brand">{{ currency(Number(item.price) * item.quantity) }}</div>
                <button class="mt-2 text-sm text-red-600 font-semibold" @click="remove(item.product_id)">Remove</button>
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 class="text-lg font-bold text-foreground">Order Summary</h2>
          <div class="mt-4 space-y-2 text-sm">

            <div class="flex items-center justify-between text-muted"><span>Subtotal</span><span class="font-semibold">{{ currency($cart.subtotal) }}</span></div>

            <div class="flex items-center justify-between text-muted"><span>Shipping</span><span class="text-sm text-amber-500">Calculated at next step</span></div>

            <div class="flex items-center justify-between text-gray-600"><span>Estimated Taxes</span><span class="font-semibold">{{ currency(Number(($cart.subtotal * 0.08).toFixed(2))) }}</span></div>
            <div class="flex items-center justify-between pt-3 text-base font-extrabold">
              <span>Total</span>
              <span class="text-brand">{{ currency($cart.subtotal + Number(($cart.subtotal * 0.08).toFixed(2))) }}</span>
            </div>
            <router-link class="btn w-full mt-4 justify-center" to="/checkout">Checkout Now</router-link>
          </div>
          <div class="mt-3 flex items-center gap-2 text-xs text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="6" width="16" height="12" rx="2" /></svg>
            Secure encrypted checkout
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useCartStore } from '../../stores/cart'
import { userCart, userCartRemove, userCartSetQty } from '../../services/userApi'

const $cart = useCartStore()
const items = ref($cart.lines)
const loading = ref(false)

function img(p?: string | null) {
  if (!p) return ''
  if (p.startsWith('http')) return p
  return 'http://127.0.0.1:8000/' + (p.startsWith('/') ? p.slice(1) : p)
}
function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

async function syncFromApi() {
  const remote = await userCart()
  const token = localStorage.getItem('user_token')
  if (!token) throw new Error('Missing auth token')
  const lines = remote.map((r: any) => ({
    product_id: Number(r.product_id),
    price: Number(r.price ?? r.product?.price ?? 0),
    quantity: Number(r.quantity),
    name: String(r.name ?? r.product?.name ?? 'Product'),
    image: r.image ?? r.product?.image ?? null,
  }))
  $cart.set(token, lines as any)
  items.value = $cart.lines
}

async function setQty(id: number, qty: number) {
  const safeQty = Math.max(1, qty)
  $cart.setQty(id, safeQty)
  items.value = $cart.lines
  try {
    await userCartSetQty(id, safeQty)
  } catch {}
}

async function remove(id: number) {
  $cart.remove(id)
  items.value = $cart.lines
  try {
    await userCartRemove(id)
  } catch {}
}

onMounted(async () => {
  loading.value = true
  try {
    const token = localStorage.getItem('user_token')
    if (token) await syncFromApi()
    items.value = $cart.lines
  } finally {
    loading.value = false
  }
})
</script>
