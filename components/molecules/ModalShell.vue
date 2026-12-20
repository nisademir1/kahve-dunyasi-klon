<script setup lang="ts">
/*
 * MOLECULE: ModalShell — tüm modal pencerelerin ortak kabuğu: karartma, başlık, kapat butonu,
 * Esc ile kapanma. İçerik slot ile verilir. Açık/kapalı durumu üst bileşen yönetir.
 */
withDefaults(defineProps<{ open: boolean; title: string; width?: string }>(), { width: '520px' })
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
      <div v-if="open" class="modal" role="dialog" aria-modal="true" :aria-label="title" @click.self="emit('close')">
        <div class="modal__panel" :style="{ maxWidth: width }">
          <header class="modal__head">
            <h2 class="modal__title">{{ title }}</h2>
            <button type="button" class="modal__close" aria-label="Kapat" @click="emit('close')"><BaseIcon name="close" :size="24" /></button>
          </header>
          <div class="modal__body"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal { position: fixed; inset: 0; z-index: var(--z-drawer); display: grid; place-items: center; padding: 16px; background: var(--color-overlay); }
.modal__panel { width: 100%; overflow-x: hidden; max-height: calc(100vh - 32px); overflow-y: auto; background: var(--white); border-radius: var(--radius-xl); }
.modal__head { position: sticky; top: 0; display: flex; justify-content: space-between; align-items: center; padding: 20px 24px; background: var(--white); border-bottom: 1px solid var(--neutral-100); z-index: 1; }
.modal__title { font-size: 18px; font-weight: 700; }
.modal__close { display: inline-flex; }
.modal__body { padding: 24px; }
</style>
