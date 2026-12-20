<script setup lang="ts">
// ORGANISM: CookieBanner — çerez bilgilendirmesi (tercih tarayıcıda saklanır)
const visible = ref(false)
onMounted(() => {
  visible.value = localStorage.getItem('kd:cookie-consent') === null
})
function choose(value: 'all' | 'necessary') {
  localStorage.setItem('kd:cookie-consent', value)
  visible.value = false
}
</script>

<template>
  <Transition name="fade">
    <div v-if="visible" class="cookie" role="dialog" aria-label="Çerez tercihleri">
      <BaseIcon name="cookie" :size="32" />
      <p>Sitemizde deneyiminizi iyileştirmek için çerezler kullanılır. Ayrıntılar için <NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink>'nı inceleyebilirsiniz.</p>
      <div class="cookie__buttons">
        <BaseButton size="sm" variant="outline" @click="choose('necessary')">Yalnızca Gerekli</BaseButton>
        <BaseButton size="sm" @click="choose('all')">Kabul Et</BaseButton>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.cookie { position: fixed; left: 20px; bottom: 20px; z-index: calc(var(--z-drawer) - 1); display: flex; align-items: center; gap: 16px; max-width: 640px; padding: 20px; border-radius: var(--radius-lg); background: var(--white); box-shadow: var(--shadow-md); font-size: 13px; line-height: 19px; }
.cookie a { color: var(--primary-700); text-decoration: underline; }
.cookie__buttons { display: flex; gap: 8px; flex-shrink: 0; }
@media (max-width: 767px) {
  .cookie { right: 20px; flex-direction: column; align-items: flex-start; }
}
</style>
