<template>
  <figure class="polaroid position-relative bg-white">
    <div class="tape" aria-hidden="true" />
    <img :src="src" :alt="altText" class="photo d-block w-100" loading="lazy" />
    <figcaption v-if="caption" class="caption text-center">
      {{ caption }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { photoAlt } from "~/utils/posts";

// 直式照片（拍立得）：::vertical-photo{src alt caption}
const props = defineProps<{ src: string; alt?: string; caption?: string }>();
const altText = photoAlt(props);
</script>

<style scoped>
.polaroid {
  width: 300px;
  max-width: 100%;
  margin: 40px 0;
  padding: 22px 22px 70px;
  box-sizing: border-box;
}
.tape {
  position: absolute;
  top: -12px;
  left: 50%;
  margin-left: -45px; /* 照設計稿，膠帶刻意沒有完全置中 */
  width: 120px;
  height: 30px;
  background: var(--color-mustard);
  transform: rotate(-1deg);
}
.photo {
  aspect-ratio: 3 / 4;
  object-fit: cover;
}
.caption {
  position: absolute;
  left: 22px;
  right: 22px;
  bottom: 22px;
  font-family: "LXGW WenKai TC", serif;
  font-size: 17px;
}
</style>
