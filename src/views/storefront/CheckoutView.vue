<template>
  <section class="py-8">
    <Breadcrumbs :items="[{ label: 'Home', to: '/', name: 'home' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]" />

    <div class="mx-auto max-w-7xl px-4">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-extrabold text-foreground">Checkout</h1>
        <span class="flex items-center gap-2 text-sm font-semibold text-muted">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="6" width="16" height="12" rx="2" /><path d="M12 12h.01" stroke-linecap="round" stroke-width="3"/></svg>
          SECURE CHECKOUT
        </span>
      </div>

      <ol class="mt-5 flex items-center justify-center gap-6 text-center text-sm text-muted">
        <li class="flex items-center gap-2">
          <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white font-bold">1</span>
          Shipping
        </li>
        <li class="h-px w-8 bg-white/15" />
        <li class="flex items-center gap-2">
          <span class="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 font-bold">2</span>
          Payment
        </li>
        <li class="h-px w-8 bg-white/15" />
        <li class="flex items-center gap-2">
          <span class="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 font-bold">3</span>
          Review
        </li>
      </ol>

      <div v-if="!$cart.lines.length" class="mt-10 rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-muted">
        Your cart is empty.
        <router-link to="/shop" class="ml-2 font-semibold text-brand hover:underline">Browse products</router-link>
      </div>

      <div v-else class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <form class="md:col-span-2 space-y-4" @submit.prevent="submit">
          <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 class="flex items-center gap-2 text-lg font-bold text-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 16V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6"/><path d="M13 16h6"/><path d="M17 12v6"/></svg>
              Shipping Information
            </h2>
            <div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label class="label">First Name</label>
                <input v-model="form.first_name" class="input" />
              </div>
              <div>
                <label class="label">Last Name</label>
                <input v-model="form.last_name" class="input" />
              </div>
              <div class="md:col-span-2">
                <label class="label">Address</label>
                <input v-model="form.address" class="input" />
              </div>
              <div>
                <label class="label">City</label>
                <input v-model="form.city" class="input" />
              </div>
              <div>
                <label class="label">State</label>
                <input v-model="form.state" class="input" />
              </div>
              <div>
                <label class="label">ZIP Code</label>
                <input v-model="form.zip" class="input" />
              </div>
              <div>
                <label class="label">Phone</label>
                <input v-model="form.phone" class="input" />
              </div>
            </div>
            <button class="btn mt-6 px-6 py-3" type="submit" :disabled="loading">{{ loading ? 'Processing...' : 'Continue to Payment' }}</button>
          </div>

          <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div class="flex items-center justify-between text-lg font-extrabold">
              <span>Total</span>
              <span class="text-brand">{{ currency($cart.subtotal) }}</span>
            </div>
          </div>
        </form>

        <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 class="text-lg font-bold text-foreground">Order Summary</h2>
          <div class="mt-4 space-y-4">
            <div v-for="item in $cart.lines" :key="item.product_id" class="flex items-center justify-between">
              <div>
                <div class="text-sm font-semibold text-foreground">{{ item.name }}</div>
                <div class="text-xs text-muted">Qty: {{ item.quantity }}</div>
              </div>
              <div class="text-sm font-bold text-brand">{{ currency(Number(item.price) * item.quantity) }}</div>
            </div>
            <div class="border-t border-white/10 pt-3 space-y-2 text-sm">
              <div class="flex items-center justify-between text-muted"><span>Subtotal</span><span class="font-semibold">{{ currency($cart.subtotal) }}</span></div>
              <div class="flex items-center justify-between text-muted"><span>Shipping</span><span class="text-sm">Calculated at next step</span></div>
              <div class="flex items-center justify-between text-muted"><span>Estimated Taxes</span><span class="font-semibold">{{ currency(tax) }}</span></div>
              <div class="flex items-center justify-between pt-2 text-base font-extrabold">
                <span>Total</span>
                <span class="text-brand">{{ currency($cart.subtotal + tax) }}</span>
              </div>
            </div>
            <div class="space-y-2">
              <div class="text-xs font-semibold text-muted">Promo Code</div>
              <div class="flex gap-2">
                <input v-model="promo" class="input flex-1" placeholder="Promo Code" />
                <button class="btn" type="button" :disabled="!promo.trim()">Apply</button>
              </div>
            </div>
          </div>
          <div class="mt-5 flex items-center gap-2 text-xs text-muted">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="6" width="16" height="12" rx="2" /></svg>
            Secure encrypted checkout
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart'
import { userCheckout } from '../../services/userApi'
import { useUiStore } from '../../stores/ui'

const router = useRouter()
const $cart = useCartStore()
const ui = useUiStore()
const promo = ref('')
const loading = ref(false)
const tax = ref(0)

function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

const form = reactive({
  customer_name: '',
  address: '',
  phone: '',
  payment_method: 'cash',
})

async function submit() {
  loading.value = true
  try {
    const order = await userCheckout({
      customer_name: form.customer_name || undefined,
      address: form.address || undefined,
      phone: form.phone || undefined,
      payment_method: form.payment_method || undefined,
    })
    ui.toast(`Order ${order.order_number ?? ''} placed`.trim(), 'success')
    $cart.clear()
    router.push('/orders')
  } catch (e: any) {
    ui.toast(e?.response?.data?.message ?? 'Checkout failed', 'error')
  } finally {
    loading.value = false
  }
}
</script>

