import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./DIQzvK5r.js";import{t as f}from"./3o51ckl2.js";import{t as p}from"./DbRJgyJ5.js";import{t as m}from"./BDNMzG2s.js";import{t as ee}from"#entry";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{n as v,t as y}from"./UnDkH7mC.js";import{t as b}from"./DL-XYGXz.js";import{n as x,r as S,t as C}from"./Dnb0vtka.js";import{t as w}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={};function D(e,a){let o=g;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Toggleable panels use a content toggle button at the header that has `),s(`i`,null,`aria-controls`),c(` to define the id of the content section along with `),s(`i`,null,`aria-expanded`),c(` for the visibility state. The value to read the button defaults to the value of the `),s(`i`,null,`header`),c(` property and can be customized by defining an `),s(`i`,null,`aria-label`),c(` or `),s(`i`,null,`aria-labelledby`),c(` via the `),s(`i`,null,`toggleButtonProps`),c(` property. `)],-1),s(`p`,null,[c(`The content uses `),s(`i`,null,`region`),c(`, defines an id that matches the `),s(`i`,null,`aria-controls`),c(` of the content toggle button and `),s(`i`,null,`aria-labelledby`),c(` referring to the id of the header.`)],-1),s(`h3`,null,`Content Toggle Button Keyboard Support`,-1),s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`tab`)]),s(`td`,null,`Moves focus to the next the focusable element in the page tab sequence.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`shift`),c(` + `),s(`i`,null,`tab`)]),s(`td`,null,`Moves focus to the previous the focusable element in the page tab sequence.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`enter`)]),s(`td`,null,`Toggles the visibility of the content.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`space`)]),s(`td`,null,`Toggles the visibility of the content.`)])])])],-1)]]),_:1},16)}var O=m(E,[[`render`,D]]),k={data(){return{code:{basic:`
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
`}}}},A={class:`card`};function j(r,i,d,f,m,ee){let h=g,_=p,v=b;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A simple Panel is created with a `),s(`i`,null,`header`),c(` property along with the content as children.`)],-1)]]),_:1},16),s(`div`,A,[u(_,{header:`Header`},{default:t(()=>[...i[1]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),u(v,{code:m.code},null,8,[`code`])],64)}var M=m(k,[[`render`,j]]),N={data(){return{code:{basic:`
import Panel from '@wawjs/vue-prime/panel';
`}}}};function P(t,r,i,s,c,d){let f=g,p=b;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=m(N,[[`render`,P]]),I={data(){return{items:[{label:`Refresh`,icon:`pi pi-refresh`},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Delete`,icon:`pi pi-times`}],code:{basic:`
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
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)},save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},L={class:`card`},R={class:`flex items-center gap-2`},z={class:`flex flex-wrap items-center justify-between gap-4`},B={class:`flex items-center gap-2`};function te(r,i,c,m,h,_){let v=g,y=d,x=ee,S=f,C=p,w=b;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Header, icons and footer sections of the panel are customizable via templating.`,-1)]]),_:1},16),s(`div`,L,[u(C,{toggleable:``},{header:t(()=>[s(`div`,R,[u(y,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),i[1]||=s(`span`,{class:`font-bold`},`Amy Elsner`,-1)])]),footer:t(()=>[s(`div`,z,[s(`div`,B,[u(x,{icon:`pi pi-user`,rounded:``,text:``}),u(x,{icon:`pi pi-bookmark`,severity:`secondary`,rounded:``,text:``})]),i[2]||=s(`span`,{class:`text-surface-500 dark:text-surface-400`},`Updated 2 hours ago`,-1)])]),icons:t(()=>[u(x,{icon:`pi pi-cog`,severity:`secondary`,rounded:``,text:``,onClick:_.toggle},null,8,[`onClick`]),u(S,{ref:`menu`,id:`config_menu`,model:h.items,popup:``},null,8,[`model`])]),default:t(()=>[i[3]||=s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]),_:1})]),u(w,{code:h.code},null,8,[`code`])],64)}var V=m(I,[[`render`,te]]),H={data(){return{code:{basic:`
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
`}}}},U={class:`card`};function W(r,i,d,f,m,ee){let h=g,_=p,v=b;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Content of the panel can be expanded and collapsed using `),s(`i`,null,`toggleable`),c(` option.`)],-1)]]),_:1},16),s(`div`,U,[u(_,{header:`Header`,toggleable:``},{default:t(()=>[...i[1]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),u(v,{code:m.code},null,8,[`code`])],64)}var G=m(H,[[`render`,W]]),K={data(){return{docs:[{data:C(`Panel`),key:`Panel`}]}}};function q(e,i,a,o,c,l){let d=p,f=w;return n(),r(f,{docs:c.docs},{default:t(()=>[u(d,{header:`Header`,toggleable:``},{default:t(()=>[...i[0]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1},8,[`docs`])}var J=m(K,[[`render`,q]]),Y={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:J},{id:`pt.doc.panel`,label:`Panel PT Options`,component:v,data:C(`Panel`)}]}}},X={class:`doc-main`};function Z(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,X,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Panel Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Q=m(Y,[[`render`,Z]]),ne={};function re(i,a){let o=g;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ie=m(ne,[[`render`,re]]),ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`Panel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:S(`Panel`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`panel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ie}]}]}}},oe={class:`doc-main`};function $(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,oe,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Panel Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var se=m(ae,[[`render`,$]]),ce={data(){return{docs:[{id:`import`,label:`Import`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`toggleable`,label:`Toggleable`,component:G},{id:`template`,label:`Template`,component:V},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:Q,themingDoc:se}}};function le(e,t,i,a,o,s){let c=y;return n(),r(c,{title:`Vue Panel Component`,header:`Panel`,description:`Panel is a grouping component providing with content toggle feature.`,componentDocs:o.docs,apiDocs:[`Panel`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ue=m(ce,[[`render`,le]]);export{ue as default};