import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./aWtJLJ76.js";import{t as h}from"./3ov5PR6A.js";import{t as g}from"./DZuPBnNS.js";import{t as _}from"./BDNMzG2s.js";import{s as v,t as y}from"#entry";import{n as b,r as x,t as S}from"./YJ0vMrr-.js";import{n as C,t as w}from"./UnDkH7mC.js";import{t as T}from"./DL-XYGXz.js";import{n as E,t as D}from"./Dnb0vtka.js";import{t as O}from"./CIbnC4CV.js";import{t as k}from"./TVEjftwL.js";import{c as A,d as ee,p as te}from"./BGOawyKp.js";import{t as j}from"./0QONkcrZ.js";var M={data(){return{code:{basic:`
<label for="date">Date</label>
<InputMask id="date" />

<span id="phone">Phone</span>
<InputMask aria-labelledby="phone" />

<InputMask aria-label="Age" />
`}}}};function N(e,t,a,s,c,d){let p=T,m=x;return r(),i(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` InputMask component renders a native input element that implicitly includes any passed prop. Value to describe the component can either be provided via `),l(`i`,null,`label`),u(` tag combined with `),l(`i`,null,`id`),u(` prop or using `),l(`i`,null,`aria-labelledby`),u(`, `),l(`i`,null,`aria-label`),u(` props. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=l(`h3`,null,`Keyboard Support`,-1),t[3]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the input.`)])])])],-1)]),_:1},16)}var P=_(M,[[`render`,N]]),F={data(){return{value:``,code:{basic:`
<InputMask id="basic" v-model="value" mask="99-999999" placeholder="99-999999" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputMask id="basic" v-model="value" mask="99-999999" placeholder="99-999999" />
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
        <InputMask id="basic" v-model="value" mask="99-999999" placeholder="99-999999" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},I={class:`card flex justify-center`};function L(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`InputMask is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,I,[f(g,{id:`basic`,modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var R=_(F,[[`render`,L]]),z={data(){return{value:``,code:{basic:`
<InputMask mask="99-999999" placeholder="Disabled" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputMask mask="99-999999" placeholder="Disabled" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
}
<\/script>
        
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputMask mask="99-999999" placeholder="Disabled" disabled />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
        `}}}},B={class:`card flex justify-center`};function V(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[0]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),l(`div`,B,[f(g,{mask:`99-999999`,placeholder:`Disabled`,disabled:``})]),f(_,{code:p.code},null,8,[`code`])],64)}var H=_(z,[[`render`,V]]),U={data(){return{value:``,code:{basic:`
