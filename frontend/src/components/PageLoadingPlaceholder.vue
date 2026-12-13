<template>
  <div class="placeholder-wrap card border-0 shadow-sm">
    <div class="card-body">
      <div class="placeholder-title skeleton-line mb-3"></div>
      <template v-if="variant === 'table'">
        <div class="skeleton-line mb-2" style="height: 14px; width: 95%;"></div>
        <div v-for="i in rows" :key="`table-${i}`" class="skeleton-line mb-2"></div>
      </template>
      <template v-else-if="variant === 'cards'">
        <div class="row g-3">
          <div v-for="i in rows" :key="`card-${i}`" class="col-12 col-md-6">
            <div class="skeleton-box"></div>
          </div>
        </div>
      </template>
      <template v-else>
        <div v-for="i in rows" :key="`line-${i}`" class="skeleton-line mb-2"></div>
      </template>
    </div>
  </div>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'table' }, // table | cards | lines
  rows: { type: Number, default: 6 },
})
</script>

<style scoped>
.placeholder-title {
  width: 32%;
  height: 20px;
}

.skeleton-line,
.skeleton-box {
  background: var(--ui-surface-soft);
  border-radius: var(--ui-radius-sm);
  animation: skeletonPulse 1.4s ease-in-out infinite;
}

.skeleton-line {
  height: 12px;
  width: 100%;
}

.skeleton-box {
  height: 74px;
}

/* 플랫 스켈레톤: 그라데이션 시머 대신 단색 펄스 */
@keyframes skeletonPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-line,
  .skeleton-box {
    animation: none;
  }
}
</style>
