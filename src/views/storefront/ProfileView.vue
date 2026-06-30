<template>
  <section class="py-10">
    <div class="mx-auto max-w-2xl px-4">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-extrabold text-foreground">My profile</h1>
          <p class="mt-1 text-muted">Update your details and password.</p>
        </div>
      </div>

      <div v-if="loading" class="mt-8 space-y-4">
        <div class="card p-5 animate-pulse">
          <div class="h-4 w-2/3 rounded bg-white/10" />
        </div>
      </div>

      <template v-else>
        <div v-if="success" class="mt-6 rounded-xl border border-emerald-200/30 bg-emerald-500/10 p-3 text-emerald-200">{{ success }}</div>
        <div v-if="error" class="mt-6 rounded-xl border border-red-200/30 bg-red-500/10 p-3 text-red-200">{{ error }}</div>

        <div class="mt-8 card p-6">
          <h2 class="text-lg font-bold text-foreground">Account Information</h2>
          <form class="mt-4 space-y-4" @submit.prevent="updateProfile">
            <div>
              <label class="label">Name</label>
              <input v-model="form.name" class="input" />
            </div>
            <div>
              <label class="label">Email</label>
              <input v-model="form.email" class="input" type="email" />
            </div>
            <button class="btn" type="submit" :disabled="saving">{{ saving ? 'Saving...' : 'Save changes' }}</button>
          </form>
        </div>

        <div class="mt-6 card p-6">
          <h2 class="text-lg font-bold text-foreground">Change password</h2>
          <form class="mt-4 space-y-4" @submit.prevent="changePassword">
            <div>
              <label class="label">Current password</label>
              <input v-model="current" class="input" type="password" />
            </div>
            <div>
              <label class="label">New password</label>
              <input v-model="password" class="input" type="password" />
            </div>
            <div>
              <label class="label">Confirm new password</label>
              <input v-model="confirm" class="input" type="password" />
            </div>
            <button class="btn" type="submit" :disabled="saving">{{ saving ? 'Updating...' : 'Update password' }}</button>
          </form>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { userProfile, userProfileUpdate, userChangePassword } from '../../services/userApi'
import { useAuthStore } from '../../stores/auth'
import { useUiStore } from '../../stores/ui'

const auth = useAuthStore()
const ui = useUiStore()

const form = ref({ name: '', email: '' })
const current = ref('')
const password = ref('')
const confirm = ref('')
const saving = ref(false)
const success = ref('')
const error = ref('')
const loading = ref(true)

async function loadProfile() {
  loading.value = true
  error.value = ''
  success.value = ''
  try {
    const res = await userProfile()
    form.value = { name: res.name ?? '', email: res.email ?? '' }
  } catch {
    ui.toast('Failed to load profile', 'error')
  } finally {
    loading.value = false
  }
}

async function updateProfile() {
  error.value = ''
  success.value = ''
  saving.value = true
  try {
    const res = await userProfileUpdate({ name: form.value.name, email: form.value.email })
    auth.user = { ...(auth.user ?? {}), ...res }
    ui.toast('Profile updated', 'success')
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Update failed'
  } finally {
    saving.value = false
  }
}

async function changePassword() {
  error.value = ''
  success.value = ''
  saving.value = true
  try {
    await userChangePassword({
      current_password: current.value,
      password: password.value,
      password_confirmation: confirm.value,
    })
    ui.toast('Password updated', 'success')
    current.value = ''
    password.value = ''
    confirm.value = ''
  } catch (e: any) {
    error.value = e?.response?.data?.message ?? 'Password update failed'
  } finally {
    saving.value = false
  }
}

onMounted(loadProfile)
</script>

