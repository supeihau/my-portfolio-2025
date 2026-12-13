<template>
  <section class="practice position-relative text-brown" aria-label="實際練習">
    <div class="tape" aria-hidden="true" />
    <div class="holes" aria-hidden="true" />
    <MDCSlot />
  </section>
</template>

<script setup lang="ts">
// 實際練習（活頁紙）：::practice 裡可以寫一般 Markdown（清單、粗體、巢狀清單）
</script>

<style scoped>
.practice {
  margin: 40px 0;
  padding: 24px 32px 24px 48px;
  isolation: isolate; /* 讓紙張的 z-index: -1 停在卡片內，不會跑到文章背景後面 */
}
/* 只有紙張傾斜，文字保持水平 */
.practice::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--white);
  box-shadow: var(--shadow-paper);
  transform: rotate(-0.6deg);
}
.tape {
  position: absolute;
  top: -10px;
  right: 40px;
  width: 88px;
  height: 26px;
  background: var(--color-mustard);
  opacity: 0.85;
  transform: rotate(3deg);
}
.holes {
  position: absolute;
  top: 32px;
  bottom: 32px;
  left: 16px;
  width: 16px;
  /* 約每 40px 一個洞，space 讓洞平均分布、不會被切掉；和文字行數無關 */
  background: radial-gradient(circle, var(--color-bg) 6px, var(--color-cover-line) 7px, transparent 8px) 0 0 / 16px 40px space;
}
/* 字級、行高沿用文章內文；只拿掉最後一段的下方間距，上下留白才會一致 */
section.practice :deep(:is(p, ul, ol):last-child) {
  margin-bottom: 0;
}
</style>
