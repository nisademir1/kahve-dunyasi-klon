<script setup lang="ts">
/*
 * ORGANISM: SliderSection — başlık + "Tümünü Gör" + ok butonlarıyla yatay kaydırılan bölüm (hedef sitedeki kaydırıcılar).
 * İçerik slot ile verilir; kart genişlikleri prop ile ayarlanır.
 */
withDefaults(defineProps<{ title: string; link?: string; linkText?: string; itemWidth?: number; mobileWidth?: number; gap?: number; fill?: boolean }>(), {
  link: undefined, linkText: 'Tümünü Gör', itemWidth: 307.5, mobileWidth: 252, gap: 30, fill: false
})
const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)
function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft <= 2
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
}
function scroll(dir: 1 | -1) {
  const el = track.value
  if (!el) return
  const first = el.firstElementChild as HTMLElement | null
  el.scrollBy({ left: dir * ((first?.offsetWidth ?? 300) + 30), behavior: 'smooth' })
}
onMounted(update)
</script>

<template>
  <section class="cwh">
    <header class="cwh__header">
      <h2 class="cwh__title">{{ title }}</h2>
      <div class="cwh__utility">
        <NuxtLink v-if="link" :to="link" class="cwh__see-all">{{ linkText }}</NuxtLink>
        <div class="cwh__arrows">
          <button type="button" :class="{ 'is-disabled': atStart }" aria-label="Önceki" @click="scroll(-1)"><BaseIcon name="arrow-left" :size="24" /></button>
          <button type="button" :class="{ 'is-disabled': atEnd }" aria-label="Sonraki" @click="scroll(1)"><BaseIcon name="arrow-right" :size="24" /></button>
        </div>
      </div>
    </header>
    <div ref="track" class="cwh__track" :class="{ 'cwh__track--fill': fill }" :style="{ '--w': `${itemWidth}px`, '--mw': `${mobileWidth}px`, '--gap': `${gap}px` }" @scroll.passive="update">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.cwh__header { display: flex; justify-content: space-between; align-items: center; }
.cwh__title { line-height: 1.2; font-size: 20px; font-weight: 700; }
.cwh__utility { display: flex; gap: 24px; }
.cwh__see-all { padding: 10px 16px; border: 1px solid var(--neutral-100); border-radius: 100px; background: var(--white); color: var(--black); font-size: 12px; font-weight: 500; white-space: nowrap; }
.cwh__arrows { display: none; align-items: center; gap: 15px; }
.cwh__arrows button { display: flex; padding: 10px; border-radius: 100px; background: var(--neutral-100); color: var(--black); }
.cwh__arrows button.is-disabled { cursor: default; color: var(--neutral-400); }
.cwh__track { display: grid; grid-auto-flow: column; grid-auto-columns: var(--mw); gap: 16px; margin-top: 20px; padding: 1px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.cwh__track::-webkit-scrollbar { display: none; }
.cwh__track > :deep(*) { scroll-snap-align: start; }
.cwh__track--fill { grid-auto-columns: 90.5%; }
@media screen and (min-width: 768px) {
  .cwh__title { font-size: 24px; }
  .cwh__see-all { display: flex; align-items: center; height: 48px; padding: 12px 20px; font-size: 16px; }
  .cwh__arrows { display: flex; }
  .cwh__arrows button { height: 48px; align-items: center; }
  .cwh__track { grid-auto-columns: var(--w); gap: var(--gap); margin-top: 30px; }
  .cwh__track--fill { grid-auto-columns: calc((100% - var(--gap)) / 2); }
}
</style>
