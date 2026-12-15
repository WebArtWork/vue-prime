//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,t as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./BiG24H0w.js";import{t as _}from"./DOkw7HVA.js";import{t as ee}from"./DEJ96EHj.js";import{t as v}from"./CRQmm7mk.js";import{r as y,t as b}from"./CX0eGGVu.js";import{n as x,r as S,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={};function D(e,r){return l(),a(m,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Toggleable panels use a content toggle button at the header that has `),t(`i`,null,`aria-controls`),n(` to define the id of the content section along with `),t(`i`,null,`aria-expanded`),n(` for the visibility state. The value to read the button defaults to the value of the `),t(`i`,null,`header`),n(` property and can be customized by defining an `),t(`i`,null,`aria-label`),n(` or `),t(`i`,null,`aria-labelledby`),n(` via the `),t(`i`,null,`toggleButtonProps`),n(` property. `)],-1),t(`p`,null,[n(`The content uses `),t(`i`,null,`region`),n(`, defines an id that matches the `),t(`i`,null,`aria-controls`),n(` of the content toggle button and `),t(`i`,null,`aria-labelledby`),n(` referring to the id of the header.`)],-1),t(`h3`,null,`Content Toggle Button Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the next the focusable element in the page tab sequence.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the previous the focusable element in the page tab sequence.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Toggles the visibility of the content.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Toggles the visibility of the content.`)])])])],-1)]]),_:1},16)}var O=s(E,[[`render`,D]]),k={data(){return{code:{basic:`
<Panel header="Header">
    <p class="m-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
</Panel>
`,options:`
<template>
    <div class="card">
        <Panel header="Header">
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
        <Panel header="Header">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Panel>
    </div>
</template>

