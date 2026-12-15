//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,br as d,c as f,jr as p,lr as m,nr as h,pr as g,r as ee,t as _,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./WJALQTFz.js";import{t as C}from"./DOkw7HVA.js";import{r as w,t as T}from"./CX0eGGVu.js";import{n as E,r as D,t as O}from"./BVho7Rb6.js";import{t as k}from"./DPxNq1LU.js";import{t as A}from"./D16u7m1l.js";var j={};function M(e,t){return m(),s(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(` Accordion header elements have a `),n(`i`,null,`button`),r(` role, an `),n(`i`,null,`aria-label`),r(` defined using the `),n(`i`,null,`label`),r(` property of the menuitem model and `),n(`i`,null,`aria-controls`),r(` to define the id of the content section along with `),n(`i`,null,`aria-expanded`),r(` for the visibility state. `)],-1),n(`p`,null,[r(`The content of an accordion panel uses `),n(`i`,null,`region`),r(` role, defines an id that matches the `),n(`i`,null,`aria-controls`),r(` of the header and `),n(`i`,null,`aria-labelledby`),r(` referring to the id of the header.`)],-1),n(`p`,null,[r(` The tree elements has a `),n(`i`,null,`tree`),r(` as the role and each menu item has a `),n(`i`,null,`treeitem`),r(` role along with `),n(`i`,null,`aria-label`),r(` and `),n(`i`,null,`aria-expanded`),r(` attributes. The container element of a treenode has the `),n(`i`,null,`group`),r(` role. The `),n(`i`,null,`aria-setsize`),r(`, `),n(`i`,null,`aria-posinset`),r(` and `),n(`i`,null,`aria-level`),r(` attributes are calculated implicitly and added to each treeitem. `)],-1),n(`h3`,null,`Header Keyboard Support`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next the focusable element in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the previous the focusable element in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Toggles the visibility of the content.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the visibility of the content.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next header. If focus is on the last header, moves focus to the first header.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous header. If focus is on the first header, moves focus to the last header.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first header.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last header.`)])])])],-1)]]),_:1},16)}var N=u(j,[[`render`,M]]),P={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`Documents`,icon:`pi pi-file`,items:[{label:`Invoices`,icon:`pi pi-file-pdf`,items:[{label:`Pending`,icon:`pi pi-stop`},{label:`Paid`,icon:`pi pi-check-circle`}]},{label:`Clients`,icon:`pi pi-users`}]},{label:`Images`,icon:`pi pi-image`,items:[{label:`Logos`,icon:`pi pi-image`}]}]},{label:`Cloud`,icon:`pi pi-cloud`,items:[{label:`Upload`,icon:`pi pi-cloud-upload`},{label:`Download`,icon:`pi pi-cloud-download`},{label:`Sync`,icon:`pi pi-refresh`}]},{label:`Devices`,icon:`pi pi-desktop`,items:[{label:`Phone`,icon:`pi pi-mobile`},{label:`Desktop`,icon:`pi pi-desktop`},{label:`Tablet`,icon:`pi pi-tablet`}]}],code:{basic:`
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
`}}}},F={class:`card flex justify-center`};function I(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`PanelMenu requires a collection of menuitems as its `),n(`i`,null,`model`),r(`.`)],-1)]]),_:1},16),n(`div`,F,[l(S,{model:u.items,class:`w-full md:w-80`},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var L=u(P,[[`render`,I]]),R={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,command:()=>{this.$toast.add({severity:`success`,summary:`Success`,detail:`File created`,life:3e3})}},{label:`Search`,icon:`pi pi-search`,command:()=>{this.$toast.add({severity:`warn`,summary:`Search Results`,detail:`No results found`,life:3e3})}},{label:`Print`,icon:`pi pi-print`,command:()=>{this.$toast.add({severity:`error`,summary:`Error`,detail:`No printer connected`,life:3e3})}}]},{label:`Sync`,icon:`pi pi-cloud`,items:[{label:`Import`,icon:`pi pi-cloud-download`,command:()=>{this.$toast.add({severity:`info`,summary:`Downloads`,detail:`Downloaded from cloud`,life:3e3})}},{label:`Export`,icon:`pi pi-cloud-upload`,command:()=>{this.$toast.add({severity:`info`,summary:`Shared`,detail:`Exported to cloud`,life:3e3})}}]},{label:`Sign Out`,icon:`pi pi-sign-out`,command:()=>{this.$toast.add({severity:`info`,summary:`Signed out`,detail:`User logged out`,life:3e3})}}],code:{basic:`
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
`}}}},z={class:`card flex justify-center`};function B(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`command`),r(` property defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),n(`div`,z,[l(S,{model:u.items,class:`w-full md:w-80`},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var V=u(R,[[`render`,B]]),H={data(){return{expandedKeys:{},items:[{key:`0`,label:`Users`,icon:`pi pi-users`,items:[{key:`0_1`,label:`New`,items:[{key:`0_1_0`,label:`Member`},{key:`0_1_1`,label:`Group`}]},{key:`0_2`,label:`Search`}]},{key:`1`,label:`Tasks`,icon:`pi pi-server`,items:[{key:`1_0`,label:`Add New`},{key:`1_1`,label:`Pending`},{key:`1_2`,label:`Overdue`}]},{key:`2`,label:`Calendar`,icon:`pi pi-calendar`,items:[{key:`2_0`,label:`New Event`},{key:`2_1`,label:`Today`},{key:`2_2`,label:`This Week`}]}],code:{basic:`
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
`}}},methods:{toggleAll(){Object.keys(this.expandedKeys).length?this.collapseAll():this.expandAll()},expandAll(){for(let e of this.items)this.expandNode(e);this.expandedKeys={...this.expandedKeys}},collapseAll(){this.expandedKeys={}},expandNode(e){if(e.items&&e.items.length){this.expandedKeys[e.key]=!0;for(let t of e.items)this.expandNode(t)}}}},U={class:`card flex flex-col items-center gap-4`};function W(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(` If the menuitem has a `),n(`i`,null,`key`),r(` defined, PanelMenu state can be controlled programmatically with the `),n(`i`,null,`expandedKeys`),r(` property that defines the keys that are expanded. This property is a Map instance whose key is the key of a node and value is a boolean. `)],-1)]]),_:1},16),n(`div`,U,[l(_,{type:`button`,label:`Toggle All`,text:``,onClick:d.toggleAll},null,8,[`onClick`]),l(S,{expandedKeys:u.expandedKeys,"onUpdate:expandedKeys":i[0]||=e=>u.expandedKeys=e,model:u.items,class:`w-full md:w-80`},null,8,[`expandedKeys`,`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var G=u(H,[[`render`,W]]),K={data(){return{code:{basic:`
import PanelMenu from '@wawjs/vue-prime/panelmenu';
`}}}};function q(e,n,r,i,s,c){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),l(C,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var J=u(K,[[`render`,q]]),Y={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`Documents`,icon:`pi pi-file`,items:[{label:`Invoices`,icon:`pi pi-file-pdf`,items:[{label:`Pending`,icon:`pi pi-stop`},{label:`Paid`,icon:`pi pi-check-circle`}]},{label:`Clients`,icon:`pi pi-users`}]},{label:`Images`,icon:`pi pi-image`,items:[{label:`Logos`,icon:`pi pi-image`}]}]},{label:`Cloud`,icon:`pi pi-cloud`,items:[{label:`Upload`,icon:`pi pi-cloud-upload`},{label:`Download`,icon:`pi pi-cloud-download`},{label:`Sync`,icon:`pi pi-refresh`}]},{label:`Devices`,icon:`pi pi-desktop`,items:[{label:`Phone`,icon:`pi pi-mobile`},{label:`Desktop`,icon:`pi pi-desktop`},{label:`Tablet`,icon:`pi pi-tablet`}]}],code:{basic:`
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
`}}}},X={class:`card flex justify-center`};function Z(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`Only one root menuitem at a time can be active by default, enabling `),n(`i`,null,`multiple`),r(` property changes this behavior to allow multiple root menuitems.`)],-1)]]),_:1},16),n(`div`,X,[l(S,{model:u.items,multiple:``,class:`w-full md:w-80`},null,8,[`model`])]),l(C,{code:u.code},null,8,[`code`])],64)}var Q=u(Y,[[`render`,Z]]),te={data(){return{items:[{label:`Router`,icon:`pi pi-palette`,items:[{label:`Styled`,icon:`pi pi-eraser`,route:`/theming/styled`},{label:`Unstyled`,icon:`pi pi-heart`,route:`/theming/unstyled`}]},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.$router.push(`/introduction`)}},{label:`External`,icon:`pi pi-home`,items:[{label:`Vue.js`,icon:`pi pi-star`,url:`https://vuejs.org/`},{label:`Vite.js`,icon:`pi pi-bookmark`,url:`https://vuejs.org/`}]}],code:{basic:`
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
`}}}},ne={class:`card flex justify-center`},re=[`href`,`onClick`],ie={class:`ml-2`},ae=[`href`,`target`],oe={class:`ml-2`},se={key:0,class:`pi pi-angle-down text-primary ml-auto`};function ce(r,u,h,ee,_,y){let x=g(`router-link`),w=f;return m(),t(o,null,[l(b,p(a(r.$attrs)),{default:v(()=>[...u[0]||=[n(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),n(`div`,ne,[l(S,{model:_.items,class:`w-full md:w-80`},{item:v(({item:r})=>[r.route?(m(),s(x,{key:0,to:r.route,custom:``},{default:v(({href:a,navigate:o})=>[d((m(),t(`a`,{class:`flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2`,href:a,onClick:o},[n(`span`,{class:e(r.icon)},null,2),n(`span`,ie,i(r.label),1)],8,re)),[[w]])]),_:2},1032,[`to`])):d((m(),t(`a`,{key:1,class:`flex items-center cursor-pointer text-surface-700 dark:text-surface-0 px-4 py-2`,href:r.url,target:r.target},[n(`span`,{class:e(r.icon)},null,2),n(`span`,oe,i(r.label),1),r.items?(m(),t(`span`,se)):c(``,!0)],8,ae)),[[w]])]),_:1},8,[`model`])]),l(C,{code:_.code,hideStackBlitz:``},null,8,[`code`])],64)}var le=u(te,[[`render`,ce]]),ue={data(){return{items:[{label:`Mail`,icon:`pi pi-envelope`,badge:5,items:[{label:`Compose`,icon:`pi pi-file-edit`,shortcut:`⌘+N`},{label:`Inbox`,icon:`pi pi-inbox`,badge:5},{label:`Sent`,icon:`pi pi-send`,shortcut:`⌘+S`},{label:`Trash`,icon:`pi pi-trash`,shortcut:`⌘+T`}]},{label:`Reports`,icon:`pi pi-chart-bar`,shortcut:`⌘+R`,items:[{label:`Sales`,icon:`pi pi-chart-line`,badge:3},{label:`Products`,icon:`pi pi-list`,badge:6}]},{label:`Profile`,icon:`pi pi-user`,shortcut:`⌘+W`,items:[{label:`Settings`,icon:`pi pi-cog`,shortcut:`⌘+O`},{label:`Privacy`,icon:`pi pi-shield`,shortcut:`⌘+P`}]}],code:{basic:`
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
`}}}},de={class:`card flex justify-center`},fe={class:`flex items-center px-4 py-2 cursor-pointer group`},pe={key:1,class:`ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1`};function me(u,h,g,_,y,x){let w=f;return m(),t(o,null,[l(b,p(a(u.$attrs)),{default:v(()=>[...h[0]||=[n(`p`,null,[r(`PanelMenu offers item customization with the `),n(`i`,null,`item`),r(` template that receives the menuitem instance from the model as a parameter.`)],-1)]]),_:1},16),n(`div`,de,[l(S,{model:y.items,class:`w-full md:w-80`},{item:v(({item:r})=>[d((m(),t(`a`,fe,[n(`span`,{class:e([r.icon,`text-primary group-hover:text-inherit`])},null,2),n(`span`,{class:e([`ml-2`,{"font-semibold":r.items}])},i(r.label),3),r.badge?(m(),s(ee,{key:0,class:`ml-auto`,value:r.badge},null,8,[`value`])):c(``,!0),r.shortcut?(m(),t(`span`,pe,i(r.shortcut),1)):c(``,!0)])),[[w]])]),_:1},8,[`model`])]),l(C,{code:y.code},null,8,[`code`])],64)}var he=u(ue,[[`render`,me]]),ge={data(){return{items:[{label:`Files`,icon:`pi pi-file`,items:[{label:`Documents`,icon:`pi pi-file`,items:[{label:`Invoices`,icon:`pi pi-file-pdf`,items:[{label:`Pending`,icon:`pi pi-stop`},{label:`Paid`,icon:`pi pi-check-circle`}]},{label:`Clients`,icon:`pi pi-users`}]},{label:`Images`,icon:`pi pi-image`,items:[{label:`Logos`,icon:`pi pi-image`}]}]},{label:`Cloud`,icon:`pi pi-cloud`,items:[{label:`Upload`,icon:`pi pi-cloud-upload`},{label:`Download`,icon:`pi pi-cloud-download`},{label:`Sync`,icon:`pi pi-refresh`}]},{label:`Devices`,icon:`pi pi-desktop`,items:[{label:`Phone`,icon:`pi pi-mobile`},{label:`Desktop`,icon:`pi pi-desktop`},{label:`Tablet`,icon:`pi pi-tablet`}]}],docs:[{data:O(`PanelMenu`),key:`PanelMenu`}]}}};function _e(e,t,n,r,i,a){return m(),s(k,{docs:i.docs},{default:v(()=>[l(S,{model:i.items,class:`w-full md:w-80`},null,8,[`model`])]),_:1},8,[`docs`])}var ve=u(ge,[[`render`,_e]]),ye={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ve},{id:`pt.doc.panelmenu`,label:`PanelMenu PT Options`,component:w,data:O(`PanelMenu`)}]}}},be={class:`doc-main`};function $(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,be,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`PanelMenu Pass Through`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var xe=u(ye,[[`render`,$]]),Se={};function Ce(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var we=u(Se,[[`render`,Ce]]),Te={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:E(`PanelMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:D(`PanelMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:A,data:`panelmenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:we}]}]}}},Ee={class:`doc-main`};function De(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,Ee,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`PanelMenu Theming`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var Oe=u(Te,[[`render`,De]]),ke={data(){return{docs:[{id:`import`,label:`Import`,component:J},{id:`basic`,label:`Basic`,component:L},{id:`multiple`,label:`Multiple`,component:Q},{id:`controlled`,label:`Controlled`,component:G},{id:`template`,label:`Template`,component:he},{id:`command`,label:`Command`,component:V},{id:`router`,label:`Router`,component:le},{id:`accessibility`,label:`Accessibility`,component:N}],ptComponent:xe,themingDoc:Oe}}};function Ae(e,t,n,r,i,a){return m(),s(T,{title:`Vue PanelMenu Component`,header:`PanelMenu`,description:`PanelMenu is a hybrid of accordion-tree components.`,componentDocs:i.docs,apiDocs:[`PanelMenu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var je=u(ke,[[`render`,Ae]]);export{je as default};