<template>
  <figure class="photo-wrap position-relative">
    <img :src="src" :alt="altText" class="photo d-block w-100" loading="lazy" />
    <div class="tape tape-top" aria-hidden="true" />
    <div class="tape tape-bottom" aria-hidden="true" />
  </figure>
</template>

<script setup lang="ts">
import { photoAlt } from "~/utils/posts";

// 橫式照片（對角雙膠帶）：::horizontal-photo{src alt}，沒有圖說，所以 alt 必填
const props = defineProps<{ src: string; alt?: string }>();
const altText = photoAlt(props);
</script>

<style scoped>
.photo-wrap {
  width: 560px;
  max-width: calc(100% - 32px); /* 留空間給超出照片的膠帶 */
  margin: 56px 0 48px 16px;
}
.photo {
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
.tape {
  position: absolute;
  width: 84px;
  height: 30px;
  transform: rotate(-35deg);
}
.tape-top {
  top: -6px;
  left: -20px;
  background: var(--color-mustard);
}
.tape-bottom {
  bottom: -10px;
  right: -20px;
  background: var(--main-green);
}
</style>
