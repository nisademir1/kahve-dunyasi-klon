<script setup lang="ts">
// MOLECULE: AddressCard — kayıtlı adres kartı; seçilebilir (ödeme) veya düzenlenebilir (hesabım)
import type { Address } from '~/types'
withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean; editable?: boolean }>(), { selectable: false, selected: false, editable: false })
const emit = defineEmits<{ select: []; edit: []; remove: [] }>()
</script>

<template>
  <article
    class="address-card"
    :class="{ 'is-selected': selected, 'is-selectable': selectable }"
    :tabindex="selectable ? 0 : undefined"
    :role="selectable ? 'radio' : undefined"
    :aria-checked="selectable ? selected : undefined"
    @click="selectable && emit('select')"
    @keydown.enter.space.prevent="selectable && emit('select')"
  >
    <header class="address-card__head">
      <BaseIcon name="map-pin" :size="20" />
      <strong>{{ address.title }}</strong>
      <BaseBadge v-if="address.isDefault" color="var(--primary-700)">Varsayılan</BaseBadge>
    </header>
    <p class="address-card__name">{{ address.fullName }} · {{ address.phone }}</p>
    <p class="address-card__line">{{ address.line }}</p>
    <p class="address-card__line">{{ address.district }} / {{ address.city }} {{ address.postalCode }}</p>
    <footer v-if="editable" class="address-card__actions">
      <button type="button" @click.stop="emit('edit')"><BaseIcon name="edit" :size="16" /> Düzenle</button>
      <button type="button" class="is-danger" @click.stop="emit('remove')"><BaseIcon name="trash" :size="16" /> Sil</button>
    </footer>
  </article>
</template>

<style scoped>
.address-card { display: flex; flex-direction: column; gap: 6px; padding: 20px; border: 1px solid var(--neutral-100); border-radius: var(--radius-lg); font-size: 14px; background: var(--white); }
.is-selectable { cursor: pointer; }
.is-selected { border-color: var(--primary-700); box-shadow: 0 0 0 1px var(--primary-700); }
.address-card__head { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.address-card__name { font-weight: 500; }
.address-card__line { color: var(--neutral-600); }
.address-card__actions { display: flex; gap: 16px; margin-top: 8px; }
.address-card__actions button { display: inline-flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 500; color: var(--primary-700); }
.address-card__actions .is-danger { color: var(--error-700); }
</style>
