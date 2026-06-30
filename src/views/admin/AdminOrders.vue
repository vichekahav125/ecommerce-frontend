<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '../../services/api'

type Order = {
  id: number
  order_number: string
  created_at?: string
  total_amount: string
  status: string
  address?: string
  phone?: string
  payment_method?: string
  user?: { name: string; email: string } | null
  items?: Array<{ id: number; product_id: number; quantity: number; price: string }>
}

const orders = ref<Order[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

async function load() {
  loading.value = true
  error.value = null
  try {
    const res = await api.get('/admin/orders/alerts')
    orders.value = res.data.data ?? []
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Failed to load orders'
  } finally {
    loading.value = false
  }
}

function formatCurrency(value?: string | number) {
  const n = Number(value ?? 0)
  return '$' + n.toFixed(2)
}

onMounted(load)
</script>

<template>
  <div class="page">
    <div class="topbar">
      <div class="topbar-row">
        <div>
          <div class="h1">Admin Orders</div>
          <div class="sub">Recent order alerts</div>
        </div>
        <button class="btn-secondary" @click="load">Refresh</button>
      </div>
    </div>

    <div class="container">
      <div v-if="error" class="error">{{ error }}</div>

      <div v-if="loading" class="muted">Loading orders...</div>

      <div v-else-if="!orders.length" class="muted">No order alerts found.</div>

      <div v-else class="space-y-4">
        <div v-for="o in orders" :key="o.id" class="card">
          <div class="topbar" style="padding:14px 16px">
            <div>
              <div class="h1" style="font-size:16px">{{ o.order_number || 'Order #' + o.id }}</div>
              <div class="sub">{{ o.user?.name ?? '-' }} · {{ o.user?.email ?? '-' }}</div>
            </div>
            <div class="right">
              <span class="badge">{{ o.status }}</span>
              <div class="sub" style="margin-top:4px">{{ formatCurrency(o.total_amount) }}</div>
            </div>
          </div>

          <div class="content">
            <div class="muted">Address: {{ o.address ?? '-' }}</div>
            <div class="muted">Phone: {{ o.phone ?? '-' }}</div>
            <div class="muted">Payment: {{ o.payment_method ?? '-' }}</div>

            <div v-if="o.items?.length" class="table" style="margin-top:10px">
              <div class="tr th">
                <div>Product</div>
                <div>Qty</div>
                <div class="right">Price</div>
              </div>
              <div v-for="i in o.items" :key="i.id" class="tr">
                <div>Product #{{ i.product_id }}</div>
                <div>{{ i.quantity }}</div>
                <div class="right">{{ formatCurrency(i.price) }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.table { margin-top: 8px; }

.tr {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 10px;
  padding: 8px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  align-items: center;
}

.th {
  color: rgba(148, 163, 184, 1);
  font-size: 12px;
  font-weight: 800;
}

.right { text-align: right }
.space-y-4 > * + * { margin-top: 12px }
</style>
