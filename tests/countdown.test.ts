import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import UCountdown from '../src/UCountdown.vue';

describe('UCountdown', () => {
  it('按目标时间渲染天时分秒', async () => {
    const wrapper = mount(UCountdown, {
      props: { target: Date.now() + 90_061_000, format: 'DD:HH:mm:ss' },
    });
    await nextTick();
    expect(wrapper.text()).toMatch(/^01:01:01:0[01]$/);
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
});
