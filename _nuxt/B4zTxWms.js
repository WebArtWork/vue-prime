import{Nt as e,Q as t,R as n,d as r,p as i,r as a,u as o,v as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./DbRJgyJ5.js";import{t as d}from"./BDNMzG2s.js";import{t as f}from"#entry";import{n as p,r as m,t as h}from"./BGi-knRH.js";import{t as g}from"./BJ_cuMFF.js";import{n as _,r as v,t as y}from"./YJ0vMrr-.js";import{t as b}from"./DL-XYGXz.js";var x={data(){return{code:{basic:`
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
`}}}},S={class:`card`};function C(r,d,f,p,m,h){let g=v,_=u,y=b;return n(),i(a,null,[l(g,e(c(r.$attrs)),{default:t(()=>[...d[0]||=[o(`p`,null,[s(` Each component has a special `),o(`i`,null,`pt`),s(` property to define an object with keys corresponding to the available DOM elements. Each value can either be a string, an object or a function that returns a string or an object to define the arbitrary properties to apply to the element such as styling, aria, data-* or custom attributes. If the value is a string or a function that returns a string, it is considered as a class definition and added to the class attribute of the element. Every component documentation has a dedicated section to document the available section names exposed via PT. `)],-1),o(`p`,null,[s(` Most common usage of `),o(`i`,null,`pt`),s(` is styling and customization. The `),o(`i`,null,`class`),s(` and `),o(`i`,null,`style`),s(` properties support the exact syntax of the corresponding `),o(`a`,{href:`https://vuejs.org/guide/essentials/class-and-style.html`},`Vue bindings`),s(` like arrays, objects and conditionals. Example below styles an unstyled Panel component with Tailwind CSS library. `)],-1)]]),_:1},16),o(`div`,S,[l(_,{header:`Header`,toggleable:``,unstyled:``,pt:{root:`border border-primary rounded-xl p-4`,header:e=>({id:`myPanelHeader`,style:{"user-select":`none`},class:[`flex items-center justify-between text-primary font-bold`]}),content:{class:`text-primary-700 dark:text-primary-200 mt-4`},title:`text-xl`,toggler:()=>`bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast`}},{default:t(()=>[...d[1]||=[o(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),l(y,{code:m.code},null,8,[`code`])],64)}var w=d(x,[[`render`,C]]),T={data(){return{code:{basic:`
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
`}}}};function E(r,u,d,f,p,m){let h=v,g=b;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` The `),o(`i`,null,`global`),s(` property has a `),o(`i`,null,`css`),s(` option to define custom css that belongs to a global `),o(`i`,null,`pt`),s(` configuration. Common use case of this feature is defining global styles and animations related to the pass through configuration. `)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var D=d(T,[[`render`,E]]),O={data(){return{code1:{basic:`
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
`}}}};function k(i,a,u,d,f,p){let m=b,h=v;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(` The declarative syntax provides an alternative to the programmatic syntax. The attributes that start with `),o(`i`,null,`pt`),s(` are interpreted differently by the component based on the format below. An IDE extension is also being planned to autocomplete the values for better developer experience in the future. `)],-1),l(m,{code:f.code1,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=o(`p`,null,`Here is another example using both syntax alternatives for the same options.`,-1),l(m,{code:f.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),l(m,{code:f.code3,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var A=d(O,[[`render`,k]]),j={data(){return{code:{basic:`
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
`}}}};function M(r,u,d,f,p,m){let h=v,g=b;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` Defines the shared pass through properties per component type. For example, with the configuration below all panel headers have the `),o(`i`,null,`bg-primary`),s(` style class and all autocomplete components have a fixed width. These settings can be overridden by a particular component as components `),o(`i`,null,`pt`),s(` property has higher precedence over global `),o(`i`,null,`pt`),s(`. `)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=d(j,[[`render`,M]]),P={};function F(r,u){let d=v;return n(),i(a,null,[l(d,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,` In traditional 3rd party UI libraries, users are limited to the API provided by component author. This API commonly consists of props, events and slots. Whenever a requirement emerges for a new customization option in the API, the component author needs to develop and publish it with a new release. `,-1),o(`p`,null,[s(` Vision of PrimeTek is `),o(`i`,null,`Your components, not ours`),s(`. The pass through feature is a key element to implement this vision by exposing the component internals in order to apply arbitrary attributes and listeners to the DOM elements. The primary advantage of this approach is that it frees you from being restricted by the main component API. We recommend considering the pass-through feature whenever you need to tailor a component that lacks a built-in feature for your specific requirement. `)],-1),o(`p`,null,`Two videos are available at PrimeTV youtube channel, first one is an introduction and second one covers a unique case that is solved by the pass-through.`,-1)]]),_:1},16),u[1]||=o(`div`,{class:`video-container`},[o(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/videoseries?si=gBh1ow-f0JfGWPrv&list=PLC9bp-OHi-Wk9fMhxOM1u6Si82i6AxqUM`,frameborder:`0`,allowfullscreen:``})],-1)],64)}var I=d(P,[[`render`,F]]),L={data(){return{code:{basic:`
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
`}}}};function R(r,u,d,f,p,m){let h=v,g=b;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` Lifecycle hooks of components are exposed as pass through using the `),o(`i`,null,`hooks`),s(` property so that callback functions can be registered. Available callbacks are `),o(`i`,null,`onBeforeCreate`),s(`, `),o(`i`,null,`onCreated`),s(`, `),o(`i`,null,`onBeforeUpdate`),s(`, `),o(`i`,null,`onUpdated`),s(`, `),o(`i`,null,`onBeforeMount`),s(`, `),o(`i`,null,`onMounted`),s(`, `),o(`i`,null,`onBeforeUnmount`),s(` and `),o(`i`,null,`onUnmounted`),s(`. Refer to the Vue.js documentation for detailed information about lifecycle hooks. `)],-1)]]),_:1},16),l(g,{code:p.code,hideStackBlitz:``},null,8,[`code`])],64)}var z=d(L,[[`render`,R]]),B={data(){return{code:{basic:`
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
`}}}},V={class:`card flex justify-center`};function H(r,u,d,p,m,h){let g=v,_=f,y=b;return n(),i(a,null,[l(g,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` Section names prefixed with `),o(`i`,null,`pc`),s(` denote PrimeVue components, distinguishing them from standard DOM elements and indicating the necessity for a nested structure. For example, the "badge" section is identified as `),o(`i`,null,`pcBadge`),s(` because the button component incorporates the badge component internally. `)],-1)]]),_:1},16),o(`div`,V,[l(_,{type:`button`,label:`Messages`,icon:`pi pi-inbox`,badge:`2`,variant:`outlined`,severity:`secondary`,pt:{root:`!px-4 !py-3`,icon:`!text-xl !text-violet-500 dark:!text-violet-400`,label:`!text-lg !text-violet-500 dark:!text-violet-400`,pcBadge:{root:`!bg-violet-500 dark:!bg-violet-400 !text-white dark:!text-black`}}})]),l(y,{code:m.code},null,8,[`code`])],64)}var U=d(B,[[`render`,H]]),W={data(){return{code1:{basic:`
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
`}}}};function G(i,a,u,d,f,p){let m=b,h=v;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(`An existing pass through configuration is customized with the `),o(`i`,null,`usePassThrough`),s(` utility. The first parameter is the object to customize, the second parameter is the customizations and the final parameter is the merge strategy.`)],-1),l(m,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=o(`p`,null,[s(` The `),o(`i`,null,`mergeSections`),s(` defines whether the sections from the main configuration gets added and the `),o(`i`,null,`mergeProps`),s(` controls whether to override or merge the defined props. Defaults are `),o(`i`,null,`true`),s(` for `),o(`i`,null,`mergeSections`),s(` and `),o(`i`,null,`false`),s(` for `),o(`i`,null,`mergeProps`),s(`. `)],-1),l(m,{code:f.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l(m,{code:f.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l(m,{code:f.code4,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l(m,{code:f.code5,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var K=d(W,[[`render`,G]]),q={components:{DocCopyMarkdown:g},data(){return{docs:[{id:`introduction`,label:`Introduction`,component:I},{id:`basic`,label:`Basic`,component:w},{id:`declarative`,label:`Declarative`,component:A},{id:`pcprefix`,label:`PC Prefix`,component:U},{id:`lifecycle`,label:`Lifecycle`,component:z},{id:`global`,label:`Global`,component:N},{id:`customcss`,label:`Custom CSS`,component:D},{id:`usepassthrough`,label:`UsePassThrough`,component:K}]}}},J={class:`doc`},Y={class:`doc-main`},X={class:`doc-intro`},Z={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function Q(e,r,c,u,d,f){let v=m,b=p,x=h,S=g,C=_,w=y;return n(),i(a,null,[l(x,null,{default:t(()=>[l(v,null,{default:t(()=>[...r[0]||=[s(`PrimeVue - Pass Through`,-1)]]),_:1}),l(b,{name:`description`,content:`The Pass Through attributes is an API to access the internal DOM Structure of the components.`})]),_:1}),o(`div`,J,[o(`div`,Y,[o(`div`,X,[o(`div`,Z,[r[1]||=o(`div`,{class:`flex-1`},[o(`h1`,null,`Pass Through`),o(`p`,null,`The Pass Through attributes is an API to access the internal DOM Structure of the components.`)],-1),l(S,{docType:`page`,class:`flex-shrink-0`})])]),l(C,{docs:d.docs},null,8,[`docs`])]),l(w,{docs:d.docs},null,8,[`docs`])])],64)}var $=d(q,[[`render`,Q]]);export{$ as default};