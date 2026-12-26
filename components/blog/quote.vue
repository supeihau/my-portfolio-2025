<template>
  <blockquote class="quote">
    <!-- unwrap="p"：Markdown 會把引言包成段落，拆掉後螢光筆才能逐行畫 -->
    <Highlight :color="color"><MDCSlot unwrap="p" /></Highlight>
  </blockquote>
</template>

<script setup lang="ts">
import Highlight from "~/components/blog/highlight.vue";

// Markdown 的 > 和 ::quote 都會用這個元件；顏色和螢光筆樣式在 highlight.vue
defineProps<{ color?: string }>();
</script>

<style scoped>
/* 和文章段落同字級、行高、間距（pages/blog/[id].vue 的 .body p），只多粗體和螢光筆 */
.quote {
  margin: 0 0 22px;
  font-size: 17px;
  line-height: 1.9;
}</style>
