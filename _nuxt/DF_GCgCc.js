//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,br as d,c as f,jr as p,lr as m,nr as h,pr as g,r as _,t as ee,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./C_MEEEMI.js";import{t as C}from"./DOkw7HVA.js";import{r as w,t as T}from"./CX0eGGVu.js";import{n as te,r as E,t as D}from"./BVho7Rb6.js";import{t as O}from"./DPxNq1LU.js";import{t as k}from"./D16u7m1l.js";var A={};function j(e,t){return m(),s(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(` TieredMenu component uses the `),n(`i`,null,`menubar`),r(` role with `),n(`i`,null,`aria-orientation`),r(` set to "vertical" and the value to describe the menu can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. Each list item has a `),n(`i`,null,`menuitem`),r(` role with `),n(`i`,null,`aria-label`),r(` referring to the label of the item and `),n(`i`,null,`aria-disabled`),r(` defined if the item is disabled. A submenu within a TieredMenu uses the `),n(`i`,null,`menu`),r(` role with an `),n(`i`,null,`aria-labelledby`),r(` defined as the id of the submenu root menuitem label. In addition, menuitems that open a submenu have `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-expanded`),r(` to define the relation between the item and the submenu. `)],-1),n(`p`,null,[r(`In popup mode, the component implicitly manages the `),n(`i`,null,`aria-expanded`),r(`, `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-controls`),r(` attributes of the target element to define the relation between the target and the popup.`)],-1),n(`h3`,null,`Keyboard Support`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`alt`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`Closes the popup, then moves focus to the target element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`If option is closed, opens the option otherwise moves focus to the first child option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`If option is open, closes the option otherwise moves focus to the parent option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]]),_:1},16)}var M=u(A,[[`render`,j]]),N={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],code:{basic:`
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
`}}}},P={class:`card flex justify-center`};function F(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`TieredMenu requires a collection of menuitems as its `),n(`i`,null,`model`),r(`.`)],-1)]]),_:1},16),n(`div`,P,[l(S,{model:u.items},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var I=u(N,[[`render`,F]]),L={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Print`,icon:`pi pi-print`,command:()=>{this.$toast.add({severity:`error`,summary:`Error`,detail:`No printer connected`,life:3e3})}}]},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Results`,detail:`No results found`,life:3e3})}},{separator:!0},{label:`Sync`,icon:`pi pi-cloud`,items:[{label:`Import`,icon:`pi pi-cloud-download`,command:()=>{this.$toast.add({severity:`info`,summary:`Downloads`,detail:`Downloaded from cloud`,life:3e3})}},{label:`Export`,icon:`pi pi-cloud-upload`,command:()=>{this.$toast.add({severity:`info`,summary:`Shared`,detail:`Exported to cloud`,life:3e3})}}]}],code:{basic:`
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
`}}}},R={class:`card flex justify-center`};function z(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`command`),r(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),n(`div`,R,[l(S,{model:u.items},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var B=u(L,[[`render`,z]]),V={data(){return{code:{basic:`
import TieredMenu from '@wawjs/vue-prime/tieredmenu';
`}}}};function H(e,n,r,i,s,c){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),l(C,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var U=u(V,[[`render`,H]]),W={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],code:{basic:`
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
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)}}},G={class:`card flex justify-center`};function K(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`Overlay mode is enabled by adding `),n(`i`,null,`popup`),r(` property and calling `),n(`i`,null,`toggle`),r(` function of the menu ref with an event of the target.`)],-1)]]),_:1},16),n(`div`,G,[l(ee,{type:`button`,label:`Toggle`,onClick:d.toggle,"aria-haspopup":`true`,"aria-controls":`overlay_tmenu`},null,8,[`onClick`]),l(S,{ref:`menu`,id:`overlay_tmenu`,model:u.items,popup:``},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var q=u(W,[[`render`,K]]),J={data(){return{items:[{label:`Router`,icon:`pi pi-palette`,items:[{label:`Styled`,route:`/theming/styled`},{label:`Unstyled`,route:`/theming/unstyled`}]},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,items:[{label:`Vue.js`,url:`https://vuejs.org/`},{label:`Vite.js`,url:`https://vuejs.org/`}]}],code:{basic:`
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
`}}}},Y={class:`card flex justify-center`},X=[`href`,`onClick`],Z={class:`ml-2`},Q=[`href`,`target`],ne={class:`ml-2`},re={key:0,class:`pi pi-angle-right ml-auto`};function ie(r,u,_,ee,y,x){let w=g(`router-link`),T=f;return m(),t(o,null,[l(b,p(a(r.$attrs)),{default:v(()=>[...u[0]||=[n(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),n(`div`,Y,[l(S,{model:y.items},{item:v(({item:r,props:a,hasSubmenu:o})=>[r.route?(m(),s(w,{key:0,to:r.route,custom:``},{default:v(({href:o,navigate:s})=>[d((m(),t(`a`,h({href:o},a.action,{onClick:s}),[n(`span`,{class:e(r.icon)},null,2),n(`span`,Z,i(r.label),1)],16,X)),[[T]])]),_:2},1032,[`to`])):d((m(),t(`a`,h({key:1,href:r.url,target:r.target},a.action),[n(`span`,{class:e(r.icon)},null,2),n(`span`,ne,i(r.label),1),o?(m(),t(`span`,re)):c(``,!0)],16,Q)),[[T]])]),_:1},8,[`model`])]),l(C,{code:y.code,hideStackBlitz:``},null,8,[`code`])],64)}var ae=u(J,[[`render`,ie]]),oe={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`,shortcut:`⌘+N`},{label:`Image`,icon:`pi pi-image`,shortcut:`⌘+I`},{label:`Video`,icon:`pi pi-video`,shortcut:`⌘+L`}]},{label:`Open`,icon:`pi pi-folder-open`,shortcut:`⌘+O`},{label:`Print`,icon:`pi pi-print`,shortcut:`⌘+P`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`,shortcut:`⌘+C`},{label:`Delete`,icon:`pi pi-times`,shortcut:`⌘+D`}]},{label:`Search`,icon:`pi pi-search`,shortcut:`⌘+S`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`,badge:2},{label:`Whatsapp`,icon:`pi pi-whatsapp`,badge:3}]}],code:{basic:`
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
`}}}},se={class:`card flex justify-center`},ce={class:`ml-2`},le={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`},ue={key:2,class:`pi pi-angle-right ml-auto`};function de(u,g,ee,y,x,w){let T=f;return m(),t(o,null,[l(b,p(a(u.$attrs)),{default:v(()=>[...g[0]||=[n(`p`,null,[r(`TieredMenu offers item customization with the `),n(`i`,null,`item`),r(` template that receives the menuitem instance from the model as a parameter.`)],-1)]]),_:1},16),n(`div`,se,[l(S,{model:x.items},{item:v(({item:r,props:a,hasSubmenu:o})=>[d((m(),t(`a`,h({class:`flex items-center`},a.action),[n(`span`,{class:e(r.icon)},null,2),n(`span`,ce,i(r.label),1),r.badge?(m(),s(_,{key:0,class:`ml-auto`,value:r.badge},null,8,[`value`])):c(``,!0),r.shortcut?(m(),t(`span`,le,i(r.shortcut),1)):c(``,!0),o?(m(),t(`i`,ue)):c(``,!0)],16)),[[T]])]),_:1},8,[`model`])]),l(C,{code:x.code},null,8,[`code`])],64)}var fe=u(oe,[[`render`,de]]),pe={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],docs:[{data:D(`TieredMenu`),key:`TieredMenu`}]}}};function me(e,t,n,r,i,a){return m(),s(O,{docs:i.docs},{default:v(()=>[l(S,{model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var he=u(pe,[[`render`,me]]),ge={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:he},{id:`pt.doc.tieredmenu`,label:`TieredMenu PT Options`,component:w,data:D(`TieredMenu`)}]}}},_e={class:`doc-main`};function ve(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,_e,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`TieredMenu Pass Through`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var ye=u(ge,[[`render`,ve]]),be={};function $(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var xe=u(be,[[`render`,$]]),Se={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:te(`TieredMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:E(`TieredMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:k,data:`tieredmenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:xe}]}]}}},Ce={class:`doc-main`};function we(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,Ce,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`TieredMenu Theming`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var Te=u(Se,[[`render`,we]]),Ee={data(){return{docs:[{id:`import`,label:`Import`,component:U},{id:`basic`,label:`Basic`,component:I},{id:`popup`,label:`Popup`,component:q},{id:`template`,label:`Template`,component:fe},{id:`command`,label:`Command`,component:B},{id:`router`,label:`Router`,component:ae},{id:`accessibility`,label:`Accessibility`,component:M}],ptComponent:ye,themingDoc:Te}}};function De(e,t,n,r,i,a){return m(),s(T,{title:`Vue TieredMenu Component`,header:`TieredMenu`,description:`TieredMenu displays submenus in nested overlays.`,componentDocs:i.docs,apiDocs:[`TieredMenu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Oe=u(Ee,[[`render`,De]]);export{Oe as default};