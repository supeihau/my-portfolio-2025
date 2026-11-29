<template>
  <header class="header">
    <nav
      class="nav d-flex align-center ga-3 px-7 px-md-12 custom-px-lg"
      aria-label="主選單"
    >
      <NuxtLink
        to="/"
        class="back d-flex align-center justify-center text-brown"
        aria-label="回到作品集"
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

<style scoped>
.header {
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
