//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,h as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./PQupONgf.js";import{t as C}from"./C3vrpcXY.js";import{c as ee,d as te,p as w}from"./ax-hKbzX.js";import{t as T}from"./BtpykZoH.js";import{t as E}from"./m0HD7MtZ.js";import{t as D}from"./7Xmd6W4m.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";var N={data(){return{code:{basic:`
<label for="date">Date</label>
<InputMask id="date" />

<span id="phone">Phone</span>
<InputMask aria-labelledby="phone" />

<InputMask aria-label="Age" />
`}}}};function P(e,r,i,a,s,l){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` InputMask component renders a native input element that implicitly includes any passed prop. Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`id`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. `)],-1),c(x,m({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the input.`)])])])],-1)]),_:1},16)}var F=l(N,[[`render`,P]]),I={data(){return{value:``,code:{basic:`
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
        `}}}},L={class:`card flex justify-center`};function R(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`InputMask is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,L,[c(S,{id:`basic`,modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var z=l(I,[[`render`,R]]),B={data(){return{value:``,code:{basic:`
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
        `}}}},V={class:`card flex justify-center`};function H(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[0]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,V,[c(S,{mask:`99-999999`,placeholder:`Disabled`,disabled:``})]),c(x,{code:u.code},null,8,[`code`])],64)}var U=l(B,[[`render`,H]]),W={data(){return{value:``,code:{basic:`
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
        `}}}},G={class:`card flex justify-center`};function K(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,G,[c(S,{id:`basic`,modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,variant:`filled`,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var q=l(W,[[`render`,K]]),J={data(){return{value1:``,value2:``,value3:``,code:{basic:`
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
        `}}}},Y={class:`card flex flex-wrap justify-center items-end gap-4`};function X(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[4]||=n(`FloatLabel visually integrates a label with its form element. Visit `,-1),c(u,{to:`/floatlabel`},{default:_(()=>[...o[3]||=[n(`FloatLabel`,-1)]]),_:1}),o[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,Y,[c(C,null,{default:_(()=>[c(S,{id:`over_label`,modelValue:d.value1,"onUpdate:modelValue":o[0]||=e=>d.value1=e,mask:`999-99-9999`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),c(C,{variant:`in`},{default:_(()=>[c(S,{id:`in_label`,modelValue:d.value2,"onUpdate:modelValue":o[1]||=e=>d.value2=e,mask:`999-99-9999`,variant:`filled`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),c(C,{variant:`on`},{default:_(()=>[c(S,{id:`on_label`,modelValue:d.value3,"onUpdate:modelValue":o[2]||=e=>d.value3=e,mask:`999-99-9999`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var Z=l(J,[[`render`,X]]),Q={data(){return{value:``,code:{basic:`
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
        `}}}},ne={class:`card`};function re(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,ne,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,fluid:``,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ie=l(Q,[[`render`,re]]),ae={data(){return{initialValues:{serialNumber:``},resolver:w(ee({serialNumber:te().min(1,{message:`Serial number is required.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},oe={class:`card flex justify-center`},se={class:`flex flex-col gap-1`};function ce(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`InputMask integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,oe,[c(T,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:_(e=>[t(`div`,se,[c(S,{name:`serialNumber`,mask:`99-999999`,placeholder:`99-999999`,fluid:``}),e.serialNumber?.invalid?(p(),o(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.serialNumber.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var le=l(ae,[[`render`,ce]]),ue={data(){return{value:null,code:{basic:`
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
`}}}},de={class:`card flex justify-center`};function fe(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),c(u,{to:`/iftalabel`},{default:_(()=>[...o[1]||=[n(`IftaLabel`,-1)]]),_:1}),o[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,de,[c(D,null,{default:_(()=>[c(S,{id:`ssn`,modelValue:d.value,"onUpdate:modelValue":o[0]||=e=>d.value=e,mask:`999-99-9999`,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`ssn`},`SSN`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var pe=l(ue,[[`render`,fe]]),me={data(){return{code:{basic:`
import InputMask from '@wawjs/vue-prime/inputmask';
`}}}};function he(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ge=l(me,[[`render`,he]]),_e={data(){return{value1:``,value2:``,code:{basic:`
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
        `}}}},ve={class:`card flex flex-wrap justify-center gap-4`};function ye(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,ve,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,mask:`99-999999`,placeholder:`Serial Key`,invalid:!u.value1},null,8,[`modelValue`,`invalid`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,mask:`99-999999`,placeholder:`Serial Key`,invalid:!u.value2,variant:`filled`},null,8,[`modelValue`,`invalid`])]),c(x,{code:u.code},null,8,[`code`])],64)}var be=l(_e,[[`render`,ye]]),xe={data(){return{value1:``,value2:``,value3:``,code:{basic:`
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
`}}}},Se={class:`card flex flex-wrap gap-4`},Ce={class:`flex-auto`},we={class:`flex-auto`},Te={class:`flex-auto`};function Ee(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(` Mask format can be a combination of the following definitions; `),t(`i`,null,`a`),n(` for alphabetic characters, `),t(`i`,null,`9`),n(` for numeric characters and `),t(`i`,null,`*`),n(` for alphanumberic characters. In addition, formatting characters like `),t(`i`,null,`(`),n(`, `),t(`i`,null,`)`),n(` , `),t(`i`,null,`-`),n(` are also accepted. `)],-1)]]),_:1},16),t(`div`,Se,[t(`div`,Ce,[o[4]||=t(`label`,{for:`ssn`,class:`font-bold block mb-2`},`SSN`,-1),c(S,{id:`ssn`,modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,mask:`999-99-9999`,placeholder:`999-99-9999`,fluid:``},null,8,[`modelValue`])]),t(`div`,we,[o[5]||=t(`label`,{for:`phone`,class:`font-bold block mb-2`},`Phone`,-1),c(S,{id:`phone`,modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,mask:`(999) 999-9999`,placeholder:`(999) 999-9999`,fluid:``},null,8,[`modelValue`])]),t(`div`,Te,[o[6]||=t(`label`,{for:`serial`,class:`font-bold block mb-2`},`Serial`,-1),c(S,{id:`serial`,modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,mask:`a*-999-a999`,placeholder:`a*-999-a999`,fluid:``},null,8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var De=l(xe,[[`render`,Ee]]),Oe={data(){return{value:``,code:{basic:`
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
        `}}}},ke={class:`card flex justify-center`};function Ae(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When the input does not complete the mask definition, it is cleared by default. Use `),t(`i`,null,`autoClear`),n(` property to control this behavior. In addition, `),t(`i`,null,`?`),n(` is used to mark anything after the question mark optional.`)],-1)]]),_:1},16),t(`div`,ke,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,mask:`(999) 999-9999? x99999`,placeholder:`(999) 999-9999? x99999`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var je=l(Oe,[[`render`,Ae]]),Me={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},Ne={class:`card flex flex-col items-center gap-4`};function Pe(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`InputMask provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,Ne,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,placeholder:`Small`,size:`small`,mask:`99-999999`},null,8,[`modelValue`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,placeholder:`Normal`,mask:`99-999999`},null,8,[`modelValue`]),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,placeholder:`Large`,size:`large`,mask:`99-999999`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Fe=l(Me,[[`render`,Pe]]),Ie={data(){return{value:``,code:{basic:`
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
`}}}},Le={class:`card flex justify-center`};function Re(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Default placeholder for a mask is underscore that can be customized using `),t(`i`,null,`slotChar`),n(` property.`)],-1)]]),_:1},16),t(`div`,Le,[c(S,{id:`basic`,modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,placeholder:`99/99/9999`,mask:`99/99/9999`,slotChar:`mm/dd/yyyy`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ze=l(Ie,[[`render`,Re]]),Be={data(){return{value:null,docs:[{data:j(`InputMask`),key:`InputMask`}]}}};function Ve(e,t,n,r,i,a){return p(),o(M,{docs:i.docs},{default:_(()=>[c(S,{id:`basic`,modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,mask:`99-999999`,placeholder:`99-999999`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var $=l(Be,[[`render`,Ve]]),He={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.inputmask`,label:`InputMask PT Options`,component:O,data:j(`InputMask`)}]}}},Ue={class:`doc-main`};function We(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Ue,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputMask Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Ge=l(He,[[`render`,We]]),Ke={};function qe(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Je=l(Ke,[[`render`,qe]]),Ye={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`InputMask`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Je}]}]}}},Xe={class:`doc-main`};function Ze(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Xe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputMask Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Qe=l(Ye,[[`render`,Ze]]),$e={data(){return{docs:[{id:`import`,label:`Import`,component:ge},{id:`basic`,label:`Basic`,component:z},{id:`forms`,label:`Forms`,component:le},{id:`mask`,label:`Mask`,component:De},{id:`optional`,label:`Optional`,component:je},{id:`slotchar`,label:`SlotChar`,component:ze},{id:`floatlabel`,label:`Float Label`,component:Z},{id:`iftalabel`,label:`Ifta Label`,component:pe},{id:`sizes`,label:`Sizes`,component:Fe},{id:`fluid`,label:`Fluid`,component:ie},{id:`filled`,label:`Filled`,component:q},{id:`disabled`,label:`Disabled`,component:U},{id:`invalid`,label:`Invalid`,component:be},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:Ge,themingDoc:Qe}}};function et(e,t,n,r,i,a){return p(),o(k,{title:`Vue Mask Component`,header:`InputMask`,description:`InputMask component is used to enter input in a certain format such as numeric, date, currency, email and phone.`,componentDocs:i.docs,apiDocs:[`InputMask`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var tt=l($e,[[`render`,et]]);export{tt as default};