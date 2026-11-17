# UCountdown 倒计时

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

按目标时间计算剩余时间，支持天数/时分秒、格式占位、自定义间隔、开始/暂停/继续与结束事件。

- 分类：数据展示
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-countdown
```

按需引入样式：

```ts
import '@uilo/kit-countdown/style.css';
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

## API

### 属性

| 属性         | 类型      | 默认值       | 说明                              |
| ------------ | --------- | ------------ | --------------------------------- |
| `target`     | `number   | Date         | string`                           | `—` | 目标时间：毫秒时间戳、Date 或 ISO 字符串。 |
| `format?`    | `string`  | `'HH:mm:ss'` | 展示格式，支持 DD/HH/mm/ss 占位。 |
| `interval?`  | `number`  | `1000`       | 更新间隔（毫秒）。                |
| `autoStart?` | `boolean` | `true`       | 是否自动开始。                    |

### 事件

| 事件     | 参数                      | 说明           |
| -------- | ------------------------- | -------------- |
| `change` | `[units: CountdownUnits]` | 剩余时间变化。 |
| `finish` | `[]`                      | 倒计时结束。   |

### 插槽

| 插槽      | 说明                           |
| --------- | ------------------------------ |
| `default` | 自定义展示，scope 为剩余单位。 |

## 示例

- `BasicDemo.vue`：基础用法
