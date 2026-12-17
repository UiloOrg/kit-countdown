<script setup lang="ts">
import { ref } from 'vue';

import { UCountdown } from '@uilo/kit-countdown';

const dateTarget = new Date(Date.now() + 5 * 60_000);
const stringTarget = new Date(Date.now() + 10 * 60_000).toISOString();
const elapsedTarget = Date.now() - 1_000;
const target = ref(Date.now() + 20_000);
const timer = ref<InstanceType<typeof UCountdown> | null>(null);
const finished = ref(false);

const onFinish = (): void => {
  finished.value = true;
};

const start = (): void => {
  timer.value?.start();
};

const pause = (): void => {
  timer.value?.pause();
};

const restart = (): void => {
  timer.value?.restart();
};

const retarget = (): void => {
  target.value = Date.now() + 30_000;
};
</script>

<template>
  <div class="countdown-coverage">
    <UCountdown id="countdown-date" :target="dateTarget" label="日期目标" />
    <UCountdown id="countdown-string" :target="stringTarget" label="字符串目标" />
    <UCountdown id="countdown-finish" :target="elapsedTarget" label="结束目标" @finish="onFinish" />
    <p id="countdown-finish-state">{{ finished ? 'finished' : 'pending' }}</p>
    <UCountdown
      id="countdown-manual"
      ref="timer"
      :target="target"
      :auto-start="false"
      label="手动目标"
    />
    <button id="countdown-start" type="button" @click="start">开始</button>
    <button id="countdown-pause" type="button" @click="pause">暂停</button>
    <button id="countdown-restart" type="button" @click="restart">重启</button>
    <button id="countdown-retarget" type="button" @click="retarget">改目标</button>
  </div>
</template>