<InputMask id="basic" v-model="value" variant="filled" mask="99-999999" placeholder="99-999999" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputMask id="basic" v-model="value" variant="filled" mask="99-999999" placeholder="99-999999" />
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
        <InputMask id="basic" v-model="value" variant="filled" mask="99-999999" placeholder="99-999999" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},W={class:`card flex justify-center`};function G(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Specify the `),l(`i`,null,`variant`),u(` property as `),l(`i`,null,`filled`),u(` to display the component with a higher visual emphasis than the default `),l(`i`,null,`outlined`),u(` style.`)],-1)]]),_:1},16),l(`div`,W,[f(g,{id:`basic`,modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,variant:`filled`,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var K=_(U,[[`render`,G]]),q={data(){return{value1:``,value2:``,value3:``,code:{basic:`
<FloatLabel>
    <InputMask id="over_label" v-model="value1" mask="999-99-9999" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <InputMask id="in_label" v-model="value2" mask="999-99-9999" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <InputMask id="on_label" v-model="value3" mask="999-99-9999" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputMask id="over_label" v-model="value1" mask="999-99-9999" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputMask id="in_label" v-model="value2" mask="999-99-9999" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputMask id="on_label" v-model="value3" mask="999-99-9999" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: '',
            value2: '',
            value3: ''
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputMask id="over_label" v-model="value1" mask="999-99-9999" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputMask id="in_label" v-model="value2" mask="999-99-9999" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputMask id="on_label" v-model="value3" mask="999-99-9999" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('');
const value2 = ref('');
const value3 = ref('');
<\/script>
        `}}}},J={class:`card flex flex-wrap justify-center items-end gap-4`};function Y(e,i,a,o,p,h){let g=v,_=x,y=j,b=m,S=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[4]||=u(`FloatLabel visually integrates a label with its form element. Visit `,-1),f(g,{to:`/floatlabel`},{default:n(()=>[...i[3]||=[u(`FloatLabel`,-1)]]),_:1}),i[5]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,J,[f(b,null,{default:n(()=>[f(y,{id:`over_label`,modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,mask:`999-99-9999`},null,8,[`modelValue`]),i[6]||=l(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),f(b,{variant:`in`},{default:n(()=>[f(y,{id:`in_label`,modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,mask:`999-99-9999`,variant:`filled`},null,8,[`modelValue`]),i[7]||=l(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),f(b,{variant:`on`},{default:n(()=>[f(y,{id:`on_label`,modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,mask:`999-99-9999`},null,8,[`modelValue`]),i[8]||=l(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),f(S,{code:p.code},null,8,[`code`])],64)}var X=_(q,[[`render`,Y]]),Z={data(){return{value:``,code:{basic:`
<InputMask v-model="value" fluid mask="99-999999" placeholder="99-999999" />
`,options:`
<template>
    <div class="card">
        <InputMask v-model="value" fluid mask="99-999999" placeholder="99-999999" />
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
        <InputMask v-model="value" fluid mask="99-999999" placeholder="99-999999" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},Q={class:`card`};function ne(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`fluid`),u(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),l(`div`,Q,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,fluid:``,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var re=_(Z,[[`render`,ne]]),ie={data(){return{initialValues:{serialNumber:``},resolver:te(A({serialNumber:ee().min(1,{message:`Serial number is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
    <div class="flex flex-col gap-1">
        <InputMask name="serialNumber" mask="99-999999" placeholder="99-999999" fluid />
        <Message v-if="$form.serialNumber?.invalid" severity="error" size="small" variant="simple">{{ $form.serialNumber.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-1">
                <InputMask name="serialNumber" mask="99-999999" placeholder="99-999999" fluid />
                <Message v-if="$form.serialNumber?.invalid" severity="error" size="small" variant="simple">{{ $form.serialNumber.error?.message }}</Message>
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
                serialNumber: ''
            },
            resolver: zodResolver(
                z.object({
                    serialNumber: z.string().min(1, { message: 'Serial number is required.' })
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
                <InputMask name="serialNumber" mask="99-999999" placeholder="99-999999" fluid />
                <Message v-if="$form.serialNumber?.invalid" severity="error" size="small" variant="simple">{{ $form.serialNumber.error?.message }}</Message>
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
    serialNumber: ''
});

const resolver = ref(zodResolver(
    z.object({
        serialNumber: z.string().min(1, { message: 'Serial number is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},ae={class:`card flex justify-center`},oe={class:`flex flex-col gap-1`};function se(o,m,h,_,v,b){let S=p,C=x,w=j,E=g,D=y,O=k,A=T;return r(),s(c,null,[f(C,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[m[1]||=u(`InputMask integrates seamlessly with the `,-1),f(S,{to:`/forms`},{default:n(()=>[...m[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),m[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,ae,[f(O,{resolver:v.resolver,initialValues:v.initialValues,onSubmit:b.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:n(t=>[l(`div`,oe,[f(w,{name:`serialNumber`,mask:`99-999999`,placeholder:`99-999999`,fluid:``}),t.serialNumber?.invalid?(r(),i(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.serialNumber.error?.message),1)]),_:2},1024)):a(``,!0)]),f(D,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:v.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ce=_(ie,[[`render`,se]]),le={data(){return{value:null,code:{basic:`
<IftaLabel>
    <InputMask id="ssn" v-model="value" mask="999-99-9999" variant="filled" />
    <label for="ssn">SSN</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputMask id="ssn" v-model="value" mask="999-99-9999" variant="filled" />
            <label for="ssn">SSN</label>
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
            <InputMask id="ssn" v-model="value" mask="999-99-9999" variant="filled" />
            <label for="ssn">SSN</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ue={class:`card flex justify-center`};function de(e,i,a,o,p,m){let g=v,_=x,y=j,b=h,S=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(`IftaLabel is used to create infield top aligned labels. Visit `,-1),f(g,{to:`/iftalabel`},{default:n(()=>[...i[1]||=[u(`IftaLabel`,-1)]]),_:1}),i[3]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,ue,[f(b,null,{default:n(()=>[f(y,{id:`ssn`,modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,mask:`999-99-9999`,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`]),i[4]||=l(`label`,{for:`ssn`},`SSN`,-1)]),_:1})]),f(S,{code:p.code},null,8,[`code`])],64)}var fe=_(le,[[`render`,de]]),pe={data(){return{code:{basic:`
import InputMask from '@wawjs/vue-prime/inputmask';
`}}}};function me(e,n,i,a,o,l){let u=x,p=T;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var he=_(pe,[[`render`,me]]),ge={data(){return{value1:``,value2:``,code:{basic:`
<InputMask v-model="value1" mask="99-999999" placeholder="Serial Key" :invalid="!value1" />
<InputMask v-model="value2" mask="99-999999" placeholder="Serial Key" :invalid="!value2" variant="filled" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <InputMask v-model="value1" mask="99-999999" placeholder="Serial Key" :invalid="!value1" />
        <InputMask v-model="value2" mask="99-999999" placeholder="Serial Key" :invalid="!value2" variant="filled" />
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
        <InputMask v-model="value1" mask="99-999999" placeholder="Serial Key" :invalid="!value1" />
        <InputMask v-model="value2" mask="99-999999" placeholder="Serial Key" :invalid="!value2" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('');
const value2 = ref('');
<\/script>
        `}}}},_e={class:`card flex flex-wrap justify-center gap-4`};function ve(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(`Invalid state is displayed using the `),l(`i`,null,`invalid`),u(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),l(`div`,_e,[f(g,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,mask:`99-999999`,placeholder:`Serial Key`,invalid:!p.value1},null,8,[`modelValue`,`invalid`]),f(g,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,mask:`99-999999`,placeholder:`Serial Key`,invalid:!p.value2,variant:`filled`},null,8,[`modelValue`,`invalid`])]),f(_,{code:p.code},null,8,[`code`])],64)}var ye=_(ge,[[`render`,ve]]),be={data(){return{value1:``,value2:``,value3:``,code:{basic:`
<div class="flex-auto">
    <label for="ssn" class="font-bold block mb-2">SSN</label>
    <InputMask id="ssn" v-model="value1" mask="999-99-9999" placeholder="999-99-9999" fluid />
</div>

<div class="flex-auto">
    <label for="phone" class="font-bold block mb-2">Phone</label>
    <InputMask id="phone" v-model="value2" mask="(999) 999-9999" placeholder="(999) 999-9999" fluid />
</div>

<div class="flex-auto">
    <label for="serial" class="font-bold block mb-2">Serial</label>
    <InputMask id="serial" v-model="value3" mask="a*-999-a999" placeholder="a*-999-a999" fluid />
</div>
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="ssn" class="font-bold block mb-2">SSN</label>
            <InputMask id="ssn" v-model="value1" mask="999-99-9999" placeholder="999-99-9999" fluid />
        </div>

        <div class="flex-auto">
            <label for="phone" class="font-bold block mb-2">Phone</label>
            <InputMask id="phone" v-model="value2" mask="(999) 999-9999" placeholder="(999) 999-9999" fluid />
        </div>

        <div class="flex-auto">
            <label for="serial" class="font-bold block mb-2">Serial</label>
            <InputMask id="serial" v-model="value3" mask="a*-999-a999" placeholder="a*-999-a999" fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: '',
            value2: '',
            value3: ''
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="ssn" class="font-bold block mb-2">SSN</label>
            <InputMask id="ssn" v-model="value1" mask="999-99-9999" placeholder="999-99-9999" fluid />
        </div>

        <div class="flex-auto">
            <label for="phone" class="font-bold block mb-2">Phone</label>
            <InputMask id="phone" v-model="value2" mask="(999) 999-9999" placeholder="(999) 999-9999" fluid />
        </div>

        <div class="flex-auto">
            <label for="serial" class="font-bold block mb-2">Serial</label>
            <InputMask id="serial" v-model="value3" mask="a*-999-a999" placeholder="a*-999-a999" fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('');
const value2 = ref('');
const value3 = ref('');
<\/script>
`}}}},xe={class:`card flex flex-wrap gap-4`},Se={class:`flex-auto`},Ce={class:`flex-auto`},we={class:`flex-auto`};function Te(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(` Mask format can be a combination of the following definitions; `),l(`i`,null,`a`),u(` for alphabetic characters, `),l(`i`,null,`9`),u(` for numeric characters and `),l(`i`,null,`*`),u(` for alphanumberic characters. In addition, formatting characters like `),l(`i`,null,`(`),u(`, `),l(`i`,null,`)`),u(` , `),l(`i`,null,`-`),u(` are also accepted. `)],-1)]]),_:1},16),l(`div`,xe,[l(`div`,Se,[i[4]||=l(`label`,{for:`ssn`,class:`font-bold block mb-2`},`SSN`,-1),f(g,{id:`ssn`,modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,mask:`999-99-9999`,placeholder:`999-99-9999`,fluid:``},null,8,[`modelValue`])]),l(`div`,Ce,[i[5]||=l(`label`,{for:`phone`,class:`font-bold block mb-2`},`Phone`,-1),f(g,{id:`phone`,modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,mask:`(999) 999-9999`,placeholder:`(999) 999-9999`,fluid:``},null,8,[`modelValue`])]),l(`div`,we,[i[6]||=l(`label`,{for:`serial`,class:`font-bold block mb-2`},`Serial`,-1),f(g,{id:`serial`,modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,mask:`a*-999-a999`,placeholder:`a*-999-a999`,fluid:``},null,8,[`modelValue`])])]),f(_,{code:p.code},null,8,[`code`])],64)}var Ee=_(be,[[`render`,Te]]),De={data(){return{value:``,code:{basic:`
<InputMask v-model="value" mask="(999) 999-9999? x99999" placeholder="(999) 999-9999? x99999" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputMask v-model="value" mask="(999) 999-9999? x99999"  placeholder="(999) 999-9999? x99999" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
}
<\/script>
        
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputMask v-model="value" mask="(999) 999-9999? x99999"  placeholder="(999) 999-9999? x99999" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
        `}}}},Oe={class:`card flex justify-center`};function ke(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When the input does not complete the mask definition, it is cleared by default. Use `),l(`i`,null,`autoClear`),u(` property to control this behavior. In addition, `),l(`i`,null,`?`),u(` is used to mark anything after the question mark optional.`)],-1)]]),_:1},16),l(`div`,Oe,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,mask:`(999) 999-9999? x99999`,placeholder:`(999) 999-9999? x99999`},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var Ae=_(De,[[`render`,ke]]),je={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<InputMask v-model="value1" placeholder="Small" size="small" mask="99-999999" />
<InputMask v-model="value2" placeholder="Normal" mask="99-999999" />
<InputMask v-model="value3" placeholder="Large" size="large" mask="99-999999" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <InputMask v-model="value1" placeholder="Small" size="small" mask="99-999999" />
        <InputMask v-model="value2" placeholder="Normal" mask="99-999999" />
        <InputMask v-model="value3" placeholder="Large" size="large" mask="99-999999" />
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
        <InputMask v-model="value1" placeholder="Small" size="small" mask="99-999999" />
        <InputMask v-model="value2" placeholder="Normal" mask="99-999999" />
        <InputMask v-model="value3" placeholder="Large" size="large" mask="99-999999" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},Me={class:`card flex flex-col items-center gap-4`};function Ne(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`InputMask provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,Me,[f(g,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,placeholder:`Small`,size:`small`,mask:`99-999999`},null,8,[`modelValue`]),f(g,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,placeholder:`Normal`,mask:`99-999999`},null,8,[`modelValue`]),f(g,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,placeholder:`Large`,size:`large`,mask:`99-999999`},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var Pe=_(je,[[`render`,Ne]]),Fe={data(){return{value:``,code:{basic:`
<InputMask id="basic" v-model="value" placeholder="99/99/9999" mask="99/99/9999" slotChar="mm/dd/yyyy" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputMask id="basic" v-model="value" placeholder="99/99/9999" mask="99/99/9999" slotChar="mm/dd/yyyy" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputMask id="basic" v-model="value" placeholder="99/99/9999" mask="99/99/9999" slotChar="mm/dd/yyyy" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},Ie={class:`card flex justify-center`};function Le(e,i,a,o,p,m){let h=x,g=j,_=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Default placeholder for a mask is underscore that can be customized using `),l(`i`,null,`slotChar`),u(` property.`)],-1)]]),_:1},16),l(`div`,Ie,[f(g,{id:`basic`,modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,placeholder:`99/99/9999`,mask:`99/99/9999`,slotChar:`mm/dd/yyyy`},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var Re=_(Fe,[[`render`,Le]]),ze={data(){return{value:null,docs:[{data:D(`InputMask`),key:`InputMask`}]}}};function Be(e,t,a,o,s,c){let l=j,u=O;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{id:`basic`,modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Ve=_(ze,[[`render`,Be]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ve},{id:`pt.doc.inputmask`,label:`InputMask PT Options`,component:C,data:D(`InputMask`)}]}}},He={class:`doc-main`};function Ue(e,t,n,i,a,o){let u=b,d=S;return r(),s(c,null,[l(`div`,He,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`InputMask Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var We=_($,[[`render`,Ue]]),Ge={};function Ke(e,a){let o=x;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var qe=_(Ge,[[`render`,Ke]]),Je={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:C,data:E(`InputMask`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:qe}]}]}}},Ye={class:`doc-main`};function Xe(e,t,n,i,a,o){let u=b,d=S;return r(),s(c,null,[l(`div`,Ye,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`InputMask Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Ze=_(Je,[[`render`,Xe]]),Qe={data(){return{docs:[{id:`import`,label:`Import`,component:he},{id:`basic`,label:`Basic`,component:R},{id:`forms`,label:`Forms`,component:ce},{id:`mask`,label:`Mask`,component:Ee},{id:`optional`,label:`Optional`,component:Ae},{id:`slotchar`,label:`SlotChar`,component:Re},{id:`floatlabel`,label:`Float Label`,component:X},{id:`iftalabel`,label:`Ifta Label`,component:fe},{id:`sizes`,label:`Sizes`,component:Pe},{id:`fluid`,label:`Fluid`,component:re},{id:`filled`,label:`Filled`,component:K},{id:`disabled`,label:`Disabled`,component:H},{id:`invalid`,label:`Invalid`,component:ye},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:We,themingDoc:Ze}}};function $e(e,t,n,a,o,s){let c=w;return r(),i(c,{title:`Vue Mask Component`,header:`InputMask`,description:`InputMask component is used to enter input in a certain format such as numeric, date, currency, email and phone.`,componentDocs:o.docs,apiDocs:[`InputMask`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var et=_(Qe,[[`render`,$e]]);export{et as default};