<script setup lang="ts">
import { computed } from 'vue'

const token = computed(() => {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem('admin_token')
})

function logout() {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem('admin_token')
}
</script>




<template>
  <div class="app">
    <aside class="sidebar">
      <div class="brand">
        <div class="logo" aria-hidden>
          <span class="logoMark"></span>
        </div>
        <div>
          <div class="brandName">Admin</div>
          <div class="brandSub">Dashboard</div>
        </div>
      </div>

      <nav class="nav">
        <router-link to="/admin/categories" class="link" :class="{ active: $route.path === '/admin/categories' }">
          <span class="icon">◻</span>
          Categories
        </router-link>
      </nav>

      <div class="footer">
        <div class="muted">Token: {{ token ? 'OK' : 'Missing' }}</div>
        <button class="logout" type="button" @click="logout">Logout</button>
      </div>
    </aside>

    <main class="main">
      <div class="topbar">
        <div class="title">
          <div class="h">Admin</div>
          <div class="sub">Manage your content</div>
        </div>
        <div class="actions">
          <div class="pill" :class="token ? 'ok' : 'bad'">
            {{ token ? 'Authenticated' : 'Not authenticated' }}
          </div>
        </div>
      </div>

      <div class="content">
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
  /* Match storefront style system (dark canvas) */
  background: #070a10;
  color: #e5e7eb;
}


.sidebar {
  width: 260px;
  background: #0f172a;
  border-right: 1px solid rgba(255, 255, 255, .08);
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center
}

.logo {
  width: 40px;
  height: 40px;
  border-radius: 14px;
  background: rgba(16, 185, 129, .18);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(16, 185, 129, .35)
}

.logoMark {
  width: 16px;
  height: 16px;
  border-radius: 6px;
  background: rgba(16, 185, 129, .85);
  box-shadow: 0 0 0 6px rgba(16, 185, 129, .15)
}

.brandName {
  font-weight: 950;
  letter-spacing: .2px;
  line-height: 1.1
}

.brandSub {
  margin-top: 2px;
  color: #94a3b8;
  font-size: 12px
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 10px
}

.link {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #cbd5e1;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, .10);
  padding: 11px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, .02);
  transition: all .15s ease;
}

.icon {
  opacity: .9
}

.link:hover {
  border-color: rgba(16, 185, 129, .35);
  background: rgba(16, 185, 129, .08)
}

.link.active {
  background: rgba(16, 185, 129, .18);
  border-color: rgba(16, 185, 129, .40);
  color: #d1fae5
}

.footer {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 12px
}

.muted {
  color: #94a3b8;
  font-size: 12px
}

.logout {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, .14);
  background: rgba(255, 255, 255, .03);
  color: #e5e7eb;
  border-radius: 14px;
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 800;
}

.logout:hover {
  filter: brightness(1.07)
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column
}

.topbar {
  padding: 18px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, .08);
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title .h {
  font-weight: 950
}

.sub {
  margin-top: 2px;
  color: #94a3b8;
  font-size: 12px
}

.actions {
  display: flex;
  gap: 10px;
  align-items: center
}

.pill {
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, .14);
  font-size: 12px;
  font-weight: 850;
  background: rgba(255, 255, 255, .02);
}

.pill.ok {
  border-color: rgba(34, 197, 94, .35);
  background: rgba(34, 197, 94, .12);
  color: #bbf7d0
}

.pill.bad {
  border-color: rgba(239, 68, 68, .35);
  background: rgba(239, 68, 68, .10);
  color: #fecaca
}

.content {
  padding: 18px
}
</style>
