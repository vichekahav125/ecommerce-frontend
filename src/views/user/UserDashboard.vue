<script setup lang="ts">
import { onMounted, ref } from 'vue'
import api from '../../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const me = ref<any>(null)
const loading = ref(false)
const error = ref<string | null>(null)

async function loadMe() {
  loading.value = true
  error.value = null
  try {
    const res = await api.get('/user/me')
    me.value = res.data.user
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Failed to load profile'
  } finally {
    loading.value = false
  }
}

onMounted(loadMe)

function logout() {
  localStorage.removeItem('user_token')
  router.push('/user/login')
}
</script>

<template>
  <div class="page">
    <div class="top">
      <div class="brand">Customer Dashboard</div>
      <button class="btn-secondary" @click="logout">Logout</button>
    </div>

    <div class="wrap">
      <div class="card">
        <div class="title">Profile</div>

        <div v-if="loading" class="muted">Loading...</div>
        <div v-else-if="error" class="error">{{ error }}</div>
        <div v-else-if="me">
          <div class="row"><span class="k">Name</span><span class="v">{{ me.name }}</span></div>
          <div class="row"><span class="k">Email</span><span class="v">{{ me.email }}</span></div>
        </div>
      </div>

      <div class="card small">
        <div class="title">Next steps</div>
        <div class="muted" style="line-height:1.7;margin-top:8px">
          Orders, profile update, change password, wishlist/cart/checkout, reviews are next phases.
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
}

.top {
  padding: 18px 22px;
  border-bottom: 1px solid rgba(255, 255, 255, .08);
  background: var(--bg1);
  display: flex;
  justify-content: space-between;
  align-items: center
}

.brand {
  font-weight: 950;
  letter-spacing: .2px
}

.wrap {
  padding: 22px;
  display: grid;
  grid-template-columns: 1.2fr .8fr;
  gap: 16px
}

@media (max-width: 980px) {
  .wrap {
    grid-template-columns: 1fr
  }
}

.card {
  padding: 16px;
}

.title {
  font-weight: 950
}

.row {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, .06)
}

.k {
  color: var(--muted);
  font-size: 13px;
  font-weight: 800
}

.v {
  font-size: 14px;
  font-weight: 800
}

.small {
  height: fit-content
}
</style>

