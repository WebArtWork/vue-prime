//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,br as d,c as f,jr as p,lr as m,nr as h,pr as g,r as _,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./DG3F1mCm.js";import{t as C}from"./DOkw7HVA.js";import{t as w}from"./CedwN2Mo.js";import{t as T}from"./DEJ96EHj.js";import{r as E,t as ee}from"./CX0eGGVu.js";import{n as D,r as O,t as k}from"./BVho7Rb6.js";import{t as A}from"./DPxNq1LU.js";import{t as j}from"./D16u7m1l.js";var M={};function N(e,t){let i=g(`router-link`);return m(),s(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[t[23]||=n(`h3`,null,`Screen Reader`,-1),t[24]||=n(`p`,null,[r(` Menubar component uses the `),n(`i`,null,`menubar`),r(` role and the value to describe the menu can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. Each list item has a `),n(`i`,null,`menuitem`),r(` role with `),n(`i`,null,`aria-label`),r(` referring to the label of the item and `),n(`i`,null,`aria-disabled`),r(` defined if the item is disabled. A submenu within a MenuBar uses the `),n(`i`,null,`menu`),r(` role with an `),n(`i`,null,`aria-labelledby`),r(` defined as the id of the submenu root menuitem label. In addition, menuitems that open a submenu have `),n(`i`,null,`aria-haspopup`),r(`, `),n(`i`,null,`aria-expanded`),r(` and `),n(`i`,null,`aria-controls`),r(` to define the relation between the item and the submenu. `)],-1),n(`p`,null,[t[1]||=r(` In mobile viewports, a menu icon appears with a `,-1),t[2]||=n(`i`,null,`button`,-1),t[3]||=r(` role along with `,-1),t[4]||=n(`i`,null,`aria-haspopup`,-1),t[5]||=r(`, `,-1),t[6]||=n(`i`,null,`aria-expanded`,-1),t[7]||=r(` and `,-1),t[8]||=n(`i`,null,`aria-controls`,-1),t[9]||=r(` to manage the relation between the overlay menubar and the button. The value to describe the button can be defined `,-1),t[10]||=n(`i`,null,`aria-label`,-1),t[11]||=r(` or `,-1),t[12]||=n(`i`,null,`aria-labelledby`,-1),t[13]||=r(` specified using `,-1),t[14]||=n(`i`,null,`buttonProps`,-1),t[15]||=r(`, by default `,-1),t[16]||=n(`i`,null,`navigation`,-1),t[17]||=r(` key of the `,-1),t[18]||=n(`i`,null,`aria`,-1),t[19]||=r(` property from the `,-1),l(i,{to:`/configuration/#locale`},{default:v(()=>[...t[0]||=[r(`locale`,-1)]]),_:1}),t[20]||=r(` API as the `,-1),t[21]||=n(`i`,null,`aria-label`,-1),t[22]||=r(`. `,-1)]),t[25]||=n(`h3`,null,`Keyboard Support`,-1),t[26]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`If focus is on a root element, open a submenu and moves focus to the first element in the submenu otherwise moves focus to the next menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`If focus is on a root element, opens a submenu and moves focus to the last element in the submenu otherwise moves focus to the previous menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`If focus is on a root element, moves focus to the next menuitem otherwise opens a submenu if there is one available and moves focus to the first item.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`If focus is on a root element, moves focus to the previous menuitem otherwise closes a submenu and moves focus to the root item of the closed submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]),_:1},16)}var P=u(M,[[`render`,N]]),F={};function I(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Menubar is a simple horizontal navigation component, for advanced use cases consider `),n(`a`,{href:`https://primeblocks.org/marketing/navbar`,target:`_blank`,rel:`noopener noreferrer`},`Marketing`),r(` and `),n(`a`,{href:`https://primeblocks.org/application/navbar`,target:`_blank`,rel:`noopener noreferrer`},`Application`),r(` NavBars in PrimeBlocks or `),n(`a`,{href:`https://webartwork.github.io/vue-prime/templates`,target:`_blank`,rel:`noopener noreferrer`},`templates`),r(` with horizontal menus in application templates. `)],-1)]]),_:1},16)}var L=u(F,[[`render`,I]]),R={data(){return{items:[{label:`Home`,icon:`pi pi-home`},{label:`Features`,icon:`pi pi-star`},{label:`Projects`,icon:`pi pi-search`,items:[{label:`Components`,icon:`pi pi-bolt`},{label:`Blocks`,icon:`pi pi-server`},{label:`UI Kit`,icon:`pi pi-pencil`},{label:`Templates`,icon:`pi pi-palette`,items:[{label:`Apollo`,icon:`pi pi-palette`},{label:`Ultima`,icon:`pi pi-palette`}]}]},{label:`Contact`,icon:`pi pi-envelope`}],code:{basic:`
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
`}}}},z={class:`card`};function B(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`Menubar requires a collection of menuitems as its `),n(`i`,null,`model`),r(`.`)],-1)]]),_:1},16),n(`div`,z,[l(S,{model:u.items},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var V=u(R,[[`render`,B]]),H={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Print`,icon:`pi pi-print`,command:()=>{this.$toast.add({severity:`error`,summary:`Error`,detail:`No printer connected`,life:3e3})}}]},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Results`,detail:`No results found`,life:3e3})}},{separator:!0},{label:`Sync`,icon:`pi pi-cloud`,items:[{label:`Import`,icon:`pi pi-cloud-download`,command:()=>{this.$toast.add({severity:`info`,summary:`Downloads`,detail:`Downloaded from cloud`,life:3e3})}},{label:`Export`,icon:`pi pi-cloud-upload`,command:()=>{this.$toast.add({severity:`info`,summary:`Shared`,detail:`Exported to cloud`,life:3e3})}}]}],code:{basic:`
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
`}}}},U={class:`card`};function W(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`command`),r(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),n(`div`,U,[l(S,{model:u.items},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var G=u(H,[[`render`,W]]),K={data(){return{code:{basic:`
import Menubar from '@wawjs/vue-prime/menubar';
`}}}};function q(e,n,r,i,s,c){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),l(C,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var J=u(K,[[`render`,q]]),Y={data(){return{items:[{label:`Router`,icon:`pi pi-palette`,items:[{label:`Styled`,route:`/theming/styled`},{label:`Unstyled`,route:`/theming/unstyled`}]},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,items:[{label:`Vue.js`,url:`https://vuejs.org/`},{label:`Vite.js`,url:`https://vitejs.dev/`}]}],code:{basic:`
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
`}}}},X={class:`card`},te=[`href`,`onClick`],Z=[`href`,`target`],Q={key:0,class:`pi pi-fw pi-angle-down`};function ne(r,u,_,y,x,w){let T=g(`router-link`),E=f;return m(),t(o,null,[l(b,p(a(r.$attrs)),{default:v(()=>[...u[0]||=[n(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),n(`div`,X,[l(S,{model:x.items},{item:v(({item:r,props:a,hasSubmenu:o})=>[r.route?(m(),s(T,{key:0,to:r.route,custom:``},{default:v(({href:o,navigate:s})=>[d((m(),t(`a`,h({href:o},a.action,{onClick:s}),[n(`span`,{class:e(r.icon)},null,2),n(`span`,null,i(r.label),1)],16,te)),[[E]])]),_:2},1032,[`to`])):d((m(),t(`a`,h({key:1,href:r.url,target:r.target},a.action),[n(`span`,{class:e(r.icon)},null,2),n(`span`,null,i(r.label),1),o?(m(),t(`span`,Q)):c(``,!0)],16,Z)),[[E]])]),_:1},8,[`model`])]),l(C,{code:x.code,hideStackBlitz:``},null,8,[`code`])],64)}var re=u(Y,[[`render`,ne]]),ie={data(){return{items:[{label:`Home`,icon:`pi pi-home`},{label:`Projects`,icon:`pi pi-search`,badge:3,items:[{label:`Core`,icon:`pi pi-bolt`,shortcut:`⌘+S`},{label:`Blocks`,icon:`pi pi-server`,shortcut:`⌘+B`},{separator:!0},{label:`UI Kit`,icon:`pi pi-pencil`,shortcut:`⌘+U`}]}],code:{basic:`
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
`}}}},ae={class:`card`},oe={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},se={class:`flex items-center gap-2`};function ce(u,g,y,x,E,ee){let D=f;return m(),t(o,null,[l(b,p(a(u.$attrs)),{default:v(()=>[...g[0]||=[n(`p`,null,[r(` Menubar offers item customization with the `),n(`i`,null,`item`),r(` template that receives the menuitem instance from the model as a parameter. Additional slots named `),n(`i`,null,`start`),r(` and `),n(`i`,null,`end`),r(` are provided to embed content before or after the menu. `)],-1)]]),_:1},16),n(`div`,ae,[l(S,{model:E.items},{start:v(()=>[...g[1]||=[n(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,class:`h-8`},[n(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),n(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),item:v(({item:r,props:a,hasSubmenu:o,root:l})=>[d((m(),t(`a`,h({class:`flex items-center`},a.action),[n(`span`,null,i(r.label),1),r.badge?(m(),s(_,{key:0,class:e({"ml-auto":!l,"ml-2":l}),value:r.badge},null,8,[`class`,`value`])):c(``,!0),r.shortcut?(m(),t(`span`,oe,i(r.shortcut),1)):c(``,!0),o?(m(),t(`i`,{key:2,class:e([`pi pi-angle-down ml-auto`,{"pi-angle-down":l,"pi-angle-right":!l}])},null,2)):c(``,!0)],16)),[[D]])]),end:v(()=>[n(`div`,se,[l(w,{placeholder:`Search`,type:`text`,class:`w-36`}),l(T,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`})])]),_:1},8,[`model`])]),l(C,{code:E.code},null,8,[`code`])],64)}var le=u(ie,[[`render`,ce]]),ue={data(){return{items:[{label:`Home`,icon:`pi pi-home`},{label:`Features`,icon:`pi pi-star`},{label:`Projects`,icon:`pi pi-search`,items:[{label:`Components`,icon:`pi pi-bolt`},{label:`Blocks`,icon:`pi pi-server`},{label:`UI Kit`,icon:`pi pi-pencil`},{label:`Templates`,icon:`pi pi-palette`,items:[{label:`Apollo`,icon:`pi pi-palette`},{label:`Ultima`,icon:`pi pi-palette`}]}]},{label:`Contact`,icon:`pi pi-envelope`}],docs:[{data:k(`Menubar`),key:`Menubar`}]}}};function de(e,t,n,r,i,a){return m(),s(A,{docs:i.docs},{default:v(()=>[l(S,{model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var fe=u(ue,[[`render`,de]]),pe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:fe},{id:`pt.doc.menubar`,label:`Menubar PT Options`,component:E,data:k(`Menubar`)}]}}},me={class:`doc-main`};function he(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,me,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Menubar Pass Through`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var ge=u(pe,[[`render`,he]]),_e={};function ve(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ye=u(_e,[[`render`,ve]]),be={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:D(`Menubar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:O(`Menubar`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`menubar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ye}]}]}}},$={class:`doc-main`};function xe(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,$,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Menubar Theming`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var Se=u(be,[[`render`,xe]]),Ce={data(){return{docs:[{id:`import`,label:`Import`,component:J},{id:`basic`,label:`Basic`,component:V},{id:`advanced`,label:`Advanced`,component:L},{id:`template`,label:`Template`,component:le},{id:`command`,label:`Command`,component:G},{id:`router`,label:`Router`,component:re},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:ge,themingDoc:Se}}};function we(e,t,n,r,i,a){return m(),s(ee,{title:`Vue Navbar Component`,header:`Menubar`,description:`Menubar also known as Navbar, is a horizontal menu component.`,componentDocs:i.docs,apiDocs:[`Menubar`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Te=u(Ce,[[`render`,we]]);export{Te as default};