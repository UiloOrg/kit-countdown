# UCountdown Countdown

English | [简体中文](https://github.com/UiloOrg/kit-countdown/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Remaining time from a target timestamp with days/hours/minutes/seconds, format placeholders, custom interval, start/pause and a finish event.

- Category：Data Display
- Since：0.1.0
- Repository：[UiloOrg/kit-countdown](https://github.com/UiloOrg/kit-countdown)

## Install

```bash
pnpm add @uilo/kit-countdown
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

## Examples

- `BasicDemo.en-US.vue`: Countdown with days

## API

### Props

| Prop         | Type                       | Default      | Description                                             |
| ------------ | -------------------------- | ------------ | ------------------------------------------------------- |
| `target`     | `number \| Date \| string` | `—`          | Target time: millisecond timestamp, Date or ISO string. |
| `format?`    | `string`                   | `'HH:mm:ss'` | Format with DD/HH/mm/ss placeholders.                   |
| `interval?`  | `number`                   | `1000`       | Update interval in milliseconds.                        |
| `autoStart?` | `boolean`                  | `true`       | Whether to start automatically.                         |

### Events

| Event    | Payload                   | Description                              |
| -------- | ------------------------- | ---------------------------------------- |
| `change` | `[units: CountdownUnits]` | Emitted when the remaining time changes. |
| `finish` | `[]`                      | Emitted when the countdown finishes.     |

### Exposed API

| Method    | Type         | Description          |
| --------- | ------------ | -------------------- |
| `start`   | `() => void` | Start the countdown. |
| `pause`   | `() => void` | Pause the countdown. |
| `restart` | `() => void` | Reset and restart.   |

### Slots

| Slot      | Payload | Description                                   |
| --------- | ------- | --------------------------------------------- |
| `default` | —       | Custom display with remaining units in scope. |

### Type definitions

#### `CountdownUnits`

Countdown units.

| Field     | Type     | Default | Description                   |
| --------- | -------- | ------- | ----------------------------- |
| `days`    | `number` | `—`     | Days.                         |
| `hours`   | `number` | `—`     | Hours (0-23).                 |
| `minutes` | `number` | `—`     | Minutes (0-59).               |
| `seconds` | `number` | `—`     | Seconds (0-59).               |
| `total`   | `number` | `—`     | Total remaining milliseconds. |
