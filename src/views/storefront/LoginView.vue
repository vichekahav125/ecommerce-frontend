<template>
  <section class="py-10 min-h-screen bg-gray-50">
    <div class="mx-auto max-w-md px-4">
      <div class="text-center mb-8">
        <router-link to="/" class="text-3xl font-extrabold" style="color: #2563EB;">ShopHub</router-link>
      </div>

      <div class="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 class="text-2xl font-extrabold text-gray-900">Welcome back</h1>
        <p class="mt-1 text-sm text-gray-600">Please enter your details to sign in.</p>

        <div class="mt-5 grid grid-cols-2 gap-3">
          <button class="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50">
            <svg viewBox="0 0 24 24" class="h-4 w-4" aria-hidden="true"><path fill="#EA4335" d="M12 11v2h4.3a4.6 4.6 0 0 1-.4 2.1 5.5 5.5 0 0 1-3.1 2.4A7 7 0 0 1 6 13 5 5 0 0 1 5.8 6.6 6 6 0 0 1 11.5 4V1h2.5l.3 2.1A7.2 7.2 0 0 1 20 7.2a7 7 0 0 1-2.7 5.5A7 7 0 0 1 12 11Z"/></svg>
            Google
          </button>
          <button class="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50">
            <svg viewBox="0 0 24 24" class="h-4 w-4" aria-hidden="true"><path fill="#000" d="M17.5 12.5a5 5 0 1 1-5-5 5 5 0 0 1 5 5Zm-5 5a5 5 0 0 1-2.1-9.6l1.6-1.3L12 3h5l2 5.7 1.6 1.3a5 5 0 0 1-3 9.5Z"/></svg>
            Apple
          </button>
        </div>

        <div class="my-5 flex items-center gap-3">
          <div class="h-px flex-1 bg-gray-200" />
          <span class="text-xs font-semibold text-gray-500">OR EMAIL</span>
          <div class="h-px flex-1 bg-gray-200" />
        </div>

        <form @submit.prevent="submit" class="space-y-4">
          <div>
            <label class="label">Email Address</label>
            <div class="relative">
              <input v-model="email" class="input w-full pl-3 pr-10" type="email" placeholder="name@example.com" />
              <span class="absolute right-3 top-2.5 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </div>
          </div>
          <div>
            <div class="flex items-center justify-between">
              <label class="label">Password</label>
              <router-link to="#" class="text-xs font-semibold" style="color: #2563EB;">Forgot Password?</router-link>
            </div>
            <div class="relative">
              <input v-model="password" class="input w-full pr-10" type="password" placeholder="••••••••" />
              <span class="absolute right-3 top-2.5 text-gray-400 cursor-pointer">👁️</span>
            </div>
          </div>
          <button class="btn w-full" type="submit" :disabled="loading">Sign In</button>
          <div v-if="error" class="text-sm text-red-600">{{ error }}</div>
        </form>
      </div>

      <p class="mt-4 text-center text-sm text-gray-600">
        Don't have an account? <router-link to="/register" class="font-semibold" style="color: #2563EB;">Create Account</router-link>
      </p>

      <div class="mt-6 flex items-center justify-center gap-5 text-xs text-gray-500">
        <router-link to="#">Privacy Policy</router-link>
        <router-link to="#">Terms of Service</router-link>
        <router-link to="#">Contact Support</router-link>
      </div>

      <div class="fixed bottom-6 right-6 hidden md:block">
        <img src="https://placehold.co/260x180/f3f4f6/9ca3af?text=+" alt="" class="rounded-2xl shadow-xl" />
      </div>
    </div>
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
const remember = ref(false)
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const res = await userLogin({ email: email.value, password: password.value })
    const token = res.data.token
    localStorage.setItem('user_token', token)
    localStorage.setItem('user', JSON.stringify(res.data.user))
    auth.set(token, res.data.user)
    ui.toast('Welcome back', 'success')
    router.push('/')
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Login failed'
  } finally {
    loading.value = false
  }
}
</script>
