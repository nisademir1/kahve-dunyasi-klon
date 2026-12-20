<script setup lang="ts">
// MOLECULE: DrawerShell — yandan açılan çekmece kabuğu (mini sepet, mobil menü, mobil filtre)
withDefaults(defineProps<{ open: boolean; title: string; side?: 'left' | 'right' }>(), { side: 'right' })
const emit = defineEmits<{ close: [] }>()
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') emit('close')
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="backdrop" aria-hidden="true" @click="emit('close')" />
    </Transition>
    <Transition :name="side === 'right' ? 'slide-right' : 'slide-left'">
      <aside v-if="open" class="drawer" :class="`drawer--${side}`" role="dialog" aria-modal="true" :aria-label="title">
        <header class="drawer__head">
          <slot name="header"><h2 class="drawer__title">{{ title }}</h2></slot>
          <button type="button" class="drawer__close" aria-label="Kapat" @click="emit('close')"><BaseIcon name="close" :size="24" /></button>
        </header>
        <div class="drawer__body"><slot /></div>
        <footer v-if="$slots.footer" class="drawer__footer"><slot name="footer" /></footer>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer { position: fixed; top: 0; bottom: 0; z-index: calc(var(--z-drawer) + 1); display: flex; flex-direction: column; width: min(420px, 100vw); background: var(--white); box-shadow: var(--shadow-lg); }
.drawer--right { right: 0; }
.drawer--left { left: 0; }
.drawer__head { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 20px; border-bottom: 1px solid var(--neutral-100); }
.drawer__title { font-size: 18px; font-weight: 700; }
.drawer__close { display: inline-flex; }
.drawer__body { flex: 1; overflow-y: auto; padding: 0 20px; }
.drawer__footer { padding: 20px; border-top: 1px solid var(--neutral-100); }
</style>
