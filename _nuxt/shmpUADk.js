//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,t as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./BiG24H0w.js";import{t as _}from"./DOkw7HVA.js";import{n as v,r as y,t as b}from"./ES4xfkVw.js";var x={data(){return{code:{basic:`
<Panel header="Header" toggleable
    :pt="{
        root: 'border border-primary rounded-xl p-4',
        header: (options) => ({
            id: 'myPanelHeader',
            style: {
                'user-select': 'none'
            },
            class: ['flex items-center justify-between text-primary font-bold']
        }),
        content: { class: 'text-primary-700 dark:text-primary-200 mt-4' },
        title: 'text-xl',
        toggler: () => 'bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast'
    }">
    <p class="m-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
</Panel>
`,options:`
<template>
    <div class="card">
        <Panel header="Header" toggleable
            :pt="{
                header: (options) => ({
                    id: 'myPanelHeader',
                    style: {
                        'user-select': 'none'
                    },
                    class: [
                        'border-primary',
                        {
                            'bg-primary text-primary-contrast': options.state.d_collapsed,
                            'text-primary bg-primary-contrast': !options.state.d_collapsed
                        }
                    ]
                }),
                content: { class: 'border-primary text-lg text-primary-700' },
                title: 'text-xl',                                     // OR { class: 'text-xl' }
                toggler: () => 'bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast'  // OR { class: 'bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast' }
            }">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Panel>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Panel header="Header" toggleable
            :pt="{
                header: (options) => ({
                    id: 'myPanelHeader',
                    style: {
                        'user-select': 'none'
                    },
                    class: [
                        'border-primary',
                        {
                            'bg-primary text-primary-contrast': options.state.d_collapsed,
                            'text-primary bg-primary-contrast': !options.state.d_collapsed
                        }
                    ]
                }),
                content: { class: 'border-primary text-lg text-primary-700' },
                title: 'text-xl',                                     // OR { class: 'text-xl' }
                toggler: () => 'bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast'  // OR { class: 'bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast' }
            }">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Panel>
    </div>
</template>

