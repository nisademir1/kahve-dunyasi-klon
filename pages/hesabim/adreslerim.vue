<script setup lang="ts">
// PAGE: Adreslerim — adres listesi, ekleme / düzenleme (modal) ve silme
const ui = useUiStore()
const toast = useToast()
const { addresses, loading, load, remove } = useAddresses()
onMounted(load)
async function onRemove(id: string) {
  if (!window.confirm('Bu adresi silmek istediğinize emin misiniz?')) return
  await remove(id)
  toast.info('Adres silindi.')
}
</script>

<template>
  <div class="account-page">
    <div class="account-page__head">
      <BaseHeading :level="1" size="lg">Adreslerim</BaseHeading>
      <BaseButton size="sm" @click="ui.openAddressModal()"><BaseIcon name="plus" :size="16" /> Yeni Adres Ekle</BaseButton>
    </div>
    <div v-if="loading" class="account-page__grid"><BaseSkeleton v-for="n in 2" :key="n" height="150px" radius="16px" /></div>
    <EmptyState v-else-if="!addresses.length" title="Kayıtlı adresiniz yok" description="Siparişlerinizde kullanmak için adres ekleyin." icon="map-pin">
      <BaseButton @click="ui.openAddressModal()">Adres Ekle</BaseButton>
    </EmptyState>
    <div v-else class="account-page__grid">
      <AddressCard v-for="a in addresses" :key="a.id" :address="a" editable @edit="ui.openAddressModal(a.id)" @remove="onRemove(a.id)" />
    </div>
  </div>
</template>

<style scoped>
.account-page { display: flex; flex-direction: column; gap: 24px; }
.account-page__head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
.account-page__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 767px) {
  .account-page__grid { grid-template-columns: 1fr; }
}
</style>
