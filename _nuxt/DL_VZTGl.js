import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./aWtJLJ76.js";import{t as h}from"./3ov5PR6A.js";import{t as g}from"./Bu2I9Izl.js";import{t as _}from"./DZuPBnNS.js";import{t as v}from"./BDNMzG2s.js";import{s as y,t as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as j}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as te,d as M,p as N}from"./BGOawyKp.js";var P={data(){return{code:{basic:`
<label for="firstname">Firstname</label>
<InputText id="firstname" />

<span id="lastname">Lastname</span>
<InputText aria-labelledby="lastname" />

<InputText aria-label="Age"/>
`}}}};function F(e,t,a,s,c,d){let p=E,m=S;return r(),i(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` InputText component renders a native input element that implicitly includes any passed prop. Value to describe the component can either be provided via `),l(`i`,null,`label`),u(` tag combined with `),l(`i`,null,`id`),u(` prop or using `),l(`i`,null,`aria-labelledby`),u(`, `),l(`i`,null,`aria-label`),u(` props. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=l(`h3`,null,`Keyboard Support`,-1),t[3]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the input.`)])])])],-1)]),_:1},16)}var I=v(P,[[`render`,F]]),L={data(){return{value:null,code:{basic:`
<InputText type="text" v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputText type="text" v-model="value" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>
        
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputText type="text" v-model="value" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},R={class:`card flex justify-center`};function z(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`InputText is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,R,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,type:`text`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var B=v(L,[[`render`,z]]),V={data(){return{value:null,code:{basic:`
<InputText v-model="value" disabled placeholder="Disabled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputText v-model="value" disabled placeholder="Disabled" />
    </div>
</template>

<script setup>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputText v-model="value" disabled placeholder="Disabled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},H={class:`card flex justify-center`};function U(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),l(`div`,H,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,disabled:``,placeholder:`Disabled`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var W=v(V,[[`render`,U]]),G={data(){return{value:null,code:{basic:`
<InputText type="text" v-model="value" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputText v-model="value" type="text" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex justify-center">
        <InputText v-model="value" type="text" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},K={class:`card flex justify-center`};function q(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Specify the `),l(`i`,null,`variant`),u(` property as `),l(`i`,null,`filled`),u(` to display the component with a higher visual emphasis than the default `),l(`i`,null,`outlined`),u(` style.`)],-1)]]),_:1},16),l(`div`,K,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,type:`text`,variant:`filled`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var J=v(G,[[`render`,q]]),Y={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel>
    <InputText id="over_label" v-model="value1" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <InputText id="in_label" v-model="value2" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <InputText id="on_label" v-model="value3" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputText id="over_label" v-model="value1" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputText id="in_label" v-model="value2" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="on_label" v-model="value3" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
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
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputText id="over_label" v-model="value1" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputText id="in_label" v-model="value2" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="on_label" v-model="value3" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},X={class:`card flex flex-wrap justify-center items-end gap-4`};function Z(e,i,a,o,p,h){let _=y,v=S,b=g,x=m,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[4]||=u(`FloatLabel visually integrates a label with its form element. Visit `,-1),f(_,{to:`/floatlabel`},{default:n(()=>[...i[3]||=[u(`FloatLabel`,-1)]]),_:1}),i[5]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,X,[f(x,null,{default:n(()=>[f(b,{id:`over_label`,modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,autocomplete:`off`},null,8,[`modelValue`]),i[6]||=l(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),f(x,{variant:`in`},{default:n(()=>[f(b,{id:`in_label`,modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`]),i[7]||=l(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),f(x,{variant:`on`},{default:n(()=>[f(b,{id:`on_label`,modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,autocomplete:`off`},null,8,[`modelValue`]),i[8]||=l(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var Q=v(Y,[[`render`,Z]]),ne={data(){return{value:null,code:{basic:`
<InputText type="text" v-model="value" fluid />
`,options:`
<template>
    <div class="card">
        <InputText type="text" v-model="value" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card">
        <InputText type="text" v-model="value" fluid />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},re={class:`card`};function ie(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`fluid`),u(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),l(`div`,re,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,type:`text`,fluid:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var ae=v(ne,[[`render`,ie]]),oe={data(){return{initialValues:{username:``,email:``},resolver:N(te({username:M().min(1,{message:`Username is required.`}),email:M().min(1,{message:`Email is required.`}).email({message:`Invalid email address.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
    <div class="flex flex-col gap-1">
        <InputText name="username" type="text" placeholder="Username" />
        <Message v-if="$form.username?.invalid" severity="error" size="small" variant="simple">{{ $form.username.error?.message }}</Message>
    </div>
    <div class="flex flex-col gap-1">
        <InputText name="email" type="text" placeholder="Email" />
        <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-1">
                <InputText name="username" type="text" placeholder="Username" fluid />
                <Message v-if="$form.username?.invalid" severity="error" size="small" variant="simple">{{ $form.username.error?.message }}</Message>
            </div>
            <div class="flex flex-col gap-1">
                <InputText name="email" type="text" placeholder="Email" fluid />
                <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error?.message }}</Message>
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
                username: '',
                email: ''
            },
            resolver: zodResolver(
                z.object({
                    username: z.string().min(1, { message: 'Username is required.' }),
                    email: z.string().min(1, { message: 'Email is required.' }).email({ message: 'Invalid email address.' })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-1">
                <InputText name="username" type="text" placeholder="Username" fluid />
                <Message v-if="$form.username?.invalid" severity="error" size="small" variant="simple">{{ $form.username.error?.message }}</Message>
            </div>
            <div class="flex flex-col gap-1">
                <InputText name="email" type="text" placeholder="Email" fluid />
                <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error?.message }}</Message>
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
    username: '',
    email: ''
});

const resolver = ref(zodResolver(
    z.object({
        username: z.string().min(1, { message: 'Username is required.' }),
        email: z.string().min(1, { message: 'Email is required.' }).email({ message: 'Invalid email address.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},se={class:`card flex justify-center`},ce={class:`flex flex-col gap-1`},le={class:`flex flex-col gap-1`};function ue(o,m,h,v,y,x){let C=p,w=S,T=g,D=_,O=b,k=ee,A=E;return r(),s(c,null,[f(w,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[m[1]||=u(`InputText integrates seamlessly with the `,-1),f(C,{to:`/forms`},{default:n(()=>[...m[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),m[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,se,[f(k,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:x.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:n(t=>[l(`div`,ce,[f(T,{name:`username`,type:`text`,placeholder:`Username`,fluid:``}),t.username?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.username.error?.message),1)]),_:2},1024)):a(``,!0)]),l(`div`,le,[f(T,{name:`email`,type:`text`,placeholder:`Email`,fluid:``}),t.email?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.email.error?.message),1)]),_:2},1024)):a(``,!0)]),f(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var de=v(oe,[[`render`,ue]]),fe={data(){return{value:null,code:{basic:`
<div class="flex flex-col gap-2">
    <label for="username">Username</label>
    <InputText id="username" v-model="value" aria-describedby="username-help" />
    <Message size="small" severity="secondary" variant="simple">Enter your username to reset your password.</Message>
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col gap-2">
            <label for="username">Username</label>
            <InputText id="username" v-model="value" aria-describedby="username-help" />
            <Message size="small" severity="secondary" variant="simple">Enter your username to reset your password.</Message>
        </div>
    </div>
</template>

<script setup>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col gap-2">
            <label for="username">Username</label>
            <InputText id="username" v-model="value" aria-describedby="username-help" />
            <Message size="small" severity="secondary" variant="simple">Enter your username to reset your password.</Message>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},pe={class:`card flex justify-center`},me={class:`flex flex-col gap-2`};function he(e,i,a,o,m,h){let v=p,y=S,b=g,x=_,C=E;return r(),s(c,null,[f(y,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(`An advisory text can be defined with the `,-1),f(v,{to:`/message`},{default:n(()=>[...i[1]||=[u(`Message`,-1)]]),_:1}),i[3]||=u(` component.`,-1)])]),_:1},16),l(`div`,pe,[l(`div`,me,[i[5]||=l(`label`,{for:`username`},`Username`,-1),f(b,{id:`username`,modelValue:m.value,"onUpdate:modelValue":i[0]||=e=>m.value=e,"aria-describedby":`username-help`},null,8,[`modelValue`]),f(x,{size:`small`,severity:`secondary`,variant:`simple`},{default:n(()=>[...i[4]||=[u(`Enter your username to reset your password.`,-1)]]),_:1})])]),f(C,{code:m.code},null,8,[`code`])],64)}var ge=v(fe,[[`render`,he]]),_e={data(){return{value:null,code:{basic:`
<IftaLabel>
    <InputText id="username" v-model="value" variant="filled" />
    <label for="username">Username</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputText id="username" v-model="value" variant="filled" />
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputText id="username" v-model="value" variant="filled" />
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ve={class:`card flex justify-center`};function ye(e,i,a,o,p,m){let _=y,v=S,b=g,x=h,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(`IftaLabel is used to create infield top aligned labels. Visit `,-1),f(_,{to:`/iftalabel`},{default:n(()=>[...i[1]||=[u(`IftaLabel`,-1)]]),_:1}),i[3]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,ve,[f(x,null,{default:n(()=>[f(b,{id:`username`,modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`]),i[4]||=l(`label`,{for:`username`},`Username`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var be=v(_e,[[`render`,ye]]),xe={data(){return{code:{basic:`
import InputText from '@wawjs/vue-prime/inputtext';
`}}}};function Se(e,n,i,a,o,l){let u=S,p=E;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ce=v(xe,[[`render`,Se]]),we={data(){return{value1:``,value2:``,code:{basic:`
<InputText v-model="value1" :invalid="!value1" placeholder="Name" />
<InputText v-model="value2" :invalid="!value2" variant="filled" placeholder="Name" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <InputText v-model="value1" :invalid="!value1" placeholder="Name" />
        <InputText v-model="value2" :invalid="!value2" variant="filled" placeholder="Name" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: '',
            value2: ''
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <InputText v-model="value1" :invalid="!value1" placeholder="Name" />
        <InputText v-model="value2" :invalid="!value2" variant="filled" placeholder="Name" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('');
const value2 = ref('');
<\/script>
`}}}},Te={class:`card flex flex-wrap justify-center gap-4`};function Ee(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(`Invalid state is displayed using the `),l(`i`,null,`invalid`),u(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),l(`div`,Te,[f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,invalid:!p.value1,placeholder:`Name`},null,8,[`modelValue`,`invalid`]),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,invalid:!p.value2,variant:`filled`,placeholder:`Name`},null,8,[`modelValue`,`invalid`])]),f(v,{code:p.code},null,8,[`code`])],64)}var De=v(we,[[`render`,Ee]]),Oe={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<InputText v-model="value1" type="text" size="small" placeholder="Small" />
<InputText v-model="value2" type="text" placeholder="Normal" />
<InputText v-model="value3" type="text" size="large" placeholder="Large" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <InputText v-model="value1" type="text" size="small" placeholder="Small" />
        <InputText v-model="value2" type="text" placeholder="Normal" />
        <InputText v-model="value3" type="text" size="large" placeholder="Large" />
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
        <InputText v-model="value1" type="text" size="small" placeholder="Small" />
        <InputText v-model="value2" type="text" placeholder="Normal" />
        <InputText v-model="value3" type="text" size="large" placeholder="Large" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},ke={class:`card flex flex-col items-center gap-4`};function Ae(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`InputText provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,ke,[f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,type:`text`,size:`small`,placeholder:`Small`},null,8,[`modelValue`]),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,type:`text`,placeholder:`Normal`},null,8,[`modelValue`]),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,type:`text`,size:`large`,placeholder:`Large`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var je=v(Oe,[[`render`,Ae]]),Me={data(){return{value:null,docs:[{data:k(`InputText`),key:`InputText`}]}}};function Ne(e,t,a,o,s,c){let l=g,u=A;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,placeholder:`Username`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Pe=v(Me,[[`render`,Ne]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Pe},{id:`pt.doc.inputtext`,label:`InputText PT Options`,component:w,data:k(`InputText`)}]}}},Fe={class:`doc-main`};function Ie(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,Fe,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`InputText Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Le=v($,[[`render`,Ie]]),Re={};function ze(e,a){let o=S;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Be=v(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`InputText`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`InputText`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`inputtext`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Be}]}]}}},He={class:`doc-main`};function Ue(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,He,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`InputText Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var We=v(Ve,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`import`,label:`Import`,component:Ce},{id:`basic`,label:`Basic`,component:B},{id:`forms`,label:`Forms`,component:de},{id:`floatlabel`,label:`Float Label`,component:Q},{id:`iftalabel`,label:`Ifta Label`,component:be},{id:`sizes`,label:`Sizes`,component:je},{id:`fluid`,label:`Fluid`,component:ae},{id:`helptext`,label:`Help Text`,component:ge},{id:`filled`,label:`Filled`,component:J},{id:`disabled`,label:`Disabled`,component:W},{id:`invalid`,label:`Invalid`,component:De},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:Le,themingDoc:We}}};function Ke(e,t,n,a,o,s){let c=T;return r(),i(c,{title:`Vue Input Component`,header:`InputText`,description:`InputText is an extension to standard input element with theming.`,componentDocs:o.docs,apiDocs:[`InputText`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var qe=v(Ge,[[`render`,Ke]]);export{qe as default};