<script setup>
<\/script>
`}}}},S={class:`card`};function C(e,o,c,d,p,h){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[0]||=[n(`p`,null,[r(` Each component has a special `),n(`i`,null,`pt`),r(` property to define an object with keys corresponding to the available DOM elements. Each value can either be a string, an object or a function that returns a string or an object to define the arbitrary properties to apply to the element such as styling, aria, data-* or custom attributes. If the value is a string or a function that returns a string, it is considered as a class definition and added to the class attribute of the element. Every component documentation has a dedicated section to document the available section names exposed via PT. `)],-1),n(`p`,null,[r(` Most common usage of `),n(`i`,null,`pt`),r(` is styling and customization. The `),n(`i`,null,`class`),r(` and `),n(`i`,null,`style`),r(` properties support the exact syntax of the corresponding `),n(`a`,{href:`https://vuejs.org/guide/essentials/class-and-style.html`},`Vue bindings`),r(` like arrays, objects and conditionals. Example below styles an unstyled Panel component with Tailwind CSS library. `)],-1)]]),_:1},16),n(`div`,S,[s(g,{header:`Header`,toggleable:``,unstyled:``,pt:{root:`border border-primary rounded-xl p-4`,header:e=>({id:`myPanelHeader`,style:{"user-select":`none`},class:[`flex items-center justify-between text-primary font-bold`]}),content:{class:`text-primary-700 dark:text-primary-200 mt-4`},title:`text-xl`,toggler:()=>`bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast`}},{default:f(()=>[...o[1]||=[n(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),s(_,{code:p.code},null,8,[`code`])],64)}var w=c(x,[[`render`,C]]),T={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, {
    pt: {
        global: {
            css: \`
                .my-button {
                    border-width: 2px;
                }
            \`
        },
        button: {
            root: 'my-button'
        }
    }
});
`}}}};function E(e,o,c,d,p,h){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[0]||=[n(`p`,null,[r(` The `),n(`i`,null,`global`),r(` property has a `),n(`i`,null,`css`),r(` option to define custom css that belongs to a global `),n(`i`,null,`pt`),r(` configuration. Common use case of this feature is defining global styles and animations related to the pass through configuration. `)],-1)]]),_:1},16),s(_,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var D=c(T,[[`render`,E]]),O={data(){return{code1:{basic:`
<ComponentTag pt:[passthrough_key]:[attribute]="value" />
`},code2:{basic:`
<Panel
    :pt="{
        root: {
            class: 'border-1 border-solid'
        },
        header: {
            'data-test-id': 'testid',
            class: 'bg-blue-500',
            onClick: onHeaderClick
        }
    }"
>
`},code3:{basic:`
<Panel
    pt:root:class="border border-solid"
    pt:header:id="headerId"
    pt:header:data-test-id="testId"
    pt:header:class="bg-blue-500"
    :pt:header:onClick="onHeaderClick"
>
`}}}};function k(e,t,a,c,d,p){return u(),o(m,l(i(e.$attrs)),{default:f(()=>[t[0]||=n(`p`,null,[r(` The declarative syntax provides an alternative to the programmatic syntax. The attributes that start with `),n(`i`,null,`pt`),r(` are interpreted differently by the component based on the format below. An IDE extension is also being planned to autocomplete the values for better developer experience in the future. `)],-1),s(_,{code:d.code1,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=n(`p`,null,`Here is another example using both syntax alternatives for the same options.`,-1),s(_,{code:d.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),s(_,{code:d.code3,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var A=c(O,[[`render`,k]]),j={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, {
    pt: {
        panel: {
            header: {
                class: 'bg-primary text-primary-contrast'
            }
        },
        autocomplete: {
            input: {
                root: 'w-64' // OR { class: 'w-64' }
            }
        }
    }
});
`}}}};function M(e,o,c,d,p,h){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[0]||=[n(`p`,null,[r(` Defines the shared pass through properties per component type. For example, with the configuration below all panel headers have the `),n(`i`,null,`bg-primary`),r(` style class and all autocomplete components have a fixed width. These settings can be overridden by a particular component as components `),n(`i`,null,`pt`),r(` property has higher precedence over global `),n(`i`,null,`pt`),r(`. `)],-1)]]),_:1},16),s(_,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=c(j,[[`render`,M]]),P={};function F(e,o){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[0]||=[n(`p`,null,` In traditional 3rd party UI libraries, users are limited to the API provided by component author. This API commonly consists of props, events and slots. Whenever a requirement emerges for a new customization option in the API, the component author needs to develop and publish it with a new release. `,-1),n(`p`,null,[r(` Vision of PrimeTek is `),n(`i`,null,`Your components, not ours`),r(`. The pass through feature is a key element to implement this vision by exposing the component internals in order to apply arbitrary attributes and listeners to the DOM elements. The primary advantage of this approach is that it frees you from being restricted by the main component API. We recommend considering the pass-through feature whenever you need to tailor a component that lacks a built-in feature for your specific requirement. `)],-1),n(`p`,null,`Two videos are available at PrimeTV youtube channel, first one is an introduction and second one covers a unique case that is solved by the pass-through.`,-1)]]),_:1},16),o[1]||=n(`div`,{class:`video-container`},[n(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/videoseries?si=gBh1ow-f0JfGWPrv&list=PLC9bp-OHi-Wk9fMhxOM1u6Si82i6AxqUM`,frameborder:`0`,allowfullscreen:``})],-1)],64)}var I=c(P,[[`render`,F]]),L={data(){return{code:{basic:`
<Panel header="Header" :pt="panelPT">
    Content
</Panel>
`,options:`
<template>
    <Panel header="Header" :pt="panelPT">
        Content
    </Panel>
</template>

<script>
export default {
    data() {
        return {
            panelPT: {
                hooks: {
                    onMounted: () => {
                        //panel mounted
                    },
                    onUnmounted: () => {
                        //panel unmounted
                    }
                }
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <Panel header="Header" :pt="panelPT">
        Content
    </Panel>
</template>

<script setup>
import { ref } from 'vue';

const panelPt = ref({
    hooks: {
        onMounted: () => {
            //panel mounted
        },
        onUnmounted: () => {
            //panel unmounted
        }
    }
);
<\/script>
`}}}};function R(e,o,c,d,p,h){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[0]||=[n(`p`,null,[r(` Lifecycle hooks of components are exposed as pass through using the `),n(`i`,null,`hooks`),r(` property so that callback functions can be registered. Available callbacks are `),n(`i`,null,`onBeforeCreate`),r(`, `),n(`i`,null,`onCreated`),r(`, `),n(`i`,null,`onBeforeUpdate`),r(`, `),n(`i`,null,`onUpdated`),r(`, `),n(`i`,null,`onBeforeMount`),r(`, `),n(`i`,null,`onMounted`),r(`, `),n(`i`,null,`onBeforeUnmount`),r(` and `),n(`i`,null,`onUnmounted`),r(`. Refer to the Vue.js documentation for detailed information about lifecycle hooks. `)],-1)]]),_:1},16),s(_,{code:p.code,hideStackBlitz:``},null,8,[`code`])],64)}var z=c(L,[[`render`,R]]),B={data(){return{code:{basic:`
 <Button
    type="button"
    label="Messages"
    icon="pi pi-inbox"
    badge="2"
    variant="outlined"
    severity="secondary"
    :pt="{
        root: '!px-4 !py-3',
        icon: '!text-xl !text-violet-500 dark:!text-violet-400',
        label: '!text-lg !text-violet-500 dark:!text-violet-400',
        pcBadge: {
            root: '!bg-violet-500 dark:!bg-violet-400 !text-white dark:!text-black'
        }
    }"
/>
`,options:`
<template>
     <Button
        type="button"
        label="Messages"
        icon="pi pi-inbox"
        badge="2"
        variant="outlined"
        severity="secondary"
        :pt="{
            root: '!px-4 !py-3',
            icon: '!text-xl !text-violet-500 dark:!text-violet-400',
            label: '!text-lg !text-violet-500 dark:!text-violet-400',
            pcBadge: {
                root: '!bg-violet-500 dark:!bg-violet-400 !text-white dark:!text-black'
            }
        }"
    />
</template>
`,composition:`
<template>
    <Button
        type="button"
        label="Messages"
        icon="pi pi-inbox"
        badge="2"
        variant="outlined"
        severity="secondary"
        :pt="{
            root: '!px-4 !py-3',
            icon: '!text-xl !text-violet-500 dark:!text-violet-400',
            label: '!text-lg !text-violet-500 dark:!text-violet-400',
            pcBadge: {
                root: '!bg-violet-500 dark:!bg-violet-400 !text-white dark:!text-black'
            }
        }"
    />
</template>
`}}}},V={class:`card flex justify-center`};function H(e,o,c,p,h,g){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[0]||=[n(`p`,null,[r(` Section names prefixed with `),n(`i`,null,`pc`),r(` denote PrimeVue components, distinguishing them from standard DOM elements and indicating the necessity for a nested structure. For example, the "badge" section is identified as `),n(`i`,null,`pcBadge`),r(` because the button component incorporates the badge component internally. `)],-1)]]),_:1},16),n(`div`,V,[s(d,{type:`button`,label:`Messages`,icon:`pi pi-inbox`,badge:`2`,variant:`outlined`,severity:`secondary`,pt:{root:`!px-4 !py-3`,icon:`!text-xl !text-violet-500 dark:!text-violet-400`,label:`!text-lg !text-violet-500 dark:!text-violet-400`,pcBadge:{root:`!bg-violet-500 dark:!bg-violet-400 !text-white dark:!text-black`}}})]),s(_,{code:h.code},null,8,[`code`])],64)}var U=c(B,[[`render`,H]]),W={data(){return{code1:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
import { usePassThrough } from "@wawjs/vue-prime/passthrough";
import BasePreset from "./basepreset";

const app = createApp(App);

const CustomPreset = usePassThrough(
    BasePreset,
    {
        panel: {
            title: {
                class: ['leading-none font-light text-2xl']
            }
        }
    },
    {
        mergeSections: true,
        mergeProps: false
    }
);

app.use(PrimeVue, { unstyled: true, pt: CustomPreset });
`},code2:{basic:`
const CustomPreset = usePassThrough(
    BasePreset,
    {
        panel: {
            header: 'my_panel_header'
        }
    },
    { mergeSections: true, mergeProps: false }
);

// Output:
// panel.header.class => 'my_panel_header'
// panel.title.class => Tailwind.panel.title.class
`},code3:{basic:`
const CustomPreset = usePassThrough(
    BasePreset,
    {
        panel: {
            header: 'my_panel_header'
        }
    },
    { mergeSections: true, mergeProps: true }
);

// Output:
// panel.header.class => [Tailwind.panel.header.class, 'my_panel_header']
// panel.title.class => Tailwind.panel.title.class
`},code4:{basic:`
const CustomPreset = usePassThrough(
    BasePreset,
    {
        panel: {
            header: 'my_panel_header'
        }
    },
    { mergeSections: false, mergeProps: true }
);

// Output:
// panel.header.class => [Tailwind.panel.header.class, 'my_panel_header']
// panel.title.class => undefined
`},code5:{basic:`
const CustomPreset = usePassThrough(
    BasePreset,
    {
        panel: {
            header: 'my_panel_header'
        }
    },
    { mergeSections: false, mergeProps: false }
);

// Output:
// panel.header.class => 'my_panel_header'
// panel.title.class => undefined
`}}}};function G(e,t,a,c,d,p){return u(),o(m,l(i(e.$attrs)),{default:f(()=>[t[0]||=n(`p`,null,[r(`An existing pass through configuration is customized with the `),n(`i`,null,`usePassThrough`),r(` utility. The first parameter is the object to customize, the second parameter is the customizations and the final parameter is the merge strategy.`)],-1),s(_,{code:d.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=n(`p`,null,[r(` The `),n(`i`,null,`mergeSections`),r(` defines whether the sections from the main configuration gets added and the `),n(`i`,null,`mergeProps`),r(` controls whether to override or merge the defined props. Defaults are `),n(`i`,null,`true`),r(` for `),n(`i`,null,`mergeSections`),r(` and `),n(`i`,null,`false`),r(` for `),n(`i`,null,`mergeProps`),r(`. `)],-1),s(_,{code:d.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),s(_,{code:d.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),s(_,{code:d.code4,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),s(_,{code:d.code5,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var K=c(W,[[`render`,G]]),q={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`introduction`,label:`Introduction`,component:I},{id:`basic`,label:`Basic`,component:w},{id:`declarative`,label:`Declarative`,component:A},{id:`pcprefix`,label:`PC Prefix`,component:U},{id:`lifecycle`,label:`Lifecycle`,component:z},{id:`global`,label:`Global`,component:N},{id:`customcss`,label:`Custom CSS`,component:D},{id:`usepassthrough`,label:`UsePassThrough`,component:K}]}}},J={class:`doc`},Y={class:`doc-main`},X={class:`doc-intro`},Z={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function Q(i,o,c,l,d,m){return u(),t(a,null,[s(b,null,{default:f(()=>[s(y,null,{default:f(()=>[...o[0]||=[r(`PrimeVue - Pass Through`,-1)]]),_:1}),s(v,{name:`description`,content:`The Pass Through attributes is an API to access the internal DOM Structure of the components.`})]),_:1}),n(`div`,J,[n(`div`,Y,[n(`div`,X,[n(`div`,Z,[o[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Pass Through`),n(`p`,null,`The Pass Through attributes is an API to access the internal DOM Structure of the components.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(p,{docs:d.docs},null,8,[`docs`])]),s(h,{docs:d.docs},null,8,[`docs`])])],64)}var $=c(q,[[`render`,Q]]);export{$ as default};