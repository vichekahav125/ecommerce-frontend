<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../services/api'

const router = useRouter()

const role = ref<'user' | 'admin'>('user')
const name = ref('')
const email = ref('')
const password = ref('')
const error = ref<string | null>(null)
const loading = ref(false)

async function onSubmit() {
  error.value = null
  loading.value = true
  try {
    if (role.value === 'admin') {
      const res = await api.post('/admin/register', {
        name: name.value,
        email: email.value,
        password: password.value,
      })

      localStorage.setItem('admin_token', res.data.token)
      router.push('/admin/categories')
      return
    }

    const res = await api.post('/user/register', {
      name: name.value,
      email: email.value,
      password: password.value,
    })

    localStorage.setItem('user_token', res.data.token)
    router.push('/user')
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Register failed'
  } finally {
    loading.value = false
  }
}

</script>

<template>
  <div class="min-h-[60vh] flex items-center justify-center py-10">
    <div class="w-full max-w-md card p-6 sm:p-8">
      <div>
        <div class="text-xl sm:text-2xl font-black tracking-tight">Create account</div>
        <p class="sub">Choose account type then register.</p>
      </div>

      <div class="mt-4 flex items-center gap-6">
        <label class="inline-flex items-center gap-2 text-sm font-bold">
          <input class="accent-indigo-600" type="radio" value="user" v-model="role" />
          User
        </label>
        <label class="inline-flex items-center gap-2 text-sm font-bold">
          <input class="accent-indigo-600" type="radio" value="admin" v-model="role" />
          Admin
        </label>
      </div>

      <div v-if="error" class="error-alert" role="alert">{{ error }}</div>

      <form class="mt-5" @submit.prevent="onSubmit">
        <label class="label">Name</label>
        <input class="field" v-model="name" required placeholder="Your name" />

        <label class="label">Email</label>
        <input
          class="field"
          v-model="email"
          type="email"
          required
          autocomplete="email"
          placeholder="you@example.com"
        />

        <label class="label">Password</label>
        <input
          class="field"
          v-model="password"
          type="password"
          required
          autocomplete="new-password"
          placeholder="Create a password"
        />

        <button class="btn mt-5" type="submit" :disabled="loading">
          {{ loading ? 'Creating...' : 'Register' }}
        </button>

        <div class="mt-4 text-sm muted">
          Already have an account?
          <router-link class="text-indigo-600 font-bold hover:underline" to="/user/login">
            Sign in
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

