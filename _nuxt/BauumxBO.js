import{$ as e,Ft as t,H as n,Mt as r,Nt as i,Q as a,R as o,d as s,f as c,k as l,p as u,r as d,u as f,v as p,w as m,y as h}from"./C0jfPRRZ.js";import{t as g}from"./BhBxdMxe.js";import{t as _}from"./D96FA7XO.js";import{t as v}from"./BDNMzG2s.js";import{i as y,t as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";var A={};function j(e,t){let n=S;return o(),s(n,l({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:a(()=>[...t[0]||=[f(`h3`,null,`Screen Reader`,-1),f(`p`,null,[p(` Accordion header elements have a `),f(`i`,null,`button`),p(` role, an `),f(`i`,null,`aria-label`),p(` defined using the `),f(`i`,null,`label`),p(` property of the menuitem model and `),f(`i`,null,`aria-controls`),p(` to define the id of the content section along with `),f(`i`,null,`aria-expanded`),p(` for the visibility state. `)],-1),f(`p`,null,[p(`The content of an accordion panel uses `),f(`i`,null,`region`),p(` role, defines an id that matches the `),f(`i`,null,`aria-controls`),p(` of the header and `),f(`i`,null,`aria-labelledby`),p(` referring to the id of the header.`)],-1),f(`p`,null,[p(` The tree elements has a `),f(`i`,null,`tree`),p(` as the role and each menu item has a `),f(`i`,null,`treeitem`),p(` role along with `),f(`i`,null,`aria-label`),p(` and `),f(`i`,null,`aria-expanded`),p(` attributes. The container element of a treenode has the `),f(`i`,null,`group`),p(` role. The `),f(`i`,null,`aria-setsize`),p(`, `),f(`i`,null,`aria-posinset`),p(` and `),f(`i`,null,`aria-level`),p(` attributes are calculated implicitly and added to each treeitem. `)],-1),f(`h3`,null,`Header Keyboard Support`,-1),f(`div`,{class:`doc-tablewrapper`},[f(`table`,{class:`doc-table`},[f(`thead`,null,[f(`tr`,null,[f(`th`,null,`Key`),f(`th`,null,`Function`)])]),f(`tbody`,null,[f(`tr`,null,[f(`td`,null,[f(`i`,null,`tab`)]),f(`td`,null,`Moves focus to the next the focusable element in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`shift`),p(` + `),f(`i`,null,`tab`)]),f(`td`,null,`Moves focus to the previous the focusable element in the page tab sequence.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`enter`)]),f(`td`,null,`Toggles the visibility of the content.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`space`)]),f(`td`,null,`Toggles the visibility of the content.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`down arrow`)]),f(`td`,null,`Moves focus to the next header. If focus is on the last header, moves focus to the first header.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`up arrow`)]),f(`td`,null,`Moves focus to the previous header. If focus is on the first header, moves focus to the last header.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`home`)]),f(`td`,null,`Moves focus to the first header.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`end`)]),f(`td`,null,`Moves focus to the last header.`)])])])],-1)]]),_:1},16)}var M=v(A,[[`render`,j]]),N={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`Documents`,icon:`pi pi-file`,items:[{label:`Invoices`,icon:`pi pi-file-pdf`,items:[{label:`Pending`,icon:`pi pi-stop`},{label:`Paid`,icon:`pi pi-check-circle`}]},{label:`Clients`,icon:`pi pi-users`}]},{label:`Images`,icon:`pi pi-image`,items:[{label:`Logos`,icon:`pi pi-image`}]}]},{label:`Cloud`,icon:`pi pi-cloud`,items:[{label:`Upload`,icon:`pi pi-cloud-upload`},{label:`Download`,icon:`pi pi-cloud-download`},{label:`Sync`,icon:`pi pi-refresh`}]},{label:`Devices`,icon:`pi pi-desktop`,items:[{label:`Phone`,icon:`pi pi-mobile`},{label:`Desktop`,icon:`pi pi-desktop`},{label:`Tablet`,icon:`pi pi-tablet`}]}],code:{basic:`
<PanelMenu :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <PanelMenu :model="items" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Files',
                    icon: 'pi pi-file',
                    items: [
                        {
                            label: 'Documents',
                            icon: 'pi pi-file',
                            items: [
                                {
                                    label: 'Invoices',
                                    icon: 'pi pi-file-pdf',
                                    items: [
                                        {
                                            label: 'Pending',
                                            icon: 'pi pi-stop'
                                        },
                                        {
                                            label: 'Paid',
                                            icon: 'pi pi-check-circle'
                                        }
                                    ]
                                },
                                {
                                    label: 'Clients',
                                    icon: 'pi pi-users'
                                }
                            ]
                        },
                        {
                            label: 'Images',
                            icon: 'pi pi-image',
                            items: [
                                {
                                    label: 'Logos',
                                    icon: 'pi pi-image'
                                }
                            ]
                        }
                    ]
                },
                {
                    label: 'Cloud',
                    icon: 'pi pi-cloud',
                    items: [
                        {
                            label: 'Upload',
                            icon: 'pi pi-cloud-upload'
                        },
                        {
                            label: 'Download',
                            icon: 'pi pi-cloud-download'
                        },
                        {
                            label: 'Sync',
                            icon: 'pi pi-refresh'
                        }
                    ]
                },
                {
                    label: 'Devices',
                    icon: 'pi pi-desktop',
                    items: [
                        {
                            label: 'Phone',
                            icon: 'pi pi-mobile'
                        },
                        {
                            label: 'Desktop',
                            icon: 'pi pi-desktop'
                        },
                        {
                            label: 'Tablet',
                            icon: 'pi pi-tablet'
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
        <PanelMenu :model="items" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Files',
        icon: 'pi pi-file',
        items: [
            {
                label: 'Documents',
                icon: 'pi pi-file',
                items: [
                    {
                        label: 'Invoices',
                        icon: 'pi pi-file-pdf',
                        items: [
                            {
                                label: 'Pending',
                                icon: 'pi pi-stop'
                            },
                            {
                                label: 'Paid',
                                icon: 'pi pi-check-circle'
                            }
                        ]
                    },
                    {
                        label: 'Clients',
                        icon: 'pi pi-users'
                    }
                ]
            },
            {
                label: 'Images',
                icon: 'pi pi-image',
                items: [
                    {
                        label: 'Logos',
                        icon: 'pi pi-image'
                    }
                ]
            }
        ]
    },
    {
        label: 'Cloud',
        icon: 'pi pi-cloud',
        items: [
            {
                label: 'Upload',
                icon: 'pi pi-cloud-upload'
            },
            {
                label: 'Download',
                icon: 'pi pi-cloud-download'
            },
            {
                label: 'Sync',
                icon: 'pi pi-refresh'
            }
        ]
    },
    {
        label: 'Devices',
        icon: 'pi pi-desktop',
        items: [
            {
                label: 'Phone',
                icon: 'pi pi-mobile'
            },
            {
                label: 'Desktop',
                icon: 'pi pi-desktop'
            },
            {
                label: 'Tablet',
                icon: 'pi pi-tablet'
            }
        ]
    }
]);
<\/script>
`}}}},P={class:`card flex justify-center`};function F(e,t,n,r,s,c){let l=S,g=_,v=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`PanelMenu requires a collection of menuitems as its `),f(`i`,null,`model`),p(`.`)],-1)]]),_:1},16),f(`div`,P,[h(g,{model:s.items,class:`w-full md:w-80`},null,8,[`model`])]),h(v,{code:s.code},null,8,[`code`])],64)}var I=v(N,[[`render`,F]]),L={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Results`,detail:`No results found`,life:3e3})}},{label:`Print`,icon:`pi pi-print`,command:()=>{this.$toast.add({severity:`error`,summary:`Error`,detail:`No printer connected`,life:3e3})}}]},{label:`Sync`,icon:`pi pi-cloud`,items:[{label:`Import`,icon:`pi pi-cloud-download`,command:()=>{this.$toast.add({severity:`info`,summary:`Downloads`,detail:`Downloaded from cloud`,life:3e3})}},{label:`Export`,icon:`pi pi-cloud-upload`,command:()=>{this.$toast.add({severity:`info`,summary:`Shared`,detail:`Exported to cloud`,life:3e3})}}]},{label:`Sign Out`,icon:`pi pi-sign-out`,command:()=>{this.$toast.add({severity:`info`,summary:`Signed out`,detail:`User logged out`,life:3e3})}}],code:{basic:`
<PanelMenu :model="items" />
<Toast />
`,options:`
<template>
    <div class="card flex justify-center">
        <PanelMenu :model="items" class="w-full md:w-80" />
        <Toast />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Files',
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
                            label: 'Search',
                            icon: 'pi pi-search',
                            command: () => {
                                this.$toast.add({ severity: 'warn', summary: 'Search Results', detail: 'No results found', life: 3000 });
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
                },
                {
                    label: 'Sign Out',
                    icon: 'pi pi-sign-out',
                    command: () => {
                        this.$toast.add({ severity: 'info', summary: 'Signed out', detail: 'User logged out', life: 3000 });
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
        <PanelMenu :model="items" class="w-full md:w-80" />
        <Toast />
    </div>
</template>

<script setup>
import { ref } from "vue";
import { useToast } from "@wawjs/vue-prime/usetoast";

const toast = useToast();

const items = ref([
    {
        label: 'Files',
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
                label: 'Search',
                icon: 'pi pi-search',
                command: () => {
                    toast.add({ severity: 'warn', summary: 'Search Results', detail: 'No results found', life: 3000 });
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
    },
    {
        label: 'Sign Out',
        icon: 'pi pi-sign-out',
        command: () => {
            toast.add({ severity: 'info', summary: 'Signed out', detail: 'User logged out', life: 3000 });
        }
    }
]);
<\/script>
`}}}},R={class:`card flex justify-center`};function z(e,t,n,r,s,c){let l=S,g=_,v=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`The `),f(`i`,null,`command`),p(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),f(`div`,R,[h(g,{model:s.items,class:`w-full md:w-80`},null,8,[`model`])]),h(v,{code:s.code},null,8,[`code`])],64)}var B=v(L,[[`render`,z]]),V={data(){return{expandedKeys:{},items:[{key:`0`,label:`Users`,icon:`pi pi-users`,items:[{key:`0_1`,label:`New`,items:[{key:`0_1_0`,label:`Member`},{key:`0_1_1`,label:`Group`}]},{key:`0_2`,label:`Search`}]},{key:`1`,label:`Tasks`,icon:`pi pi-server`,items:[{key:`1_0`,label:`Add New`},{key:`1_1`,label:`Pending`},{key:`1_2`,label:`Overdue`}]},{key:`2`,label:`Calendar`,icon:`pi pi-calendar`,items:[{key:`2_0`,label:`New Event`},{key:`2_1`,label:`Today`},{key:`2_2`,label:`This Week`}]}],code:{basic:`
<Button type="button" label="Toggle All" text @click="toggleAll" />
<PanelMenu v-model:expandedKeys="expandedKeys" :model="items" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Button type="button" label="Toggle All" text @click="toggleAll" />
        <PanelMenu v-model:expandedKeys="expandedKeys" :model="items" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            expandedKeys: {},
            items: [
                {
                    key: '0',
                    label: 'Users',
                    icon: 'pi pi-users',
                    items: [
                        {
                            key: '0_1',
                            label: 'New',
                            items: [
                                {
                                    key: '0_1_0',
                                    label: 'Member'
                                },
                                {
                                    key: '0_1_1',
                                    label: 'Group'
                                }
                            ]
                        },
                        {
                            key: '0_2',
                            label: 'Search'
                        }
                    ]
                },
                {
                    key: '1',
                    label: 'Tasks',
                    icon: 'pi pi-server',
                    items: [
                        {
                            key: '1_0',
                            label: 'Add New'
                        },
                        {
                            key: '1_1',
                            label: 'Pending'
                        },
                        {
                            key: '1_2',
                            label: 'Overdue'
                        }
                    ]
                },
                {
                    key: '2',
                    label: 'Calendar',
                    icon: 'pi pi-calendar',
                    items: [
                        {
                            key: '2_0',
                            label: 'New Event'
                        },
                        {
                            key: '2_1',
                            label: 'Today'
                        },
                        {
                            key: '2_2',
                            label: 'This Week'
                        }
                    ]
                }
            ]
        };
    },
    methods: {
        toggleAll() {
            if (Object.keys(this.expandedKeys).length) this.collapseAll();
            else this.expandAll();
        },
        expandAll() {
            for (let node of this.items) {
                this.expandNode(node);
            }

            this.expandedKeys = {
                ...this.expandedKeys
            };
        },
        collapseAll() {
            this.expandedKeys = {};
        },
        expandNode(node) {
            if (node.items && node.items.length) {
                this.expandedKeys[node.key] = true;

                for (let child of node.items) {
                    this.expandNode(child);
                }
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Button type="button" label="Toggle All" text @click="toggleAll" />
        <PanelMenu v-model:expandedKeys="expandedKeys" :model="items" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const expandedKeys = ref({});
const items = ref([
    {
        key: '0',
        label: 'Users',
        icon: 'pi pi-users',
        items: [
            {
                key: '0_1',
                label: 'New',
                items: [
                    {
                        key: '0_1_0',
                        label: 'Member'
                    },
                    {
                        key: '0_1_1',
                        label: 'Group'
                    }
                ]
            },
            {
                key: '0_2',
                label: 'Search'
            }
        ]
    },
    {
        key: '1',
        label: 'Tasks',
        icon: 'pi pi-server',
        items: [
            {
                key: '1_0',
                label: 'Add New'
            },
            {
                key: '1_1',
                label: 'Pending'
            },
            {
                key: '1_2',
                label: 'Overdue'
            }
        ]
    },
    {
        key: '2',
        label: 'Calendar',
        icon: 'pi pi-calendar',
        items: [
            {
                key: '2_0',
                label: 'New Event'
            },
            {
                key: '2_1',
                label: 'Today'
            },
            {
                key: '2_2',
                label: 'This Week'
            }
        ]
    }
]);

const toggleAll = () => {
    if (Object.keys(expandedKeys.value).length) collapseAll();
    else expandAll();
}

const expandAll = () => {
    for (let node of items.value) {
        expandNode(node);
    }

    expandedKeys.value = {...expandedKeys.value};
};

const collapseAll = () => {
    expandedKeys.value = {};
};

const expandNode = (node) => {
    if (node.items && node.items.length) {
        expandedKeys.value[node.key] = true;

        for (let child of node.items) {
            expandNode(child);
        }
    }
};
<\/script>
`}}},methods:{toggleAll(){Object.keys(this.expandedKeys).length?this.collapseAll():this.expandAll()},expandAll(){for(let e of this.items)this.expandNode(e);this.expandedKeys={...this.expandedKeys}},collapseAll(){this.expandedKeys={}},expandNode(e){if(e.items&&e.items.length){this.expandedKeys[e.key]=!0;for(let t of e.items)this.expandNode(t)}}}},H={class:`card flex flex-col items-center gap-4`};function U(e,t,n,r,s,c){let l=S,g=b,v=_,y=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[1]||=[f(`p`,null,[p(` If the menuitem has a `),f(`i`,null,`key`),p(` defined, PanelMenu state can be controlled programmatically with the `),f(`i`,null,`expandedKeys`),p(` property that defines the keys that are expanded. This property is a Map instance whose key is the key of a node and value is a boolean. `)],-1)]]),_:1},16),f(`div`,H,[h(g,{type:`button`,label:`Toggle All`,text:``,onClick:c.toggleAll},null,8,[`onClick`]),h(v,{expandedKeys:s.expandedKeys,"onUpdate:expandedKeys":t[0]||=e=>s.expandedKeys=e,model:s.items,class:`w-full md:w-80`},null,8,[`expandedKeys`,`model`])]),h(y,{code:s.code},null,8,[`code`])],64)}var W=v(V,[[`render`,U]]),G={data(){return{code:{basic:`
import PanelMenu from '@wawjs/vue-prime/panelmenu';
`}}}};function K(e,t,n,r,a,s){let c=S,l=E;return o(),u(d,null,[h(c,i(m(e.$attrs)),null,16),h(l,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var q=v(G,[[`render`,K]]),J={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`Documents`,icon:`pi pi-file`,items:[{label:`Invoices`,icon:`pi pi-file-pdf`,items:[{label:`Pending`,icon:`pi pi-stop`},{label:`Paid`,icon:`pi pi-check-circle`}]},{label:`Clients`,icon:`pi pi-users`}]},{label:`Images`,icon:`pi pi-image`,items:[{label:`Logos`,icon:`pi pi-image`}]}]},{label:`Cloud`,icon:`pi pi-cloud`,items:[{label:`Upload`,icon:`pi pi-cloud-upload`},{label:`Download`,icon:`pi pi-cloud-download`},{label:`Sync`,icon:`pi pi-refresh`}]},{label:`Devices`,icon:`pi pi-desktop`,items:[{label:`Phone`,icon:`pi pi-mobile`},{label:`Desktop`,icon:`pi pi-desktop`},{label:`Tablet`,icon:`pi pi-tablet`}]}],code:{basic:`
<PanelMenu :model="items" multiple />
`,options:`
<template>
    <div class="card flex justify-center">
        <PanelMenu :model="items" multiple class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Files',
                    icon: 'pi pi-file',
                    items: [
                        {
                            label: 'Documents',
                            icon: 'pi pi-file',
                            items: [
                                {
                                    label: 'Invoices',
                                    icon: 'pi pi-file-pdf',
                                    items: [
                                        {
                                            label: 'Pending',
                                            icon: 'pi pi-stop'
                                        },
                                        {
                                            label: 'Paid',
                                            icon: 'pi pi-check-circle'
                                        }
                                    ]
                                },
                                {
                                    label: 'Clients',
                                    icon: 'pi pi-users'
                                }
                            ]
                        },
                        {
                            label: 'Images',
                            icon: 'pi pi-image',
                            items: [
                                {
                                    label: 'Logos',
                                    icon: 'pi pi-image'
                                }
                            ]
                        }
                    ]
                },
                {
                    label: 'Cloud',
                    icon: 'pi pi-cloud',
                    items: [
                        {
                            label: 'Upload',
                            icon: 'pi pi-cloud-upload'
                        },
                        {
                            label: 'Download',
                            icon: 'pi pi-cloud-download'
                        },
                        {
                            label: 'Sync',
                            icon: 'pi pi-refresh'
                        }
                    ]
                },
                {
                    label: 'Devices',
                    icon: 'pi pi-desktop',
                    items: [
                        {
                            label: 'Phone',
                            icon: 'pi pi-mobile'
                        },
                        {
                            label: 'Desktop',
                            icon: 'pi pi-desktop'
                        },
                        {
                            label: 'Tablet',
                            icon: 'pi pi-tablet'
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
        <PanelMenu :model="items" multiple class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Files',
        icon: 'pi pi-file',
        items: [
            {
                label: 'Documents',
                icon: 'pi pi-file',
                items: [
                    {
                        label: 'Invoices',
                        icon: 'pi pi-file-pdf',
                        items: [
                            {
                                label: 'Pending',
                                icon: 'pi pi-stop'
                            },
                            {
                                label: 'Paid',
                                icon: 'pi pi-check-circle'
                            }
                        ]
                    },
                    {
                        label: 'Clients',
                        icon: 'pi pi-users'
                    }
                ]
            },
            {
                label: 'Images',
                icon: 'pi pi-image',
                items: [
                    {
                        label: 'Logos',
                        icon: 'pi pi-image'
                    }
                ]
            }
        ]
    },
    {
        label: 'Cloud',
        icon: 'pi pi-cloud',
        items: [
            {
                label: 'Upload',
                icon: 'pi pi-cloud-upload'
            },
            {
                label: 'Download',
                icon: 'pi pi-cloud-download'
            },
            {
                label: 'Sync',
                icon: 'pi pi-refresh'
            }
        ]
    },
    {
        label: 'Devices',
        icon: 'pi pi-desktop',
        items: [
            {
                label: 'Phone',
                icon: 'pi pi-mobile'
            },
            {
                label: 'Desktop',
                icon: 'pi pi-desktop'
            },
            {
                label: 'Tablet',
                icon: 'pi pi-tablet'
            }
        ]
    }
]);
<\/script>
`}}}},Y={class:`card flex justify-center`};function X(e,t,n,r,s,c){let l=S,g=_,v=E;return o(),u(d,null,[h(l,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Only one root menuitem at a time can be active by default, enabling `),f(`i`,null,`multiple`),p(` property changes this behavior to allow multiple root menuitems.`)],-1)]]),_:1},16),f(`div`,Y,[h(g,{model:s.items,multiple:``,class:`w-full md:w-80`},null,8,[`model`])]),h(v,{code:s.code},null,8,[`code`])],64)}var Z=v(J,[[`render`,X]]),Q={data(){return{items:[{label:`Router`,icon:`pi pi-palette`,items:[{label:`Styled`,icon:`pi pi-eraser`,route:`/theming/styled`},{label:`Unstyled`,icon:`pi pi-heart`,route:`/theming/unstyled`}]},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,items:[{label:`Vue.js`,icon:`pi pi-star`,url:`https://vuejs.org/`},{label:`Vite.js`,icon:`pi pi-bookmark`,url:`https://vuejs.org/`}]}],code:{basic:`
<PanelMenu :model="items">
    <template #item="{ item }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="href" @click="navigate">
                <span :class="item.icon" />
                <span class="ml-2">{{ item.label }}</span>
            </a>
        </router-link>
        <a v-else v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="item.url" :target="item.target">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
            <span v-if="item.items" class="pi pi-angle-down text-primary ml-auto" />
        </a>
    </template>
</PanelMenu>
`,options:`
<template>
    <div class="card flex justify-center">
        <PanelMenu :model="items" class="w-full md:w-80">
            <template #item="{ item }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="href" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="item.url" :target="item.target">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <span v-if="item.items" class="pi pi-angle-down text-primary ml-auto" />
                </a>
            </template>
        </PanelMenu>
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
                            icon: 'pi pi-eraser',
                            route: '/theming/styled'
                        },
                        {
                            label: 'Unstyled',
                            icon: 'pi pi-heart',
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
                            icon: 'pi pi-star',
                            url: 'https://vuejs.org/'
                        },
                        {
                            label: 'Vite.js',
                            icon: 'pi pi-bookmark',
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
        <PanelMenu :model="items" class="w-full md:w-80">
            <template #item="{ item }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="href" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple class="flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2" :href="item.url" :target="item.target">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                    <span v-if="item.items" class="pi pi-angle-down text-primary ml-auto" />
                </a>
            </template>
        </PanelMenu>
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
                icon: 'pi pi-eraser',
                route: '/theming/styled'
            },
            {
                label: 'Unstyled',
                icon: 'pi pi-heart',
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
                icon: 'pi pi-star',
                url: 'https://vuejs.org/'
            },
            {
                label: 'Vite.js',
                icon: 'pi pi-bookmark',
                url: 'https://vuejs.org/'
            }
        ]
    }
]);
<\/script>
`}}}},ne={class:`card flex justify-center`},re=[`href`,`onClick`],ie={class:`ml-2`},ae=[`href`,`target`],oe={class:`ml-2`},se={key:0,class:`pi pi-angle-down text-primary ml-auto`};function ce(l,p,g,v,b,x){let C=S,w=n(`router-link`),T=_,D=E,O=y;return o(),u(d,null,[h(C,i(m(l.$attrs)),{default:a(()=>[...p[0]||=[f(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),f(`div`,ne,[h(T,{model:b.items,class:`w-full md:w-80`},{item:a(({item:n})=>[n.route?(o(),s(w,{key:0,to:n.route,custom:``},{default:a(({href:i,navigate:a})=>[e((o(),u(`a`,{class:`flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2`,href:i,onClick:a},[f(`span`,{class:r(n.icon)},null,2),f(`span`,ie,t(n.label),1)],8,re)),[[O]])]),_:2},1032,[`to`])):e((o(),u(`a`,{key:1,class:`flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2`,href:n.url,target:n.target},[f(`span`,{class:r(n.icon)},null,2),f(`span`,oe,t(n.label),1),n.items?(o(),u(`span`,se)):c(``,!0)],8,ae)),[[O]])]),_:1},8,[`model`])]),h(D,{code:b.code,hideStackBlitz:``},null,8,[`code`])],64)}var le=v(Q,[[`render`,ce]]),ue={data(){return{items:[{label:`Mail`,icon:`pi pi-envelope`,badge:5,items:[{label:`Compose`,icon:`pi pi-file-edit`,shortcut:`⌘+N`},{label:`Inbox`,icon:`pi pi-inbox`,badge:5},{label:`Sent`,icon:`pi pi-send`,shortcut:`⌘+S`},{label:`Trash`,icon:`pi pi-trash`,shortcut:`⌘+T`}]},{label:`Reports`,icon:`pi pi-chart-bar`,shortcut:`⌘+R`,items:[{label:`Sales`,icon:`pi pi-chart-line`,badge:3},{label:`Products`,icon:`pi pi-list`,badge:6}]},{label:`Profile`,icon:`pi pi-user`,shortcut:`⌘+W`,items:[{label:`Settings`,icon:`pi pi-cog`,shortcut:`⌘+O`},{label:`Privacy`,icon:`pi pi-shield`,shortcut:`⌘+P`}]}],code:{basic:`
<PanelMenu :model="items">
    <template #item="{ item }">
        <a v-ripple class="flex items-center px-4 py-2 cursor-pointer group">
            <span :class="[item.icon, 'text-primary group-hover:text-inherit']" />
            <span :class="['ml-2', { 'font-semibold': item.items }]">{{ item.label }}</span>
            <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
            <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
        </a>
    </template>
