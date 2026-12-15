//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,br as d,c as f,jr as p,lr as m,nr as h,pr as g,r as _,t as v,yr as y}from"#entry";import{n as b,r as x,t as S}from"./B8afjFUy.js";import{t as C}from"./CRQmm7mk.js";import{t as w}from"./DOkw7HVA.js";import{t as T}from"./DEJ96EHj.js";import{r as E,t as D}from"./CX0eGGVu.js";import{n as ee,r as te,t as O}from"./BVho7Rb6.js";import{t as k}from"./DPxNq1LU.js";import{t as A}from"./D16u7m1l.js";var j={};function M(e,t){return m(),s(x,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:y(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(` Menu component uses the `),n(`i`,null,`menu`),r(` role and the value to describe the menu can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. Each list item has a `),n(`i`,null,`menuitem`),r(` role with `),n(`i`,null,`aria-label`),r(` referring to the label of the item and `),n(`i`,null,`aria-disabled`),r(` defined if the item is disabled. `)],-1),n(`p`,null,[r(`In popup mode, the component implicitly manages the `),n(`i`,null,`aria-expanded`),r(`, `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-controls`),r(` attributes of the target element to define the relation between the target and the popup.`)],-1),n(`h3`,null,`Keyboard Support`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Activates the focused menuitem. If menu is in overlay mode, popup gets closes and focus moves to target.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Activates the focused menuitem. If menu is in overlay mode, popup gets closes and focus moves to target.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`If menu is in overlay mode, popup gets closes and focus moves to target.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next menuitem.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous menuitem.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`alt`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`If menu is in overlay mode, popup gets closes and focus moves to the target.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first menuitem.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last menuitem.`)])])])],-1)]]),_:1},16)}var N=u(j,[[`render`,M]]),P={data(){return{items:[{label:`New`,icon:`pi pi-plus`},{label:`Search`,icon:`pi pi-search`}],code:{basic:`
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
`}}}},F={class:`card flex justify-center`};function I(e,i,s,c,u,d){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Menu requires a collection of menuitems as its `),n(`i`,null,`model`),r(`.`)],-1)]]),_:1},16),n(`div`,F,[l(C,{model:u.items},null,8,[`model`])]),l(w,{code:u.code},null,8,[`code`])],64)}var L=u(P,[[`render`,I]]),R={data(){return{items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Completed`,detail:`No results found`,life:3e3})}}],code:{basic:`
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
`}}}},z={class:`card flex justify-center`};function B(e,i,s,c,u,d){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`command`),r(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),n(`div`,z,[l(C,{model:u.items},null,8,[`model`])]),l(w,{code:u.code},null,8,[`code`])],64)}var V=u(R,[[`render`,B]]),H={data(){return{items:[{label:`Documents`,items:[{label:`New`,icon:`pi pi-plus`},{label:`Search`,icon:`pi pi-search`}]},{label:`Profile`,items:[{label:`Settings`,icon:`pi pi-cog`},{label:`Logout`,icon:`pi pi-sign-out`}]}],code:{basic:`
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
`}}}},U={class:`card flex justify-center`};function W(e,i,s,c,u,d){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Menu supports single level of grouping by defining children with the `),n(`i`,null,`items`),r(` property.`)],-1)]]),_:1},16),n(`div`,U,[l(C,{model:u.items},null,8,[`model`])]),l(w,{code:u.code},null,8,[`code`])],64)}var G=u(H,[[`render`,W]]),K={data(){return{code:{basic:`
import Menu from '@wawjs/vue-prime/menu';
`}}}};function q(e,n,r,i,s,c){return m(),t(o,null,[l(x,p(a(e.$attrs)),null,16),l(w,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var J=u(K,[[`render`,q]]),Y={data(){return{items:[{label:`Options`,items:[{label:`Refresh`,icon:`pi pi-refresh`},{label:`Export`,icon:`pi pi-upload`}]}],code:{basic:`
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
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)},save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},X={class:`card flex justify-center`};function Z(e,i,s,c,u,d){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Overlay mode is enabled by adding `),n(`i`,null,`popup`),r(` property and calling `),n(`i`,null,`toggle`),r(` function of the menu ref with an event of the target.`)],-1)]]),_:1},16),n(`div`,X,[l(v,{type:`button`,icon:`pi pi-ellipsis-v`,plain:``,onClick:d.toggle,"aria-haspopup":`true`,"aria-controls":`overlay_menu`},null,8,[`onClick`]),l(C,{ref:`menu`,id:`overlay_menu`,model:u.items,popup:!0},null,8,[`model`])]),l(w,{code:u.code},null,8,[`code`])],64)}var Q=u(Y,[[`render`,Z]]),ne={data(){return{items:[{label:`Navigate`,items:[{label:`Router Link`,icon:`pi pi-palette`,route:`/theming/unstyled`},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,url:`https://vuejs.org/`}]}],code:{basic:`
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
`}}}},re={class:`card flex justify-center`},ie=[`href`,`onClick`],ae={class:`ml-2`},oe=[`href`,`target`],se={class:`ml-2`};function ce(r,c,u,_,v,b){let S=g(`router-link`),T=f;return m(),t(o,null,[l(x,p(a(r.$attrs)),{default:y(()=>[...c[0]||=[n(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),n(`div`,re,[l(C,{model:v.items},{item:y(({item:r,props:a})=>[r.route?(m(),s(S,{key:0,to:r.route,custom:``},{default:y(({href:o,navigate:s})=>[d((m(),t(`a`,h({href:o},a.action,{onClick:s}),[n(`span`,{class:e(r.icon)},null,2),n(`span`,ae,i(r.label),1)],16,ie)),[[T]])]),_:2},1032,[`to`])):d((m(),t(`a`,h({key:1,href:r.url,target:r.target},a.action),[n(`span`,{class:e(r.icon)},null,2),n(`span`,se,i(r.label),1)],16,oe)),[[T]])]),_:1},8,[`model`])]),l(w,{code:v.code,hideStackBlitz:``},null,8,[`code`])],64)}var le=u(ne,[[`render`,ce]]),ue={data(){return{items:[{separator:!0},{label:`Documents`,items:[{label:`New`,icon:`pi pi-plus`,shortcut:`⌘+N`},{label:`Search`,icon:`pi pi-search`,shortcut:`⌘+S`}]},{label:`Profile`,items:[{label:`Settings`,icon:`pi pi-cog`,shortcut:`⌘+O`},{label:`Messages`,icon:`pi pi-inbox`,badge:2},{label:`Logout`,icon:`pi pi-sign-out`,shortcut:`⌘+Q`}]},{separator:!0}],code:{basic:`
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
`}}}},de={class:`card flex justify-center`},fe={class:`text-primary font-bold`},pe={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},me={class:`relative overflow-hidden w-full border-0 bg-transparent flex items-start p-2 pl-4 hover:bg-surface-100 dark:hover:bg-surface-800 rounded-none cursor-pointer transition-colors duration-200`};function he(u,g,v,b,S,E){let D=f;return m(),t(o,null,[l(x,p(a(u.$attrs)),{default:y(()=>[...g[0]||=[n(`p`,null,[r(` Menu offers item customization with the `),n(`i`,null,`item`),r(` template that receives the menuitem instance from the model as a parameter. The submenu label has its own `),n(`i`,null,`submenulabel`),r(` template, additional slots named `),n(`i`,null,`start`),r(` and `),n(`i`,null,`end`),r(` are provided to embed content before or after the menu. `)],-1)]]),_:1},16),n(`div`,de,[l(C,{model:S.items,class:`w-full md:w-60`},{start:y(()=>[...g[1]||=[n(`span`,{class:`inline-flex items-center gap-1 px-2 py-2`},[n(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,class:`h-8`},[n(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),n(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})]),n(`span`,{class:`text-xl font-semibold`},[r(`PRIME`),n(`span`,{class:`text-primary`},`APP`)])],-1)]]),submenulabel:y(({item:e})=>[n(`span`,fe,i(e.label),1)]),item:y(({item:r,props:a})=>[d((m(),t(`a`,h({class:`flex items-center`},a.action),[n(`span`,{class:e(r.icon)},null,2),n(`span`,null,i(r.label),1),r.badge?(m(),s(_,{key:0,class:`ml-auto`,value:r.badge},null,8,[`value`])):c(``,!0),r.shortcut?(m(),t(`span`,pe,i(r.shortcut),1)):c(``,!0)],16)),[[D]])]),end:y(()=>[d((m(),t(`button`,me,[l(T,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,class:`mr-2`,shape:`circle`}),g[2]||=n(`span`,{class:`inline-flex flex-col items-start`},[n(`span`,{class:`font-bold`},`Amy Elsner`),n(`span`,{class:`text-sm`},`Admin`)],-1)])),[[D]])]),_:1},8,[`model`])]),l(w,{code:S.code},null,8,[`code`])],64)}var ge=u(ue,[[`render`,he]]),_e={data(){return{items:[{label:`Documents`,items:[{label:`New`,icon:`pi pi-plus`},{label:`Search`,icon:`pi pi-search`}]},{separator:!0},{label:`Profile`,items:[{label:`Settings`,icon:`pi pi-cog`},{label:`Logout`,icon:`pi pi-sign-out`}]}],docs:[{data:O(`Menu`),key:`Menu`}]}}};function ve(e,t,n,r,i,a){return m(),s(k,{docs:i.docs},{default:y(()=>[l(C,{model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var ye=u(_e,[[`render`,ve]]),be={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ye},{id:`pt.doc.menu`,label:`Menu PT Options`,component:E,data:O(`Menu`)}]}}},$={class:`doc-main`};function xe(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,$,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Menu Pass Through`)],-1),l(b,{docs:s.docs},null,8,[`docs`])]),l(S,{docs:s.docs},null,8,[`docs`])],64)}var Se=u(be,[[`render`,xe]]),Ce={};function we(e,t){return m(),s(x,p(a(e.$attrs)),{default:y(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Te=u(Ce,[[`render`,we]]),Ee={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:ee(`Menu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:te(`Menu`)},{id:`theming.preset`,label:`Built-in Presets`,component:A,data:`menu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Te}]}]}}},De={class:`doc-main`};function Oe(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,De,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Menu Theming`)],-1),l(b,{docs:s.docs},null,8,[`docs`])]),l(S,{docs:s.docs},null,8,[`docs`])],64)}var ke=u(Ee,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`import`,label:`Import`,component:J},{id:`basic`,label:`Basic`,component:L},{id:`group`,label:`Group`,component:G},{id:`popup`,label:`Popup`,component:Q},{id:`template`,label:`Template`,component:ge},{id:`command`,label:`Command`,component:V},{id:`router`,label:`Router`,component:le},{id:`accessibility`,label:`Accessibility`,component:N}],ptComponent:Se,themingDoc:ke}}};function je(e,t,n,r,i,a){return m(),s(D,{title:`Vue Menu Component`,header:`Menu`,description:`Menu displays a list of items in vertical orientation.`,componentDocs:i.docs,apiDocs:[`Menu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Me=u(Ae,[[`render`,je]]);export{Me as default};