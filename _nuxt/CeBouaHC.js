import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,q as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./DIXUe5FJ.js";import{t as g}from"./DZuPBnNS.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"#entry";import{n as y,r as b,t as x}from"./YJ0vMrr-.js";import{n as S,t as C}from"./UnDkH7mC.js";import{t as w}from"./DL-XYGXz.js";import{n as T,r as E,t as D}from"./Dnb0vtka.js";import{t as O}from"./CIbnC4CV.js";import{t as k}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as A,d as te,p as j}from"./BGOawyKp.js";var M={};function N(e,t){let a=m,s=b;return r(),i(s,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[3]||=u(`h3`,null,`Screen Reader`,-1),u(`p`,null,[t[1]||=d(`Input OTP uses a set of InputText components, refer to the `,-1),p(a,{to:`/inputtext`},{default:n(()=>[...t[0]||=[d(`InputText`,-1)]]),_:1}),t[2]||=d(` component for more information about the screen reader support.`,-1)]),t[4]||=u(`h3`,null,`Keyboard Support`,-1),t[5]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the input otp.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`Moves focus to the next input element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Moves focus to the previous input element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`backspace`)]),u(`td`,null,`Deletes the input and moves focus to the previous input element.`)])])])],-1)]),_:1},16)}var P=_(M,[[`render`,N]]),F={data(){return{value:null,code:{basic:`
<InputOtp v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},I={class:`card flex justify-center`};function L(e,i,a,o,c,m){let g=b,_=h,v=w;return r(),s(l,null,[p(g,t(f(e.$attrs)),{default:n(()=>[...i[1]||=[u(`p`,null,[d(`InputOtp is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding. The number of characters is defined with the `),u(`i`,null,`length`),d(` option, which is set to 4 by default.`)],-1)]]),_:1},16),u(`div`,I,[p(_,{modelValue:c.value,"onUpdate:modelValue":i[0]||=e=>c.value=e},null,8,[`modelValue`])]),p(v,{code:c.code},null,8,[`code`])],64)}var R=_(F,[[`render`,L]]),z={data(){return{value:null,code:{basic:`
<InputOtp v-model="value" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},B={class:`card flex justify-center`};function V(e,i,a,o,c,m){let g=b,_=h,v=w;return r(),s(l,null,[p(g,t(f(e.$attrs)),{default:n(()=>[...i[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,B,[p(_,{modelValue:c.value,"onUpdate:modelValue":i[0]||=e=>c.value=e,variant:`filled`},null,8,[`modelValue`])]),p(v,{code:c.code},null,8,[`code`])],64)}var H=_(z,[[`render`,V]]),U={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<InputOtp v-model="value1" size="small" />
<InputOtp v-model="value2" />
<InputOtp v-model="value3" size="large" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <InputOtp v-model="value1" size="small" />
        <InputOtp v-model="value2" />
        <InputOtp v-model="value3" size="large" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <InputOtp v-model="value1" size="small" />
        <InputOtp v-model="value2" />
        <InputOtp v-model="value3" size="large" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},W={class:`card flex flex-col items-center gap-4`};function G(e,i,a,o,c,m){let g=b,_=h,v=w;return r(),s(l,null,[p(g,t(f(e.$attrs)),{default:n(()=>[...i[3]||=[u(`p`,null,[d(`InputOtp provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,W,[p(_,{modelValue:c.value1,"onUpdate:modelValue":i[0]||=e=>c.value1=e,size:`small`},null,8,[`modelValue`]),p(_,{modelValue:c.value2,"onUpdate:modelValue":i[1]||=e=>c.value2=e},null,8,[`modelValue`]),p(_,{modelValue:c.value3,"onUpdate:modelValue":i[2]||=e=>c.value3=e,size:`large`},null,8,[`modelValue`])]),p(v,{code:c.code},null,8,[`code`])],64)}var K=_(U,[[`render`,G]]),q={data(){return{initialValues:{passcode:``},resolver:j(A({passcode:te().min(1,{message:`Passcode is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
        <InputOtp name="passcode" />
        <Message v-if="$form.passcode?.invalid" severity="error" size="small" variant="simple">{{ $form.passcode.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <InputOtp name="passcode" />
                <Message v-if="$form.passcode?.invalid" severity="error" size="small" variant="simple">{{ $form.passcode.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
</template>

<script>
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { z } from 'zod';

export default {
    data() {
        return {
            initialValues: {
                passcode: ''
            },
            resolver: zodResolver(
                z.object({
                    passcode: z.string().min(1, { message: 'Passcode is required.' })
                })
            )
        }
    },
    methods: {
        onFormSubmit({ valid }) {
            if (valid) {
                this.$toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
            }
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <InputOtp name="passcode" />
                <Message v-if="$form.passcode?.invalid" severity="error" size="small" variant="simple">{{ $form.passcode.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { useToast } from "@wawjs/vue-prime/usetoast";
import { z } from 'zod';

const toast = useToast();
const initialValues = ref({
    passcode: ''
});
const resolver = ref(zodResolver(
    z.object({
        passcode: z.string().min(1, { message: 'Passcode is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},J={class:`card flex justify-center`},Y={class:`flex flex-col gap-1`};function X(o,c,_,y,x,S){let C=m,T=b,E=h,D=g,O=v,k=ee,A=w;return r(),s(l,null,[p(T,t(f(o.$attrs)),{default:n(()=>[u(`p`,null,[c[1]||=d(`InputOtp integrates seamlessly with the `,-1),p(C,{to:`/forms`},{default:n(()=>[...c[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),c[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,J,[p(k,{resolver:x.resolver,initialValues:x.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4`},{default:n(t=>[u(`div`,Y,[p(E,{name:`passcode`}),t.passcode?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[d(e(t.passcode.error?.message),1)]),_:2},1024)):a(``,!0)]),p(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(A,{code:x.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Z=_(q,[[`render`,X]]),Q={data(){return{code:{basic:`
import InputOtp from '@wawjs/vue-prime/inputotp';
`}}}};function ne(e,n,i,a,o,c){let u=b,d=w;return r(),s(l,null,[p(u,t(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var re=_(Q,[[`render`,ne]]),ie={data(){return{value:null,code:{basic:`
<InputOtp v-model="value" integerOnly />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" integerOnly />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" integerOnly />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ae={class:`card flex justify-center`};function oe(e,i,a,o,c,m){let g=b,_=h,v=w;return r(),s(l,null,[p(g,t(f(e.$attrs)),{default:n(()=>[...i[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`integerOnly`),d(` is present, only integers can be accepted as input.`)],-1)]]),_:1},16),u(`div`,ae,[p(_,{modelValue:c.value,"onUpdate:modelValue":i[0]||=e=>c.value=e,integerOnly:``},null,8,[`modelValue`])]),p(v,{code:c.code},null,8,[`code`])],64)}var se=_(ie,[[`render`,oe]]),ce={data(){return{value:null,code:{basic:`
<InputOtp v-model="value" mask />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" mask />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value" mask />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},le={class:`card flex justify-center`};function ue(e,i,a,o,c,m){let g=b,_=h,v=w;return r(),s(l,null,[p(g,t(f(e.$attrs)),{default:n(()=>[...i[1]||=[u(`p`,null,[d(`Enable the `),u(`i`,null,`mask`),d(` option to hide the values in the input fields.`)],-1)]]),_:1},16),u(`div`,le,[p(_,{modelValue:c.value,"onUpdate:modelValue":i[0]||=e=>c.value=e,mask:``},null,8,[`modelValue`])]),p(v,{code:c.code},null,8,[`code`])],64)}var de=_(ce,[[`render`,ue]]),fe={data(){return{value:null,code:{basic:`
<div class="flex flex-col items-center">
    <div class="font-bold text-xl mb-2">Authenticate Your Account</div>
    <p class="text-surface-500 dark:text-surface-400 block mb-8">Please enter the code sent to your phone.</p>
    <InputOtp v-model="value" :length="6" style="gap: 0">
        <template #default="{ attrs, events, index }">
            <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
            <div v-if="index === 3" class="px-4">
                <i class="pi pi-minus" />
            </div>
        </template>
    </InputOtp>
    <div class="flex justify-between mt-8 self-stretch">
        <Button label="Resend Code" link class="p-0"></Button>
        <Button label="Submit Code"></Button>
    </div>
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col items-center">
            <div class="font-bold text-xl mb-2">Authenticate Your Account</div>
            <p class="text-surface-500 dark:text-surface-400 block mb-8">Please enter the code sent to your phone.</p>
            <InputOtp v-model="value" :length="6" style="gap: 0">
                <template #default="{ attrs, events, index }">
                    <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
                    <div v-if="index === 3" class="px-4">
                        <i class="pi pi-minus" />
                    </div>
                </template>
            </InputOtp>
            <div class="flex justify-between mt-8 self-stretch">
                <Button label="Resend Code" link class="p-0"></Button>
                <Button label="Submit Code"></Button>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>

<style scoped>
.custom-otp-input {
    width: 48px;
    height: 48px;
    font-size: 24px;
    appearance: none;
    text-align: center;
    transition: all 0.2s;
    border-radius: 0;
    border: 1px solid var(--p-inputtext-border-color);
    background: transparent;
    outline-offset: -2px;
    outline-color: transparent;
    border-right: 0 none;
    transition: outline-color 0.3s;
    color: var(--p-inputtext-color);
}

.custom-otp-input:focus {
    outline: 2px solid var(--p-focus-ring-color);
}

.custom-otp-input:first-child,
.custom-otp-input:nth-child(5) {
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
}

.custom-otp-input:nth-child(3),
.custom-otp-input:last-child {
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
    border-right-width: 1px;
    border-right-style: solid;
    border-color: var(--p-inputtext-border-color);
}
</style>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col items-center">
            <div class="font-bold text-xl mb-2">Authenticate Your Account</div>
            <p class="text-surface-500 dark:text-surface-400 block mb-8">Please enter the code sent to your phone.</p>
            <InputOtp v-model="value" :length="6" style="gap: 0">
                <template #default="{ attrs, events, index }">
                    <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
                    <div v-if="index === 3" class="px-4">
                        <i class="pi pi-minus" />
                    </div>
                </template>
            </InputOtp>
            <div class="flex justify-between mt-8 self-stretch">
                <Button label="Resend Code" link class="p-0"></Button>
                <Button label="Submit Code"></Button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>

<style scoped>
.custom-otp-input {
    width: 48px;
    height: 48px;
    font-size: 24px;
    appearance: none;
    text-align: center;
    transition: all 0.2s;
    border-radius: 0;
    border: 1px solid var(--p-inputtext-border-color);
    background: transparent;
    outline-offset: -2px;
    outline-color: transparent;
    border-right: 0 none;
    transition: outline-color 0.3s;
    color: var(--p-inputtext-color);
}

.custom-otp-input:focus {
    outline: 2px solid var(--p-focus-ring-color);
}

.custom-otp-input:first-child,
.custom-otp-input:nth-child(5) {
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
}

.custom-otp-input:nth-child(3),
.custom-otp-input:last-child {
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
    border-right-width: 1px;
    border-right-style: solid;
    border-color: var(--p-inputtext-border-color);
}
</style>
`}}}},pe={class:`card flex justify-center`},me={class:`flex flex-col items-center`},he={key:0,class:`px-4`},ge={class:`flex justify-between mt-8 self-stretch`};function _e(e,i,d,m,g,_){let y=b,x=h,S=v,C=w;return r(),s(l,null,[p(y,t(f(e.$attrs)),{default:n(()=>[...i[1]||=[u(`p`,null,`A sample UI implementation with templating and additional elements.`,-1)]]),_:1},16),u(`div`,pe,[u(`div`,me,[i[3]||=u(`div`,{class:`font-bold text-xl mb-2`},`Authenticate Your Account`,-1),i[4]||=u(`p`,{class:`text-surface-500 dark:text-surface-400 block mb-8`},`Please enter the code sent to your phone.`,-1),p(x,{modelValue:g.value,"onUpdate:modelValue":i[0]||=e=>g.value=e,length:6,style:{gap:`0`}},{default:n(({attrs:e,events:t,index:n})=>[u(`input`,o({type:`text`},e,c(t,!0),{class:`custom-otp-input`}),null,16),n===3?(r(),s(`div`,he,[...i[2]||=[u(`i`,{class:`pi pi-minus`},null,-1)]])):a(``,!0)]),_:1},8,[`modelValue`]),u(`div`,ge,[p(S,{label:`Resend Code`,link:``,class:`p-0`}),p(S,{label:`Submit Code`})])])]),p(C,{code:g.code},null,8,[`code`])],64)}var ve=_(fe,[[`render`,_e],[`__scopeId`,`data-v-8487f53d`]]),ye={data(){return{value:null,code:{basic:`
<InputOtp v-model="value">
    <template #default="{ attrs, events }">
        <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
    </template>
</InputOtp>
`,options:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value">
            <template #default="{ attrs, events }">
                <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
            </template>
        </InputOtp>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>

<style scoped>
.custom-otp-input {
    width: 40px;
    font-size: 36px;
    border: 0 none;
    appearance: none;
    text-align: center;
    transition: all 0.2s;
    background: transparent;
    border-bottom: 2px solid var(--p-inputtext-border-color);
}

.custom-otp-input:focus {
    outline: 0 none;
    border-bottom-color: var(--p-primary-color);
}
</style>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputOtp v-model="value">
            <template #default="{ attrs, events }">
                <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
            </template>
        </InputOtp>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>

<style scoped>
.custom-otp-input {
    width: 40px;
    font-size: 36px;
    border: 0 none;
    appearance: none;
    text-align: center;
    transition: all 0.2s;
    background: transparent;
    border-bottom: 2px solid var(--p-inputtext-border-color);
}

.custom-otp-input:focus {
    outline: 0 none;
    border-bottom-color: var(--p-primary-color);
}
</style>
`}}}},be={class:`card flex justify-center`};function xe(e,i,a,d,m,g){let _=b,v=h,y=w;return r(),s(l,null,[p(_,t(f(e.$attrs)),{default:n(()=>[...i[1]||=[u(`p`,null,`Define a template with your own UI elements with bindings to the provided events and attributes to replace the default design.`,-1)]]),_:1},16),u(`div`,be,[p(v,{modelValue:m.value,"onUpdate:modelValue":i[0]||=e=>m.value=e},{default:n(({attrs:e,events:t})=>[u(`input`,o({type:`text`},e,c(t,!0),{class:`custom-otp-input`}),null,16)]),_:1},8,[`modelValue`])]),p(y,{code:m.code},null,8,[`code`])],64)}var Se=_(ye,[[`render`,xe],[`__scopeId`,`data-v-e87c9f0e`]]),Ce={data(){return{value:null,docs:[{data:D(`InputOtp`),key:`InputOtp`}]}}};function we(e,t,a,o,s,c){let l=h,u=O;return r(),i(u,{docs:s.docs},{default:n(()=>[p(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Te=_(Ce,[[`render`,we]]),Ee={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Te},{id:`pt.doc.inputotp`,label:`InputOtp PT Options`,component:S,data:D(`InputOtp`)}]}}},De={class:`doc-main`};function $(e,t,n,i,a,o){let c=y,d=x;return r(),s(l,null,[u(`div`,De,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`InputOtp Pass Through`)],-1),p(c,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Oe=_(Ee,[[`render`,$]]),ke={};function Ae(e,a){let o=b;return r(),i(o,t(f(e.$attrs)),{default:n(()=>[...a[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var je=_(ke,[[`render`,Ae]]),Me={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`InputOtp`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:E(`InputOtp`)},{id:`theming.preset`,label:`Built-in Presets`,component:k,data:`inputotp`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:je}]}]}}},Ne={class:`doc-main`};function Pe(e,t,n,i,a,o){let c=y,d=x;return r(),s(l,null,[u(`div`,Ne,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`InputOtp Theming`)],-1),p(c,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Fe=_(Me,[[`render`,Pe]]),Ie={data(){return{docs:[{id:`import`,label:`Import`,component:re},{id:`basic`,label:`Basic`,component:R},{id:`forms`,label:`Forms`,component:Z},{id:`mask`,label:`Mask`,component:de},{id:`integeronly`,label:`Integer Only`,component:se},{id:`filled`,label:`Filled`,component:H},{id:`sizes`,label:`Sizes`,component:K},{id:`template`,label:`Template`,component:Se},{id:`sample`,label:`Sample`,component:ve},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:Oe,themingDoc:Fe}}};function Le(e,t,n,a,o,s){let c=C;return r(),i(c,{title:`Vue Otp Input Component`,header:`InputOtp`,description:`Input Otp is used to enter one time passwords.`,componentDocs:o.docs,apiDocs:[`InputOtp`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Re=_(Ie,[[`render`,Le]]);export{Re as default};