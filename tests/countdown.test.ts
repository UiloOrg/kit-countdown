import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { UCountdown } from '../src';

afterEach(() => {
  vi.useRealTimers();
});

describe('UCountdown', () => {
  it('按目标时间渲染天时分秒', async () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 90_061_000, format: 'DD:HH:mm:ss' },
    });
    await nextTick();
    expect(wrapper.text()).toMatch(/^01:01:01:0[01]$/);
  });

  it('支持 Date 目标时间', async () => {
    const wrapper = mount(UCountdown, {
      props: { target: new Date(Date.now() + 90_061_000), format: 'DD:HH:mm:ss' },
    });
    await nextTick();
    expect(wrapper.text()).toMatch(/^01:01:01:0[01]$/);
    wrapper.unmount();
  });

  it('自定义插槽接收剩余单位', () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 3_600_000 },
      slots: { default: ({ hours }: { hours: number }) => `h:${hours}` },
    });
    expect(wrapper.text()).toMatch(/^h:0$/);
  });

  it('目标已过期时发出 finish', async () => {
    const wrapper = mount(UCountdown, { props: { target: Date.now() - 1000 } });
    await vi.waitFor(() => {
      expect(wrapper.emitted('finish')).toHaveLength(1);
    });
  });

  it('自定义间隔持续更新', async () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 60_000, interval: 30 },
    });
    await vi.waitFor(() => {
      expect(wrapper.emitted('change')?.length ?? 0).toBeGreaterThan(1);
    });
  });

  it('pause 后停止更新，start 恢复', async () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 60_000, interval: 30 },
    });
    const exposed = wrapper.vm as unknown as { pause: () => void; start: () => void };
    exposed.pause();
    const count = wrapper.emitted('change')?.length ?? 0;
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(wrapper.emitted('change')?.length ?? 0).toBe(count);
    exposed.start();
    await vi.waitFor(() => {
      expect(wrapper.emitted('change')?.length ?? 0).toBeGreaterThan(count);
    });
  });

  it('restart 后继续更新', async () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 60_000, interval: 60_000 },
    });
    const exposed = wrapper.vm as unknown as { pause: () => void; restart: () => void };
    exposed.pause();
    const count = wrapper.emitted('change')?.length ?? 0;
    exposed.restart();
    await vi.waitFor(() => {
      expect(wrapper.emitted('change')?.length ?? 0).toBeGreaterThan(count);
    });
    wrapper.unmount();
  });

  it('运行中修改目标时间会重新计算', async () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 60_000, interval: 60_000 },
    });
    await wrapper.setProps({ target: Date.now() + 120_000 });
    await vi.waitFor(() => {
      const last = wrapper.emitted('change')?.at(-1)?.[0] as { total: number };
      expect(last.total).toBeGreaterThan(60_000);
    });
    wrapper.unmount();
  });

  it('正向计时持续推进且不发 finish', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const target = Date.now() - 5_000;
    const wrapper = mount(UCountdown, { props: { target, countup: true, interval: 1000 } });
    vi.advanceTimersByTime(3_000);
    await nextTick();
    const last = wrapper.emitted('change')?.at(-1)?.[0] as { total: number };
    expect(last.total).toBeGreaterThanOrEqual(8_000);
    expect(wrapper.emitted('finish')).toBeUndefined();
    wrapper.unmount();
  });

  it('渲染前后缀并暴露标签与播报策略', () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 60_000, label: '活动倒计时', live: 'polite' },
      slots: { prefix: () => '剩余', suffix: () => '结束' },
    });
    expect(wrapper.attributes('aria-label')).toBe('活动倒计时');
    expect(wrapper.attributes('aria-live')).toBe('polite');
    expect(wrapper.text()).toMatch(/^剩余\d{2}:\d{2}:\d{2}结束$/);
  });

  it('非法目标时间回退为 0 而不是 NaN', async () => {
    const wrapper = mount(UCountdown, { props: { target: 'not-a-date', format: 'HH:mm:ss' } });
    await nextTick();
    expect(wrapper.text()).toMatch(/^\d{2}:\d{2}:\d{2}$/);
    expect(wrapper.text()).not.toContain('NaN');
  });
});
