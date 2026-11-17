# UCountdown Countdown

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Remaining time from a target timestamp with days/hours/minutes/seconds, format placeholders, custom interval, start/pause and a finish event.

- Category：Data Display
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-countdown
```

Import styles：

```ts
import '@uilo/kit-countdown/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UCountdown } from '@uilo/kit-countdown';

const target = Date.now() + 90_061_000;
</script>

<template>
  <div class="demo-countdown">
    <UCountdown :target="target" format="DD d HH:mm:ss" />
  </div>
</template>

<style scoped>
.demo-countdown {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
}
</style>
```

## API

### Props

| Prop         | Type      | Default      | Description                           |
| ------------ | --------- | ------------ | ------------------------------------- |
| `target`     | `number   | Date         | string`                               | `—` | Target time: millisecond timestamp, Date or ISO string. |
| `format?`    | `string`  | `'HH:mm:ss'` | Format with DD/HH/mm/ss placeholders. |
| `interval?`  | `number`  | `1000`       | Update interval in milliseconds.      |
| `autoStart?` | `boolean` | `true`       | Whether to start automatically.       |

### Events

| Event    | Payload                   | Description                              |
| -------- | ------------------------- | ---------------------------------------- |
| `change` | `[units: CountdownUnits]` | Emitted when the remaining time changes. |
| `finish` | `[]`                      | Emitted when the countdown finishes.     |

### Slots

| Slot      | Description                                   |
| --------- | --------------------------------------------- |
| `default` | Custom display with remaining units in scope. |

## Examples

- `BasicDemo.en-US.vue`: Countdown with days
