<template>
  <section class="py-10">
    <div class="mx-auto max-w-md">
      <h1 class="text-3xl font-extrabold">Create account</h1>
      <p class="mt-1 text-slate-600">Start shopping in seconds.</p>

      <form @submit.prevent="submit" class="mt-6 space-y-4 rounded-2xl border bg-white p-6">
        <div>
          <label class="label">Name</label>
          <input v-model="name" class="input" />
        </div>
        <div>
          <label class="label">Email</label>
          <input v-model="email" class="input" type="email" />
        </div>
        <div>
          <label class="label">Password</label>
          <input v-model="password" class="input" type="password" />
        </div>
        <button class="btn-primary w-full" type="submit" :disabled="loading">Register</button>
        <div v-if="error" class="text-sm text-red-600">{{ error }}</div>
      </form>

      <p class="mt-4 text-sm text-slate-600">
        Already have an account?
        <router-link to="/login" class="text-emerald-700 font-medium">Login</router-link>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'
import { userRegister } from '../../services/userApi'
import { useUiStore } from '../../stores/ui'

const router = useRouter()
const auth = useAuthStore()
const ui = useUiStore()

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const res = await userRegister({ name: name.value, email: email.value, password: password.value })
    const token = res.data.token
    localStorage.setItem('user_token', token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    auth.set(token, res.data.user)
    ui.toast('Account created', 'success')
    router.push('/')
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Register failed'
  } finally {
    loading.value = false
  }
}
</script>
