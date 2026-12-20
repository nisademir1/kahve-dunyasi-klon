<script setup lang="ts">
// ATOM: BaseTag — seçilebilir hap (chip) görünümlü etiket; aktif filtreler ve alt kategoriler için
withDefaults(defineProps<{ active?: boolean; removable?: boolean }>(), { active: false, removable: false })
defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="tag" :class="{ 'is-active': active }">
    <slot />
    <button v-if="removable" type="button" class="tag__remove" aria-label="Kaldır" @click.stop="$emit('remove')">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
    </button>
  </span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 16px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-pill);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  background: var(--white);
}
.tag.is-active { background: var(--primary-700); border-color: var(--primary-700); color: var(--white); }
.tag__remove { display: inline-flex; }
</style>
