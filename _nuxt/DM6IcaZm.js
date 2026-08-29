import{$ as e,Ft as t,H as n,Mt as r,Nt as i,Q as a,R as o,d as s,f as c,k as l,p as u,r as d,u as f,v as p,w as m,y as h}from"./C0jfPRRZ.js";import{t as g}from"./DIQzvK5r.js";import{t as _}from"./BhBxdMxe.js";import{t as v}from"./3o51ckl2.js";import{t as y}from"./BDNMzG2s.js";import{i as b,t as ee}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as j}from"./CiMBWsLk.js";var te={};function M(e,t){let n=S;return o(),s(n,l({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:a(()=>[...t[0]||=[f(`h3`,null,`Screen Reader`,-1),f(`p`,null,[p(` Menu component uses the `),f(`i`,null,`menu`),p(` role and the value to describe the menu can either be provided with `),f(`i`,null,`aria-labelledby`),p(` or `),f(`i`,null,`aria-label`),p(` props. Each list item has a `),f(`i`,null,`menuitem`),p(` role with `),f(`i`,null,`aria-label`),p(` referring to the label of the item and `),f(`i`,null,`aria-disabled`),p(` defined if the item is disabled. `)],-1),f(`p`,null,[p(`In popup mode, the component implicitly manages the `),f(`i`,null,`aria-expanded`),p(`, `),f(`i`,null,`aria-haspopup`),p(` and `),f(`i`,null,`aria-controls`),p(` attributes of the target element to define the relation between the target and the popup.`)],-1),f(`h3`,null,`Keyboard Support`,-1),f(`div`,{class:`doc-tablewrapper`},[f(`table`,{class:`doc-table`},[f(`thead`,null,[f(`tr`,null,[f(`th`,null,`Key`),f(`th`,null,`Function`)])]),f(`tbody`,null,[f(`tr`,null,[f(`td`,null,[f(`i`,null,`tab`)]),f(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`shift`),p(` + `),f(`i`,null,`tab`)]),f(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`enter`)]),f(`td`,null,`Activates the focused menuitem. If menu is in overlay mode, popup gets closes and focus moves to target.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`space`)]),f(`td`,null,`Activates the focused menuitem. If menu is in overlay mode, popup gets closes and focus moves to target.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`escape`)]),f(`td`,null,`If menu is in overlay mode, popup gets closes and focus moves to target.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`down arrow`)]),f(`td`,null,`Moves focus to the next menuitem.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`up arrow`)]),f(`td`,null,`Moves focus to the previous menuitem.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`alt`),p(` + `),f(`i`,null,`up arrow`)]),f(`td`,null,`If menu is in overlay mode, popup gets closes and focus moves to the target.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`home`)]),f(`td`,null,`Moves focus to the first menuitem.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`end`)]),f(`td`,null,`Moves focus to the last menuitem.`)])])])],-1)]]),_:1},16)}var N=y(te,[[`render`,M]]),P={data(){return{items:[{label:`New`,icon:`pi pi-plus`},{label:`Search`,icon:`pi pi-search`}],code:{basic:`
<Menu :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                { label: 'New', icon: 'pi pi-plus' },
                { label: 'Search', icon: 'pi pi-search' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    { label: 'New', icon: 'pi pi-plus' },
    { label: 'Search', icon: 'pi pi-search' }
]);
<\/script>
`}}}},F={class:`card flex justify-center`};function I(e,t,n,r,s,c){let l=S,g=v,_=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Menu requires a collection of menuitems as its `),f(`i`,null,`model`),p(`.`)],-1)]]),_:1},16),f(`div`,F,[h(g,{model:s.items},null,8,[`model`])]),h(_,{code:s.code},null,8,[`code`])],64)}var L=y(P,[[`render`,I]]),R={data(){return{items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Completed`,detail:`No results found`,life:3e3})}}],code:{basic:`
<Menu :model="items" />
<Toast />
`,options:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" />
        <Toast />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'New',
                    icon: 'pi pi-plus',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Success', detail: 'File created', life: 3000 });
                    }
                },
                {
                    label: 'Search',
                    icon: 'pi pi-search',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Search Completed', detail: 'No results found', life: 3000 });
                    }
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" />
        <Toast />
    </div>
</template>

<script setup>
import { ref } from "vue";
import { useToast } from "@wawjs/vue-prime/usetoast";

const toast = useToast();

const items = ref([
    {
        label: 'New',
        icon: 'pi pi-plus',
        command: () => {
            toast.add({ severity: 'success', summary: 'Success', detail: 'File created', life: 3000 });
        }
    },
    {
        label: 'Search',
        icon: 'pi pi-search',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Search Completed', detail: 'No results found', life: 3000 });
        }
    }
]);
<\/script>
`}}}},z={class:`card flex justify-center`};function B(e,t,n,r,s,c){let l=S,g=v,_=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`The `),f(`i`,null,`command`),p(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),f(`div`,z,[h(g,{model:s.items},null,8,[`model`])]),h(_,{code:s.code},null,8,[`code`])],64)}var V=y(R,[[`render`,B]]),H={data(){return{items:[{label:`Documents`,items:[{label:`New`,icon:`pi pi-plus`},{label:`Search`,icon:`pi pi-search`}]},{label:`Profile`,items:[{label:`Settings`,icon:`pi pi-cog`},{label:`Logout`,icon:`pi pi-sign-out`}]}],code:{basic:`
<Menu :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Documents',
                    items: [
                        {
                            label: 'New',
                            icon: 'pi pi-plus'
                        },
                        {
                            label: 'Search',
                            icon: 'pi pi-search'
                        }
                    ]
                },
                {
                    label: 'Profile',
                    items: [
                        {
                            label: 'Settings',
                            icon: 'pi pi-cog'
                        },
                        {
                            label: 'Logout',
                            icon: 'pi pi-sign-out'
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Documents',
        items: [
            {
                label: 'New',
                icon: 'pi pi-plus'
            },
            {
                label: 'Search',
                icon: 'pi pi-search'
            }
        ]
    },
    {
        label: 'Profile',
        items: [
            {
                label: 'Settings',
                icon: 'pi pi-cog'
            },
            {
                label: 'Logout',
                icon: 'pi pi-sign-out'
            }
        ]
    }
]);
<\/script>
`}}}},U={class:`card flex justify-center`};function W(e,t,n,r,s,c){let l=S,g=v,_=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Menu supports single level of grouping by defining children with the `),f(`i`,null,`items`),p(` property.`)],-1)]]),_:1},16),f(`div`,U,[h(g,{model:s.items},null,8,[`model`])]),h(_,{code:s.code},null,8,[`code`])],64)}var G=y(H,[[`render`,W]]),K={data(){return{code:{basic:`
import Menu from '@wawjs/vue-prime/menu';
`}}}};function q(e,t,n,r,a,s){let c=S,l=E;return o(),u(d,null,[h(c,i(m(e.$attrs)),null,16),h(l,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var J=y(K,[[`render`,q]]),Y={data(){return{items:[{label:`Options`,items:[{label:`Refresh`,icon:`pi pi-refresh`},{label:`Export`,icon:`pi pi-upload`}]}],code:{basic:`
<Button type="button" icon="pi pi-ellipsis-v" @click="toggle" aria-haspopup="true" aria-controls="overlay_menu" />
<Menu ref="menu" id="overlay_menu" :model="items" :popup="true" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Button type="button" icon="pi pi-ellipsis-v" @click="toggle" aria-haspopup="true" aria-controls="overlay_menu" />
        <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" />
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
                    label: 'Export',
                    icon: 'pi pi-upload'
                }
            ]
        };
    },
    methods: {
        toggle(event) {
            this.$refs.menu.toggle(event);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button type="button" icon="pi pi-ellipsis-v" @click="toggle" aria-haspopup="true" aria-controls="overlay_menu" />
        <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const menu = ref();
const items = ref([
    {
        label: 'Options',
        items: [
            {
                label: 'Refresh',
                icon: 'pi pi-refresh'
            },
            {
                label: 'Export',
                icon: 'pi pi-upload'
            }
        ]
    }
]);

const toggle = (event) => {
    menu.value.toggle(event);
};
<\/script>
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)},save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},X={class:`card flex justify-center`};function Z(e,t,n,r,s,c){let l=S,g=ee,_=v,y=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Overlay mode is enabled by adding `),f(`i`,null,`popup`),p(` property and calling `),f(`i`,null,`toggle`),p(` function of the menu ref with an event of the target.`)],-1)]]),_:1},16),f(`div`,X,[h(g,{type:`button`,icon:`pi pi-ellipsis-v`,plain:``,onClick:c.toggle,"aria-haspopup":`true`,"aria-controls":`overlay_menu`},null,8,[`onClick`]),h(_,{ref:`menu`,id:`overlay_menu`,model:s.items,popup:!0},null,8,[`model`])]),h(y,{code:s.code},null,8,[`code`])],64)}var Q=y(Y,[[`render`,Z]]),ne={data(){return{items:[{label:`Navigate`,items:[{label:`Router Link`,icon:`pi pi-palette`,route:`/theming/unstyled`},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,url:`https://vuejs.org/`}]}],code:{basic:`
<Menu :model="items">
    <template #item="{ item, props }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                <span :class="item.icon" />
                <span class="ml-2">{{ item.label }}</span>
            </a>
        </router-link>
        <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
        </a>
    </template>
</Menu>
`,options:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items">
            <template #item="{ item, props }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                </a>
            </template>
        </Menu>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Router Link',
                    icon: 'pi pi-palette',
                    route: '/theming/unstyled'
                },
                {
                    label: 'Programmatic',
                    icon: 'pi pi-link',
                    command: () => {
                        this.$router.push('/introduction');
                    }
                },
                {
                    label: 'External',
                    icon: 'pi pi-home',
                    url: 'https://vuejs.org/'
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items">
            <template #item="{ item, props }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                </a>
            </template>
        </Menu>
    </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from 'vue-router';

const router = useRouter();

const items = ref([
    {
        label: 'Router Link',
        icon: 'pi pi-palette',
        route: '/theming/unstyled'
    },
    {
        label: 'Programmatic',
        icon: 'pi pi-link',
        command: () => {
            router.push('/introduction');
        }
    },
    {
        label: 'External',
        icon: 'pi pi-home',
        url: 'https://vuejs.org/'
    }
]);
<\/script>
`}}}},re={class:`card flex justify-center`},ie=[`href`,`onClick`],ae={class:`ml-2`},oe=[`href`,`target`],se={class:`ml-2`};function ce(c,p,g,_,y,ee){let x=S,C=n(`router-link`),w=v,T=E,D=b;return o(),u(d,null,[h(x,i(m(c.$attrs)),{default:a(()=>[...p[0]||=[f(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),f(`div`,re,[h(w,{model:y.items},{item:a(({item:n,props:i})=>[n.route?(o(),s(C,{key:0,to:n.route,custom:``},{default:a(({href:a,navigate:s})=>[e((o(),u(`a`,l({href:a},i.action,{onClick:s}),[f(`span`,{class:r(n.icon)},null,2),f(`span`,ae,t(n.label),1)],16,ie)),[[D]])]),_:2},1032,[`to`])):e((o(),u(`a`,l({key:1,href:n.url,target:n.target},i.action),[f(`span`,{class:r(n.icon)},null,2),f(`span`,se,t(n.label),1)],16,oe)),[[D]])]),_:1},8,[`model`])]),h(T,{code:y.code,hideStackBlitz:``},null,8,[`code`])],64)}var le=y(ne,[[`render`,ce]]),ue={data(){return{items:[{separator:!0},{label:`Documents`,items:[{label:`New`,icon:`pi pi-plus`,shortcut:`⌘+N`},{label:`Search`,icon:`pi pi-search`,shortcut:`⌘+S`}]},{label:`Profile`,items:[{label:`Settings`,icon:`pi pi-cog`,shortcut:`⌘+O`},{label:`Messages`,icon:`pi pi-inbox`,badge:2},{label:`Logout`,icon:`pi pi-sign-out`,shortcut:`⌘+Q`}]},{separator:!0}],code:{basic:`
<Menu :model="items" class="w-full md:w-60">
    <template #start>
        <span class="inline-flex items-center gap-1 px-2 py-2">
            <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
                <path d="..." fill="var(--p-primary-color)" />
                <path d="..." fill="var(--p-text-color)" />
            </svg>
            <span class="text-xl font-semibold">PRIME<span class="text-primary">APP</span></span>
        </span>
    </template>
    <template #submenulabel="{ item }">
        <span class="text-primary font-bold">{{ item.label }}</span>
    </template>
    <template #item="{ item, props }">
        <a v-ripple class="flex items-center" v-bind="props.action">
            <span :class="item.icon" />
            <span>{{ item.label }}</span>
            <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
            <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
        </a>
    </template>
    <template #end>
        <button v-ripple class="relative overflow-hidden w-full border-0 bg-transparent flex items-start p-2 pl-4 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-none cursor-pointer transition-colors duration-200">
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" class="mr-2" shape="circle" />
            <span class="inline-flex flex-col items-start">
                <span class="font-bold">Amy Elsner</span>
                <span class="text-sm">Admin</span>
            </span>
        </button>
    </template>
</Menu>
`,options:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" class="w-full md:w-60">
            <template #start>
                <span class="inline-flex items-center gap-1 px-2 py-2">
                    <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
                        <path
                            d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                            fill="var(--p-primary-color)"
                        />
                        <path
                            d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                            fill="var(--p-text-color)"
                        />
                    </svg>
                    <span class="text-xl font-semibold">PRIME<span class="text-primary">APP</span></span>
                </span>
            </template>
            <template #submenulabel="{ item }">
                <span class="text-primary font-bold">{{ item.label }}</span>
            </template>
            <template #item="{ item, props }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span :class="item.icon" />
                    <span>{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                </a>
            </template>
            <template #end>
                <button v-ripple class="relative overflow-hidden w-full border-0 bg-transparent flex items-start p-2 pl-4 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-none cursor-pointer transition-colors duration-200">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" class="mr-2" shape="circle" />
                    <span class="inline-flex flex-col items-start">
                        <span class="font-bold">Amy Elsner</span>
                        <span class="text-sm">Admin</span>
                    </span>
                </button>
            </template>
        </Menu>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    separator: true
                },
                {
                    label: 'Documents',
                    items: [
                        {
                            label: 'New',
                            icon: 'pi pi-plus',
                            shortcut: '⌘+N'
                        },
                        {
                            label: 'Search',
                            icon: 'pi pi-search',
                            shortcut: '⌘+S'
                        }
                    ]
                },
                {
                    label: 'Profile',
                    items: [
                        {
                            label: 'Settings',
                            icon: 'pi pi-cog',
                            shortcut: '⌘+O'
                        },
                        {
                            label: 'Messages',
                            icon: 'pi pi-inbox',
                            badge: 2
                        },
                        {
                            label: 'Logout',
                            icon: 'pi pi-sign-out',
                            shortcut: '⌘+Q'
                        }
                    ]
                },
                {
                    separator: true
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Menu :model="items" class="w-full md:w-60">
            <template #start>
                <span class="inline-flex items-center gap-1 px-2 py-2">
                    <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
                        <path
                            d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                            fill="var(--p-primary-color)"
                        />
                        <path
                            d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                            fill="var(--p-text-color)"
                        />
                    </svg>
                    <span class="text-xl font-semibold">PRIME<span class="text-primary">APP</span></span>
                </span>
            </template>
            <template #submenulabel="{ item }">
                <span class="text-primary font-bold">{{ item.label }}</span>
            </template>
            <template #item="{ item, props }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span :class="item.icon" />
                    <span>{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                </a>
            </template>
            <template #end>
                <button v-ripple class="relative overflow-hidden w-full border-0 bg-transparent flex items-start p-2 pl-4 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-none cursor-pointer transition-colors duration-200">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" class="mr-2" shape="circle" />
                    <span class="inline-flex flex-col items-start">
                        <span class="font-bold">Amy Elsner</span>
                        <span class="text-sm">Admin</span>
                    </span>
                </button>
            </template>
        </Menu>
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        separator: true
    },
    {
        label: 'Documents',
        items: [
            {
                label: 'New',
                icon: 'pi pi-plus',
                shortcut: '⌘+N'
            },
            {
                label: 'Search',
                icon: 'pi pi-search',
                shortcut: '⌘+S'
            }
        ]
    },
    {
        label: 'Profile',
        items: [
            {
                label: 'Settings',
                icon: 'pi pi-cog',
                shortcut: '⌘+O'
            },
            {
                label: 'Messages',
                icon: 'pi pi-inbox',
                badge: 2
            },
            {
                label: 'Logout',
                icon: 'pi pi-sign-out',
                shortcut: '⌘+Q'
            }
        ]
    },
    {
        separator: true
    }
]);
<\/script>
`}}}},de={class:`card flex justify-center`},fe={class:`text-primary font-bold`},pe={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},me={class:`relative overflow-hidden w-full border-0 bg-transparent flex items-start p-2 pl-4 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-none cursor-pointer transition-colors duration-200`};function he(n,y,ee,x,C,w){let T=S,D=_,O=g,k=v,A=E,j=b;return o(),u(d,null,[h(T,i(m(n.$attrs)),{default:a(()=>[...y[0]||=[f(`p`,null,[p(` Menu offers item customization with the `),f(`i`,null,`item`),p(` template that receives the menuitem instance from the model as a parameter. The submenu label has its own `),f(`i`,null,`submenulabel`),p(` template, additional slots named `),f(`i`,null,`start`),p(` and `),f(`i`,null,`end`),p(` are provided to embed content before or after the menu. `)],-1)]]),_:1},16),f(`div`,de,[h(k,{model:C.items,class:`w-full md:w-60`},{start:a(()=>[...y[1]||=[f(`span`,{class:`inline-flex items-center gap-1 px-2 py-2`},[f(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,class:`h-8`},[f(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),f(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})]),f(`span`,{class:`text-xl font-semibold`},[p(`PRIME`),f(`span`,{class:`text-primary`},`APP`)])],-1)]]),submenulabel:a(({item:e})=>[f(`span`,fe,t(e.label),1)]),item:a(({item:n,props:i})=>[e((o(),u(`a`,l({class:`flex items-center`},i.action),[f(`span`,{class:r(n.icon)},null,2),f(`span`,null,t(n.label),1),n.badge?(o(),s(D,{key:0,class:`ml-auto`,value:n.badge},null,8,[`value`])):c(``,!0),n.shortcut?(o(),u(`span`,pe,t(n.shortcut),1)):c(``,!0)],16)),[[j]])]),end:a(()=>[e((o(),u(`button`,me,[h(O,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,class:`mr-2`,shape:`circle`}),y[2]||=f(`span`,{class:`inline-flex flex-col items-start`},[f(`span`,{class:`font-bold`},`Amy Elsner`),f(`span`,{class:`text-sm`},`Admin`)],-1)])),[[j]])]),_:1},8,[`model`])]),h(A,{code:C.code},null,8,[`code`])],64)}var ge=y(ue,[[`render`,he]]),_e={data(){return{items:[{label:`Documents`,items:[{label:`New`,icon:`pi pi-plus`},{label:`Search`,icon:`pi pi-search`}]},{separator:!0},{label:`Profile`,items:[{label:`Settings`,icon:`pi pi-cog`},{label:`Logout`,icon:`pi pi-sign-out`}]}],docs:[{data:k(`Menu`),key:`Menu`}]}}};function ve(e,t,n,r,i,c){let l=v,u=A;return o(),s(u,{docs:i.docs},{default:a(()=>[h(l,{model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var ye=y(_e,[[`render`,ve]]),be={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ye},{id:`pt.doc.menu`,label:`Menu PT Options`,component:w,data:k(`Menu`)}]}}},$={class:`doc-main`};function xe(e,t,n,r,i,a){let s=x,c=C;return o(),u(d,null,[f(`div`,$,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`Menu Pass Through`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var Se=y(be,[[`render`,xe]]),Ce={};function we(e,t){let n=S;return o(),s(n,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(` Visit `),f(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),p(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Te=y(Ce,[[`render`,we]]),Ee={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`Menu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`Menu`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`menu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Te}]}]}}},De={class:`doc-main`};function Oe(e,t,n,r,i,a){let s=x,c=C;return o(),u(d,null,[f(`div`,De,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`Menu Theming`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var ke=y(Ee,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`import`,label:`Import`,component:J},{id:`basic`,label:`Basic`,component:L},{id:`group`,label:`Group`,component:G},{id:`popup`,label:`Popup`,component:Q},{id:`template`,label:`Template`,component:ge},{id:`command`,label:`Command`,component:V},{id:`router`,label:`Router`,component:le},{id:`accessibility`,label:`Accessibility`,component:N}],ptComponent:Se,themingDoc:ke}}};function je(e,t,n,r,i,a){let c=T;return o(),s(c,{title:`Vue Menu Component`,header:`Menu`,description:`Menu displays a list of items in vertical orientation.`,componentDocs:i.docs,apiDocs:[`Menu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Me=y(Ae,[[`render`,je]]);export{Me as default};