<script setup lang="ts">
// TEMPLATE: account — hesap alanı: default düzenin içinde solda hesap menüsü, sağda içerik
</script>

<template>
  <NuxtLayout name="default">
    <div class="container account-layout">
      <AccountSidebar class="account-layout__nav" />
      <section class="account-layout__content"><slot /></section>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.account-layout { display: grid; grid-template-columns: 280px 1fr; gap: 32px; padding-top: 32px; }
.account-layout__nav { align-self: start; position: sticky; top: 150px; }
@media (max-width: 1023px) {
  .account-layout { grid-template-columns: 1fr; gap: 24px; padding-top: 16px; }
  .account-layout__nav { position: static; }
}
</style>
