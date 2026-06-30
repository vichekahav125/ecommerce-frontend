<template>
  <section class="py-8">
    <Breadcrumbs
      :items="[
        { label: 'Home', to: '/', name: 'home' },
        { label: 'Orders', to: '/orders', name: 'orders' },
        { label: 'Order #' + order?.order_number },
      ]"
    />

    <div v-if="loading" class="text-muted">Loading order...</div>
    <div v-else-if="!order" class="rounded-2xl border border-white/10 bg-white/5 p-6 text-muted">Order not found.</div>

    <div v-else>
      <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-xl font-extrabold text-foreground">#{{ order.order_number }}</div>
            <div class="text-xs text-muted">{{ formatDate(order.created_at) }}</div>
          </div>
          <span :class="['badge', badgeClass(order.status)]">{{ order.status }}</span>
        </div>

        <div class="mt-3 text-sm font-bold text-foreground">Total: {{ currency(Number(order.total_amount)) }}</div>

        <div class="mt-4 divide-y divide-white/10 rounded-xl">
          <div v-for="item in order.items" :key="item.id" class="flex items-center justify-between py-3 text-sm">
            <span class="text-muted">Product #{{ item.product_id }} × {{ item.quantity }}</span>
            <span class="font-bold text-foreground">{{ currency(Number(item.price) * item.quantity) }}</span>
          </div>
        </div>

        <div class="mt-4 grid grid-cols-1 gap-2 md:grid-cols-3 text-sm">
          <div class="text-muted"><strong>Address:</strong> {{ order.address }}</div>
          <div class="text-muted"><strong>Phone:</strong> {{ order.phone }}</div>
          <div class="text-muted"><strong>Payment:</strong> {{ order.payment_method }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { userOrderDetail } from '../../services/userApi'
import { useUiStore } from '../../stores/ui'

const route = useRoute()
const ui = useUiStore()
const order = ref<any>(null)
const loading = ref(false)

function currency(n: number) {
  return '$' + Number(n).toFixed(2)
}

function badgeClass(status: string) {
  const map: Record<string, string> = {
    Pending: 'bg-white/10 text-foreground',
    Processing: 'bg-brand/20 text-brand',
    Shipping: 'bg-brand/20 text-brand',
    Completed: 'bg-emerald-500/15 text-emerald-300',
    Cancelled: 'bg-red-500/15 text-red-300',
  }
  return map[status] ?? 'bg-white/10 text-foreground'
}

function formatDate(value?: string) {
  if (!value) return ''
  const d = new Date(value)
  return isNaN(d.getTime()) ? value : d.toLocaleString()
}

onMounted(async () => {
  loading.value = true
  try {
    const id = Number(route.params.id)
    order.value = await userOrderDetail(id)
  } catch {
    ui.toast('Failed to load order', 'error')
  } finally {
    loading.value = false
  }
})
</script>

