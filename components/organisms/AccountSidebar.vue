<script setup lang="ts">
// ORGANISM: AccountSidebar — hesap alanının yan menüsü (mobilde yatay kaydırılabilir)
import type { IconName } from '~/components/atoms/BaseIcon.vue'
const auth = useAuthStore()
const router = useRouter()
const toast = useToast()
const links: Array<{ to: string; label: string; icon: IconName }> = [
  { to: '/hesabim', label: 'Profilim', icon: 'user' },
  { to: '/hesabim/siparislerim', label: 'Siparişlerim', icon: 'package' },
  { to: '/hesabim/adreslerim', label: 'Adreslerim', icon: 'map-pin' },
  { to: '/hesabim/favorilerim', label: 'Favorilerim', icon: 'heart' },
  { to: '/hesabim/yorumlarim', label: 'Yorumlarım', icon: 'star' }
]
async function logout() {
  await auth.logout()
  toast.info('Çıkış yapıldı.')
  await router.push('/')
}
const route = useRoute()
const isActive = (to: string) => (to === '/hesabim' ? route.path === to : route.path.startsWith(to))
</script>

<template>
  <nav class="account-nav" aria-label="Hesap menüsü">
    <div class="account-nav__user">
      <span class="account-nav__avatar">{{ (auth.user?.firstName?.[0] ?? auth.user?.email?.[0] ?? '?').toLocaleUpperCase('tr-TR') }}</span>
      <div>
        <strong>{{ auth.fullName || 'Hesabım' }}</strong>
        <small>{{ auth.user?.email }}</small>
      </div>
    </div>
    <ul class="account-nav__list">
      <li v-for="l in links" :key="l.to">
        <NuxtLink :to="l.to" class="account-nav__link" :class="{ 'is-active': isActive(l.to) }"><BaseIcon :name="l.icon" :size="20" />{{ l.label }}</NuxtLink>
      </li>
      <li><button type="button" class="account-nav__link" @click="logout"><BaseIcon name="log-out" :size="20" />Çıkış Yap</button></li>
    </ul>
  </nav>
</template>

<style scoped>
.account-nav { padding: 24px; border: 1px solid var(--neutral-100); border-radius: var(--radius-lg); }
.account-nav__user { display: flex; align-items: center; gap: 12px; padding-bottom: 20px; margin-bottom: 12px; border-bottom: 1px solid var(--neutral-100); }
.account-nav__user div { display: flex; flex-direction: column; min-width: 0; }
.account-nav__user small { font-size: 12px; color: var(--neutral-500); overflow: hidden; text-overflow: ellipsis; }
.account-nav__avatar { display: grid; place-items: center; flex: 0 0 44px; height: 44px; border-radius: 50%; background: var(--primary-700); color: var(--white); font-weight: 700; }
.account-nav__list { display: flex; flex-direction: column; gap: 4px; }
.account-nav__link { display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px; border-radius: var(--radius-md); font-size: 14px; font-weight: 500; }
.account-nav__link:hover { background: var(--neutral-50); }
.account-nav__link.is-active { background: var(--primary-100); color: var(--primary-700); font-weight: 700; }
@media (max-width: 1023px) {
  .account-nav { padding: 0; border: 0; }
  .account-nav__user { display: none; }
  .account-nav__list { flex-direction: row; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--neutral-100); }
  .account-nav__link { white-space: nowrap; border-radius: 0; }
  .account-nav__link.is-active { background: none; border-bottom: 2px solid var(--primary-700); }
}
</style>
