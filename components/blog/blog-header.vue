<template>
  <header class="header">
    <nav
      class="nav d-flex align-center ga-3 px-7 px-md-12 custom-px-lg"
      aria-label="主選單"
    >
      <NuxtLink
        :to="backTo"
        class="back d-flex align-center justify-center text-brown"
        :aria-label="backLabel"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.4"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      </NuxtLink>
      <NuxtLink
        to="/blog"
        class="title font-weight-bold text-decoration-none text-brown"
        >Selina’s Blog</NuxtLink
      >
    </nav>
  </header>
</template>

<script setup lang="ts">
// 列表頁返回作品集，文章頁返回列表
withDefaults(defineProps<{ backTo?: string; backLabel?: string }>(), {
  backTo: "/",
  backLabel: "回到作品集",
});

// 部落格每頁都有這個 header，字體跟著它載入，不用每頁各寫一次
useHead({
  link: [
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&family=LXGW+WenKai+TC:wght@400;700&family=Noto+Sans+TC:wght@400;500;700;900&display=swap",
    },
  ],
});
</script>

<style scoped>
.header {
  position: relative; /* 文章頁的格子紙封面會往上疊 28px，header 要在它上面 */
  z-index: 2;
  background: var(--color-mustard);
  border-radius: 0 0 28px 28px;
}
.nav {
  padding-block: 14px;
}
.back {
  width: 44px;
  height: 44px;
}
.title {
  font-size: 20px;
}
</style>
