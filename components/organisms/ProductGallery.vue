<script setup lang="ts">
/*
 * ORGANISM: ProductGallery — hedef sitedeki ürün görseli alanı: 20px köşeli çerçeve içinde ortalanmış görsel,
 * yanlarda oklar, altta yuvarlak küçük resimler, sol üstte rozetler, sağ üstte favori.
 */
import type { Product } from '~/types'
const props = defineProps<{ product: Product }>()
const favorites = useFavoritesStore()
const toast = useToast()
const active = ref(0)
const images = computed(() => props.product.images)
const go = (d: number) => {
  active.value = (active.value + d + images.value.length) % images.value.length
}
function toggleFavorite() {
  toast.info(favorites.toggle(props.product.id) ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
}
</script>

<template>
  <div class="gallery">
    <div class="gallery__badges"><span v-for="b in product.badges" :key="b.text" class="gallery__badge" :style="{ backgroundColor: b.color }">{{ b.text }}</span></div>
    <ClientOnly>
      <button type="button" class="gallery__fav" :class="{ 'is-active': favorites.isFavorite(product.id) }" :aria-pressed="favorites.isFavorite(product.id)" aria-label="Favorilere ekle" @click="toggleFavorite">
        <BaseIcon :name="favorites.isFavorite(product.id) ? 'heart-filled' : 'heart'" :size="24" :stroke-width="1.25" />
      </button>
    </ClientOnly>
    <div class="gallery__image">
      <Transition name="fade" mode="out-in">
        <BaseImage :key="active" :src="images[active] ?? ''" :alt="product.name" eager />
      </Transition>
    </div>
    <template v-if="images.length > 1">
      <button type="button" class="gallery__arrow gallery__arrow--left" aria-label="Önceki görsel" @click="go(-1)"><BaseIcon name="chevron-left" :size="24" /></button>
      <button type="button" class="gallery__arrow gallery__arrow--right" aria-label="Sonraki görsel" @click="go(1)"><BaseIcon name="chevron-right" :size="24" /></button>
      <div class="gallery__minis" role="tablist" aria-label="Ürün görselleri">
        <button v-for="(img, i) in images" :key="img + i" type="button" role="tab" class="gallery__mini" :class="{ 'is-active': i === active }" :aria-selected="i === active" :aria-label="`${i + 1}. görsel`" @click="active = i">
          <BaseImage :src="img" alt="" />
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.gallery { position: relative; width: 100%; aspect-ratio: 9 / 10; border: 1px solid var(--neutral-100); border-radius: 20px; }
.gallery__image { position: absolute; top: 50%; left: 50%; width: 65%; aspect-ratio: 1; border-radius: 15px; overflow: hidden; transform: translate(-50%, -50%); }
.gallery__arrow { position: absolute; top: 50%; display: flex; padding: 10px; border-radius: 100px; background: var(--white); transform: translateY(-50%); }
.gallery__arrow--left { left: 10px; }
.gallery__arrow--right { right: 10px; }
.gallery__minis { position: absolute; bottom: 8px; left: 50%; display: flex; gap: 15px; transform: translateX(-50%); }
.gallery__mini { width: 50px; aspect-ratio: 1; border-radius: 100px; overflow: hidden; }
.gallery__mini.is-active { box-shadow: 0 0 0 1px var(--black); }
.gallery__fav { position: absolute; top: 12px; right: 12px; z-index: 2; display: flex; justify-content: center; align-items: center; color: #a8a8a8; }
.gallery__fav.is-active { color: var(--secondary-700); }
.gallery__badges { position: absolute; top: 12px; left: 12px; z-index: 1; display: flex; flex-direction: column; gap: 8px; }
.gallery__badge { width: fit-content; padding: 8px 12px; border-radius: 10px; color: var(--white); font-size: 14px; font-weight: 500; }
</style>
