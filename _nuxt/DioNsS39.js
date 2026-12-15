//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./DOkw7HVA.js";import{t as g}from"./BStuD3Ql.js";import{r as _,t as v}from"./CX0eGGVu.js";import{n as ee,r as te,t as y}from"./BVho7Rb6.js";import{t as b}from"./DPxNq1LU.js";import{t as x}from"./D16u7m1l.js";var S={data(){return{code:{basic:`
<SplitButton :buttonProps="{'aria-label': 'Default Action'}" :menuButtonProps="{'aria-label': 'More Options'}" />
`}}}};function C(e,r,i,s,c,f){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` SplitButton component renders two native button elements, main button uses the label property to define `),t(`i`,null,`aria-label`),n(` by default which can be customized with `),t(`i`,null,`buttonProps`),n(`. Dropdown button requires an explicit definition to describe it using `),t(`i`,null,`menuButtonProps`),n(` option and also includes `),t(`i`,null,`aria-haspopup`),n(`, `),t(`i`,null,`aria-expanded`),n(` for states along with `),t(`i`,null,`aria-controls`),n(` to define the relation between the popup and the button. `)],-1),r[2]||=t(`p`,null,[n(`The popup overlay uses `),t(`i`,null,`menu`),n(` role on the list and each action item has a `),t(`i`,null,`menuitem`),n(` role with an `),t(`i`,null,`aria-label`),n(` as the menuitem label. The id of the menu refers to the `),t(`i`,null,`aria-controls`),n(` of the dropdown button.`)],-1),o(h,u({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[3]||=t(`h3`,null,`Main Button Keyboard Support`,-1),r[4]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Activates the button.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Activates the button.`)])])])],-1),r[5]||=t(`h3`,null,`Menu Button Keyboard Support`,-1),r[6]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`enter`),t(`i`,{class:`mb-1`},`space`),t(`i`,{class:`mb-1`},`down arrow`),t(`i`,null,`up arrow`)])]),t(`td`,null,`Opens the menu and moves focus to the first item.`)])])])],-1),r[7]||=t(`h3`,null,`Menu Keyboard Support`,-1),r[8]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`escape`)]),t(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Moves focus to the next menuitem within the submenu.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Moves focus to the previous menuitem within the submenu.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`alt`),n(` + `),t(`i`,null,`up arrow`)]),t(`td`,null,`Closes the popup, then moves focus to the target element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`In nested mode if option is closed, opens the option otherwise moves focus to the first child option.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`In nested mode if option is open, closes the option otherwise moves focus to the parent option.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`any printable character`)]),t(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]),_:1},16)}var w=s(S,[[`render`,C]]),T={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" @click="save" :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton label="Save" @click="save" :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
                { label: 'Upload', to: '/fileupload' }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton label="Save" @click="save" :model="items" />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},E={class:`card flex justify-center`};function D(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`SplitButton has a default command button and a collection of additional options defined by the `),t(`i`,null,`model`),n(` property.`)],-1)]]),_:1},16),t(`div`,E,[o(g,{label:`Save`,onClick:_.save,model:m.items},null,8,[`onClick`,`model`])]),o(h,{code:m.code},null,8,[`code`])],64)}var O=s(T,[[`render`,D]]),k={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" @click="save" :model="items" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton label="Save" @click="save" :model="items" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton label="Save" @click="save" :model="items" disabled />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},A={class:`card flex justify-center`};function j(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,A,[o(g,{label:`Save`,onClick:_.save,model:m.items,disabled:``},null,8,[`onClick`,`model`])]),o(h,{code:m.code},null,8,[`code`])],64)}var M=s(k,[[`render`,j]]),N={data(){return{items:[{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-times`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,icon:`pi pi-power-off`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" icon="pi pi-check" dropdownIcon="pi pi-cog" @click="save" :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton label="Save" icon="pi pi-check" dropdownIcon="pi pi-cog" @click="save" :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    icon: 'pi pi-refresh',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-times',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    icon: 'pi pi-power-off',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton label="Save" icon="pi pi-check" dropdownIcon="pi pi-cog" @click="save" :model="items" />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-times',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        icon: 'pi pi-power-off',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},P={class:`card flex justify-center`};function F(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`The buttons and menuitems have support to display icons.`,-1)]]),_:1},16),t(`div`,P,[o(g,{label:`Save`,icon:`pi pi-check`,dropdownIcon:`pi pi-cog`,onClick:m.save,model:f.items},null,8,[`onClick`,`model`])]),o(h,{code:f.code},null,8,[`code`])],64)}var I=s(N,[[`render`,F]]),L={data(){return{code:{basic:`
import SplitButton from '@wawjs/vue-prime/splitbutton';
`}}}};function R(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(h,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var z=s(L,[[`render`,R]]),B={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],code:{basic:`
<SplitButton label="Save" @click="save" :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <SplitButton label="Save" @click="save" :model="items" />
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
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <SplitButton label="Save" @click="save" :model="items" />
    </div>
</template>

<script setup>
const items = [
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
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},V={class:`card flex justify-center`};function H(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Multi-level menus are supported with a nested menu hierarchy.`,-1)]]),_:1},16),t(`div`,V,[o(g,{label:`Save`,onClick:m.save,model:f.items},null,8,[`onClick`,`model`])]),o(h,{code:f.code},null,8,[`code`])],64)}var U=s(B,[[`render`,H]]),W={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" :model="items" @click="save" outlined></SplitButton>
<SplitButton label="Save" :model="items" @click="save" outlined severity="secondary"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" outlined severity="success"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" outlined severity="info"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" outlined severity="warn"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" outlined severity="help"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" outlined severity="danger"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" outlined severity="contrast"></SplitButton>
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" outlined></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="contrast"></SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        }
    },
    methods: {
        toast() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" outlined></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" outlined severity="contrast"></SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},G={class:`card flex justify-center flex-wrap gap-4`};function K(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Outlined buttons display a border without a background initially.`,-1)]]),_:1},16),t(`div`,G,[o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``,severity:`secondary`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``,severity:`success`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``,severity:`info`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``,severity:`warn`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``,severity:`help`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``,severity:`danger`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,outlined:``,severity:`contrast`},null,8,[`model`,`onClick`])]),o(h,{code:f.code},null,8,[`code`])],64)}var q=s(W,[[`render`,K]]),J={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" :model="items" @click="save" raised></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised severity="secondary"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised severity="success"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised severity="info"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised severity="warn"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised severity="help"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised severity="danger"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised severity="contrast"></SplitButton>
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" raised></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="contrast"></SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" raised></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised severity="contrast"></SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},Y={class:`card flex justify-center flex-wrap gap-4`};function X(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Raised buttons display a shadow to indicate elevation.`,-1)]]),_:1},16),t(`div`,Y,[o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,severity:`secondary`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,severity:`success`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,severity:`info`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,severity:`warn`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,severity:`help`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,severity:`danger`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,severity:`contrast`},null,8,[`model`,`onClick`])]),o(h,{code:f.code},null,8,[`code`])],64)}var Z=s(J,[[`render`,X]]),Q={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" :model="items" @click="save" raised text></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised text severity="secondary"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised text severity="success"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised text severity="info"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised text severity="warn"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised text severity="help"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" raised text severity="danger"></SplitButton>
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" raised text></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="danger"></SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" raised text></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" raised text severity="danger"></SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},ne={class:`card flex justify-center flex-wrap gap-4`};function re(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Text buttons can be displayed as raised as well for elevation.`,-1)]]),_:1},16),t(`div`,ne,[o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,text:``},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,text:``,severity:`secondary`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,text:``,severity:`success`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,text:``,severity:`info`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,text:``,severity:`warn`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,text:``,severity:`help`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,raised:``,text:``,severity:`danger`},null,8,[`model`,`onClick`])]),o(h,{code:f.code},null,8,[`code`])],64)}var ie=s(Q,[[`render`,re]]),ae={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" :model="items" @click="save" rounded></SplitButton>
<SplitButton label="Save" :model="items" @click="save" rounded severity="secondary"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" rounded severity="success"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" rounded severity="info"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" rounded severity="warn"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" rounded severity="help"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" rounded severity="danger"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" rounded severity="contrast"></SplitButton>
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" rounded></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="contrast"></SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" rounded></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" rounded severity="contrast"></SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},oe={class:`card flex justify-center flex-wrap gap-4`};function se(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Rounded buttons have a circular border radius.`,-1)]]),_:1},16),t(`div`,oe,[o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``,severity:`secondary`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``,severity:`success`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``,severity:`info`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``,severity:`warn`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``,severity:`help`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``,severity:`danger`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,rounded:``,severity:`contrast`},null,8,[`model`,`onClick`])]),o(h,{code:f.code},null,8,[`code`])],64)}var ce=s(ae,[[`render`,se]]),le={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" :model="items" @click="save"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" severity="secondary"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" severity="success"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" severity="info"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" severity="warn"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" severity="help"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" severity="danger"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" severity="contrast"></SplitButton>
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="contrast"></SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'info', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="danger"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" severity="contrast"></SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},ue={class:`card flex justify-center flex-wrap gap-4`};function de(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`The `),t(`i`,null,`severity`),n(` property defines the variant of a button.`)],-1)]]),_:1},16),t(`div`,ue,[o(g,{label:`Save`,model:m.items,onClick:_.save},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:m.items,onClick:_.save,severity:`secondary`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:m.items,onClick:_.save,severity:`success`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:m.items,onClick:_.save,severity:`info`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:m.items,onClick:_.save,severity:`warn`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:m.items,onClick:_.save,severity:`help`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:m.items,onClick:_.save,severity:`danger`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:m.items,onClick:_.save,severity:`contrast`},null,8,[`model`,`onClick`])]),o(h,{code:m.code},null,8,[`code`])],64)}var fe=s(le,[[`render`,de]]),pe={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" :model="items" icon="pi pi-plus" size="small"></SplitButton>
<SplitButton label="Save" :model="items" icon="pi pi-plus"></SplitButton>
<SplitButton label="Save" :model="items" icon="pi pi-plus" size="large"></SplitButton>
`,options:`
<template>
    <div class="card flex items-center justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" icon="pi pi-plus" size="small"></SplitButton>
        <SplitButton label="Save" :model="items" icon="pi pi-plus"></SplitButton>
        <SplitButton label="Save" :model="items" icon="pi pi-plus" size="large"></SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex items-center justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" icon="pi pi-plus" size="small"></SplitButton>
        <SplitButton label="Save" :model="items" icon="pi pi-plus"></SplitButton>
        <SplitButton label="Save" :model="items" icon="pi pi-plus" size="large"></SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},me={class:`card flex items-center justify-center flex-wrap gap-4`};function he(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`SplitButton provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the standard.`)],-1)]]),_:1},16),t(`div`,me,[o(g,{label:`Save`,model:m.items,icon:`pi pi-plus`,size:`small`},null,8,[`model`]),o(g,{label:`Save`,model:m.items,icon:`pi pi-plus`},null,8,[`model`]),o(g,{label:`Save`,model:m.items,icon:`pi pi-plus`,size:`large`},null,8,[`model`])]),o(h,{code:m.code},null,8,[`code`])],64)}var ge=s(pe,[[`render`,he]]),_e={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton :model="items" @click="save" severity="contrast">
    <span class="flex items-center font-bold">
        <img alt="logo" src="https://primefaces.org/cdn/primevue/images/logo.svg" style="height: 1rem; margin-right: 0.5rem" />
        <span>PrimeVue</span>
    </span>
</SplitButton>
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton :model="items" @click="save" severity="contrast">
            <span class="flex items-center font-bold">
                <img alt="logo" src="https://primefaces.org/cdn/primevue/images/logo.svg" style="height: 1rem; margin-right: 0.5rem" />
                <span>PrimeVue</span>
            </span>
        </SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <SplitButton :model="items" @click="save" severity="contrast">
            <span class="flex items-center font-bold">
                <img alt="logo" src="https://primefaces.org/cdn/primevue/images/logo.svg" style="height: 1rem; margin-right: 0.5rem" />
                <span>PrimeVue</span>
            </span>
        </SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},ve={class:`card flex justify-center`};function ye(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Custom content inside a button is defined as children.`,-1)]]),_:1},16),t(`div`,ve,[o(g,{model:f.items,onClick:m.save,severity:`contrast`},{default:d(()=>[...a[1]||=[t(`span`,{class:`flex items-center font-bold`},[t(`img`,{alt:`logo`,src:`https://primefaces.org/cdn/primevue/images/logo.svg`,style:{height:`1rem`,"margin-right":`0.5rem`}}),t(`span`,null,`PrimeVue`)],-1)]]),_:1},8,[`model`,`onClick`])]),o(h,{code:f.code},null,8,[`code`])],64)}var be=s(_e,[[`render`,ye]]),xe={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SplitButton label="Save" :model="items" @click="save" text></SplitButton>
<SplitButton label="Save" :model="items" @click="save" text severity="secondary"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" text severity="success"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" text severity="info"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" text severity="warn"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" text severity="help"></SplitButton>
<SplitButton label="Save" :model="items" @click="save" text severity="danger"></SplitButton>
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" text></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="danger"></SplitButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    separator: true
                },
                {
                    label: 'Quit',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        };
    },
    methods: {
        save() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Toast />
        <SplitButton label="Save" :model="items" @click="save" text></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="secondary"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="success"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="info"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="warn"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="help"></SplitButton>
        <SplitButton label="Save" :model="items" @click="save" text severity="danger"></SplitButton>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const items = [
    {
        label: 'Update',
        command: () => {
            toast.add({ severity: 'success', summary: 'Updated', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        separator: true
    },
    {
        label: 'Quit',
        command: () => {
            window.location.href = 'https://vuejs.org/';
        }
    }
];

const save = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Data Saved', life: 3000 });
};
<\/script>
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},Se={class:`card flex justify-center flex-wrap gap-4`};function Ce(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Text buttons are displayed as textual elements.`,-1)]]),_:1},16),t(`div`,Se,[o(g,{label:`Save`,model:f.items,onClick:m.save,text:``},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,text:``,severity:`secondary`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,text:``,severity:`success`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,text:``,severity:`info`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,text:``,severity:`warn`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,text:``,severity:`help`},null,8,[`model`,`onClick`]),o(g,{label:`Save`,model:f.items,onClick:m.save,text:``,severity:`danger`},null,8,[`model`,`onClick`])]),o(h,{code:f.code},null,8,[`code`])],64)}var we=s(xe,[[`render`,Ce]]),Te={data(){return{items:[{label:`Update`},{label:`Delete`},{label:`Vue Website`},{label:`Upload`,to:`/fileupload`}],docs:[{data:y(`SplitButton`),key:`SplitButton`}]}}};function Ee(e,t,n,r,i,s){return l(),a(b,{docs:i.docs},{default:d(()=>[o(g,{label:`Save`,icon:`pi pi-check`,dropdownIcon:`pi pi-cog`,model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var De=s(Te,[[`render`,Ee]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:De},{id:`pt.doc.splitbutton`,label:`SplitButton PT Options`,component:_,data:y(`SplitButton`)}]}}},Oe={class:`doc-main`};function ke(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Oe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`SplitButton Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var Ae=s($,[[`render`,ke]]),je={};function Me(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ne=s(je,[[`render`,Me]]),Pe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:ee(`SplitButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:te(`SplitButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:x,data:`splitbutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ne}]}]}}},Fe={class:`doc-main`};function Ie(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Fe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`SplitButton Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var Le=s(Pe,[[`render`,Ie]]),Re={data(){return{docs:[{id:`import`,label:`Import`,component:z},{id:`basic`,label:`Basic`,component:O},{id:`icons`,label:`Icons`,component:I},{id:`nested`,label:`Nested`,component:U},{id:`severity`,label:`Severity`,component:fe},{id:`disabled`,label:`Disabled`,component:M},{id:`raised`,label:`Raised`,component:Z},{id:`rounded`,label:`Rounded`,component:ce},{id:`text`,label:`Text`,component:we},{id:`raisedtext`,label:`Raised Text`,component:ie},{id:`outlined`,label:`Outlined`,component:q},{id:`sizes`,label:`Sizes`,component:ge},{id:`template`,label:`Template`,component:be},{id:`accessibility`,label:`Accessibility`,component:w}],ptComponent:Ae,themingDoc:Le}}};function ze(e,t,n,r,i,o){return l(),a(v,{title:`Vue SplitButton Component`,header:`SplitButton`,description:`SplitButton groups a set of commands in an overlay with a default command.`,componentDocs:i.docs,apiDocs:[`SplitButton`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Be=s(Re,[[`render`,ze]]);export{Be as default};