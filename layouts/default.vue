<script setup lang="ts">
/*
 * TEMPLATE: default — duyuru bandı + header + sayfa + footer, ayrıca genel çekmece ve pencereler.
 * Menü verisi (kategori ve markalar) burada bir kez sunucuda çekilir ve store'a yazılır.
 */
const catalog = useCatalogStore()
await useAsyncData('catalog', async () => {
  await catalog.load()
  return true
})
</script>

<template>
  <div class="layout">
    <AppHeader />
    <main id="main" class="layout__main"><slot /></main>
    <AppFooter />
    <MobileMenu />
    <MiniCart />
    <SearchPanel />
    <LoginModal />
    <QuickViewModal />
    <AddressFormModal />
    <CookieBanner />
  </div>
</template>

<style scoped>
.layout { display: flex; flex-direction: column; min-height: 100vh; }
.layout__main { flex: 1; }
</style>
