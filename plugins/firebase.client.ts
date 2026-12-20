/*
 * Firebase istemci eklentisi (yalnızca tarayıcıda çalışır: *.client.ts).
 * .env içinde Firebase ayarları yoksa null sağlar; bu durumda uygulama "demo modunda"
 * kullanıcı verisini tarayıcının localStorage'ında tutar (bkz. composables/useRepository.ts).
 */
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseServices {
  app: FirebaseApp
  auth: Auth
  db: Firestore
}

export default defineNuxtPlugin(() => {
  const { firebase } = useRuntimeConfig().public
  let services: FirebaseServices | null = null

  if (firebase.apiKey && firebase.projectId) {
    const app = getApps()[0] ?? initializeApp(firebase)
    services = { app, auth: getAuth(app), db: getFirestore(app) }
  } else {
    console.info('[firebase] Ayar bulunamadı, demo modu (localStorage) kullanılıyor.')
  }

  return { provide: { firebase: services } }
})
