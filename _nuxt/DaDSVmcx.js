//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,jr as u,lr as d,nr as f,t as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./DOkw7HVA.js";import{t as y}from"./DFQsKSwB.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as ee,r as S,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={data(){return{code1:{basic:`
<ConfirmDialog id="confirm" />

<Button @click="openDialog()" label="Confirm" :aria-expanded="visible" :aria-controls="visible ? 'confirm' : null"></Button>
`},code2:{basic:`
<script setup>
const confirm = useConfirm();
const isVisible = ref(false);

const openDialog = () => {
    confirm.require({
        message: 'Are you sure you want to proceed?',
        header: 'Confirmation',
        onShow: () => {
            isVisible.value = true;
        },
        onHide: () => {
            isVisible.value = false;
        }
    });
};
<\/script>
`}}}};function D(e,t,i,a,o,l){return d(),s(g,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:m(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` ConfirmDialog component uses `),n(`i`,null,`alertdialog`),r(` role along with `),n(`i`,null,`aria-labelledby`),r(` referring to the header element however any attribute is passed to the root element so you may use `),n(`i`,null,`aria-labelledby`),r(` to override this default behavior. In addition `),n(`i`,null,`aria-modal`),r(` is added since focus is kept within the popup. `)],-1),t[2]||=n(`p`,null,[r(` When `),n(`i`,null,`require`),r(` method of the `),n(`i`,null,`$confirm`),r(` instance is used and a trigger is passed as a parameter, ConfirmDialog adds `),n(`i`,null,`aria-expanded`),r(` state attribute and `),n(`i`,null,`aria-controls`),r(` to the trigger so that the relation between the trigger and the dialog is defined. `)],-1),c(v,f({code:o.code1,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),c(v,f({code:o.code2,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=n(`h3`,null,`Overlay Keyboard Support`,-1),t[4]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next the focusable element within the dialog.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the previous the focusable element within the dialog.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the dialog.`)])])])],-1),t[5]||=n(`h3`,null,`Buttons Keyboard Support`,-1),t[6]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Closes the dialog.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Closes the dialog.`)])])])],-1)]),_:1},16)}var O=l(E,[[`render`,D]]),k={data(){return{code:{basic:`
<ConfirmDialog></ConfirmDialog>
<Button @click="confirm1()" label="Save" variant="outlined"></Button>
<Button @click="confirm2()" label="Delete" severity="danger" variant="outlined"></Button>
`,options:`
<template>
    <Toast />
    <ConfirmDialog></ConfirmDialog>
    <div class="card flex flex-wrap gap-2 justify-center">
        <Button @click="confirm1()" label="Save" variant="outlined"></Button>
        <Button @click="confirm2()" label="Delete" severity="danger" variant="outlined"></Button>
    </div>
</template>

<script>
export default {
    methods: {
        confirm1() {
            this.$confirm.require({
                message: 'Are you sure you want to proceed?',
                header: 'Confirmation',
                icon: 'pi pi-exclamation-triangle',
                rejectProps: {
                    label: 'Cancel',
                    severity: 'secondary',
                    outlined: true
                },
                acceptProps: {
                    label: 'Save'
                },
                accept: () => {
                    this.$toast.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
                },
                reject: () => {
                    this.$toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
                }
            });
        },
        confirm2() {
            this.$confirm.require({
                message: 'Do you want to delete this record?',
                header: 'Danger Zone',
                icon: 'pi pi-info-circle',
                rejectProps: {
                    label: 'Cancel',
                    severity: 'secondary',
                    outlined: true
                },
                acceptProps: {
                    label: 'Delete',
                    severity: 'danger'
                },
                accept: () => {
                    this.$toast.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted', life: 3000 });
                },
                reject: () => {
                    this.$toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
                }
            });
        }
    }
};
<\/script>
`,composition:`
<template>
    <Toast />
    <ConfirmDialog></ConfirmDialog>
    <div class="card flex flex-wrap gap-2 justify-center">
        <Button @click="confirm1()" label="Save" variant="outlined"></Button>
        <Button @click="confirm2()" label="Delete" severity="danger" variant="outlined"></Button>
    </div>
