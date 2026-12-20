<script setup lang="ts">
// MOLECULE: SortDropdown — "Sırala" butonu ve yuvarlak işaretli seçenek listesi
import type { SortOption } from '~/types'
const model = defineModel<SortOption>({ default: 'recommended' })
defineProps<{ options: Array<{ value: SortOption; label: string }> }>()
const open = ref(false)
const root = ref<HTMLElement | null>(null)
function choose(v: SortOption) {
  model.value = model.value === v ? 'recommended' : v
  open.value = false
}
function onDocClick(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>

<template>
  <div ref="root" class="sort">
    <button type="button" class="sort__toggle" :aria-expanded="open" aria-haspopup="listbox" @click="open = !open">
      Sırala <BaseIcon name="sort" :size="22" />
    </button>
    <div v-if="open" class="sort__menu" role="listbox">
      <label v-for="o in options.filter((x) => x.value !== 'recommended')" :key="o.value" class="sort__option">
        <input type="checkbox" :checked="model === o.value" @change="choose(o.value)">
        <span class="sort__mark" />{{ o.label }}
      </label>
    </div>
  </div>
</template>

<style scoped>
.sort { position: relative; }
.sort__toggle { display: flex; justify-content: space-between; align-items: center; gap: 24px; min-height: 54px; padding: 10px 24px; border-radius: 10px; box-shadow: 0 0 0 1px var(--neutral-100); background: var(--white); font-size: 14px; font-weight: 500; white-space: nowrap; }
.sort__menu { position: absolute; right: 0; top: calc(100% + 20px); z-index: 20; display: flex; flex-direction: column; gap: 15px; padding: 20px 30px; border: 0.8px solid var(--neutral-100); border-radius: 10px; background: var(--white); white-space: nowrap; }
.sort__option { position: relative; display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; cursor: pointer; }
.sort__option input { position: absolute; opacity: 0; width: 0; height: 0; }
.sort__mark { position: relative; display: flex; width: 24px; height: 24px; border: 0.8px solid var(--neutral-100); border-radius: 100px; background: var(--white); }
.sort__option input:checked + .sort__mark::after { content: ''; position: absolute; inset: 5px; border-radius: 50%; background: var(--primary-700); }
.sort__option input:focus-visible + .sort__mark { outline: 2px solid var(--primary-700); }
</style>
