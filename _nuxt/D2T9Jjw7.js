import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BA33lhN7.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={data(){return{code1:{basic:`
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
`}}}};function D(e,t,n,s,c,d){let p=x,m=_;return i(),a(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` ConfirmDialog component uses `),l(`i`,null,`alertdialog`),u(` role along with `),l(`i`,null,`aria-labelledby`),u(` referring to the header element however any attribute is passed to the root element so you may use `),l(`i`,null,`aria-labelledby`),u(` to override this default behavior. In addition `),l(`i`,null,`aria-modal`),u(` is added since focus is kept within the popup. `)],-1),t[2]||=l(`p`,null,[u(` When `),l(`i`,null,`require`),u(` method of the `),l(`i`,null,`$confirm`),u(` instance is used and a trigger is passed as a parameter, ConfirmDialog adds `),l(`i`,null,`aria-expanded`),u(` state attribute and `),l(`i`,null,`aria-controls`),u(` to the trigger so that the relation between the trigger and the dialog is defined. `)],-1),f(p,o({code:c.code1,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),f(p,o({code:c.code2,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=l(`h3`,null,`Overlay Keyboard Support`,-1),t[4]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the next the focusable element within the dialog.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the previous the focusable element within the dialog.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`Closes the dialog.`)])])])],-1),t[5]||=l(`h3`,null,`Buttons Keyboard Support`,-1),t[6]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Closes the dialog.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Closes the dialog.`)])])])],-1)]),_:1},16)}var O=m(E,[[`render`,D]]),k={data(){return{code:{basic:`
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
`}}},methods:{confirm1(){this.$confirm.require({message:`Are you sure you want to proceed?`,header:`Confirmation`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})},confirm2(){this.$confirm.require({message:`Do you want to delete this record?`,header:`Danger Zone`,icon:`pi pi-info-circle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Delete`,severity:`danger`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`Record deleted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},A={class:`card flex flex-wrap gap-2 justify-center`};function j(e,t,a,o,m,g){let v=_,y=p,b=h,S=x;return i(),s(c,null,[f(v,n(d(e.$attrs)),{default:r(()=>[...t[2]||=[l(`p`,null,[u(`ConfirmDialog is displayed by calling the `),l(`i`,null,`require`),u(` method of the `),l(`i`,null,`$confirm`),u(` instance by passing the options to customize the Dialog. The `),l(`i`,null,`target`),u(` attribute is mandatory to align the popup to its referrer.`)],-1)]]),_:1},16),f(y),l(`div`,A,[f(b,{onClick:t[0]||=e=>g.confirm1(),label:`Save`,variant:`outlined`}),f(b,{onClick:t[1]||=e=>g.confirm2(),label:`Delete`,severity:`danger`,variant:`outlined`})]),f(S,{code:m.code},null,8,[`code`])],64)}var M=m(k,[[`render`,j]]),N={data(){return{code1:{basic:`
import {createApp} from 'vue';
import ConfirmationService from '@wawjs/vue-prime/confirmationservice';

const app = createApp(App);
app.use(ConfirmationService);
`},code2:{basic:`
import { useConfirm } from "@wawjs/vue-prime/useconfirm";

const confirm = useConfirm();
`}}}};function P(e,t,a,o,p,m){let h=_,g=x;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`ConfirmDialog is controlled via the `),l(`i`,null,`ConfirmationService`),u(` that needs to be installed as an application plugin.`)],-1)]]),_:1},16),f(g,{code:p.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=l(`div`,{class:`doc-section-description`},[l(`p`,null,[u(`The service is available with the `),l(`i`,null,`useConfirm`),u(` function for Composition API or using the `),l(`i`,null,`$confirm`),u(` property of the application for Options API.`)])],-1),f(g,{code:p.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=m(N,[[`render`,P]]),I={data(){return{code:{basic:`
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
`}}},methods:{requireConfirmation(){this.$confirm.require({group:`headless`,header:`Are you sure?`,message:`Please confirm to proceed.`,accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},L={class:`flex flex-col items-center p-8 bg-surface-0 dark:bg-surface-900 rounded`},R={class:`font-bold text-2xl block mb-2 mt-6`},z={class:`mb-0`},B={class:`flex items-center gap-2 mt-6`},V={class:`card flex justify-center`};function H(t,a,o,m,g,v){let y=_,b=h,S=p,C=x;return i(),s(c,null,[f(y,n(d(t.$attrs)),{default:r(()=>[...a[1]||=[l(`p`,null,[u(`Headless mode is enabled by defining a `),l(`i`,null,`container`),u(` slot that lets you implement entire confirmation UI instead of the default elements.`)],-1)]]),_:1},16),f(S,{group:`headless`},{container:r(({message:t,acceptCallback:n,rejectCallback:r})=>[l(`div`,L,[a[2]||=l(`div`,{class:`rounded-full bg-primary text-primary-contrast inline-flex justify-center items-center h-24 w-24 -mt-20`},[l(`i`,{class:`pi pi-question !text-4xl`})],-1),l(`span`,R,e(t.header),1),l(`p`,z,e(t.message),1),l(`div`,B,[f(b,{label:`Save`,onClick:n,class:`w-32`},null,8,[`onClick`]),f(b,{label:`Cancel`,variant:`outlined`,onClick:r,class:`w-32`},null,8,[`onClick`])])])]),_:1}),l(`div`,V,[f(b,{onClick:a[0]||=e=>v.requireConfirmation(),label:`Save`})]),f(C,{code:g.code},null,8,[`code`])],64)}var U=m(I,[[`render`,H]]),W={data(){return{code:{basic:`
import ConfirmDialog from '@wawjs/vue-prime/confirmdialog';
`}}}};function G(e,t,r,a,o,l){let u=_,p=x;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var K=m(W,[[`render`,G]]),q={data(){return{code:{basic:`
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
`}}},methods:{confirmPosition(e){this.$confirm.require({group:`positioned`,message:`Are you sure you want to proceed?`,header:`Confirmation`,icon:`pi pi-info-circle`,position:e,rejectProps:{label:`Cancel`,severity:`secondary`,text:!0},acceptProps:{label:`Save`,text:!0},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`Request submitted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`Process incomplete`,life:3e3})}})}}},J={class:`card`},te={class:`flex flex-wrap justify-center gap-2 mb-4`},Y={class:`flex flex-wrap justify-center gap-2 mb-4`},X={class:`flex flex-wrap justify-center gap-2`};function Z(e,t,a,o,m,g){let v=_,y=p,b=h,S=x;return i(),s(c,null,[f(v,n(d(e.$attrs)),{default:r(()=>[...t[8]||=[l(`p`,null,[u(`The `),l(`i`,null,`position`),u(` property of the confirm options specifies the location of the Dialog.`)],-1)]]),_:1},16),f(y,{group:`positioned`}),l(`div`,J,[l(`div`,te,[f(b,{onClick:t[0]||=e=>g.confirmPosition(`left`),icon:`pi pi-arrow-right`,label:`Left`,severity:`secondary`,style:{"min-width":`10rem`}}),f(b,{onClick:t[1]||=e=>g.confirmPosition(`right`),icon:`pi pi-arrow-left`,label:`Right`,severity:`secondary`,style:{"min-width":`10rem`}})]),l(`div`,Y,[f(b,{onClick:t[2]||=e=>g.confirmPosition(`topleft`),icon:`pi pi-arrow-down-right`,label:`TopLeft`,severity:`secondary`,style:{"min-width":`10rem`}}),f(b,{onClick:t[3]||=e=>g.confirmPosition(`top`),icon:`pi pi-arrow-down`,label:`Top`,severity:`secondary`,style:{"min-width":`10rem`}}),f(b,{onClick:t[4]||=e=>g.confirmPosition(`topright`),icon:`pi pi-arrow-down-left`,label:`TopRight`,severity:`secondary`,style:{"min-width":`10rem`}})]),l(`div`,X,[f(b,{onClick:t[5]||=e=>g.confirmPosition(`bottomleft`),icon:`pi pi-arrow-up-right`,label:`BottomLeft`,severity:`secondary`,style:{"min-width":`10rem`}}),f(b,{onClick:t[6]||=e=>g.confirmPosition(`bottom`),icon:`pi pi-arrow-up`,label:`Bottom`,severity:`secondary`,style:{"min-width":`10rem`}}),f(b,{onClick:t[7]||=e=>g.confirmPosition(`bottomright`),icon:`pi pi-arrow-up-left`,label:`BottomRight`,severity:`secondary`,style:{"min-width":`10rem`}})])]),f(S,{code:m.code},null,8,[`code`])],64)}var Q=m(q,[[`render`,Z]]),ne={data(){return{code:{basic:`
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
`}}},methods:{showTemplate(){this.$confirm.require({group:`templating`,header:`Confirmation`,message:`Please confirm to proceed moving forward.`,icon:`pi pi-exclamation-circle`,rejectProps:{label:`Cancel`,icon:`pi pi-times`,outlined:!0,size:`small`},acceptProps:{label:`Save`,icon:`pi pi-check`,size:`small`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},re={class:`flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700`},ie={class:`card flex justify-center`};function ae(a,o,u,m,g,v){let y=_,b=p,S=h,C=x;return i(),s(c,null,[f(y,n(d(a.$attrs)),{default:r(()=>[...o[1]||=[l(`p`,null,`Templating allows customizing the message content.`,-1)]]),_:1},16),f(b,{group:`templating`},{message:r(n=>[l(`div`,re,[l(`i`,{class:t([n.message.icon,`!text-6xl text-primary-500`])},null,2),l(`p`,null,e(n.message.message),1)])]),_:1}),l(`div`,ie,[f(S,{onClick:o[0]||=e=>v.showTemplate(),label:`Save`})]),f(C,{code:g.code},null,8,[`code`])],64)}var oe=m(ne,[[`render`,ae]]),se={data(){return{docs:[{data:w(`ConfirmDialog`),key:`ConfirmDialog`}]}},mounted(){this.$confirm.require({group:`ptviewer`,appendTo:`#doc-ptviewer`,modal:!1,message:`Are you sure you want to proceed?`,header:`Confirmation`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}};function ce(e,t,n,o,s,c){let l=p,u=ee;return i(),a(u,{docs:s.docs},{default:r(()=>[f(l,{group:`ptviewer`,"pt:mask":`!relative`,class:`!my-auto`})]),_:1},8,[`docs`])}var le=m(se,[[`render`,ce]]),ue={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:le},{id:`pt.doc.confirmdialog`,label:`ConfirmDialog PT Options`,component:y,data:w(`ConfirmDialog`)}]}}},de={class:`doc-main`};function fe(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,de,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ConfirmDialog Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var pe=m(ue,[[`render`,fe]]),$={};function me(e,t){let o=_;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var he=m($,[[`render`,me]]),ge={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`ConfirmDialog`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`ConfirmDialog`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`confirmdialog`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:he}]}]}}},_e={class:`doc-main`};function ve(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,_e,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ConfirmDialog Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ye=m(ge,[[`render`,ve]]),be={data(){return{docs:[{id:`import`,label:`Import`,component:K},{id:`confirmation-service`,label:`Service`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`position`,label:`Position`,component:Q},{id:`template`,label:`Template`,component:oe},{id:`headless`,label:`Headless`,component:U},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:pe,themingDoc:ye}}};function xe(e,t,n,r,o,s){let c=b;return i(),a(c,{title:`Vue Confirmation Dialog Component`,header:`ConfirmDialog`,description:`ConfirmDialog uses a Dialog UI that is integrated with the Confirmation API.`,componentDocs:o.docs,apiDocs:[`ConfirmDialog`,`ConfirmationService-UseConfirm`,`ConfirmationOptions`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Se=m(be,[[`render`,xe]]);export{Se as default};