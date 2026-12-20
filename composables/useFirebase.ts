import type { FirebaseServices } from '~/plugins/firebase.client'

/** Firebase servislerini döndürür; .env'de ayar yoksa (demo modu) null döner. */
export function useFirebase(): FirebaseServices | null {
  if (import.meta.server) return null
  return (useNuxtApp().$firebase as FirebaseServices | null | undefined) ?? null
}
