import { MetaType, toMeta } from '../index';

export const directives: MetaType[] = toMeta([
    { name: 'badge', as: 'BadgeDirective', from: '@wawjs/vue-prime/badgedirective' },
    { name: 'tooltip', as: 'Tooltip', from: '@wawjs/vue-prime/tooltip' },
    { name: 'ripple', as: 'Ripple', from: '@wawjs/vue-prime/ripple' },
    { name: 'styleclass', as: 'StyleClass', from: '@wawjs/vue-prime/styleclass' },
    { name: 'focustrap', as: 'FocusTrap', from: '@wawjs/vue-prime/focustrap' },
    { name: 'animateonscroll', as: 'AnimateOnScroll', from: '@wawjs/vue-prime/animateonscroll' },
    { name: 'keyfilter', as: 'KeyFilter', from: '@wawjs/vue-prime/keyfilter' }
]);
