<template>
  <div role="separator" class="divider">
    <div v-if="variant === 'dotted'" class="dots" />
    <svg
      v-else
      :width="variant === 'short' ? 140 : '100%'"
      height="24"
      viewBox="0 0 800 24"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      class="d-block text-main-orange"
      aria-hidden="true"
    >
      <path
        d="M6 16C40 4 80 6 120 12s70 10 110 2 70-10 120-6 60 12 110 10 80-12 120-10 60 10 100 8 50-6 90-4"
      />
    </svg>
  </div>
</template>

<script setup lang="ts">
// Markdown 的 --- 是波浪線；::divider{variant="dotted"} 點點線、variant="short" 短波浪
withDefaults(defineProps<{ variant?: "wave" | "dotted" | "short" }>(), {
  variant: "wave",
});
</script>

<style scoped>
.divider {
  margin: 48px 0;
}
.dots {
  border-top: 3px dotted var(--main-orange);
}
</style>
