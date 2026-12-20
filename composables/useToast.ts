import type { ToastType } from '~/types'

/** Ekranın köşesinde kısa bildirim gösterir (ui store'undaki toast listesine ekler). */
export function useToast() {
  const ui = useUiStore()
  const show = (message: string, type: ToastType = 'success') => ui.addToast(message, type)
  return {
    show,
    success: (message: string) => show(message, 'success'),
    error: (message: string) => show(message, 'error'),
    info: (message: string) => show(message, 'info')
  }
}
