<template>
  <div class="blog bg-light-yellow text-brown">
    <BlogHeader />

    <main class="container pt-12 px-7 px-md-12 custom-px-lg">
      <h1 class="heading font-weight-bold">所有文章</h1>

      <FolderTabs v-model="folder" :posts="posts" />

      <div
        class="years d-flex flex-wrap align-center mt-9"
        role="group"
        aria-label="依年份回顧"
      >
        <span class="hint mr-1">翻回去看看</span>
        <button
          v-for="y in years"
          :key="y.id"
          type="button"
          class="year rounded-pill font-weight-bold cursor-pointer"
          :class="year === y.id ? 'bg-brown text-white' : 'bg-white text-brown'"
          :aria-pressed="year === y.id"
          @click="year = y.id"
        >
          {{ y.label }}
        </button>
      </div>

      <div class="mt-4">
        <p v-if="!visible.length" class="empty py-10" role="status">
          這個資料夾裡還沒有符合的文章。
        </p>
        <PostRow v-for="post in visible" :key="post.id" :post="post" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import BlogHeader from "~/components/blog/blog-header.vue";
import FolderTabs from "~/components/blog/folder-tabs.vue";
import PostRow from "~/components/blog/post-row.vue";
import { posts } from "~/data/posts";
import { filterPosts, postYears, type FolderId } from "~/utils/posts";

useHead({
  title: "所有文章｜Selina’s Blog",
  link: [
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=LXGW+WenKai+TC:wght@400;700&family=Noto+Sans+TC:wght@400;500;700;900&display=swap",
    },
  ],
});

const folder = ref<FolderId>("all");
const year = ref("all");

const lastYear = String(new Date().getFullYear() - 1);
const years = [
  { id: "all", label: "全部年份" },
  ...postYears(posts).map((id) => ({
    id,
    label: id === lastYear ? `${id}` : id,
  })),
];
const visible = computed(() => filterPosts(posts, folder.value, year.value));
</script>

<style scoped>
.blog {
  min-height: 100vh;
  background-image:
    linear-gradient(var(--color-grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-grid-line) 1px, transparent 1px);
  background-size: 28px 28px;
  background-repeat: repeat; /* Vuetify 全域把背景設成 no-repeat */
  font-family: Roboto, "Noto Sans TC", sans-serif;
  line-height: normal;
}
.container {
  padding-bottom: 72px;
}
.heading {
  font-size: 36px;
}
.years {
  gap: 10px;
}
.hint {
  font-size: 18px;
}
.year {
  min-height: 44px;
  padding: 0 18px;
  border: 2px solid var(--brown);
  font-family: inherit;
  font-size: 15px;
}
.empty {
  font-size: 17px;
  color: var(--color-ink-soft);
}
</style>
