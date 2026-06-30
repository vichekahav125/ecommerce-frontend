<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import api from '../../services/api'
import { useUiStore } from '../../stores/ui'
const ui = useUiStore()

type Product = {
  id: number
  name: string
  price: number
  stock?: number
  status: boolean
  description?: string | null
  image?: string | null
  category?: { id: number; name: string } | null
}

const items = ref<Product[]>([] as any)
const loading = ref(true)
const error = ref<string | null>(null)
const q = ref('')
const show = ref(false)
const mode = ref<'create' | 'edit'>('create')
const categories = ref<any[]>([])
const loadingCategories = ref(false)

const selected = ref<{
  id: number | null
  name: string
  category_id: string | number
  description: string
  price: string
  stock: string
  status: boolean
  image: File | null
}>({
  id: null,
  name: '',
  category_id: '',
  description: '',
  price: '',
  stock: '0',
  status: true,
  image: null,
})

const submitLabel = computed(() => (mode.value === 'create' ? 'Create Product' : 'Save Changes'))

async function load() {
  loading.value = true
  error.value = null
  try {
    const res = await api.get('/admin/products', { params: { q: q.value || undefined } })
    items.value = (res.data.data ?? res.data) as Product[]
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Failed to load products'
  } finally {
    loading.value = false
  }
}

async function loadCategories() {
  loadingCategories.value = true
  try {
    const res = await api.get('/admin/categories')
    categories.value = (res.data.data ?? res.data) as any[]
  } catch {
    categories.value = []
  } finally {
    loadingCategories.value = false
  }
}

function openCreate() {
  selected.value = {
    id: null,
    name: '',
    category_id: '',
    description: '',
    price: '',
    stock: '0',
    status: true,
    image: null,
  }
  mode.value = 'create'
  show.value = true
  if (!categories.value.length) loadCategories()
}

function openEdit(p: Product) {
  selected.value = {
    id: p.id,
    name: p.name,
    category_id: p.category?.id ?? '',
    description: p.description ?? '',
    price: String(Number(p.price).toFixed(2)),
    stock: String(typeof p.stock === 'number' ? p.stock : 0),
    status: p.status ?? true,
    image: null,
  }
  mode.value = 'edit'
  show.value = true
  if (!categories.value.length) loadCategories()
}

function close() {
  show.value = false
}

async function remove(id: number) {
  if (!confirm('Delete this product?')) return
  loading.value = true
  try {
    await api.delete(`/admin/products/${id}`)
    ui.toast('Deleted', 'success')
    await load()
  } catch (e: any) {
    ui.toast(e?.response?.data?.message ?? 'Delete failed', 'error')
  } finally {
    loading.value = false
  }
}

