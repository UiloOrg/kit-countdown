<script lang="ts">
/** 倒计时单位。
 * @en Countdown units. */
export interface CountdownUnits {
  /** 天数。
   * @en Days. */
  days: number;
  /** 小时数（0-23）。
   * @en Hours (0-23). */
  hours: number;
  /** 分钟数（0-59）。
   * @en Minutes (0-59). */
  minutes: number;
  /** 秒数（0-59）。
   * @en Seconds (0-59). */
  seconds: number;
  /** 剩余毫秒总数。
   * @en Total remaining milliseconds. */
  total: number;
}

/** 倒计时属性。
 * @en Countdown props. */
export interface Props {
  /** 目标时间：毫秒时间戳、Date 或 ISO 字符串。
   * @en Target time: millisecond timestamp, Date or ISO string. */
  target: number | Date | string;
  /**
   * 展示格式，支持 DD/HH/mm/ss 占位。
   * @default 'HH:mm:ss'
   * @en Format with DD/HH/mm/ss placeholders.
   */
  format?: string;
  /**
   * 更新间隔（毫秒）。
   * @default 1000
   * @en Update interval in milliseconds.
   */
  interval?: number;
  /**
   * 是否自动开始。
   * @default true
   * @en Whether to start automatically.
   */
  autoStart?: boolean;
  /**
   * 是否从目标时间正向计时。
   * @default false
   * @en Whether to count up from the target time.
   */
  countup?: boolean;
  /**
   * 计时器可访问名称。
   * @en Accessible name for the timer.
   */
  label?: string;
  /**
   * 屏幕阅读器播报策略。
   * @default 'off'
   * @en Screen reader announcement policy.
   */
  live?: 'off' | 'polite' | 'assertive';
}

/** 倒计时事件。
 * @en Countdown events. */
export interface Emits {
  /** 剩余时间变化。
   * @en Emitted when the remaining time changes. */
  change: [units: CountdownUnits];
  /** 倒计时结束。
   * @en Emitted when the countdown finishes. */
  finish: [];
}

/** 倒计时插槽。
 * @en Countdown slots. */
export interface Slots {
  /** 自定义展示，scope 为剩余单位。
   * @en Custom display with remaining units in scope. */
  default?: (scope: CountdownUnits) => unknown;
  /** 前缀内容。
   * @en Prefix content. */
  prefix?: () => unknown;
  /** 后缀内容。
   * @en Suffix content. */
  suffix?: () => unknown;
}

/** 倒计时暴露。
 * @en Countdown expose. */
export interface Expose {
  /** 开始倒计时。
   * @en Start the countdown. */
  start: () => void;
  /** 暂停倒计时。
   * @en Pause the countdown. */
  pause: () => void;
  /** 重置并重新开始。
   * @en Reset and restart. */
  restart: () => void;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  format: 'HH:mm:ss',
  interval: 1000,
  autoStart: true,
  countup: false,
  label: '',
  live: 'off',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UCountdown', rawProps);
defineSlots<Slots>();

const targetMs = computed(() => {
  const value = props.target;
  const parsed =
    value instanceof Date
      ? value.getTime()
      : typeof value === 'number'
        ? value
        : new Date(value).getTime();
  return Number.isFinite(parsed) ? parsed : Date.now();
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
  const now = Date.now();
  remaining.value = props.countup
    ? Math.max(0, now - targetMs.value)
    : Math.max(0, targetMs.value - now);
  emit('change', units.value);
  if (!props.countup && remaining.value <= 0) {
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
  <span
    class="u-countdown"
    role="timer"
    :aria-live="live"
    v-bind="label ? { 'aria-label': label } : {}"
  >
    <span v-if="$slots.prefix" class="u-countdown__affix"><slot name="prefix" /></span>
    <slot v-bind="units">{{ text }}</slot>
    <span v-if="$slots.suffix" class="u-countdown__affix"><slot name="suffix" /></span>
  </span>
</template>

<style scoped>
.u-countdown {
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  font-variant-numeric: tabular-nums;
}

.u-countdown__affix {
  margin: 0 var(--uilo-space-1);
}
</style>
