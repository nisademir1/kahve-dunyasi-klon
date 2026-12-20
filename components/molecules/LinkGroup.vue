<script setup lang="ts">
// MOLECULE: LinkGroup — başlık + bağlantı listesi (footer sütunları). Mobilde açılır/kapanır.
defineProps<{ title: string; links: Array<{ label: string; to: string }> }>()
const open = ref(false)
</script>

<template>
  <div class="link-group" :class="{ 'is-open': open }">
    <button type="button" class="link-group__title" :aria-expanded="open" @click="open = !open">
      {{ title }}
      <BaseIcon :name="open ? 'minus' : 'plus'" :size="20" class="link-group__toggle" />
    </button>
    <ul class="link-group__list">
      <li v-for="l in links" :key="l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
    </ul>
  </div>
</template>

<style scoped>
.link-group__title { display: flex; justify-content: space-between; width: 100%; font-size: 16px; font-weight: 700; margin-bottom: 16px; cursor: default; }
.link-group__toggle { display: none; }
.link-group__list { display: flex; flex-direction: column; gap: 12px; font-size: 14px; color: var(--neutral-700); }
.link-group__list a:hover { color: var(--primary-700); }
@media (max-width: 767px) {
  .link-group { border-bottom: 1px solid var(--neutral-100); }
  .link-group__title { margin: 0; padding: 16px 0; cursor: pointer; }
  .link-group__toggle { display: block; }
  .link-group__list { display: none; padding-bottom: 16px; }
  .is-open .link-group__list { display: flex; }
}
</style>
