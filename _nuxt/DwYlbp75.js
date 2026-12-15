//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,jr as u,lr as d,nr as f,t as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./DOkw7HVA.js";import{t as y}from"./Bc0wBSPB.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as ee,r as S,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={data(){return{code1:{basic:`
<ConfirmPopup id="confirm" aria-label="popup" />

<Button @click="openPopup($event)" label="Confirm" id="confirmButton" :aria-expanded="isVisible" :aria-controls="isVisible ? 'confirm' : null" />
`},code2:{basic:`
<script setup>
const confirm = useConfirm();
const isVisible = ref(false);
const openPopup = (event) => {
    confirm.require({
        target: event.currentTarget,
        message: 'Are you sure you want to proceed?',
        header: 'Confirmation',
        onShow: () => {
            isVisible.value = true;
        },
        onHide: () => {
            isVisible.value = false;
        }
    });
}
<\/script>
`}}}};function D(e,t,i,a,o,l){return d(),s(g,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:m(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` ConfirmPopup component uses `),n(`i`,null,`alertdialog`),r(` role and since any attribute is passed to the root element you may define attributes like `),n(`i`,null,`aria-label`),r(` or `),n(`i`,null,`aria-labelledby`),r(` to describe the popup contents. In addition `),n(`i`,null,`aria-modal`),r(` is added since focus is kept within the popup. `)],-1),t[2]||=n(`p`,null,[r(` When `),n(`i`,null,`require`),r(` method of the `),n(`i`,null,`$confirm`),r(` instance is used and a trigger is passed as a parameter, ConfirmPopup adds `),n(`i`,null,`aria-expanded`),r(` state attribute and `),n(`i`,null,`aria-controls`),r(` to the trigger so that the relation between the trigger and the dialog is defined. `)],-1),c(v,f({code:o.code1,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),c(v,f({code:o.code2,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=n(`h3`,null,`Overlay Keyboard Support`,-1),t[4]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next the focusable element within the popup.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the previous the focusable element within the popup.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup and moves focus to the trigger.`)])])])],-1),t[5]||=n(`h3`,null,`Buttons Keyboard Support`,-1),t[6]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Triggers the action, closes the popup and moves focus to the trigger.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Triggers the action, closes the popup and moves focus to the trigger.`)])])])],-1)]),_:1},16)}var O=l(E,[[`render`,D]]),k={data(){return{code:{basic:`
<ConfirmPopup></ConfirmPopup>
<Button @click="confirm1($event)" label="Save" variant="outlined"></Button>
<Button @click="confirm2($event)" label="Delete" severity="danger" variant="outlined"></Button>
`,options:`
<template>
    <Toast />
    <ConfirmPopup></ConfirmPopup>
    <div class="card flex flex-wrap gap-2 justify-center">
        <Button @click="confirm1($event)" label="Save" variant="outlined"></Button>
        <Button @click="confirm2($event)" label="Delete" severity="danger" variant="outlined"></Button>
    </div>
</template>

