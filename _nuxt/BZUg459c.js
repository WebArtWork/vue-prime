//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,h as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./CMcMFhnp.js";import{t as C}from"./C3vrpcXY.js";import{c as ee,f as te,o as w,p as T,s as E}from"./ax-hKbzX.js";import{t as D}from"./BtpykZoH.js";import{t as O}from"./m0HD7MtZ.js";import{t as k}from"./7Xmd6W4m.js";import{r as A,t as j}from"./CX0eGGVu.js";import{n as M,r as N,t as P}from"./BVho7Rb6.js";import{t as F}from"./DPxNq1LU.js";import{t as I}from"./D16u7m1l.js";var L={data(){return{code:{basic:`
<label for="price">Price</label>
<InputNumber inputId="price" />

<span id="label_number">Number</span>
<InputNumber aria-labelledby="label_number" />

<InputNumber aria-label="Number" />
`}}}};function R(e,r,i,a,s,l){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`inputId`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. The input element uses `),t(`i`,null,`spinbutton`),n(` role in addition to the `),t(`i`,null,`aria-valuemin`),n(`, `),t(`i`,null,`aria-valuemax`),n(` and `),t(`i`,null,`aria-valuenow`),n(` attributes. `)],-1),c(x,m({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the input.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Increments the value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Decrements the value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Set the minimum value if provided.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Set the maximum value if provided.`)])])])],-1)]),_:1},16)}var z=l(L,[[`render`,R]]),B={data(){return{value1:20,value2:25,value3:10.5,code:{basic:`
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
`}}}},V={class:`card flex flex-wrap gap-4`},H={class:`flex-auto`},U={class:`flex-auto`},W={class:`flex-auto`};function G(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`Spinner buttons are enabled using the `),t(`i`,null,`showButtons`),n(` property and layout is defined with the `),t(`i`,null,`buttonLayout`),n(`.`)],-1)]]),_:1},16),t(`div`,V,[t(`div`,H,[o[4]||=t(`label`,{for:`stacked-buttons`,class:`font-bold block mb-2`},` Stacked `,-1),c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,inputId:`stacked-buttons`,showButtons:``,mode:`currency`,currency:`USD`,fluid:``},null,8,[`modelValue`])]),t(`div`,U,[o[5]||=t(`label`,{for:`minmax-buttons`,class:`font-bold block mb-2`},` Min-Max Boundaries `,-1),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,inputId:`minmax-buttons`,mode:`decimal`,showButtons:``,min:0,max:100,fluid:``},null,8,[`modelValue`])]),t(`div`,W,[o[8]||=t(`label`,{for:`horizontal-buttons`,class:`font-bold block mb-2`},` Horizontal with Step `,-1),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,inputId:`horizontal-buttons`,showButtons:``,buttonLayout:`horizontal`,step:.25,mode:`currency`,currency:`EUR`,fluid:``},{incrementbuttonicon:_(()=>[...o[6]||=[t(`span`,{class:`pi pi-plus`},null,-1)]]),decrementbuttonicon:_(()=>[...o[7]||=[t(`span`,{class:`pi pi-minus`},null,-1)]]),_:1},8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var K=l(B,[[`render`,G]]),q={data(){return{value:null,code:{basic:`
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
`}}}},J={class:`card flex justify-center`};function Y(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`showClear`),n(` is enabled, a clear icon is added to reset the InputNumber.`)],-1)]]),_:1},16),t(`div`,J,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,showClear:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var X=l(q,[[`render`,Y]]),Z={data(){return{value1:1500,value2:2500,value3:4250,value4:5002,code:{basic:`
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
`}}}},Q={class:`card flex flex-wrap gap-4`},ne={class:`flex-auto`},re={class:`flex-auto`},ie={class:`flex-auto`},ae={class:`flex-auto`};function oe(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[4]||=[t(`p`,null,[n(`Monetary values are enabled by setting `),t(`i`,null,`mode`),n(` property as `),t(`i`,null,`currency`),n(`. In this setting, `),t(`i`,null,`currency`),n(` property also needs to be defined using ISO 4217 standard such as "USD" for the US dollar.`)],-1)]]),_:1},16),t(`div`,Q,[t(`div`,ne,[o[5]||=t(`label`,{for:`currency-us`,class:`font-bold block mb-2`},` United States `,-1),c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,inputId:`currency-us`,mode:`currency`,currency:`USD`,locale:`en-US`,fluid:``},null,8,[`modelValue`])]),t(`div`,re,[o[6]||=t(`label`,{for:`currency-germany`,class:`font-bold block mb-2`},` Germany `,-1),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,inputId:`currency-germany`,mode:`currency`,currency:`EUR`,locale:`de-DE`,fluid:``},null,8,[`modelValue`])]),t(`div`,ie,[o[7]||=t(`label`,{for:`currency-india`,class:`font-bold block mb-2`},` India `,-1),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,inputId:`currency-india`,mode:`currency`,currency:`INR`,currencyDisplay:`code`,locale:`en-IN`,fluid:``},null,8,[`modelValue`])]),t(`div`,ae,[o[8]||=t(`label`,{for:`currency-japan`,class:`font-bold block mb-2`},` Japan `,-1),c(S,{modelValue:u.value4,"onUpdate:modelValue":o[3]||=e=>u.value4=e,inputId:`currency-japan`,mode:`currency`,currency:`JPY`,locale:`jp-JP`,fluid:``},null,8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var se=l(Z,[[`render`,oe]]),ce={data(){return{value:50,code:{basic:`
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
`}}}},le={class:`card flex justify-center`};function ue(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,le,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,disabled:``,prefix:`%`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var de=l(ce,[[`render`,ue]]),fe={data(){return{value:null,code:{basic:`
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
`}}}},pe={class:`card flex justify-center`};function me(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,pe,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,variant:`filled`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var he=l(fe,[[`render`,me]]),ge={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},_e={class:`card flex flex-wrap justify-center items-end gap-4`};function ve(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[4]||=n(`A floating label appears on top of the input field when focused. Visit `,-1),c(u,{to:`/floatlabel`},{default:_(()=>[...o[3]||=[n(`FloatLabel`,-1)]]),_:1}),o[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,_e,[c(C,null,{default:_(()=>[c(S,{modelValue:d.value1,"onUpdate:modelValue":o[0]||=e=>d.value1=e,inputId:`over_label`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),c(C,{variant:`in`},{default:_(()=>[c(S,{modelValue:d.value2,"onUpdate:modelValue":o[1]||=e=>d.value2=e,inputId:`in_label`,mode:`currency`,currency:`USD`,locale:`en-US`,variant:`filled`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),c(C,{variant:`on`},{default:_(()=>[c(S,{modelValue:d.value3,"onUpdate:modelValue":o[2]||=e=>d.value3=e,inputId:`on_label`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var ye=l(ge,[[`render`,ve]]),be={data(){return{value:null,code:{basic:`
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
`}}}},xe={class:`card`};function Se(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,xe,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,fluid:``,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Ce=l(be,[[`render`,Se]]),we={data(){return{initialValues:{amount:5},resolver:T(ee({amount:te([E().gt(0,{message:`Must be greater than 0.`}).lt(10,{message:`Must be less than 10.`}),w(null)]).refine(e=>e!==null,{message:`Number is required.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Te={class:`card flex justify-center`},Ee={class:`flex flex-col gap-1`};function De(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`InputNumber integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,Te,[c(D,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:_(e=>[t(`div`,Ee,[c(S,{name:`amount`,fluid:``}),e.amount?.invalid?(p(),o(O,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.amount.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Oe=l(we,[[`render`,De]]),ke={data(){return{value:1,code:{basic:`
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
`}}}},Ae={class:`card flex justify-center`};function je(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),c(u,{to:`/iftalabel`},{default:_(()=>[...o[1]||=[n(`IftaLabel`,-1)]]),_:1}),o[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,Ae,[c(k,null,{default:_(()=>[c(S,{modelValue:d.value,"onUpdate:modelValue":o[0]||=e=>d.value=e,inputId:`price_input`,mode:`currency`,currency:`USD`,locale:`en-US`,variant:`filled`},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`price_input`},`Price`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var Me=l(ke,[[`render`,je]]),Ne={data(){return{code:{basic:`
import InputNumber from '@wawjs/vue-prime/inputnumber';
`}}}};function Pe(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Fe=l(Ne,[[`render`,Pe]]),Ie={data(){return{value1:null,value2:null,code:{basic:`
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
`}}}},Le={class:`card flex flex-wrap justify-center gap-4`};function Re(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,Le,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,invalid:u.value1===null,mode:`decimal`,minFractionDigits:2,placeholder:`Amount`},null,8,[`modelValue`,`invalid`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,invalid:u.value2===null,mode:`decimal`,minFractionDigits:2,variant:`filled`,placeholder:`Amount`},null,8,[`modelValue`,`invalid`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ze=l(Ie,[[`render`,Re]]),Be={data(){return{value1:151351,value2:115744,value3:635524,value4:732762,code:{basic:`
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
`}}}},Ve={class:`card flex flex-wrap gap-4`},He={class:`flex-auto`},Ue={class:`flex-auto`},We={class:`flex-auto`},Ge={class:`flex-auto`};function Ke(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[4]||=[t(`p`,null,[n(`Localization information such as grouping and decimal symbols are defined with the `),t(`i`,null,`locale`),n(` property which defaults to the user locale.`)],-1)]]),_:1},16),t(`div`,Ve,[t(`div`,He,[o[5]||=t(`label`,{for:`locale-user`,class:`font-bold block mb-2`},` User Locale `,-1),c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,inputId:`locale-user`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])]),t(`div`,Ue,[o[6]||=t(`label`,{for:`locale-us`,class:`font-bold block mb-2`},` United States Locale `,-1),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,inputId:`locale-us`,locale:`en-US`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])]),t(`div`,We,[o[7]||=t(`label`,{for:`locale-german`,class:`font-bold block mb-2`},` German Locale `,-1),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,inputId:`locale-german`,locale:`de-DE`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])]),t(`div`,Ge,[o[8]||=t(`label`,{for:`locale-indian`,class:`font-bold block mb-2`},` Indian Locale `,-1),c(S,{modelValue:u.value4,"onUpdate:modelValue":o[3]||=e=>u.value4=e,inputId:`locale-indian`,locale:`en-IN`,minFractionDigits:2,fluid:``},null,8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var qe=l(Be,[[`render`,Ke]]),Je={data(){return{value1:42723,value2:58151,value3:2351.35,value4:50,code:{basic:`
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
`}}}},Ye={class:`card flex flex-wrap gap-4`},Xe={class:`flex-auto`},Ze={class:`flex-auto`},Qe={class:`flex-auto`},$e={class:`flex-auto`};function et(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[4]||=[t(`p`,null,[n(`InputNumber is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,Ye,[t(`div`,Xe,[o[5]||=t(`label`,{for:`integeronly`,class:`font-bold block mb-2`},` Integer Only `,-1),c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,inputId:`integeronly`,fluid:``},null,8,[`modelValue`])]),t(`div`,Ze,[o[6]||=t(`label`,{for:`withoutgrouping`,class:`font-bold block mb-2`},` Without Grouping `,-1),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,inputId:`withoutgrouping`,useGrouping:!1,fluid:``},null,8,[`modelValue`])]),t(`div`,Qe,[o[7]||=t(`label`,{for:`minmaxfraction`,class:`font-bold block mb-2`},` Min-Max Fraction Digits `,-1),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,inputId:`minmaxfraction`,minFractionDigits:2,maxFractionDigits:5,fluid:``},null,8,[`modelValue`])]),t(`div`,$e,[o[8]||=t(`label`,{for:`minmax`,class:`font-bold block mb-2`},` Min-Max Boundaries `,-1),c(S,{modelValue:u.value4,"onUpdate:modelValue":o[3]||=e=>u.value4=e,inputId:`minmax`,min:0,max:100,fluid:``},null,8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var tt=l(Je,[[`render`,et]]),nt={data(){return{value1:20,value2:50,value3:10,value4:20,code:{basic:`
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
`}}}},rt={class:`card flex flex-wrap gap-4`},it={class:`flex-auto`},at={class:`flex-auto`},ot={class:`flex-auto`},st={class:`flex-auto`};function ct(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[4]||=[t(`p`,null,[n(`Custom texts e.g. units can be placed before or after the input section with the `),t(`i`,null,`prefix`),n(` and `),t(`i`,null,`suffix`),n(` properties.`)],-1)]]),_:1},16),t(`div`,rt,[t(`div`,it,[o[5]||=t(`label`,{for:`mile`,class:`font-bold block mb-2`},` Mile `,-1),c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,inputId:`mile`,suffix:` mi`,fluid:``},null,8,[`modelValue`])]),t(`div`,at,[o[6]||=t(`label`,{for:`percent`,class:`font-bold block mb-2`},` Percent `,-1),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,inputId:`percent`,prefix:`%`,fluid:``},null,8,[`modelValue`])]),t(`div`,ot,[o[7]||=t(`label`,{for:`expiry`,class:`font-bold block mb-2`},` Expiry `,-1),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,inputId:`expiry`,prefix:`Expires in `,suffix:` days`,fluid:``},null,8,[`modelValue`])]),t(`div`,st,[o[8]||=t(`label`,{for:`temperature`,class:`font-bold block mb-2`},` Temperature `,-1),c(S,{modelValue:u.value4,"onUpdate:modelValue":o[3]||=e=>u.value4=e,inputId:`temperature`,prefix:`↑ `,suffix:`℃`,min:0,max:40,fluid:``},null,8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var lt=l(nt,[[`render`,ct]]),ut={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},dt={class:`card flex flex-col items-center gap-4`};function ft(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`InputNumber provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,dt,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,size:`small`,placeholder:`Small`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,placeholder:`Normal`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,size:`large`,placeholder:`Large`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var pt=l(ut,[[`render`,ft]]),mt={data(){return{value:50,code:{basic:`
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
`}}}},ht={class:`card flex justify-center`};function gt(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Buttons can also placed vertically by setting `),t(`i`,null,`buttonLayout`),n(` as `),t(`i`,null,`vertical`),n(`.`)],-1)]]),_:1},16),t(`div`,ht,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,showButtons:``,buttonLayout:`vertical`,style:{width:`3rem`},min:0,max:99},{incrementbuttonicon:_(()=>[...o[2]||=[t(`span`,{class:`pi pi-plus`},null,-1)]]),decrementbuttonicon:_(()=>[...o[3]||=[t(`span`,{class:`pi pi-minus`},null,-1)]]),_:1},8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var _t=l(mt,[[`render`,gt]]),vt={data(){return{value:20,docs:[{data:P(`InputNumber`),key:`InputNumber`}]}}};function yt(e,t,n,r,i,a){return p(),o(F,{docs:i.docs},{default:_(()=>[c(S,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,inputId:`stacked-buttons`,showButtons:``,mode:`currency`,currency:`USD`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var $=l(vt,[[`render`,yt]]),bt={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.inputnumber`,label:`InputNumber PT Options`,component:A,data:P(`InputNumber`)}]}}},xt={class:`doc-main`};function St(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,xt,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputNumber Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Ct=l(bt,[[`render`,St]]),wt={};function Tt(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Et=l(wt,[[`render`,Tt]]),Dt={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:A,data:M(`InputNumber`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:A,data:N(`InputNumber`)},{id:`theming.preset`,label:`Built-in Presets`,component:I,data:`inputnumber`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Et}]}]}}},Ot={class:`doc-main`};function kt(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Ot,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputNumber Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var At=l(Dt,[[`render`,kt]]),jt={data(){return{docs:[{id:`import`,label:`Import`,component:Fe},{id:`numerals`,label:`Numerals`,component:tt},{id:`forms`,label:`Forms`,component:Oe},{id:`locale`,label:`Locale`,component:qe},{id:`currency`,label:`Currency`,component:se},{id:`prefixsuffix`,label:`Prefix & Suffix`,component:lt},{id:`buttons`,label:`Buttons`,component:K},{id:`vertical`,label:`Vertical`,component:_t},{id:`floatlabel`,label:`Float Label`,component:ye},{id:`iftalabel`,label:`Ifta Label`,component:Me},{id:`clearicon`,label:`Clear Icon`,component:X},{id:`sizes`,label:`Sizes`,component:pt},{id:`fluid`,label:`Fluid`,component:Ce},{id:`filled`,label:`Filled`,component:he},{id:`disabled`,label:`Disabled`,component:de},{id:`invalid`,label:`Invalid`,component:ze},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:Ct,themingDoc:At}}};function Mt(e,t,n,r,i,a){return p(),o(j,{title:`Vue InputNumber Component`,header:`InputNumber`,description:`InputNumber is an input component to provide numerical input.`,componentDocs:i.docs,apiDocs:[`InputNumber`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Nt=l(jt,[[`render`,Mt]]);export{Nt as default};