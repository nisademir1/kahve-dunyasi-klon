/*
 * Form doğrulama kuralları. Her kural geçerliyse true, değilse hata mesajı döndürür.
 * useFormValidation composable'ı ile birlikte kullanılır.
 */
export type FieldValue = string | number | boolean | null
export type Rule<T> = (value: FieldValue, values: T) => true | string

export const required = <T>(message = 'Bu alan zorunludur'): Rule<T> =>
  (v) => (v !== null && v !== false && String(v).trim() !== '') || message

export const email = <T>(message = 'Geçerli bir e-posta adresi girin'): Rule<T> =>
  (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v ?? '')) || message

export const minLength = <T>(min: number, message?: string): Rule<T> =>
  (v) => String(v ?? '').length >= min || (message ?? `En az ${min} karakter olmalıdır`)

export const phone = <T>(message = 'Telefon numarası 10 haneli olmalıdır (5xx xxx xx xx)'): Rule<T> =>
  (v) => /^5\d{9}$/.test(String(v ?? '').replace(/\D/g, '').replace(/^0/, '')) || message

export const sameAs = <T>(field: keyof T, message = 'Değerler eşleşmiyor'): Rule<T> =>
  (v, values) => v === values[field] || message

export const mustBeTrue = <T>(message = 'Devam etmek için onaylamanız gerekir'): Rule<T> =>
  (v) => v === true || message

export const postalCode = <T>(message = 'Posta kodu 5 haneli olmalıdır'): Rule<T> =>
  (v) => String(v ?? '') === '' || /^\d{5}$/.test(String(v)) || message

/** Kart numarası: 16 hane + Luhn algoritması */
export const cardNumber = <T>(message = 'Geçerli bir kart numarası girin'): Rule<T> => (v) => {
  const digits = String(v ?? '').replace(/\D/g, '')
  if (digits.length !== 16) return message
  let sum = 0
  for (let i = 0; i < digits.length; i++) {
    let d = Number(digits[digits.length - 1 - i])
    if (i % 2 === 1) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
  }
  return sum % 10 === 0 || message
}

/** Son kullanma tarihi AA/YY ve geçmiş bir tarih olmamalı */
export const cardExpiry = <T>(message = 'Geçerli bir son kullanma tarihi girin (AA/YY)'): Rule<T> => (v) => {
  const m = /^(\d{2})\/(\d{2})$/.exec(String(v ?? ''))
  if (!m) return message
  const month = Number(m[1])
  const year = 2000 + Number(m[2])
  if (month < 1 || month > 12) return message
  const now = new Date()
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1) || 'Kartın son kullanma tarihi geçmiş'
}

export const cvc = <T>(message = 'CVC 3 haneli olmalıdır'): Rule<T> =>
  (v) => /^\d{3}$/.test(String(v ?? '')) || message
