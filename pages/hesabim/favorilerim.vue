<script setup lang="ts">
// PAGE: Favorilerim (hesap alanı)
</script>

<template>
  <div class="account-page">
    <BaseHeading :level="1" size="lg">Favorilerim</BaseHeading>
    <FavoritesList />
  </div>
</template>

<style scoped>
.account-page { display: flex; flex-direction: column; gap: 24px; }
.account-page :deep(.product-grid) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 767px) {
  .account-page :deep(.product-grid) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
