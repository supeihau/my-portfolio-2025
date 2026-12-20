<template>
  <div class="folders mt-6" role="group" aria-label="依分類篩選">
    <button
      v-for="f in folders"
      :key="f.id"
      type="button"
      class="folder position-relative d-block w-100 pt-4 text-left cursor-pointer"
      :class="[
        `category-${f.id}`,
        selected === f.id ? 'text-white' : 'text-brown',
      ]"
      :aria-pressed="selected === f.id"
      @click="selected = f.id"
    >
      <span class="ear position-absolute top-0 left-0" aria-hidden="true" />
      <span class="body position-relative d-flex flex-column justify-center">
        <span class="label font-weight-bold">{{ f.label }}</span>
        <span class="count mt-1">{{ count(f.id) }} 篇</span>
      </span>
    </button>
  </div>
</template>

<script setup lang="ts">
import {
  CATEGORIES,
  filterPosts,
  type FolderId,
  type Post,
} from "~/utils/posts";

const props = defineProps<{ posts: Post[] }>();
const selected = defineModel<FolderId>({ required: true });

const folders = [
  { id: "all" as const, label: "全部" },
  ...(["murmur", "dict", "talk"] as const).map((id) => ({
    id,
    ...CATEGORIES[id],
  })),
];
const count = (id: FolderId) => filterPosts(props.posts, id, "all").length;
</script>

<style scoped>
.folders {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}
.folder {
  font-family: inherit;
}
.ear {
  width: 34%;
  height: 20px;
  border-radius: 16px 0 0 0;
  background: var(--folder-color, var(--category-color));
}
/* 耳朵右側的斜邊：從耳朵頂端圓滑地斜下來接到本體（本體從 24px 處開始） */
.ear::after {
  content: "";
  position: absolute;
  top: 0;
  left: calc(100% - 1px); /* 重疊 1px，避免接縫 */
  width: 40px;
  height: 100%;
  background: inherit;
  clip-path: path("M0 0 H4 C10 0 13 2 16 6 L25 18 C28 22 31 24 38 24 H40 V30 H0 Z");
}
/* .body 要有 position-relative，本體才會蓋在耳朵上面 */
.body {
  height: 112px;
  padding: 20px 22px;
  border-radius: 0 16px 16px 16px;
  background: var(--folder-color, var(--category-color));
}
.label {
  font-size: 22px;
}
.count {
  font-size: 14px;
}
.folder[aria-pressed="true"] {
  --folder-color: var(--main-orange);
}
.folder[aria-pressed="true"] .body {
  box-shadow: var(--shadow-folder);
}
/* 小於 768px 固定兩個一排；高度、字級和間距依電腦版比例縮小 */
@media (max-width: 767.98px) {
  .folders {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .body {
    height: 88px;
    padding: 12px 16px;
  }
  .label {
    font-size: 18px;
  }
  .count {
    font-size: 13px;
  }
}
</style>
