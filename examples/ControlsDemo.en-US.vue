<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { computed, ref } from 'vue';

import { UCountdown } from '@uilo/kit-countdown';

const DURATION = 20_000;

const target = ref(Date.now() + DURATION);
const remaining = ref(DURATION);
const status = ref<'running' | 'paused' | 'finished'>('running');
const timer = ref<InstanceType<typeof UCountdown> | null>(null);

const STATUS_LABELS = { running: 'Running', paused: 'Paused', finished: 'Finished' };
const statusLabel = computed(() => STATUS_LABELS[status.value]);
const progress = computed(() => Math.min(100, Math.max(0, (remaining.value / DURATION) * 100)));

const onChange = ({ total }: { total: number }): void => {
  if (status.value === 'running') remaining.value = total;
};

const onFinish = (): void => {
  status.value = 'finished';
  remaining.value = 0;
};

const pause = (): void => {
  timer.value?.pause();
  status.value = 'paused';
};

const resume = (): void => {
  timer.value?.start();
  status.value = 'running';
};

const replay = (): void => {
  target.value = Date.now() + DURATION;
  remaining.value = DURATION;
  status.value = 'running';
  timer.value?.restart();
};
</script>

<template>
  <div class="countdown-controls">
    <div class="countdown-controls__head">
      <span class="countdown-controls__badge" :class="`is-${status}`">
        <span class="countdown-controls__dot" />
        {{ statusLabel }}
      </span>
      <UCountdown
        ref="timer"
        class="countdown-controls__time"
        :target="target"
        format="HH:mm:ss"
        @change="onChange"
        @finish="onFinish"
      />
    </div>
    <div
      class="countdown-controls__progress"
      role="progressbar"
      :aria-valuenow="Math.round(progress)"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <span class="countdown-controls__fill" :style="{ width: `${progress}%` }" />
    </div>
    <div class="countdown-controls__actions">
      <UButton size="sm" variant="secondary" :disabled="status !== 'running'" @click="pause">
        Pause
      </UButton>
      <UButton size="sm" variant="secondary" :disabled="status !== 'paused'" @click="resume">
        Resume
      </UButton>
      <UButton size="sm" variant="primary" @click="replay">Restart</UButton>
    </div>
  </div>
</template>

<style scoped>
.countdown-controls {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: min(100%, var(--uilo-size-360));
  padding: var(--uilo-space-6);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.countdown-controls__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--uilo-space-3);
}

.countdown-controls__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-1) var(--uilo-space-3);
  border-radius: var(--uilo-radius-full);
  font-size: var(--uilo-font-size-12);
}

.countdown-controls__dot {
  width: var(--uilo-space-2);
  height: var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: currentcolor;
}

.countdown-controls__badge.is-running {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
}

.countdown-controls__badge.is-paused {
  background: var(--uilo-color-state-warning-bg);
  color: var(--uilo-color-state-warning-fg);
}

.countdown-controls__badge.is-finished {
  background: var(--uilo-color-state-danger-bg);
  color: var(--uilo-color-state-danger-fg);
}

.countdown-controls__time {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-semibold);
  font-variant-numeric: tabular-nums;
}

.countdown-controls__progress {
  overflow: hidden;
  height: var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
}

.countdown-controls__fill {
  display: block;
  height: 100%;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
}

.countdown-controls__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
