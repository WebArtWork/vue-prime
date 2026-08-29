import{Ft as e,H as t,Nt as n,Q as r,R as i,d as a,it as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./DIQzvK5r.js";import{t as g}from"./DwiQ6qc-.js";import{t as _}from"./Z6pe6mLm.js";import{t as v}from"./BDNMzG2s.js";import{t as y}from"#entry";import{t as b}from"./CLyfc9o4.js";import{t as x}from"./jgcYemW9.js";import{n as S,r as C,t as w}from"./YJ0vMrr-.js";import{n as T,t as E}from"./UnDkH7mC.js";import{t as D}from"./DL-XYGXz.js";import{n as ee,r as te,t as O}from"./Dnb0vtka.js";import{t as k}from"./CIbnC4CV.js";import{t as A}from"./CiMBWsLk.js";import{t as j}from"./CSenir33.js";var M={data(){return{code1:{basic:`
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
`}}}};function N(e,t,n,o,c,l){let f=m,h=C;return i(),a(h,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[13]||=u(`h3`,null,`Screen Reader`,-1),t[14]||=u(`p`,null,[d(`Toast component use `),u(`i`,null,`alert`),d(` role that implicitly defines `),u(`i`,null,`aria-live`),d(` as "assertive" and `),u(`i`,null,`aria-atomic`),d(` as "true".`)],-1),u(`p`,null,[t[1]||=d(` Close element is a `,-1),t[2]||=u(`i`,null,`button`,-1),t[3]||=d(` with an `,-1),t[4]||=u(`i`,null,`aria-label`,-1),t[5]||=d(` that refers to the `,-1),t[6]||=u(`i`,null,`aria.close`,-1),t[7]||=d(` property of the `,-1),p(f,{to:`/configuration/#locale`},{default:r(()=>[...t[0]||=[d(`locale`,-1)]]),_:1}),t[8]||=d(` API by default, you may use `,-1),t[9]||=u(`i`,null,`closeButtonProps`,-1),t[10]||=d(` to customize the element and override the default `,-1),t[11]||=u(`i`,null,`aria-label`,-1),t[12]||=d(`. `,-1)]),t[15]||=u(`h3`,null,`Close Button Keyboard Support`,-1),t[16]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Closes the message.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Closes the message.`)])])])],-1)]),_:1},16)}var P=v(M,[[`render`,N]]),F={data(){return{code:{basic:`
<Toast />
<Button label="Show" @click="show()" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <Button label="Show" @click="show()" />
    </div>
</template>

<script>
export default {
    methods: {
        show() {
            this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <Button label="Show" @click="show()" />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const show = () => {
    toast.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3000 });
};
<\/script>
`}}},methods:{show(){this.$toast.add({severity:`info`,summary:`Info`,detail:`Message Content`,life:3e3})}}},I={class:`card flex justify-center`};function L(e,t,a,o,s,d){let m=C,h=y,g=D;return i(),c(l,null,[p(m,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,` Ideal location of a Toast is the main application template so that it can be used by any component within the application. A single message is represented by the Message interface that defines properties such as severity, summary and detail. `,-1)]]),_:1},16),u(`div`,I,[p(h,{label:`Show`,onClick:t[0]||=e=>d.show()})]),p(g,{code:s.code},null,8,[`code`])],64)}var R=v(F,[[`render`,L]]),z={data(){return{visible:!1,progress:0,interval:null,code:{basic:`
<Toast position="top-center" group="headless" @close="visible = false">
    <template #container="{ message, closeCallback }">
        <section class="flex flex-col p-4 gap-4 w-full bg-primary/70 rounded-xl">
            <div class="flex items-center gap-5">
                <i class="pi pi-cloud-upload text-white dark:text-black text-2xl"></i>
                <span class="font-bold text-base text-white dark:text-black">{{ message.summary }}</span>
            </div>
            <div class="flex flex-col gap-2">
                <ProgressBar :value="progress" :showValue="false" :style="{ height: '4px' }" pt:value:class="!bg-primary-50 dark:!bg-primary-900" class="!bg-primary/80"></ProgressBar>
                <label class="text-sm font-bold text-white dark:text-black">{{ progress }}% uploaded</label>
            </div>
            <div class="flex gap-4 mb-4 justify-end">
                <Button label="Another Upload?" size="small" @click="closeCallback"></Button>
                <Button label="Cancel" size="small" @click="closeCallback"></Button>
            </div>
        </section>
    </template>
</Toast>
<Button @click="show" label="View" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast position="top-center" group="headless" @close="visible = false">
            <template #container="{ message, closeCallback }">
                <section class="flex flex-col p-4 gap-4 w-full bg-primary/70 rounded-xl">
                    <div class="flex items-center gap-5">
                        <i class="pi pi-cloud-upload text-white dark:text-black text-2xl"></i>
                        <span class="font-bold text-base text-white dark:text-black">{{ message.summary }}</span>
                    </div>
                    <div class="flex flex-col gap-2">
                        <ProgressBar :value="progress" :showValue="false" :style="{ height: '4px' }" pt:value:class="!bg-primary-50 dark:!bg-primary-900" class="!bg-primary/80"></ProgressBar>
                        <label class="text-sm font-bold text-white dark:text-black">{{ progress }}% uploaded</label>
                    </div>
                    <div class="flex gap-4 mb-4 justify-end">
                        <Button label="Another Upload?" size="small" @click="closeCallback"></Button>
                        <Button label="Cancel" size="small" @click="closeCallback"></Button>
                    </div>
                </section>
            </template>
        </Toast>
        <Button @click="show" label="View" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            visible: false,
            progress: 0,
            interval: null
        }
    },
    beforeUnmount() {
        if (this.interval) {
            clearInterval(this.interval);
        }
    },
    methods: {
        show() {
            if (!this.visible) {
                this.$toast.add({ severity: 'custom', summary: 'Uploading your files.', group: 'headless', styleClass: 'backdrop-blur-lg rounded-2xl' });
                this.visible = true;
                this.progress = 0;

                if (this.interval) {
                    clearInterval(this.interval);
                }

                this.interval = setInterval(() => {
                    if (this.progress <= 100) {
                        this.progress = this.progress + 20;
                    }

                    if (this.progress >= 100) {
                        this.progress = 100;
                        clearInterval(this.interval);
                    }
                }, 1000);
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast position="top-center" group="headless" @close="visible = false">
            <template #container="{ message, closeCallback }">
                <section class="flex flex-col p-4 gap-4 w-full bg-primary/70 rounded-xl">
                    <div class="flex items-center gap-5">
                        <i class="pi pi-cloud-upload text-white dark:text-black text-2xl"></i>
                        <span class="font-bold text-base text-white dark:text-black">{{ message.summary }}</span>
                    </div>
                    <div class="flex flex-col gap-2">
                        <ProgressBar :value="progress" :showValue="false" :style="{ height: '4px' }" pt:value:class="!bg-primary-50 dark:!bg-primary-900" class="!bg-primary/80"></ProgressBar>
                        <label class="text-sm font-bold text-white dark:text-black">{{ progress }}% uploaded</label>
                    </div>
                    <div class="flex gap-4 mb-4 justify-end">
                        <Button label="Another Upload?" size="small" @click="closeCallback"></Button>
                        <Button label="Cancel" size="small" @click="closeCallback"></Button>
                    </div>
                </section>
            </template>
        </Toast>
        <Button @click="show" label="View" />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
import { ref, onUnmounted } from 'vue';
const toast = useToast();
const visible = ref(false);
const progress = ref(0);
const interval = ref();

onUnmounted(() => {
    if (interval.value) {
        clearInterval(interval.value);
    }
})

const show = () => {
    if (!visible.value) {
        toast.add({ severity: 'custom', summary: 'Uploading your files.', group: 'headless', styleClass: 'backdrop-blur-lg rounded-2xl' });
        visible.value = true;
        progress.value = 0;

        if (interval.value) {
            clearInterval(interval.value);
        }

        interval.value = setInterval(() => {
            if (progress.value <= 100) {
                progress.value = progress.value + 20;
            }

            if (progress.value >= 100) {
                progress.value = 100;
                clearInterval(interval.value);
            }
        }, 1000);
    }
};
<\/script>
`}}},beforeUnmount(){this.interval&&clearInterval(this.interval)},methods:{show(){this.visible||(this.$toast.add({severity:`custom`,summary:`Uploading your files.`,group:`headless`,styleClass:`backdrop-blur-lg rounded-2xl`}),this.visible=!0,this.progress=0,this.interval&&clearInterval(this.interval),this.interval=j(()=>{this.progress<=100&&(this.progress+=20),this.progress>=100&&(this.progress=100,clearInterval(this.interval))},1e3))}}},B={class:`card flex justify-center`},V={class:`flex flex-col p-4 gap-4 w-full bg-primary/70 rounded-xl`},H={class:`flex items-center gap-5`},U={class:`font-bold text-base text-white dark:text-black`},W={class:`flex flex-col gap-2`},G={class:`text-sm font-bold text-white dark:text-black`},K={class:`flex gap-4 mb-4 justify-end`};function q(t,a,o,s,m,h){let v=C,b=g,x=y,S=_,w=D;return i(),c(l,null,[p(v,n(f(t.$attrs)),{default:r(()=>[...a[1]||=[u(`p`,null,[d(`Headless mode is enabled by defining a `),u(`i`,null,`container`),d(` slot that lets you implement entire toast UI instead of the default elements.`)],-1)]]),_:1},16),u(`div`,B,[p(S,{position:`top-center`,group:`headless`,onClose:a[0]||=e=>m.visible=!1},{container:r(({message:t,closeCallback:n})=>[u(`section`,V,[u(`div`,H,[a[2]||=u(`i`,{class:`pi pi-cloud-upload text-white dark:text-black text-2xl`},null,-1),u(`span`,U,e(t.summary),1)]),u(`div`,W,[p(b,{value:m.progress,showValue:!1,style:{height:`4px`},"pt:value:class":`!bg-primary-50 dark:!bg-primary-900`,class:`!bg-primary/80`},null,8,[`value`]),u(`label`,G,e(m.progress)+`% uploaded`,1)]),u(`div`,K,[p(x,{label:`Another Upload?`,size:`small`,onClick:n},null,8,[`onClick`]),p(x,{label:`Cancel`,size:`small`,onClick:n},null,8,[`onClick`])])])]),_:1}),p(x,{onClick:h.show,label:`View`},null,8,[`onClick`])]),p(w,{code:m.code},null,8,[`code`])],64)}var J=v(z,[[`render`,q]]),Y={data(){return{code:{basic:`
import Toast from '@wawjs/vue-prime/toast';
`}}}};function X(e,t,r,a,o,s){let u=C,d=D;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Z=v(Y,[[`render`,X]]),Q={data(){return{code:{basic:`
<Toast />
<Button label="Multiple" @click="showMultiple()" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <Button label="Multiple" @click="showMultiple()" />
    </div>
</template>

<script>
export default {
    methods: {
        showMultiple() {
            this.$toast.add({ severity: 'success', summary: 'Success', detail: 'Message Content', life: 3000 });
            this.$toast.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3050 });
            this.$toast.add({ severity: 'warn', summary: 'Warn', detail: 'Message Content', life: 3100 });
            this.$toast.add({ severity: 'error', summary: 'Error', detail: 'Message Content', life: 3150 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <Button label="Multiple" @click="showMultiple()" />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const showMultiple = () => {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Message Content', life: 3000 });
    toast.add({ severity: 'info', summary: 'Info', detail: 'Message Content', life: 3050 });
    toast.add({ severity: 'warn', summary: 'Warn', detail: 'Message Content', life: 3100 });
    toast.add({ severity: 'error', summary: 'Error', detail: 'Message Content', life: 3150 });
};
<\/script>
`}}},methods:{showMultiple(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Message Content`,life:3e3}),this.$toast.add({severity:`info`,summary:`Info`,detail:`Message Content`,life:3050}),this.$toast.add({severity:`warn`,summary:`Warn`,detail:`Message Content`,life:3100}),this.$toast.add({severity:`error`,summary:`Error`,detail:`Message Content`,life:3150})}}},ne={class:`card flex justify-center`};function re(e,t,a,o,s,m){let h=C,g=y,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Multiple messages are displayed by passing an array to the `),u(`i`,null,`show`),d(` method.`)],-1)]]),_:1},16),u(`div`,ne,[p(g,{label:`Multiple`,onClick:t[0]||=e=>m.showMultiple()})]),p(_,{code:s.code},null,8,[`code`])],64)}var ie=v(Q,[[`render`,re]]),ae={data(){return{code:{basic:`
<Toast position="top-left" group="tl" />
<Toast position="bottom-left" group="bl" />
<Toast position="bottom-right" group="br" />

<Button label="Top Left" @click="showTopLeft" />
<Button label="Bottom Left" @click="showBottomLeft" />
<Button label="Bottom Right" @click="showBottomRight" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast position="top-left" group="tl" />
        <Toast position="bottom-left" group="bl" />
        <Toast position="bottom-right" group="br" />

        <div class="flex flex-wrap gap-2">
            <Button label="Top Left" @click="showTopLeft" />
            <Button label="Bottom Left" @click="showBottomLeft" />
            <Button label="Bottom Right" @click="showBottomRight" />
        </div>
    </div>
</template>

<script>
export default {
    methods: {
        showTopLeft() {
            this.$toast.add({ severity: 'info', summary: 'Info Message', detail: 'Message Content', group: 'tl', life: 3000 });
        },
        showBottomLeft() {
            this.$toast.add({ severity: 'warn', summary: 'Warn Message', detail: 'Message Content', group: 'bl', life: 3000 });
        },
        showBottomRight() {
            this.$toast.add({ severity: 'success', summary: 'Success Message', detail: 'Message Content', group: 'br', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast position="top-left" group="tl" />
        <Toast position="bottom-left" group="bl" />
        <Toast position="bottom-right" group="br" />

        <div class="flex flex-wrap gap-2">
            <Button label="Top Left" @click="showTopLeft" />
            <Button label="Bottom Left" @click="showBottomLeft" />
            <Button label="Bottom Right" @click="showBottomRight" />
        </div>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const showTopLeft = () => {
    toast.add({ severity: 'info', summary: 'Info Message', detail: 'Message Content', group: 'tl', life: 3000 });
};

const showBottomLeft = () => {
    toast.add({ severity: 'warn', summary: 'Warn Message', detail: 'Message Content', group: 'bl', life: 3000 });
};

const showBottomRight = () => {
    toast.add({ severity: 'success', summary: 'Success Message', detail: 'Message Content', group: 'br', life: 3000 });
};
<\/script>
`}}},methods:{showTopLeft(){this.$toast.add({severity:`info`,summary:`Info Message`,detail:`Message Content`,group:`tl`,life:3e3})},showBottomLeft(){this.$toast.add({severity:`warn`,summary:`Warn Message`,detail:`Message Content`,group:`bl`,life:3e3})},showBottomRight(){this.$toast.add({severity:`success`,summary:`Success Message`,detail:`Message Content`,group:`br`,life:3e3})}}},oe={class:`card flex justify-center`},se={class:`flex flex-wrap gap-2`};function ce(e,t,a,o,s,m){let h=C,g=y,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`A message can be targeted to a certain Toast component by matching the `),u(`i`,null,`group`),d(` keys whereas location is customized with the `),u(`i`,null,`position`),d(`.`)],-1)]]),_:1},16),u(`div`,oe,[u(`div`,se,[p(g,{label:`Top Left`,onClick:m.showTopLeft},null,8,[`onClick`]),p(g,{label:`Bottom Left`,onClick:m.showBottomLeft},null,8,[`onClick`]),p(g,{label:`Bottom Right`,onClick:m.showBottomRight},null,8,[`onClick`])])]),p(_,{code:s.code},null,8,[`code`])],64)}var le=v(ae,[[`render`,ce]]),ue={data(){return{code:{basic:`
<Toast />
<Button label="Success" severity="success" @click="showSuccess" />
<Button label="Info" severity="info" @click="showInfo" />
<Button label="Warn" severity="warn" @click="showWarn" />
<Button label="Error" severity="danger" @click="showError" />
<Button label="Secondary" severity="secondary" @click="showSecondary" />
<Button label="Contrast" severity="contrast" @click="showContrast" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <div class="flex flex-wrap gap-2">
            <Button label="Success" severity="success" @click="showSuccess" />
            <Button label="Info" severity="info" @click="showInfo" />
            <Button label="Warn" severity="warn" @click="showWarn" />
            <Button label="Error" severity="danger" @click="showError" />
            <Button label="Secondary" severity="secondary" @click="showSecondary" />
            <Button label="Contrast" severity="contrast" @click="showContrast" />
        </div>
    </div>
</template>

<script>
export default {
    methods: {
        showSuccess() {
            this.$toast.add({ severity: 'success', summary: 'Success Message', detail: 'Message Content', life: 3000 });
        },
        showInfo() {
            this.$toast.add({ severity: 'info', summary: 'Info Message', detail: 'Message Content', life: 3000 });
        },
        showWarn() {
            this.$toast.add({ severity: 'warn', summary: 'Warn Message', detail: 'Message Content', life: 3000 });
        },
        showError() {
            this.$toast.add({ severity: 'error', summary: 'Error Message', detail: 'Message Content', life: 3000 });
        },
        showSecondary() {
            this.$toast.add({ severity: 'secondary', summary: 'Secondary Message', detail: 'Message Content', life: 3000 });
        },
        showContrast() {
            this.$toast.add({ severity: 'contrast', summary: 'Contrast Message', detail: 'Message Content', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <div class="flex flex-wrap gap-2">
            <Button label="Success" severity="success" @click="showSuccess" />
            <Button label="Info" severity="info" @click="showInfo" />
            <Button label="Warn" severity="warn" @click="showWarn" />
            <Button label="Error" severity="danger" @click="showError" />
            <Button label="Secondary" severity="secondary" @click="showSecondary" />
            <Button label="Contrast" severity="contrast" @click="showContrast" />
        </div>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const showSuccess = () => {
    toast.add({ severity: 'success', summary: 'Success Message', detail: 'Message Content', life: 3000 });
};

const showInfo = () => {
    toast.add({ severity: 'info', summary: 'Info Message', detail: 'Message Content', life: 3000 });
};

const showWarn = () => {
    toast.add({ severity: 'warn', summary: 'Warn Message', detail: 'Message Content', life: 3000 });
};

const showError = () => {
    toast.add({ severity: 'error', summary: 'Error Message', detail: 'Message Content', life: 3000 });
};

const showSecondary = () => {
    toast.add({ severity: 'secondary', summary: 'Secondary Message', detail: 'Message Content', life: 3000 });
};

const showContrast = () => {
    toast.add({ severity: 'contrast', summary: 'Contrast Message', detail: 'Message Content', life: 3000 });
};
<\/script>
`}}},methods:{showSuccess(){this.$toast.add({severity:`success`,summary:`Success Message`,detail:`Message Content`,life:3e3})},showInfo(){this.$toast.add({severity:`info`,summary:`Info Message`,detail:`Message Content`,life:3e3})},showWarn(){this.$toast.add({severity:`warn`,summary:`Warn Message`,detail:`Message Content`,life:3e3})},showError(){this.$toast.add({severity:`error`,summary:`Error Message`,detail:`Message Content`,life:3e3})},showSecondary(){this.$toast.add({severity:`secondary`,summary:`Secondary Message`,detail:`Message Content`,life:3e3})},showContrast(){this.$toast.add({severity:`contrast`,summary:`Contrast Message`,detail:`Message Content`,life:3e3})}}},de={class:`card flex justify-center`},fe={class:`flex flex-wrap gap-2`};function pe(e,t,a,o,s,m){let h=C,g=y,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`The `),u(`i`,null,`severity`),d(` option specifies the type of the message.`)],-1)]]),_:1},16),u(`div`,de,[u(`div`,fe,[p(g,{label:`Success`,severity:`success`,onClick:m.showSuccess},null,8,[`onClick`]),p(g,{label:`Info`,severity:`info`,onClick:m.showInfo},null,8,[`onClick`]),p(g,{label:`Warn`,severity:`warn`,onClick:m.showWarn},null,8,[`onClick`]),p(g,{label:`Error`,severity:`danger`,onClick:m.showError},null,8,[`onClick`]),p(g,{label:`Secondary`,severity:`secondary`,onClick:m.showSecondary},null,8,[`onClick`]),p(g,{label:`Contrast`,severity:`contrast`,onClick:m.showContrast},null,8,[`onClick`])])]),p(_,{code:s.code},null,8,[`code`])],64)}var me=v(ue,[[`render`,pe]]),he={data(){return{code:{basic:`
<Toast />
<Button @click="showSticky" label="Sticky" />
<Button label="Clear" severity="secondary" @click="clear()" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <div class="flex flex-wrap gap-2">
            <Button @click="showSticky" label="Sticky" />
            <Button label="Clear" severity="secondary" @click="clear()" />
        </div>
    </div>
</template>

<script>
export default {
    methods: {
        showSticky() {
            this.$toast.add({ severity: 'info', summary: 'Sticky Message', detail: 'Message Content'});
        },
        clear() {
            this.$toast.removeAllGroups();
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <div class="flex flex-wrap gap-2">
            <Button @click="showSticky" label="Sticky" />
            <Button label="Clear" severity="secondary" @click="clear()" />
        </div>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const showSticky = () => {
    toast.add({ severity: 'info', summary: 'Sticky Message', detail: 'Message Content'});
}

const clear = () => {
    toast.removeAllGroups();
}
<\/script>
`}}},methods:{showSticky(){this.$toast.add({severity:`info`,summary:`Sticky Message`,detail:`Message Content`})},clear(){this.$toast.removeAllGroups()}}},ge={class:`card flex justify-center`},_e={class:`flex flex-wrap gap-2`};function ve(e,t,a,o,s,m){let h=C,g=y,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`A message disappears after the number of milliseconds defined in the `),u(`i`,null,`life`),d(` option. Omit the `),u(`i`,null,`life`),d(` option to make the message sticky.`)],-1)]]),_:1},16),u(`div`,ge,[u(`div`,_e,[p(g,{onClick:m.showSticky,label:`Sticky`},null,8,[`onClick`]),p(g,{label:`Clear`,severity:`secondary`,onClick:t[0]||=e=>m.clear()})])]),p(_,{code:s.code},null,8,[`code`])],64)}var ye=v(he,[[`render`,ve]]),be={data(){return{visible:!1,code:{basic:`
<Toast position="bottom-center" group="bc" @close="onClose">
    <template #message="slotProps">
        <div class="flex flex-col items-start flex-auto">
            <div class="flex items-center gap-2">
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                <span class="font-bold">Amy Elsner</span>
            </div>
            <div class="font-medium text-lg my-4">{{ slotProps.message.summary }}</div>
            <Button size="small" label="Reply" severity="success" @click="onReply()"></Button>
        </div>
    </template>
</Toast>
<Button @click="showTemplate" label="View" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast position="bottom-center" group="bc" @close="onClose">
            <template #message="slotProps">
                <div class="flex flex-col items-start flex-auto">
                    <div class="flex items-center gap-2">
                        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                        <span class="font-bold">Amy Elsner</span>
                    </div>
                    <div class="font-medium text-lg my-4">{{ slotProps.message.summary }}</div>
                    <Button size="small" label="Reply" severity="success" @click="onReply()"></Button>
                </div>
            </template>
        </Toast>
        <Button @click="showTemplate" label="View" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            visible: false
        }
    },
    methods: {
        showTemplate() {
            if (!this.visible) {
                this.$toast.add({ severity: 'success', summary: 'Can you send me the report?', group: 'bc' });
                this.visible = true;
            }
        },
        onReply() {
            this.$toast.removeGroup('bc');
            this.visible = false;
        },
        onClose() {
            this.visible = false;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast position="bottom-center" group="bc" @close="onClose">
            <template #message="slotProps">
                <div class="flex flex-col items-start flex-auto">
                    <div class="flex items-center gap-2">
                        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                        <span class="font-bold">Amy Elsner</span>
                    </div>
                    <div class="font-medium text-lg my-4">{{ slotProps.message.summary }}</div>
                    <Button size="small" label="Reply" severity="success" @click="onReply()"></Button>
                </div>
            </template>
        </Toast>
        <Button @click="showTemplate" label="View" />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
import { ref } from 'vue';
const toast = useToast();
const visible = ref(false);

const showTemplate = () => {
    if (!visible.value) {
        toast.add({ severity: 'success', summary: 'Can you send me the report?', group: 'bc' });
        visible.value = true;
    } 
};

const onReply = () => {
    toast.removeGroup('bc');
    visible.value = false;
}

const onClose = () => {
    visible.value = false;
}
<\/script>
`}}},methods:{showTemplate(){this.visible||=(this.$toast.add({severity:`success`,summary:`Can you send me the report?`,group:`bc`}),!0)},onReply(){this.$toast.removeGroup(`bc`),this.visible=!1},onClose(){this.visible=!1}}},xe={class:`card flex justify-center`},Se={class:`flex flex-col items-start flex-auto`},Ce={class:`flex items-center gap-2`},we={class:`font-medium text-lg my-4`};function Te(t,a,o,s,m,g){let v=C,b=h,x=y,S=_,w=D;return i(),c(l,null,[p(v,n(f(t.$attrs)),{default:r(()=>[...a[1]||=[u(`p`,null,[d(`Custom content inside a message is defined with the `),u(`i`,null,`message`),d(` template.`)],-1)]]),_:1},16),u(`div`,xe,[p(S,{position:`bottom-center`,group:`bc`,onClose:g.onClose},{message:r(t=>[u(`div`,Se,[u(`div`,Ce,[p(b,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),a[2]||=u(`span`,{class:`font-bold`},`Amy Elsner`,-1)]),u(`div`,we,e(t.message.summary),1),p(x,{size:`small`,label:`Reply`,severity:`success`,onClick:a[0]||=e=>g.onReply()})])]),_:1},8,[`onClose`]),p(x,{onClick:g.showTemplate,label:`View`},null,8,[`onClick`])]),p(w,{code:m.code},null,8,[`code`])],64)}var Ee=v(be,[[`render`,Te]]),De={data(){return{code1:{basic:`
import {createApp} from 'vue';
import ToastService from '@wawjs/vue-prime/toastservice';

const app = createApp(App);
app.use(ToastService);
`},code2:{basic:`
import { useToast } from '@wawjs/vue-prime/usetoast';

const toast = useToast();
`}}}};function Oe(e,t,a,o,s,m){let h=C,g=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`Toast component is controlled via the `),u(`i`,null,`ToastService`),d(` that needs to be installed as an application plugin.`)],-1)]]),_:1},16),p(g,{code:s.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=u(`div`,{class:`doc-section-description`},[u(`p`,null,[d(`The service is available with the `),u(`i`,null,`useToast`),d(` function for Composition API or using the `),u(`i`,null,`$toast`),d(` property of the application for Options API.`)])],-1),p(g,{code:s.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ke=v(De,[[`render`,Oe]]),Ae={data(){return{docs:[{data:O(`Toast`),key:`Toast`}]}},components:{InfoCircleIcon:o(x),TimesIcon:o(b)}},je={class:`p-toast p-component`,"data-pc-name":`toast`,"data-pc-section":`root`},Me={class:`p-toast-message p-toast-message-info`,"data-pc-section":`message`},Ne={class:`p-toast-message-content`,"data-pc-section":`messagecontent`},Pe={"data-pc-section":`buttoncontainer`},Fe={class:`p-toast-close-button`,type:`button`,"data-pc-section":`closebutton`};function Ie(e,n,o,s,c,l){let d=t(`InfoCircleIcon`),f=t(`TimesIcon`),m=k;return i(),a(m,{docs:c.docs},{default:r(()=>[u(`div`,je,[u(`div`,null,[u(`div`,Me,[u(`div`,Ne,[p(d,{class:`p-toast-message-icon`,"data-pc-section":`messageicon`}),n[0]||=u(`div`,{class:`p-toast-message-text`,"data-pc-section":`messagetext`},[u(`span`,{class:`p-toast-summary`,"data-pc-section":`summary`},`Message Summary`),u(`div`,{class:`p-toast-detail`,"data-pc-section":`detail`},`Message Detail`)],-1),u(`div`,Pe,[u(`button`,Fe,[p(f,{class:`p-toast-close-icon`,"data-pc-section":`closeicon`})])])])])])])]),_:1},8,[`docs`])}var Le=v(Ae,[[`render`,Ie]]),Re={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Le},{id:`pt.doc.toast`,label:`Toast PT Options`,component:T,data:O(`Toast`)}]}}},ze={class:`doc-main`};function Be(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,ze,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Toast Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Ve=v(Re,[[`render`,Be]]),$={};function He(e,t){let o=C;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ue=v($,[[`render`,He]]),We={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:T,data:ee(`Toast`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:T,data:te(`Toast`)},{id:`theming.preset`,label:`Built-in Presets`,component:A,data:`toast`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ue}]}]}}},Ge={class:`doc-main`};function Ke(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,Ge,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Toast Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var qe=v(We,[[`render`,Ke]]),Je={data(){return{docs:[{id:`import`,label:`Import`,component:Z},{id:`toast-service`,label:`Toast Service`,component:ke},{id:`basic`,label:`Basic`,component:R},{id:`severity`,label:`Severity`,component:me},{id:`position`,label:`Position`,component:le},{id:`multiple`,label:`Multiple`,component:ie},{id:`sticky`,label:`Sticky`,component:ye},{id:`template`,label:`Template`,component:Ee},{id:`headless`,label:`Headless`,component:J},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:Ve,themingDoc:qe}}};function Ye(e,t,n,r,o,s){let c=E;return i(),a(c,{title:`Vue Toast Component`,header:`Toast`,description:`Toast is used to display messages in an overlay.`,componentDocs:o.docs,apiDocs:[`Toast`,`ToastService-UseToast`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Xe=v(Je,[[`render`,Ye]]);export{Xe as default};