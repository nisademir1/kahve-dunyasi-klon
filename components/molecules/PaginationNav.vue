<script setup lang="ts">
// MOLECULE: PaginationNav — sayfa numaraları (‹ 1 … 4 5 6 … 12 ›)
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()

const pages = computed<Array<number | '…'>>(() => {
  const { page, totalPages } = props
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1)
  const list: Array<number | '…'> = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)
  if (start > 2) list.push('…')
  for (let i = start; i <= end; i++) list.push(i)
  if (end < totalPages - 1) list.push('…')
  list.push(totalPages)
  return list
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalar">
    <button type="button" class="pagination__btn" :disabled="page <= 1" aria-label="Önceki sayfa" @click="emit('change', page - 1)">
      <BaseIcon name="chevron-left" :size="18" />
    </button>
    <template v-for="(p, i) in pages" :key="`${p}-${i}`">
      <span v-if="p === '…'" class="pagination__dots">…</span>
      <button v-else type="button" class="pagination__btn" :class="{ 'is-active': p === page }" :aria-current="p === page ? 'page' : undefined" @click="emit('change', p)">{{ p }}</button>
    </template>
    <button type="button" class="pagination__btn" :disabled="page >= totalPages" aria-label="Sonraki sayfa" @click="emit('change', page + 1)">
      <BaseIcon name="chevron-right" :size="18" />
    </button>
  </nav>
</template>

<style scoped>
.pagination { display: flex; justify-content: center; align-items: center; gap: 6px; margin-top: 40px; }
.pagination__btn { display: grid; place-items: center; min-width: 40px; height: 40px; padding: 0 8px; border: 1px solid var(--neutral-100); border-radius: 10px; font-size: 14px; font-weight: 500; }
.pagination__btn.is-active { background: var(--primary-700); border-color: var(--primary-700); color: var(--white); }
.pagination__btn:disabled { opacity: 0.4; cursor: not-allowed; }
.pagination__dots { padding: 0 4px; color: var(--neutral-400); }
</style>