</PanelMenu>
`,options:`
<template>
    <div class="card flex justify-center">
        <PanelMenu :model="items" class="w-full md:w-80">
            <template #item="{ item }">
                <a v-ripple class="flex items-center px-4 py-2 cursor-pointer group">
                    <span :class="[item.icon, 'text-primary group-hover:text-inherit']" />
                    <span :class="['ml-2', { 'font-semibold': item.items }]">{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                </a>
            </template>
        </PanelMenu>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Mail',
                    icon: 'pi pi-envelope',
                    badge: 5,
                    items: [
                        {
                            label: 'Compose',
                            icon: 'pi pi-file-edit',
                            shortcut: '⌘+N'
                        },
                        {
                            label: 'Inbox',
                            icon: 'pi pi-inbox',
                            badge: 5
                        },
                        {
                            label: 'Sent',
                            icon: 'pi pi-send',
                            shortcut: '⌘+S'
                        },
                        {
                            label: 'Trash',
                            icon: 'pi pi-trash',
                            shortcut: '⌘+T'
                        }
                    ]
                },
                {
                    label: 'Reports',
                    icon: 'pi pi-chart-bar',
                    shortcut: '⌘+R',
                    items: [
                        {
                            label: 'Sales',
                            icon: 'pi pi-chart-line',
                            badge: 3
                        },
                        {
                            label: 'Products',
                            icon: 'pi pi-list',
                            badge: 6
                        }
                    ]
                },
                {
                    label: 'Profile',
                    icon: 'pi pi-user',
                    shortcut: '⌘+W',
                    items: [
                        {
                            label: 'Settings',
                            icon: 'pi pi-cog',
                            shortcut: '⌘+O'
                        },
                        {
                            label: 'Privacy',
                            icon: 'pi pi-shield',
                            shortcut: '⌘+P'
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
        <PanelMenu :model="items" class="w-full md:w-80">
            <template #item="{ item }">
                <a v-ripple class="flex items-center px-4 py-2 cursor-pointer group">
                    <span :class="[item.icon, 'text-primary group-hover:text-inherit']" />
                    <span :class="['ml-2', { 'font-semibold': item.items }]">{{ item.label }}</span>
                    <Badge v-if="item.badge" class="ml-auto" :value="item.badge" />
                    <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
                </a>
            </template>
        </PanelMenu>
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Mail',
        icon: 'pi pi-envelope',
        badge: 5,
        items: [
            {
                label: 'Compose',
                icon: 'pi pi-file-edit',
                shortcut: '⌘+N'
            },
            {
                label: 'Inbox',
                icon: 'pi pi-inbox',
                badge: 5
            },
            {
                label: 'Sent',
                icon: 'pi pi-send',
                shortcut: '⌘+S'
            },
            {
                label: 'Trash',
                icon: 'pi pi-trash',
                shortcut: '⌘+T'
            }
        ]
    },
    {
        label: 'Reports',
        icon: 'pi pi-chart-bar',
        shortcut: '⌘+R',
        items: [
            {
                label: 'Sales',
                icon: 'pi pi-chart-line',
                badge: 3
            },
            {
                label: 'Products',
                icon: 'pi pi-list',
                badge: 6
            }
        ]
    },
    {
        label: 'Profile',
        icon: 'pi pi-user',
        shortcut: '⌘+W',
        items: [
            {
                label: 'Settings',
                icon: 'pi pi-cog',
                shortcut: '⌘+O'
            },
            {
                label: 'Privacy',
                icon: 'pi pi-shield',
                shortcut: '⌘+P'
            }
        ]
    }
]);
<\/script>
`}}}},de={class:`card flex justify-center`},fe={class:`flex items-center px-4 py-2 cursor-pointer group`},pe={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`};function me(n,l,v,b,x,C){let w=S,T=g,D=_,O=E,k=y;return o(),u(d,null,[h(w,i(m(n.$attrs)),{default:a(()=>[...l[0]||=[f(`p`,null,[p(`PanelMenu offers item customization with the `),f(`i`,null,`item`),p(` template that receives the menuitem instance from the model as a parameter.`)],-1)]]),_:1},16),f(`div`,de,[h(D,{model:x.items,class:`w-full md:w-80`},{item:a(({item:n})=>[e((o(),u(`a`,fe,[f(`span`,{class:r([n.icon,`text-primary group-hover:text-inherit`])},null,2),f(`span`,{class:r([`ml-2`,{"font-semibold":n.items}])},t(n.label),3),n.badge?(o(),s(T,{key:0,class:`ml-auto`,value:n.badge},null,8,[`value`])):c(``,!0),n.shortcut?(o(),u(`span`,pe,t(n.shortcut),1)):c(``,!0)])),[[k]])]),_:1},8,[`model`])]),h(O,{code:x.code},null,8,[`code`])],64)}var he=v(ue,[[`render`,me]]),ge={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`Documents`,icon:`pi pi-file`,items:[{label:`Invoices`,icon:`pi pi-file-pdf`,items:[{label:`Pending`,icon:`pi pi-stop`},{label:`Paid`,icon:`pi pi-check-circle`}]},{label:`Clients`,icon:`pi pi-users`}]},{label:`Images`,icon:`pi pi-image`,items:[{label:`Logos`,icon:`pi pi-image`}]}]},{label:`Cloud`,icon:`pi pi-cloud`,items:[{label:`Upload`,icon:`pi pi-cloud-upload`},{label:`Download`,icon:`pi pi-cloud-download`},{label:`Sync`,icon:`pi pi-refresh`}]},{label:`Devices`,icon:`pi pi-desktop`,items:[{label:`Phone`,icon:`pi pi-mobile`},{label:`Desktop`,icon:`pi pi-desktop`},{label:`Tablet`,icon:`pi pi-tablet`}]}],docs:[{data:k(`PanelMenu`),key:`PanelMenu`}]}}};function _e(e,t,n,r,i,c){let l=_,u=ee;return o(),s(u,{docs:i.docs},{default:a(()=>[h(l,{model:i.items,class:`w-full md:w-80`},null,8,[`model`])]),_:1},8,[`docs`])}var ve=v(ge,[[`render`,_e]]),ye={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ve},{id:`pt.doc.panelmenu`,label:`PanelMenu PT Options`,component:w,data:k(`PanelMenu`)}]}}},be={class:`doc-main`};function $(e,t,n,r,i,a){let s=x,c=C;return o(),u(d,null,[f(`div`,be,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`PanelMenu Pass Through`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var xe=v(ye,[[`render`,$]]),Se={};function Ce(e,t){let n=S;return o(),s(n,i(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(` Visit `),f(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),p(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var we=v(Se,[[`render`,Ce]]),Te={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`PanelMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`PanelMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`panelmenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:we}]}]}}},Ee={class:`doc-main`};function De(e,t,n,r,i,a){let s=x,c=C;return o(),u(d,null,[f(`div`,Ee,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`PanelMenu Theming`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var Oe=v(Te,[[`render`,De]]),ke={data(){return{docs:[{id:`import`,label:`Import`,component:q},{id:`basic`,label:`Basic`,component:I},{id:`multiple`,label:`Multiple`,component:Z},{id:`controlled`,label:`Controlled`,component:W},{id:`template`,label:`Template`,component:he},{id:`command`,label:`Command`,component:B},{id:`router`,label:`Router`,component:le},{id:`accessibility`,label:`Accessibility`,component:M}],ptComponent:xe,themingDoc:Oe}}};function Ae(e,t,n,r,i,a){let c=T;return o(),s(c,{title:`Vue PanelMenu Component`,header:`PanelMenu`,description:`PanelMenu is a hybrid of accordion-tree components.`,componentDocs:i.docs,apiDocs:[`PanelMenu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var je=v(ke,[[`render`,Ae]]);export{je as default};