<template>
  <div class="page">
    <div class="topbar">
      <div class="topbar-row">
        <div>
          <div class="h1">Customers</div>
          <div class="sub">Manage customer accounts (Admin)</div>
        </div>

        <div class="actions">
          <input v-model="q" class="input" style="width: 260px" placeholder="Search name/email" />
          <button class="btn-secondary" type="button" @click="fetchUsers">Search</button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="grid">
        <section class="card">
          <div class="card-title">List</div>

          <div v-if="loading" class="muted">Loading...</div>
          <div v-else-if="error" class="error">{{ error }}</div>
          <div v-else-if="!users.length" class="muted">No users found.</div>

          <div v-else class="table">
            <div class="tr th">
              <div>ID</div>
              <div>Name</div>
              <div>Email</div>
              <div>Status</div>
              <div class="right">Actions</div>
            </div>

            <div v-for="u in users" :key="u.id" class="tr">
              <div>{{ u.id }}</div>
              <div>{{ u.name }}</div>
              <div class="mono">{{ u.email }}</div>
              <div>
                <span :class="['badge', u.status === 'active' ? 'ok' : 'bad']">
                  {{ u.status === 'active' ? 'Active' : 'User' }}
                </span>
              </div>
              <div class="right">
                <button class="btn-link" type="button" @click="selectUser(u.id)">View</button>
              </div>
            </div>
          </div>
        </section>

        <section class="card" v-if="selectedUserId">
          <div class="card-title">User detail</div>

          <div v-if="loadingDetail" class="muted" style="margin-top: 10px">Loading...</div>
          <div v-else-if="!detail" class="muted" style="margin-top: 10px">No detail loaded.</div>
          <div v-else>
            <div class="row"><span class="k">ID</span><span class="v">{{ detail.id }}</span></div>
            <div class="row"><span class="k">Name</span><span class="v">{{ detail.name }}</span></div>
            <div class="row"><span class="k">Email</span><span class="v mono">{{ detail.email }}</span></div>

            <div v-if="detail.orders?.length" style="margin-top: 16px">
              <div class="subsection-title">Orders</div>
              <div class="detail-orders">
                <div v-for="o in detail.orders" :key="o.id" class="order-item">
                  <div class="order-number">{{ o.order_number ?? ('#' + o.id) }}</div>
                  <div class="order-meta">{{ o.status ?? '' }}</div>
                </div>
              </div>
            </div>

            <div v-else class="muted" style="margin-top: 16px">No orders.</div>
          </div>
        </section>

        <section class="card" v-else>
          <div class="card-title">Select a customer</div>
          <div class="muted" style="margin-top: 10px">Click View to see user information.</div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '../../services/api'

type UserRow = {
  id: number
  name: string
  email: string
  status?: string
}

const users = ref<UserRow[]>([])
const loading = ref(false)
const error = ref<string | null>(null)
const q = ref('')

const selectedUserId = ref<number | null>(null)
const loadingDetail = ref(false)
const detail = ref<any>(null)

async function fetchUsers() {
  loading.value = true
  error.value = null

  try {
    // Backend web UI exists; API route for admin users may not exist yet.
    // This component calls /api/admin/users which should be implemented if not present.
    // If backend returns 404, you will see the error message.
    const res = await api.get('/admin/users', { params: q.value ? { q: q.value } : undefined })
    users.value = res.data?.data ?? res.data ?? []
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Failed to load users'
    users.value = []
  } finally {
    loading.value = false
  }
}

async function selectUser(id: number) {
  selectedUserId.value = id
  loadingDetail.value = true
  detail.value = null

  try {
    const res = await api.get(`/admin/users/${id}`)
    detail.value = res.data?.data ?? res.data ?? null
  } catch (e: any) {
    detail.value = null
    // keep error silent for detail panel
  } finally {
    loadingDetail.value = false
  }
}

onMounted(fetchUsers)
</script>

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

.actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.container {
  padding: 18px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 420px;
  gap: 16px;
}

@media (max-width: 980px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

.card {
  padding: 16px;
  border-radius: 14px;
  background: rgba(16, 185, 129, .04);
  border: 1px solid rgba(16, 185, 129, .10);
  color: #e5e7eb;
}


.card-title {
  font-weight: 950;
  margin-bottom: 10px;
}

.muted {
  color: #94a3b8;
  font-size: 13px;
}

.error {
  color: #fecaca;
  font-size: 13px;
  margin-top: 10px;
}

.table {
  margin-top: 8px;
}

.tr {
  display: grid;
  grid-template-columns: 70px 1fr 1.3fr 140px 150px;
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

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

.btn-link {
  background: transparent;
  border: none;
  color: #c7d2fe;
  cursor: pointer;
  font-weight: 800;
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 10px;
  margin-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, .06);
}

.k {
  color: #94a3b8;
  font-size: 13px;
  font-weight: 900;
}

.v {
  font-size: 13px;
  font-weight: 900;
}

.subsection-title {
  font-weight: 950;
  margin-top: 8px;
}

.detail-orders {
  margin-top: 8px;
}

.order-item {
  padding: 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, .02);
  border: 1px solid rgba(255, 255, 255, .06);
  margin-top: 8px;
}

.order-number {
  font-weight: 950;
}

.order-meta {
  color: #94a3b8;
  font-size: 12px;
  margin-top: 4px;
}

.badge {
  display: inline-flex;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 900;
  border: 1px solid rgba(255, 255, 255, .10);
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

</style>