<script>
export default {
    methods: {
        confirm1(event) {
            this.$confirm.require({
                target: event.currentTarget,
                message: 'Are you sure you want to proceed?',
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
        confirm2(event) {
            this.$confirm.require({
                target: event.currentTarget,
                message: 'Do you want to delete this record?',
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
        },
    }
};
<\/script>
`,composition:`
<template>
    <Toast />
    <ConfirmPopup></ConfirmPopup>
    <div class="card flex flex-wrap gap-2 justify-center">
        <Button @click="confirm1($event)" label="Save" variant="outlined"></Button>
        <Button @click="confirm2($event)" label="Delete" severity="danger" variant="outlined"></Button>
    </div>
</template>

<script setup>
import { useConfirm } from "@wawjs/vue-prime/useconfirm";
import { useToast } from "@wawjs/vue-prime/usetoast";

const confirm = useConfirm();
const toast = useToast();

const confirm1 = (event) => {
    confirm.require({
        target: event.currentTarget,
        message: 'Are you sure you want to proceed?',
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

const confirm2 = (event) => {
    confirm.require({
        target: event.currentTarget,
        message: 'Do you want to delete this record?',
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
            toast.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted', life: 3000 });
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
        }
    });
};
<\/script>
`}}},methods:{confirm1(e){this.$confirm.require({target:e.currentTarget,message:`Are you sure you want to proceed?`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})},confirm2(e){this.$confirm.require({target:e.currentTarget,message:`Do you want to delete this record?`,icon:`pi pi-info-circle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Delete`,severity:`danger`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`Record deleted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},A={class:`card flex flex-wrap gap-2 justify-center`};function j(e,i,s,l,f,h){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...i[2]||=[n(`p`,null,[r(`ConfirmPopup is displayed by calling the `),n(`i`,null,`require`),r(` method of the `),n(`i`,null,`$confirm`),r(` instance by passing the options to customize the Popup. The `),n(`i`,null,`target`),r(` attribute is mandatory to align the popup to its referrer.`)],-1)]]),_:1},16),c(y),n(`div`,A,[c(p,{onClick:i[0]||=e=>h.confirm1(e),label:`Save`,variant:`outlined`}),c(p,{onClick:i[1]||=e=>h.confirm2(e),label:`Delete`,severity:`danger`,variant:`outlined`})]),c(v,{code:f.code},null,8,[`code`])],64)}var M=l(k,[[`render`,j]]),N={data(){return{code1:{basic:`
import {createApp} from 'vue';
import ConfirmationService from '@wawjs/vue-prime/confirmationservice';

const app = createApp(App);
app.use(ConfirmationService);
`},code2:{basic:`
import { useConfirm } from "@wawjs/vue-prime/useconfirm";

const confirm = useConfirm();
`}}}};function P(e,i,s,l,f,p){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...i[0]||=[n(`p`,null,[r(`ConfirmPopup is controlled via the `),n(`i`,null,`ConfirmationService`),r(` that needs to be installed as an application plugin.`)],-1)]]),_:1},16),c(v,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),i[1]||=n(`div`,{class:`doc-section-description`},[n(`p`,null,[r(`The service is available with the `),n(`i`,null,`useConfirm`),r(` function for Composition API or using the `),n(`i`,null,`$confirm`),r(` property of the application for Options API.`)])],-1),c(v,{code:f.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=l(N,[[`render`,P]]),I={data(){return{code:{basic:`
<ConfirmPopup group="headless">
    <template #container="{ message, acceptCallback, rejectCallback }">
        <div class="rounded p-4">
            <span>{{ message.message }}</span>
            <div class="flex items-center gap-2 mt-4">
                <Button label="Save" @click="acceptCallback" size="small"></Button>
                <Button label="Cancel" variant="outlined" @click="rejectCallback" severity="secondary" size="small" text></Button>
            </div>
        </div>
    </template>
</ConfirmPopup>
<Button @click="requireConfirmation($event)" label="Save"></Button>
`,options:`
<template>
    <Toast />
    <ConfirmPopup group="headless">
        <template #container="{ message, acceptCallback, rejectCallback }">
            <div class="rounded p-4">
                <span>{{ message.message }}</span>
                <div class="flex items-center gap-2 mt-4">
                    <Button label="Save" @click="acceptCallback" size="small"></Button>
                    <Button label="Cancel" variant="outlined" @click="rejectCallback" severity="secondary" size="small" text></Button>
                </div>
            </div>
        </template>
    </ConfirmPopup>
    <div class="card flex justify-center">
        <Button @click="requireConfirmation($event)" label="Save"></Button>
    </div>
</template>

<script>
export default {
    methods: {
        requireConfirmation(event) {
            this.$confirm.require({
                target: event.currentTarget,
                group: 'headless',
                message: 'Save your current process?',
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
    <Toast />
    <ConfirmPopup group="headless">
        <template #container="{ message, acceptCallback, rejectCallback }">
            <div class="rounded p-4">
                <span>{{ message.message }}</span>
                <div class="flex items-center gap-2 mt-4">
                    <Button label="Save" @click="acceptCallback" size="small"></Button>
                    <Button label="Cancel" variant="outlined" @click="rejectCallback" severity="secondary" size="small" text></Button>
                </div>
            </div>
        </template>
    </ConfirmPopup>
    <div class="card flex justify-center">
        <Button @click="requireConfirmation($event)" label="Save"></Button>
    </div>
</template>

<script setup>
import { useConfirm } from "@wawjs/vue-prime/useconfirm";
import { useToast } from "@wawjs/vue-prime/usetoast";

const confirm = useConfirm();
const toast = useToast();

const requireConfirmation = (event) => {
    confirm.require({
        target: event.currentTarget,
        group: 'headless',
        message: 'Save your current process?',
        accept: () => {
            toast.add({severity:'info', summary:'Confirmed', detail:'You have accepted', life: 3000});
        },
        reject: () => {
            toast.add({severity:'error', summary:'Rejected', detail:'You have rejected', life: 3000});
        }
    });
}
<\/script>
`}}},methods:{requireConfirmation(e){this.$confirm.require({target:e.currentTarget,group:`headless`,message:`Save your current process?`,accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},L={class:`rounded p-4`},R={class:`flex items-center gap-2 mt-4`},z={class:`card flex justify-center`};function B(e,s,l,f,h,_){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...s[1]||=[n(`p`,null,[r(`Headless mode is enabled by defining a `),n(`i`,null,`container`),r(` slot that lets you implement entire confirmation UI instead of the default elements.`)],-1)]]),_:1},16),c(y,{group:`headless`},{container:m(({message:e,acceptCallback:t,rejectCallback:r})=>[n(`div`,L,[n(`span`,null,i(e.message),1),n(`div`,R,[c(p,{label:`Save`,onClick:t,size:`small`},null,8,[`onClick`]),c(p,{label:`Cancel`,variant:`outlined`,onClick:r,severity:`secondary`,size:`small`,text:``},null,8,[`onClick`])])])]),_:1}),n(`div`,z,[c(p,{onClick:s[0]||=e=>_.requireConfirmation(e),label:`Save`})]),c(v,{code:h.code},null,8,[`code`])],64)}var V=l(I,[[`render`,B]]),te={data(){return{code:{basic:`
import ConfirmPopup from '@wawjs/vue-prime/confirmpopup';
`}}}};function H(e,n,r,i,s,l){return d(),t(o,null,[c(g,u(a(e.$attrs)),null,16),c(v,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var U=l(te,[[`render`,H]]),W={data(){return{code:{basic:`
<ConfirmPopup group="templating">
    <template #message="slotProps">
        <div class="flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700 p-4 mb-4 pb-0">
            <i :class="slotProps.message.icon" class="!text-6xl text-primary-500"></i>
            <p>{{ slotProps.message.message }}</p>
        </div>
    </template>
</ConfirmPopup>
<Button @click="showTemplate($event)" label="Save"></Button>
`,options:`
<template>
    <Toast />
    <ConfirmPopup group="templating">
        <template #message="slotProps">
            <div class="flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700 p-4 mb-4 pb-0">
                <i :class="slotProps.message.icon" class="!text-6xl text-primary-500"></i>
                <p>{{ slotProps.message.message }}</p>
            </div>
        </template>
    </ConfirmPopup>
    <div class="card flex justify-center">
        <Button @click="showTemplate($event)" label="Save"></Button>
    </div>
</template>

<script>
export default {
    methods: {
        showTemplate(event) {
            this.$confirm.require({
                target: event.currentTarget,
                group: 'templating',
                message: 'Please confirm to proceed moving forward.',
                icon: 'pi pi-exclamation-circle',
                rejectProps: {
                    icon: 'pi pi-times',
                    label: 'Cancel',
                    outlined: true
                },
                acceptProps: {
                    icon: 'pi pi-check',
                    label: 'Confirm'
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
    <Toast />
    <ConfirmPopup group="templating">
        <template #message="slotProps">
            <div class="flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700 p-4 mb-4 pb-0">
                <i :class="slotProps.message.icon" class="!text-6xl text-primary-500"></i>
                <p>{{ slotProps.message.message }}</p>
            </div>
        </template>
    </ConfirmPopup>
    <div class="card flex justify-center">
        <Button @click="showTemplate($event)" label="Save"></Button>
    </div>
</template>

<script setup>
import { useConfirm } from "@wawjs/vue-prime/useconfirm";
import { useToast } from "@wawjs/vue-prime/usetoast";

const confirm = useConfirm();
const toast = useToast();

const showTemplate = (event) => {
    confirm.require({
        target: event.currentTarget,
        group: 'templating',
        message: 'Please confirm to proceed moving forward.',
        icon: 'pi pi-exclamation-circle',
        rejectProps: {
            icon: 'pi pi-times',
            label: 'Cancel',
            outlined: true
        },
        acceptProps: {
            icon: 'pi pi-check',
            label: 'Confirm'
        },
        accept: () => {
            toast.add({severity:'info', summary:'Confirmed', detail:'You have accepted', life: 3000});
        },
        reject: () => {
            toast.add({severity:'error', summary:'Rejected', detail:'You have rejected', life: 3000});
        }
    });
}
<\/script>
`}}},methods:{showTemplate(e){this.$confirm.require({target:e.currentTarget,group:`templating`,message:`Please confirm to proceed moving forward.`,icon:`pi pi-exclamation-circle`,rejectProps:{icon:`pi pi-times`,label:`Cancel`,outlined:!0},acceptProps:{icon:`pi pi-check`,label:`Confirm`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},G={class:`flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700 p-4 mb-4 pb-0`},K={class:`card flex justify-center`};function q(r,s,l,f,h,_){return d(),t(o,null,[c(g,u(a(r.$attrs)),{default:m(()=>[...s[1]||=[n(`p`,null,`Templating allows customizing the message content.`,-1)]]),_:1},16),c(y,{group:`templating`},{message:m(t=>[n(`div`,G,[n(`i`,{class:e([t.message.icon,`!text-6xl text-primary-500`])},null,2),n(`p`,null,i(t.message.message),1)])]),_:1}),n(`div`,K,[c(p,{onClick:s[0]||=e=>_.showTemplate(e),label:`Save`})]),c(v,{code:h.code},null,8,[`code`])],64)}var J=l(W,[[`render`,q]]),Y={data(){return{docs:[{data:C(`ConfirmPopup`),key:`ConfirmPopup`}]}},methods:{confirm1(e){this.$confirm.require({target:e.currentTarget,message:`Are you sure you want to proceed?`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}};function X(e,t,n,r,i,a){return d(),s(w,{docs:i.docs},{default:m(()=>[c(y,{group:`ptviewer`}),c(p,{ref:`btn`,onClick:t[0]||=e=>a.confirm1(e),label:`Open Popup`,outlined:``},null,512)]),_:1},8,[`docs`])}var Z=l(Y,[[`render`,X]]),Q={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Z},{id:`pt.doc.confirmpopup`,label:`ConfirmPopup PT Options`,component:b,data:C(`ConfirmPopup`)}]}}},ne={class:`doc-main`};function re(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,ne,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ConfirmPopup Pass Through`)],-1),c(h,{docs:s.docs},null,8,[`docs`])]),c(_,{docs:s.docs},null,8,[`docs`])],64)}var ie=l(Q,[[`render`,re]]),ae={};function oe(e,t){return d(),s(g,u(a(e.$attrs)),{default:m(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=l(ae,[[`render`,oe]]),se={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:ee(`ConfirmPopup`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:S(`ConfirmPopup`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`confirmpopup`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ce={class:`doc-main`};function le(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,ce,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ConfirmPopup Theming`)],-1),c(h,{docs:s.docs},null,8,[`docs`])]),c(_,{docs:s.docs},null,8,[`docs`])],64)}var ue=l(se,[[`render`,le]]),de={data(){return{docs:[{id:`import`,label:`Import`,component:U},{id:`confirmation-service`,label:`Service`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`template`,label:`Template`,component:J},{id:`headless`,label:`Headless`,component:V},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:ie,themingDoc:ue}}};function fe(e,t,n,r,i,a){return d(),s(x,{title:`Vue Confirmation Popup Component`,header:`ConfirmPopup`,description:`ConfirmPopup displays a confirmation overlay displayed relatively to its target.`,componentDocs:i.docs,apiDocs:[`ConfirmPopup`,`ConfirmationService-UseConfirm`,`ConfirmationOptions`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var pe=l(de,[[`render`,fe]]);export{pe as default};