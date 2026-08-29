import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./RMlO15Lo.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,r as b,t as x}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";var S={data(){return{code:{basic:`
<SplitButton :buttonProps="{'aria-label': 'Default Action'}" :menuButtonProps="{'aria-label': 'More Options'}" />
`}}}};function C(e,a,o,l,d,f){let p=v,h=m;return n(),r(h,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[a[0]||=s(`h3`,null,`Screen Reader`,-1),a[1]||=s(`p`,null,[c(` SplitButton component renders two native button elements, main button uses the label property to define `),s(`i`,null,`aria-label`),c(` by default which can be customized with `),s(`i`,null,`buttonProps`),c(`. Dropdown button requires an explicit definition to describe it using `),s(`i`,null,`menuButtonProps`),c(` option and also includes `),s(`i`,null,`aria-haspopup`),c(`, `),s(`i`,null,`aria-expanded`),c(` for states along with `),s(`i`,null,`aria-controls`),c(` to define the relation between the popup and the button. `)],-1),a[2]||=s(`p`,null,[c(`The popup overlay uses `),s(`i`,null,`menu`),c(` role on the list and each action item has a `),s(`i`,null,`menuitem`),c(` role with an `),s(`i`,null,`aria-label`),c(` as the menuitem label. The id of the menu refers to the `),s(`i`,null,`aria-controls`),c(` of the dropdown button.`)],-1),u(p,i({code:d.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),a[3]||=s(`h3`,null,`Main Button Keyboard Support`,-1),a[4]||=s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`enter`)]),s(`td`,null,`Activates the button.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`space`)]),s(`td`,null,`Activates the button.`)])])])],-1),a[5]||=s(`h3`,null,`Menu Button Keyboard Support`,-1),a[6]||=s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`span`,{class:`inline-flex flex-col`},[s(`i`,{class:`mb-1`},`enter`),s(`i`,{class:`mb-1`},`space`),s(`i`,{class:`mb-1`},`down arrow`),s(`i`,null,`up arrow`)])]),s(`td`,null,`Opens the menu and moves focus to the first item.`)])])])],-1),a[7]||=s(`h3`,null,`Menu Keyboard Support`,-1),a[8]||=s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`enter`)]),s(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`space`)]),s(`td`,null,`If menuitem has a submenu, opens the submenu otherwise activates the menuitem and closes all open overlays.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`escape`)]),s(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`down arrow`)]),s(`td`,null,`Moves focus to the next menuitem within the submenu.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`up arrow`)]),s(`td`,null,`Moves focus to the previous menuitem within the submenu.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`alt`),c(` + `),s(`i`,null,`up arrow`)]),s(`td`,null,`Closes the popup, then moves focus to the target element.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`right arrow`)]),s(`td`,null,`In nested mode if option is closed, opens the option otherwise moves focus to the first child option.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`left arrow`)]),s(`td`,null,`In nested mode if option is open, closes the option otherwise moves focus to the parent option.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`home`)]),s(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`end`)]),s(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`any printable character`)]),s(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]),_:1},16)}var w=f(S,[[`render`,C]]),T={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},E={class:`card flex justify-center`};function D(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`SplitButton has a default command button and a collection of additional options defined by the `),s(`i`,null,`model`),c(` property.`)],-1)]]),_:1},16),s(`div`,E,[u(y,{label:`Save`,onClick:g.save,model:h.items},null,8,[`onClick`,`model`])]),u(b,{code:h.code},null,8,[`code`])],64)}var O=f(T,[[`render`,D]]),k={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},A={class:`card flex justify-center`};function j(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`When `),s(`i`,null,`disabled`),c(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),s(`div`,A,[u(y,{label:`Save`,onClick:g.save,model:h.items,disabled:``},null,8,[`onClick`,`model`])]),u(b,{code:h.code},null,8,[`code`])],64)}var M=f(k,[[`render`,j]]),N={data(){return{items:[{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-times`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,icon:`pi pi-power-off`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},P={class:`card flex justify-center`};function F(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`The buttons and menuitems have support to display icons.`,-1)]]),_:1},16),s(`div`,P,[u(_,{label:`Save`,icon:`pi pi-check`,dropdownIcon:`pi pi-cog`,onClick:h.save,model:p.items},null,8,[`onClick`,`model`])]),u(y,{code:p.code},null,8,[`code`])],64)}var I=f(N,[[`render`,F]]),L={data(){return{code:{basic:`
import SplitButton from '@wawjs/vue-prime/splitbutton';
`}}}};function R(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var z=f(L,[[`render`,R]]),B={data(){return{items:[{label:`File`,icon:`pi pi-file`,items:[{label:`New`,icon:`pi pi-plus`,items:[{label:`Document`,icon:`pi pi-file`},{label:`Image`,icon:`pi pi-image`},{label:`Video`,icon:`pi pi-video`}]},{label:`Open`,icon:`pi pi-folder-open`},{label:`Print`,icon:`pi pi-print`}]},{label:`Edit`,icon:`pi pi-file-edit`,items:[{label:`Copy`,icon:`pi pi-copy`},{label:`Delete`,icon:`pi pi-times`}]},{label:`Search`,icon:`pi pi-search`},{separator:!0},{label:`Share`,icon:`pi pi-share-alt`,items:[{label:`Slack`,icon:`pi pi-slack`},{label:`Whatsapp`,icon:`pi pi-whatsapp`}]}],code:{basic:`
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
`}}},methods:{save(){toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},V={class:`card flex justify-center`};function H(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Multi-level menus are supported with a nested menu hierarchy.`,-1)]]),_:1},16),s(`div`,V,[u(_,{label:`Save`,onClick:h.save,model:p.items},null,8,[`onClick`,`model`])]),u(y,{code:p.code},null,8,[`code`])],64)}var U=f(B,[[`render`,H]]),W={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},G={class:`card flex justify-center flex-wrap gap-4`};function K(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Outlined buttons display a border without a background initially.`,-1)]]),_:1},16),s(`div`,G,[u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``,severity:`secondary`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``,severity:`success`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``,severity:`info`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``,severity:`warn`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``,severity:`help`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``,severity:`danger`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,outlined:``,severity:`contrast`},null,8,[`model`,`onClick`])]),u(y,{code:p.code},null,8,[`code`])],64)}var q=f(W,[[`render`,K]]),J={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},Y={class:`card flex justify-center flex-wrap gap-4`};function X(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Raised buttons display a shadow to indicate elevation.`,-1)]]),_:1},16),s(`div`,Y,[u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,severity:`secondary`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,severity:`success`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,severity:`info`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,severity:`warn`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,severity:`help`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,severity:`danger`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,severity:`contrast`},null,8,[`model`,`onClick`])]),u(y,{code:p.code},null,8,[`code`])],64)}var Z=f(J,[[`render`,X]]),Q={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},ne={class:`card flex justify-center flex-wrap gap-4`};function re(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Text buttons can be displayed as raised as well for elevation.`,-1)]]),_:1},16),s(`div`,ne,[u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,text:``},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,text:``,severity:`secondary`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,text:``,severity:`success`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,text:``,severity:`info`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,text:``,severity:`warn`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,text:``,severity:`help`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,raised:``,text:``,severity:`danger`},null,8,[`model`,`onClick`])]),u(y,{code:p.code},null,8,[`code`])],64)}var ie=f(Q,[[`render`,re]]),ae={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},oe={class:`card flex justify-center flex-wrap gap-4`};function se(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Rounded buttons have a circular border radius.`,-1)]]),_:1},16),s(`div`,oe,[u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``,severity:`secondary`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``,severity:`success`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``,severity:`info`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``,severity:`warn`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``,severity:`help`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``,severity:`danger`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,rounded:``,severity:`contrast`},null,8,[`model`,`onClick`])]),u(y,{code:p.code},null,8,[`code`])],64)}var ce=f(ae,[[`render`,se]]),le={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},ue={class:`card flex justify-center flex-wrap gap-4`};function de(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`The `),s(`i`,null,`severity`),c(` property defines the variant of a button.`)],-1)]]),_:1},16),s(`div`,ue,[u(y,{label:`Save`,model:h.items,onClick:g.save},null,8,[`model`,`onClick`]),u(y,{label:`Save`,model:h.items,onClick:g.save,severity:`secondary`},null,8,[`model`,`onClick`]),u(y,{label:`Save`,model:h.items,onClick:g.save,severity:`success`},null,8,[`model`,`onClick`]),u(y,{label:`Save`,model:h.items,onClick:g.save,severity:`info`},null,8,[`model`,`onClick`]),u(y,{label:`Save`,model:h.items,onClick:g.save,severity:`warn`},null,8,[`model`,`onClick`]),u(y,{label:`Save`,model:h.items,onClick:g.save,severity:`help`},null,8,[`model`,`onClick`]),u(y,{label:`Save`,model:h.items,onClick:g.save,severity:`danger`},null,8,[`model`,`onClick`]),u(y,{label:`Save`,model:h.items,onClick:g.save,severity:`contrast`},null,8,[`model`,`onClick`])]),u(b,{code:h.code},null,8,[`code`])],64)}var fe=f(le,[[`render`,de]]),pe={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},me={class:`card flex items-center justify-center flex-wrap gap-4`};function he(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`SplitButton provides `),s(`i`,null,`small`),c(` and `),s(`i`,null,`large`),c(` sizes as alternatives to the standard.`)],-1)]]),_:1},16),s(`div`,me,[u(y,{label:`Save`,model:h.items,icon:`pi pi-plus`,size:`small`},null,8,[`model`]),u(y,{label:`Save`,model:h.items,icon:`pi pi-plus`},null,8,[`model`]),u(y,{label:`Save`,model:h.items,icon:`pi pi-plus`,size:`large`},null,8,[`model`])]),u(b,{code:h.code},null,8,[`code`])],64)}var ge=f(pe,[[`render`,he]]),_e={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},ve={class:`card flex justify-center`};function ye(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Custom content inside a button is defined as children.`,-1)]]),_:1},16),s(`div`,ve,[u(_,{model:p.items,onClick:h.save,severity:`contrast`},{default:t(()=>[...i[1]||=[s(`span`,{class:`flex items-center font-bold`},[s(`img`,{alt:`logo`,src:`https://primefaces.org/cdn/primevue/images/logo.svg`,style:{height:`1rem`,"margin-right":`0.5rem`}}),s(`span`,null,`PrimeVue`)],-1)]]),_:1},8,[`model`,`onClick`])]),u(y,{code:p.code},null,8,[`code`])],64)}var be=f(_e,[[`render`,ye]]),xe={data(){return{items:[{label:`Update`,command:()=>{this.$toast.add({severity:`success`,summary:`Updated`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,command:()=>{this.$toast.add({severity:`warn`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{separator:!0},{label:`Quit`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}},methods:{save(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Data Saved`,life:3e3})}}},Se={class:`card flex justify-center flex-wrap gap-4`};function Ce(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Text buttons are displayed as textual elements.`,-1)]]),_:1},16),s(`div`,Se,[u(_,{label:`Save`,model:p.items,onClick:h.save,text:``},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,text:``,severity:`secondary`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,text:``,severity:`success`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,text:``,severity:`info`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,text:``,severity:`warn`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,text:``,severity:`help`},null,8,[`model`,`onClick`]),u(_,{label:`Save`,model:p.items,onClick:h.save,text:``,severity:`danger`},null,8,[`model`,`onClick`])]),u(y,{code:p.code},null,8,[`code`])],64)}var we=f(xe,[[`render`,Ce]]),Te={data(){return{items:[{label:`Update`},{label:`Delete`},{label:`Vue Website`},{label:`Upload`,to:`/fileupload`}],docs:[{data:x(`SplitButton`),key:`SplitButton`}]}}};function Ee(e,i,a,o,s,c){let l=d,f=ee;return n(),r(f,{docs:s.docs},{default:t(()=>[u(l,{label:`Save`,icon:`pi pi-check`,dropdownIcon:`pi pi-cog`,model:s.items},null,8,[`model`])]),_:1},8,[`docs`])}var De=f(Te,[[`render`,Ee]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:De},{id:`pt.doc.splitbutton`,label:`SplitButton PT Options`,component:g,data:x(`SplitButton`)}]}}},Oe={class:`doc-main`};function ke(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Oe,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`SplitButton Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Ae=f($,[[`render`,ke]]),je={};function Me(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ne=f(je,[[`render`,Me]]),Pe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`SplitButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:g,data:b(`SplitButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`splitbutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ne}]}]}}},Fe={class:`doc-main`};function Ie(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Fe,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`SplitButton Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Le=f(Pe,[[`render`,Ie]]),Re={data(){return{docs:[{id:`import`,label:`Import`,component:z},{id:`basic`,label:`Basic`,component:O},{id:`icons`,label:`Icons`,component:I},{id:`nested`,label:`Nested`,component:U},{id:`severity`,label:`Severity`,component:fe},{id:`disabled`,label:`Disabled`,component:M},{id:`raised`,label:`Raised`,component:Z},{id:`rounded`,label:`Rounded`,component:ce},{id:`text`,label:`Text`,component:we},{id:`raisedtext`,label:`Raised Text`,component:ie},{id:`outlined`,label:`Outlined`,component:q},{id:`sizes`,label:`Sizes`,component:ge},{id:`template`,label:`Template`,component:be},{id:`accessibility`,label:`Accessibility`,component:w}],ptComponent:Ae,themingDoc:Le}}};function ze(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue SplitButton Component`,header:`SplitButton`,description:`SplitButton groups a set of commands in an overlay with a default command.`,componentDocs:o.docs,apiDocs:[`SplitButton`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Be=f(Re,[[`render`,ze]]);export{Be as default};