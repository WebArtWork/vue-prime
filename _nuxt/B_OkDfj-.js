import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./aWtJLJ76.js";import{t as h}from"./3ov5PR6A.js";import{t as g}from"./DZuPBnNS.js";import{t as _}from"./mWkNxwjv.js";import{t as v}from"./BDNMzG2s.js";import{s as y,t as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as te}from"./TVEjftwL.js";import{c as j,d as M,p as N}from"./BGOawyKp.js";var P={data(){return{code:{basic:`
<label for="address1">Address 1</label>
<Textarea id="address1" />

<span id="address2">Address 2</span>
<Textarea aria-labelledby="address2" />

<Textarea aria-label="Address Details"/>
`}}}};function F(e,t,a,s,c,d){let p=E,m=S;return r(),i(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` Textarea component renders a native textarea element that implicitly includes any passed prop. Value to describe the component can either be provided via `),l(`i`,null,`label`),u(` tag combined with `),l(`i`,null,`id`),u(` prop or using `),l(`i`,null,`aria-labelledby`),u(`, `),l(`i`,null,`aria-label`),u(` props. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=l(`h3`,null,`Keyboard Support`,-1),t[3]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the input.`)])])])],-1)]),_:1},16)}var I=v(P,[[`render`,F]]),L={data(){return{value:``,code:{basic:`
<Textarea v-model="value" autoResize rows="5" cols="30" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" autoResize rows="5" cols="30" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" autoResize rows="5" cols="30" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},R={class:`card flex justify-center`};function z(e,i,a,o,p,m){let h=S,g=_,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`autoResize`),u(` is enabled, textarea grows instead of displaying a scrollbar.`)],-1)]]),_:1},16),l(`div`,R,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,autoResize:``,rows:`5`,cols:`30`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var B=v(L,[[`render`,z]]),V={data(){return{value:``,code:{basic:`
<Textarea v-model="value" rows="5" cols="30" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},H={class:`card flex justify-center`};function U(e,i,a,o,p,m){let h=S,g=_,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Textarea is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,H,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,rows:`5`,cols:`30`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var W=v(V,[[`render`,U]]),G={data(){return{value:`Disabled`,code:{basic:`
<Textarea v-model="value" rows="5" cols="30" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 'Disabled'
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" disabled />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('Disabled');
<\/script>
`}}}},K={class:`card flex justify-center`};function q(e,i,a,o,p,m){let h=S,g=_,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),l(`div`,K,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,rows:`5`,cols:`30`,disabled:``,style:{resize:`none`}},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var J=v(G,[[`render`,q]]),Y={data(){return{value:``,code:{basic:`
<Textarea v-model="value" variant="filled" rows="5" cols="30" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" variant="filled" rows="5" cols="30" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" variant="filled" rows="5" cols="30" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},X={class:`card flex justify-center`};function Z(e,i,a,o,p,m){let h=S,g=_,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Specify the `),l(`i`,null,`variant`),u(` property as `),l(`i`,null,`filled`),u(` to display the component with a higher visual emphasis than the default `),l(`i`,null,`outlined`),u(` style.`)],-1)]]),_:1},16),l(`div`,X,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,variant:`filled`,rows:`5`,cols:`30`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Q=v(Y,[[`render`,Z]]),ne={data(){return{value1:``,value2:``,value3:``,code:{basic:`
<FloatLabel>
    <Textarea id="over_label" v-model="value1" rows="5" cols="30" style="resize: none" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <Textarea id="in_label" v-model="value2" rows="5" cols="30" style="resize: none" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <Textarea id="on_label" v-model="value3" rows="5" cols="30" style="resize: none" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Textarea id="over_label" v-model="value1" rows="5" cols="30" style="resize: none" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Textarea id="in_label" v-model="value2" rows="5" cols="30" style="resize: none" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Textarea id="on_label" v-model="value3" rows="5" cols="30" style="resize: none" />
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
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Textarea id="over_label" v-model="value1" rows="5" cols="30" style="resize: none" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Textarea id="in_label" v-model="value2" rows="5" cols="30" style="resize: none" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Textarea id="on_label" v-model="value3" rows="5" cols="30" style="resize: none" />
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
`}}}},re={class:`card flex flex-wrap justify-center items-stretch gap-4`};function ie(e,i,a,o,p,h){let g=y,v=S,b=_,x=m,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[4]||=u(`A floating label appears on top of the input field when focused. Visit `,-1),f(g,{to:`/floatlabel`},{default:n(()=>[...i[3]||=[u(`FloatLabel`,-1)]]),_:1}),i[5]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,re,[f(x,null,{default:n(()=>[f(b,{id:`over_label`,modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,rows:`5`,cols:`30`,style:{resize:`none`},class:`h-full`},null,8,[`modelValue`]),i[6]||=l(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),f(x,{variant:`in`},{default:n(()=>[f(b,{id:`in_label`,modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,rows:`5`,cols:`30`,style:{resize:`none`},class:`h-full`},null,8,[`modelValue`]),i[7]||=l(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),f(x,{variant:`on`},{default:n(()=>[f(b,{id:`on_label`,modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,rows:`5`,cols:`30`,style:{resize:`none`},class:`h-full`},null,8,[`modelValue`]),i[8]||=l(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var ae=v(ne,[[`render`,ie]]),oe={data(){return{value:``,code:{basic:`
<Textarea v-model="value" rows="5" fluid />
`,options:`
<template>
    <div class="card">
        <Textarea v-model="value" rows="5" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Textarea v-model="value" rows="5" fluid />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},se={class:`card`};function ce(e,i,a,o,p,m){let h=S,g=_,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`fluid`),u(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),l(`div`,se,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,rows:`5`,fluid:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var le=v(oe,[[`render`,ce]]),ue={data(){return{initialValues:{address:``},resolver:N(j({address:M().min(1,{message:`Address is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
        <Textarea name="address" rows="5" cols="30" style="resize: none" />
        <Message v-if="$form.address?.invalid" severity="error" size="small" variant="simple">{{ $form.address.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <Textarea name="address" rows="5" cols="30" style="resize: none" />
                <Message v-if="$form.address?.invalid" severity="error" size="small" variant="simple">{{ $form.address.error?.message }}</Message>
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
                address: ''
            },
            resolver: zodResolver(
                z.object({
                    address: z.string().min(1, { message: 'Address is required.' })
                })
            ),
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
                <Textarea name="address" rows="5" cols="30" style="resize: none" />
                <Message v-if="$form.address?.invalid" severity="error" size="small" variant="simple">{{ $form.address.error?.message }}</Message>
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
    address: ''
});
const resolver = ref(zodResolver(
    z.object({
        address: z.string().min(1, { message: 'Address is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},de={class:`card flex justify-center`},fe={class:`flex flex-col gap-1`};function pe(o,m,h,v,y,x){let C=p,w=S,T=_,D=g,O=b,k=te,A=E;return r(),s(c,null,[f(w,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[m[1]||=u(`Textarea integrates seamlessly with the `,-1),f(C,{to:`/forms`},{default:n(()=>[...m[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),m[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,de,[f(k,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:x.onFormSubmit,class:`flex flex-col gap-4`},{default:n(t=>[l(`div`,fe,[f(T,{name:`address`,rows:`5`,cols:`30`,style:{resize:`none`}}),t.address?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.address.error?.message),1)]),_:2},1024)):a(``,!0)]),f(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var me=v(ue,[[`render`,pe]]),he={data(){return{value:null,code:{basic:`
<IftaLabel>
    <Textarea id="description" v-model="value" rows="5" cols="30" style="resize: none" />
    <label for="description">Description</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <Textarea id="description" v-model="value" rows="5" cols="30" style="resize: none" />
            <label for="description">Description</label>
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
            <Textarea id="description" v-model="value" rows="5" cols="30" style="resize: none" />
            <label for="description">Description</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ge={class:`card flex justify-center`};function _e(e,i,a,o,p,m){let g=y,v=S,b=_,x=h,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(`IftaLabel is used to create infield top aligned labels. Visit `,-1),f(g,{to:`/iftalabel`},{default:n(()=>[...i[1]||=[u(`IftaLabel`,-1)]]),_:1}),i[3]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,ge,[f(x,null,{default:n(()=>[f(b,{id:`description`,modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,rows:`5`,cols:`30`,style:{resize:`none`}},null,8,[`modelValue`]),i[4]||=l(`label`,{for:`description`},`Description`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var ve=v(he,[[`render`,_e]]),ye={data(){return{code:{basic:`
import Textarea from '@wawjs/vue-prime/textarea';
`}}}};function be(e,n,i,a,o,l){let u=S,p=E;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var xe=v(ye,[[`render`,be]]),Se={data(){return{value:``,code:{basic:`
<Textarea v-model="value" rows="5" cols="30" :invalid="!value" style="resize: none" placeholder="Address" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" :invalid="!value" style="resize: none" placeholder="Address" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" :invalid="!value" style="resize: none" placeholder="Address" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},Ce={class:`card flex justify-center`};function we(e,i,a,o,p,m){let h=S,g=_,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Invalid state is displayed using the `),l(`i`,null,`invalid`),u(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),l(`div`,Ce,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,rows:`5`,cols:`30`,invalid:!p.value,style:{resize:`none`},placeholder:`Address`},null,8,[`modelValue`,`invalid`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Te=v(Se,[[`render`,we]]),Ee={data(){return{value:null,docs:[{data:k(`Textarea`),key:`Textarea`}]}}};function De(e,t,a,o,s,c){let l=_,u=A;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,rows:`5`,cols:`30`,style:{resize:`none`}},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Oe=v(Ee,[[`render`,De]]),ke={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Oe},{id:`pt.doc.textarea`,label:`Textarea PT Options`,component:w,data:k(`Textarea`)}]}}},Ae={class:`doc-main`};function je(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,Ae,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Textarea Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Me=v(ke,[[`render`,je]]),Ne={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<Textarea v-model="value1" size="small" placeholder="Small" rows="3" />
<Textarea v-model="value2" placeholder="Normal" rows="3" />
<Textarea v-model="value3" size="large" placeholder="Large" rows="3" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Textarea v-model="value1" size="small" placeholder="Small" rows="3" />
        <Textarea v-model="value2" placeholder="Normal" rows="3" />
        <Textarea v-model="value3" size="large" placeholder="Large" rows="3" />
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
        <Textarea v-model="value1" size="small" placeholder="Small" rows="3" />
        <Textarea v-model="value2" placeholder="Normal" rows="3" />
        <Textarea v-model="value3" size="large" placeholder="Large" rows="3" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},Pe={class:`card flex flex-col items-center gap-4`};function $(e,i,a,o,p,m){let h=S,g=_,v=E;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`Textarea provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,Pe,[f(g,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,size:`small`,placeholder:`Small`,rows:`3`},null,8,[`modelValue`]),f(g,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,placeholder:`Normal`,rows:`3`},null,8,[`modelValue`]),f(g,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,size:`large`,placeholder:`Large`,rows:`3`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Fe=v(Ne,[[`render`,$]]),Ie={};function Le(e,a){let o=S;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Re=v(Ie,[[`render`,Le]]),ze={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`Textarea`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`Textarea`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`textarea`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Re}]}]}}},Be={class:`doc-main`};function Ve(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,Be,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Textarea Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var He=v(ze,[[`render`,Ve]]),Ue={data(){return{docs:[{id:`import`,label:`Import`,component:xe},{id:`basic`,label:`Basic`,component:W},{id:`forms`,label:`Forms`,component:me},{id:`auto-resize`,label:`Auto Resize`,component:B},{id:`floatlabel`,label:`Float Label`,component:ae},{id:`iftalabel`,label:`Ifta Label`,component:ve},{id:`sizes`,label:`Sizes`,component:Fe},{id:`fluid`,label:`Fluid`,component:le},{id:`filled`,label:`Filled`,component:Q},{id:`disabled`,label:`Disabled`,component:J},{id:`invalid`,label:`Invalid`,component:Te},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:Me,themingDoc:He}}};function We(e,t,n,a,o,s){let c=T;return r(),i(c,{title:`Vue Textarea Component`,header:`Textarea`,description:`Textarea adds styling and autoResize functionality to standard textarea element.`,componentDocs:o.docs,apiDocs:[`Textarea`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ge=v(Ue,[[`render`,We]]);export{Ge as default};