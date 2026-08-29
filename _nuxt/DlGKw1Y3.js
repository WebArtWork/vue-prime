import{$ as e,B as t,Ft as n,H as r,Mt as i,Nt as a,Q as o,R as s,d as c,f as l,k as u,p as d,r as f,u as p,v as m,w as h,y as g}from"./C0jfPRRZ.js";import{t as _}from"./BJe5RCUZ.js";import{t as v}from"./BhBxdMxe.js";import{t as y}from"./BcBuM-rB.js";import{t as b}from"./Dt72uK-f.js";import{t as x}from"./BDNMzG2s.js";import{i as S}from"#entry";import{n as C,r as w,t as T}from"./YJ0vMrr-.js";import{n as E,t as D}from"./UnDkH7mC.js";import{t as O}from"./DL-XYGXz.js";import{n as k,r as A,t as j}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as M}from"./jygND3Lx.js";var N={};function P(e,t){let n=w;return s(),c(n,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:o(()=>[...t[0]||=[p(`h3`,null,`Screen Reader`,-1),p(`p`,null,[m(` ContextMenu component uses the `),p(`i`,null,`menubar`),m(` role with `),p(`i`,null,`aria-orientation`),m(` set to "vertical" and the value to describe the menu can either be provided with `),p(`i`,null,`aria-labelledby`),m(` or `),p(`i`,null,`aria-label`),m(` props. Each list item has a `),p(`i`,null,`menuitem`),m(` role with `),p(`i`,null,`aria-label`),m(` referring to the label of the item and `),p(`i`,null,`aria-disabled`),m(` defined if the item is disabled. A submenu within a ContextMenu uses the `),p(`i`,null,`menu`),m(` role with an `),p(`i`,null,`aria-labelledby`),m(` defined as the id of the submenu root menuitem label. In addition, menuitems that open a submenu have `),p(`i`,null,`aria-haspopup`),m(` and `),p(`i`,null,`aria-expanded`),m(` to define the relation between the item and the submenu. `)],-1),p(`h3`,null,`Keyboard Support`,-1),p(`div`,{class:`doc-tablewrapper`},[p(`table`,{class:`doc-table`},[p(`thead`,null,[p(`tr`,null,[p(`th`,null,`Key`),p(`th`,null,`Function`)])]),p(`tbody`,null,[p(`tr`,null,[p(`td`,null,[p(`i`,null,`tab`)]),p(`td`,null,`When focus is in the menu, closes the context menu and moves focus to the next focusable element in the page sequence.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`enter`)]),p(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`space`)]),p(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`escape`)]),p(`td`,null,`Closes the context menu.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`down arrow`)]),p(`td`,null,`If focus is not inside the menu and menu is open, add focus to the first item. If an item is already focused, moves focus to the next menuitem within the submenu.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`up arrow`)]),p(`td`,null,`If focus is not inside the menu and menu is open, add focus to the last item. If an item is already focused, moves focus to the next menuitem within the submenu.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`right arrow`)]),p(`td`,null,`Opens a submenu if there is one available and moves focus to the first item.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`left arrow`)]),p(`td`,null,`Closes a submenu and moves focus to the root item of the closed submenu.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`home`)]),p(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`end`)]),p(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),p(`tr`,null,[p(`td`,null,[p(`i`,null,`any printable character`)]),p(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]]),_:1},16)}var F=x(N,[[`render`,P]]),I={data(){return{items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Rename`,icon:`pi pi-file-edit`}],code:{basic:`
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
`}}},methods:{onImageRightClick(e){this.$refs.menu.show(e)}}},L={class:`card flex md:justify-center`};function R(e,t,n,r,i,c){let l=w,u=y,_=O;return s(),d(f,null,[g(l,a(h(e.$attrs)),{default:o(()=>[...t[1]||=[p(`p`,null,[m(`ContextMenu requires a collection of menuitems as its `),p(`i`,null,`model`),m(` and the `),p(`i`,null,`show`),m(` method needs to be called explicity using an event of the target like `),p(`i`,null,`contextmenu`),m(` to display the menu.`)],-1)]]),_:1},16),p(`div`,L,[p(`img`,{alt:`Logo`,src:`https://primefaces.org/cdn/primevue/images/nature/nature2.jpg`,class:`w-full md:w-[30rem] rounded shadow-lg`,onContextmenu:t[0]||=(...e)=>c.onImageRightClick&&c.onImageRightClick(...e),"aria-haspopup":`true`},null,32),g(u,{ref:`menu`,model:i.items},null,8,[`model`])]),g(_,{code:i.code},null,8,[`code`])],64)}var z=x(I,[[`render`,R]]),B={data(){return{selectedUser:null,users:[{id:0,name:`Amy Elsner`,image:`amyelsner.png`,role:`Admin`},{id:1,name:`Anna Fali`,image:`annafali.png`,role:`Member`},{id:2,name:`Asiya Javayant`,image:`asiyajavayant.png`,role:`Member`},{id:3,name:`Bernardo Dominic`,image:`bernardodominic.png`,role:`Guest`},{id:4,name:`Elwin Sharvill`,image:`elwinsharvill.png`,role:`Member`}],items:[{label:`Roles`,icon:`pi pi-users`,items:[{label:`Admin`,command:()=>{this.selectedUser.role=`Admin`}},{label:`Member`,command:()=>{this.selectedUser.role=`Member`}},{label:`Guest`,command:()=>{this.selectedUser.role=`Guest`}}]},{label:`Invite`,icon:`pi pi-user-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`Invitation sent!`,life:3e3})}}],code:{basic:`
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
`}}},methods:{onRightClick(e,t){this.selectedUser=t,this.$refs.menu.show(e)},getBadge(e){return e.role===`Member`?`info`:e.role===`Guest`?`warn`:null}}},V={class:`card flex sm:justify-center`},H={class:`m-0 list-none border border-surface rounded p-4 flex flex-col gap-2 w-full sm:w-96`},U=[`onContextmenu`],W={class:`flex flex-1 items-center gap-2`},G=[`alt`,`src`],K={class:`font-bold`};function q(e,r,c,l,u,_){let v=w,x=b,S=y,C=O;return s(),d(f,null,[g(v,a(h(e.$attrs)),{default:o(()=>[...r[1]||=[p(`p`,null,[m(`The `),p(`i`,null,`command`),m(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),p(`div`,V,[p(`ul`,H,[(s(!0),d(f,null,t(u.users,e=>(s(),d(`li`,{key:e.id,class:i([`p-2 hover:bg-emphasis rounded border border-transparent transition-all duration-200 flex items-center justify-content-between`,{"border-primary":u.selectedUser?.id===e.id}]),onContextmenu:t=>_.onRightClick(t,e)},[p(`div`,W,[p(`img`,{alt:e.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.image}`,class:`w-8 h-8`},null,8,G),p(`span`,K,n(e.name),1)]),g(x,{value:e.role,severity:_.getBadge(e)},null,8,[`value`,`severity`])],42,U))),128))]),g(S,{ref:`menu`,model:u.items,onHide:r[0]||=e=>u.selectedUser=null},null,8,[`model`])]),g(C,{code:u.code},null,8,[`code`])],64)}var J=x(B,[[`render`,q]]),Y={};function X(e,t){let n=_,r=w;return s(),c(r,a(h(e.$attrs)),{default:o(()=>[p(`p`,null,[t[1]||=m(`DataTable has built-in support for ContextMenu, see the `,-1),g(n,{to:`/datatable/#contextmenu`},{default:o(()=>[...t[0]||=[m(`ContextMenu`,-1)]]),_:1}),t[2]||=m(` demo for an example.`,-1)])]),_:1},16)}var Z=x(Y,[[`render`,X]]),Q={data(){return{items:[{label:`Translate`,icon:`pi pi-language`},{label:`Speech`,icon:`pi pi-volume-up`,items:[{label:`Start`,icon:`pi pi-caret-right`},{label:`Stop`,icon:`pi pi-pause`}]},{separator:!0},{label:`Print`,icon:`pi pi-print`}],code:{basic:`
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
`}}}},ne={class:`card text-center`};function re(e,t,n,r,i,c){let l=w,u=y,m=O;return s(),d(f,null,[g(l,a(h(e.$attrs)),{default:o(()=>[...t[0]||=[p(`p`,null,`Setting global property attaches the context menu to the document.`,-1)]]),_:1},16),p(`div`,ne,[t[1]||=p(`p`,{class:`mb-0`},`Right-Click anywhere on this page to view the global ContextMenu.`,-1),g(u,{global:``,model:i.items},null,8,[`model`])]),g(m,{code:i.code},null,8,[`code`])],64)}var ie=x(Q,[[`render`,re]]),ae={data(){return{code:{basic:`
import ContextMenu from '@wawjs/vue-prime/contextmenu';
`}}}};function oe(e,t,n,r,i,o){let c=w,l=O;return s(),d(f,null,[g(c,a(h(e.$attrs)),null,16),g(l,{code:i.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var se=x(ae,[[`render`,oe]]),ce={data(){return{items:[{label:`Router Link`,icon:`pi pi-palette`,route:`/theming/unstyled`},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,url:`https://vuejs.org/`}],code:{basic:`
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
`}}},methods:{onRightClick(e){this.$refs.routemenu.show(e)}}},le={class:`card flex justify-center`},ue=[`href`,`onClick`],de={class:`ml-2`},fe=[`href`,`target`],pe={class:`ml-2`};function me(t,l,m,_,v,b){let x=w,C=r(`router-link`),T=y,E=O,D=S;return s(),d(f,null,[g(x,a(h(t.$attrs)),{default:o(()=>[...l[1]||=[p(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),p(`div`,le,[p(`span`,{class:`inline-flex items-center justify-center border-2 border-primary rounded w-16 h-16`,onContextmenu:l[0]||=(...e)=>b.onRightClick&&b.onRightClick(...e),"aria-haspopup":`true`},[...l[2]||=[p(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[p(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),p(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]],32),g(T,{ref:`routemenu`,model:v.items},{item:o(({item:t,props:r})=>[t.route?(s(),c(C,{key:0,to:t.route,custom:``},{default:o(({href:a,navigate:o})=>[e((s(),d(`a`,u({href:a},r.action,{onClick:o}),[p(`span`,{class:i(t.icon)},null,2),p(`span`,de,n(t.label),1)],16,ue)),[[D]])]),_:2},1032,[`to`])):e((s(),d(`a`,u({key:1,href:t.url,target:t.target},r.action),[p(`span`,{class:i(t.icon)},null,2),p(`span`,pe,n(t.label),1)],16,fe)),[[D]])]),_:1},8,[`model`])]),g(E,{code:v.code,hideStackBlitz:``},null,8,[`code`])],64)}var he=x(ce,[[`render`,me]]),ge={data(){return{products:null,selectedId:null,items:[{label:`Favorite`,icon:`pi pi-star`,shortcut:`⌘+D`},{label:`Add`,icon:`pi pi-shopping-cart`,shortcut:`⌘+A`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Whatsapp`,icon:`pi pi-whatsapp`,badge:2},{label:`Instagram`,icon:`pi pi-instagram`,badge:3}]}],code:{basic:`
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
...`}},mounted(){M.getProductsMini().then(e=>this.products=e)},methods:{onRightClick(e,t){this.selectedId=t,this.$refs.menu.show(e)}}},_e={class:`card flex md:justify-center`},ve={class:`m-0 p-0 list-none border border-surface-200 dark:border-surface-700 rounded p-4 flex flex-col gap-2 w-full md:w-[30rem]`},ye=[`onContextmenu`],be={class:`flex flex-wrap p-2 items-center gap-4`},xe=[`src`,`alt`],Se={class:`flex-1 flex flex-col gap-1`},Ce={class:`font-bold`},we={class:`flex items-center gap-2`},Te={class:`font-bold ml-8`},Ee={class:`ml-2`},De={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},Oe={key:2,class:`pi pi-angle-right ml-auto`};function ke(r,_,b,x,C,T){let E=w,D=v,k=y,A=O,j=S;return s(),d(f,null,[g(E,a(h(r.$attrs)),{default:o(()=>[..._[1]||=[p(`p`,null,[m(`ContextMenu offers item customization with the `),p(`i`,null,`item`),m(` template that receives the menuitem instance from the model as a parameter.`)],-1)]]),_:1},16),p(`div`,_e,[p(`ul`,ve,[(s(!0),d(f,null,t(C.products,e=>(s(),d(`li`,{key:e.id,class:i([`p-2 hover:bg-surface-100 dark:hover:bg-surface-800 rounded border border-transparent transition-all transition-duration-200`,{"border-primary":C.selectedId===e.id}]),onContextmenu:t=>T.onRightClick(t,e.id)},[p(`div`,be,[p(`img`,{class:`w-16 shrink-0 rounded`,src:`https://primefaces.org/cdn/primevue/images/product/`+e.image,alt:e.name},null,8,xe),p(`div`,Se,[p(`span`,Ce,n(e.name),1),p(`div`,we,[_[2]||=p(`i`,{class:`pi pi-tag text-sm`},null,-1),p(`span`,null,n(e.category),1)])]),p(`span`,Te,`$`+n(e.price),1)])],42,ye))),128))]),g(k,{ref:`menu`,model:C.items,onHide:_[0]||=e=>C.selectedId=null},{item:o(({item:t,props:r})=>[e((s(),d(`a`,u({class:`flex items-center`},r.action),[p(`span`,{class:i(t.icon)},null,2),p(`span`,Ee,n(t.label),1),t.badge?(s(),c(D,{key:0,class:`ml-auto`,value:t.badge},null,8,[`value`])):l(``,!0),t.shortcut?(s(),d(`span`,De,n(t.shortcut),1)):l(``,!0),t.items?(s(),d(`i`,Oe)):l(``,!0)],16)),[[j]])]),_:1},8,[`model`])]),g(A,{code:C.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ae=x(ge,[[`render`,ke]]),je={data(){return{items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Rename`,icon:`pi pi-file-edit`}],docs:[{data:j(`ContextMenu`),key:`ContextMenu`}]}}};function Me(e,t,n,r,i,a){let l=y,u=ee;return s(),c(u,{docs:i.docs},{default:o(()=>[p(`img`,{id:`logo`,alt:`Logo`,src:`https://primefaces.org/cdn/primevue/images/nature/nature2.jpg`,class:`w-full md:w-[20rem] rounded shadow-lg`,onContextmenu:t[0]||=(...t)=>e.onImageRightClick&&e.onImageRightClick(...t),"aria-haspopup":`true`},null,32),g(l,{ref:`menu`,appendTo:`#logo`,model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var Ne=x(je,[[`render`,Me]]),Pe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ne},{id:`pt.doc.contextmenu`,label:`ContextMenu PT Options`,component:E,data:j(`ContextMenu`)}]}}},$={class:`doc-main`};function Fe(e,t,n,r,i,a){let o=C,c=T;return s(),d(f,null,[p(`div`,$,[t[0]||=p(`div`,{class:`doc-intro`},[p(`h1`,null,`ContextMenu Pass Through`)],-1),g(o,{docs:i.docs},null,8,[`docs`])]),g(c,{docs:i.docs},null,8,[`docs`])],64)}var Ie=x(Pe,[[`render`,Fe]]),Le={};function Re(e,t){let n=w;return s(),c(n,a(h(e.$attrs)),{default:o(()=>[...t[0]||=[p(`p`,null,[m(` Visit `),p(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),m(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ze=x(Le,[[`render`,Re]]),Be={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:k(`ContextMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:A(`ContextMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`contextmenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ze}]}]}}},Ve={class:`doc-main`};function He(e,t,n,r,i,a){let o=C,c=T;return s(),d(f,null,[p(`div`,Ve,[t[0]||=p(`div`,{class:`doc-intro`},[p(`h1`,null,`ContextMenu Theming`)],-1),g(o,{docs:i.docs},null,8,[`docs`])]),g(c,{docs:i.docs},null,8,[`docs`])],64)}var Ue=x(Be,[[`render`,He]]),We={data(){return{docs:[{id:`import`,label:`Import`,component:se},{id:`basic`,label:`Basic`,component:z},{id:`document`,label:`Document`,component:ie},{id:`template`,label:`Template`,component:Ae},{id:`command`,label:`Command`,component:J},{id:`router`,label:`Router`,component:he},{id:`datatable`,label:`DataTable`,component:Z},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:Ie,themingDoc:Ue}}};function Ge(e,t,n,r,i,a){let o=D;return s(),c(o,{title:`Vue ContextMenu Component`,header:`ContextMenu`,description:`ContextMenu displays an overlay menu to display actions related to an element.`,componentDocs:i.docs,apiDocs:[`ContextMenu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ke=x(We,[[`render`,Ge]]);export{Ke as default};