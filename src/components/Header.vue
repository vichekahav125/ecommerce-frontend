<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useUiStore } from '../stores/ui'
import { useCartStore } from '../stores/cart'
import { unreadNotificationCount } from '../services/notificationsApi'

const $auth = useAuthStore()
const $ui = useUiStore()
const $cart = useCartStore()

const unread = ref(0)
const mobileOpen = ref(false)
let timer: number | undefined

async function loadUnread() {
  if (!$auth.user) return
  try {
    const res = await unreadNotificationCount()
    unread.value = Number(((res as any)?.data?.data?.count ?? (res as any)?.data?.count ?? 0))
  } catch {}
}

onMounted(() => {
  loadUnread()
  timer = window.setInterval(loadUnread, 30000)
})
onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})
</script>

<template>
  <header class="sticky top-0 z-40 bg-[var(--color-background)] border-b border-white/10">

    <div class="mx-auto max-w-7xl px-4 sm:px-6">
      <div class="flex items-center justify-between h-16">
        <!-- Brand -->
        <router-link to="/" class="text-2xl font-extrabold tracking-tight text-brand">BrewBuddy</router-link>

        <!-- Nav -->
        <nav class="hidden md:flex items-center gap-8 text-sm font-semibold text-muted">
          <router-link to="/shop" class="pb-1 border-b-2 border-brand text-brand">Shop</router-link>
          <router-link to="/wishlist" class="pb-1 text-muted hover:text-brand">Wishlist</router-link>
          <router-link to="/orders" class="pb-1 text-muted hover:text-brand">Orders</router-link>
          <router-link to="/profile" class="pb-1 text-muted hover:text-brand">Profile</router-link>
        </nav>


        <!-- Icons -->
        <div class="flex items-center gap-3">
          <button class="p-2 rounded-full hover:bg-white/5 text-foreground/90" @click="$ui.searchOpen = true">

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button class="p-2 rounded-full hover:bg-white/5 text-foreground/90 relative" @click="$ui.cartOpen = true">

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="9" cy="21" r="1.2" fill="currentColor" stroke="none" />
              <circle cx="20" cy="21" r="1.2" fill="currentColor" stroke="none" />
            </svg>
            <span v-if="$cart.count > 0" class="badge absolute -top-1 -right-1">{{ $cart.count }}</span>
          </button>

          <button class="md:hidden p-2 rounded-full hover:bg-white/5 text-foreground/90" @click="mobileOpen = !mobileOpen">

            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile -->
      <div v-if="mobileOpen" class="md:hidden border-t border-white/10 py-3 space-y-2">
        <router-link to="/shop" class="block px-2 py-2 rounded-lg hover:bg-white/5 text-foreground" @click="mobileOpen = false">Shop</router-link>
        <router-link to="/wishlist" class="block px-2 py-2 rounded-lg hover:bg-white/5 text-foreground" @click="mobileOpen = false">Wishlist</router-link>
        <router-link to="/orders" class="block px-2 py-2 rounded-lg hover:bg-white/5 text-foreground" @click="mobileOpen = false">Orders</router-link>
        <router-link to="/profile" class="block px-2 py-2 rounded-lg hover:bg-white/5 text-foreground" @click="mobileOpen = false">Profile</router-link>
      </div>
    </div>
  </header>
</template>
