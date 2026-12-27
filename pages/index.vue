<template>
  <v-app>
    <ClientOnly>
      <NavBar></NavBar>
    </ClientOnly>
    <Intro></Intro>
    <Skills></Skills>
    <Projects></Projects>
    <Contact></Contact>
  </v-app>
</template>

<script setup>
import NavBar from '@/components/navbar.vue';
import Intro from '@/components/intro.vue';
import Skills from '@/components/skills/skills.vue';
import Projects from '@/components/projects/projects.vue';
import Contact from '../components/contact/contact.vue';
import { SITE_URL } from '~/utils/posts';

// 首頁的正式網址，避免舊的 vercel.app 網址被當成重複內容
useHead({ link: [{ rel: 'canonical', href: `${SITE_URL}/` }] });
</script>

<style lang="scss" scoped>
</style>
