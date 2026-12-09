<template>
  <div class="d-flex align-center ga-2" role="group" aria-label="分享這一頁">
    <!-- ponytail: 下載分享卡延後，先做這三個 -->
    <button
      type="button"
      class="share"
      :aria-label="copied ? '已複製連結' : '複製連結'"
      :title="copied ? '已複製連結' : '複製連結'"
      @click="copy"
    >
      <svg v-bind="icon">
        <path v-if="copied" d="M5 12.5l4.5 4.5L19 7.5" />
        <template v-else>
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
          <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        </template>
      </svg>
    </button>
    <!-- <button
      type="button"
      class="share"
      aria-label="分享到 Threads"
      title="分享到 Threads"
      @click="open(`https://www.threads.net/intent/post?text=${encodeURIComponent(`${title} ${pageUrl()}`)}`)"
    >
      <svg v-bind="icon">
        <path d="M16.5 11.2c-.3-2.6-2-3.9-4.3-3.9-2 0-3.4 1-4 2.4" />
        <path d="M16.6 11.5c-2.7-.6-6.6-.4-6.6 2.2 0 1.4 1.3 2.2 2.8 2.1 2.4-.1 3.9-1.8 3.9-5.1" />
        <path d="M19 8.5C17.8 5.2 15.2 3.5 12 3.5 7.2 3.5 4.5 7 4.5 12s2.7 8.5 7.5 8.5c3.8 0 6.5-2 7-5" />
      </svg>
    </button> -->
    <!-- <button
      type="button"
      class="share"
      aria-label="分享到 LinkedIn"
      title="分享到 LinkedIn"
      @click="open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl())}`)"
    >
      <svg v-bind="icon">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6s2.2.9 2.2 2.6V16" />
      </svg>
    </button> -->
    <!-- 螢幕報讀器會念出複製結果 -->
    <span class="d-sr-only" role="status">{{ status }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string }>();

const icon = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
  "aria-hidden": "true",
} as const; // 讓 "round" 維持字面值，符合 SVG 屬性的型別

// 網域還沒定，網址在點擊時才從瀏覽器取得，不在建置時寫死
const pageUrl = () => location.href;
const open = (url: string) => window.open(url, "_blank", "noopener");

const copied = ref(false);
const status = ref("");
async function copy() {
  try {
    await navigator.clipboard.writeText(pageUrl());
    copied.value = true;
    status.value = "已複製連結";
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    status.value = "複製失敗，請直接複製網址列";
  }
}
</script>

<style scoped>
.share {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--white);
  color: var(--brown);
  cursor: pointer;
}
</style>
