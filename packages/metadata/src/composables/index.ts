import { MetaType, toMeta } from '../index';

export const composables: MetaType[] = toMeta([
    { name: 'usePrimeVue', as: 'usePrimeVue', from: '@wawjs/vue-prime/config' },
    { name: 'useStyle', as: 'useStyle', from: '@wawjs/vue-prime/usestyle' },
    { name: 'useConfirm', as: 'useConfirm', from: '@wawjs/vue-prime/useconfirm' },
    { name: 'useToast', as: 'useToast', from: '@wawjs/vue-prime/usetoast' },
    { name: 'useDialog', as: 'useDialog', from: '@wawjs/vue-prime/usedialog' }
]);
