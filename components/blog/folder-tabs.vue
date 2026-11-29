<template>
  <div class="folders mt-9 ga-7" role="group" aria-label="依分類篩選">
    <button
      v-for="f in folders"
      :key="f.id"
      type="button"
      class="folder position-relative d-block w-100 pt-6 text-left cursor-pointer"
      :class="[
        `category-${f.id}`,
        selected === f.id ? 'text-white' : 'text-brown',
      ]"
      :aria-pressed="selected === f.id"
      @click="selected = f.id"
    >
      <span class="ear position-absolute top-0 left-0" aria-hidden="true" />
      <span class="body position-relative d-flex flex-column justify-end">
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
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
.folder {
  font-family: inherit;
}
.ear {
  width: 42%;
  height: 30px;
  border-radius: 14px 14px 0 0;
  background: var(--folder-color, var(--category-color));
}
/* .body 要有 position-relative，本體才會蓋在耳朵上面 */
.body {
  height: 150px;
  padding: 20px 22px;
  border-radius: 0 18px 18px 18px;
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
</style>
