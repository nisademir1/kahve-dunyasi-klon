<script setup lang="ts">
// MOLECULE: SearchBar — arama kutusu + ikon. Yazılan metni v-model ile, Enter'ı submit olayıyla bildirir.
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ placeholder?: string; autofocus?: boolean }>(), { placeholder: 'Ürün, kategori veya marka ara', autofocus: false })
const emit = defineEmits<{ submit: [value: string]; focus: [] }>()
const input = ref<HTMLInputElement | null>(null)
defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="emit('submit', model.trim())">
    <BaseIcon name="search" :size="20" class="search-bar__icon" />
    <input
      ref="input"
      v-model="model"
      type="search"
      class="search-bar__input"
      :placeholder="placeholder"
      :autofocus="autofocus"
      aria-label="Arama"
      autocomplete="off"
      enterkeyhint="search"
      @focus="emit('focus')"
    >
    <button v-if="model" type="button" class="search-bar__clear" aria-label="Temizle" @click="model = ''">
      <BaseIcon name="close" :size="16" />
    </button>
  </form>
</template>

<style scoped>
.search-bar { position: relative; display: flex; align-items: center; width: 100%; }
.search-bar__icon { position: absolute; left: 14px; color: var(--neutral-500); }
.search-bar__input {
  width: 100%;
  height: 44px;
  padding: 0 40px 0 44px;
  border: 1px solid var(--neutral-100);
  border-radius: var(--radius-md);
  background: var(--neutral-50);
  font-size: 14px;
  outline: none;
}
.search-bar__input:focus { border-color: var(--primary-700); background: var(--white); }
.search-bar__input::-webkit-search-cancel-button { display: none; }
.search-bar__clear { position: absolute; right: 12px; display: inline-flex; color: var(--neutral-500); }
</style>
