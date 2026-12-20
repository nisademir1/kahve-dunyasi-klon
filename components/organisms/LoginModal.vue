<script setup lang="ts">
// ORGANISM: LoginModal — sayfadan ayrılmadan giriş yapmayı sağlayan pencere
const ui = useUiStore()
</script>

<template>
  <ModalShell :open="ui.modal === 'login'" title="Giriş Yap" width="460px" @close="ui.closeModal()">
    <LoginForm @success="ui.closeModal()" />
    <BaseDivider class="login-modal__divider">veya</BaseDivider>
    <BaseButton to="/kayit" variant="outline" block @click="ui.closeModal()">Üye Ol</BaseButton>
  </ModalShell>
</template>

<style scoped>
.login-modal__divider { margin: 20px 0; }
</style>
