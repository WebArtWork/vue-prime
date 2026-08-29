import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BCH4WrK1.js";import{t as m}from"./BDNMzG2s.js";import{s as ee,t as h}from"#entry";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as T}from"./CIbnC4CV.js";import{t as E}from"./CiMBWsLk.js";var D={data(){return{code:{basic:`
<SpeedDial aria-label="Options" />
`}}}};function O(e,t,n,s,c,d){let p=x,m=_;return i(),a(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` SpeedDial component renders a native button element that implicitly includes any passed prop. Text to describe the button can be defined with the `),l(`i`,null,`aria-labelledby`),u(` or `),l(`i`,null,`aria-label`),u(` props. Addititonally the button includes includes `),l(`i`,null,`aria-haspopup`),u(`, `),l(`i`,null,`aria-expanded`),u(` for states along with `),l(`i`,null,`aria-controls`),u(` to define the relation between the popup and the button. `)],-1),t[2]||=l(`p`,null,[u(`The popup overlay uses `),l(`i`,null,`menu`),u(` role on the list and each action item has a `),l(`i`,null,`menuitem`),u(` role with an `),l(`i`,null,`aria-label`),u(` as the menuitem label. The id of the menu refers to the `),l(`i`,null,`aria-controls`),u(` of the button.`)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=l(`h3`,null,`Menu Button Keyboard Support`,-1),t[4]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Toggles the visibility of the menu.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Toggles the visibility of the menu.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`Opens the menu and moves focus to the first item.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`up arrow`)]),l(`td`,null,`Opens the menu and moves focus to the last item.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`right arrow`)]),l(`td`,null,`Opens the menu and moves focus to the last item.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`left arrow`)]),l(`td`,null,`Opens the menu and moves focus to the first item.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`Closes the menu.`)])])])],-1),t[5]||=l(`h3`,null,`Menu Keyboard Support`,-1),t[6]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Actives the menuitem, closes the menu and sets focus on the menu button.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Actives the menuitem, closes the menu and sets focus on the menu button.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`Closes the menu and sets focus on the menu button.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`arrow keys`)]),l(`td`,null,`Navigates between the menu items.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`home`)]),l(`td`,null,`Moves focus to the first item.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`end`)]),l(`td`,null,`Moves focus to the last item.`)])])])],-1)]),_:1},16)}var k=m(D,[[`render`,O]]),A={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SpeedDial :model="items" :radius="80" type="circle" :style="{ position: 'absolute' }" :buttonProps="{ severity: 'warn', rounded: true }" />
`,options:`
<template>
    <div class="card">
        <div :style="{ position: 'relative', height: '500px' }" class="flex items-center justify-center">
            <SpeedDial :model="items" :radius="80" type="circle" :style="{ position: 'absolute' }" :buttonProps="{ severity: 'warn', rounded: true }" />
            <Toast />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Add',
                    icon: 'pi pi-pencil',
                    command: () => {
                        this.$toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
                    }
                },
                {
                    label: 'Update',
                    icon: 'pi pi-refresh',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-trash',
                    command: () => {
                        this.$toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    label: 'Upload',
                    icon: 'pi pi-upload',
                    command: () => {
                        this.$router.push('/fileupload');
                    }
                },
                {
                    label: 'Vue Website',
                    icon: 'pi pi-external-link',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div :style="{ position: 'relative', height: '500px' }" class="flex items-center justify-center">
            <SpeedDial :model="items" :radius="80" type="circle" :style="{ position: 'absolute' }" :buttonProps="{ severity: 'warn', rounded: true }" />
            <Toast />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Add',
        icon: 'pi pi-pencil',
        command: () => {
            toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
        }
    },
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        label: 'Upload',
        icon: 'pi pi-upload',
        command: () => {
            router.push('/fileupload');
        }
    },
    {
        label: 'Vue Website',
        icon: 'pi pi-external-link',
        command: () => {
            window.location.href = 'https://vuejs.org/'
        }
    }
])
<\/script>
`}}}},j={class:`card`},M={style:{position:`relative`,height:`500px`},class:`flex items-center justify-center`};function N(e,t,a,o,m,ee){let h=_,g=p,v=x;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Items can be displayed around the button when `),l(`i`,null,`type`),u(` is set to `),l(`i`,null,`circle`),u(`. Additional `),l(`i`,null,`radius`),u(` property defines the radius of the circle.`)],-1)]]),_:1},16),l(`div`,j,[l(`div`,M,[f(g,{model:m.items,radius:80,type:`circle`,style:{position:`absolute`},buttonProps:{severity:`warn`,rounded:!0}},null,8,[`model`])])]),f(v,{code:m.code},null,8,[`code`])],64)}var P=m(A,[[`render`,N]]),F={data(){return{code:{basic:`
import SpeedDial from '@wawjs/vue-prime/speeddial';
`}}}};function I(e,t,r,a,o,l){let u=_,p=x;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var L=m(F,[[`render`,I]]),R={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SpeedDial :model="items" direction="up" style="position: absolute; left: calc(50% - 2rem); bottom: 0" />
<SpeedDial :model="items" direction="down" style="position: absolute; left: calc(50% - 2rem); top: 0" />
<SpeedDial :model="items" direction="left" style="position: absolute; top: calc(50% - 2rem); right: 0" />
<SpeedDial :model="items" direction="right" style="position: absolute; top: calc(50% - 2rem); left: 0" />
`,options:`
<template>
    <div class="card">
        <div style="position: relative; height: 500px">
            <SpeedDial :model="items" direction="up" style="position: absolute; left: calc(50% - 2rem); bottom: 0" />
            <SpeedDial :model="items" direction="down" style="position: absolute; left: calc(50% - 2rem); top: 0" />
            <SpeedDial :model="items" direction="left" style="position: absolute; top: calc(50% - 2rem); right: 0" />
            <SpeedDial :model="items" direction="right" style="position: absolute; top: calc(50% - 2rem); left: 0" />
            <Toast />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Add',
                    icon: 'pi pi-pencil',
                    command: () => {
                        this.$toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
                    }
                },
                {
                    label: 'Update',
                    icon: 'pi pi-refresh',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-trash',
                    command: () => {
                        this.$toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    label: 'Upload',
                    icon: 'pi pi-upload',
                    command: () => {
                        this.$router.push('/fileupload');
                    }
                },
                {
                    label: 'Vue Website',
                    icon: 'pi pi-external-link',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div style="position: relative; height: 500px">
            <SpeedDial :model="items" direction="up" style="position: absolute; left: calc(50% - 2rem); bottom: 0" />
            <SpeedDial :model="items" direction="down" style="position: absolute; left: calc(50% - 2rem); top: 0" />
            <SpeedDial :model="items" direction="left" style="position: absolute; top: calc(50% - 2rem); right: 0" />
            <SpeedDial :model="items" direction="right" style="position: absolute; top: calc(50% - 2rem); left: 0" />
            <Toast />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Add',
        icon: 'pi pi-pencil',
        command: () => {
            toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
        }
    },
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        label: 'Upload',
        icon: 'pi pi-upload',
        command: () => {
            router.push('/fileupload');
        }
    },
    {
        label: 'Vue Website',
        icon: 'pi pi-external-link',
        command: () => {
            window.location.href = 'https://vuejs.org/'
        }
    }
])
<\/script>
`}}}},z={class:`card`},B={style:{position:`relative`,height:`500px`}};function V(e,t,a,o,m,ee){let h=_,g=p,v=x;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`SpeedDial items are defined with the `),l(`i`,null,`model`),u(` property based on MenuModel API. Default orientation of the items is linear and `),l(`i`,null,`direction`),u(` property is used to define the position of the items related to the button.`)],-1)]]),_:1},16),l(`div`,z,[l(`div`,B,[f(g,{model:m.items,direction:`up`,style:{position:`absolute`,left:`calc(50% - 2rem)`,bottom:`0`}},null,8,[`model`]),f(g,{model:m.items,direction:`down`,style:{position:`absolute`,left:`calc(50% - 2rem)`,top:`0`}},null,8,[`model`]),f(g,{model:m.items,direction:`left`,style:{position:`absolute`,top:`calc(50% - 2rem)`,right:`0`}},null,8,[`model`]),f(g,{model:m.items,direction:`right`,style:{position:`absolute`,top:`calc(50% - 2rem)`,left:`0`}},null,8,[`model`])])]),f(v,{code:m.code},null,8,[`code`])],64)}var H=m(R,[[`render`,V]]),U={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SpeedDial :model="items" direction="up" mask :style="{ position: 'absolute', right: '1rem', bottom: '1rem' }" />
`,options:`
<template>
    <div class="card p-4">
        <div :style="{ position: 'relative', height: '350px' }">
            <SpeedDial :model="items" direction="up" mask :style="{ position: 'absolute', right: '1rem', bottom: '1rem' }" />
        </div>
    </div>
</template>

<script>
export default {
data() {
    return {
        items: [
            {
                label: 'Add',
                icon: 'pi pi-pencil',
                command: () => {
                    this.$toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
                }
            },
            {
                label: 'Update',
                icon: 'pi pi-refresh',
                command: () => {
                    this.$toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
                }
            },
            {
                label: 'Delete',
                icon: 'pi pi-trash',
                command: () => {
                    this.$toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                }
            },
            {
                label: 'Upload',
                icon: 'pi pi-upload',
                command: () => {
                    this.$router.push('/fileupload');
                }
            },
            {
                label: 'Vue Website',
                icon: 'pi pi-external-link',
                command: () => {
                    window.location.href = 'https://vuejs.org/';
                }
            }
        ]
    }
}
};
<\/script>
`,composition:`
<template>
    <div class="card p-4">
        <div :style="{ position: 'relative', height: '350px' }">
            <SpeedDial :model="items" direction="up" mask :style="{ position: 'absolute', right: '1rem', bottom: '1rem' }" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Add',
        icon: 'pi pi-pencil',
        command: () => {
            toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
        }
    },
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        label: 'Upload',
        icon: 'pi pi-upload',
        command: () => {
            router.push('/fileupload');
        }
    },
    {
        label: 'Vue Website',
        icon: 'pi pi-external-link',
        command: () => {
            window.location.href = 'https://vuejs.org/'
        }
    }
])
<\/script>
`}}}},W={class:`card p-4`},G={style:{position:`relative`,height:`350px`}};function K(e,t,a,o,m,ee){let h=_,g=p,v=x;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Adding `),l(`i`,null,`mask`),u(` property displays a modal layer behind the popup items.`)],-1)]]),_:1},16),l(`div`,W,[l(`div`,G,[f(g,{model:m.items,direction:`up`,mask:``,style:{position:`absolute`,right:`1rem`,bottom:`1rem`}},null,8,[`model`])])]),f(v,{code:m.code},null,8,[`code`])],64)}var q=m(U,[[`render`,K]]),J={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SpeedDial :model="items" :radius="120" type="quarter-circle" direction="up-left" :style="{ position: 'absolute', right: 0, bottom: 0 }" />
<SpeedDial :model="items" :radius="120" type="quarter-circle" direction="up-right" :style="{ position: 'absolute', left: 0, bottom: 0 }" />
<SpeedDial :model="items" :radius="120" type="quarter-circle" direction="down-left" :style="{ position: 'absolute', right: 0, top: 0 }" />
<SpeedDial :model="items" :radius="120" type="quarter-circle" direction="down-right" :style="{ position: 'absolute', left: 0, top: 0 }" />
`,options:`
<template>
    <div class="card">
        <div style="position: relative; height: 500px">
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="up-left" :style="{ position: 'absolute', right: 0, bottom: 0 }" />
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="up-right" :style="{ position: 'absolute', left: 0, bottom: 0 }" />
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="down-left" :style="{ position: 'absolute', right: 0, top: 0 }" />
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="down-right" :style="{ position: 'absolute', left: 0, top: 0 }" />
            <Toast />
        </div>
    </div>
</template>

<script>
export default {
data() {
    return {
        items: [
            {
                label: 'Add',
                icon: 'pi pi-pencil',
                command: () => {
                    this.$toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
                }
            },
            {
                label: 'Update',
                icon: 'pi pi-refresh',
                command: () => {
                    this.$toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
                }
            },
            {
                label: 'Delete',
                icon: 'pi pi-trash',
                command: () => {
                    this.$toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                }
            },
            {
                label: 'Upload',
                icon: 'pi pi-upload',
                command: () => {
                    this.$router.push('/fileupload');
                }
            },
            {
                label: 'Vue Website',
                icon: 'pi pi-external-link',
                command: () => {
                    window.location.href = 'https://vuejs.org/';
                }
            }
        ]
    }
}
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div style="position: relative; height: 500px">
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="up-left" :style="{ position: 'absolute', right: 0, bottom: 0 }" />
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="up-right" :style="{ position: 'absolute', left: 0, bottom: 0 }" />
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="down-left" :style="{ position: 'absolute', right: 0, top: 0 }" />
            <SpeedDial :model="items" :radius="120" type="quarter-circle" direction="down-right" :style="{ position: 'absolute', left: 0, top: 0 }" />
            <Toast />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Add',
        icon: 'pi pi-pencil',
        command: () => {
            toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
        }
    },
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        label: 'Upload',
        icon: 'pi pi-upload',
        command: () => {
            router.push('/fileupload');
        }
    },
    {
        label: 'Vue Website',
        icon: 'pi pi-external-link',
        command: () => {
            window.location.href = 'https://vuejs.org/'
        }
    }
])
<\/script>
`}}}},Y={class:`card`},X={style:{position:`relative`,height:`500px`}};function Z(e,t,a,o,m,ee){let h=_,g=p,v=x;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Setting `),l(`i`,null,`type`),u(` as `),l(`i`,null,`quarter-circle`),u(` displays the items at one of four corners of a button based on the `),l(`i`,null,`direction`),u(`.`)],-1)]]),_:1},16),l(`div`,Y,[l(`div`,X,[f(g,{model:m.items,radius:120,type:`quarter-circle`,direction:`up-left`,style:{position:`absolute`,right:0,bottom:0}},null,8,[`model`]),f(g,{model:m.items,radius:120,type:`quarter-circle`,direction:`up-right`,style:{position:`absolute`,left:0,bottom:0}},null,8,[`model`]),f(g,{model:m.items,radius:120,type:`quarter-circle`,direction:`down-left`,style:{position:`absolute`,right:0,top:0}},null,8,[`model`]),f(g,{model:m.items,radius:120,type:`quarter-circle`,direction:`down-right`,style:{position:`absolute`,left:0,top:0}},null,8,[`model`])])]),f(v,{code:m.code},null,8,[`code`])],64)}var Q=m(J,[[`render`,Z]]),te={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SpeedDial :model="items" :radius="80" type="semi-circle" direction="up" style="position: absolute; left: calc(50% - 2rem); bottom: 0" />
<SpeedDial :model="items" :radius="80" type="semi-circle" direction="down" style="position: absolute; left: calc(50% - 2rem); top: 0" />
<SpeedDial :model="items" :radius="80" type="semi-circle" direction="left" style="position: absolute; top: calc(50% - 2rem); right: 0" />
<SpeedDial :model="items" :radius="80" type="semi-circle" direction="right" style="position: absolute; top: calc(50% - 2rem); left: 0" />
`,options:`
<template>
    <div class="card">
        <div style="position: relative; height: 500px">
            <SpeedDial :model="items" :radius="80" type="semi-circle" direction="down" style="position: absolute; left: calc(50% - 2rem); top: 0" />
            <SpeedDial :model="items" :radius="80" type="semi-circle" direction="right" style="position: absolute; top: calc(50% - 2rem); left: 0" />
            <SpeedDial :model="items" :radius="80" type="semi-circle" direction="left" style="position: absolute; top: calc(50% - 2rem); right: 0" />
            <SpeedDial :model="items" :radius="80" type="semi-circle" direction="up" style="position: absolute; left: calc(50% - 2rem); bottom: 0" />
            <Toast />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Add',
                    icon: 'pi pi-pencil',
                    command: () => {
                        this.$toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
                    }
                },
                {
                    label: 'Update',
                    icon: 'pi pi-refresh',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-trash',
                    command: () => {
                        this.$toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    label: 'Upload',
                    icon: 'pi pi-upload',
                    command: () => {
                        this.$router.push('/fileupload');
                    }
                },
                {
                    label: 'Vue Website',
                    icon: 'pi pi-external-link',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card" :style="{ position: 'relative', height: '500px' }">
        <SpeedDial :model="items" :radius="80" type="semi-circle" direction="up" style="position: absolute; left: calc(50% - 2rem); bottom: 0" />
        <SpeedDial :model="items" :radius="80" type="semi-circle" direction="down" style="position: absolute; left: calc(50% - 2rem); top: 0" />
        <SpeedDial :model="items" :radius="80" type="semi-circle" direction="left" style="position: absolute; top: calc(50% - 2rem); right: 0" />
        <SpeedDial :model="items" :radius="80" type="semi-circle" direction="right" style="position: absolute; top: calc(50% - 2rem); left: 0" />
        <Toast />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Add',
        icon: 'pi pi-pencil',
        command: () => {
            toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
        }
    },
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        label: 'Upload',
        icon: 'pi pi-upload',
        command: () => {
            router.push('/fileupload');
        }
    },
    {
        label: 'Vue Website',
        icon: 'pi pi-external-link',
        command: () => {
            window.location.href = 'https://vuejs.org/'
        }
    }
])
<\/script>
`}}}},ne={class:`card`},re={style:{position:`relative`,height:`500px`}};function ie(e,t,a,o,m,ee){let h=_,g=p,v=x;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`When `),l(`i`,null,`type`),u(` is defined as `),l(`i`,null,`semi-circle`),u(`, items are displayed in a half-circle around the button.`)],-1)]]),_:1},16),l(`div`,ne,[l(`div`,re,[f(g,{model:m.items,radius:80,type:`semi-circle`,direction:`down`,style:{position:`absolute`,left:`calc(50% - 2rem)`,top:`0`}},null,8,[`model`]),f(g,{model:m.items,radius:80,type:`semi-circle`,direction:`right`,style:{position:`absolute`,top:`calc(50% - 2rem)`,left:`0`}},null,8,[`model`]),f(g,{model:m.items,radius:80,type:`semi-circle`,direction:`left`,style:{position:`absolute`,top:`calc(50% - 2rem)`,right:`0`}},null,8,[`model`]),f(g,{model:m.items,radius:80,type:`semi-circle`,direction:`up`,style:{position:`absolute`,left:`calc(50% - 2rem)`,bottom:`0`}},null,8,[`model`])])]),f(v,{code:m.code},null,8,[`code`])],64)}var ae=m(te,[[`render`,ie]]),oe={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SpeedDial :model="items" direction="up" :transitionDelay="80" :style="{ position: 'absolute' }" pt:menuitem="m-2">
    <template #button="{ toggleCallback }">
        <Button variant="outlined" class="border" @click="toggleCallback">
            <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="..." fill="var(--p-primary-color)" />
                <path d="..." fill="var(--p-text-color)" />
            </svg>
        </Button>
    </template>
    <template #item="{ item, toggleCallback }">
        <div class="flex flex-col items-center justify-between gap-2 p-2 border rounded border-surface-200 dark:border-surface-700 w-20 cursor-pointer" @click="toggleCallback">
            <span :class="item.icon" />
            <span>
                {{ item.label }}
            </span>
        </div>
    </template>
</SpeedDial>
`,options:`
<template>
    <div class="card">
        <div class="flex items-end justify-center" :style="{ position: 'relative', height: '400px' }">
            <SpeedDial :model="items" direction="up" :transitionDelay="80" :style="{ position: 'absolute' }" pt:menuitem="m-2">
                <template #button="{ toggleCallback }">
                    <Button variant="outlined" class="border" @click="toggleCallback">
                        <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="..." fill="var(--p-primary-color)" />
                            <path d="..." fill="var(--p-text-color)" />
                        </svg>
                    </Button>
                </template>
                <template #item="{ item, toggleCallback }">
                    <div class="flex flex-col items-center justify-between gap-2 p-2 border rounded border-surface-200 dark:border-surface-700 w-20 cursor-pointer" @click="toggleCallback">
                        <span :class="item.icon" />
                        <span>
                            {{ item.label }}
                        </span>
                    </div>
                </template>
            </SpeedDial>
        </div>
        <Toast />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Add',
                    icon: 'pi pi-pencil',
                    command: () => {
                        this.$toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
                    }
                },
                {
                    label: 'Update',
                    icon: 'pi pi-refresh',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-trash',
                    command: () => {
                        this.$toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    label: 'Upload',
                    icon: 'pi pi-upload',
                    command: () => {
                        this.$router.push('/fileupload');
                    }
                },
                {
                    label: 'Vue Website',
                    icon: 'pi pi-external-link',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex items-end justify-center" :style="{ position: 'relative', height: '400px' }">
            <SpeedDial :model="items" direction="up" :transitionDelay="80" :style="{ position: 'absolute' }" pt:menuitem="m-2">
                <template #button="{ toggleCallback }">
                    <Button variant="outlined" class="border" @click="toggleCallback">
                        <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="..." fill="var(--p-primary-color)" />
                            <path d="..." fill="var(--p-text-color)" />
                        </svg>
                    </Button>
                </template>
                <template #item="{ item, toggleCallback }">
                    <div class="flex flex-col items-center justify-between gap-2 p-2 border rounded border-surface-200 dark:border-surface-700 w-20 cursor-pointer" @click="toggleCallback">
                        <span :class="item.icon" />
                        <span>
                            {{ item.label }}
                        </span>
                    </div>
                </template>
            </SpeedDial>
        </div>
        <Toast />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Add',
        icon: 'pi pi-pencil',
        command: () => {
            toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
        }
    },
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        label: 'Upload',
        icon: 'pi pi-upload',
        command: () => {
            router.push('/fileupload');
        }
    },
    {
        label: 'Vue Website',
        icon: 'pi pi-external-link',
        command: () => {
            window.location.href = 'https://vuejs.org/'
        }
    }
])
<\/script>
`}}}},se={class:`card`},ce={class:`flex items-end justify-center`,style:{position:`relative`,height:`400px`}},le=[`onClick`];function ue(a,o,m,ee,g,v){let y=_,b=h,S=p,C=x;return i(),s(c,null,[f(y,n(d(a.$attrs)),{default:r(()=>[...o[0]||=[l(`p`,null,[u(` SpeedDial offers item customization with the `),l(`i`,null,`item`),u(` template that receives the menuitem instance from the model as a parameter. The button has its own `),l(`i`,null,`button`),u(` template, additional slot named `),l(`i`,null,`icon`),u(` is provided to embed icon content for default button. `)],-1)]]),_:1},16),l(`div`,se,[l(`div`,ce,[f(S,{model:g.items,direction:`up`,transitionDelay:80,style:{position:`absolute`},"pt:menuitem":`m-2`},{button:r(({toggleCallback:e})=>[f(b,{variant:`outlined`,class:`border`,onClick:e},{default:r(()=>[...o[1]||=[l(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[l(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),l(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),_:1},8,[`onClick`])]),item:r(({item:n,toggleCallback:r})=>[l(`div`,{class:`flex flex-col items-center justify-between gap-2 p-2 border rounded border-surface-200 dark:border-surface-700 w-20 cursor-pointer`,onClick:r},[l(`span`,{class:t(n.icon)},null,2),l(`span`,null,e(n.label),1)],8,le)]),_:1},8,[`model`])])]),f(C,{code:g.code},null,8,[`code`])],64)}var de=m(oe,[[`render`,ue]]),fe={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
<SpeedDial :model="items" direction="up" :style="{ position: 'absolute', right: 0, bottom: 0 }" :buttonProps="{ severity: 'help', rounded: true }" :tooltipOptions="{ position: 'left' }" />
<SpeedDial :model="items" direction="up" :style="{ position: 'absolute', left: 0, bottom: 0 }" :buttonProps="{ severity: 'danger', rounded: true }" :tooltipOptions="{ position: 'right' }" />
`,options:`
<template>
    <div class="card">
        <div :style="{ position: 'relative', height: '350px' }">
            <SpeedDial :model="items" direction="up" :style="{ position: 'absolute', right: 0, bottom: 0 }" :buttonProps="{ severity: 'help', rounded: true }" :tooltipOptions="{ position: 'left' }" />
            <SpeedDial :model="items" direction="up" :style="{ position: 'absolute', left: 0, bottom: 0 }" :buttonProps="{ severity: 'danger', rounded: true }" :tooltipOptions="{ position: 'right' }" />
            <Toast />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Add',
                    icon: 'pi pi-pencil',
                    command: () => {
                        this.$toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
                    }
                },
                {
                    label: 'Update',
                    icon: 'pi pi-refresh',
                    command: () => {
                        this.$toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
                    }
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-trash',
                    command: () => {
                        this.$toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
                    }
                },
                {
                    label: 'Upload',
                    icon: 'pi pi-upload',
                    command: () => {
                        this.$router.push('/fileupload');
                    }
                },
                {
                    label: 'Vue Website',
                    icon: 'pi pi-external-link',
                    command: () => {
                        window.location.href = 'https://vuejs.org/';
                    }
                }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div :style="{ position: 'relative', height: '350px' }">
            <SpeedDial :model="items" direction="up" :style="{ position: 'absolute', right: 0, bottom: 0 }" :buttonProps="{ severity: 'help', rounded: true }" :tooltipOptions="{ position: 'left' }" />
            <SpeedDial :model="items" direction="up" :style="{ position: 'absolute', left: 0, bottom: 0 }" :buttonProps="{ severity: 'danger', rounded: true }" :tooltipOptions="{ position: 'right' }" />
            <Toast />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { useRouter } from 'vue-router';

const toast = useToast();
const router = useRouter();

const items = ref([
    {
        label: 'Add',
        icon: 'pi pi-pencil',
        command: () => {
            toast.add({ severity: 'info', summary: 'Add', detail: 'Data Added', life: 3000 });
        }
    },
    {
        label: 'Update',
        icon: 'pi pi-refresh',
        command: () => {
            toast.add({ severity: 'success', summary: 'Update', detail: 'Data Updated', life: 3000 });
        }
    },
    {
        label: 'Delete',
        icon: 'pi pi-trash',
        command: () => {
            toast.add({ severity: 'error', summary: 'Delete', detail: 'Data Deleted', life: 3000 });
        }
    },
    {
        label: 'Upload',
        icon: 'pi pi-upload',
        command: () => {
            router.push('/fileupload');
        }
    },
    {
        label: 'Vue Website',
        icon: 'pi pi-external-link',
        command: () => {
            window.location.href = 'https://vuejs.org/'
        }
    }
])
<\/script>
`}}}},pe={class:`card`},me={style:{position:`relative`,height:`350px`}};function he(e,t,a,o,m,h){let g=ee,v=_,y=p,b=x;return i(),s(c,null,[f(v,n(d(e.$attrs)),{default:r(()=>[l(`p`,null,[t[1]||=u(`Items display a tooltip on hover when a standalone `,-1),f(g,{to:`/tooltip`},{default:r(()=>[...t[0]||=[u(`Tooltip`,-1)]]),_:1}),t[2]||=u(` is present with a target that matches the items.`,-1)])]),_:1},16),l(`div`,pe,[l(`div`,me,[f(y,{model:m.items,direction:`up`,style:{position:`absolute`,right:0,bottom:0},buttonProps:{severity:`help`,rounded:!0},tooltipOptions:{position:`left`}},null,8,[`model`]),f(y,{model:m.items,direction:`up`,style:{position:`absolute`,left:0,bottom:0},buttonProps:{severity:`danger`,rounded:!0},tooltipOptions:{position:`right`}},null,8,[`model`])])]),f(b,{code:m.code},null,8,[`code`])],64)}var ge=m(fe,[[`render`,he]]),_e={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`},{label:`Update`,icon:`pi pi-refresh`},{label:`Delete`,icon:`pi pi-trash`},{label:`Upload`,icon:`pi pi-upload`},{label:`Vue Website`,icon:`pi pi-external-link`}],docs:[{data:w(`SpeedDial`),key:`SpeedDial`}]}}},ve={style:{position:`relative`,height:`300px`}};function ye(e,t,n,o,s,c){let u=p,d=T;return i(),a(d,{docs:s.docs},{default:r(()=>[l(`div`,ve,[f(u,{model:s.items,direction:`down`,style:{position:`absolute`,left:`calc(50% - 2rem)`,top:`0`}},null,8,[`model`])])]),_:1},8,[`docs`])}var be=m(_e,[[`render`,ye]]),xe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:be},{id:`pt.doc.speeddial`,label:`SpeedDial PT Options`,component:y,data:w(`SpeedDial`)}]}}},Se={class:`doc-main`};function Ce(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,Se,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`SpeedDial Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var we=m(xe,[[`render`,Ce]]),Te={};function Ee(e,t){let o=_;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var De=m(Te,[[`render`,Ee]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`SpeedDial`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`SpeedDial`)},{id:`theming.preset`,label:`Built-in Presets`,component:E,data:`speeddial`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:De}]}]}}},Oe={class:`doc-main`};function ke(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,Oe,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Speed Dial Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Ae=m($,[[`render`,ke]]),je={data(){return{docs:[{id:`import`,label:`Import`,component:L},{id:`linear`,label:`Linear`,component:H},{id:`circle`,label:`Circle`,component:P},{id:`semi-circle`,label:`Semi Circle`,component:ae},{id:`quarter-circle`,label:`Quarter Circle`,component:Q},{id:`tooltip`,label:`Tooltip`,component:ge},{id:`mask`,label:`Mask`,component:q},{id:`template`,label:`Template`,component:de},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:we,themingDoc:Ae}}};function Me(e,t,n,r,o,s){let c=b;return i(),a(c,{title:`Vue Speed Dial Component`,header:`Speed Dial`,description:`When pressed, a floating action button can display multiple primary actions that can be performed on a page.`,componentDocs:o.docs,apiDocs:[`SpeedDial`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ne=m(je,[[`render`,Me]]);export{Ne as default};