<script setup lang="ts">
import NumberFlow, { NumberFlowGroup } from '@number-flow/vue';

import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 3 * 86_400_000 + 8 * 3_600_000 + 26 * 60_000 + 45_000;
const format = { minimumIntegerDigits: 2, useGrouping: false };
</script>

<template>
  <div class="countdown-roll">
    <span class="countdown-roll__caption">Live starts in</span>
    <UCountdown :target="target" class="countdown-roll__timer">
      <template #default="{ days, hours, minutes, seconds }">
        <NumberFlowGroup>
          <span class="countdown-roll__row">
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="days" :format="format" />
              <span class="countdown-roll__label">Days</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="hours" :format="format" />
              <span class="countdown-roll__label">Hours</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="minutes" :format="format" />
              <span class="countdown-roll__label">Mins</span>
            </span>
            <span class="countdown-roll__colon">:</span>
            <span class="countdown-roll__unit">
              <NumberFlow class="countdown-roll__value" :value="seconds" :format="format" />
              <span class="countdown-roll__label">Secs</span>
            </span>
          </span>
        </NumberFlowGroup>
      </template>
    </UCountdown>
  </div>
</template>

<style scoped>
.countdown-roll {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}

.countdown-roll__caption {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}

.countdown-roll__timer {
  display: block;
  padding: var(--uilo-space-6);
  border: var(--uilo-size-1) solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-xl);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.countdown-roll__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-3);
}

.countdown-roll__unit {
  display: grid;
  justify-items: center;
  gap: var(--uilo-space-1);
  min-width: var(--uilo-space-12);
}

.countdown-roll__value {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-32);
  font-variant-numeric: tabular-nums;
  font-weight: var(--uilo-font-weight-semibold);
}

.countdown-roll__label {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.countdown-roll__colon {
  color: var(--uilo-color-text-muted);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-24);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
