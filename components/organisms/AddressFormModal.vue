<script setup lang="ts">
// ORGANISM: AddressFormModal — adres ekle/düzenle penceresi (hesabım ve ödeme adımı kullanır)
import type { Address } from '~/types'
const ui = useUiStore()
const { addresses } = useAddresses()
const emit = defineEmits<{ saved: [address: Address] }>()
const editing = computed(() => addresses.value.find((a) => a.id === ui.editingAddressId) ?? null)
function onSaved(a: Address) {
  emit('saved', a)
  ui.closeModal()
}
</script>

<template>
  <ModalShell :open="ui.modal === 'address'" :title="editing ? 'Adresi Düzenle' : 'Yeni Adres Ekle'" width="640px" @close="ui.closeModal()">
    <AddressForm :key="ui.editingAddressId ?? 'new'" :address="editing" @saved="onSaved" @cancel="ui.closeModal()" />
  </ModalShell>
</template>
