<script setup lang="ts">
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
</script>

<template>
  <footer class="border-t border-white/10 bg-[var(--color-background)]">

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-muted">

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="font-bold text-foreground mb-2">BrewBuddy</div>
          <p class="text-muted">Coffee & drinks delivered fresh to your door.</p>
        </div>
        <div>
          <div class="font-semibold text-foreground mb-2">Account</div>
          <ul class="space-y-1">
            <li v-if="!auth.token"><router-link class="hover:text-brand" to="/login">Login</router-link></li>
            <li v-if="!auth.token"><router-link class="hover:text-brand" to="/register">Register</router-link></li>
            <li v-if="auth.token"><router-link class="hover:text-brand" to="/orders">Orders</router-link></li>
          </ul>
        </div>
        <div>
          <div class="font-semibold text-foreground mb-2">Company</div>
          <ul class="space-y-1">
            <li><a class="hover:text-brand" href="#">Privacy Policy</a></li>
            <li><a class="hover:text-brand" href="#">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div class="mt-10 text-muted">© {{ new Date().getFullYear() }} BrewBuddy. All rights reserved.</div>
    </div>
  </footer>
</template>

