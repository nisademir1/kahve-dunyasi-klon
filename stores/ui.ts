/*
 * Arayüz durumu: açık çekmece (drawer), açık modal, hızlı önizleme ürünü ve toast bildirimleri.
 */
import { defineStore } from 'pinia'
import type { DrawerName, ModalName, Toast, ToastType } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const drawer = ref<DrawerName>(null)
  const modal = ref<ModalName>(null)
  const quickViewSlug = ref<string | null>(null)
  const editingAddressId = ref<string | null>(null)
  const toasts = ref<Toast[]>([])
  let toastId = 0

  const isLocked = computed(() => drawer.value !== null || modal.value !== null)

  function openDrawer(name: Exclude<DrawerName, null>) {
    modal.value = null
    drawer.value = name
  }
  function closeDrawer() {
    drawer.value = null
  }
  function toggleDrawer(name: Exclude<DrawerName, null>) {
    if (drawer.value === name) closeDrawer()
    else openDrawer(name)
  }

  function openModal(name: Exclude<ModalName, null>) {
    drawer.value = null
    modal.value = name
  }
  function closeModal() {
    modal.value = null
    quickViewSlug.value = null
    editingAddressId.value = null
  }

  function openQuickView(slug: string) {
    quickViewSlug.value = slug
    openModal('quick-view')
  }

  function openAddressModal(addressId: string | null = null) {
    editingAddressId.value = addressId
    openModal('address')
  }

  function addToast(message: string, type: ToastType = 'success', duration = 3000) {
    const id = ++toastId
    toasts.value.push({ id, type, message })
    setTimeout(() => removeToast(id), duration)
  }
  function removeToast(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    drawer, modal, quickViewSlug, editingAddressId, toasts, isLocked,
    openDrawer, closeDrawer, toggleDrawer, openModal, closeModal, openQuickView, openAddressModal,
    addToast, removeToast
  }
})
