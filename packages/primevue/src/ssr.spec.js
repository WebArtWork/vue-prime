// @vitest-environment node
import PrimeVue from '@wawjs/vue-prime/config';
import { describe, expect, it } from 'vitest';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import Button from './button/Button.vue';
import Checkbox from './checkbox/Checkbox.vue';
import Column from './column/Column.vue';
import DataTable from './datatable/DataTable.vue';
import Dialog from './dialog/Dialog.vue';
import InputText from './inputtext/InputText.vue';
import Menu from './menu/Menu.vue';
import Select from './select/Select.vue';
import Tabs from './tabs/Tabs.vue';

// Sites pre-render, so every component must render on the server without touching window or document.
const render = (component, props = {}, children) => {
    const app = createSSRApp({ render: () => h(component, props, children) });

    app.use(PrimeVue);

    return renderToString(app);
};

describe('server rendering', () => {
    it.each([
        ['Button', Button, { label: 'Save' }],
        ['InputText', InputText, { modelValue: 'text' }],
        ['Checkbox', Checkbox, { modelValue: true, binary: true }],
        ['Select', Select, { modelValue: 'ua', options: [{ label: 'Ukrainian', value: 'ua' }], optionLabel: 'label', optionValue: 'value' }],
        ['Menu', Menu, { model: [{ label: 'Home' }] }],
        ['Dialog (closed)', Dialog, { visible: false, header: 'Title' }],
        ['Tabs', Tabs, { value: '0' }]
    ])('renders %s', async (_name, component, props) => {
        await expect(render(component, props)).resolves.toMatch(/^<|^<!--/);
    });

    it('renders DataTable rows', async () => {
        const html = await render(DataTable, { value: [{ name: 'Kyiv' }, { name: 'Lviv' }] }, () => [h(Column, { field: 'name', header: 'City' })]);

        expect(html).toContain('Kyiv');
        expect(html).toContain('Lviv');
        expect(html).toContain('City');
    });

    it('renders the Button label', async () => {
        await expect(render(Button, { label: 'Зберегти' })).resolves.toContain('Зберегти');
    });
});
