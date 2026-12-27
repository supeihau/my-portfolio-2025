<template>
  <div class="article-page text-brown">
    <BlogHeader back-to="/blog" back-label="回到所有文章" />
    <div class="cover" aria-hidden="true" />

    <main class="main px-7 px-md-12 custom-px-lg">
      <article class="article">
        <time class="date d-block" :datetime="post.date">{{ shortDate }}</time>
        <h1 class="heading font-weight-bold">{{ post.title }}</h1>
        <div class="meta d-flex flex-wrap align-center justify-space-between">
          <!-- ponytail: 標籤頁還沒做，先只顯示文字 -->
          <ul class="tags d-flex flex-wrap" aria-label="標籤">
            <li
              v-for="tag in post.tags"
              :key="tag"
              class="tag rounded-pill bg-white text-brown"
            >
              # {{ tag }}
            </li>
          </ul>
          <ShareButtons :title="post.title" />
        </div>

        <ContentRenderer :value="post" class="body" />
      </article>
    </main>
  </div>
</template>

<script setup lang="ts">
import BlogHeader from "~/components/blog/blog-header.vue";
import ShareButtons from "~/components/blog/share-buttons.vue";
import { BLOG_TITLE, SITE_URL } from "~/utils/posts";

const id = useRoute().params.id as string;
const { data } = await useAsyncData(`blog-${id}`, () =>
  queryCollection("blog").path(`/blog/${id}`).first(),
);
if (!data.value)
  throw createError({ statusCode: 404, statusMessage: "找不到這篇文章", fatal: true });
const post = data.value;
provide("postType", post.type); // Quote 依文章分類決定螢光筆顏色

// 每篇文章自己的 SEO 資訊，蓋過 nuxt.config.ts 裡作品集首頁的設定
const url = `${SITE_URL}/blog/${id}`;
// 結構化資料：告訴 Google、AI 搜尋這是一篇文章、誰寫的、什麼時候寫的
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.summary,
  datePublished: post.date,
  inLanguage: "zh-Hant",
  keywords: post.tags.join(", "),
  url,
  mainEntityOfPage: url,
  author: { "@type": "Person", name: "蘇姵華", alternateName: "Selina", url: `${SITE_URL}/` },
  isPartOf: { "@type": "Blog", name: BLOG_TITLE, url: `${SITE_URL}/blog` },
};
useHead({
  title: `${post.title}｜${BLOG_TITLE}`,
  link: [{ rel: "canonical", href: url }],
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(jsonLd) }],
});
useSeoMeta({
  description: post.summary,
  ogTitle: post.title,
  ogDescription: post.summary,
  ogType: "article",
  ogUrl: url,
  articlePublishedTime: post.date,
});

// 2026-11-22 → 26/11/22
const shortDate = post.date.slice(2).replaceAll("-", "/");
</script>

<style scoped>
.article-page {
  min-height: 100vh;
  background: var(--color-bg);
  font-family: Roboto, "Noto Sans TC", sans-serif;
  line-height: normal;
}
.cover {
  height: 190px;
  margin-top: -28px; /* 疊進 header 圓角下方 */
  background-color: var(--color-cover);
  background-image:
    linear-gradient(var(--color-cover-line) 1.5px, transparent 1.5px),
    linear-gradient(90deg, var(--color-cover-line) 1.5px, transparent 1.5px);
  background-size: 22px 22px;
  background-repeat: repeat; /* Vuetify 全域把背景設成 no-repeat */
}
.main {
  padding-top: 56px;
  padding-bottom: 112px;
}

.date {
  font-size: 16px;
  letter-spacing: 0.5px;
}
.heading {
  margin-top: 10px;
  font-size: 32px;
  line-height: 1.4;
}
.meta {
  margin-top: 16px;
  gap: 16px;
}
.tags {
  gap: 10px;
  list-style: none;
}
.tag {
  padding: 6px 14px;
  font-size: 14px;
  line-height: 20px;
}

/* 以下是 Markdown 內文的樣式（Vuetify 會清掉預設間距，要自己補） */
.body {
  margin-top: 32px;
}
.body :deep(h2) {
  margin: 48px 0 18px;
  font-size: 22px;
  font-weight: 700;
  color: var(--main-orange);
}
.body :deep(h3) {
  margin: 32px 0 14px; /* 設計稿沒有 H3 間距，先取 H2 和段落之間的值 */
  font-size: 18px;
  font-weight: 700;
}
.body :deep(p),
.body :deep(ul),
.body :deep(ol) {
  margin: 0 0 22px;
  font-size: 17px;
  line-height: 1.9;
}
.body :deep(ul),
.body :deep(ol) {
  padding-left: 1.5em;
}
/* md 檔裡的換行照樣顯示（一般 Markdown 會把單一換行併成同一行） */
.body :deep(p) {
  white-space: pre-line;
}
.body :deep(a) {
  color: var(--main-orange);
}
.body :deep(a:hover) {
  color: var(--color-accent-hover);
}
/* Markdown 標題會自動包一層錨點連結，維持標題原本的顏色 */
.body :deep(:is(h2, h3) a) {
  color: inherit;
  text-decoration: none;
}
.body :deep(img) {
  max-width: 100%;
  height: auto;
}
</style>
