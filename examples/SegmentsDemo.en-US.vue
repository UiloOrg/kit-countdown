<script setup lang="ts">
import { UCountdown } from '@uilo/kit-countdown';

const WINDOW = 48 * 3_600_000;
const target = Date.now() + 26 * 3_600_000 + 18 * 60_000 + 42_000;

const pad = (value: number): string => String(value).padStart(2, '0');

const progressOf = (total: number): string =>
  `${Math.min(100, Math.max(0, (total / WINDOW) * 100)).toFixed(2)}%`;

const stateOf = (total: number): 'running' | 'ending' | 'finished' => {
  if (total <= 0) return 'finished';
  return total <= 10_000 ? 'ending' : 'running';
};

const stateLabel = (total: number): string =>
  ({ running: 'Running', ending: 'Ending soon', finished: 'Finished' })[stateOf(total)];
</script>

<template>
  <div class="countdown-showcase">
    <span class="countdown-showcase__caption">Time left for the event</span>
    <UCountdown :target="target" class="countdown-showcase__timer">
      <template #default="{ days, hours, minutes, seconds, total }">
        <span class="countdown-showcase__panel" :class="`is-${stateOf(total)}`">
          <span class="countdown-showcase__segments">
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(days) }}</span>
              <span class="countdown-showcase__label">Days</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(hours) }}</span>
              <span class="countdown-showcase__label">Hours</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(minutes) }}</span>
              <span class="countdown-showcase__label">Mins</span>
            </span>
            <span class="countdown-showcase__segment">
              <span class="countdown-showcase__value">{{ pad(seconds) }}</span>
              <span class="countdown-showcase__label">Secs</span>
            </span>
          </span>
          <span class="countdown-showcase__bar">
            <span class="countdown-showcase__bar-fill" :style="{ width: progressOf(total) }" />
          </span>
          <span class="countdown-showcase__status">
            <span class="countdown-showcase__dot" />
            {{ stateLabel(total) }}
          </span>
        </span>
      </template>
    </UCountdown>
  </div>
</template>

<style scoped>
.countdown-showcase {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.countdown-showcase__caption {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.countdown-showcase__timer {
  display: block;
}

.countdown-showcase__panel {
  display: grid;
  gap: var(--uilo-space-4);
  padding: var(--uilo-space-6);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.countdown-showcase__segments {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.countdown-showcase__segment {
  display: grid;
  flex: 1 1 0;
  justify-items: center;
  gap: var(--uilo-space-1);
  min-width: var(--uilo-space-16);
  padding: var(--uilo-space-3) var(--uilo-space-2);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-subtle);
}

.countdown-showcase__value {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-32);
  font-weight: var(--uilo-font-weight-semibold);
  font-variant-numeric: tabular-nums;
  line-height: var(--uilo-line-height-none);
}

.countdown-showcase__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.countdown-showcase__bar {
  display: block;
  overflow: hidden;
  height: var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
}

.countdown-showcase__bar-fill {
  display: block;
  height: 100%;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
}

.countdown-showcase__status {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.countdown-showcase__dot {
  width: var(--uilo-space-2);
  height: var(--uilo-space-2);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-action-primary);
}

.countdown-showcase__panel.is-ending .countdown-showcase__segment {
  border-color: var(--uilo-color-state-warning);
}

.countdown-showcase__panel.is-ending .countdown-showcase__value {
  color: var(--uilo-color-state-warning-fg);
}

.countdown-showcase__panel.is-ending .countdown-showcase__bar-fill,
.countdown-showcase__panel.is-ending .countdown-showcase__dot {
  background: var(--uilo-color-state-warning);
}

.countdown-showcase__panel.is-finished .countdown-showcase__value {
  color: var(--uilo-color-text-disabled);
}

.countdown-showcase__panel.is-finished .countdown-showcase__bar-fill,
.countdown-showcase__panel.is-finished .countdown-showcase__dot {
  background: var(--uilo-color-state-danger);
}
</style>
