<script setup lang="ts">
// MOLECULE: CategoryChips — alt kategori butonları (masaüstü) ve "Kategoriler" açılır listesi (mobil)
defineProps<{ items: Array<{ label: string; to: string; active: boolean; keepCase?: boolean }> }>()
const open = ref(false)
</script>

<template>
  <div class="chips-wrap">
    <div class="chips">
      <NuxtLink v-for="i in items" :key="i.to" :to="i.to" class="chip" :class="{ 'is-active': i.active }">{{ i.keepCase ? i.label : i.label.toLocaleUpperCase('tr-TR') }}</NuxtLink>
    </div>
    <div class="chips-mobile">
      <button type="button" class="chips-mobile__toggle" :aria-expanded="open" @click="open = !open">
        {{ items.find((i) => i.active)?.label ?? 'Kategoriler' }} <BaseIcon name="chevron-down" :size="22" />
      </button>
      <div v-if="open" class="chips-mobile__menu">
        <NuxtLink v-for="i in items" :key="i.to" :to="i.to" @click="open = false">{{ i.label }}</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chips { display: none; flex-flow: wrap; gap: 14px; padding: 2px; }
.chip { display: inline-flex; align-items: center; min-height: 54px; padding: 10px 24px; border-radius: 10px; background: var(--white); box-shadow: 0 0 0 1px var(--neutral-100); font-size: 14px; line-height: 160%; }
.chip:hover { box-shadow: 0 0 0 1px var(--primary-700); }
.chip.is-active { background: #e9fcfc; box-shadow: 0 0 0 2px var(--primary-700); color: var(--primary-700); font-weight: 700; }
.chips-mobile { position: relative; }
.chips-mobile__toggle { display: flex; align-items: center; gap: 20px; padding: 10px 20px; border-radius: 10px; box-shadow: 0 0 0 1px var(--neutral-100); background: var(--white); font-size: 14px; font-weight: 500; line-height: 22px; }
.chips-mobile__menu { position: absolute; left: 0; top: calc(100% + 20px); z-index: 20; display: flex; flex-direction: column; gap: 15px; width: 250px; padding: 20px 30px; border: 0.8px solid var(--neutral-100); border-radius: 10px; background: var(--white); font-size: 14px; font-weight: 500; }
@media (min-width: 768px) {
  .chips { display: flex; }
  .chips-mobile { display: none; }
}
</style>
