<script setup lang="ts">
/*
 * TEMPLATE: auth — giriş, kayıt, şifre sıfırlama ve sipariş sorgulama için hedef sitedeki sade düzen:
 * üstte ortalanmış logo, altta dalgalı zemin üzerinde ortalanmış çerçeveli kart.
 */
</script>

<template>
  <div class="auth">
    <header class="auth__head"><NuxtLink to="/" aria-label="Anasayfa"><BaseLogo :size="67" /></NuxtLink></header>
    <main class="auth__body">
      <div class="auth__container"><div class="auth__card"><slot /></div></div>
      <img class="auth__bg" src="/img/patterns/auth-bg.svg" alt="" aria-hidden="true">
    </main>
  </div>
</template>

<style scoped>
.auth {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--white);
}
/* grQluq_container */
.auth__head {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 21px 0;
  border-bottom: 1px solid var(--neutral-100);
  background: var(--white);
}
.auth__body {
  position: relative;
  flex: 1;
  display: flex;
}
/* nNAxiW_login_container */
.auth__container {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  padding: 0 20px 40px;
}
/* nNAxiW_login_content */
.auth__card {
  position: relative;
  width: 100%;
  max-width: 470px;
  margin-top: 15%;
  padding: 0 30px;
  border: 1px solid var(--neutral-100);
  border-radius: 20px;
  background: var(--white);
}
/* nNAxiW_background_image */
.auth__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: none;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: bottom;
  pointer-events: none;
}
@media screen and (min-width: 768px) {
  .auth__card {
    margin-top: 5%;
  }
  .auth__bg {
    display: block;
  }
}
</style>
