<template>
  <section class="py-8">
    <div class="mx-auto max-w-5xl px-4">
      <h1 class="text-3xl font-extrabold text-foreground">Your Orders</h1>

      <div v-if="loading" class="mt-6 space-y-4">
        <div v-for="i in 3" :key="i" class="card p-5 animate-pulse">
          <div class="h-4 w-2/3 rounded bg-white/10" />
          <div class="mt-3 h-4 w-1/3 rounded bg-white/10" />
        </div>
      </div>

      <div v-else-if="!orders.length" class="card mt-6 p-8 text-center text-muted">
        No orders yet.
        <router-link to="/shop" class="ml-2 font-semibold text-brand hover:underline">Browse products</router-link>
      </div>

      <div v-else class="mt-6 space-y-4">
        <div v-for="order in orders" :key="order.id" class="card p-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="font-extrabold text-foreground">{{ order.order_number }}</div>
              <div class="text-xs text-muted">{{ formatDate(order.created_at) }}</div>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-sm font-semibold text-foreground">Total: {{ currency(Number(order.total_amount)) }}</span>
              <span class="inline-flex items-center rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-foreground">{{ order.status }}</span>
            </div>
          </div>
          <button class="btn-secondary mt-3 text-sm px-3 py-2" @click="open === order.id ? open = -1 : open = order.id">
            {{ open === order.id ? 'Hide items' : 'View details' }}
          </button>
          <div v-if="open === order.id" class="mt-3 divide-y divide-white/10">
            <div v-for="item in (order.items ?? [])" :key="item.id" class="flex items-center justify-between py-3 text-sm">
              <span class="text-muted">Product #{{ item.product_id }} x {{ item.quantity }}</span>
              <span class="font-bold text-brand">{{ currency(Number(item.price) * item.quantity) }}</span>
            </div>
            <div class="py-3 text-sm text-muted"><strong>Address:</strong> {{ order.address }}</div>
            <div class="py-3 text-sm text-muted"><strong>Phone:</strong> {{ order.phone }}</div>
            <div class="py-3 text-sm text-muted"><strong>Payment:</strong> {{ order.payment_method }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { userOrders } from '../../services/userApi'
import { useUiStore } from '../../stores/ui'

const orders = ref<any[]>([])
const loading = ref(false)
const open = ref(-1)
const ui = useUiStore()

function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

function formatDate(value?: string) {
  if (!value) return ''
  const d = new Date(value)
  return isNaN(d.getTime()) ? value : d.toLocaleString()
}

onMounted(async () => {
  loading.value = true
  try {
    orders.value = await userOrders()
  } catch {
    ui.toast('Failed to load orders', 'error')
  } finally {
    loading.value = false
  }
})
</script>

