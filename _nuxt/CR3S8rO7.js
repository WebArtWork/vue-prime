//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,gr as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./BGABc3v5.js";import{t as S}from"./DOkw7HVA.js";import{c as C,d as w,p as T}from"./ax-hKbzX.js";import{t as ee}from"./BtpykZoH.js";import{t as te}from"./m0HD7MtZ.js";import{r as E,t as D}from"./CX0eGGVu.js";import{n as O,r as k,t as A}from"./BVho7Rb6.js";import{t as j}from"./DPxNq1LU.js";import{t as M}from"./D16u7m1l.js";var N={};function P(e,r){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[3]||=t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[r[1]||=n(`Input OTP uses a set of InputText components, refer to the `,-1),d(h,{to:`/inputtext`},{default:_(()=>[...r[0]||=[n(`InputText`,-1)]]),_:1}),r[2]||=n(` component for more information about the screen reader support.`,-1)]),r[4]||=t(`h3`,null,`Keyboard Support`,-1),r[5]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the input otp.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`Moves focus to the next input element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`Moves focus to the previous input element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`backspace`)]),t(`td`,null,`Deletes the input and moves focus to the previous input element.`)])])])],-1)]),_:1},16)}var F=l(N,[[`render`,P]]),I={data(){return{value:null,code:{basic:`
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
`}}}},L={class:`card flex justify-center`};function R(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`InputOtp is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding. The number of characters is defined with the `),t(`i`,null,`length`),n(` option, which is set to 4 by default.`)],-1)]]),_:1},16),t(`div`,L,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var z=l(I,[[`render`,R]]),B={data(){return{value:null,code:{basic:`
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
`}}}},V={class:`card flex justify-center`};function H(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,V,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,variant:`filled`},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var U=l(B,[[`render`,H]]),W={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},G={class:`card flex flex-col items-center gap-4`};function K(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`InputOtp provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,G,[c(x,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,size:`small`},null,8,[`modelValue`]),c(x,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e},null,8,[`modelValue`]),c(x,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,size:`large`},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var q=l(W,[[`render`,K]]),J={data(){return{initialValues:{passcode:``},resolver:T(C({passcode:w().min(1,{message:`Passcode is required.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Y={class:`card flex justify-center`},X={class:`flex flex-col gap-1`};function Z(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`InputOtp integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,Y,[c(ee,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:_(e=>[t(`div`,X,[c(x,{name:`passcode`}),e.passcode?.invalid?(p(),o(te,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.passcode.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(S,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Q=l(J,[[`render`,Z]]),ne={data(){return{code:{basic:`
import InputOtp from '@wawjs/vue-prime/inputotp';
`}}}};function re(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(S,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ie=l(ne,[[`render`,re]]),ae={data(){return{value:null,code:{basic:`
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
`}}}},oe={class:`card flex justify-center`};function se(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`integerOnly`),n(` is present, only integers can be accepted as input.`)],-1)]]),_:1},16),t(`div`,oe,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,integerOnly:``},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var ce=l(ae,[[`render`,se]]),le={data(){return{value:null,code:{basic:`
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
`}}}},ue={class:`card flex justify-center`};function de(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Enable the `),t(`i`,null,`mask`),n(` option to hide the values in the input fields.`)],-1)]]),_:1},16),t(`div`,ue,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,mask:``},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var fe=l(le,[[`render`,de]]),pe={data(){return{value:null,code:{basic:`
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
`}}}},me={class:`card flex justify-center`},he={class:`flex flex-col items-center`},ge={key:0,class:`px-4`},_e={class:`flex justify-between mt-8 self-stretch`};function ve(n,r,o,l,d,h){return p(),e(a,null,[c(y,f(i(n.$attrs)),{default:_(()=>[...r[1]||=[t(`p`,null,`A sample UI implementation with templating and additional elements.`,-1)]]),_:1},16),t(`div`,me,[t(`div`,he,[r[3]||=t(`div`,{class:`font-bold text-xl mb-2`},`Authenticate Your Account`,-1),r[4]||=t(`p`,{class:`text-surface-500 dark:text-surface-400 block mb-8`},`Please enter the code sent to your phone.`,-1),c(x,{modelValue:d.value,"onUpdate:modelValue":r[0]||=e=>d.value=e,length:6,style:{gap:`0`}},{default:_(({attrs:n,events:i,index:a})=>[t(`input`,m({type:`text`},n,u(i,!0),{class:`custom-otp-input`}),null,16),a===3?(p(),e(`div`,ge,[...r[2]||=[t(`i`,{class:`pi pi-minus`},null,-1)]])):s(``,!0)]),_:1},8,[`modelValue`]),t(`div`,_e,[c(g,{label:`Resend Code`,link:``,class:`p-0`}),c(g,{label:`Submit Code`})])])]),c(S,{code:d.code},null,8,[`code`])],64)}var ye=l(pe,[[`render`,ve],[`__scopeId`,`data-v-8487f53d`]]),be={data(){return{value:null,code:{basic:`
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
`}}}},xe={class:`card flex justify-center`};function Se(n,r,o,s,l,d){return p(),e(a,null,[c(y,f(i(n.$attrs)),{default:_(()=>[...r[1]||=[t(`p`,null,`Define a template with your own UI elements with bindings to the provided events and attributes to replace the default design.`,-1)]]),_:1},16),t(`div`,xe,[c(x,{modelValue:l.value,"onUpdate:modelValue":r[0]||=e=>l.value=e},{default:_(({attrs:e,events:n})=>[t(`input`,m({type:`text`},e,u(n,!0),{class:`custom-otp-input`}),null,16)]),_:1},8,[`modelValue`])]),c(S,{code:l.code},null,8,[`code`])],64)}var Ce=l(be,[[`render`,Se],[`__scopeId`,`data-v-e87c9f0e`]]),we={data(){return{value:null,docs:[{data:A(`InputOtp`),key:`InputOtp`}]}}};function Te(e,t,n,r,i,a){return p(),o(j,{docs:i.docs},{default:_(()=>[c(x,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Ee=l(we,[[`render`,Te]]),De={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ee},{id:`pt.doc.inputotp`,label:`InputOtp PT Options`,component:E,data:A(`InputOtp`)}]}}},$={class:`doc-main`};function Oe(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,$,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputOtp Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var ke=l(De,[[`render`,Oe]]),Ae={};function je(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Me=l(Ae,[[`render`,je]]),Ne={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:O(`InputOtp`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:k(`InputOtp`)},{id:`theming.preset`,label:`Built-in Presets`,component:M,data:`inputotp`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Me}]}]}}},Pe={class:`doc-main`};function Fe(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Pe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputOtp Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Ie=l(Ne,[[`render`,Fe]]),Le={data(){return{docs:[{id:`import`,label:`Import`,component:ie},{id:`basic`,label:`Basic`,component:z},{id:`forms`,label:`Forms`,component:Q},{id:`mask`,label:`Mask`,component:fe},{id:`integeronly`,label:`Integer Only`,component:ce},{id:`filled`,label:`Filled`,component:U},{id:`sizes`,label:`Sizes`,component:q},{id:`template`,label:`Template`,component:Ce},{id:`sample`,label:`Sample`,component:ye},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:ke,themingDoc:Ie}}};function Re(e,t,n,r,i,a){return p(),o(D,{title:`Vue Otp Input Component`,header:`InputOtp`,description:`Input Otp is used to enter one time passwords.`,componentDocs:i.docs,apiDocs:[`InputOtp`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ze=l(Le,[[`render`,Re]]);export{ze as default};