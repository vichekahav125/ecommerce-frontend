<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../services/api'

const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref<string | null>(null)
const loading = ref(false)

async function onSubmit() {
  error.value = null
  loading.value = true
  try {
    const res = await api.post('/admin/login', { email: email.value, password: password.value })
    localStorage.setItem('admin_token', res.data.token)
    router.push('/admin/categories')
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="wrap">
    <div class="card">
      <div class="brandRow">
        <div class="logo" aria-hidden />
        <div>
          <div class="h">Admin Login</div>
          <div class="p">Sign in to manage the system.</div>
        </div>
      </div>

      <div v-if="error" class="error">{{ error }}</div>

      <form @submit.prevent="onSubmit">
        <label class="label">Email</label>
        <input class="input" type="email" v-model="email" required autocomplete="email" />

        <label class="label">Password</label>
        <input class="input" type="password" v-model="password" required autocomplete="current-password" />

        <button class="btn" type="submit" :disabled="loading">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.wrap {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.card {
  width: 100%;
  max-width: 460px;
  padding: 26px;
}

.brandRow {
  display: flex;
  gap: 14px;
  align-items: center;
  margin-bottom: 16px;
}

.logo {
  width: 44px;
  height: 44px;
  border-radius: 16px;
  background: rgba(99, 102, 241, 0.2);
  border: 1px solid rgba(99, 102, 241, 0.45);
  box-shadow: inset 0 0 0 6px rgba(99, 102, 241, 0.1);
}

.h {
  font-size: 22px;
  font-weight: 950;
  margin-bottom: 0;
}

.p {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.5;
}

/* Keep only layout tweaks; visuals for label/input/btn/error come from main.css */
.error {
  margin-top: 12px;
}

.btn {
  margin-top: 16px;
}
</style>

