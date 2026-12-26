<template>
  <mark class="hl font-weight-bold" :class="`hl-${name}`"><slot /></mark>
</template>

<script setup lang="ts">
import type { PostType } from "~/utils/posts";

// 螢光筆粗體：句子中間用 :highlight[文字]，整段用 > 或 ::quote（quote.vue 也用這個元件）
// 顏色預設跟文章分類，可用 color 指定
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
.hl {
  padding: 0 6px;
  color: inherit; /* 蓋掉 <mark> 預設的黑字 */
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
