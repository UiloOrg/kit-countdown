import type {
  Props as UCountdownProps,
  Emits as UCountdownEmits,
  Slots as UCountdownSlots,
} from './UCountdown.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UCountdown?: UiloComponentDefault<UCountdownProps, UCountdownEmits, UCountdownSlots>;
  }
}
