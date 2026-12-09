<template>
  <blockquote class="quote font-weight-bold">
    <!-- unwrap="p"：Markdown 會把引言包成段落，拆掉後螢光筆才能逐行畫 -->
    <span class="hl" :class="`hl-${name}`"><MDCSlot unwrap="p" /></span>
  </blockquote>
</template>

<script setup lang="ts">
import type { PostType } from "~/utils/posts";

// Markdown 的 > 和 ::quote 都會用這個元件；顏色預設跟文章分類，可用 color 指定
const props = defineProps<{ color?: string }>();
const BY_TYPE = { talk: "mustard", dict: "dict", murmur: "murmur" } as const;
const type = inject<PostType>("postType", "talk");
const name = computed(() =>
  Object.values(BY_TYPE).includes(props.color as never)
    ? props.color
    : BY_TYPE[type],
);
</script>

<style scoped>
.quote {
  margin: 24px 0;
  font-size: 20px;
  line-height: 2;
}
.hl {
  padding: 0 6px;
  background: linear-gradient(
    transparent 52%,
    var(--hl) 52%,
    var(--hl) 92%,
    transparent 92%
  );
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone; /* 換行時每一行都畫 */
}
.hl-mustard {
  --hl: var(--color-mustard);
}
.hl-dict {
  --hl: var(--color-dict);
}
.hl-murmur {
  --hl: var(--color-murmur);
}
</style>
