/*
 * Genel form doğrulama composable'ı.
 * Örnek:
 *   const { values, errors, validate } = useFormValidation({ email: '' }, { email: [required(), email()] })
 *   if (validate()) { ... }
 */
import type { FieldValue, Rule } from '~/utils/validators'

export function useFormValidation<T extends Record<string, FieldValue>>(
  initial: T,
  rules: Partial<Record<keyof T, Rule<T>[]>>
) {
  const values = reactive({ ...initial }) as T
  const errors = reactive({}) as Partial<Record<keyof T, string>>
  const touched = reactive({}) as Partial<Record<keyof T, boolean>>

  function validateField(field: keyof T): boolean {
    for (const rule of rules[field] ?? []) {
      const result = rule(values[field] ?? null, values)
      if (result !== true) {
        errors[field] = result
        return false
      }
    }
    delete errors[field]
    return true
  }

  function validate(): boolean {
    let valid = true
    for (const field of Object.keys(rules) as Array<keyof T>) {
      touched[field] = true
      if (!validateField(field)) valid = false
    }
    return valid
  }

  /** Alan bir kez dokunulduktan sonra her değişiklikte yeniden doğrulanır */
  function onBlur(field: keyof T): void {
    touched[field] = true
    validateField(field)
  }

  watch(
    () => ({ ...values }),
    (now, before) => {
      for (const field of Object.keys(now) as Array<keyof T>) {
        if (touched[field] && now[field] !== before[field]) validateField(field)
      }
    }
  )

  function reset(next: Partial<T> = {}): void {
    Object.assign(values, initial, next)
    for (const key of Object.keys(errors)) delete errors[key as keyof T]
    for (const key of Object.keys(touched)) delete touched[key as keyof T]
  }

  const isValid = computed(() => Object.keys(errors).length === 0)

  return { values, errors, touched, validate, validateField, onBlur, reset, isValid }
}
