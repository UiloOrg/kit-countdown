import { createApp, defineComponent, h } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ControlsDemo from '../../examples/ControlsDemo.vue';
import RollDemo from '../../examples/RollDemo.vue';
import SegmentsDemo from '../../examples/SegmentsDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const App = defineComponent({
  setup() {
    return () =>
      h('main', { class: 'e2e-page' }, [
        h('section', { id: 'basic' }, [h(BasicDemo)]),
        h('section', { id: 'controls' }, [h(ControlsDemo)]),
        h('section', { id: 'segments' }, [h(SegmentsDemo)]),
        h('section', { id: 'roll' }, [h(RollDemo)]),
        h('section', { id: 'coverage' }, [h(CoverageDemo)]),
      ]);
  },
});

createApp(App).mount('#app');