<script setup>
<\/script>
`}}}},A={class:`card`};function j(a,s,u,d,p,h){return l(),e(i,null,[o(m,c(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`A simple Panel is created with a `),t(`i`,null,`header`),n(` property along with the content as children.`)],-1)]]),_:1},16),t(`div`,A,[o(g,{header:`Header`},{default:f(()=>[...s[1]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),o(_,{code:p.code},null,8,[`code`])],64)}var M=s(k,[[`render`,j]]),N={data(){return{code:{basic:`
import Panel from '@wawjs/vue-prime/panel';
`}}}};function P(t,n,a,s,u,d){return l(),e(i,null,[o(m,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=s(N,[[`render`,P]]),I={data(){return{items:[{label:`Refresh`,icon:`pi pi-refresh`},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Delete`,icon:`pi pi-times`}],code:{basic:`
<Panel toggleable>
    <template #header>
        <div class="flex items-center gap-2">
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            <span class="font-bold">Amy Elsner</span>
        </div>
    </template>
    <template #footer>
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-2">
                <Button icon="pi pi-user" rounded text></Button>
                <Button icon="pi pi-bookmark" severity="secondary" rounded text></Button>
            </div>
            <span class="text-surface-500 dark:text-surface-400">Updated 2 hours ago</span>
        </div>
    </template>
    <template #icons>
        <Button icon="pi pi-cog" severity="secondary" rounded text @click="toggle" />
        <Menu ref="menu" id="config_menu" :model="items" popup />
    </template>
    <p class="m-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
</Panel>
`,options:`
<template>
    <div class="card">
        <Toast />
        <Panel toggleable>
            <template #header>
                <div class="flex items-center gap-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                    <span class="font-bold">Amy Elsner</span>
                </div>
            </template>
            <template #footer>
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <div class="flex items-center gap-2">
                        <Button icon="pi pi-user" rounded text></Button>
                        <Button icon="pi pi-bookmark" severity="secondary" rounded text></Button>
                    </div>
                    <span class="text-surface-500 dark:text-surface-400">Updated 2 hours ago</span>
                </div>
            </template>
            <template #icons>
                <Button icon="pi pi-cog" severity="secondary" rounded text @click="toggle" />
                <Menu ref="menu" id="config_menu" :model="items" popup />
            </template>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Panel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Refresh',
                    icon: 'pi pi-refresh'
                },
                {
                    label: 'Search',
                    icon: 'pi pi-search'
                },
                {
                    separator: true
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-times'
                }
            ]
        }
    },
    methods: {
        toggle(event) {
            this.$refs.menu.toggle(event);
        },
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast />
        <Panel toggleable>
            <template #header>
                <div class="flex items-center gap-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                    <span class="font-bold">Amy Elsner</span>
                </div>
            </template>
            <template #footer>
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <div class="flex items-center gap-2">
                        <Button icon="pi pi-user" rounded text></Button>
                        <Button icon="pi pi-bookmark" severity="secondary" rounded text></Button>
                    </div>
                    <span class="text-surface-500 dark:text-surface-400">Updated 2 hours ago</span>
                </div>
            </template>
            <template #icons>
                <Button icon="pi pi-cog" severity="secondary" rounded text @click="toggle" />
                <Menu ref="menu" id="config_menu" :model="items" popup />
            </template>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Panel>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from "@wawjs/vue-prime/usetoast";
import { useRouter } from 'vue-router';
import Menu from '@wawjs/vue-prime/menu';

const menu = ref(null);
const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Refresh',
        icon: 'pi pi-refresh'
    },
    {
        label: 'Search',
        icon: 'pi pi-search'
    },
    {
        separator: true
    },
    {
        label: 'Delete',
        icon: 'pi pi-times'
    }
]);

const toggle = (event) => {
    menu.value.toggle(event);
};

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)},save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},L={class:`card`},R={class:`flex items-center gap-2`},z={class:`flex flex-wrap items-center justify-between gap-4`},te={class:`flex items-center gap-2`};function B(n,a,s,u,p,h){return l(),e(i,null,[o(m,c(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`Header, icons and footer sections of the panel are customizable via templating.`,-1)]]),_:1},16),t(`div`,L,[o(g,{toggleable:``},{header:f(()=>[t(`div`,R,[o(ee,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),a[1]||=t(`span`,{class:`font-bold`},`Amy Elsner`,-1)])]),footer:f(()=>[t(`div`,z,[t(`div`,te,[o(d,{icon:`pi pi-user`,rounded:``,text:``}),o(d,{icon:`pi pi-bookmark`,severity:`secondary`,rounded:``,text:``})]),a[2]||=t(`span`,{class:`text-surface-500 dark:text-surface-400`},`Updated 2 hours ago`,-1)])]),icons:f(()=>[o(d,{icon:`pi pi-cog`,severity:`secondary`,rounded:``,text:``,onClick:h.toggle},null,8,[`onClick`]),o(v,{ref:`menu`,id:`config_menu`,model:p.items,popup:``},null,8,[`model`])]),default:f(()=>[a[3]||=t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]),_:1})]),o(_,{code:p.code},null,8,[`code`])],64)}var V=s(I,[[`render`,B]]),H={data(){return{code:{basic:`
<Panel header="Header" toggleable>
    <p class="m-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
</Panel>
`,options:`
<template>
    <div class="card">
        <Panel header="Header" toggleable>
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
        <Panel header="Header" toggleable>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Panel>
    </div>
</template>

<script setup>
<\/script>
`}}}},U={class:`card`};function W(a,s,u,d,p,h){return l(),e(i,null,[o(m,c(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Content of the panel can be expanded and collapsed using `),t(`i`,null,`toggleable`),n(` option.`)],-1)]]),_:1},16),t(`div`,U,[o(g,{header:`Header`,toggleable:``},{default:f(()=>[...s[1]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),o(_,{code:p.code},null,8,[`code`])],64)}var G=s(H,[[`render`,W]]),K={data(){return{docs:[{data:C(`Panel`),key:`Panel`}]}}};function q(e,n,r,i,s,c){return l(),a(w,{docs:s.docs},{default:f(()=>[o(g,{header:`Header`,toggleable:``},{default:f(()=>[...n[0]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1},8,[`docs`])}var J=s(K,[[`render`,q]]),Y={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:J},{id:`pt.doc.panel`,label:`Panel PT Options`,component:y,data:C(`Panel`)}]}}},X={class:`doc-main`};function Z(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,X,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Panel Pass Through`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var Q=s(Y,[[`render`,Z]]),ne={};function re(e,i){return l(),a(m,c(r(e.$attrs)),{default:f(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ie=s(ne,[[`render`,re]]),ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:x(`Panel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:S(`Panel`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`panel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ie}]}]}}},oe={class:`doc-main`};function $(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,oe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Panel Theming`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var se=s(ae,[[`render`,$]]),ce={data(){return{docs:[{id:`import`,label:`Import`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`toggleable`,label:`Toggleable`,component:G},{id:`template`,label:`Template`,component:V},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:Q,themingDoc:se}}};function le(e,t,n,r,i,o){return l(),a(b,{title:`Vue Panel Component`,header:`Panel`,description:`Panel is a grouping component providing with content toggle feature.`,componentDocs:i.docs,apiDocs:[`Panel`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ue=s(ce,[[`render`,le]]);export{ue as default};