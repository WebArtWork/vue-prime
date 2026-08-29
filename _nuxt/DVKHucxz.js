import{$ as e,Ft as t,H as n,Mt as r,Nt as i,Q as a,R as o,d as s,f as c,k as l,p as u,r as d,u as f,v as p,w as m,y as h}from"./C0jfPRRZ.js";import{t as g}from"./BhBxdMxe.js";import{t as _}from"./udnEIBFH.js";import{t as v}from"./BDNMzG2s.js";import{i as y,t as ee}from"#entry";import{n as b,r as x,t as S}from"./YJ0vMrr-.js";import{n as C,t as w}from"./UnDkH7mC.js";import{t as T}from"./DL-XYGXz.js";import{n as E,r as D,t as O}from"./Dnb0vtka.js";import{t as k}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";var A={};function j(e,t){let n=x;return o(),s(n,l({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:a(()=>[...t[0]||=[f(`h3`,null,`Screen Reader`,-1),f(`p`,null,[p(` TieredMenu component uses the `),f(`i`,null,`menubar`),p(` role with `),f(`i`,null,`aria-orientation`),p(` set to "vertical" and the value to describe the menu can either be provided with `),f(`i`,null,`aria-labelledby`),p(` or `),f(`i`,null,`aria-label`),p(` props. Each list item has a `),f(`i`,null,`menuitem`),p(` role with `),f(`i`,null,`aria-label`),p(` referring to the label of the item and `),f(`i`,null,`aria-disabled`),p(` defined if the item is disabled. A submenu within a TieredMenu uses the `),f(`i`,null,`menu`),p(` role with an `),f(`i`,null,`aria-labelledby`),p(` defined as the id of the submenu root menuitem label. In addition, menuitems that open a submenu have `),f(`i`,null,`aria-haspopup`),p(` and `),f(`i`,null,`aria-expanded`),p(` to define the relation between the item and the submenu. `)],-1),f(`p`,null,[p(`In popup mode, the component implicitly manages the `),f(`i`,null,`aria-expanded`),p(`, `),f(`i`,null,`aria-haspopup`),p(` and `),f(`i`,null,`aria-controls`),p(` attributes of the target element to define the relation between the target and the popup.`)],-1),f(`h3`,null,`Keyboard Support`,-1),f(`div`,{class:`doc-tablewrapper`},[f(`table`,{class:`doc-table`},[f(`thead`,null,[f(`tr`,null,[f(`th`,null,`Key`),f(`th`,null,`Function`)])]),f(`tbody`,null,[f(`tr`,null,[f(`td`,null,[f(`i`,null,`tab`)]),f(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`shift`),p(` + `),f(`i`,null,`tab`)]),f(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`enter`)]),f(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`space`)]),f(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`escape`)]),f(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`down arrow`)]),f(`td`,null,`Moves focus to the next menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`up arrow`)]),f(`td`,null,`Moves focus to the previous menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`alt`),p(` + `),f(`i`,null,`up arrow`)]),f(`td`,null,`Closes the popup, then moves focus to the target element.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`right arrow`)]),f(`td`,null,`If option is closed, opens the option otherwise moves focus to the first child option.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`left arrow`)]),f(`td`,null,`If option is open, closes the option otherwise moves focus to the parent option.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`home`)]),f(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`end`)]),f(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`any printable character`)]),f(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]]),_:1},16)}var M=v(A,[[`render`,j]]),N={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],code:{basic:`
<TieredMenu :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <TieredMenu :model="items" />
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
                            items: [
                                {
                                    label: 'Document',
                                    icon: 'pi pi-file'
                                },
                                {
                                    label: 'Image',
                                    icon: 'pi pi-image'
                                },
                                {
                                    label: 'Video',
                                    icon: 'pi pi-video'
                                }
                            ]
                        },
                        {
                            label: 'Open',
                            icon: 'pi pi-folder-open'
                        },
                        {
                            label: 'Print',
                            icon: 'pi pi-print'
                        }
                    ]
                },
                {
                    label: 'Edit',
                    icon: 'pi pi-file-edit',
                    items: [
                        {
                            label: 'Copy',
                            icon: 'pi pi-copy'
                        },
                        {
                            label: 'Delete',
                            icon: 'pi pi-times'
                        }
                    ]
                },
                {
                    label: 'Search',
                    icon: 'pi pi-search'
                },
                {
                    separator: true
                },
                {
                    label: 'Share',
                    icon: 'pi pi-share-alt',
                    items: [
                        {
                            label: 'Slack',
                            icon: 'pi pi-slack'
                        },
                        {
                            label: 'Whatsapp',
                            icon: 'pi pi-whatsapp'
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
        <TieredMenu :model="items" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'File',
        icon: 'pi pi-file',
        items: [
            {
                label: 'New',
                icon: 'pi pi-plus',
                items: [
                    {
                        label: 'Document',
                        icon: 'pi pi-file'
                    },
                    {
                        label: 'Image',
                        icon: 'pi pi-image'
                    },
                    {
                        label: 'Video',
                        icon: 'pi pi-video'
                    }
                ]
            },
            {
                label: 'Open',
                icon: 'pi pi-folder-open'
            },
            {
                label: 'Print',
                icon: 'pi pi-print'
            }
        ]
    },
    {
        label: 'Edit',
        icon: 'pi pi-file-edit',
        items: [
            {
                label: 'Copy',
                icon: 'pi pi-copy'
            },
            {
                label: 'Delete',
                icon: 'pi pi-times'
            }
        ]
    },
    {
        label: 'Search',
        icon: 'pi pi-search'
    },
    {
        separator: true
    },
    {
        label: 'Share',
        icon: 'pi pi-share-alt',
        items: [
            {
                label: 'Slack',
                icon: 'pi pi-slack'
            },
            {
                label: 'Whatsapp',
                icon: 'pi pi-whatsapp'
            }
        ]
    }
]);
<\/script>
`}}}},P={class:`card flex justify-center`};function F(e,t,n,r,s,c){let l=x,g=_,v=T;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`TieredMenu requires a collection of menuitems as its `),f(`i`,null,`model`),p(`.`)],-1)]]),_:1},16),f(`div`,P,[h(g,{model:s.items},null,8,[`model`])]),h(v,{code:s.code},null,8,[`code`])],64)}var I=v(N,[[`render`,F]]),L={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Print`,icon:`pi pi-print`,command:()=>{this.$toast.add({severity:`error`,summary:`Error`,detail:`No printer connected`,life:3e3})}}]},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Results`,detail:`No results found`,life:3e3})}},{separator:!0},{label:`Sync`,icon:`pi pi-cloud`,items:[{label:`Import`,icon:`pi pi-cloud-download`,command:()=>{this.$toast.add({severity:`info`,summary:`Downloads`,detail:`Downloaded from cloud`,life:3e3})}},{label:`Export`,icon:`pi pi-cloud-upload`,command:()=>{this.$toast.add({severity:`info`,summary:`Shared`,detail:`Exported to cloud`,life:3e3})}}]}],code:{basic:`
<TieredMenu :model="items" />
<Toast />
`,options:`
<template>
    <div class="card flex justify-center">
        <TieredMenu :model="items" />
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
    <div class="card flex justify-center">
        <TieredMenu :model="items" />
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
`}}}},R={class:`card flex justify-center`};function z(e,t,n,r,s,c){let l=x,g=_,v=T;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`The `),f(`i`,null,`command`),p(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),f(`div`,R,[h(g,{model:s.items},null,8,[`model`])]),h(v,{code:s.code},null,8,[`code`])],64)}var B=v(L,[[`render`,z]]),V={data(){return{code:{basic:`
import TieredMenu from '@wawjs/vue-prime/tieredmenu';
`}}}};function H(e,t,n,r,a,s){let c=x,l=T;return o(),u(d,null,[h(c,i(m(e.$attrs)),null,16),h(l,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var U=v(V,[[`render`,H]]),W={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],code:{basic:`
<Button type="button" label="Toggle" @click="toggle" aria-haspopup="true" aria-controls="overlay_tmenu" />
<TieredMenu ref="menu" id="overlay_tmenu" :model="items" popup />
`,options:`
<template>
    <div class="card flex justify-center">
        <Button type="button" label="Toggle" @click="toggle" aria-haspopup="true" aria-controls="overlay_tmenu" />
        <TieredMenu ref="menu" id="overlay_tmenu" :model="items" popup />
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
                            items: [
                                {
                                    label: 'Document',
                                    icon: 'pi pi-file'
                                },
                                {
                                    label: 'Image',
                                    icon: 'pi pi-image'
                                },
                                {
                                    label: 'Video',
                                    icon: 'pi pi-video'
                                }
                            ]
                        },
                        {
                            label: 'Open',
                            icon: 'pi pi-folder-open'
                        },
                        {
                            label: 'Print',
                            icon: 'pi pi-print'
                        }
                    ]
                },
                {
                    label: 'Edit',
                    icon: 'pi pi-file-edit',
                    items: [
                        {
                            label: 'Copy',
                            icon: 'pi pi-copy'
                        },
                        {
                            label: 'Delete',
                            icon: 'pi pi-times'
                        }
                    ]
                },
                {
                    label: 'Search',
                    icon: 'pi pi-search'
                },
                {
                    separator: true
                },
                {
                    label: 'Share',
                    icon: 'pi pi-share-alt',
                    items: [
                        {
                            label: 'Slack',
                            icon: 'pi pi-slack'
                        },
                        {
                            label: 'Whatsapp',
                            icon: 'pi pi-whatsapp'
                        }
                    ]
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
        <Button type="button" label="Toggle" @click="toggle" aria-haspopup="true" aria-controls="overlay_tmenu" />
        <TieredMenu ref="menu" id="overlay_tmenu" :model="items" popup />
    </div>
</template>

<script setup>
import { ref } from "vue";

const menu = ref();
const items = ref([
    {
        label: 'File',
        icon: 'pi pi-file',
        items: [
            {
                label: 'New',
                icon: 'pi pi-plus',
                items: [
                    {
                        label: 'Document',
                        icon: 'pi pi-file'
                    },
                    {
                        label: 'Image',
                        icon: 'pi pi-image'
                    },
                    {
                        label: 'Video',
                        icon: 'pi pi-video'
                    }
                ]
            },
            {
                label: 'Open',
                icon: 'pi pi-folder-open'
            },
            {
                label: 'Print',
                icon: 'pi pi-print'
            }
        ]
    },
    {
        label: 'Edit',
        icon: 'pi pi-file-edit',
        items: [
            {
                label: 'Copy',
                icon: 'pi pi-copy'
            },
            {
                label: 'Delete',
                icon: 'pi pi-times'
            }
        ]
    },
    {
        label: 'Search',
        icon: 'pi pi-search'
    },
    {
        separator: true
    },
    {
        label: 'Share',
        icon: 'pi pi-share-alt',
        items: [
            {
                label: 'Slack',
                icon: 'pi pi-slack'
            },
            {
                label: 'Whatsapp',
                icon: 'pi pi-whatsapp'
            }
        ]
    }
]);

const toggle = (event) => {
    menu.value.toggle(event);
};
<\/script>
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)}}},G={class:`card flex justify-center`};function K(e,t,n,r,s,c){let l=x,g=ee,v=_,y=T;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Overlay mode is enabled by adding `),f(`i`,null,`popup`),p(` property and calling `),f(`i`,null,`toggle`),p(` function of the menu ref with an event of the target.`)],-1)]]),_:1},16),f(`div`,G,[h(g,{type:`button`,label:`Toggle`,onClick:c.toggle,"aria-haspopup":`true`,"aria-controls":`overlay_tmenu`},null,8,[`onClick`]),h(v,{ref:`menu`,id:`overlay_tmenu`,model:s.items,popup:``},null,8,[`model`])]),h(y,{code:s.code},null,8,[`code`])],64)}var q=v(W,[[`render`,K]]),J={data(){return{items:[{label:`Router`,icon:`pi pi-palette`,items:[{label:`Styled`,route:`/theming/styled`},{label:`Unstyled`,route:`/theming/unstyled`}]},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,items:[{label:`Vue.js`,url:`https://vuejs.org/`},{label:`Vite.js`,url:`https://vuejs.org/`}]}],code:{basic:`
<TieredMenu :model="items">
    <template #item="{ item, props, hasSubmenu }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                <span :class="item.icon" />
                <span class="ml-2">{{ item.label }}</span>
            </a>
        </router-link>
        <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
            <span v-if="hasSubmenu" class="pi pi-angle-right ml-auto" />
        </a>
    </template>
</TieredMenu>
`,options:`
<template>
    <div class="card flex justify-center">
        <TieredMenu :model="items">
            <template #item="{ item, props, hasSubmenu }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <span v-if="hasSubmenu" class="pi pi-angle-right ml-auto" />
                </a>
            </template>
        </TieredMenu>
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
                            url: 'https://vuejs.org/'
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
        <TieredMenu :model="items">
            <template #item="{ item, props, hasSubmenu }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" v-bind="props.action" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <span v-if="hasSubmenu" class="pi pi-angle-right ml-auto" />
                </a>
            </template>
        </TieredMenu>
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
                url: 'https://vuejs.org/'
            }
        ]
    }
]);
<\/script>
`}}}},Y={class:`card flex justify-center`},X=[`href`,`onClick`],Z={class:`ml-2`},Q=[`href`,`target`],ne={class:`ml-2`},re={key:0,class:`pi pi-angle-right ml-auto`};function ie(p,g,v,ee,b,S){let C=x,w=n(`router-link`),E=_,D=T,O=y;return o(),u(d,null,[h(C,i(m(p.$attrs)),{default:a(()=>[...g[0]||=[f(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),f(`div`,Y,[h(E,{model:b.items},{item:a(({item:n,props:i,hasSubmenu:d})=>[n.route?(o(),s(w,{key:0,to:n.route,custom:``},{default:a(({href:a,navigate:s})=>[e((o(),u(`a`,l({href:a},i.action,{onClick:s}),[f(`span`,{class:r(n.icon)},null,2),f(`span`,Z,t(n.label),1)],16,X)),[[O]])]),_:2},1032,[`to`])):e((o(),u(`a`,l({key:1,href:n.url,target:n.target},i.action),[f(`span`,{class:r(n.icon)},null,2),f(`span`,ne,t(n.label),1),d?(o(),u(`span`,re)):c(``,!0)],16,Q)),[[O]])]),_:1},8,[`model`])]),h(D,{code:b.code,hideStackBlitz:``},null,8,[`code`])],64)}var ae=v(J,[[`render`,ie]]),oe={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`,shortcut:`⌘+N`},{label:`Image`,icon:`pi pi-image`,shortcut:`⌘+I`},{label:`Video`,icon:`pi pi-video`,shortcut:`⌘+L`}]},{label:`Open`,icon:`pi pi-folder-open`,shortcut:`⌘+O`},{label:`Print`,icon:`pi pi-print`,shortcut:`⌘+P`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`,shortcut:`⌘+C`},{label:`Delete`,icon:`pi pi-times`,shortcut:`⌘+D`}]},{label:`Search`,icon:`pi pi-search`,shortcut:`⌘+S`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`,badge:2},{label:`Whatsapp`,icon:`pi pi-whatsapp`,badge:3}]}],code:{basic:`
<TieredMenu :model="items">
    <template #item="{ item, props, hasSubmenu }">
        <a v-ripple class="flex items-center" v-bind="props.action">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
            <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
            <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
            <i v-if="hasSubmenu" class="pi pi-angle-right ml-auto"></i>
        </a>
    </template>
</TieredMenu>
`,options:`
<template>
    <div class="card flex justify-center">
        <TieredMenu :model="items">
            <template #item="{ item, props, hasSubmenu }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                    <i v-if="hasSubmenu" class="pi pi-angle-right ml-auto"></i>
                </a>
            </template>
        </TieredMenu>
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
                            items: [
                                {
                                    label: 'Document',
                                    icon: 'pi pi-file',
                                    shortcut: '⌘+N'
                                },
                                {
                                    label: 'Image',
                                    icon: 'pi pi-image',
                                    shortcut: '⌘+I'
                                },
                                {
                                    label: 'Video',
                                    icon: 'pi pi-video',
                                    shortcut: '⌘+L'
                                }
                            ]
                        },
                        {
                            label: 'Open',
                            icon: 'pi pi-folder-open',
                            shortcut: '⌘+O'
                        },
                        {
                            label: 'Print',
                            icon: 'pi pi-print',
                            shortcut: '⌘+P'
                        }
                    ]
                },
                {
                    label: 'Edit',
                    icon: 'pi pi-file-edit',
                    items: [
                        {
                            label: 'Copy',
                            icon: 'pi pi-copy',
                            shortcut: '⌘+C'
                        },
                        {
                            label: 'Delete',
                            icon: 'pi pi-times',
                            shortcut: '⌘+D'
                        }
                    ]
                },
                {
                    label: 'Search',
                    icon: 'pi pi-search',
                    shortcut: '⌘+S'
                },
                {
                    separator: true
                },
                {
                    label: 'Share',
                    icon: 'pi pi-share-alt',
                    items: [
                        {
                            label: 'Slack',
                            icon: 'pi pi-slack',
                            badge: 2
                        },
                        {
                            label: 'Whatsapp',
                            icon: 'pi pi-whatsapp',
                            badge: 3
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
        <TieredMenu :model="items">
            <template #item="{ item, props, hasSubmenu }">
                <a v-ripple class="flex items-center" v-bind="props.action">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                    <i v-if="hasSubmenu" class="pi pi-angle-right ml-auto"></i>
                </a>
            </template>
        </TieredMenu>
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'File',
        icon: 'pi pi-file',
        items: [
            {
                label: 'New',
                icon: 'pi pi-plus',
                items: [
                    {
                        label: 'Document',
                        icon: 'pi pi-file',
                        shortcut: '⌘+N'
                    },
                    {
                        label: 'Image',
                        icon: 'pi pi-image',
                        shortcut: '⌘+I'
                    },
                    {
                        label: 'Video',
                        icon: 'pi pi-video',
                        shortcut: '⌘+L'
                    }
                ]
            },
            {
                label: 'Open',
                icon: 'pi pi-folder-open',
                shortcut: '⌘+O'
            },
            {
                label: 'Print',
                icon: 'pi pi-print',
                shortcut: '⌘+P'
            }
        ]
    },
    {
        label: 'Edit',
        icon: 'pi pi-file-edit',
        items: [
            {
                label: 'Copy',
                icon: 'pi pi-copy',
                shortcut: '⌘+C'
            },
            {
                label: 'Delete',
                icon: 'pi pi-times',
                shortcut: '⌘+D'
            }
        ]
    },
    {
        label: 'Search',
        icon: 'pi pi-search',
        shortcut: '⌘+S'
    },
    {
        separator: true
    },
    {
        label: 'Share',
        icon: 'pi pi-share-alt',
        items: [
            {
                label: 'Slack',
                icon: 'pi pi-slack',
                badge: 2
            },
            {
                label: 'Whatsapp',
                icon: 'pi pi-whatsapp',
                badge: 3
            }
        ]
    }
]);
<\/script>
`}}}},se={class:`card flex justify-center`},ce={class:`ml-2`},le={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},ue={key:2,class:`pi pi-angle-right ml-auto`};function de(n,v,ee,b,S,C){let w=x,E=g,D=_,O=T,k=y;return o(),u(d,null,[h(w,i(m(n.$attrs)),{default:a(()=>[...v[0]||=[f(`p`,null,[p(`TieredMenu offers item customization with the `),f(`i`,null,`item`),p(` template that receives the menuitem instance from the model as a parameter.`)],-1)]]),_:1},16),f(`div`,se,[h(D,{model:S.items},{item:a(({item:n,props:i,hasSubmenu:a})=>[e((o(),u(`a`,l({class:`flex items-center`},i.action),[f(`span`,{class:r(n.icon)},null,2),f(`span`,ce,t(n.label),1),n.badge?(o(),s(E,{key:0,class:`ml-auto`,value:n.badge},null,8,[`value`])):c(``,!0),n.shortcut?(o(),u(`span`,le,t(n.shortcut),1)):c(``,!0),a?(o(),u(`i`,ue)):c(``,!0)],16)),[[k]])]),_:1},8,[`model`])]),h(O,{code:S.code},null,8,[`code`])],64)}var fe=v(oe,[[`render`,de]]),pe={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],docs:[{data:O(`TieredMenu`),key:`TieredMenu`}]}}};function me(e,t,n,r,i,c){let l=_,u=k;return o(),s(u,{docs:i.docs},{default:a(()=>[h(l,{model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var he=v(pe,[[`render`,me]]),ge={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:he},{id:`pt.doc.tieredmenu`,label:`TieredMenu PT Options`,component:C,data:O(`TieredMenu`)}]}}},_e={class:`doc-main`};function ve(e,t,n,r,i,a){let s=b,c=S;return o(),u(d,null,[f(`div`,_e,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`TieredMenu Pass Through`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var ye=v(ge,[[`render`,ve]]),be={};function $(e,t){let n=x;return o(),s(n,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(` Visit `),f(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),p(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var xe=v(be,[[`render`,$]]),Se={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:C,data:E(`TieredMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:C,data:D(`TieredMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`tieredmenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:xe}]}]}}},Ce={class:`doc-main`};function we(e,t,n,r,i,a){let s=b,c=S;return o(),u(d,null,[f(`div`,Ce,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`TieredMenu Theming`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var Te=v(Se,[[`render`,we]]),Ee={data(){return{docs:[{id:`import`,label:`Import`,component:U},{id:`basic`,label:`Basic`,component:I},{id:`popup`,label:`Popup`,component:q},{id:`template`,label:`Template`,component:fe},{id:`command`,label:`Command`,component:B},{id:`router`,label:`Router`,component:ae},{id:`accessibility`,label:`Accessibility`,component:M}],ptComponent:ye,themingDoc:Te}}};function De(e,t,n,r,i,a){let c=w;return o(),s(c,{title:`Vue TieredMenu Component`,header:`TieredMenu`,description:`TieredMenu displays submenus in nested overlays.`,componentDocs:i.docs,apiDocs:[`TieredMenu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Oe=v(Ee,[[`render`,De]]);export{Oe as default};