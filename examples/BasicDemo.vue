<script setup lang="ts">
import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 90_061_000;
const startedAt = Date.now() - 65_000;
</script>

<template>
  <div class="example-stack">
    <section class="demo-item">
      <h3 class="demo-item__title">倒计时</h3>
      <UCountdown :target="target" format="DD 天 HH:mm:ss" label="活动倒计时" live="polite">
        <template #prefix>剩余</template>
        <template #suffix>结束</template>
      </UCountdown>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">正计时</h3>
      <UCountdown :target="startedAt" countup format="HH:mm:ss" label="已运行时间" />
    </section>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-6);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.u-countdown {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
}
</style>
