<script setup lang="ts">
/*
 * PAGE: Giriş (CSR) — hedef sitedeki giriş kartı düzeni; kimlik doğrulama Firebase e-posta/şifre ile yapılır.
 * Girişten sonra ?redirect ile gelinen sayfaya dönülür.
 */
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Giriş Yap', robots: 'noindex' })
const route = useRoute()
const router = useRouter()
const redirect = computed(() => (typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/hesabim'))
const demo = isDemoMode()
</script>

<template>
  <div class="login">
    <NuxtLink to="/" class="login__close" aria-label="Kapat"><BaseIcon name="close" :size="24" /></NuxtLink>
    <h1 class="login__title">Giriş Yap</h1>
    <span class="login__desc">Hesabınıza giriş yapmak için e-posta adresinizi ve şifrenizi giriniz.</span>
    <p v-if="demo" class="login__demo">Demo modu: Firebase ayarlanmadığı için hesaplar bu tarayıcıda saklanır. Önce üye olun.</p>
    <LoginForm @success="router.replace(redirect)" />
    <div class="login__divider"><span>ya da</span></div>
    <div class="login__signup">
      <NuxtLink :to="{ path: '/kayit', query: route.query }" class="login__secondary">Üye Ol</NuxtLink>
      <NuxtLink to="/" class="login__secondary">Üye olmadan devam et →</NuxtLink>
    </div>
  </div>
</template>
