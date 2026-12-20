<script setup lang="ts">
/*
 * ORGANISM: ContentSections — kurumsal bilgi sayfalarının bölümleri: görsel + metin (sağlı/sollu),
 * ikonlu kart ızgarası ve koyu zeminli çağrı (CTA) alanı. Hikayemiz sayfasının görsel diliyle uyumludur.
 */
import type { InfoSection } from '~/content/info-pages'
defineProps<{ sections: InfoSection[] }>()
</script>

<template>
  <div class="sections">
    <template v-for="s in sections" :key="s.title">
      <section v-if="s.type === 'split'" class="split" :class="{ 'split--reverse': s.reverse }">
        <div class="container split__inner">
          <div class="split__text">
            <p v-if="s.label" class="sections__label">{{ s.label }}</p>
            <h2 class="sections__title">{{ s.title }}</h2>
            <p v-for="p in s.paras" :key="p">{{ p }}</p>
          </div>
          <img v-if="s.image" :src="s.image" alt="" class="split__image" loading="lazy">
        </div>
      </section>
      <section v-else-if="s.type === 'cards'" class="container cards">
        <p v-if="s.label" class="sections__label">{{ s.label }}</p>
        <h2 class="sections__title">{{ s.title }}</h2>
        <div class="cards__grid">
          <div v-for="c in s.cards" :key="c.title" class="cards__item">
            <span class="cards__icon"><BaseIcon :name="c.icon" :size="28" /></span>
            <h3>{{ c.title }}</h3>
            <p>{{ c.text }}</p>
          </div>
        </div>
      </section>
      <section v-else class="cta">
        <div class="container cta__inner">
          <div>
            <h2 class="cta__title">{{ s.title }}</h2>
            <p v-for="p in s.paras" :key="p">{{ p }}</p>
          </div>
          <NuxtLink v-if="s.button" :to="s.button.to" class="cta__button">{{ s.button.text }} <BaseIcon name="arrow-right" :size="20" /></NuxtLink>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.sections { display: flex; flex-direction: column; gap: 60px; padding: 40px 0 0; }
.sections__label { color: var(--secondary-700); font-size: 14px; font-weight: 700; letter-spacing: 1px; }
.sections__title { margin: 10px 0 20px; font-size: 24px; font-weight: 700; line-height: 1.3; }
.split__inner { display: flex; flex-direction: column; gap: 30px; }
.split__text { display: flex; flex-direction: column; gap: 12px; font-size: 16px; line-height: 160%; color: var(--neutral-800); }
.split__image { width: 100%; border-radius: 20px; object-fit: cover; aspect-ratio: 4 / 3; }
.cards__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.cards__item { display: flex; flex-direction: column; gap: 10px; padding: 24px; border: 1px solid var(--neutral-100); border-radius: 15px; }
.cards__icon { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: var(--primary-100); color: var(--primary-700); }
.cards__item h3 { font-size: 16px; font-weight: 700; }
.cards__item p { font-size: 14px; line-height: 150%; color: var(--neutral-800); }
.cta { background: var(--primary-700); color: var(--white); }
.cta__inner { display: flex; flex-direction: column; gap: 24px; padding: 48px 0; }
.cta__title { margin-bottom: 8px; font-size: 24px; font-weight: 700; }
.cta__button { display: inline-flex; align-items: center; gap: 10px; width: fit-content; padding: 14px 28px; border-radius: 12px; background: var(--tertiary-700); color: var(--black); font-weight: 700; }
@media screen and (max-width: 600px) {
  .cards__grid { grid-template-columns: 1fr; }
}
@media screen and (min-width: 1024px) {
  .sections { gap: 100px; }
  .sections__title { font-size: 36px; }
  .split__inner { flex-direction: row; align-items: center; gap: 80px; }
  .split--reverse .split__inner { flex-direction: row-reverse; }
  .split__text, .split__image { flex: 1; min-width: 0; }
  .cards__grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 30px; }
  .cta__inner { flex-direction: row; justify-content: space-between; align-items: center; padding: 64px 0; }
  .cta__title { font-size: 32px; }
}
</style>
