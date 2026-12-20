/*
 * Express katalog API'si için tipli istek yardımcıları.
 * useApi: tek seferlik istek ($fetch)  ·  useApiData: SSR uyumlu, sayfada veri çekme (useAsyncData)
 */
import type { ApiResponse, PaginatedResponse } from '~/types'
import type { WatchSource } from 'vue'

type Query = Record<string, string | number | boolean | undefined | null>

export function useApi() {
  const { apiBase } = useRuntimeConfig().public

  async function get<T>(path: string, query?: Query): Promise<T> {
    const res = await $fetch<ApiResponse<T>>(path, { baseURL: apiBase, query })
    return res.data
  }

  async function getPaginated<T>(path: string, query?: Query): Promise<PaginatedResponse<T>> {
    return await $fetch<PaginatedResponse<T>>(path, { baseURL: apiBase, query })
  }

  return { get, getPaginated }
}

/** Sayfalarda kullanılır: sunucuda çekilen veri istemciye aktarılır (hidrasyon uyumlu). */
export interface ApiDataOptions<T> {
  default?: () => T
  watch?: WatchSource[]
  /** false: yalnızca tarayıcıda çekilir (kullanıcıya özel sayfalar) */
  server?: boolean
}

export function useApiData<T>(key: string | (() => string), path: string | (() => string), query?: () => Query, options: ApiDataOptions<T> = {}) {
  const api = useApi()
  const resolve = (v: string | (() => string)) => (typeof v === 'function' ? v() : v)
  return useAsyncData<T>(
    () => resolve(key),
    () => api.get<T>(resolve(path), query?.()),
    options
  )
}
