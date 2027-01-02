import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UCountdown',
      slug: 'countdown',
      siteId: 'kit',
      sitePath: 'components/countdown',
      category: { 'zh-CN': '数据', 'en-US': 'Data' },
      since: '1.0.1',
      examplesOrder: ['BasicDemo', 'SegmentsDemo', 'ControlsDemo', 'RollDemo'],
      readmeBanner: {
        light: '/brand/uilo-kit-lockup.svg',
        dark: '/brand/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
