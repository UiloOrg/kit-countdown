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
