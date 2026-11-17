<script setup lang="ts">
import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 90_061_000;
</script>

<template>
  <div class="demo-countdown">
    <UCountdown :target="target" format="DD 天 HH:mm:ss" />
  </div>
</template>

<style scoped>
.demo-countdown {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
}
</style>
