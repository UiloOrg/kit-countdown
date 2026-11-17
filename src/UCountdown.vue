<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import type { CountdownUnits, Emits, Props, Slots } from './countdown.types';

const props = withDefaults(defineProps<Props>(), {
  format: 'HH:mm:ss',
  interval: 1000,
  autoStart: true,
});
const emit = defineEmits<Emits>();
defineSlots<Slots>();

const targetMs = computed(() => {
  const value = props.target;
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'number') return value;
  return new Date(value).getTime();
});

const remaining = ref(0);
let timer: ReturnType<typeof setTimeout> | null = null;
let running = false;

const pad = (value: number): string => String(value).padStart(2, '0');

const units = computed<CountdownUnits>(() => {
  const total = Math.max(0, remaining.value);
  return {
    days: Math.floor(total / 86_400_000),
    hours: Math.floor(total / 3_600_000) % 24,
    minutes: Math.floor(total / 60_000) % 60,
    seconds: Math.floor(total / 1000) % 60,
    total,
  };
});

const text = computed(() =>
  props.format
    .replace('DD', pad(units.value.days))
    .replace('HH', pad(units.value.hours))
    .replace('mm', pad(units.value.minutes))
    .replace('ss', pad(units.value.seconds)),
);

const clearTimer = (): void => {
  if (timer) clearTimeout(timer);
  timer = null;
};

const tick = (): void => {
  remaining.value = Math.max(0, targetMs.value - Date.now());
  emit('change', units.value);
  if (remaining.value <= 0) {
    running = false;
    clearTimer();
    emit('finish');
    return;
  }
  if (running) timer = setTimeout(tick, Math.max(0, props.interval));
};

const start = (): void => {
  if (running) return;
  running = true;
  tick();
};

const pause = (): void => {
  running = false;
  clearTimer();
};

const restart = (): void => {
  pause();
  start();
};

watch(
  () => props.target,
  () => {
    if (running) tick();
  },
);

onMounted(() => {
  if (props.autoStart) start();
});

onBeforeUnmount(pause);

defineExpose({ start, pause, restart });
</script>

<template>
  <span class="u-countdown" role="timer" aria-live="off">
    <slot v-bind="units">{{ text }}</slot>
  </span>
</template>

<style scoped>
.u-countdown {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-variant-numeric: tabular-nums;
}
</style>
