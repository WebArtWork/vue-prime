import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./DtUVqnHE.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={data(){return{code1:{basic:`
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
`}}}};function D(e,t,n,s,c,d){let p=x,m=_;return i(),a(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` ConfirmPopup component uses `),l(`i`,null,`alertdialog`),u(` role and since any attribute is passed to the root element you may define attributes like `),l(`i`,null,`aria-label`),u(` or `),l(`i`,null,`aria-labelledby`),u(` to describe the popup contents. In addition `),l(`i`,null,`aria-modal`),u(` is added since focus is kept within the popup. `)],-1),t[2]||=l(`p`,null,[u(` When `),l(`i`,null,`require`),u(` method of the `),l(`i`,null,`$confirm`),u(` instance is used and a trigger is passed as a parameter, ConfirmPopup adds `),l(`i`,null,`aria-expanded`),u(` state attribute and `),l(`i`,null,`aria-controls`),u(` to the trigger so that the relation between the trigger and the dialog is defined. `)],-1),f(p,o({code:c.code1,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),f(p,o({code:c.code2,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=l(`h3`,null,`Overlay Keyboard Support`,-1),t[4]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the next the focusable element within the popup.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the previous the focusable element within the popup.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`Closes the popup and moves focus to the trigger.`)])])])],-1),t[5]||=l(`h3`,null,`Buttons Keyboard Support`,-1),t[6]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Triggers the action, closes the popup and moves focus to the trigger.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Triggers the action, closes the popup and moves focus to the trigger.`)])])])],-1)]),_:1},16)}var O=m(E,[[`render`,D]]),k={data(){return{code:{basic:`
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
`}}},methods:{confirm1(e){this.$confirm.require({target:e.currentTarget,message:`Are you sure you want to proceed?`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})},confirm2(e){this.$confirm.require({target:e.currentTarget,message:`Do you want to delete this record?`,icon:`pi pi-info-circle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Delete`,severity:`danger`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`Record deleted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},A={class:`card flex flex-wrap gap-2 justify-center`};function j(e,t,a,o,m,g){let v=_,y=p,b=h,S=x;return i(),s(c,null,[f(v,n(d(e.$attrs)),{default:r(()=>[...t[2]||=[l(`p`,null,[u(`ConfirmPopup is displayed by calling the `),l(`i`,null,`require`),u(` method of the `),l(`i`,null,`$confirm`),u(` instance by passing the options to customize the Popup. The `),l(`i`,null,`target`),u(` attribute is mandatory to align the popup to its referrer.`)],-1)]]),_:1},16),f(y),l(`div`,A,[f(b,{onClick:t[0]||=e=>g.confirm1(e),label:`Save`,variant:`outlined`}),f(b,{onClick:t[1]||=e=>g.confirm2(e),label:`Delete`,severity:`danger`,variant:`outlined`})]),f(S,{code:m.code},null,8,[`code`])],64)}var M=m(k,[[`render`,j]]),N={data(){return{code1:{basic:`
import {createApp} from 'vue';
import ConfirmationService from '@wawjs/vue-prime/confirmationservice';

const app = createApp(App);
app.use(ConfirmationService);
`},code2:{basic:`
import { useConfirm } from "@wawjs/vue-prime/useconfirm";

const confirm = useConfirm();
`}}}};function P(e,t,a,o,p,m){let h=_,g=x;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`ConfirmPopup is controlled via the `),l(`i`,null,`ConfirmationService`),u(` that needs to be installed as an application plugin.`)],-1)]]),_:1},16),f(g,{code:p.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=l(`div`,{class:`doc-section-description`},[l(`p`,null,[u(`The service is available with the `),l(`i`,null,`useConfirm`),u(` function for Composition API or using the `),l(`i`,null,`$confirm`),u(` property of the application for Options API.`)])],-1),f(g,{code:p.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=m(N,[[`render`,P]]),I={data(){return{code:{basic:`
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
`}}},methods:{requireConfirmation(e){this.$confirm.require({target:e.currentTarget,group:`headless`,message:`Save your current process?`,accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},L={class:`rounded p-4`},R={class:`flex items-center gap-2 mt-4`},z={class:`card flex justify-center`};function B(t,a,o,m,g,v){let y=_,b=h,S=p,C=x;return i(),s(c,null,[f(y,n(d(t.$attrs)),{default:r(()=>[...a[1]||=[l(`p`,null,[u(`Headless mode is enabled by defining a `),l(`i`,null,`container`),u(` slot that lets you implement entire confirmation UI instead of the default elements.`)],-1)]]),_:1},16),f(S,{group:`headless`},{container:r(({message:t,acceptCallback:n,rejectCallback:r})=>[l(`div`,L,[l(`span`,null,e(t.message),1),l(`div`,R,[f(b,{label:`Save`,onClick:n,size:`small`},null,8,[`onClick`]),f(b,{label:`Cancel`,variant:`outlined`,onClick:r,severity:`secondary`,size:`small`,text:``},null,8,[`onClick`])])])]),_:1}),l(`div`,z,[f(b,{onClick:a[0]||=e=>v.requireConfirmation(e),label:`Save`})]),f(C,{code:g.code},null,8,[`code`])],64)}var V=m(I,[[`render`,B]]),H={data(){return{code:{basic:`
import ConfirmPopup from '@wawjs/vue-prime/confirmpopup';
`}}}};function U(e,t,r,a,o,l){let u=_,p=x;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var W=m(H,[[`render`,U]]),te={data(){return{code:{basic:`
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
`}}},methods:{showTemplate(e){this.$confirm.require({target:e.currentTarget,group:`templating`,message:`Please confirm to proceed moving forward.`,icon:`pi pi-exclamation-circle`,rejectProps:{icon:`pi pi-times`,label:`Cancel`,outlined:!0},acceptProps:{icon:`pi pi-check`,label:`Confirm`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}},G={class:`flex flex-col items-center w-full gap-4 border-b border-surface-200 dark:border-surface-700 p-4 mb-4 pb-0`},K={class:`card flex justify-center`};function q(a,o,u,m,g,v){let y=_,b=p,S=h,C=x;return i(),s(c,null,[f(y,n(d(a.$attrs)),{default:r(()=>[...o[1]||=[l(`p`,null,`Templating allows customizing the message content.`,-1)]]),_:1},16),f(b,{group:`templating`},{message:r(n=>[l(`div`,G,[l(`i`,{class:t([n.message.icon,`!text-6xl text-primary-500`])},null,2),l(`p`,null,e(n.message.message),1)])]),_:1}),l(`div`,K,[f(S,{onClick:o[0]||=e=>v.showTemplate(e),label:`Save`})]),f(C,{code:g.code},null,8,[`code`])],64)}var J=m(te,[[`render`,q]]),Y={data(){return{docs:[{data:w(`ConfirmPopup`),key:`ConfirmPopup`}]}},methods:{confirm1(e){this.$confirm.require({target:e.currentTarget,message:`Are you sure you want to proceed?`,icon:`pi pi-exclamation-triangle`,rejectProps:{label:`Cancel`,severity:`secondary`,outlined:!0},acceptProps:{label:`Save`},accept:()=>{this.$toast.add({severity:`info`,summary:`Confirmed`,detail:`You have accepted`,life:3e3})},reject:()=>{this.$toast.add({severity:`error`,summary:`Rejected`,detail:`You have rejected`,life:3e3})}})}}};function X(e,t,n,o,s,c){let l=p,u=h,d=ee;return i(),a(d,{docs:s.docs},{default:r(()=>[f(l,{group:`ptviewer`}),f(u,{ref:`btn`,onClick:t[0]||=e=>c.confirm1(e),label:`Open Popup`,outlined:``},null,512)]),_:1},8,[`docs`])}var Z=m(Y,[[`render`,X]]),Q={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Z},{id:`pt.doc.confirmpopup`,label:`ConfirmPopup PT Options`,component:y,data:w(`ConfirmPopup`)}]}}},ne={class:`doc-main`};function re(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,ne,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ConfirmPopup Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ie=m(Q,[[`render`,re]]),ae={};function oe(e,t){let o=_;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=m(ae,[[`render`,oe]]),se={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`ConfirmPopup`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`ConfirmPopup`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`confirmpopup`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ce={class:`doc-main`};function le(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,ce,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ConfirmPopup Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ue=m(se,[[`render`,le]]),de={data(){return{docs:[{id:`import`,label:`Import`,component:W},{id:`confirmation-service`,label:`Service`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`template`,label:`Template`,component:J},{id:`headless`,label:`Headless`,component:V},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:ie,themingDoc:ue}}};function fe(e,t,n,r,o,s){let c=b;return i(),a(c,{title:`Vue Confirmation Popup Component`,header:`ConfirmPopup`,description:`ConfirmPopup displays a confirmation overlay displayed relatively to its target.`,componentDocs:o.docs,apiDocs:[`ConfirmPopup`,`ConfirmationService-UseConfirm`,`ConfirmationOptions`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var pe=m(de,[[`render`,fe]]);export{pe as default};