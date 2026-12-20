<script setup lang="ts">
// MOLECULE: PaymentIcons — kabul edilen ödeme yöntemleri (temsili; kart markası logosu kullanılmaz)
withDefaults(defineProps<{ inverted?: boolean }>(), { inverted: false })
const methods = ['Kredi Kartı', 'Banka Kartı', 'Kapıda Ödeme', 'Güvenli Ödeme']
</script>

<template>
  <ul class="payment-icons" :class="{ 'payment-icons--inverted': inverted }" aria-label="Ödeme yöntemleri">
    <li v-for="m in methods" :key="m"><BaseIcon :name="m === 'Güvenli Ödeme' ? 'shield' : 'credit-card'" :size="16" />{{ m }}</li>
  </ul>
</template>

<style scoped>
.payment-icons { display: flex; flex-wrap: wrap; gap: 8px; }
.payment-icons li { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border: 1px solid var(--neutral-200); border-radius: 8px; font-size: 12px; font-weight: 500; }
.payment-icons--inverted li { border-color: #ffffff66; color: var(--white); }
</style>
