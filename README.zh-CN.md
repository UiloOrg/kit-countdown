# UCountdown 倒计时

[English](https://github.com/UiloOrg/kit-countdown/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

按目标时间计算剩余时间，支持天数/时分秒、格式占位、自定义间隔、开始/暂停/继续与结束事件。

- 分类：数据展示
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-countdown](https://github.com/UiloOrg/kit-countdown)

## 安装

```bash
pnpm add @uilo/kit-countdown
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法

## API

### 属性

| 属性         | 类型                       | 默认值       | 说明                                       |
| ------------ | -------------------------- | ------------ | ------------------------------------------ |
| `target`     | `number \| Date \| string` | `—`          | 目标时间：毫秒时间戳、Date 或 ISO 字符串。 |
| `format?`    | `string`                   | `'HH:mm:ss'` | 展示格式，支持 DD/HH/mm/ss 占位。          |
| `interval?`  | `number`                   | `1000`       | 更新间隔（毫秒）。                         |
| `autoStart?` | `boolean`                  | `true`       | 是否自动开始。                             |

### 事件

| 事件     | 参数                      | 说明           |
| -------- | ------------------------- | -------------- |
| `change` | `[units: CountdownUnits]` | 剩余时间变化。 |
| `finish` | `[]`                      | 倒计时结束。   |

### 实例方法

| 方法      | 类型         | 说明             |
| --------- | ------------ | ---------------- |
| `start`   | `() => void` | 开始倒计时。     |
| `pause`   | `() => void` | 暂停倒计时。     |
| `restart` | `() => void` | 重置并重新开始。 |

### 插槽

| 插槽      | 参数 | 说明                           |
| --------- | ---- | ------------------------------ |
| `default` | —    | 自定义展示，scope 为剩余单位。 |

### 类型定义

#### `CountdownUnits`

倒计时单位。

| 字段      | 类型     | 默认值 | 说明             |
| --------- | -------- | ------ | ---------------- |
| `days`    | `number` | `—`    | 天数。           |
| `hours`   | `number` | `—`    | 小时数（0-23）。 |
| `minutes` | `number` | `—`    | 分钟数（0-59）。 |
| `seconds` | `number` | `—`    | 秒数（0-59）。   |
| `total`   | `number` | `—`    | 剩余毫秒总数。   |
