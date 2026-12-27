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
import {
  BLOG_DESCRIPTION,
  BLOG_TITLE,
  CATEGORIES,
  SITE_URL,
  filterPosts,
  postYears,
  type FolderId,
  type Post,
} from "~/utils/posts";

// 文章改從 Markdown 讀取
const { data } = await useAsyncData("blog-posts", () =>
  queryCollection("blog")
    .select("path", "title", "date", "type", "tags", "summary")
    .order("date", "DESC")
    .all(),
);

// 欄位檢查:逐篇檢查 type、date、tags、summary
const posts: Post[] = (data.value ?? []).map(({ path, ...rest }) => {
  // Content 3.7 不會用 schema 擋錯，在這裡檢查；列表頁會讀全部文章，所以每篇都會檢查到
  const bad = [
    !(rest.type in CATEGORIES) && "type",
    !/^\d{4}-\d{2}-\d{2}$/.test(rest.date) && "date",
    !Array.isArray(rest.tags) && "tags",
    !rest.summary && "summary",
  ].filter(Boolean);
  if (bad.length) {
    const message = `content${path}.md 的欄位有誤：${bad.join("、")}（寫法見 doc/WRITING.md）`;
    console.error(message); // 建置紀錄只會顯示 500，訊息要自己印出來
    throw createError({ statusCode: 500, message, fatal: true });
  }
  return { ...rest, id: path.split("/").pop()! };
});

// 列表頁自己的 SEO 資訊，蓋過 nuxt.config.ts 裡作品集首頁的設定
useHead({
  title: `所有文章｜${BLOG_TITLE}`,
  link: [
    { rel: "canonical", href: `${SITE_URL}/blog` },
    { rel: "alternate", type: "application/rss+xml", title: BLOG_TITLE, href: `${SITE_URL}/rss.xml` },
  ],
});
useSeoMeta({
  description: BLOG_DESCRIPTION,
  ogTitle: BLOG_TITLE,
  ogDescription: BLOG_DESCRIPTION,
  ogType: "website",
  ogUrl: `${SITE_URL}/blog`,
});

const folder = ref<FolderId>("all");
const year = ref("all");

const years = [
  { id: "all", label: "全部年份" },
  ...postYears(posts).map((id) => ({ id, label: id })),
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
