import { mount } from '@vue/test-utils';
import PrimeVue from '@wawjs/vue-prime/config';
import { describe, expect, it } from 'vitest';
import Button from './Button.vue';

const mountButton = (props = {}, options = {}) => mount(Button, { props, global: { plugins: [PrimeVue] }, ...options });

describe('Button', () => {
    it('renders the label inside a button element', () => {
        const wrapper = mountButton({ label: 'Save' });

        expect(wrapper.element.tagName).toBe('BUTTON');
        expect(wrapper.text()).toBe('Save');
        expect(wrapper.attributes('type')).toBe('button');
    });

    it('emits click and stays clickable while enabled', async () => {
        const wrapper = mountButton({ label: 'Save' });

        await wrapper.trigger('click');

        expect(wrapper.emitted('click')).toHaveLength(1);
    });

    it('is disabled while loading', () => {
        const wrapper = mountButton({ label: 'Save', loading: true });

        expect(wrapper.attributes('disabled')).toBeDefined();
        expect(wrapper.find('svg').exists()).toBe(true);
    });

    it('renders as another element with as', () => {
        const wrapper = mountButton({ label: 'Docs', as: 'a', href: '/docs' });

        expect(wrapper.element.tagName).toBe('A');
        expect(wrapper.attributes('href')).toBe('/docs');
    });

    it('drops its own classes when unstyled', () => {
        const wrapper = mountButton({ label: 'Save', unstyled: true });

        expect(wrapper.classes()).not.toContain('p-button');
    });
});
