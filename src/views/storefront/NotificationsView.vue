<template>
  <section class="py-8">
    <Breadcrumbs :items="[{ label: 'Home', to: '/', name: 'home' }, { label: 'Notifications' }]" />
    <h1 class="text-2xl font-extrabold mb-4 text-foreground">Notifications</h1>

    <div v-if="loading" class="text-muted">Loading...</div>
    <div v-else-if="!list.length" class="rounded-2xl border border-white/10 bg-white/5 p-6 text-muted">No notifications.</div>

    <div v-else class="space-y-3">
      <div v-for="item in list" :key="item.id" class="rounded-2xl border border-white/10 bg-white/5 p-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="font-semibold text-foreground">{{ item.title }}</div>
            <div class="text-sm text-muted">{{ item.body }}</div>
          </div>
          <button v-if="item.status === 'unread'" class="btn-secondary" @click="mark(item.id)">Mark read</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { fetchNotifications, markNotificationRead, unreadNotificationCount } from '../../services/notificationsApi'
import { useUiStore } from '../../stores/ui'

const ui = useUiStore()

const list = ref<any[]>([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    list.value = await fetchNotifications()
  } catch {
    ui.toast('Failed to load notifications', 'error')
  } finally {
    loading.value = false
  }
}

async function mark(id: number) {
  try {
    await markNotificationRead(id)
    await load()
    await unreadNotificationCount().then((r) => {
      ui.unreadNotifications = (r as any)?.data?.count as number
    })
  } catch {
    ui.toast('Failed to update notification', 'error')
  }
}

onMounted(load)
</script>

