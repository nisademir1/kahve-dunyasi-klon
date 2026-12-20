/*
 * Kimlik doğrulama durumu.
 * Firebase Authentication (e-posta/şifre) kullanır; profil bilgileri Firestore users/{uid} belgesindedir.
 * Firebase ayarlı değilse demo modunda hesaplar tarayıcıda tutulur (şifreler SHA-256 özetiyle).
 */
import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut, type User as FirebaseUser
} from 'firebase/auth'
import type { User } from '~/types'

export interface RegisterInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

interface DemoAccount {
  uid: string
  email: string
  passwordHash: string
}

const DEMO_ACCOUNTS = 'kd:demo-accounts'
const DEMO_SESSION = 'kd:demo-session'

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

function readDemoAccounts(): Record<string, DemoAccount> {
  try {
    return JSON.parse(localStorage.getItem(DEMO_ACCOUNTS) ?? '{}') as Record<string, DemoAccount>
  } catch {
    return {}
  }
}

/** Firebase hata kodlarını kullanıcıya gösterilecek Türkçe mesajlara çevirir */
export function authErrorMessage(err: unknown): string {
  const code = typeof err === 'object' && err !== null && 'code' in err ? String((err as { code: unknown }).code) : ''
  const messages: Record<string, string> = {
    'auth/invalid-credential': 'E-posta adresi veya şifre hatalı.',
    'auth/wrong-password': 'E-posta adresi veya şifre hatalı.',
    'auth/user-not-found': 'Bu e-posta adresiyle kayıtlı kullanıcı bulunamadı.',
    'auth/email-already-in-use': 'Bu e-posta adresi zaten kayıtlı.',
    'auth/weak-password': 'Şifre en az 6 karakter olmalıdır.',
    'auth/invalid-email': 'Geçerli bir e-posta adresi girin.',
    'auth/too-many-requests': 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.',
    'auth/network-request-failed': 'Bağlantı hatası. İnternet bağlantınızı kontrol edin.'
  }
  if (messages[code]) return messages[code]
  return err instanceof Error && !code ? err.message : 'Bir hata oluştu. Lütfen tekrar deneyin.'
}

class DemoAuthError extends Error {
  constructor(public code: string) {
    super(code)
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const ready = ref(false)
  const isLoggedIn = computed(() => user.value !== null)
  const fullName = computed(() => (user.value ? `${user.value.firstName} ${user.value.lastName}`.trim() : ''))

  let readyPromise: Promise<void> | null = null

  async function loadProfile(uid: string, email: string): Promise<User> {
    const profile = await useRepository().get<User>('users', uid)
    return profile ?? { uid, email, firstName: '', lastName: '', phone: '', birthDate: null, createdAt: new Date().toISOString() }
  }

  /** Uygulama açılışında bir kez çağrılır; ilk oturum bilgisi gelene kadar bekler */
  function init(): Promise<void> {
    if (readyPromise) return readyPromise
    const firebase = useFirebase()
    readyPromise = new Promise<void>((resolve) => {
      if (firebase) {
        onAuthStateChanged(firebase.auth, async (fbUser: FirebaseUser | null) => {
          user.value = fbUser ? await loadProfile(fbUser.uid, fbUser.email ?? '') : null
          ready.value = true
          resolve()
        })
      } else {
        const uid = localStorage.getItem(DEMO_SESSION)
        const account = Object.values(readDemoAccounts()).find((a) => a.uid === uid)
        const done = (u: User | null) => {
          user.value = u
          ready.value = true
          resolve()
        }
        if (account) void loadProfile(account.uid, account.email).then(done)
        else done(null)
      }
    })
    return readyPromise
  }

  async function login(email: string, password: string) {
    const firebase = useFirebase()
    const normalized = email.trim().toLowerCase()
    if (firebase) {
      const cred = await signInWithEmailAndPassword(firebase.auth, normalized, password)
      user.value = await loadProfile(cred.user.uid, normalized)
      return
    }
    const account = readDemoAccounts()[normalized]
    if (!account || account.passwordHash !== (await sha256(password))) throw new DemoAuthError('auth/invalid-credential')
    localStorage.setItem(DEMO_SESSION, account.uid)
    user.value = await loadProfile(account.uid, normalized)
  }

  async function register(input: RegisterInput) {
    const firebase = useFirebase()
    const email = input.email.trim().toLowerCase()
    let uid: string
    if (firebase) {
      const cred = await createUserWithEmailAndPassword(firebase.auth, email, input.password)
      uid = cred.user.uid
    } else {
      const accounts = readDemoAccounts()
      if (accounts[email]) throw new DemoAuthError('auth/email-already-in-use')
      uid = `demo-${randomId()}`
      accounts[email] = { uid, email, passwordHash: await sha256(input.password) }
      localStorage.setItem(DEMO_ACCOUNTS, JSON.stringify(accounts))
      localStorage.setItem(DEMO_SESSION, uid)
    }
    const profile: User = {
      uid, email, firstName: input.firstName.trim(), lastName: input.lastName.trim(),
      phone: input.phone, birthDate: null, createdAt: new Date().toISOString()
    }
    await useRepository().set('users', uid, profile)
    user.value = profile
  }

  async function logout() {
    const firebase = useFirebase()
    if (firebase) await signOut(firebase.auth)
    else localStorage.removeItem(DEMO_SESSION)
    user.value = null
  }

  async function resetPassword(email: string) {
    const firebase = useFirebase()
    if (firebase) await sendPasswordResetEmail(firebase.auth, email.trim().toLowerCase())
    // Demo modunda e-posta gönderilemez; arayüz yine de başarı mesajı gösterir.
  }

  async function updateProfile(changes: Pick<User, 'firstName' | 'lastName' | 'phone' | 'birthDate'>) {
    if (!user.value) return
    const next: User = { ...user.value, ...changes }
    await useRepository().set('users', next.uid, next)
    user.value = next
  }

  return { user, ready, isLoggedIn, fullName, init, login, register, logout, resetPassword, updateProfile }
})
