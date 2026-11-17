/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UCountdown',
  category: 'data',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '倒计时',
      description:
        '按目标时间计算剩余时间，支持天数/时分秒、格式占位、自定义间隔、开始/暂停/继续与结束事件。',
    },
    'en-US': {
      title: 'Countdown',
      description:
        'Remaining time from a target timestamp with days/hours/minutes/seconds, format placeholders, custom interval, start/pause and a finish event.',
    },
  },
} as const;
