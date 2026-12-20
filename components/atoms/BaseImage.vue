<script setup lang="ts">
// ATOM: BaseImage — tembel yüklenen görsel; yüklenemezse gri yer tutucu gösterir
const props = withDefaults(defineProps<{ src: string; alt: string; width?: number; height?: number; eager?: boolean; fit?: 'cover' | 'contain' }>(), {
  width: undefined, height: undefined, eager: false, fit: 'cover'
})
const failed = ref(false)
watch(() => props.src, () => (failed.value = false))
</script>

<template>
  <span v-if="failed" class="image image--fallback" role="img" :aria-label="alt" />
  <img
    v-else
    class="image"
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="eager ? 'eager' : 'lazy'"
    :style="{ objectFit: fit }"
    decoding="async"
    @error="failed = true"
  >
</template>

<style scoped>
.image { display: block; width: 100%; height: 100%; }
.image--fallback { background: var(--neutral-50); aspect-ratio: 1; }
</style>
