import { mount } from '@vue/test-utils';
import PrimeVue from '@wawjs/vue-prime/config';
import { describe, expect, it } from 'vitest';
import InputText from './InputText.vue';

describe('InputText', () => {
    it('shows the model value and emits updates', async () => {
        const wrapper = mount(InputText, { props: { modelValue: 'Kyiv' }, global: { plugins: [PrimeVue] } });

        expect(wrapper.element.value).toBe('Kyiv');

        await wrapper.setValue('Lviv');

        expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['Lviv']);
    });

    it('passes native attributes through', () => {
        const wrapper = mount(InputText, { attrs: { type: 'email', autocomplete: 'email', inputmode: 'email' }, global: { plugins: [PrimeVue] } });

        expect(wrapper.attributes()).toMatchObject({ type: 'email', autocomplete: 'email', inputmode: 'email' });
    });
});
