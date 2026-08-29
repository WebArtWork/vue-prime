import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./aWtJLJ76.js";import{t as h}from"./3ov5PR6A.js";import{t as g}from"./Ml85u6AS.js";import{t as _}from"./DZuPBnNS.js";import{t as v}from"./BDNMzG2s.js";import{s as y,t as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as te}from"./TVEjftwL.js";import{c as j,f as M,o as N,p as P,s as F}from"./BGOawyKp.js";var I={data(){return{code:{basic:`
<label for="price">Price</label>
<InputNumber inputId="price" />

<span id="label_number">Number</span>
<InputNumber aria-labelledby="label_number" />

<InputNumber aria-label="Number" />
`}}}};function L(e,t,a,s,c,d){let p=E,m=S;return r(),i(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` Value to describe the component can either be provided via `),l(`i`,null,`label`),u(` tag combined with `),l(`i`,null,`inputId`),u(` prop or using `),l(`i`,null,`aria-labelledby`),u(`, `),l(`i`,null,`aria-label`),u(` props. The input element uses `),l(`i`,null,`spinbutton`),u(` role in addition to the `),l(`i`,null,`aria-valuemin`),u(`, `),l(`i`,null,`aria-valuemax`),u(` and `),l(`i`,null,`aria-valuenow`),u(` attributes. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=l(`h3`,null,`Keyboard Support`,-1),t[3]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the input.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`up arrow`)]),l(`td`,null,`Increments the value.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`Decrements the value.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`home`)]),l(`td`,null,`Set the minimum value if provided.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`end`)]),l(`td`,null,`Set the maximum value if provided.`)])])])],-1)]),_:1},16)}var R=v(I,[[`render`,L]]),z={data(){return{value1:20,value2:25,value3:10.5,code:{basic:`
<InputNumber v-model="value1" inputId="stacked-buttons" showButtons mode="currency" currency="USD" fluid />
<InputNumber v-model="value2" inputId="minmax-buttons" mode="decimal" showButtons :min="0" :max="100" fluid />
<InputNumber v-model="value3" inputId="horizontal-buttons" showButtons buttonLayout="horizontal" :step="0.25" mode="currency" currency="EUR" fluid>
    <template #incrementbuttonicon>
        <span class="pi pi-plus" />
    </template>
    <template #decrementbuttonicon>
        <span class="pi pi-minus" />
    </template>
</InputNumber>
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="stacked-buttons" class="font-bold block mb-2"> Stacked </label>
            <InputNumber v-model="value1" inputId="stacked-buttons" showButtons mode="currency" currency="USD" fluid />
        </div>

        <div class="flex-auto">
            <label for="minmax-buttons" class="font-bold block mb-2"> Min-Max Boundaries </label>
            <InputNumber v-model="value2" inputId="minmax-buttons" mode="decimal" showButtons :min="0" :max="100" fluid />
        </div>
        <div class="flex-auto">
            <label for="horizontal-buttons" class="font-bold block mb-2"> Horizontal with Step </label>
            <InputNumber v-model="value3" inputId="horizontal-buttons" showButtons buttonLayout="horizontal" :step="0.25" mode="currency" currency="EUR" fluid>
                <template #incrementbuttonicon>
                    <span class="pi pi-plus" />
                </template>
                <template #decrementbuttonicon>
                    <span class="pi pi-minus" />
                </template>
            </InputNumber>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: 20,
            value2: 25,
            value3: 10.5
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="stacked-buttons" class="font-bold block mb-2"> Stacked </label>
            <InputNumber v-model="value1" inputId="stacked-buttons" showButtons mode="currency" currency="USD" fluid />
        </div>

        <div class="flex-auto">
            <label for="minmax-buttons" class="font-bold block mb-2"> Min-Max Boundaries </label>
            <InputNumber v-model="value2" inputId="minmax-buttons" mode="decimal" showButtons :min="0" :max="100" fluid />
        </div>
        <div class="flex-auto">
            <label for="horizontal-buttons" class="font-bold block mb-2"> Horizontal with Step </label>
            <InputNumber v-model="value3" inputId="horizontal-buttons" showButtons buttonLayout="horizontal" :step="0.25" mode="currency" currency="EUR" fluid >
                <template #incrementbuttonicon>
                    <span class="pi pi-plus" />
                </template>
                <template #decrementbuttonicon>
                    <span class="pi pi-minus" />
                </template>
            </InputNumber>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(20);
const value2 = ref(25);
const value3 = ref(10.5);
<\/script>
`}}}},B={class:`card flex flex-wrap gap-4`},V={class:`flex-auto`},H={class:`flex-auto`},U={class:`flex-auto`};function W(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`Spinner buttons are enabled using the `),l(`i`,null,`showButtons`),u(` property and layout is defined with the `),l(`i`,null,`buttonLayout`),u(`.`)],-1)]]),_:1},16),l(`div`,B,[l(`div`,V,[i[4]||=l(`label`,{for:`stacked-buttons`,class:`font-bold block mb-2`},` Stacked `,-1),f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,inputId:`stacked-buttons`,showButtons:``,mode:`currency`,currency:`USD`,fluid:``},null,8,[`modelValue`])]),l(`div`,H,[i[5]||=l(`label`,{for:`minmax-buttons`,class:`font-bold block mb-2`},` Min-Max Boundaries `,-1),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,inputId:`minmax-buttons`,mode:`decimal`,showButtons:``,min:0,max:100,fluid:``},null,8,[`modelValue`])]),l(`div`,U,[i[8]||=l(`label`,{for:`horizontal-buttons`,class:`font-bold block mb-2`},` Horizontal with Step `,-1),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,inputId:`horizontal-buttons`,showButtons:``,buttonLayout:`horizontal`,step:.25,mode:`currency`,currency:`EUR`,fluid:``},{incrementbuttonicon:n(()=>[...i[6]||=[l(`span`,{class:`pi pi-plus`},null,-1)]]),decrementbuttonicon:n(()=>[...i[7]||=[l(`span`,{class:`pi pi-minus`},null,-1)]]),_:1},8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var G=v(z,[[`render`,W]]),K={data(){return{value:null,code:{basic:`
<InputNumber v-model="value" showClear />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" showClear />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" showClear />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
<\/script>
`}}}},q={class:`card flex justify-center`};function J(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`showClear`),u(` is enabled, a clear icon is added to reset the InputNumber.`)],-1)]]),_:1},16),l(`div`,q,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,showClear:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Y=v(K,[[`render`,J]]),X={data(){return{value1:1500,value2:2500,value3:4250,value4:5002,code:{basic:`
<InputNumber v-model="value1" inputId="currency-us" mode="currency" currency="USD" locale="en-US" fluid />
<InputNumber v-model="value2" inputId="currency-germany" mode="currency" currency="EUR" locale="de-DE" />
<InputNumber v-model="value3" inputId="currency-india" mode="currency" currency="INR" currencyDisplay="code" locale="en-IN" fluid />
<InputNumber v-model="value4" inputId="currency-japan" mode="currency" currency="JPY" locale="jp-JP" fluid />
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="currency-us" class="font-bold block mb-2"> United States </label>
            <InputNumber v-model="value1" inputId="currency-us" mode="currency" currency="USD" locale="en-US" fluid />
        </div>
        <div class="flex-auto">
            <label for="currency-germany" class="font-bold block mb-2"> Germany </label>
            <InputNumber v-model="value2" inputId="currency-germany" mode="currency" currency="EUR" locale="de-DE" fluid />
        </div>
        <div class="flex-auto">
            <label for="currency-india" class="font-bold block mb-2"> India </label>
            <InputNumber v-model="value3" inputId="currency-india" mode="currency" currency="INR" currencyDisplay="code" locale="en-IN" fluid />
        </div>
        <div class="flex-auto">
            <label for="currency-japan" class="font-bold block mb-2"> Japan </label>
            <InputNumber v-model="value4" inputId="currency-japan" mode="currency" currency="JPY" locale="jp-JP" fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: 1500,
            value2: 2500,
            value3: 4250,
            value4: 5002
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="currency-us" class="font-bold block mb-2"> United States </label>
            <InputNumber v-model="value1" inputId="currency-us" mode="currency" currency="USD" locale="en-US" fluid />
        </div>
        <div class="flex-auto">
            <label for="currency-germany" class="font-bold block mb-2"> Germany </label>
            <InputNumber v-model="value2" inputId="currency-germany" mode="currency" currency="EUR" locale="de-DE" fluid />
        </div>
        <div class="flex-auto">
            <label for="currency-india" class="font-bold block mb-2"> India </label>
            <InputNumber v-model="value3" inputId="currency-india" mode="currency" currency="INR" currencyDisplay="code" locale="en-IN" fluid />
        </div>
        <div class="flex-auto">
            <label for="currency-japan" class="font-bold block mb-2"> Japan </label>
            <InputNumber v-model="value4" inputId="currency-japan" mode="currency" currency="JPY" locale="jp-JP" fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(1500);
const value2 = ref(2500);
const value3 = ref(4250);
const value4 = ref(5002);
<\/script>
`}}}},Z={class:`card flex flex-wrap gap-4`},Q={class:`flex-auto`},ne={class:`flex-auto`},re={class:`flex-auto`},ie={class:`flex-auto`};function ae(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[4]||=[l(`p`,null,[u(`Monetary values are enabled by setting `),l(`i`,null,`mode`),u(` property as `),l(`i`,null,`currency`),u(`. In this setting, `),l(`i`,null,`currency`),u(` property also needs to be defined using ISO 4217 standard such as "USD" for the US dollar.`)],-1)]]),_:1},16),l(`div`,Z,[l(`div`,Q,[i[5]||=l(`label`,{for:`currency-us`,class:`font-bold block mb-2`},` United States `,-1),f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,inputId:`currency-us`,mode:`currency`,currency:`USD`,locale:`en-US`,fluid:``},null,8,[`modelValue`])]),l(`div`,ne,[i[6]||=l(`label`,{for:`currency-germany`,class:`font-bold block mb-2`},` Germany `,-1),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,inputId:`currency-germany`,mode:`currency`,currency:`EUR`,locale:`de-DE`,fluid:``},null,8,[`modelValue`])]),l(`div`,re,[i[7]||=l(`label`,{for:`currency-india`,class:`font-bold block mb-2`},` India `,-1),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,inputId:`currency-india`,mode:`currency`,currency:`INR`,currencyDisplay:`code`,locale:`en-IN`,fluid:``},null,8,[`modelValue`])]),l(`div`,ie,[i[8]||=l(`label`,{for:`currency-japan`,class:`font-bold block mb-2`},` Japan `,-1),f(_,{modelValue:p.value4,"onUpdate:modelValue":i[3]||=e=>p.value4=e,inputId:`currency-japan`,mode:`currency`,currency:`JPY`,locale:`jp-JP`,fluid:``},null,8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var oe=v(X,[[`render`,ae]]),se={data(){return{value:50,code:{basic:`
<InputNumber v-model="value" disabled prefix="%" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" disabled prefix="%" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 50
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" disabled prefix="%" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(50);
<\/script>
`}}}},ce={class:`card flex justify-center`};function le(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),l(`div`,ce,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,disabled:``,prefix:`%`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var ue=v(se,[[`render`,le]]),de={data(){return{value:null,code:{basic:`
<InputNumber v-model="value" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref();
<\/script>
`}}}},fe={class:`card flex justify-center`};function pe(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Specify the `),l(`i`,null,`variant`),u(` property as `),l(`i`,null,`filled`),u(` to display the component with a higher visual emphasis than the default `),l(`i`,null,`outlined`),u(` style.`)],-1)]]),_:1},16),l(`div`,fe,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,variant:`filled`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var me=v(de,[[`render`,pe]]),he={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel>
    <InputNumber v-model="value1" inputId="over_label" mode="currency" currency="USD" locale="en-US" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <InputNumber v-model="value2" inputId="in_label" mode="currency" currency="USD" locale="en-US" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <InputNumber v-model="value3" inputId="on_label" mode="currency" currency="USD" locale="en-US" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputNumber v-model="value1" inputId="over_label" mode="currency" currency="USD" locale="en-US" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputNumber v-model="value2" inputId="in_label" mode="currency" currency="USD" locale="en-US" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputNumber v-model="value3" inputId="on_label" mode="currency" currency="USD" locale="en-US" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputNumber v-model="value1" inputId="over_label" mode="currency" currency="USD" locale="en-US" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputNumber v-model="value2" inputId="in_label" mode="currency" currency="USD" locale="en-US" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputNumber v-model="value3" inputId="on_label" mode="currency" currency="USD" locale="en-US" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},ge={class:`card flex flex-wrap justify-center items-end gap-4`};function _e(e,i,a,o,p,h){let _=y,v=S,b=g,x=m,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[4]||=u(`A floating label appears on top of the input field when focused. Visit `,-1),f(_,{to:`/floatlabel`},{default:n(()=>[...i[3]||=[u(`FloatLabel`,-1)]]),_:1}),i[5]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,ge,[f(x,null,{default:n(()=>[f(b,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,inputId:`over_label`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),i[6]||=l(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),f(x,{variant:`in`},{default:n(()=>[f(b,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,inputId:`in_label`,mode:`currency`,currency:`USD`,locale:`en-US`,variant:`filled`},null,8,[`modelValue`]),i[7]||=l(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),f(x,{variant:`on`},{default:n(()=>[f(b,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,inputId:`on_label`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),i[8]||=l(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var ve=v(he,[[`render`,_e]]),ye={data(){return{value:null,code:{basic:`
<InputNumber v-model="value" fluid mode="currency" currency="USD" locale="en-US" />
`,options:`
<template>
    <div class="card">
        <InputNumber v-model="value" fluid mode="currency" currency="USD" locale="en-US" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <InputNumber v-model="value" fluid mode="currency" currency="USD" locale="en-US" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref();
<\/script>
`}}}},be={class:`card`};function xe(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`fluid`),u(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),l(`div`,be,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,fluid:``,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Se=v(ye,[[`render`,xe]]),Ce={data(){return{initialValues:{amount:5},resolver:P(j({amount:M([F().gt(0,{message:`Must be greater than 0.`}).lt(10,{message:`Must be less than 10.`}),N(null)]).refine(e=>e!==null,{message:`Number is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
    <div class="flex flex-col gap-1">
        <InputNumber name="amount" fluid />
        <Message v-if="$form.amount?.invalid" severity="error" size="small" variant="simple">{{ $form.amount.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-1">
                <InputNumber name="amount" fluid />
                <Message v-if="$form.amount?.invalid" severity="error" size="small" variant="simple">{{ $form.amount.error?.message }}</Message>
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
                amount: 5
            },
            resolver: zodResolver(
                z.object({
                    amount: z.union([z.number().gt(0, { message: 'Must be greater than 0.' }).lt(10, { message: 'Must be less than 10.' }), z.literal(null)]).refine((val) => val !== null, { message: 'Number is required.' })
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
                <InputNumber name="amount" fluid />
                <Message v-if="$form.amount?.invalid" severity="error" size="small" variant="simple">{{ $form.amount.error?.message }}</Message>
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
    amount: 5
});
const resolver = ref(zodResolver(
    z.object({
        amount: z.union([z.number().gt(0, { message: 'Must be greater than 0.' }).lt(10, { message: 'Must be less than 10.' }), z.literal(null)]).refine((val) => val !== null, { message: 'Number is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},we={class:`card flex justify-center`},Te={class:`flex flex-col gap-1`};function Ee(o,m,h,v,y,x){let C=p,w=S,T=g,D=_,O=b,k=te,A=E;return r(),s(c,null,[f(w,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[m[1]||=u(`InputNumber integrates seamlessly with the `,-1),f(C,{to:`/forms`},{default:n(()=>[...m[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),m[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,we,[f(k,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:x.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:n(t=>[l(`div`,Te,[f(T,{name:`amount`,fluid:``}),t.amount?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.amount.error?.message),1)]),_:2},1024)):a(``,!0)]),f(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var De=v(Ce,[[`render`,Ee]]),Oe={data(){return{value:1,code:{basic:`
<IftaLabel>
    <InputNumber v-model="value" inputId="price_input" mode="currency" currency="USD" locale="en-US" variant="filled" />
    <label for="price_input">Price</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputNumber v-model="value" inputId="price_input" mode="currency" currency="USD" locale="en-US" variant="filled" />
            <label for="price_input">Price</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 1
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputNumber v-model="value" inputId="price_input" mode="currency" currency="USD" locale="en-US" variant="filled" />
            <label for="price_input">Price</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(1);
<\/script>
`}}}},ke={class:`card flex justify-center`};function Ae(e,i,a,o,p,m){let _=y,v=S,b=g,x=h,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(`IftaLabel is used to create infield top aligned labels. Visit `,-1),f(_,{to:`/iftalabel`},{default:n(()=>[...i[1]||=[u(`IftaLabel`,-1)]]),_:1}),i[3]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,ke,[f(x,null,{default:n(()=>[f(b,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,inputId:`price_input`,mode:`currency`,currency:`USD`,locale:`en-US`,variant:`filled`},null,8,[`modelValue`]),i[4]||=l(`label`,{for:`price_input`},`Price`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var je=v(Oe,[[`render`,Ae]]),Me={data(){return{code:{basic:`
import InputNumber from '@wawjs/vue-prime/inputnumber';
`}}}};function Ne(e,n,i,a,o,l){let u=S,p=E;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Pe=v(Me,[[`render`,Ne]]),Fe={data(){return{value1:null,value2:null,code:{basic:`
<InputNumber v-model="value1" :invalid="value1 === null" mode="decimal" :minFractionDigits="2" placeholder="Amount" />
<InputNumber v-model="value2" :invalid="value2 === null" mode="decimal" :minFractionDigits="2" variant="filled" placeholder="Amount" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <InputNumber v-model="value1" :invalid="value1 === null" mode="decimal" :minFractionDigits="2" placeholder="Amount" />
        <InputNumber v-model="value2" :invalid="value2 === null" mode="decimal" :minFractionDigits="2" variant="filled" placeholder="Amount" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <InputNumber v-model="value1" :invalid="value1 === null" mode="decimal" :minFractionDigits="2" placeholder="Amount" />
        <InputNumber v-model="value2" :invalid="value2 === null" mode="decimal" :minFractionDigits="2" variant="filled" placeholder="Amount" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(null);
const value2 = ref(null);
<\/script>
`}}}},Ie={class:`card flex flex-wrap justify-center gap-4`};function Le(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(`Invalid state is displayed using the `),l(`i`,null,`invalid`),u(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),l(`div`,Ie,[f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,invalid:p.value1===null,mode:`decimal`,minFractionDigits:2,placeholder:`Amount`},null,8,[`modelValue`,`invalid`]),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,invalid:p.value2===null,mode:`decimal`,minFractionDigits:2,variant:`filled`,placeholder:`Amount`},null,8,[`modelValue`,`invalid`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Re=v(Fe,[[`render`,Le]]),ze={data(){return{value1:151351,value2:115744,value3:635524,value4:732762,code:{basic:`
<InputNumber v-model="value1" inputId="locale-user" :minFractionDigits="2" fluid />
<InputNumber v-model="value2" inputId="locale-us" locale="en-US" :minFractionDigits="2" fluid />
<InputNumber v-model="value3" inputId="locale-german" locale="de-DE" :minFractionDigits="2" fluid />
<InputNumber v-model="value4" inputId="locale-indian" locale="en-IN" :minFractionDigits="2" fluid />
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="locale-user" class="font-bold block mb-2"> User Locale </label>
            <InputNumber v-model="value1" inputId="locale-user" :minFractionDigits="2" fluid />
        </div>
        <div class="flex-auto">
            <label for="locale-us" class="font-bold block mb-2"> United States Locale </label>
            <InputNumber v-model="value2" inputId="locale-us" locale="en-US" :minFractionDigits="2" fluid />
        </div>
        <div class="flex-auto">
            <label for="locale-german" class="font-bold block mb-2"> German Locale </label>
            <InputNumber v-model="value3" inputId="locale-german" locale="de-DE" :minFractionDigits="2" fluid />
        </div>
        <div class="flex-auto">
            <label for="locale-indian" class="font-bold block mb-2"> Indian Locale </label>
            <InputNumber v-model="value4" inputId="locale-indian" locale="en-IN" :minFractionDigits="2" fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: 151351,
            value2: 115744,
            value3: 635524,
            value4: 732762
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="locale-user" class="font-bold block mb-2"> User Locale </label>
            <InputNumber v-model="value1" inputId="locale-user" :minFractionDigits="2" fluid />
        </div>
        <div class="flex-auto">
            <label for="locale-us" class="font-bold block mb-2"> United States Locale </label>
            <InputNumber v-model="value2" inputId="locale-us" locale="en-US" :minFractionDigits="2" fluid />
        </div>
        <div class="flex-auto">
            <label for="locale-german" class="font-bold block mb-2"> German Locale </label>
            <InputNumber v-model="value3" inputId="locale-german" locale="de-DE" :minFractionDigits="2" fluid />
        </div>
        <div class="flex-auto">
            <label for="locale-indian" class="font-bold block mb-2"> Indian Locale </label>
            <InputNumber v-model="value4" inputId="locale-indian" locale="en-IN" :minFractionDigits="2" fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(151351);
const value2 = ref(115744);
const value3 = ref(635524);
const value4 = ref(732762);
<\/script>
`}}}},Be={class:`card flex flex-wrap gap-4`},Ve={class:`flex-auto`},He={class:`flex-auto`},Ue={class:`flex-auto`},We={class:`flex-auto`};function Ge(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[4]||=[l(`p`,null,[u(`Localization information such as grouping and decimal symbols are defined with the `),l(`i`,null,`locale`),u(` property which defaults to the user locale.`)],-1)]]),_:1},16),l(`div`,Be,[l(`div`,Ve,[i[5]||=l(`label`,{for:`locale-user`,class:`font-bold block mb-2`},` User Locale `,-1),f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,inputId:`locale-user`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])]),l(`div`,He,[i[6]||=l(`label`,{for:`locale-us`,class:`font-bold block mb-2`},` United States Locale `,-1),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,inputId:`locale-us`,locale:`en-US`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])]),l(`div`,Ue,[i[7]||=l(`label`,{for:`locale-german`,class:`font-bold block mb-2`},` German Locale `,-1),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,inputId:`locale-german`,locale:`de-DE`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])]),l(`div`,We,[i[8]||=l(`label`,{for:`locale-indian`,class:`font-bold block mb-2`},` Indian Locale `,-1),f(_,{modelValue:p.value4,"onUpdate:modelValue":i[3]||=e=>p.value4=e,inputId:`locale-indian`,locale:`en-IN`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var Ke=v(ze,[[`render`,Ge]]),qe={data(){return{value1:42723,value2:58151,value3:2351.35,value4:50,code:{basic:`
<InputNumber v-model="value1" inputId="integeronly" fluid />
<InputNumber v-model="value2" inputId="withoutgrouping" :useGrouping="false" fluid />
<InputNumber v-model="value3" inputId="minmaxfraction" :minFractionDigits="2" :maxFractionDigits="5" fluid />
<InputNumber v-model="value4" inputId="minmax" :min="0" :max="100" fluid />
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="integeronly" class="font-bold block mb-2"> Integer Only </label>
            <InputNumber v-model="value1" inputId="integeronly" fluid />
        </div>
        <div class="flex-auto">
            <label for="withoutgrouping" class="font-bold block mb-2"> Without Grouping </label>
            <InputNumber v-model="value2" inputId="withoutgrouping" :useGrouping="false" fluid />
        </div>
        <div class="flex-auto">
            <label for="minmaxfraction" class="font-bold block mb-2"> Min-Max Fraction Digits </label>
            <InputNumber v-model="value3" inputId="minmaxfraction" :minFractionDigits="2" :maxFractionDigits="5" fluid />
        </div>
        <div class="flex-auto">
            <label for="minmax" class="font-bold block mb-2"> Min-Max Boundaries </label>
            <InputNumber v-model="value4" inputId="minmax" :min="0" :max="100" fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: 42723,
            value2: 58151,
            value3: 2351.35,
            value4: 50
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="integeronly" class="font-bold block mb-2"> Integer Only </label>
            <InputNumber v-model="value1" inputId="integeronly" fluid />
        </div>
        <div class="flex-auto">
            <label for="withoutgrouping" class="font-bold block mb-2"> Without Grouping </label>
            <InputNumber v-model="value2" inputId="withoutgrouping" :useGrouping="false" fluid />
        </div>
        <div class="flex-auto">
            <label for="minmaxfraction" class="font-bold block mb-2"> Min-Max Fraction Digits </label>
            <InputNumber v-model="value3" inputId="minmaxfraction" :minFractionDigits="2" :maxFractionDigits="5" fluid />
        </div>
        <div class="flex-auto">
            <label for="minmax" class="font-bold block mb-2"> Min-Max Boundaries </label>
            <InputNumber v-model="value4" inputId="minmax" :min="0" :max="100" fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(42723);
const value2 = ref(58151);
const value3 = ref(2351.35);
const value4 = ref(50);
<\/script>
`}}}},Je={class:`card flex flex-wrap gap-4`},Ye={class:`flex-auto`},Xe={class:`flex-auto`},Ze={class:`flex-auto`},Qe={class:`flex-auto`};function $e(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[4]||=[l(`p`,null,[u(`InputNumber is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,Je,[l(`div`,Ye,[i[5]||=l(`label`,{for:`integeronly`,class:`font-bold block mb-2`},` Integer Only `,-1),f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,inputId:`integeronly`,fluid:``},null,8,[`modelValue`])]),l(`div`,Xe,[i[6]||=l(`label`,{for:`withoutgrouping`,class:`font-bold block mb-2`},` Without Grouping `,-1),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,inputId:`withoutgrouping`,useGrouping:!1,fluid:``},null,8,[`modelValue`])]),l(`div`,Ze,[i[7]||=l(`label`,{for:`minmaxfraction`,class:`font-bold block mb-2`},` Min-Max Fraction Digits `,-1),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,inputId:`minmaxfraction`,minFractionDigits:2,maxFractionDigits:5,fluid:``},null,8,[`modelValue`])]),l(`div`,Qe,[i[8]||=l(`label`,{for:`minmax`,class:`font-bold block mb-2`},` Min-Max Boundaries `,-1),f(_,{modelValue:p.value4,"onUpdate:modelValue":i[3]||=e=>p.value4=e,inputId:`minmax`,min:0,max:100,fluid:``},null,8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var et=v(qe,[[`render`,$e]]),tt={data(){return{value1:20,value2:50,value3:10,value4:20,code:{basic:`
<InputNumber v-model="value1" inputId="mile" suffix=" mi" fluid />
<InputNumber v-model="value2" inputId="percent" prefix="%" fluid />
<InputNumber v-model="value3" inputId="expiry" prefix="Expires in " suffix=" days" fluid />
<InputNumber v-model="value4" inputId="temperature" prefix="&uarr; " suffix="℃" :min="0" :max="40" fluid />
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="mile" class="font-bold block mb-2"> Mile </label>
            <InputNumber v-model="value1" inputId="mile" suffix=" mi" fluid />
        </div>
        <div class="flex-auto">
            <label for="percent" class="font-bold block mb-2"> Percent </label>
            <InputNumber v-model="value2" inputId="percent" prefix="%" fluid />
        </div>
        <div class="flex-auto">
            <label for="expiry" class="font-bold block mb-2"> Expiry </label>
            <InputNumber v-model="value3" inputId="expiry" prefix="Expires in " suffix=" days" fluid />
        </div>
        <div class="flex-auto">
            <label for="temperature" class="font-bold block mb-2"> Temperature </label>
            <InputNumber v-model="value4" inputId="temperature" prefix="&uarr; " suffix="℃" :min="0" :max="40" fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: 20,
            value2: 50,
            value3: 10,
            value4: 20
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="mile" class="font-bold block mb-2"> Mile </label>
            <InputNumber v-model="value1" inputId="mile" suffix=" mi" fluid />
        </div>
        <div class="flex-auto">
            <label for="percent" class="font-bold block mb-2"> Percent </label>
            <InputNumber v-model="value2" inputId="percent" prefix="%" fluid />
        </div>
        <div class="flex-auto">
            <label for="expiry" class="font-bold block mb-2"> Expiry </label>
            <InputNumber v-model="value3" inputId="expiry" prefix="Expires in " suffix=" days" fluid />
        </div>
        <div class="flex-auto">
            <label for="temperature" class="font-bold block mb-2"> Temperature </label>
            <InputNumber v-model="value4" inputId="temperature" prefix="&uarr; " suffix="℃" :min="0" :max="40" fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(20);
const value2 = ref(50);
const value3 = ref(10);
const value4 = ref(20);
<\/script>
`}}}},nt={class:`card flex flex-wrap gap-4`},rt={class:`flex-auto`},it={class:`flex-auto`},at={class:`flex-auto`},ot={class:`flex-auto`};function st(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[4]||=[l(`p`,null,[u(`Custom texts e.g. units can be placed before or after the input section with the `),l(`i`,null,`prefix`),u(` and `),l(`i`,null,`suffix`),u(` properties.`)],-1)]]),_:1},16),l(`div`,nt,[l(`div`,rt,[i[5]||=l(`label`,{for:`mile`,class:`font-bold block mb-2`},` Mile `,-1),f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,inputId:`mile`,suffix:` mi`,fluid:``},null,8,[`modelValue`])]),l(`div`,it,[i[6]||=l(`label`,{for:`percent`,class:`font-bold block mb-2`},` Percent `,-1),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,inputId:`percent`,prefix:`%`,fluid:``},null,8,[`modelValue`])]),l(`div`,at,[i[7]||=l(`label`,{for:`expiry`,class:`font-bold block mb-2`},` Expiry `,-1),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,inputId:`expiry`,prefix:`Expires in `,suffix:` days`,fluid:``},null,8,[`modelValue`])]),l(`div`,ot,[i[8]||=l(`label`,{for:`temperature`,class:`font-bold block mb-2`},` Temperature `,-1),f(_,{modelValue:p.value4,"onUpdate:modelValue":i[3]||=e=>p.value4=e,inputId:`temperature`,prefix:`↑ `,suffix:`℃`,min:0,max:40,fluid:``},null,8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var ct=v(tt,[[`render`,st]]),lt={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<InputNumber v-model="value1" size="small" placeholder="Small" mode="currency" currency="USD" locale="en-US" />
<InputNumber v-model="value2" placeholder="Normal" mode="currency" currency="USD" locale="en-US" />
<InputNumber v-model="value3" size="large" placeholder="Large" mode="currency" currency="USD" locale="en-US" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <InputNumber v-model="value1" size="small" placeholder="Small" mode="currency" currency="USD" locale="en-US" />
        <InputNumber v-model="value2" placeholder="Normal" mode="currency" currency="USD" locale="en-US" />
        <InputNumber v-model="value3" size="large" placeholder="Large" mode="currency" currency="USD" locale="en-US" />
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
        <InputNumber v-model="value1" size="small" placeholder="Small" mode="currency" currency="USD" locale="en-US" />
        <InputNumber v-model="value2" placeholder="Normal" mode="currency" currency="USD" locale="en-US" />
        <InputNumber v-model="value3" size="large" placeholder="Large" mode="currency" currency="USD" locale="en-US" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},ut={class:`card flex flex-col items-center gap-4`};function dt(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`InputNumber provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,ut,[f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,size:`small`,placeholder:`Small`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,placeholder:`Normal`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,size:`large`,placeholder:`Large`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var ft=v(lt,[[`render`,dt]]),pt={data(){return{value:50,code:{basic:`
<InputNumber v-model="value" showButtons buttonLayout="vertical" style="width: 3rem" :min="0" :max="99">
    <template #incrementbuttonicon>
        <span class="pi pi-plus" />
    </template>
    <template #decrementbuttonicon>
        <span class="pi pi-minus" />
    </template>
</InputNumber>
`,options:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" showButtons buttonLayout="vertical" style="width: 3rem" :min="0" :max="99">
            <template #incrementbuttonicon>
                <span class="pi pi-plus" />
            </template>
            <template #decrementbuttonicon>
                <span class="pi pi-minus" />
            </template>
        </InputNumber>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 50
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputNumber v-model="value" showButtons buttonLayout="vertical" style="width: 3rem" :min="0" :max="99">
            <template #incrementbuttonicon>
                <span class="pi pi-plus" />
            </template>
            <template #decrementbuttonicon>
                <span class="pi pi-minus" />
            </template>
        </InputNumber>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(50);
<\/script>
`}}}},mt={class:`card flex justify-center`};function ht(e,i,a,o,p,m){let h=S,_=g,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Buttons can also placed vertically by setting `),l(`i`,null,`buttonLayout`),u(` as `),l(`i`,null,`vertical`),u(`.`)],-1)]]),_:1},16),l(`div`,mt,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,showButtons:``,buttonLayout:`vertical`,style:{width:`3rem`},min:0,max:99},{incrementbuttonicon:n(()=>[...i[2]||=[l(`span`,{class:`pi pi-plus`},null,-1)]]),decrementbuttonicon:n(()=>[...i[3]||=[l(`span`,{class:`pi pi-minus`},null,-1)]]),_:1},8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var gt=v(pt,[[`render`,ht]]),_t={data(){return{value:20,docs:[{data:k(`InputNumber`),key:`InputNumber`}]}}};function vt(e,t,a,o,s,c){let l=g,u=A;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,inputId:`stacked-buttons`,showButtons:``,mode:`currency`,currency:`USD`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var yt=v(_t,[[`render`,vt]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:yt},{id:`pt.doc.inputnumber`,label:`InputNumber PT Options`,component:w,data:k(`InputNumber`)}]}}},bt={class:`doc-main`};function xt(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,bt,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`InputNumber Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var St=v($,[[`render`,xt]]),Ct={};function wt(e,a){let o=S;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Tt=v(Ct,[[`render`,wt]]),Et={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`InputNumber`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`InputNumber`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`inputnumber`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Tt}]}]}}},Dt={class:`doc-main`};function Ot(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,Dt,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`InputNumber Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var kt=v(Et,[[`render`,Ot]]),At={data(){return{docs:[{id:`import`,label:`Import`,component:Pe},{id:`numerals`,label:`Numerals`,component:et},{id:`forms`,label:`Forms`,component:De},{id:`locale`,label:`Locale`,component:Ke},{id:`currency`,label:`Currency`,component:oe},{id:`prefixsuffix`,label:`Prefix & Suffix`,component:ct},{id:`buttons`,label:`Buttons`,component:G},{id:`vertical`,label:`Vertical`,component:gt},{id:`floatlabel`,label:`Float Label`,component:ve},{id:`iftalabel`,label:`Ifta Label`,component:je},{id:`clearicon`,label:`Clear Icon`,component:Y},{id:`sizes`,label:`Sizes`,component:ft},{id:`fluid`,label:`Fluid`,component:Se},{id:`filled`,label:`Filled`,component:me},{id:`disabled`,label:`Disabled`,component:ue},{id:`invalid`,label:`Invalid`,component:Re},{id:`accessibility`,label:`Accessibility`,component:R}],ptComponent:St,themingDoc:kt}}};function jt(e,t,n,a,o,s){let c=T;return r(),i(c,{title:`Vue InputNumber Component`,header:`InputNumber`,description:`InputNumber is an input component to provide numerical input.`,componentDocs:o.docs,apiDocs:[`InputNumber`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Mt=v(At,[[`render`,jt]]);export{Mt as default};