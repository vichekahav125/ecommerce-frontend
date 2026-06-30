<template>
  <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
    <div v-for="t in $ui.toasts" :key="t.id" :class="['px-4 py-3 rounded-xl shadow-lg text-sm font-medium', t.kind === 'error' ? 'bg-red-600 text-white' : 'bg-slate-900 text-white']">
      {{ t.message }}
      <button class="ml-3 opacity-80" @click="$ui.dismiss(t.id)">×</button>
    </div>
  </div>
</template>
