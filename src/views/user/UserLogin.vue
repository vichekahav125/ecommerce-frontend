<template>
  <section class="py-8">
    <h1 class="text-2xl font-extrabold mb-4">Login</h1>
    <form @submit.prevent="submit" class="max-w-sm space-y-4">
      <div>
        <label class="label">Email</label>
        <input v-model="email" class="input" type="email" required />
      </div>
      <div>
        <label class="label">Password</label>
        <input v-model="password" class="input" type="password" required />
      </div>
      <button class="btn-primary" type="submit" :disabled="loading">Login</button>
      <div v-if="error" class="text-red-600 text-sm">{{ error }}</div>
    </form>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { userLogin } from '../../services/userApi'
import { useUiStore } from '../../stores/ui'

const router = useRouter()
const auth = useAuthStore()
const ui = useUiStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const res = await userLogin({ email: email.value, password: password.value })
    auth.set(res.data.token, res.data.user)
    ui.toast('Welcome back', 'success')
    router.push('/profile')
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>
