//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,br as d,c as f,dr as p,hn as m,jr as h,lr as g,nr as _,pn as v,pr as ee,r as y,yr as b}from"#entry";import{n as x,r as S,t as C}from"./B8afjFUy.js";import{t as w}from"./DFwN1CZT.js";import{t as T}from"./DOkw7HVA.js";import{t as E}from"./znTv0_Wt.js";import{t as D}from"./nitYBdk4.js";import{r as O,t as te}from"./CX0eGGVu.js";import{n as k,r as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={};function F(e,t){return g(),s(S,_({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:b(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(` ContextMenu component uses the `),n(`i`,null,`menubar`),r(` role with `),n(`i`,null,`aria-orientation`),r(` set to "vertical" and the value to describe the menu can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. Each list item has a `),n(`i`,null,`menuitem`),r(` role with `),n(`i`,null,`aria-label`),r(` referring to the label of the item and `),n(`i`,null,`aria-disabled`),r(` defined if the item is disabled. A submenu within a ContextMenu uses the `),n(`i`,null,`menu`),r(` role with an `),n(`i`,null,`aria-labelledby`),r(` defined as the id of the submenu root menuitem label. In addition, menuitems that open a submenu have `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-expanded`),r(` to define the relation between the item and the submenu. `)],-1),n(`h3`,null,`Keyboard Support`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`When focus is in the menu, closes the context menu and moves focus to the next focusable element in the page sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the context menu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`If focus is not inside the menu and menu is open, add focus to the first item. If an item is already focused, moves focus to the next menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`If focus is not inside the menu and menu is open, add focus to the last item. If an item is already focused, moves focus to the next menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`Opens a submenu if there is one available and moves focus to the first item.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`Closes a submenu and moves focus to the root item of the closed submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]]),_:1},16)}var I=u(P,[[`render`,F]]),L={data(){return{items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Rename`,icon:`pi pi-file-edit`}],code:{basic:`
<img alt="Logo" src="/images/nature/nature2.jpg" class="w-full md:w-[30rem] rounded shadow-lg" @contextmenu="onImageRightClick" aria-haspopup="true" />
<ContextMenu ref="menu" :model="items" />
`,options:`
<template>
    <div class="card flex md:justify-center">
        <img alt="Logo" src="https://primefaces.org/cdn/primevue/images/nature/nature2.jpg" @contextmenu="onImageRightClick" class="w-full md:w-[30rem] rounded shadow-lg" aria-haspopup="true" />
        <ContextMenu ref="menu" :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                { label: 'Copy', icon: 'pi pi-copy' },
                { label: 'Rename', icon: 'pi pi-file-edit' }
            ]
        };
    },
    methods: {
        onImageRightClick(event) {
            this.$refs.menu.show(event);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <img alt="Logo" src="https://primefaces.org/cdn/primevue/images/nature/nature2.jpg" @contextmenu="onImageRightClick" class="w-full md:w-[30rem] rounded shadow-lg" aria-haspopup="true" />
        <ContextMenu ref="menu" :model="items" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const menu = ref();
const items = ref([
    { label: 'Copy', icon: 'pi pi-copy' },
    { label: 'Rename', icon: 'pi pi-file-edit' }
]);

const onImageRightClick = (event) => {
    menu.value.show(event);
};

<\/script>
`}}},methods:{onImageRightClick(e){this.$refs.menu.show(e)}}},R={class:`card flex md:justify-center`};function z(e,i,s,c,u,d){return g(),t(o,null,[l(S,h(a(e.$attrs)),{default:b(()=>[...i[1]||=[n(`p`,null,[r(`ContextMenu requires a collection of menuitems as its `),n(`i`,null,`model`),r(` and the `),n(`i`,null,`show`),r(` method needs to be called explicity using an event of the target like `),n(`i`,null,`contextmenu`),r(` to display the menu.`)],-1)]]),_:1},16),n(`div`,R,[n(`img`,{alt:`Logo`,src:`https://primefaces.org/cdn/primevue/images/nature/nature2.jpg`,class:`w-full md:w-[30rem] rounded shadow-lg`,onContextmenu:i[0]||=(...e)=>d.onImageRightClick&&d.onImageRightClick(...e),"aria-haspopup":`true`},null,32),l(w,{ref:`menu`,model:u.items},null,8,[`model`])]),l(T,{code:u.code},null,8,[`code`])],64)}var B=u(L,[[`render`,z]]),V={data(){return{selectedUser:null,users:[{id:0,name:`Amy Elsner`,image:`amyelsner.png`,role:`Admin`},{id:1,name:`Anna Fali`,image:`annafali.png`,role:`Member`},{id:2,name:`Asiya Javayant`,image:`asiyajavayant.png`,role:`Member`},{id:3,name:`Bernardo Dominic`,image:`bernardodominic.png`,role:`Guest`},{id:4,name:`Elwin Sharvill`,image:`elwinsharvill.png`,role:`Member`}],items:[{label:`Roles`,icon:`pi pi-users`,items:[{label:`Admin`,command:()=>{this.selectedUser.role=`Admin`}},{label:`Member`,command:()=>{this.selectedUser.role=`Member`}},{label:`Guest`,command:()=>{this.selectedUser.role=`Guest`}}]},{label:`Invite`,icon:`pi pi-user-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`Invitation sent!`,life:3e3})}}],code:{basic:`
<ul class="m-0 list-none border border-surface rounded p-4 flex flex-col gap-2 w-full sm:w-96">
    <li
        v-for="user in users"
        :key="user.id"
        :class="['p-2 hover:bg-emphasis rounded border border-transparent transition-all duration-200 flex items-center justify-content-between', { 'border-primary': selectedUser?.id === user.id }]"
        @contextmenu="onRightClick($event, user)"
    >
        <div class="flex flex-1 items-center gap-2">
            <img :alt="user.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${user.image}\`" class="w-8 h-8" />
            <span class="font-bold">{{ user.name }}</span>
        </div>
        <Tag :value="user.role" :severity="getBadge(user)" />
    </li>
</ul>
<ContextMenu ref="menu" :model="items" @hide="selectedUser = null" />
<Toast />
`,options:`
<template>
    <div class="card flex sm:justify-center">
        <ul class="m-0 list-none border border-surface rounded p-4 flex flex-col gap-2 w-full sm:w-96">
            <li
                v-for="user in users"
                :key="user.id"
                :class="['p-2 hover:bg-emphasis rounded border border-transparent transition-all duration-200 flex items-center justify-content-between', { 'border-primary': selectedUser?.id === user.id }]"
                @contextmenu="onRightClick($event, user)"
            >
                <div class="flex flex-1 items-center gap-2">
                    <img :alt="user.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${user.image}\`" class="w-8 h-8" />
                    <span class="font-bold">{{ user.name }}</span>
                </div>
                <Tag :value="user.role" :severity="getBadge(user)" />
            </li>
        </ul>
        <ContextMenu ref="menu" :model="items" @hide="selectedUser = null" />
        <Toast />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedUser: null,
            users: [
                { id: 0, name: 'Amy Elsner', image: 'amyelsner.png', role: 'Admin' },
                { id: 1, name: 'Anna Fali', image: 'annafali.png', role: 'Member' },
                { id: 2, name: 'Asiya Javayant', image: 'asiyajavayant.png', role: 'Member' },
                { id: 3, name: 'Bernardo Dominic', image: 'bernardodominic.png', role: 'Guest' },
                { id: 4, name: 'Elwin Sharvill', image: 'elwinsharvill.png', role: 'Member' }
            ],
            items: [
                {
                    label: 'Roles',
                    icon: 'pi pi-users',
                    items: [
                        {
                            label: 'Admin',
                            command: () => {
                                this.selectedUser.role = 'Admin';
                            }
                        },
                        {
                            label: 'Member',
                            command: () => {
                                this.selectedUser.role = 'Member';
                            }
                        },
                        {
                            label: 'Guest',
                            command: () => {
                                this.selectedUser.role = 'Guest';
                            }
                        }
                    ]
                },
                {
                    label: 'Invite',
                    icon: 'pi pi-user-plus',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Invitation sent!', life: 3000 });
                    }
                }
            ]
        };
    },
    methods: {
        onRightClick(event, user) {
            this.selectedUser = user;
            this.$refs.menu.show(event);
        },
        getBadge(user) {
            if (user.role === 'Member') return 'info';
            else if (user.role === 'Guest') return 'warn';
            else return null;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex sm:justify-center">
        <ul class="m-0 list-none border border-surface rounded p-4 flex flex-col gap-2 w-full sm:w-96">
            <li
                v-for="user in users"
                :key="user.id"
                :class="['p-2 hover:bg-emphasis rounded border border-transparent transition-all duration-200 flex items-center justify-content-between', { 'border-primary': selectedUser?.id === user.id }]"
                @contextmenu="onRightClick($event, user)"
            >
                <div class="flex flex-1 items-center gap-2">
                    <img :alt="user.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${user.image}\`" class="w-8 h-8" />
                    <span class="font-bold">{{ user.name }}</span>
                </div>
                <Tag :value="user.role" :severity="getBadge(user)" />
            </li>
        </ul>
        <ContextMenu ref="menu" :model="items" @hide="selectedUser = null" />
        <Toast />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from "@wawjs/vue-prime/usetoast";

const toast = useToast();
const selectedUser = ref();
const menu = ref();
const users = ref([
    { id: 0, name: 'Amy Elsner', image: 'amyelsner.png', role: 'Admin' },
    { id: 1, name: 'Anna Fali', image: 'annafali.png', role: 'Member' },
    { id: 2, name: 'Asiya Javayant', image: 'asiyajavayant.png', role: 'Member' },
    { id: 3, name: 'Bernardo Dominic', image: 'bernardodominic.png', role: 'Guest' },
    { id: 4, name: 'Elwin Sharvill', image: 'elwinsharvill.png', role: 'Member' }
]);
const items = ref([
    {
        label: 'Roles',
        icon: 'pi pi-users',
        items: [
            {
                label: 'Admin',
                command: () => {
                    selectedUser.value.role = 'Admin';
                }
            },
            {
                label: 'Member',
                command: () => {
                    selectedUser.value.role = 'Member';
                }
            },
            {
                label: 'Guest',
                command: () => {
                    selectedUser.value.role = 'Guest';
                }
            }
        ]
    },
    {
        label: 'Invite',
        icon: 'pi pi-user-plus',
        command: () => {
            toast.add({ severity: 'success', summary: 'Success', detail: 'Invitation sent!', life: 3000 });
        }
    }
]);

const onRightClick = (event, user) => {
    selectedUser.value = user;
    menu.value.show(event);
};

const getBadge = (user) => {
    if (user.role === 'Member') return 'info';
    else if (user.role === 'Guest') return 'warn';
    else return null;
}
<\/script>
`}}},methods:{onRightClick(e,t){this.selectedUser=t,this.$refs.menu.show(e)},getBadge(e){return e.role===`Member`?`info`:e.role===`Guest`?`warn`:null}}},H={class:`card flex sm:justify-center`},U={class:`m-0 list-none border border-surface rounded p-4 flex flex-col gap-2 w-full sm:w-96`},W=[`onContextmenu`],G={class:`flex flex-1 items-center gap-2`},K=[`alt`,`src`],q={class:`font-bold`};function J(s,c,u,d,f,m){return g(),t(o,null,[l(S,h(a(s.$attrs)),{default:b(()=>[...c[1]||=[n(`p`,null,[r(`The `),n(`i`,null,`command`),r(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),n(`div`,H,[n(`ul`,U,[(g(!0),t(o,null,p(f.users,r=>(g(),t(`li`,{key:r.id,class:e([`p-2 hover:bg-emphasis rounded border border-transparent transition-all duration-200 flex items-center justify-content-between`,{"border-primary":f.selectedUser?.id===r.id}]),onContextmenu:e=>m.onRightClick(e,r)},[n(`div`,G,[n(`img`,{alt:r.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${r.image}`,class:`w-8 h-8`},null,8,K),n(`span`,q,i(r.name),1)]),l(E,{value:r.role,severity:m.getBadge(r)},null,8,[`value`,`severity`])],42,W))),128))]),l(w,{ref:`menu`,model:f.items,onHide:c[0]||=e=>f.selectedUser=null},null,8,[`model`])]),l(T,{code:f.code},null,8,[`code`])],64)}var Y=u(V,[[`render`,J]]),X={};function Z(e,t){return g(),s(S,h(a(e.$attrs)),{default:b(()=>[n(`p`,null,[t[1]||=r(`DataTable has built-in support for ContextMenu, see the `,-1),m(v,{to:`/datatable/#contextmenu`},{default:b(()=>[...t[0]||=[r(`ContextMenu`,-1)]]),_:1}),t[2]||=r(` demo for an example.`,-1)])]),_:1},16)}var Q=u(X,[[`render`,Z]]),ne={data(){return{items:[{label:`Translate`,icon:`pi pi-language`},{label:`Speech`,icon:`pi pi-volume-up`,items:[{label:`Start`,icon:`pi pi-caret-right`},{label:`Stop`,icon:`pi pi-pause`}]},{separator:!0},{label:`Print`,icon:`pi pi-print`}],code:{basic:`
<ContextMenu global :model="items" />
`,options:`
<template>
    <div class="card text-center">
        <p class="mb-0">Right-Click anywhere on this page to view the global ContextMenu.</p>
        <ContextMenu global :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Translate',
                    icon: 'pi pi-language'
                },
                {
                    label: 'Speech',
                    icon: 'pi pi-volume-up',
                    items: [
                        {
                            label: 'Start',
                            icon: 'pi pi-caret-right'
                        },
                        {
                            label: 'Stop',
                            icon: 'pi pi-pause'
                        }
                    ]
                },
                {
                    separator: true
                },
                {
                    label: 'Print',
                    icon: 'pi pi-print'
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card text-center">
        <p class="mb-0">Right-Click anywhere on this page to view the global ContextMenu.</p>
        <ContextMenu global :model="items" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Translate',
        icon: 'pi pi-language'
    },
    {
        label: 'Speech',
        icon: 'pi pi-volume-up',
        items: [
            {
                label: 'Start',
                icon: 'pi pi-caret-right'
            },
            {
                label: 'Stop',
                icon: 'pi pi-pause'
            }
        ]
    },
    {
        separator: true
    },
    {
        label: 'Print',
        icon: 'pi pi-print'
    }
]);
<\/script>
`}}}},re={class:`card text-center`};function ie(e,r,i,s,c,u){return g(),t(o,null,[l(S,h(a(e.$attrs)),{default:b(()=>[...r[0]||=[n(`p`,null,`Setting global property attaches the context menu to the document.`,-1)]]),_:1},16),n(`div`,re,[r[1]||=n(`p`,{class:`mb-0`},`Right-Click anywhere on this page to view the global ContextMenu.`,-1),l(w,{global:``,model:c.items},null,8,[`model`])]),l(T,{code:c.code},null,8,[`code`])],64)}var ae=u(ne,[[`render`,ie]]),oe={data(){return{code:{basic:`
import ContextMenu from '@wawjs/vue-prime/contextmenu';
`}}}};function se(e,n,r,i,s,c){return g(),t(o,null,[l(S,h(a(e.$attrs)),null,16),l(T,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ce=u(oe,[[`render`,se]]),le={data(){return{items:[{label:`Router Link`,icon:`pi pi-palette`,route:`/theming/unstyled`},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,url:`https://vuejs.org/`}],code:{basic:`
<span class="inline-flex items-center justify-center border-2 border-primary rounded w-16 h-16" @contextmenu="onRightClick" aria-haspopup="true">
    <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="..." fill="var(--p-primary-color)" />
        <path d="..." fill="var(--p-text-color)" />
    </svg>
</span>
<ContextMenu ref="routemenu" :model="items">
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
</ContextMenu>
`,options:`
<template>
    <div class="card flex justify-center">
        <span class="inline-flex items-center justify-center border-2 border-primary rounded w-16 h-16" @contextmenu="onRightClick" aria-haspopup="true">
            <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                    fill="var(--p-primary-color)"
                />
                <path
                    d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                    fill="var(--p-text-color)"
                />
            </svg>
        </span>
        <ContextMenu ref="routemenu" :model="items">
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
        </ContextMenu>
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
    },
    methods: {
        onRightClick(event) {
            this.$refs.routemenu.show(event);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <span class="inline-flex items-center justify-center border-2 border-primary rounded w-16 h-16" @contextmenu="onRightClick" aria-haspopup="true">
            <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                    fill="var(--p-primary-color)"
                />
                <path
                    d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                    fill="var(--p-text-color)"
                />
            </svg>
        </span>
        <ContextMenu ref="routemenu" :model="items">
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
        </ContextMenu>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const routemenu = ref();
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

const onRightClick = (event) => {
    routemenu.value.show(event);
};
<\/script>
`}}},methods:{onRightClick(e){this.$refs.routemenu.show(e)}}},ue={class:`card flex justify-center`},de=[`href`,`onClick`],fe={class:`ml-2`},pe=[`href`,`target`],me={class:`ml-2`};function he(r,c,u,p,m,v){let y=ee(`router-link`),x=f;return g(),t(o,null,[l(S,h(a(r.$attrs)),{default:b(()=>[...c[1]||=[n(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),n(`div`,ue,[n(`span`,{class:`inline-flex items-center justify-center border-2 border-primary rounded w-16 h-16`,onContextmenu:c[0]||=(...e)=>v.onRightClick&&v.onRightClick(...e),"aria-haspopup":`true`},[...c[2]||=[n(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[n(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),n(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]],32),l(w,{ref:`routemenu`,model:m.items},{item:b(({item:r,props:a})=>[r.route?(g(),s(y,{key:0,to:r.route,custom:``},{default:b(({href:o,navigate:s})=>[d((g(),t(`a`,_({href:o},a.action,{onClick:s}),[n(`span`,{class:e(r.icon)},null,2),n(`span`,fe,i(r.label),1)],16,de)),[[x]])]),_:2},1032,[`to`])):d((g(),t(`a`,_({key:1,href:r.url,target:r.target},a.action),[n(`span`,{class:e(r.icon)},null,2),n(`span`,me,i(r.label),1)],16,pe)),[[x]])]),_:1},8,[`model`])]),l(T,{code:m.code,hideStackBlitz:``},null,8,[`code`])],64)}var ge=u(le,[[`render`,he]]),_e={data(){return{products:null,selectedId:null,items:[{label:`Favorite`,icon:`pi pi-star`,shortcut:`⌘+D`},{label:`Add`,icon:`pi pi-shopping-cart`,shortcut:`⌘+A`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Whatsapp`,icon:`pi pi-whatsapp`,badge:2},{label:`Instagram`,icon:`pi pi-instagram`,badge:3}]}],code:{basic:`
<ul class="m-0 p-0 list-none border border-surface-200 dark:border-surface-700 rounded p-4 flex flex-col gap-2 w-full md:w-[30rem]">
    <li
        v-for="product in products"
        :key="product.id"
        :class="['p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded border border-transparent transition-all transition-duration-200', { 'border-primary': selectedId === product.id }]"
        @contextmenu="onRightClick($event, product.id)"
    >
        <div class="flex flex-wrap p-2 items-center gap-4">
            <img class="w-16 shrink-0 rounded" :src="'/images/product/' + product.image" :alt="product.name" />
            <div class="flex-1 flex flex-col gap-1">
                <span class="font-bold">{{ product.name }}</span>
                <div class="flex items-center gap-2">
                    <i class="pi pi-tag text-sm"></i>
                    <span>{{ product.category }}</span>
                </div>
            </div>
            <span class="font-bold ml-8">\${{ product.price }}</span>
        </div>
    </li>
</ul>
<ContextMenu ref="menu" :model="items" @hide="selectedId = null">
    <template #item="{ item, props }">
        <a v-ripple class="flex items-center" v-bind="props.action">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
            <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
            <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
            <i v-if="item.items" class="pi pi-angle-right ml-auto"></i>
        </a>
    </template>
</ContextMenu>
`,options:`
<template>
    <div class="card flex md:justify-center">
        <ul class="m-0 p-0 list-none border border-surface-200 dark:border-surface-700 rounded p-4 flex flex-col gap-2 w-full md:w-[30rem]">
            <li
                v-for="product in products"
                :key="product.id"
                :class="['p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded border border-transparent transition-all transition-duration-200', { 'border-primary': selectedId === product.id }]"
                @contextmenu="onRightClick($event, product.id)"
            >
                <div class="flex flex-wrap p-2 items-center gap-4">
                    <img class="w-16 shrink-0 rounded" :src="'https://primefaces.org/cdn/primevue/images/product/' + product.image" :alt="product.name" />
                    <div class="flex-1 flex flex-col gap-1">
                        <span class="font-bold">{{ product.name }}</span>
                        <div class="flex items-center gap-2">
                            <i class="pi pi-tag text-sm"></i>
                            <span>{{ product.category }}</span>
                        </div>
                    </div>
                    <span class="font-bold ml-8">\${{ product.price }}</span>
                </div>
            </li>
        </ul>
        <ContextMenu ref="menu" :model="items" @hide="selectedId = null">
            <template #item="{ item, props }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                    <i v-if="item.items" class="pi pi-angle-right ml-auto"></i>
                </a>
            </template>
        </ContextMenu>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            selectedId: null,
            items: [
                {
                    label: 'Favorite',
                    icon: 'pi pi-star',
                    shortcut: '⌘+D'
                },
                {
                    label: 'Add',
                    icon: 'pi pi-shopping-cart',
                    shortcut: '⌘+A'
                },
                {
                    separator: true
                },
                {
                    label: 'Share',
                    icon: 'pi pi-share-alt',
                    items: [
                        {
                            label: 'Whatsapp',
                            icon: 'pi pi-whatsapp',
                            badge: 2
                        },
                        {
                            label: 'Instagram',
                            icon: 'pi pi-instagram',
                            badge: 3
                        }
                    ]
                }
            ]
        };
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data));
    },
    methods: {
        onRightClick(event, id) {
            this.selectedId = id;
            this.$refs.menu.show(event);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex md:justify-center">
        <ul class="m-0 p-0 list-none border border-surface-200 dark:border-surface-700 rounded p-4 flex flex-col gap-2 w-full md:w-[30rem]" @hide="selectedId = null">
            <li
                v-for="product in products"
                :key="product.id"
                :class="['p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded border border-transparent transition-all transition-duration-200', { 'border-primary': selectedId === product.id }]"
                @contextmenu="onRightClick($event, product.id)"
            >
                <div class="flex flex-wrap p-2 items-center gap-4">
                    <img class="w-16 shrink-0 rounded" :src="'https://primefaces.org/cdn/primevue/images/product/' + product.image" :alt="product.name" />
                    <div class="flex-1 flex flex-col gap-1">
                        <span class="font-bold">{{ product.name }}</span>
                        <div class="flex items-center gap-2">
                            <i class="pi pi-tag text-sm"></i>
                            <span>{{ product.category }}</span>
                        </div>
                    </div>
                    <span class="font-bold ml-8">\${{ product.price }}</span>
                </div>
            </li>
        </ul>
        <ContextMenu ref="menu" :model="items">
            <template #item="{ item, props }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                    <i v-if="item.items" class="pi pi-angle-right ml-auto"></i>
                </a>
            </template>
        </ContextMenu>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService'

const menu = ref();
const items = ref([
    {
        label: 'Favorite',
        icon: 'pi pi-star',
        shortcut: '⌘+D'
    },
    {
        label: 'Add',
        icon: 'pi pi-shopping-cart',
        shortcut: '⌘+A'
    },
    {
        separator: true
    },
    {
        label: 'Share',
        icon: 'pi pi-share-alt',
        items: [
            {
                label: 'Whatsapp',
                icon: 'pi pi-whatsapp',
                badge: 2
            },
            {
                label: 'Instagram',
                icon: 'pi pi-instagram',
                badge: 3
            }
        ]
    }
]);

const products = ref(null);
const selectedId = ref(null);

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data));
});

const onRightClick = (event, id) => {
    selectedId.value = id;
    menu.value.show(event);
};

<\/script>
`},data:`
/* ProductService */        
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...`}},mounted(){D.getProductsMini().then(e=>this.products=e)},methods:{onRightClick(e,t){this.selectedId=t,this.$refs.menu.show(e)}}},ve={class:`card flex md:justify-center`},ye={class:`m-0 p-0 list-none border border-surface-200 dark:border-surface-700 rounded p-4 flex flex-col gap-2 w-full md:w-[30rem]`},be=[`onContextmenu`],xe={class:`flex flex-wrap p-2 items-center gap-4`},Se=[`src`,`alt`],Ce={class:`flex-1 flex flex-col gap-1`},we={class:`font-bold`},Te={class:`flex items-center gap-2`},Ee={class:`font-bold ml-8`},De={class:`ml-2`},Oe={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},ke={key:2,class:`pi pi-angle-right ml-auto`};function Ae(u,m,v,ee,x,C){let E=f;return g(),t(o,null,[l(S,h(a(u.$attrs)),{default:b(()=>[...m[1]||=[n(`p`,null,[r(`ContextMenu offers item customization with the `),n(`i`,null,`item`),r(` template that receives the menuitem instance from the model as a parameter.`)],-1)]]),_:1},16),n(`div`,ve,[n(`ul`,ye,[(g(!0),t(o,null,p(x.products,r=>(g(),t(`li`,{key:r.id,class:e([`p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded border border-transparent transition-all transition-duration-200`,{"border-primary":x.selectedId===r.id}]),onContextmenu:e=>C.onRightClick(e,r.id)},[n(`div`,xe,[n(`img`,{class:`w-16 shrink-0 rounded`,src:`https://primefaces.org/cdn/primevue/images/product/`+r.image,alt:r.name},null,8,Se),n(`div`,Ce,[n(`span`,we,i(r.name),1),n(`div`,Te,[m[2]||=n(`i`,{class:`pi pi-tag text-sm`},null,-1),n(`span`,null,i(r.category),1)])]),n(`span`,Ee,`$`+i(r.price),1)])],42,be))),128))]),l(w,{ref:`menu`,model:x.items,onHide:m[0]||=e=>x.selectedId=null},{item:b(({item:r,props:a})=>[d((g(),t(`a`,_({class:`flex items-center`},a.action),[n(`span`,{class:e(r.icon)},null,2),n(`span`,De,i(r.label),1),r.badge?(g(),s(y,{key:0,class:`ml-auto`,value:r.badge},null,8,[`value`])):c(``,!0),r.shortcut?(g(),t(`span`,Oe,i(r.shortcut),1)):c(``,!0),r.items?(g(),t(`i`,ke)):c(``,!0)],16)),[[E]])]),_:1},8,[`model`])]),l(T,{code:x.code,service:[`ProductService`]},null,8,[`code`])],64)}var je=u(_e,[[`render`,Ae]]),Me={data(){return{items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Rename`,icon:`pi pi-file-edit`}],docs:[{data:j(`ContextMenu`),key:`ContextMenu`}]}}};function Ne(e,t,r,i,a,o){return g(),s(M,{docs:a.docs},{default:b(()=>[n(`img`,{id:`logo`,alt:`Logo`,src:`https://primefaces.org/cdn/primevue/images/nature/nature2.jpg`,class:`w-full md:w-[20rem] rounded shadow-lg`,onContextmenu:t[0]||=(...t)=>e.onImageRightClick&&e.onImageRightClick(...t),"aria-haspopup":`true`},null,32),l(w,{ref:`menu`,appendTo:`#logo`,model:a.items},null,8,[`model`])]),_:1},8,[`docs`])}var Pe=u(Me,[[`render`,Ne]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Pe},{id:`pt.doc.contextmenu`,label:`ContextMenu PT Options`,component:O,data:j(`ContextMenu`)}]}}},Fe={class:`doc-main`};function Ie(e,r,i,a,s,c){return g(),t(o,null,[n(`div`,Fe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ContextMenu Pass Through`)],-1),l(x,{docs:s.docs},null,8,[`docs`])]),l(C,{docs:s.docs},null,8,[`docs`])],64)}var Le=u($,[[`render`,Ie]]),Re={};function ze(e,t){return g(),s(S,h(a(e.$attrs)),{default:b(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Be=u(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:k(`ContextMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:A(`ContextMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`contextmenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Be}]}]}}},He={class:`doc-main`};function Ue(e,r,i,a,s,c){return g(),t(o,null,[n(`div`,He,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ContextMenu Theming`)],-1),l(x,{docs:s.docs},null,8,[`docs`])]),l(C,{docs:s.docs},null,8,[`docs`])],64)}var We=u(Ve,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`import`,label:`Import`,component:ce},{id:`basic`,label:`Basic`,component:B},{id:`document`,label:`Document`,component:ae},{id:`template`,label:`Template`,component:je},{id:`command`,label:`Command`,component:Y},{id:`router`,label:`Router`,component:ge},{id:`datatable`,label:`DataTable`,component:Q},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:Le,themingDoc:We}}};function Ke(e,t,n,r,i,a){return g(),s(te,{title:`Vue ContextMenu Component`,header:`ContextMenu`,description:`ContextMenu displays an overlay menu to display actions related to an element.`,componentDocs:i.docs,apiDocs:[`ContextMenu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var qe=u(Ge,[[`render`,Ke]]);export{qe as default};