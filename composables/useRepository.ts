/*
 * Kullanıcıya özel veri için tek erişim katmanı.
 * Firebase ayarlıysa Cloud Firestore'u, değilse tarayıcının localStorage'ını kullanır (demo modu).
 * Böylece store'lar ve composable'lar hangi kaynağın kullanıldığını bilmek zorunda kalmaz.
 *
 * Firestore koleksiyonları: users, carts, favorites, addresses, orders, reviews
 */
import {
  collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, where
} from 'firebase/firestore'

export type CollectionName = 'users' | 'carts' | 'favorites' | 'addresses' | 'orders' | 'reviews'

export interface Repository {
  get<T>(col: CollectionName, id: string): Promise<T | null>
  set<T extends object>(col: CollectionName, id: string, data: T): Promise<void>
  remove(col: CollectionName, id: string): Promise<void>
  listByUid<T>(col: CollectionName, uid: string): Promise<T[]>
  listByField<T>(col: CollectionName, field: string, value: string | number): Promise<T[]>
}

// ----- Demo modu: localStorage -----
type Table = Record<string, Record<string, unknown>>

function readTable(col: CollectionName): Table {
  try {
    return JSON.parse(localStorage.getItem(`kd:${col}`) ?? '{}') as Table
  } catch {
    return {}
  }
}

function writeTable(col: CollectionName, table: Table): void {
  localStorage.setItem(`kd:${col}`, JSON.stringify(table))
}

const localRepository: Repository = {
  async get<T>(col: CollectionName, id: string) {
    return (readTable(col)[id] as T | undefined) ?? null
  },
  async set<T extends object>(col: CollectionName, id: string, data: T) {
    const table = readTable(col)
    table[id] = { ...data } as Record<string, unknown>
    writeTable(col, table)
  },
  async remove(col: CollectionName, id: string) {
    const table = readTable(col)
    delete table[id]
    writeTable(col, table)
  },
  async listByUid<T>(col: CollectionName, uid: string) {
    return Object.values(readTable(col)).filter((row) => row.uid === uid) as T[]
  },
  async listByField<T>(col: CollectionName, field: string, value: string | number) {
    return Object.values(readTable(col)).filter((row) => row[field] === value) as T[]
  }
}

export function useRepository(): Repository {
  const firebase = useFirebase()
  if (!firebase) return localRepository
  const { db } = firebase

  return {
    async get<T>(col: CollectionName, id: string) {
      const snap = await getDoc(doc(db, col, id))
      return snap.exists() ? (snap.data() as T) : null
    },
    async set<T extends object>(col: CollectionName, id: string, data: T) {
      // Firestore undefined değerleri kabul etmez; JSON üzerinden temizlenir
      await setDoc(doc(db, col, id), JSON.parse(JSON.stringify(data)) as Record<string, unknown>)
    },
    async remove(col: CollectionName, id: string) {
      await deleteDoc(doc(db, col, id))
    },
    async listByUid<T>(col: CollectionName, uid: string) {
      const snap = await getDocs(query(collection(db, col), where('uid', '==', uid)))
      return snap.docs.map((d) => d.data() as T)
    },
    async listByField<T>(col: CollectionName, field: string, value: string | number) {
      const snap = await getDocs(query(collection(db, col), where(field, '==', value)))
      return snap.docs.map((d) => d.data() as T)
    }
  }
}

export function isDemoMode(): boolean {
  return useFirebase() === null
}
