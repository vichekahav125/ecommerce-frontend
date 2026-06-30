<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '../../services/api'

type Category = {

  id: number
  name: string
  slug: string
  description?: string | null
  status?: boolean
  created_at?: string
}

type Form = {
  name: string
  slug: string
  description: string
  status: boolean
}

const categories = ref<Category[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

const form = ref<Form>({ name: '', slug: '', description: '', status: true })
const editingId = ref<number | null>(null)

function resetForm() {
  editingId.value = null
  form.value = { name: '', slug: '', description: '', status: true }
}

async function fetchCategories() {
  loading.value = true
  error.value = null
  try {
    const res = await api.get('/admin/categories')
    categories.value = res.data.data ?? []
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Failed to load categories'
  } finally {
    loading.value = false
  }
}

async function submit() {
  error.value = null
  try {
    if (editingId.value) {
      await api.put(`/admin/categories/${editingId.value}`, {
        name: form.value.name,
        slug: form.value.slug || null,
        description: form.value.description || null,
        status: form.value.status,
      })
    } else {
      await api.post('/admin/categories', {
        name: form.value.name,
        slug: form.value.slug || null,
        description: form.value.description || null,
        status: form.value.status,
      })
    }
    await fetchCategories()
    resetForm()
  } catch (e: any) {
    const status = e?.response?.status
    const data = e?.response?.data

    // show the real backend response in UI (best-effort)
    error.value =
      (status ? `HTTP ${status} - ` : '') +
      (typeof data === 'string'
        ? data
        : data?.message
          ? data.message
          : data
            ? JSON.stringify(data, null, 2)
            : e?.message
              ? e.message
              : 'Save failed')

    // also log full details for debugging
    console.error('Category submit failed:', e)
  }
}

function startEdit(c: Category) {
  editingId.value = c.id
  form.value = {
    name: c.name,
    slug: c.slug,
    description: c.description ?? '',
    status: c.status ?? true,
  }
}

async function remove(id: number) {
  error.value = null
  const ok = confirm('Delete this category?')
  if (!ok) return

  try {
    await api.delete(`/admin/categories/${id}`)
    await fetchCategories()
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Delete failed'
  }
}


onMounted(fetchCategories)
</script>

<template>
  <div class="page">
    <div class="topbar">
      <div class="topbar-row">
        <div>
          <div class="h1">Categories</div>
          <div class="sub">Manage categories (Admin)</div>
        </div>
        <button class="btn-secondary" @click="resetForm">New</button>
      </div>
    </div>

    <div class="container">
      <div class="grid">
        <section class="card">
          <div class="card-title">
            {{ editingId ? 'Edit Category' : 'Create Category' }}
          </div>

          <div class="muted" style="margin-top:-4px;margin-bottom:12px">
            Create or update categories used by the storefront.
          </div>



          <div v-if="error" class="error">{{ error }}</div>

          <div class="row">
            <label class="label">Name</label>
            <input class="input" v-model="form.name" placeholder="e.g. Electronics" />
          </div>

          <div class="row">
            <label class="label">Slug</label>
            <input class="input" v-model="form.slug" placeholder="auto if empty" />
          </div>

          <div class="row">
            <label class="label">Description</label>
            <textarea class="input" v-model="form.description" rows="3" placeholder="optional" />
          </div>

          <div class="row">
            <label class="label">Status</label>
            <select class="input" v-model="form.status">
              <option :value="true">Active</option>
              <option :value="false">Inactive</option>
            </select>
          </div>

          <button class="btn" @click="submit" :disabled="loading">

            {{ loading ? 'Loading...' : editingId ? 'Update' : 'Create' }}
          </button>
        </section>

        <section class="card">
          <div class="card-title">List</div>

          <div v-if="loading" class="muted">Loading...</div>
          <div v-else-if="!categories.length" class="muted">No categories yet.</div>

          <div v-else class="table">
            <div class="tr th">
              <div>ID</div>
              <div>Name</div>
              <div>Slug</div>
              <div>Status</div>
              <div class="right">Actions</div>
            </div>

            <div v-for="c in categories" :key="c.id" class="tr">
              <div>{{ c.id }}</div>
              <div>{{ c.name }}</div>
              <div class="mono">{{ c.slug }}</div>
              <div>
                <span :class="['badge', c.status ? 'ok' : 'bad']">
                  {{ c.status ? 'Active' : 'Inactive' }}
                </span>
              </div>
              <div class="right">
                <button class="btn-link" @click="startEdit(c)">Edit</button>
                <button class="btn-link danger" @click="remove(c.id)">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 16px;
}

@media (max-width: 980px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

.row {
  margin-bottom: 12px;
}

.table {
  margin-top: 8px;
}

.tr {
  display: grid;
  grid-template-columns: 70px 1fr 1fr 140px 170px;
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
  font-weight: 850;
}

.right {
  text-align: right;
}

/* Improve action spacing */
.btn-link {
  margin-right: 10px;
}

.btn-link:last-child {
  margin-right: 0;
}
</style>
