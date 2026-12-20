<script setup lang="ts">
// ORGANISM: ToastStack — ekranın alt köşesindeki bildirimler (ui store'undan okunur)
const ui = useUiStore()
const icon = { success: 'check', error: 'alert', info: 'info' } as const
</script>

<template>
  <div class="toasts" aria-live="polite" aria-atomic="false">
    <TransitionGroup name="toast">
      <div v-for="t in ui.toasts" :key="t.id" class="toast" :class="`toast--${t.type}`" role="status">
        <BaseIcon :name="icon[t.type]" :size="20" />
        <span>{{ t.message }}</span>
        <button type="button" aria-label="Kapat" @click="ui.removeToast(t.id)"><BaseIcon name="close" :size="16" /></button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toasts { position: fixed; right: 20px; bottom: 20px; z-index: var(--z-toast); display: flex; flex-direction: column; gap: 10px; max-width: calc(100vw - 40px); }
.toast { display: flex; align-items: center; gap: 10px; min-width: 280px; padding: 14px 16px; border-radius: var(--radius-md); background: var(--neutral-900); color: var(--white); font-size: 14px; box-shadow: var(--shadow-md); }
.toast span { flex: 1; }
.toast button { display: inline-flex; color: inherit; }
.toast--success { background: var(--primary-700); }
.toast--error { background: var(--error-700); }
.toast-enter-active, .toast-leave-active { transition: all 0.25s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(12px); }
@media (max-width: 767px) {
  .toasts { left: 20px; right: 20px; }
  .toast { min-width: 0; }
}
</style>
