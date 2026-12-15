//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Sr as o,Un as s,Yn as c,_ as l,hn as u,jr as d,lr as f,nr as p,pn as m,pr as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as ee}from"./ZK_P3ndf.js";import{t as S}from"./CYgk8lN5.js";import{t as C}from"./BC4bStK4.js";import{t as te}from"./DEJ96EHj.js";import{r as w,t as T}from"./CX0eGGVu.js";import{n as E,r as D,t as O}from"./BVho7Rb6.js";import{t as k}from"./JCmv2b4g.js";import{t as A}from"./rKjem17g.js";import{t as j}from"./DPxNq1LU.js";import{t as M}from"./D16u7m1l.js";var N={data(){return{code1:{basic:`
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
`}}}};function P(e,r,i,a,o,c){return f(),s(y,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[13]||=t(`h3`,null,`Screen Reader`,-1),r[14]||=t(`p`,null,[n(`Toast component use `),t(`i`,null,`alert`),n(` role that implicitly defines `),t(`i`,null,`aria-live`),n(` as "assertive" and `),t(`i`,null,`aria-atomic`),n(` as "true".`)],-1),t(`p`,null,[r[1]||=n(` Close element is a `,-1),r[2]||=t(`i`,null,`button`,-1),r[3]||=n(` with an `,-1),r[4]||=t(`i`,null,`aria-label`,-1),r[5]||=n(` that refers to the `,-1),r[6]||=t(`i`,null,`aria.close`,-1),r[7]||=n(` property of the `,-1),u(m,{to:`/configuration/#locale`},{default:_(()=>[...r[0]||=[n(`locale`,-1)]]),_:1}),r[8]||=n(` API by default, you may use `,-1),r[9]||=t(`i`,null,`closeButtonProps`,-1),r[10]||=n(` to customize the element and override the default `,-1),r[11]||=t(`i`,null,`aria-label`,-1),r[12]||=n(`. `,-1)]),r[15]||=t(`h3`,null,`Close Button Keyboard Support`,-1),r[16]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Closes the message.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Closes the message.`)])])])],-1)]),_:1},16)}var F=l(N,[[`render`,P]]),I={data(){return{code:{basic:`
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
`}}},methods:{show(){this.$toast.add({severity:`info`,summary:`Info`,detail:`Message Content`,life:3e3})}}},L={class:`card flex justify-center`};function R(n,r,o,s,l,u){return f(),e(a,null,[c(y,d(i(n.$attrs)),{default:_(()=>[...r[1]||=[t(`p`,null,` Ideal location of a Toast is the main application template so that it can be used by any component within the application. A single message is represented by the Message interface that defines properties such as severity, summary and detail. `,-1)]]),_:1},16),t(`div`,L,[c(g,{label:`Show`,onClick:r[0]||=e=>u.show()})]),c(x,{code:l.code},null,8,[`code`])],64)}var z=l(I,[[`render`,R]]),B={data(){return{visible:!1,progress:0,interval:null,code:{basic:`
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
`}}},beforeUnmount(){this.interval&&clearInterval(this.interval)},methods:{show(){this.visible||(this.$toast.add({severity:`custom`,summary:`Uploading your files.`,group:`headless`,styleClass:`backdrop-blur-lg rounded-2xl`}),this.visible=!0,this.progress=0,this.interval&&clearInterval(this.interval),this.interval=ee(()=>{this.progress<=100&&(this.progress+=20),this.progress>=100&&(this.progress=100,clearInterval(this.interval))},1e3))}}},V={class:`card flex justify-center`},H={class:`flex flex-col p-4 gap-4 w-full bg-primary/70 rounded-xl`},U={class:`flex items-center gap-5`},W={class:`font-bold text-base text-white dark:text-black`},G={class:`flex flex-col gap-2`},K={class:`text-sm font-bold text-white dark:text-black`},q={class:`flex gap-4 mb-4 justify-end`};function J(o,s,l,u,p,m){return f(),e(a,null,[c(y,d(i(o.$attrs)),{default:_(()=>[...s[1]||=[t(`p`,null,[n(`Headless mode is enabled by defining a `),t(`i`,null,`container`),n(` slot that lets you implement entire toast UI instead of the default elements.`)],-1)]]),_:1},16),t(`div`,V,[c(S,{position:`top-center`,group:`headless`,onClose:s[0]||=e=>p.visible=!1},{container:_(({message:e,closeCallback:n})=>[t(`section`,H,[t(`div`,U,[s[2]||=t(`i`,{class:`pi pi-cloud-upload text-white dark:text-black text-2xl`},null,-1),t(`span`,W,r(e.summary),1)]),t(`div`,G,[c(C,{value:p.progress,showValue:!1,style:{height:`4px`},"pt:value:class":`!bg-primary-50 dark:!bg-primary-900`,class:`!bg-primary/80`},null,8,[`value`]),t(`label`,K,r(p.progress)+`% uploaded`,1)]),t(`div`,q,[c(g,{label:`Another Upload?`,size:`small`,onClick:n},null,8,[`onClick`]),c(g,{label:`Cancel`,size:`small`,onClick:n},null,8,[`onClick`])])])]),_:1}),c(g,{onClick:m.show,label:`View`},null,8,[`onClick`])]),c(x,{code:p.code},null,8,[`code`])],64)}var Y=l(B,[[`render`,J]]),X={data(){return{code:{basic:`
import Toast from '@wawjs/vue-prime/toast';
`}}}};function Z(t,n,r,o,s,l){return f(),e(a,null,[c(y,d(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Q=l(X,[[`render`,Z]]),ne={data(){return{code:{basic:`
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
`}}},methods:{showMultiple(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Message Content`,life:3e3}),this.$toast.add({severity:`info`,summary:`Info`,detail:`Message Content`,life:3050}),this.$toast.add({severity:`warn`,summary:`Warn`,detail:`Message Content`,life:3100}),this.$toast.add({severity:`error`,summary:`Error`,detail:`Message Content`,life:3150})}}},re={class:`card flex justify-center`};function ie(r,o,s,l,u,p){return f(),e(a,null,[c(y,d(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Multiple messages are displayed by passing an array to the `),t(`i`,null,`show`),n(` method.`)],-1)]]),_:1},16),t(`div`,re,[c(g,{label:`Multiple`,onClick:o[0]||=e=>p.showMultiple()})]),c(x,{code:u.code},null,8,[`code`])],64)}var ae=l(ne,[[`render`,ie]]),oe={data(){return{code:{basic:`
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
`}}},methods:{showTopLeft(){this.$toast.add({severity:`info`,summary:`Info Message`,detail:`Message Content`,group:`tl`,life:3e3})},showBottomLeft(){this.$toast.add({severity:`warn`,summary:`Warn Message`,detail:`Message Content`,group:`bl`,life:3e3})},showBottomRight(){this.$toast.add({severity:`success`,summary:`Success Message`,detail:`Message Content`,group:`br`,life:3e3})}}},se={class:`card flex justify-center`},ce={class:`flex flex-wrap gap-2`};function le(r,o,s,l,u,p){return f(),e(a,null,[c(y,d(i(r.$attrs)),{default:_(()=>[...o[0]||=[t(`p`,null,[n(`A message can be targeted to a certain Toast component by matching the `),t(`i`,null,`group`),n(` keys whereas location is customized with the `),t(`i`,null,`position`),n(`.`)],-1)]]),_:1},16),t(`div`,se,[t(`div`,ce,[c(g,{label:`Top Left`,onClick:p.showTopLeft},null,8,[`onClick`]),c(g,{label:`Bottom Left`,onClick:p.showBottomLeft},null,8,[`onClick`]),c(g,{label:`Bottom Right`,onClick:p.showBottomRight},null,8,[`onClick`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var ue=l(oe,[[`render`,le]]),de={data(){return{code:{basic:`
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
`}}},methods:{showSuccess(){this.$toast.add({severity:`success`,summary:`Success Message`,detail:`Message Content`,life:3e3})},showInfo(){this.$toast.add({severity:`info`,summary:`Info Message`,detail:`Message Content`,life:3e3})},showWarn(){this.$toast.add({severity:`warn`,summary:`Warn Message`,detail:`Message Content`,life:3e3})},showError(){this.$toast.add({severity:`error`,summary:`Error Message`,detail:`Message Content`,life:3e3})},showSecondary(){this.$toast.add({severity:`secondary`,summary:`Secondary Message`,detail:`Message Content`,life:3e3})},showContrast(){this.$toast.add({severity:`contrast`,summary:`Contrast Message`,detail:`Message Content`,life:3e3})}}},fe={class:`card flex justify-center`},pe={class:`flex flex-wrap gap-2`};function me(r,o,s,l,u,p){return f(),e(a,null,[c(y,d(i(r.$attrs)),{default:_(()=>[...o[0]||=[t(`p`,null,[n(`The `),t(`i`,null,`severity`),n(` option specifies the type of the message.`)],-1)]]),_:1},16),t(`div`,fe,[t(`div`,pe,[c(g,{label:`Success`,severity:`success`,onClick:p.showSuccess},null,8,[`onClick`]),c(g,{label:`Info`,severity:`info`,onClick:p.showInfo},null,8,[`onClick`]),c(g,{label:`Warn`,severity:`warn`,onClick:p.showWarn},null,8,[`onClick`]),c(g,{label:`Error`,severity:`danger`,onClick:p.showError},null,8,[`onClick`]),c(g,{label:`Secondary`,severity:`secondary`,onClick:p.showSecondary},null,8,[`onClick`]),c(g,{label:`Contrast`,severity:`contrast`,onClick:p.showContrast},null,8,[`onClick`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var he=l(de,[[`render`,me]]),ge={data(){return{code:{basic:`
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
`}}},methods:{showSticky(){this.$toast.add({severity:`info`,summary:`Sticky Message`,detail:`Message Content`})},clear(){this.$toast.removeAllGroups()}}},_e={class:`card flex justify-center`},ve={class:`flex flex-wrap gap-2`};function ye(r,o,s,l,u,p){return f(),e(a,null,[c(y,d(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`A message disappears after the number of milliseconds defined in the `),t(`i`,null,`life`),n(` option. Omit the `),t(`i`,null,`life`),n(` option to make the message sticky.`)],-1)]]),_:1},16),t(`div`,_e,[t(`div`,ve,[c(g,{onClick:p.showSticky,label:`Sticky`},null,8,[`onClick`]),c(g,{label:`Clear`,severity:`secondary`,onClick:o[0]||=e=>p.clear()})])]),c(x,{code:u.code},null,8,[`code`])],64)}var be=l(ge,[[`render`,ye]]),xe={data(){return{visible:!1,code:{basic:`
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
`}}},methods:{showTemplate(){this.visible||=(this.$toast.add({severity:`success`,summary:`Can you send me the report?`,group:`bc`}),!0)},onReply(){this.$toast.removeGroup(`bc`),this.visible=!1},onClose(){this.visible=!1}}},Se={class:`card flex justify-center`},Ce={class:`flex flex-col items-start flex-auto`},we={class:`flex items-center gap-2`},Te={class:`font-medium text-lg my-4`};function Ee(o,s,l,u,p,m){return f(),e(a,null,[c(y,d(i(o.$attrs)),{default:_(()=>[...s[1]||=[t(`p`,null,[n(`Custom content inside a message is defined with the `),t(`i`,null,`message`),n(` template.`)],-1)]]),_:1},16),t(`div`,Se,[c(S,{position:`bottom-center`,group:`bc`,onClose:m.onClose},{message:_(e=>[t(`div`,Ce,[t(`div`,we,[c(te,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),s[2]||=t(`span`,{class:`font-bold`},`Amy Elsner`,-1)]),t(`div`,Te,r(e.message.summary),1),c(g,{size:`small`,label:`Reply`,severity:`success`,onClick:s[0]||=e=>m.onReply()})])]),_:1},8,[`onClose`]),c(g,{onClick:m.showTemplate,label:`View`},null,8,[`onClick`])]),c(x,{code:p.code},null,8,[`code`])],64)}var De=l(xe,[[`render`,Ee]]),Oe={data(){return{code1:{basic:`
import {createApp} from 'vue';
import ToastService from '@wawjs/vue-prime/toastservice';

const app = createApp(App);
app.use(ToastService);
`},code2:{basic:`
import { useToast } from '@wawjs/vue-prime/usetoast';

const toast = useToast();
`}}}};function ke(r,o,s,l,u,p){return f(),e(a,null,[c(y,d(i(r.$attrs)),{default:_(()=>[...o[0]||=[t(`p`,null,[n(`Toast component is controlled via the `),t(`i`,null,`ToastService`),n(` that needs to be installed as an application plugin.`)],-1)]]),_:1},16),c(x,{code:u.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),o[1]||=t(`div`,{class:`doc-section-description`},[t(`p`,null,[n(`The service is available with the `),t(`i`,null,`useToast`),n(` function for Composition API or using the `),t(`i`,null,`$toast`),n(` property of the application for Options API.`)])],-1),c(x,{code:u.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ae=l(Oe,[[`render`,ke]]),je={data(){return{docs:[{data:O(`Toast`),key:`Toast`}]}},components:{InfoCircleIcon:o(k),TimesIcon:o(A)}},Me={class:`p-toast p-component`,"data-pc-name":`toast`,"data-pc-section":`root`},Ne={class:`p-toast-message p-toast-message-info`,"data-pc-section":`message`},Pe={class:`p-toast-message-content`,"data-pc-section":`messagecontent`},Fe={"data-pc-section":`buttoncontainer`},Ie={class:`p-toast-close-button`,type:`button`,"data-pc-section":`closebutton`};function Le(e,n,r,i,a,o){let l=h(`InfoCircleIcon`),u=h(`TimesIcon`);return f(),s(j,{docs:a.docs},{default:_(()=>[t(`div`,Me,[t(`div`,null,[t(`div`,Ne,[t(`div`,Pe,[c(l,{class:`p-toast-message-icon`,"data-pc-section":`messageicon`}),n[0]||=t(`div`,{class:`p-toast-message-text`,"data-pc-section":`messagetext`},[t(`span`,{class:`p-toast-summary`,"data-pc-section":`summary`},`Message Summary`),t(`div`,{class:`p-toast-detail`,"data-pc-section":`detail`},`Message Detail`)],-1),t(`div`,Fe,[t(`button`,Ie,[c(u,{class:`p-toast-close-icon`,"data-pc-section":`closeicon`})])])])])])])]),_:1},8,[`docs`])}var Re=l(je,[[`render`,Le]]),ze={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Re},{id:`pt.doc.toast`,label:`Toast PT Options`,component:w,data:O(`Toast`)}]}}},Be={class:`doc-main`};function Ve(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Be,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Toast Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var $=l(ze,[[`render`,Ve]]),He={};function Ue(e,r){return f(),s(y,d(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var We=l(He,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:E(`Toast`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:D(`Toast`)},{id:`theming.preset`,label:`Built-in Presets`,component:M,data:`toast`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:We}]}]}}},Ke={class:`doc-main`};function qe(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Ke,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Toast Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Je=l(Ge,[[`render`,qe]]),Ye={data(){return{docs:[{id:`import`,label:`Import`,component:Q},{id:`toast-service`,label:`Toast Service`,component:Ae},{id:`basic`,label:`Basic`,component:z},{id:`severity`,label:`Severity`,component:he},{id:`position`,label:`Position`,component:ue},{id:`multiple`,label:`Multiple`,component:ae},{id:`sticky`,label:`Sticky`,component:be},{id:`template`,label:`Template`,component:De},{id:`headless`,label:`Headless`,component:Y},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:$,themingDoc:Je}}};function Xe(e,t,n,r,i,a){return f(),s(T,{title:`Vue Toast Component`,header:`Toast`,description:`Toast is used to display messages in an overlay.`,componentDocs:i.docs,apiDocs:[`Toast`,`ToastService-UseToast`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ze=l(Ye,[[`render`,Xe]]);export{Ze as default};