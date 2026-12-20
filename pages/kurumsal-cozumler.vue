<script setup lang="ts">
// PAGE: kurumsal-cozumler (SSG) — içerik content/info-pages.ts dosyasındadır
import { infoPages } from '~/content/info-pages'
const page = infoPages['kurumsal-cozumler']
usePageSeo({ title: page.title, description: page.description, image: page.hero.image })
</script>

<template>
  <div>
    <InfoHero :crumb="page.title" :title="page.hero.title" :text="page.hero.text" :image="page.hero.image" />
    <ContentSections :sections="page.sections" />
  </div>
</template>
