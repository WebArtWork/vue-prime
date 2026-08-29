import{$ as e,Ft as t,H as n,Mt as r,Nt as i,Q as a,R as o,d as s,f as c,k as l,p as u,r as d,u as f,v as p,w as m,y as h}from"./C0jfPRRZ.js";import{t as g}from"./DIQzvK5r.js";import{t as _}from"./BhBxdMxe.js";import{t as ee}from"./Bu2I9Izl.js";import{t as v}from"./CnyerDTw.js";import{t as y}from"./BDNMzG2s.js";import{i as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as j}from"./CiMBWsLk.js";var M={};function N(e,t){let r=n(`router-link`),i=S;return o(),s(i,l({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:a(()=>[t[23]||=f(`h3`,null,`Screen Reader`,-1),t[24]||=f(`p`,null,[p(` Menubar component uses the `),f(`i`,null,`menubar`),p(` role and the value to describe the menu can either be provided with `),f(`i`,null,`aria-labelledby`),p(` or `),f(`i`,null,`aria-label`),p(` props. Each list item has a `),f(`i`,null,`menuitem`),p(` role with `),f(`i`,null,`aria-label`),p(` referring to the label of the item and `),f(`i`,null,`aria-disabled`),p(` defined if the item is disabled. A submenu within a MenuBar uses the `),f(`i`,null,`menu`),p(` role with an `),f(`i`,null,`aria-labelledby`),p(` defined as the id of the submenu root menuitem label. In addition, menuitems that open a submenu have `),f(`i`,null,`aria-haspopup`),p(`, `),f(`i`,null,`aria-expanded`),p(` and `),f(`i`,null,`aria-controls`),p(` to define the relation between the item and the submenu. `)],-1),f(`p`,null,[t[1]||=p(` In mobile viewports, a menu icon appears with a `,-1),t[2]||=f(`i`,null,`button`,-1),t[3]||=p(` role along with `,-1),t[4]||=f(`i`,null,`aria-haspopup`,-1),t[5]||=p(`, `,-1),t[6]||=f(`i`,null,`aria-expanded`,-1),t[7]||=p(` and `,-1),t[8]||=f(`i`,null,`aria-controls`,-1),t[9]||=p(` to manage the relation between the overlay menubar and the button. The value to describe the button can be defined `,-1),t[10]||=f(`i`,null,`aria-label`,-1),t[11]||=p(` or `,-1),t[12]||=f(`i`,null,`aria-labelledby`,-1),t[13]||=p(` specified using `,-1),t[14]||=f(`i`,null,`buttonProps`,-1),t[15]||=p(`, by default `,-1),t[16]||=f(`i`,null,`navigation`,-1),t[17]||=p(` key of the `,-1),t[18]||=f(`i`,null,`aria`,-1),t[19]||=p(` property from the `,-1),h(r,{to:`/configuration/#locale`},{default:a(()=>[...t[0]||=[p(`locale`,-1)]]),_:1}),t[20]||=p(` API as the `,-1),t[21]||=f(`i`,null,`aria-label`,-1),t[22]||=p(`. `,-1)]),t[25]||=f(`h3`,null,`Keyboard Support`,-1),t[26]||=f(`div`,{class:`doc-tablewrapper`},[f(`table`,{class:`doc-table`},[f(`thead`,null,[f(`tr`,null,[f(`th`,null,`Key`),f(`th`,null,`Function`)])]),f(`tbody`,null,[f(`tr`,null,[f(`td`,null,[f(`i`,null,`tab`)]),f(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`shift`),p(` + `),f(`i`,null,`tab`)]),f(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`enter`)]),f(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`space`)]),f(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`escape`)]),f(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`down arrow`)]),f(`td`,null,`If focus is on a root element, open a submenu and moves focus to the first element in the submenu otherwise moves focus to the next menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`up arrow`)]),f(`td`,null,`If focus is on a root element, opens a submenu and moves focus to the last element in the submenu otherwise moves focus to the previous menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`right arrow`)]),f(`td`,null,`If focus is on a root element, moves focus to the next menuitem otherwise opens a submenu if there is one available and moves focus to the first item.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`left arrow`)]),f(`td`,null,`If focus is on a root element, moves focus to the previous menuitem otherwise closes a submenu and moves focus to the root item of the closed submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`home`)]),f(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`end`)]),f(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`any printable character`)]),f(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]),_:1},16)}var te=y(M,[[`render`,N]]),P={};function F(e,t){let n=S;return o(),s(n,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(` Menubar is a simple horizontal navigation component, for advanced use cases consider `),f(`a`,{href:`https://primeblocks.org/marketing/navbar`,target:`_blank`,rel:`noopener noreferrer`},`Marketing`),p(` and `),f(`a`,{href:`https://primeblocks.org/application/navbar`,target:`_blank`,rel:`noopener noreferrer`},`Application`),p(` NavBars in PrimeBlocks or `),f(`a`,{href:`https://webartwork.github.io/vue-prime/templates`,target:`_blank`,rel:`noopener noreferrer`},`templates`),p(` with horizontal menus in application templates. `)],-1)]]),_:1},16)}var I=y(P,[[`render`,F]]),L={data(){return{items:[{label:`Home`,icon:`pi pi-home`},{label:`Features`,icon:`pi pi-star`},{label:`Projects`,icon:`pi pi-search`,items:[{label:`Components`,icon:`pi pi-bolt`},{label:`Blocks`,icon:`pi pi-server`},{label:`UI Kit`,icon:`pi pi-pencil`},{label:`Templates`,icon:`pi pi-palette`,items:[{label:`Apollo`,icon:`pi pi-palette`},{label:`Ultima`,icon:`pi pi-palette`}]}]},{label:`Contact`,icon:`pi pi-envelope`}],code:{basic:`
<Menubar :model="items" />
`,options:`
<template>
    <div class="card">
        <Menubar :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Home',
                    icon: 'pi pi-home'
                },
                {
                    label: 'Features',
                    icon: 'pi pi-star'
                },
                {
                    label: 'Projects',
                    icon: 'pi pi-search',
                    items: [
                        {
                            label: 'Components',
                            icon: 'pi pi-bolt'
                        },
                        {
                            label: 'Blocks',
                            icon: 'pi pi-server'
                        },
                        {
                            label: 'UI Kit',
                            icon: 'pi pi-pencil'
                        },
                        {
                            label: 'Templates',
                            icon: 'pi pi-palette',
                            items: [
                                {
                                    label: 'Apollo',
                                    icon: 'pi pi-palette'
                                },
                                {
                                    label: 'Ultima',
                                    icon: 'pi pi-palette'
                                }
                            ]
                        }
                    ]
                },
                {
                    label: 'Contact',
                    icon: 'pi pi-envelope'
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Menubar :model="items" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Home',
        icon: 'pi pi-home'
    },
    {
        label: 'Features',
        icon: 'pi pi-star'
    },
    {
        label: 'Projects',
        icon: 'pi pi-search',
        items: [
            {
                label: 'Components',
                icon: 'pi pi-bolt'
            },
            {
                label: 'Blocks',
                icon: 'pi pi-server'
            },
            {
                label: 'UI Kit',
                icon: 'pi pi-pencil'
            },
            {
                label: 'Templates',
                icon: 'pi pi-palette',
                items: [
                    {
                        label: 'Apollo',
                        icon: 'pi pi-palette'
                    },
                    {
                        label: 'Ultima',
                        icon: 'pi pi-palette'
                    }
                ]
            }
        ]
    },
    {
        label: 'Contact',
        icon: 'pi pi-envelope'
    }
]);
<\/script>
`}}}},R={class:`card`};function z(e,t,n,r,s,c){let l=S,g=v,_=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Menubar requires a collection of menuitems as its `),f(`i`,null,`model`),p(`.`)],-1)]]),_:1},16),f(`div`,R,[h(g,{model:s.items},null,8,[`model`])]),h(_,{code:s.code},null,8,[`code`])],64)}var B=y(L,[[`render`,z]]),V={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Print`,icon:`pi pi-print`,command:()=>{this.$toast.add({severity:`error`,summary:`Error`,detail:`No printer connected`,life:3e3})}}]},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Results`,detail:`No results found`,life:3e3})}},{separator:!0},{label:`Sync`,icon:`pi pi-cloud`,items:[{label:`Import`,icon:`pi pi-cloud-download`,command:()=>{this.$toast.add({severity:`info`,summary:`Downloads`,detail:`Downloaded from cloud`,life:3e3})}},{label:`Export`,icon:`pi pi-cloud-upload`,command:()=>{this.$toast.add({severity:`info`,summary:`Shared`,detail:`Exported to cloud`,life:3e3})}}]}],code:{basic:`
<Menubar :model="items" />
<Toast />
`,options:`
<template>
    <div class="card">
        <Menubar :model="items" />
        <Toast />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'File',
                    icon: 'pi pi-file',
                    items: [
                        {
                            label: 'New',
                            icon: 'pi pi-plus',
                            command: () => {
                                this.$toast.add({ severity: 'success', summary: 'Success', detail: 'File created', life: 3000 });
                            }
                        },
                        {
                            label: 'Print',
                            icon: 'pi pi-print',
                            command: () => {
                                this.$toast.add({ severity: 'error', summary: 'Error', detail: 'No printer connected', life: 3000 });
                            }
                        }
                    ]
                },
                {
                    label: 'Search',
                    icon: 'pi pi-search',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Search Results', detail: 'No results found', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Sync',
                    icon: 'pi pi-cloud',
                    items: [
                        {
                            label: 'Import',
                            icon: 'pi pi-cloud-download',
                            command: () => {
                                this.$toast.add({ severity: 'info', summary: 'Downloads', detail: 'Downloaded from cloud', life: 3000 });
                            }
                        },
                        {
                            label: 'Export',
                            icon: 'pi pi-cloud-upload',
                            command: () => {
                                this.$toast.add({ severity: 'info', summary: 'Shared', detail: 'Exported to cloud', life: 3000 });
                            }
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
    <div class="card">
        <Menubar :model="items" />
        <Toast />
    </div>
</template>

<script setup>
import { ref } from "vue";
import { useToast } from "@wawjs/vue-prime/usetoast";

const toast = useToast();

const items = ref([
    {
        label: 'File',
        icon: 'pi pi-file',
        items: [
            {
                label: 'New',
                icon: 'pi pi-plus',
                command: () => {
                    toast.add({ severity: 'success', summary: 'Success', detail: 'File created', life: 3000 });
                }
            },
            {
                label: 'Print',
                icon: 'pi pi-print',
                command: () => {
                    toast.add({ severity: 'error', summary: 'Error', detail: 'No printer connected', life: 3000 });
                }
            }
        ]
    },
    {
        label: 'Search',
        icon: 'pi pi-search',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Search Results', detail: 'No results found', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Sync',
        icon: 'pi pi-cloud',
        items: [
            {
                label: 'Import',
                icon: 'pi pi-cloud-download',
                command: () => {
                    toast.add({ severity: 'info', summary: 'Downloads', detail: 'Downloaded from cloud', life: 3000 });
                }
            },
            {
                label: 'Export',
                icon: 'pi pi-cloud-upload',
                command: () => {
                    toast.add({ severity: 'info', summary: 'Shared', detail: 'Exported to cloud', life: 3000 });
                }
            }
        ]
    }
]);
<\/script>
`}}}},H={class:`card`};function U(e,t,n,r,s,c){let l=S,g=v,_=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`The `),f(`i`,null,`command`),p(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),f(`div`,H,[h(g,{model:s.items},null,8,[`model`])]),h(_,{code:s.code},null,8,[`code`])],64)}var W=y(V,[[`render`,U]]),G={data(){return{code:{basic:`
import Menubar from '@wawjs/vue-prime/menubar';
`}}}};function K(e,t,n,r,a,s){let c=S,l=E;return o(),u(d,null,[h(c,i(m(e.$attrs)),null,16),h(l,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var q=y(G,[[`render`,K]]),J={data(){return{items:[{label:`Router`,icon:`pi pi-palette`,items:[{label:`Styled`,route:`/theming/styled`},{label:`Unstyled`,route:`/theming/unstyled`}]},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,items:[{label:`Vue.js`,url:`https://vuejs.org/`},{label:`Vite.js`,url:`https://vitejs.dev/`}]}],code:{basic:`
<Menubar :model="items">
    <template #item="{ item, props, hasSubmenu }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                <span :class="item.icon" />
                <span>{{ item.label }}</span>
            </a>
        </router-link>
        <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
            <span :class="item.icon" />
            <span>{{ item.label }}</span>
            <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
        </a>
    </template>
</Menubar>
`,options:`
<template>
    <div class="card">
        <Menubar :model="items">
            <template #item="{ item, props, hasSubmenu }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                        <span :class="item.icon" />
                        <span>{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                    <span :class="item.icon" />
                    <span>{{ item.label }}</span>
                    <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
                </a>
            </template>
        </Menubar>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Router',
                    icon: 'pi pi-palette',
                    items: [
                        {
                            label: 'Styled',
                            route: '/theming/styled'
                        },
                        {
                            label: 'Unstyled',
                            route: '/theming/unstyled'
                        }
                    ]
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
                    items: [
                        {
                            label: 'Vue.js',
                            url: 'https://vuejs.org/'
                        },
                        {
                            label: 'Vite.js',
                            url: 'https://vitejs.dev/'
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
    <div class="card">
        <Menubar :model="items">
            <template #item="{ item, props, hasSubmenu }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                        <span :class="item.icon" />
                        <span>{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                    <span :class="item.icon" />
                    <span>{{ item.label }}</span>
                    <span v-if="hasSubmenu" class="pi pi-fw pi-angle-down" />
                </a>
            </template>
        </Menubar>
    </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from 'vue-router';

const router = useRouter();

const items = ref([
    {
        label: 'Router',
        icon: 'pi pi-palette',
        items: [
            {
                label: 'Styled',
                route: '/theming/styled'
            },
            {
                label: 'Unstyled',
                route: '/theming/unstyled'
            }
        ]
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
        items: [
            {
                label: 'Vue.js',
                url: 'https://vuejs.org/'
            },
            {
                label: 'Vite.js',
                url: 'https://vitejs.dev/'
            }
        ]
    }
]);
<\/script>
`}}}},Y={class:`card`},X=[`href`,`onClick`],Z=[`href`,`target`],Q={key:0,class:`pi pi-fw pi-angle-down`};function ne(p,g,_,ee,y,x){let C=S,w=n(`router-link`),T=v,D=E,O=b;return o(),u(d,null,[h(C,i(m(p.$attrs)),{default:a(()=>[...g[0]||=[f(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),f(`div`,Y,[h(T,{model:y.items},{item:a(({item:n,props:i,hasSubmenu:d})=>[n.route?(o(),s(w,{key:0,to:n.route,custom:``},{default:a(({href:a,navigate:s})=>[e((o(),u(`a`,l({href:a},i.action,{onClick:s}),[f(`span`,{class:r(n.icon)},null,2),f(`span`,null,t(n.label),1)],16,X)),[[O]])]),_:2},1032,[`to`])):e((o(),u(`a`,l({key:1,href:n.url,target:n.target},i.action),[f(`span`,{class:r(n.icon)},null,2),f(`span`,null,t(n.label),1),d?(o(),u(`span`,Q)):c(``,!0)],16,Z)),[[O]])]),_:1},8,[`model`])]),h(D,{code:y.code,hideStackBlitz:``},null,8,[`code`])],64)}var re=y(J,[[`render`,ne]]),ie={data(){return{items:[{label:`Home`,icon:`pi pi-home`},{label:`Projects`,icon:`pi pi-search`,badge:3,items:[{label:`Core`,icon:`pi pi-bolt`,shortcut:`⌘+S`},{label:`Blocks`,icon:`pi pi-server`,shortcut:`⌘+B`},{separator:!0},{label:`UI Kit`,icon:`pi pi-pencil`,shortcut:`⌘+U`}]}],code:{basic:`
<Menubar :model="items">
    <template #start>
        <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
            <path d="..." fill="var(--p-primary-color)" />
            <path d="..." fill="var(--p-text-color)" />
        </svg>
    </template>
    <template #item="{ item, props, hasSubmenu, root }">
        <a v-ripple class="flex items-center" v-bind="props.action">
            <span>{{ item.label }}</span>
            <Badge v-if="item.badge" :class="{ 'ml-auto': !root, 'ml-2': root }" :value="item.badge" />
            <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
            <i v-if="hasSubmenu" :class="['pi pi-angle-down ml-auto', { 'pi-angle-down': root, 'pi-angle-right': !root }]"></i>
        </a>
    </template>
    <template #end>
        <div class="flex items-center gap-2">
            <InputText placeholder="Search" type="text" class="w-32 sm:w-auto" />
            <Avatar image="/images/avatar/amyelsner.png" shape="circle" />
        </div>
    </template>
</Menubar>
`,options:`
<template>
    <div class="card">
        <Menubar :model="items">
            <template #start>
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
            </template>
            <template #item="{ item, props, hasSubmenu, root }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span>{{ item.label }}</span>
                    <Badge v-if="item.badge" :class="{ 'ml-auto': !root, 'ml-2': root }" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                    <i v-if="hasSubmenu" :class="['pi pi-angle-down ml-auto', { 'pi-angle-down': root, 'pi-angle-right': !root }]"></i>
                </a>
            </template>
            <template #end>
                <div class="flex items-center gap-2">
                    <InputText placeholder="Search" type="text" class="w-32 sm:w-auto" />
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                </div>
            </template>
        </Menubar>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Home',
                    icon: 'pi pi-home'
                },
                {
                    label: 'Projects',
                    icon: 'pi pi-search',
                    badge: 3,
                    items: [
                        {
                            label: 'Core',
                            icon: 'pi pi-bolt',
                            shortcut: '⌘+S'
                        },
                        {
                            label: 'Blocks',
                            icon: 'pi pi-server',
                            shortcut: '⌘+B'
                        },
                        {
                            separator: true
                        },
                        {
                            label: 'UI Kit',
                            icon: 'pi pi-pencil',
                            shortcut: '⌘+U'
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
    <div class="card">
        <Menubar :model="items">
            <template #start>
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
            </template>
            <template #item="{ item, props, hasSubmenu, root }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span>{{ item.label }}</span>
                    <Badge v-if="item.badge" :class="{ 'ml-auto': !root, 'ml-2': root }" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                    <i v-if="hasSubmenu" :class="['pi pi-angle-down ml-auto', { 'pi-angle-down': root, 'pi-angle-right': !root }]"></i>
                </a>
            </template>
            <template #end>
                <div class="flex items-center gap-2">
                    <InputText placeholder="Search" type="text" class="w-32 sm:w-auto" />
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                </div>
            </template>
        </Menubar>
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Home',
        icon: 'pi pi-home'
    },
    {
        label: 'Projects',
        icon: 'pi pi-search',
        badge: 3,
        items: [
            {
                label: 'Core',
                icon: 'pi pi-bolt',
                shortcut: '⌘+S'
            },
            {
                label: 'Blocks',
                icon: 'pi pi-server',
                shortcut: '⌘+B'
            },
            {
                separator: true
            },
            {
                label: 'UI Kit',
                icon: 'pi pi-pencil',
                shortcut: '⌘+U'
            }
        ]
    }
]);
<\/script>
`}}}},ae={class:`card`},oe={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},se={class:`flex items-center gap-2`};function ce(n,y,x,C,w,T){let D=S,O=_,k=ee,A=g,j=v,M=E,N=b;return o(),u(d,null,[h(D,i(m(n.$attrs)),{default:a(()=>[...y[0]||=[f(`p`,null,[p(` Menubar offers item customization with the `),f(`i`,null,`item`),p(` template that receives the menuitem instance from the model as a parameter. Additional slots named `),f(`i`,null,`start`),p(` and `),f(`i`,null,`end`),p(` are provided to embed content before or after the menu. `)],-1)]]),_:1},16),f(`div`,ae,[h(j,{model:w.items},{start:a(()=>[...y[1]||=[f(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,class:`h-8`},[f(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),f(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),item:a(({item:n,props:i,hasSubmenu:a,root:d})=>[e((o(),u(`a`,l({class:`flex items-center`},i.action),[f(`span`,null,t(n.label),1),n.badge?(o(),s(O,{key:0,class:r({"ml-auto":!d,"ml-2":d}),value:n.badge},null,8,[`class`,`value`])):c(``,!0),n.shortcut?(o(),u(`span`,oe,t(n.shortcut),1)):c(``,!0),a?(o(),u(`i`,{key:2,class:r([`pi pi-angle-down ml-auto`,{"pi-angle-down":d,"pi-angle-right":!d}])},null,2)):c(``,!0)],16)),[[N]])]),end:a(()=>[f(`div`,se,[h(k,{placeholder:`Search`,type:`text`,class:`w-36`}),h(A,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`})])]),_:1},8,[`model`])]),h(M,{code:w.code},null,8,[`code`])],64)}var le=y(ie,[[`render`,ce]]),ue={data(){return{items:[{label:`Home`,icon:`pi pi-home`},{label:`Features`,icon:`pi pi-star`},{label:`Projects`,icon:`pi pi-search`,items:[{label:`Components`,icon:`pi pi-bolt`},{label:`Blocks`,icon:`pi pi-server`},{label:`UI Kit`,icon:`pi pi-pencil`},{label:`Templates`,icon:`pi pi-palette`,items:[{label:`Apollo`,icon:`pi pi-palette`},{label:`Ultima`,icon:`pi pi-palette`}]}]},{label:`Contact`,icon:`pi pi-envelope`}],docs:[{data:k(`Menubar`),key:`Menubar`}]}}};function de(e,t,n,r,i,c){let l=v,u=A;return o(),s(u,{docs:i.docs},{default:a(()=>[h(l,{model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var fe=y(ue,[[`render`,de]]),pe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:fe},{id:`pt.doc.menubar`,label:`Menubar PT Options`,component:w,data:k(`Menubar`)}]}}},me={class:`doc-main`};function he(e,t,n,r,i,a){let s=x,c=C;return o(),u(d,null,[f(`div`,me,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`Menubar Pass Through`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var ge=y(pe,[[`render`,he]]),_e={};function ve(e,t){let n=S;return o(),s(n,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(` Visit `),f(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),p(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ye=y(_e,[[`render`,ve]]),be={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`Menubar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`Menubar`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`menubar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ye}]}]}}},$={class:`doc-main`};function xe(e,t,n,r,i,a){let s=x,c=C;return o(),u(d,null,[f(`div`,$,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`Menubar Theming`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var Se=y(be,[[`render`,xe]]),Ce={data(){return{docs:[{id:`import`,label:`Import`,component:q},{id:`basic`,label:`Basic`,component:B},{id:`advanced`,label:`Advanced`,component:I},{id:`template`,label:`Template`,component:le},{id:`command`,label:`Command`,component:W},{id:`router`,label:`Router`,component:re},{id:`accessibility`,label:`Accessibility`,component:te}],ptComponent:ge,themingDoc:Se}}};function we(e,t,n,r,i,a){let c=T;return o(),s(c,{title:`Vue Navbar Component`,header:`Menubar`,description:`Menubar also known as Navbar, is a horizontal menu component.`,componentDocs:i.docs,apiDocs:[`Menubar`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Te=y(Ce,[[`render`,we]]);export{Te as default};