</template>

<script setup>
import { useConfirm } from "@wawjs/vue-prime/useconfirm";
import { useToast } from "@wawjs/vue-prime/usetoast";

const confirm = useConfirm();
const toast = useToast();

const confirm1 = () => {
    confirm.require({
        message: 'Are you sure you want to proceed?',
        header: 'Confirmation',
        icon: 'pi pi-exclamation-triangle',
        rejectProps: {
            label: 'Cancel',
            severity: 'secondary',
            outlined: true
        },
        acceptProps: {
            label: 'Save'
        },
        accept: () => {
            toast.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
        }
    });
};

const confirm2 = () => {
    confirm.require({
        message: 'Do you want to delete this record?',
        header: 'Danger Zone',
        icon: 'pi pi-info-circle',
        rejectLabel: 'Cancel',
        rejectProps: {
            label: 'Cancel',
            severity: 'secondary',
            outlined: true
        },
        acceptProps: {
            label: 'Delete',
            severity: 'danger'
        },
        accept: () => {
            toast.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted', life: 3000 });
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
        }
    });
};
<\/script>
`}}},methods:{confirm1(){this.$confirm.require({message:`Are you sure you want to proceed?`,header:`Confirmation`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})},confirm2(){this.$confirm.require({message:`Do you want to delete this record?`,header:`Danger Zone`,icon:`pi pi-info-circle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Delete`,severity:`danger`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`Record deleted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},A={class:`card flex flex-wrap gap-2 justify-center`};function j(e,i,s,l,f,h){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...i[2]||=[n(`p`,null,[r(`ConfirmDialog is displayed by calling the `),n(`i`,null,`require`),r(` method of the `),n(`i`,null,`$confirm`),r(` instance by passing the options to customize the Dialog. The `),n(`i`,null,`target`),r(` attribute is mandatory to align the popup to its referrer.`)],-1)]]),_:1},16),c(y),n(`div`,A,[c(p,{onClick:i[0]||=e=>h.confirm1(),label:`Save`,variant:`outlined`}),c(p,{onClick:i[1]||=e=>h.confirm2(),label:`Delete`,severity:`danger`,variant:`outlined`})]),c(v,{code:f.code},null,8,[`code`])],64)}var M=l(k,[[`render`,j]]),N={data(){return{code1:{basic:`
import {createApp} from 'vue';
import ConfirmationService from '@wawjs/vue-prime/confirmationservice';

const app = createApp(App);
app.use(ConfirmationService);
`},code2:{basic:`
import { useConfirm } from "@wawjs/vue-prime/useconfirm";

const confirm = useConfirm();
`}}}};function P(e,i,s,l,f,p){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...i[0]||=[n(`p`,null,[r(`ConfirmDialog is controlled via the `),n(`i`,null,`ConfirmationService`),r(` that needs to be installed as an application plugin.`)],-1)]]),_:1},16),c(v,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),i[1]||=n(`div`,{class:`doc-section-description`},[n(`p`,null,[r(`The service is available with the `),n(`i`,null,`useConfirm`),r(` function for Composition API or using the `),n(`i`,null,`$confirm`),r(` property of the application for Options API.`)])],-1),c(v,{code:f.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=l(N,[[`render`,P]]),I={data(){return{code:{basic:`
<ConfirmDialog group="headless">
    <template #container="{ message, acceptCallback, rejectCallback }">
        <div class="flex flex-col items-center p-8 bg-surface-0 dark:bg-surface-900 rounded">
            <div class="rounded-full bg-primary text-primary-contrast inline-flex justify-center items-center h-24 w-24 -mt-20">
                <i class="pi pi-question !text-4xl"></i>
            </div>
            <span class="font-bold text-2xl block mb-2 mt-6">{{ message.header }}</span>
            <p class="mb-0">{{ message.message }}</p>
            <div class="flex items-center gap-2 mt-6">
                <Button label="Save" @click="acceptCallback" class="w-32"></Button>
                <Button label="Cancel" variant="outlined" @click="rejectCallback" class="w-32"></Button>
            </div>
        </div>
    </template>
</ConfirmDialog>
<Button @click="requireConfirmation()" label="Save"></Button>
`,options:`
<template>
    <ConfirmDialog group="headless">
        <template #container="{ message, acceptCallback, rejectCallback }">
            <div class="flex flex-col items-center p-8 bg-surface-0 dark:bg-surface-900 rounded">
                <div class="rounded-full bg-primary text-primary-contrast inline-flex justify-center items-center h-24 w-24 -mt-20">
                    <i class="pi pi-question !text-4xl"></i>
                </div>
                <span class="font-bold text-2xl block mb-2 mt-6">{{ message.header }}</span>
                <p class="mb-0">{{ message.message }}</p>
                <div class="flex items-center gap-2 mt-6">
                    <Button label="Save" @click="acceptCallback" class="w-32"></Button>
                    <Button label="Cancel" variant="outlined" @click="rejectCallback" class="w-32"></Button>
                </div>
            </div>
        </template>
    </ConfirmDialog>
    <div class="card flex justify-center">
        <Button @click="requireConfirmation()" label="Save"></Button>
    </div>
    <Toast />
</template>

<script>
export default {
    methods: {
        requireConfirmation() {
            this.$confirm.require({
                group: 'headless',
                header: 'Are you sure?',
                message: 'Please confirm to proceed.',
                accept: () => {
                    this.$toast.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
                },
                reject: () => {
                    this.$toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
                }
            });
        }
    }
};
<\/script>
`,composition:`
<template>
    <ConfirmDialog group="headless">
        <template #container="{ message, acceptCallback, rejectCallback }">
            <div class="flex flex-col items-center p-8 bg-surface-0 dark:bg-surface-900 rounded">
                <div class="rounded-full bg-primary text-primary-contrast inline-flex justify-center items-center h-24 w-24 -mt-20">
                    <i class="pi pi-question !text-4xl"></i>
                </div>
                <span class="font-bold text-2xl block mb-2 mt-6">{{ message.header }}</span>
                <p class="mb-0">{{ message.message }}</p>
                <div class="flex items-center gap-2 mt-6">
                    <Button label="Save" @click="acceptCallback"></Button>
                    <Button label="Cancel" variant="outlined" @click="rejectCallback"></Button>
                </div>
            </div>
        </template>
    </ConfirmDialog>
    <div class="card flex justify-center">
        <Button @click="requireConfirmation()" label="Save"></Button>
    </div>
    <Toast />
</template>

<script setup>
import { useConfirm } from "@wawjs/vue-prime/useconfirm";
import { useToast } from "@wawjs/vue-prime/usetoast";

const confirm = useConfirm();
const toast = useToast();

const requireConfirmation = () => {
    confirm.require({
        group: 'headless',
        header: 'Are you sure?',
        message: 'Please confirm to proceed.',
        accept: () => {
            toast.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
        }
    });
};
<\/script>
`}}},methods:{requireConfirmation(){this.$confirm.require({group:`headless`,header:`Are you sure?`,message:`Please confirm to proceed.`,accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},L={class:`flex flex-col items-center p-8 bg-surface-0 dark:bg-surface-900 rounded`},R={class:`font-bold text-2xl block mb-2 mt-6`},z={class:`mb-0`},B={class:`flex items-center gap-2 mt-6`},V={class:`card flex justify-center`};function H(e,s,l,f,h,_){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...s[1]||=[n(`p`,null,[r(`Headless mode is enabled by defining a `),n(`i`,null,`container`),r(` slot that lets you implement entire confirmation UI instead of the default elements.`)],-1)]]),_:1},16),c(y,{group:`headless`},{container:m(({message:e,acceptCallback:t,rejectCallback:r})=>[n(`div`,L,[s[2]||=n(`div`,{class:`rounded-full bg-primary text-primary-contrast inline-flex justify-center items-center h-24 w-24 -mt-20`},[n(`i`,{class:`pi pi-question !text-4xl`})],-1),n(`span`,R,i(e.header),1),n(`p`,z,i(e.message),1),n(`div`,B,[c(p,{label:`Save`,onClick:t,class:`w-32`},null,8,[`onClick`]),c(p,{label:`Cancel`,variant:`outlined`,onClick:r,class:`w-32`},null,8,[`onClick`])])])]),_:1}),n(`div`,V,[c(p,{onClick:s[0]||=e=>_.requireConfirmation(),label:`Save`})]),c(v,{code:h.code},null,8,[`code`])],64)}var U=l(I,[[`render`,H]]),W={data(){return{code:{basic:`
import ConfirmDialog from '@wawjs/vue-prime/confirmdialog';
`}}}};function G(e,n,r,i,s,l){return d(),t(o,null,[c(g,u(a(e.$attrs)),null,16),c(v,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var te=l(W,[[`render`,G]]),K={data(){return{code:{basic:`
<ConfirmDialog group="positioned"></ConfirmDialog>
<div class="flex flex-wrap justify-center gap-2 mb-4">
    <Button @click="confirmPosition('left')" icon="pi pi-arrow-right" label="Left" severity="secondary" style="min-width: 10rem"></Button>
    <Button @click="confirmPosition('right')" icon="pi pi-arrow-left" label="Right" severity="secondary" style="min-width: 10rem"></Button>
</div>
<div class="flex flex-wrap justify-center gap-2 mb-4">
    <Button @click="confirmPosition('topleft')" icon="pi pi-arrow-down-right" label="TopLeft" severity="secondary" style="min-width: 10rem"></Button>
    <Button @click="confirmPosition('top')" icon="pi pi-arrow-down" label="Top" severity="secondary" style="min-width: 10rem"></Button>
    <Button @click="confirmPosition('topright')" icon="pi pi-arrow-down-left" label="TopRight" severity="secondary" style="min-width: 10rem"></Button>
</div>
<div class="flex flex-wrap justify-center gap-2">
    <Button @click="confirmPosition('bottomleft')" icon="pi pi-arrow-up-right" label="BottomLeft" severity="secondary" style="min-width: 10rem"></Button>
    <Button @click="confirmPosition('bottom')" icon="pi pi-arrow-up" label="Bottom" severity="secondary" style="min-width: 10rem"></Button>
    <Button @click="confirmPosition('bottomright')" icon="pi pi-arrow-up-left" label="BottomRight" severity="secondary" style="min-width: 10rem"></Button>
</div>
`,options:`
<template>
    <Toast />
    <ConfirmDialog group="positioned"></ConfirmDialog>
    <div class="card">
        <div class="flex flex-wrap justify-center gap-2 mb-4">
            <Button @click="confirmPosition('left')" icon="pi pi-arrow-right" label="Left" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('right')" icon="pi pi-arrow-left" label="Right" severity="secondary" style="min-width: 10rem"></Button>
        </div>
        <div class="flex flex-wrap justify-center gap-2 mb-4">
            <Button @click="confirmPosition('topleft')" icon="pi pi-arrow-down-right" label="TopLeft" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('top')" icon="pi pi-arrow-down" label="Top" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('topright')" icon="pi pi-arrow-down-left" label="TopRight" severity="secondary" style="min-width: 10rem"></Button>
        </div>
        <div class="flex flex-wrap justify-center gap-2">
            <Button @click="confirmPosition('bottomleft')" icon="pi pi-arrow-up-right" label="BottomLeft" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('bottom')" icon="pi pi-arrow-up" label="Bottom" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('bottomright')" icon="pi pi-arrow-up-left" label="BottomRight" severity="secondary" style="min-width: 10rem"></Button>
        </div>
    </div>
</template>

<script>
export default {
    methods: {
        confirmPosition(position) {
            this.$confirm.require({
                group: 'positioned',
                message: 'Are you sure you want to proceed?',
                header: 'Confirmation',
                icon: 'pi pi-info-circle',
                position: position,
                rejectClass: 'p-button-secondary p-button-text',
                rejectProps: {
                    label: 'Cancel',
                    severity: 'secondary',
                    text: true
                },
                acceptProps: {
                    label: 'Save',
                    text: true
                },
                accept: () => {
                    this.$toast.add({ severity: 'info', summary: 'Confirmed', detail: 'Request submitted', life: 3000 });
                },
                reject: () => {
                    this.$toast.add({ severity: 'error', summary: 'Rejected', detail: 'Process incomplete', life: 3000 });
                }
            });
        },
    }
};
<\/script>
`,composition:`
<template>
    <Toast />
    <ConfirmDialog group="positioned"></ConfirmDialog>
    <div class="card">
        <div class="flex flex-wrap justify-center gap-2 mb-4">
            <Button @click="confirmPosition('left')" icon="pi pi-arrow-right" label="Left" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('right')" icon="pi pi-arrow-left" label="Right" severity="secondary" style="min-width: 10rem"></Button>
        </div>
        <div class="flex flex-wrap justify-center gap-2 mb-4">
            <Button @click="confirmPosition('topleft')" icon="pi pi-arrow-down-right" label="TopLeft" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('top')" icon="pi pi-arrow-down" label="Top" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('topright')" icon="pi pi-arrow-down-left" label="TopRight" severity="secondary" style="min-width: 10rem"></Button>
        </div>
        <div class="flex flex-wrap justify-center gap-2">
            <Button @click="confirmPosition('bottomleft')" icon="pi pi-arrow-up-right" label="BottomLeft" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('bottom')" icon="pi pi-arrow-up" label="Bottom" severity="secondary" style="min-width: 10rem"></Button>
            <Button @click="confirmPosition('bottomright')" icon="pi pi-arrow-up-left" label="BottomRight" severity="secondary" style="min-width: 10rem"></Button>
        </div>
    </div>
</template>

<script setup>
import { useConfirm } from "@wawjs/vue-prime/useconfirm";
import { useToast } from "@wawjs/vue-prime/usetoast";

const confirm = useConfirm();
const toast = useToast();

const confirmPosition = (position) => {
    confirm.require({
        group: 'positioned',
        message: 'Are you sure you want to proceed?',
        header: 'Confirmation',
        icon: 'pi pi-info-circle',
        position: position,
        rejectProps: {
            label: 'Cancel',
            severity: 'secondary',
            text: true
        },
        acceptProps: {
            label: 'Save',
            text: true
        },
        accept: () => {
            toast.add({ severity: 'info', summary: 'Confirmed', detail: 'Request submitted', life: 3000 });
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'Process incomplete', life: 3000 });
        }
    });
};
<\/script>
`}}},methods:{confirmPosition(e){this.$confirm.require({group:`positioned`,message:`Are you sure you want to proceed?`,header:`Confirmation`,icon:`pi pi-info-circle`,position:e,rejectProps:{label:`Cancel`,severity:`secondary`,text:!0},acceptProps:{label:`Save`,text:!0},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`Request submitted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`Process incomplete`,life:3e3})}})}}},q={class:`card`},J={class:`flex flex-wrap justify-center gap-2 mb-4`},Y={class:`flex flex-wrap justify-center gap-2 mb-4`},X={class:`flex flex-wrap justify-center gap-2`};function Z(e,i,s,l,f,h){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...i[8]||=[n(`p`,null,[r(`The `),n(`i`,null,`position`),r(` property of the confirm options specifies the location of the Dialog.`)],-1)]]),_:1},16),c(y,{group:`positioned`}),n(`div`,q,[n(`div`,J,[c(p,{onClick:i[0]||=e=>h.confirmPosition(`left`),icon:`pi pi-arrow-right`,label:`Left`,severity:`secondary`,style:{"min-width":`10rem`}}),c(p,{onClick:i[1]||=e=>h.confirmPosition(`right`),icon:`pi pi-arrow-left`,label:`Right`,severity:`secondary`,style:{"min-width":`10rem`}})]),n(`div`,Y,[c(p,{onClick:i[2]||=e=>h.confirmPosition(`topleft`),icon:`pi pi-arrow-down-right`,label:`TopLeft`,severity:`secondary`,style:{"min-width":`10rem`}}),c(p,{onClick:i[3]||=e=>h.confirmPosition(`top`),icon:`pi pi-arrow-down`,label:`Top`,severity:`secondary`,style:{"min-width":`10rem`}}),c(p,{onClick:i[4]||=e=>h.confirmPosition(`topright`),icon:`pi pi-arrow-down-left`,label:`TopRight`,severity:`secondary`,style:{"min-width":`10rem`}})]),n(`div`,X,[c(p,{onClick:i[5]||=e=>h.confirmPosition(`bottomleft`),icon:`pi pi-arrow-up-right`,label:`BottomLeft`,severity:`secondary`,style:{"min-width":`10rem`}}),c(p,{onClick:i[6]||=e=>h.confirmPosition(`bottom`),icon:`pi pi-arrow-up`,label:`Bottom`,severity:`secondary`,style:{"min-width":`10rem`}}),c(p,{onClick:i[7]||=e=>h.confirmPosition(`bottomright`),icon:`pi pi-arrow-up-left`,label:`BottomRight`,severity:`secondary`,style:{"min-width":`10rem`}})])]),c(v,{code:f.code},null,8,[`code`])],64)}var Q=l(K,[[`render`,Z]]),ne={data(){return{code:{basic:`
<ConfirmDialog group="templating">
    <template #message="slotProps">
        <div class="flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700">
            <i :class="slotProps.message.icon" class="!text-6xl text-primary-500"></i>
            <p>{{ slotProps.message.message }}</p>
        </div>
    </template>
</ConfirmDialog>
<Button @click="showTemplate()" label="Save"></Button>
`,options:`
<template>
    <ConfirmDialog group="templating">
        <template #message="slotProps">
            <div class="flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700">
                <i :class="slotProps.message.icon" class="!text-6xl text-primary-500"></i>
                <p>{{ slotProps.message.message }}</p>
            </div>
        </template>
    </ConfirmDialog>
    <div class="card flex justify-center">
        <Button @click="showTemplate()" label="Save"></Button>
    </div>
    <Toast />
</template>

<script>
export default {
    methods: {
        showTemplate() {
            this.$confirm.require({
                group: 'templating',
                header: 'Confirmation',
                message: 'Please confirm to proceed moving forward.',
                icon: 'pi pi-exclamation-circle',
                rejectProps: {
                    label: 'Cancel',
                    icon: 'pi pi-times',
                    outlined: true,
                    size: 'small'
                },
                acceptProps: {
                    label: 'Save',
                    icon: 'pi pi-check',
                    size: 'small'
                },
                accept: () => {
                    this.$toast.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
                },
                reject: () => {
                    this.$toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
                }
            });
        }
    }
};
<\/script>
`,composition:`
<template>
    <ConfirmDialog group="templating">
        <template #message="slotProps">
            <div class="flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700">
                <i :class="slotProps.message.icon" class="!text-6xl text-primary-500"></i>
                <p>{{ slotProps.message.message }}</p>
            </div>
        </template>
    </ConfirmDialog>
    <div class="card flex justify-center">
        <Button @click="showTemplate()" label="Save"></Button>
    </div>
    <Toast />
</template>

<script setup>
import { useConfirm } from "@wawjs/vue-prime/useconfirm";
import { useToast } from "@wawjs/vue-prime/usetoast";

const confirm = useConfirm();
const toast = useToast();

const showTemplate = () => {
    confirm.require({
        group: 'templating',
        header: 'Confirmation',
        message: 'Please confirm to proceed moving forward.',
        icon: 'pi pi-exclamation-circle',
        rejectProps: {
            label: 'Cancel',
            icon: 'pi pi-times',
            outlined: true,
            size: 'small'
        },
        acceptProps: {
            label: 'Save',
            icon: 'pi pi-check',
            size: 'small'
        },
        accept: () => {
            toast.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted', life: 3000 });
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
        }
    });
};
<\/script>
`}}},methods:{showTemplate(){this.$confirm.require({group:`templating`,header:`Confirmation`,message:`Please confirm to proceed moving forward.`,icon:`pi pi-exclamation-circle`,rejectProps:{label:`Cancel`,icon:`pi pi-times`,outlined:!0,size:`small`},acceptProps:{label:`Save`,icon:`pi pi-check`,size:`small`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},re={class:`flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700`},ie={class:`card flex justify-center`};function ae(r,s,l,f,h,_){return d(),t(o,null,[c(g,u(a(r.$attrs)),{default:m(()=>[...s[1]||=[n(`p`,null,`Templating allows customizing the message content.`,-1)]]),_:1},16),c(y,{group:`templating`},{message:m(t=>[n(`div`,re,[n(`i`,{class:e([t.message.icon,`!text-6xl text-primary-500`])},null,2),n(`p`,null,i(t.message.message),1)])]),_:1}),n(`div`,ie,[c(p,{onClick:s[0]||=e=>_.showTemplate(),label:`Save`})]),c(v,{code:h.code},null,8,[`code`])],64)}var oe=l(ne,[[`render`,ae]]),se={data(){return{docs:[{data:C(`ConfirmDialog`),key:`ConfirmDialog`}]}},mounted(){this.$confirm.require({group:`ptviewer`,appendTo:`#doc-ptviewer`,modal:!1,message:`Are you sure you want to proceed?`,header:`Confirmation`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}};function ce(e,t,n,r,i,a){return d(),s(w,{docs:i.docs},{default:m(()=>[c(y,{group:`ptviewer`,"pt:mask":`!relative`,class:`!my-auto`})]),_:1},8,[`docs`])}var le=l(se,[[`render`,ce]]),ue={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:le},{id:`pt.doc.confirmdialog`,label:`ConfirmDialog PT Options`,component:b,data:C(`ConfirmDialog`)}]}}},de={class:`doc-main`};function fe(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,de,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ConfirmDialog Pass Through`)],-1),c(h,{docs:s.docs},null,8,[`docs`])]),c(_,{docs:s.docs},null,8,[`docs`])],64)}var pe=l(ue,[[`render`,fe]]),$={};function me(e,t){return d(),s(g,u(a(e.$attrs)),{default:m(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var he=l($,[[`render`,me]]),ge={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:ee(`ConfirmDialog`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:S(`ConfirmDialog`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`confirmdialog`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:he}]}]}}},_e={class:`doc-main`};function ve(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,_e,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ConfirmDialog Theming`)],-1),c(h,{docs:s.docs},null,8,[`docs`])]),c(_,{docs:s.docs},null,8,[`docs`])],64)}var ye=l(ge,[[`render`,ve]]),be={data(){return{docs:[{id:`import`,label:`Import`,component:te},{id:`confirmation-service`,label:`Service`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`position`,label:`Position`,component:Q},{id:`template`,label:`Template`,component:oe},{id:`headless`,label:`Headless`,component:U},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:pe,themingDoc:ye}}};function xe(e,t,n,r,i,a){return d(),s(x,{title:`Vue Confirmation Dialog Component`,header:`ConfirmDialog`,description:`ConfirmDialog uses a Dialog UI that is integrated with the Confirmation API.`,componentDocs:i.docs,apiDocs:[`ConfirmDialog`,`ConfirmationService-UseConfirm`,`ConfirmationOptions`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Se=l(be,[[`render`,xe]]);export{Se as default};