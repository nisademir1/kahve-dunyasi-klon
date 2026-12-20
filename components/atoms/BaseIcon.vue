<script setup lang="ts">
/*
 * ATOM: BaseIcon — projedeki tüm ikonlar tek bileşenden adla çağrılır: <BaseIcon name="search" />
 * Çizgi ikonlar Phosphor (MIT lisanslı) ve Lucide (ISC) stilindedir.
 */
const props = withDefaults(defineProps<{ name: IconName; size?: number | string; strokeWidth?: number | string }>(), {
  size: 22,
  strokeWidth: 1.5
})
</script>

<script lang="ts">
const icons = {
  search: '<path d="M10.875 18.75C15.2242 18.75 18.75 15.2242 18.75 10.875C18.75 6.52576 15.2242 3 10.875 3C6.52576 3 3 6.52576 3 10.875C3 15.2242 6.52576 18.75 10.875 18.75Z"/><path d="M16.4443 16.4436L21.0006 20.9999"/>',
  user: '<path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z"/><path d="M2.90625 20.2501C3.82775 18.6537 5.15328 17.328 6.74958 16.4062C8.34588 15.4845 10.1567 14.9993 12 14.9993C13.8433 14.9993 15.6541 15.4845 17.2504 16.4062C18.8467 17.328 20.1722 18.6537 21.0938 20.2501"/>',
  bag: '<path d="M20.25 6.75H3.75C3.33579 6.75 3 7.08579 3 7.5V19.5C3 19.9142 3.33579 20.25 3.75 20.25H20.25C20.6642 20.25 21 19.9142 21 19.5V7.5C21 7.08579 20.6642 6.75 20.25 6.75Z"/><path d="M8.25 9.75V6.75C8.25 5.75544 8.64509 4.80161 9.34835 4.09835C10.0516 3.39509 11.0054 3 12 3C12.9946 3 13.9484 3.39509 14.6517 4.09835C15.3549 4.80161 15.75 5.75544 15.75 6.75V9.75"/>',
  heart: '<path d="M12 20.25C12 20.25 2.625 15 2.625 8.62501C2.625 7.49803 3.01546 6.40585 3.72996 5.53431C4.44445 4.66277 5.43884 4.0657 6.54393 3.84468C7.64903 3.62366 8.79657 3.79235 9.79131 4.32204C10.7861 4.85174 11.5665 5.70972 12 6.75001C12.4335 5.70972 13.2139 4.85174 14.2087 4.32204C15.2034 3.79235 16.351 3.62366 17.4561 3.84468C18.5612 4.0657 19.5555 4.66277 20.27 5.53431C20.9845 6.40585 21.375 7.49803 21.375 8.62501C21.375 15 12 20.25 12 20.25Z"/>',
  'heart-filled': '<path d="M12 20.25C12 20.25 2.625 15 2.625 8.62501C2.625 7.49803 3.01546 6.40585 3.72996 5.53431C4.44445 4.66277 5.43884 4.0657 6.54393 3.84468C7.64903 3.62366 8.79657 3.79235 9.79131 4.32204C10.7861 4.85174 11.5665 5.70972 12 6.75001C12.4335 5.70972 13.2139 4.85174 14.2087 4.32204C15.2034 3.79235 16.351 3.62366 17.4561 3.84468C18.5612 4.0657 19.5555 4.66277 20.27 5.53431C20.9845 6.40585 21.375 7.49803 21.375 8.62501C21.375 15 12 20.25 12 20.25Z"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-up': '<path d="m6 15 6-6 6 6"/>',
  'chevron-left': '<path d="m15 6-6 6 6 6"/>',
  'chevron-right': '<path d="m9 6 6 6-6 6"/>',
  'arrow-left': '<path d="M20.25 12H3.75"/><path d="M10.5 5.25L3.75 12L10.5 18.75"/>',
  'arrow-right': '<path d="M3.75 12H20.25"/><path d="M13.5 5.25L20.25 12L13.5 18.75"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
  sort: '<path d="M4 6h11M4 12h8M4 18h5"/><path d="M18 5v14m0 0-3-3m3 3 3-3"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8C10 8 7 7.5 7 5.5S9.5 3 12 8zm0 0c2 0 5-.5 5-2.5S14.5 3 12 8z"/>',
  'gift-add': '<path d="M3 9h12v12H3zM3 9l2-4h8l2 4M9 9v12"/><circle cx="18" cy="17" r="4"/><path d="M18 15v4M16 17h4"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M8 10h8M8 14h8M8 18h5"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  cookie: '<path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3-3 3 3 0 0 1-3-3 3 3 0 0 1-3-3z"/><circle cx="9" cy="10" r="1"/><circle cx="14.5" cy="14.5" r="1"/><circle cx="9.5" cy="15.5" r="1"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  store: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  'star-filled': '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  'log-out': '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
  'map-pin': '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  package: '<path d="m3 7 9-4 9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
  'credit-card': '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  medal: '<circle cx="12" cy="9" r="5.5"/><circle cx="12" cy="9" r="2.5"/><path d="M8.6 13.3 7 21l5-2.6 5 2.6-1.6-7.7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.5 7.5 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 2.6-1.5l2.4 1 2-3.4Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.2c0-.9.7-1.7 1.7-1.7h3.6c.9 0 1.7.8 1.7 1.7V7M3 12.5c5.6 2.2 12.4 2.2 18 0M12 12.5v2"/>',
  career: '<circle cx="9" cy="4.5" r="2"/><path d="M9 7.5v6.5l3.5 2V21M9 14l-3 7M5 10.5h7M14 13h7M17.5 13v8M15 21h5"/>',
  chef: '<path d="M7.5 14v6h9v-6"/><path d="M7.5 14a3.8 3.8 0 1 1 1-7.4 3.8 3.8 0 0 1 7 0 3.8 3.8 0 1 1 1 7.4Z"/><path d="M7.5 17h9"/>',
  cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5Z"/><path d="M17 10.5h1.5a2.5 2.5 0 0 1 0 5H16.5M8 3.5c-.6.7-.6 1.6 0 2.3M11 3.5c-.6.7-.6 1.6 0 2.3M14 3.5c-.6.7-.6 1.6 0 2.3"/>',
  storefront: '<path d="M4.5 11v9.5h15V11"/><path d="M3 4h18l-1.2 4.5a2.5 2.5 0 0 1-4.9.4 2.5 2.5 0 0 1-4.9 0 2.5 2.5 0 0 1-4.9-.4Z"/><path d="M9.5 20.5V15h5v5.5"/>',
  article: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 9h8M8 13h8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
  facebook: '<path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.5V11H7v4h2.5v6h4v-6H17l.7-4h-4.2V8.8c0-.5.3-.8.5-.8z"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  'play-store': '<path d="M5 3.5v17l14-8.5z"/>',
  apple:
    '<path d="M16.4 12.7c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.9-.8-3.1-.8C6.8 7.3 5 8.9 5 12.2c0 3.8 2.7 8.3 4.6 8.3.9 0 1.6-.7 2.8-.7s1.8.7 2.9.7c2 0 3.3-3.7 3.5-4-.1 0-2.4-1-2.4-3.8zM14.3 5.5c.6-.8 1-1.8.9-2.9-.9.1-2 .6-2.6 1.4-.6.7-1.1 1.8-.9 2.8 1 .1 2-.5 2.6-1.3z"/>',
  'app-gallery': '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/>'
} as const

export type IconName = keyof typeof icons
const filled = new Set<string>(['heart-filled', 'play-store', 'apple', 'app-gallery', 'facebook', 'star-filled'])
export { icons, filled }
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="props.size"
    :height="props.size"
    viewBox="0 0 24 24"
    :fill="filled.has(props.name) ? 'currentColor' : 'none'"
    stroke="currentColor"
    :stroke-width="filled.has(props.name) ? 0 : props.strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    class="icon"
    v-html="icons[props.name]"
  />
</template>
