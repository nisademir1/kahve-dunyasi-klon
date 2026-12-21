<script setup lang="ts">
// ORGANISM: InstagramFeed — "Instagram" bölümü: kare gönderi ızgarası (hedef sitedeki Instagram görselleri)
const props = defineProps<{ images: string[] }>()
const posts = computed(() => props.images.slice(0, 6))
</script>

<template>
  <section class="insta">
    <header class="insta__head">
      <h2 class="insta__title"><BaseIcon name="instagram" :size="22" />Instagram</h2>
      <a href="#" class="insta__follow">Bizi Takip Edin</a>
    </header>
    <div class="insta__grid">
      <a v-for="(img, i) in posts" :key="img + i" href="#" class="insta__item" :aria-label="`Instagram gönderisi ${i + 1}`">
        <img :src="img" alt="" loading="lazy">
        <span class="insta__overlay"><BaseIcon name="instagram" :size="36" /></span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.insta__head { display: flex; justify-content: space-between; align-items: center; }
.insta__title { display: flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 700; }
.insta__follow { padding: 10px 16px; border: 1px solid var(--neutral-100); border-radius: 100px; font-size: 12px; font-weight: 500; }
.insta__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 20px; }
.insta__item { position: relative; aspect-ratio: 1; border-radius: 15px; overflow: hidden; }
.insta__item img { width: 100%; height: 100%; object-fit: cover; }
.insta__overlay { position: absolute; inset: 0; display: flex; justify-content: center; align-items: center; background: #0003; color: var(--white); opacity: 0; transition: opacity 0.3s; }
.insta__item:hover .insta__overlay { opacity: 1; }
@media screen and (max-width: 767px) {
  .insta__grid { grid-template-columns: none; grid-template-rows: repeat(2, 160px); grid-auto-flow: column; grid-auto-columns: 160px; gap: 15px; overflow-x: auto; scrollbar-width: none; }
}
@media screen and (min-width: 768px) {
  .insta__title { font-size: 24px; }
  .insta__follow { padding: 12px 20px; font-size: 16px; }
  .insta__grid { grid-template-columns: repeat(6, minmax(0, 1fr)); margin-top: 30px; gap: 30px; }
}
@media screen and (min-width: 1440px) {
  .insta__grid { gap: 40px; }
}
</style>
