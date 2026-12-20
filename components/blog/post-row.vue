<template>
  <article class="row position-relative d-flex ga-4 ga-sm-8 py-7">
    <time
      class="date d-flex flex-column flex-0-0 font-weight-bold"
      :datetime="post.date"
    >
      <span>{{ parts[1] }}</span>
      <span>{{ parts[2] }}</span>
    </time>
    <div class="main flex-1-1-0">
      <div class="meta d-flex flex-wrap align-center mb-3">
        <span
          class="category font-weight-bold"
          :class="`category-${post.type}`"
          >{{ CATEGORIES[post.type].label }}</span
        >
        <span class="info">{{ parts[0] }}</span>
      </div>
      <h2 class="title font-weight-bold">
        <NuxtLink
          :to="`/blog/${post.id}`"
          class="title-link text-brown text-decoration-none"
          >{{ post.title }}</NuxtLink
        >
      </h2>
      <p class="summary">{{ post.summary }}</p>
      <ul class="tags d-flex flex-wrap ga-2" aria-label="標籤">
        <li
          v-for="tag in post.tags"
          :key="tag"
          class="rounded-pill bg-white text-brown"
        >
          # {{ tag }}
        </li>
      </ul>
    </div>
  </article>
</template>

<script setup lang="ts">
import { CATEGORIES, type Post } from "~/utils/posts";

const props = defineProps<{ post: Post }>();
// 直接切字串，避免時區讓日期差一天
const parts = computed(() => props.post.date.split("-"));
</script>

<style scoped>
.row {
  border-bottom: 1.5px solid var(--color-divider);
}
.date {
  width: 76px;
  font-size: 44px;
  line-height: 1.15;
}
.main {
  min-width: 0;
}
.meta {
  gap: 10px;
}
.category {
  padding: 3px 10px;
  border-radius: 6px;
  background: var(--category-color);
  font-size: 13px;
}
.info {
  font-size: 13px;
  color: var(--color-ink-muted);
}
.title {
  font-size: 26px;
  line-height: 1.4;
}
/* 標題連結的點擊範圍撐滿整列；連結文字仍是標題，螢幕報讀器不會把整列內容念成連結 */
.title-link::after {
  content: "";
  position: absolute;
  inset: 0;
}
.row:hover .title-link {
  color: var(--color-accent-hover) !important; /* 蓋過 text-brown 的 !important */
}
.summary {
  margin-top: 8px;
  font-size: 16px;
  line-height: 1.75;
  color: var(--color-ink-soft);
}
.tags {
  margin-top: 8px;
  list-style: none;
}
.tags li {
  padding: 6px 14px;
  font-size: 14px;
  line-height: 20px;
}
@media (max-width: 599.98px) {
  .date {
    width: 52px;
    font-size: 32px;
  }
  .title {
    font-size: 22px;
  }
}
</style>
