//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,h as u,jr as d,lr as f,nr as p,t as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./DOkw7HVA.js";import{t as b}from"./CCNxczpw.js";import{r as x,t as ee}from"./CX0eGGVu.js";import{n as te,r as S,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={data(){return{code:{basic:`
<SpeedDial aria-label="Options" />
`}}}};function D(e,t,i,a,o,l){return f(),s(_,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` SpeedDial component renders a native button element that implicitly includes any passed prop. Text to describe the button can be defined with the `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. Addititonally the button includes includes `),n(`i`,null,`aria-haspopup`),r(`, `),n(`i`,null,`aria-expanded`),r(` for states along with `),n(`i`,null,`aria-controls`),r(` to define the relation between the popup and the button. `)],-1),t[2]||=n(`p`,null,[r(`The popup overlay uses `),n(`i`,null,`menu`),r(` role on the list and each action item has a `),n(`i`,null,`menuitem`),r(` role with an `),n(`i`,null,`aria-label`),r(` as the menuitem label. The id of the menu refers to the `),n(`i`,null,`aria-controls`),r(` of the button.`)],-1),c(y,p({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=n(`h3`,null,`Menu Button Keyboard Support`,-1),t[4]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Toggles the visibility of the menu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the visibility of the menu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Opens the menu and moves focus to the first item.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Opens the menu and moves focus to the last item.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`Opens the menu and moves focus to the last item.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`Opens the menu and moves focus to the first item.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the menu.`)])])])],-1),t[5]||=n(`h3`,null,`Menu Keyboard Support`,-1),t[6]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Actives the menuitem, closes the menu and sets focus on the menu button.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Actives the menuitem, closes the menu and sets focus on the menu button.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the menu and sets focus on the menu button.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`arrow keys`)]),n(`td`,null,`Navigates between the menu items.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first item.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last item.`)])])])],-1)]),_:1},16)}var O=l(E,[[`render`,D]]),k={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}}},A={class:`card`},j={style:{position:`relative`,height:`500px`},class:`flex items-center justify-center`};function M(e,i,s,l,u,p){return f(),t(o,null,[c(_,d(a(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Items can be displayed around the button when `),n(`i`,null,`type`),r(` is set to `),n(`i`,null,`circle`),r(`. Additional `),n(`i`,null,`radius`),r(` property defines the radius of the circle.`)],-1)]]),_:1},16),n(`div`,A,[n(`div`,j,[c(b,{model:u.items,radius:80,type:`circle`,style:{position:`absolute`},buttonProps:{severity:`warn`,rounded:!0}},null,8,[`model`])])]),c(y,{code:u.code},null,8,[`code`])],64)}var N=l(k,[[`render`,M]]),P={data(){return{code:{basic:`
import SpeedDial from '@wawjs/vue-prime/speeddial';
`}}}};function F(e,n,r,i,s,l){return f(),t(o,null,[c(_,d(a(e.$attrs)),null,16),c(y,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=l(P,[[`render`,F]]),L={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}}},R={class:`card`},z={style:{position:`relative`,height:`500px`}};function B(e,i,s,l,u,p){return f(),t(o,null,[c(_,d(a(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`SpeedDial items are defined with the `),n(`i`,null,`model`),r(` property based on MenuModel API. Default orientation of the items is linear and `),n(`i`,null,`direction`),r(` property is used to define the position of the items related to the button.`)],-1)]]),_:1},16),n(`div`,R,[n(`div`,z,[c(b,{model:u.items,direction:`up`,style:{position:`absolute`,left:`calc(50% - 2rem)`,bottom:`0`}},null,8,[`model`]),c(b,{model:u.items,direction:`down`,style:{position:`absolute`,left:`calc(50% - 2rem)`,top:`0`}},null,8,[`model`]),c(b,{model:u.items,direction:`left`,style:{position:`absolute`,top:`calc(50% - 2rem)`,right:`0`}},null,8,[`model`]),c(b,{model:u.items,direction:`right`,style:{position:`absolute`,top:`calc(50% - 2rem)`,left:`0`}},null,8,[`model`])])]),c(y,{code:u.code},null,8,[`code`])],64)}var V=l(L,[[`render`,B]]),H={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}}},U={class:`card p-4`},W={style:{position:`relative`,height:`350px`}};function G(e,i,s,l,u,p){return f(),t(o,null,[c(_,d(a(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Adding `),n(`i`,null,`mask`),r(` property displays a modal layer behind the popup items.`)],-1)]]),_:1},16),n(`div`,U,[n(`div`,W,[c(b,{model:u.items,direction:`up`,mask:``,style:{position:`absolute`,right:`1rem`,bottom:`1rem`}},null,8,[`model`])])]),c(y,{code:u.code},null,8,[`code`])],64)}var K=l(H,[[`render`,G]]),q={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}}},J={class:`card`},Y={style:{position:`relative`,height:`500px`}};function X(e,i,s,l,u,p){return f(),t(o,null,[c(_,d(a(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Setting `),n(`i`,null,`type`),r(` as `),n(`i`,null,`quarter-circle`),r(` displays the items at one of four corners of a button based on the `),n(`i`,null,`direction`),r(`.`)],-1)]]),_:1},16),n(`div`,J,[n(`div`,Y,[c(b,{model:u.items,radius:120,type:`quarter-circle`,direction:`up-left`,style:{position:`absolute`,right:0,bottom:0}},null,8,[`model`]),c(b,{model:u.items,radius:120,type:`quarter-circle`,direction:`up-right`,style:{position:`absolute`,left:0,bottom:0}},null,8,[`model`]),c(b,{model:u.items,radius:120,type:`quarter-circle`,direction:`down-left`,style:{position:`absolute`,right:0,top:0}},null,8,[`model`]),c(b,{model:u.items,radius:120,type:`quarter-circle`,direction:`down-right`,style:{position:`absolute`,left:0,top:0}},null,8,[`model`])])]),c(y,{code:u.code},null,8,[`code`])],64)}var Z=l(q,[[`render`,X]]),Q={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}}},ne={class:`card`},re={style:{position:`relative`,height:`500px`}};function ie(e,i,s,l,u,p){return f(),t(o,null,[c(_,d(a(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`When `),n(`i`,null,`type`),r(` is defined as `),n(`i`,null,`semi-circle`),r(`, items are displayed in a half-circle around the button.`)],-1)]]),_:1},16),n(`div`,ne,[n(`div`,re,[c(b,{model:u.items,radius:80,type:`semi-circle`,direction:`down`,style:{position:`absolute`,left:`calc(50% - 2rem)`,top:`0`}},null,8,[`model`]),c(b,{model:u.items,radius:80,type:`semi-circle`,direction:`right`,style:{position:`absolute`,top:`calc(50% - 2rem)`,left:`0`}},null,8,[`model`]),c(b,{model:u.items,radius:80,type:`semi-circle`,direction:`left`,style:{position:`absolute`,top:`calc(50% - 2rem)`,right:`0`}},null,8,[`model`]),c(b,{model:u.items,radius:80,type:`semi-circle`,direction:`up`,style:{position:`absolute`,left:`calc(50% - 2rem)`,bottom:`0`}},null,8,[`model`])])]),c(y,{code:u.code},null,8,[`code`])],64)}var ae=l(Q,[[`render`,ie]]),oe={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}}},se={class:`card`},ce={class:`flex items-end justify-center`,style:{position:`relative`,height:`400px`}},le=[`onClick`];function ue(s,l,u,p,g,v){return f(),t(o,null,[c(_,d(a(s.$attrs)),{default:h(()=>[...l[0]||=[n(`p`,null,[r(` SpeedDial offers item customization with the `),n(`i`,null,`item`),r(` template that receives the menuitem instance from the model as a parameter. The button has its own `),n(`i`,null,`button`),r(` template, additional slot named `),n(`i`,null,`icon`),r(` is provided to embed icon content for default button. `)],-1)]]),_:1},16),n(`div`,se,[n(`div`,ce,[c(b,{model:g.items,direction:`up`,transitionDelay:80,style:{position:`absolute`},"pt:menuitem":`m-2`},{button:h(({toggleCallback:e})=>[c(m,{variant:`outlined`,class:`border`,onClick:e},{default:h(()=>[...l[1]||=[n(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[n(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),n(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),_:1},8,[`onClick`])]),item:h(({item:t,toggleCallback:r})=>[n(`div`,{class:`flex flex-col items-center justify-between gap-2 p-2 border rounded border-surface-200 dark:border-surface-700 w-20 cursor-pointer`,onClick:r},[n(`span`,{class:e(t.icon)},null,2),n(`span`,null,i(t.label),1)],8,le)]),_:1},8,[`model`])])]),c(y,{code:g.code},null,8,[`code`])],64)}var de=l(oe,[[`render`,ue]]),fe={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`,command:()=>{this.$toast.add({severity:`info`,summary:`Add`,detail:`Data Added`,life:3e3})}},{label:`Update`,icon:`pi pi-refresh`,command:()=>{this.$toast.add({severity:`success`,summary:`Update`,detail:`Data Updated`,life:3e3})}},{label:`Delete`,icon:`pi pi-trash`,command:()=>{this.$toast.add({severity:`error`,summary:`Delete`,detail:`Data Deleted`,life:3e3})}},{label:`Upload`,icon:`pi pi-upload`,command:()=>{this.$router.push(`/fileupload`)}},{label:`Vue Website`,icon:`pi pi-external-link`,command:()=>{window.location.href=`https://vuejs.org/`}}],code:{basic:`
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
`}}}},pe={class:`card`},me={style:{position:`relative`,height:`350px`}};function he(e,i,s,l,p,m){return f(),t(o,null,[c(_,d(a(e.$attrs)),{default:h(()=>[n(`p`,null,[i[1]||=r(`Items display a tooltip on hover when a standalone `,-1),c(u,{to:`/tooltip`},{default:h(()=>[...i[0]||=[r(`Tooltip`,-1)]]),_:1}),i[2]||=r(` is present with a target that matches the items.`,-1)])]),_:1},16),n(`div`,pe,[n(`div`,me,[c(b,{model:p.items,direction:`up`,style:{position:`absolute`,right:0,bottom:0},buttonProps:{severity:`help`,rounded:!0},tooltipOptions:{position:`left`}},null,8,[`model`]),c(b,{model:p.items,direction:`up`,style:{position:`absolute`,left:0,bottom:0},buttonProps:{severity:`danger`,rounded:!0},tooltipOptions:{position:`right`}},null,8,[`model`])])]),c(y,{code:p.code},null,8,[`code`])],64)}var ge=l(fe,[[`render`,he]]),_e={data(){return{items:[{label:`Add`,icon:`pi pi-pencil`},{label:`Update`,icon:`pi pi-refresh`},{label:`Delete`,icon:`pi pi-trash`},{label:`Upload`,icon:`pi pi-upload`},{label:`Vue Website`,icon:`pi pi-external-link`}],docs:[{data:C(`SpeedDial`),key:`SpeedDial`}]}}},ve={style:{position:`relative`,height:`300px`}};function ye(e,t,r,i,a,o){return f(),s(w,{docs:a.docs},{default:h(()=>[n(`div`,ve,[c(b,{model:a.items,direction:`down`,style:{position:`absolute`,left:`calc(50% - 2rem)`,top:`0`}},null,8,[`model`])])]),_:1},8,[`docs`])}var be=l(_e,[[`render`,ye]]),xe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:be},{id:`pt.doc.speeddial`,label:`SpeedDial PT Options`,component:x,data:C(`SpeedDial`)}]}}},Se={class:`doc-main`};function Ce(e,r,i,a,s,l){return f(),t(o,null,[n(`div`,Se,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`SpeedDial Pass Through`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var we=l(xe,[[`render`,Ce]]),Te={};function Ee(e,t){return f(),s(_,d(a(e.$attrs)),{default:h(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var De=l(Te,[[`render`,Ee]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:te(`SpeedDial`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:S(`SpeedDial`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`speeddial`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:De}]}]}}},Oe={class:`doc-main`};function ke(e,r,i,a,s,l){return f(),t(o,null,[n(`div`,Oe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Speed Dial Theming`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var Ae=l($,[[`render`,ke]]),je={data(){return{docs:[{id:`import`,label:`Import`,component:I},{id:`linear`,label:`Linear`,component:V},{id:`circle`,label:`Circle`,component:N},{id:`semi-circle`,label:`Semi Circle`,component:ae},{id:`quarter-circle`,label:`Quarter Circle`,component:Z},{id:`tooltip`,label:`Tooltip`,component:ge},{id:`mask`,label:`Mask`,component:K},{id:`template`,label:`Template`,component:de},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:we,themingDoc:Ae}}};function Me(e,t,n,r,i,a){return f(),s(ee,{title:`Vue Speed Dial Component`,header:`Speed Dial`,description:`When pressed, a floating action button can display multiple primary actions that can be performed on a page.`,componentDocs:i.docs,apiDocs:[`SpeedDial`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ne=l(je,[[`render`,Me]]);export{Ne as default};