async function submit(e: Event) {
  e.preventDefault()
  if (!selected.value) return

  const payload = new FormData()
  payload.append('name', selected.value.name)
  payload.append('category_id', String(selected.value.category_id ?? ''))
  if (selected.value.description) payload.append('description', selected.value.description)
  payload.append('price', String(Number(selected.value.price).toFixed(2)))
  payload.append('stock', String(Number(selected.value.stock).toFixed(0)))
  payload.append('status', selected.value.status ? '1' : '0')
  if (selected.value.image instanceof File) payload.append('image', selected.value.image)

  loading.value = true
  try {
    if (mode.value === 'create') {
      await api.post('/admin/products', payload)
      ui.toast('Product created', 'success')
    } else if (selected.value.id) {
      await api.put(`/admin/products/${selected.value.id}`, payload)
      ui.toast('Product updated', 'success')
    }
    show.value = false
    await load()
  } catch (err: any) {
    ui.toast(err?.response?.data?.message ?? 'Save failed', 'error')
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="page">
    <div class="topbar">
      <div class="topbar-row">
        <div>
          <div class="h1">Fresh Vegetable Shop</div>
          <div class="sub">Admin Products</div>
        </div>
        <button class="btn" type="button" @click="openCreate">Add Product</button>
      </div>
    </div>

    <div class="container">
      <div v-if="error" class="error">{{ error }}</div>

      <div class="filters">
        <input class="input" v-model="q" placeholder="Search name..." @input="load" />
        <button class="btn-secondary" type="button" @click="load">Search</button>
      </div>

      <div v-if="loading" class="muted">Loading products...</div>
      <div v-else class="table">
        <div class="tr th">
          <div>ID</div>
          <div>Name</div>
          <div>Category</div>
          <div class="right">Price</div>
          <div class="right">Stock</div>
          <div class="right">Status</div>
          <div class="right">Actions</div>
        </div>
        <div v-for="p in items" :key="p.id" class="tr">
          <div>{{ p.id }}</div>
          <div class="name">{{ p.name }}</div>
          <div>{{ p.category?.name ?? '-' }}</div>
          <div class="right">{{ Number(p.price).toFixed(2) }}</div>
          <div class="right">{{ typeof p.stock === 'number' ? p.stock : '-' }}</div>
          <div class="right">
            <span :class="p.status ? 'badge ok' : 'badge bad'">{{ p.status ? 'Active' : 'Inactive' }}</span>
          </div>
          <div class="right">
            <button class="btn-link" type="button" @click="openEdit(p)">Edit</button>
            <button class="btn-link danger" type="button" @click="remove(p.id)">Delete</button>
          </div>
        </div>
        <div v-if="!items.length" class="muted">No products found.</div>
      </div>
    </div>

    <div v-if="show" class="modal" @click.self="close">
      <form class="panel" @submit.prevent="submit">
        <div class="panel-header">
          <h2>{{ mode === 'create' ? 'New Product' : 'Edit Product' }}</h2>
          <button type="button" class="close" @click="close">Close</button>
        </div>

        <div class="grid">
          <label>
            <span>Name</span>
            <input class="input" v-model="selected.name" placeholder="Product name" />
          </label>

          <label>
            <span>Category</span>
            <select class="input" v-model="selected.category_id">
              <option :value="''" disabled>Select category</option>
              <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
            <button type="button" class="link" @click="loadCategories">Refresh</button>
          </label>

          <label class="full">
            <span>Description</span>
            <textarea class="input" v-model="selected.description" rows="3" />
          </label>

          <label>
            <span>Price</span>
            <input class="input" v-model="selected.price" type="number" min="0" step="0.01" />
          </label>

          <label>
            <span>Stock</span>
            <input class="input" v-model="selected.stock" type="number" min="0" step="1" />
          </label>

          <label class="full">
            <span>Image</span>
            <input class="input" type="file" accept="image/*" @change="e => { const f = (e.target as HTMLInputElement).files?.[0] || null; selected.image = f }" />
            <span class="hint">Recommended: square image under 2 MB.</span>
          </label>

          <label class="inline">
            <span>Active</span>
            <input type="checkbox" v-model="selected.status" />
          </label>
        </div>

        <div class="actions">
          <button class="btn" type="submit" :disabled="loading">{{ loading ? 'Saving...' : submitLabel }}</button>
          <button class="btn-secondary" type="button" @click="close">Cancel</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
}

.topbar {
  padding: 18px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, .08);
}

.topbar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.container {
  padding: 18px;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
  align-items: center;
}

.table {
  margin-top: 8px;
}

.tr {
  display: grid;
  grid-template-columns: 70px 1.2fr 1fr 110px 110px 110px 170px;
  gap: 10px;
  padding: 12px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  align-items: center;
}

.tr:first-child {
  border-top: none;
}

.th {
  color: rgba(148, 163, 184, 1);
  font-size: 12px;
  font-weight: 700;
}

.right {
  text-align: right;
}

.name {
  font-weight: 700;
}

.badge {
  display: inline-flex;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  border: 1px solid rgba(255, 255, 255, .12);
}

.badge.ok {
  border-color: rgba(34, 197, 94, .35);
  background: rgba(34, 197, 94, .12);
  color: #bbf7d0;
}

.badge.bad {
  border-color: rgba(239, 68, 68, .35);
  background: rgba(239, 68, 68, .10);
  color: #fecaca;
}

.btn-link {
  background: transparent;
  border: none;
  color: #e5e7eb;
  cursor: pointer;
  font-weight: 700;
  margin-right: 10px;
}

.btn-link.danger {
  color: #fecaca;
}

.modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, .5);
  padding: 20px;
}

.panel {
  width: 100%;
  max-width: 760px;
  max-height: 90vh;
  overflow: auto;
  border-radius: 16px;
  background: #ffffff;
  color: #0f172a;
  border: 1px solid #e5e7eb;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.close {
  border: none;
  background: transparent;
  color: #64748b;
  cursor: pointer;
  font-weight: 700;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 16px;
}

.full {
  grid-column: 1 / -1;
}

.inline {
  display: flex;
  align-items: center;
  gap: 10px;
}

.actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  padding: 14px;
  border-top: 1px solid #e5e7eb;
}

.input {
  margin-top: 6px;
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 10px;
  color: #0f172a;
  background: #ffffff;
}

.hint {
  display: block;
  font-size: 12px;
  color: #64748b;
  margin-top: 6px;
}

.actions {
  display: flex;
  gap: 10px;
}

.error {
  color: #b91c1c;
  background: #fdf2f2;
  border: 1px solid #fca5a5;
  padding: 10px 12px;
  border-radius: 12px;
  margin-bottom: 12px;
}

.link {
  display: inline-block;
  margin-top: 10px;
  color: #16a34a;
  font-weight: 700;
  background: transparent;
  border: none;
  cursor: pointer;
}
</style>
