<script setup lang="ts">
// ORGANISM: HeroCarousel — ana sayfa üst banner'ı: 20px köşeli görsel, kenarlarda yuvarlak oklar, solda noktalar
import type { Banner } from '~/types'
const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
const go = (i: number) => {
  index.value = (i + props.banners.length) % props.banners.length
}
const start = () => {
  stop()
  timer = setInterval(() => go(index.value + 1), 5000)
}
const stop = () => clearInterval(timer)
onMounted(start)
onBeforeUnmount(stop)
const current = computed(() => props.banners[index.value])
</script>

<template>
  <section v-if="current" class="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar" @mouseenter="stop" @mouseleave="start">
    <Transition name="fade" mode="out-in">
      <NuxtLink :key="current.id" :to="current.link" class="hero__image">
        <picture>
          <source media="(max-width: 768px)" :srcset="current.mobileImage">
          <img :src="current.image" :alt="current.title" :loading="index === 0 ? 'eager' : 'lazy'">
        </picture>
        <span v-if="current.subtitle || current.buttonText" class="hero__content">
          <span class="hero__title">{{ current.title }}</span>
          <span class="hero__subtitle">{{ current.subtitle }}</span>
          <span class="hero__cta">{{ current.buttonText }}</span>
        </span>
      </NuxtLink>
    </Transition>
    <template v-if="banners.length > 1">
      <button type="button" class="hero__arrow hero__arrow--prev" aria-label="Önceki" @click="go(index - 1)"><BaseIcon name="chevron-left" :size="24" /></button>
      <button type="button" class="hero__arrow hero__arrow--next" aria-label="Sonraki" @click="go(index + 1)"><BaseIcon name="chevron-right" :size="24" /></button>
      <div class="hero__dots">
        <button v-for="(b, i) in banners" :key="b.id" type="button" :class="{ 'is-active': i === index }" :aria-label="`${i + 1}. banner`" @click="go(i)" />
      </div>
    </template>
  </section>
</template>

<style scoped>
.hero { position: relative; }
.hero__image { position: relative; display: block; aspect-ratio: 1320 / 530; border-radius: 20px; overflow: hidden; background: var(--neutral-50); }
.hero__image picture, .hero__image img { display: block; width: 100%; height: 100%; }
.hero__image img { object-fit: cover; }
.hero__content { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 16px; padding: 24px; color: var(--white); text-align: center; }
.hero__title { font-size: 40px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
.hero__subtitle { font-size: 18px; font-weight: 500; }
.hero__cta { margin-top: 12px; padding: 12px 28px; background: var(--tertiary-700); color: var(--black); font-size: 16px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; }
.hero__arrow { position: absolute; top: 45%; z-index: 2; display: flex; justify-content: center; align-items: center; width: 52px; height: 52px; border: 1px solid var(--neutral-100); border-radius: 50%; background: #fff; }
.hero__arrow--prev { left: -26px; }
.hero__arrow--next { right: -26px; }
.hero__dots { position: absolute; bottom: 6%; left: 10%; z-index: 2; display: inline-flex; align-items: center; gap: 8px; height: 20px; }
.hero__dots button { width: 8px; height: 8px; border-radius: 100%; background: var(--white); transition: width var(--transition); }
.hero__dots button.is-active { width: 32px; border-radius: 10px; background: var(--primary-700); }
@media screen and (max-width: 768px) {
  .hero__image { aspect-ratio: 335 / 398; }
  .hero__title { font-size: 24px; }
  .hero__subtitle { font-size: 14px; }
  .hero__cta { font-size: 13px; padding: 10px 20px; }
  .hero__arrow { display: none; }
}
</style>
