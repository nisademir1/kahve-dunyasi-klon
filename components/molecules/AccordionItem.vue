<script setup lang="ts">
// MOLECULE: AccordionItem — başlığa tıklanınca açılan/kapanan içerik (SSS, ürün sekmeleri, mobil footer)
const props = withDefaults(defineProps<{ title: string; open?: boolean }>(), { open: undefined })
const emit = defineEmits<{ toggle: [] }>()
const local = ref(false)
const isOpen = computed(() => props.open ?? local.value)
const id = useId()
function toggle() {
  if (props.open === undefined) local.value = !local.value
  emit('toggle')
}
</script>

<template>
  <div class="accordion" :class="{ 'is-open': isOpen }">
    <button type="button" class="accordion__head" :aria-expanded="isOpen" :aria-controls="id" @click="toggle">
      <span>{{ title }}</span>
      <BaseIcon :name="isOpen ? 'minus' : 'plus'" :size="22" />
    </button>
    <div v-show="isOpen" :id="id" class="accordion__body"><slot /></div>
  </div>
</template>

<style scoped>
.accordion { border-bottom: 1px solid var(--neutral-100); }
.accordion__head { display: flex; justify-content: space-between; align-items: center; gap: 16px; width: 100%; padding: 20px 0; font-size: 16px; font-weight: 500; text-align: left; }
.accordion__body { padding: 0 0 20px; font-size: 14px; line-height: 22px; color: var(--neutral-700); }
</style>
