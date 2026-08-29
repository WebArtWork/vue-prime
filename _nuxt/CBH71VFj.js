import{B as e,Ft as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./BF4JiqxZ.js";import{t as g}from"./aWtJLJ76.js";import{t as _}from"./3ov5PR6A.js";import{t as v}from"./DZuPBnNS.js";import{t as y}from"./Aho74-3h.js";import{t as b}from"./BDNMzG2s.js";import{s as x,t as S}from"#entry";import{n as C,r as w,t as T}from"./YJ0vMrr-.js";import{n as E,t as D}from"./UnDkH7mC.js";import{t as O}from"./DL-XYGXz.js";import{n as k,r as ee,t as A}from"./Dnb0vtka.js";import{t as te}from"./CIbnC4CV.js";import{t as j}from"./CiMBWsLk.js";import{t as M}from"./TVEjftwL.js";import{c as N,d as P,p as F}from"./BGOawyKp.js";var I={data(){return{code:{basic:`
<label for="pwd1">Password</label>
<Password inputId="pwd1" />

<span id="pwd2">Password</span>
<Password aria-labelledby="pwd2" />

<Password aria-label="Password"/>
`}}}};function L(e,t,n,o,c,l){let f=O,m=w;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` Value to describe the component can either be provided via `),u(`i`,null,`label`),d(` tag combined with `),u(`i`,null,`id`),d(` prop or using `),u(`i`,null,`aria-labelledby`),d(`, `),u(`i`,null,`aria-label`),d(` props. Screen reader is notified about the changes to the strength of the password using a section that has `),u(`i`,null,`aria-live`),d(` while typing. `)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=u(`h3`,null,`Keyboard Support`,-1),t[3]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the input.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Hides the strength meter if open.`)])])])],-1)]),_:1},16)}var R=b(I,[[`render`,L]]),z={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" />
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
        <Password v-model="value" :feedback="false" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},B={class:`card flex justify-center`};function V(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Password is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding.`)],-1)]]),_:1},16),u(`div`,B,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,feedback:!1},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var H=b(z,[[`render`,V]]),U={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" showClear inputClass="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" showClear inputClass="w-56" />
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
        <Password v-model="value" :feedback="false" showClear inputClass="w-56" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},W={class:`card flex justify-center`};function G(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`showClear`),d(` is enabled, a clear icon is added to reset the Password.`)],-1)]]),_:1},16),u(`div`,W,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,feedback:!1,showClear:``,inputClass:`w-56`},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var K=b(U,[[`render`,G]]),q={data(){return{value:null,code:{basic:`
<Password disabled placeholder="Disabled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password disabled placeholder="Disabled" />
    </div>
</template>

<script>
export default {};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password disabled placeholder="Disabled" />
    </div>
</template>

<script setup>
<\/script>
`}}}},J={class:`card flex justify-center`};function Y(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,J,[p(g,{disabled:``,placeholder:`Disabled`})]),p(_,{code:s.code},null,8,[`code`])],64)}var X=b(q,[[`render`,Y]]),Z={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" variant="filled" />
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
        <Password v-model="value" :feedback="false" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},Q={class:`card flex justify-center`};function ne(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,Q,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,feedback:!1,variant:`filled`},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var re=b(Z,[[`render`,ne]]),ie={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel>
    <Password v-model="value1" inputId="over_label" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <Password v-model="value2" inputId="in_label" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <Password v-model="value3" inputId="on_label" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Password v-model="value1" inputId="over_label" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Password v-model="value2" inputId="in_label" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Password v-model="value3" inputId="on_label" />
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
            value3: null,
        }
    }
};
<\/script>
`,composition:`
<template>
   <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Password v-model="value1" inputId="over_label" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Password v-model="value2" inputId="in_label" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Password v-model="value3" inputId="on_label" />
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
`}}}},ae={class:`card flex flex-wrap justify-center items-end gap-4`};function oe(e,t,a,o,s,m){let h=x,_=w,v=y,b=g,S=O;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[4]||=d(`A floating label appears on top of the input field when focused. Visit `,-1),p(h,{to:`/floatlabel`},{default:r(()=>[...t[3]||=[d(`FloatLabel`,-1)]]),_:1}),t[5]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,ae,[p(b,null,{default:r(()=>[p(v,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,inputId:`over_label`},null,8,[`modelValue`]),t[6]||=u(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),p(b,{variant:`in`},{default:r(()=>[p(v,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,inputId:`in_label`,variant:`filled`},null,8,[`modelValue`]),t[7]||=u(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),p(b,{variant:`on`},{default:r(()=>[p(v,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,inputId:`on_label`},null,8,[`modelValue`]),t[8]||=u(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var se=b(ie,[[`render`,oe]]),ce={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" fluid />
`,options:`
<template>
    <div class="card">
        <Password v-model="value" :feedback="false" fluid />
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
    <div class="card">
        <Password v-model="value" :feedback="false" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},le={class:`card`};function ue(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`The `),u(`i`,null,`fluid`),d(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),u(`div`,le,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,feedback:!1,fluid:``},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var de=b(ce,[[`render`,ue]]),fe={data(){return{initialValues:{password:``},resolver:F(N({password:P().min(3,{message:`Minimum 3 characters.`}).max(8,{message:`Maximum 8 characters.`}).refine(e=>/[a-z]/.test(e),{message:`Must have a lowercase letter.`}).refine(e=>/[A-Z]/.test(e),{message:`Must have an uppercase letter.`}).refine(e=>/\d/.test(e),{message:`Must have a number.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-64">
    <div class="flex flex-col gap-1">
        <Password name="password" placeholder="Password" :feedback="false" fluid />
        <template v-if="$form.password?.invalid">
            <Message v-for="(error, index) of $form.password.errors" :key="index" severity="error" size="small" variant="simple">{{ error.message }}</Message>
        </template>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-64">
            <div class="flex flex-col gap-1">
                <Password name="password" placeholder="Password" :feedback="false" fluid />
                <template v-if="$form.password?.invalid">
                    <Message v-for="(error, index) of $form.password.errors" :key="index" severity="error" size="small" variant="simple">{{ error.message }}</Message>
                </template>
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
                password: ''
            },
            resolver: zodResolver(
                z.object({
                    password: z
                        .string()
                        .min(3, { message: 'Minimum 3 characters.' })
                        .max(8, { message: 'Maximum 8 characters.' })
                        .refine((value) => /[a-z]/.test(value), {
                            message: 'Must have a lowercase letter.'
                        })
                        .refine((value) => /[A-Z]/.test(value), {
                            message: 'Must have an uppercase letter.'
                        })
                        .refine((value) => /d/.test(value), {
                            message: 'Must have a number.'
                        })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-64">
            <div class="flex flex-col gap-1">
                <Password name="password" placeholder="Password" :feedback="false" fluid />
                <template v-if="$form.password?.invalid">
                    <Message v-for="(error, index) of $form.password.errors" :key="index" severity="error" size="small" variant="simple">{{ error.message }}</Message>
                </template>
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
    password: ''
});
const resolver = ref(zodResolver(
    z.object({
        password: z
            .string()
            .min(3, { message: 'Minimum 3 characters.' })
            .max(8, { message: 'Maximum 8 characters.' })
            .refine((value) => /[a-z]/.test(value), {
                message: 'Must have a lowercase letter.'
            })
            .refine((value) => /[A-Z]/.test(value), {
                message: 'Must have an uppercase letter.'
            })
            .refine((value) => /d/.test(value), {
                message: 'Must have a number.'
            })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},pe={class:`card flex justify-center`},me={class:`flex flex-col gap-1`};function he(s,m,h,g,_,b){let x=w,C=y,T=v,E=S,D=M,k=O;return i(),c(l,null,[p(x,n(f(s.$attrs)),{default:r(()=>[...m[0]||=[u(`p`,null,[d(`InputText is used with the `),u(`i`,null,`v-model`),d(` property.`)],-1)]]),_:1},16),u(`div`,pe,[p(D,{resolver:_.resolver,initialValues:_.initialValues,onSubmit:b.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-64`},{default:r(n=>[u(`div`,me,[p(C,{name:`password`,placeholder:`Password`,feedback:!1,fluid:``}),n.password?.invalid?(i(!0),c(l,{key:0},e(n.password.errors,(e,n)=>(i(),a(T,{key:n,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(t(e.message),1)]),_:2},1024))),128)):o(``,!0)]),p(E,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(k,{code:_.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ge=b(fe,[[`render`,he]]),_e={data(){return{value:null,code:{basic:`
<IftaLabel>
    <Password v-model="value" inputId="password" variant="filled" />
    <label for="password">Password</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <Password v-model="value" inputId="password" variant="filled" />
            <label for="password">Password</label>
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
            <Password v-model="value" inputId="password" variant="filled" />
            <label for="password">Password</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ve={class:`card flex justify-center`};function ye(e,t,a,o,s,m){let h=x,g=w,v=y,b=_,S=O;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(`IftaLabel is used to create infield top aligned labels. Visit `,-1),p(h,{to:`/iftalabel`},{default:r(()=>[...t[1]||=[d(`IftaLabel`,-1)]]),_:1}),t[3]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,ve,[p(b,null,{default:r(()=>[p(v,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,inputId:`password`,variant:`filled`},null,8,[`modelValue`]),t[4]||=u(`label`,{for:`password`},`Password`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var be=b(_e,[[`render`,ye]]),xe={data(){return{code:{basic:`
import Password from '@wawjs/vue-prime/password';
`}}}};function Se(e,t,r,a,o,s){let u=w,d=O;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ce=b(xe,[[`render`,Se]]),we={data(){return{value1:null,value2:null,code:{basic:`
<Password v-model="value1" :invalid="!value1" placeholder="Password" />
<Password v-model="value2" :invalid="!value2" variant="filled" placeholder="Password" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <Password v-model="value1" :invalid="!value1" placeholder="Password" />
        <Password v-model="value2" :invalid="!value2" variant="filled" placeholder="Password" />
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
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <Password v-model="value1" :invalid="!value1" placeholder="Password" />
        <Password v-model="value2" :invalid="!value2" variant="filled" placeholder="Password" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
<\/script>
`}}}},Te={class:`card flex flex-wrap justify-center gap-4`};function Ee(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,Te,[p(g,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,invalid:!s.value1,placeholder:`Password`},null,8,[`modelValue`,`invalid`]),p(g,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,invalid:!s.value2,variant:`filled`,placeholder:`Password`},null,8,[`modelValue`,`invalid`])]),p(_,{code:s.code},null,8,[`code`])],64)}var De=b(we,[[`render`,Ee]]),Oe={data(){return{value:null,code:{basic:`
<Password v-model="value" promptLabel="Choose a password" weakLabel="Too simple" mediumLabel="Average complexity" strongLabel="Complex password" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" promptLabel="Choose a password" weakLabel="Too simple" mediumLabel="Average complexity" strongLabel="Complex password" />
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
        <Password v-model="value" promptLabel="Choose a password" weakLabel="Too simple" mediumLabel="Average complexity" strongLabel="Complex password" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ke={class:`card flex justify-center`};function Ae(e,t,a,o,s,h){let g=m,_=w,v=y,b=O;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(` Labels are translated at component level by `,-1),t[3]||=u(`i`,null,`promptLabel`,-1),t[4]||=d(`, `,-1),t[5]||=u(`i`,null,`weakLabel`,-1),t[6]||=d(`, `,-1),t[7]||=u(`i`,null,`mediumLabel`,-1),t[8]||=d(` and `,-1),t[9]||=u(`i`,null,`strongLabel`,-1),t[10]||=d(` properties. In order to apply global translations for all Password components in the application, refer to the `,-1),p(g,{to:`/configuration/#locale`},{default:r(()=>[...t[1]||=[d(`locale`,-1)]]),_:1}),t[11]||=d(`. `,-1)])]),_:1},16),u(`div`,ke,[p(v,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,promptLabel:`Choose a password`,weakLabel:`Too simple`,mediumLabel:`Average complexity`,strongLabel:`Complex password`},null,8,[`modelValue`])]),p(b,{code:s.code},null,8,[`code`])],64)}var je=b(Oe,[[`render`,Ae]]),Me={data(){return{value:null,code:{basic:`
<Password v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" />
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
        <Password v-model="value" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},Ne={class:`card flex justify-center`};function Pe(e,t,a,o,s,d){let m=w,h=y,g=O;return i(),c(l,null,[p(m,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,`Strength meter is displayed as a popup while a value is being entered.`,-1)]]),_:1},16),u(`div`,Ne,[p(h,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e},null,8,[`modelValue`])]),p(g,{code:s.code},null,8,[`code`])],64)}var Fe=b(Me,[[`render`,Pe]]),Ie={data(){return{value:null,docs:[{data:A(`Password`),key:`Password`}]}}};function Le(e,t,n,o,s,c){let l=y,u=te;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,toggleMask:``},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Re=b(Ie,[[`render`,Le]]),ze={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Re},{id:`pt.doc.password`,label:`Password PT Options`,component:E,data:A(`Password`)}]}}},Be={class:`doc-main`};function Ve(e,t,n,r,a,o){let s=C,d=T;return i(),c(l,null,[u(`div`,Be,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Password Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var He=b(ze,[[`render`,Ve]]),Ue={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<div class="card flex flex-col items-center gap-4">
    <Password v-model="value1" size="small" placeholder="Small" />
    <Password v-model="value2" placeholder="Normal" />
    <Password v-model="value3" size="large" placeholder="Large" />
</div>
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Password v-model="value1" size="small" placeholder="Small" />
        <Password v-model="value2" placeholder="Normal" />
        <Password v-model="value3" size="large" placeholder="Large" />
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
        <Password v-model="value1" size="small" placeholder="Small" />
        <Password v-model="value2" placeholder="Normal" />
        <Password v-model="value3" size="large" placeholder="Large" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},We={class:`card flex flex-col items-center gap-4`};function Ge(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`Password provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,We,[p(g,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,size:`small`,placeholder:`Small`},null,8,[`modelValue`]),p(g,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,placeholder:`Normal`},null,8,[`modelValue`]),p(g,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,size:`large`,placeholder:`Large`},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var Ke=b(Ue,[[`render`,Ge]]),qe={data(){return{value:null,code:{basic:`
<Password v-model="value">
    <template #header>
        <div class="font-semibold text-xm mb-4">Reset Password</div>
    </template>
    <template #footer>
        <Divider />
        <ul class="pl-2 my-0 leading-normal text-sm">
            <li>At least one lowercase</li>
            <li>At least one uppercase</li>
            <li>At least one numeric</li>
            <li>Minimum 8 characters</li>
        </ul>
    </template>
</Password>
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value">
            <template #header>
                <div class="font-semibold text-xm mb-4">Reset Password</div>
            </template>
            <template #footer>
                <Divider />
                <ul class="pl-2 my-0 leading-normal text-sm">
                    <li>At least one lowercase</li>
                    <li>At least one uppercase</li>
                    <li>At least one numeric</li>
                    <li>Minimum 8 characters</li>
                </ul>
            </template>
        </Password>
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
        <Password v-model="value">
            <template #header>
                <div class="font-semibold text-xm mb-4">Reset Password</div>
            </template>
            <template #footer>
                <Divider />
                <ul class="pl-2 my-0 leading-normal text-sm">
                    <li>At least one lowercase</li>
                    <li>At least one uppercase</li>
                    <li>At least one numeric</li>
                    <li>Minimum 8 characters</li>
                </ul>
            </template>
        </Password>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},Je={class:`card flex justify-center`};function $(e,t,a,o,s,m){let g=w,_=h,v=y,b=O;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`3 slots are included to customize the overlay. These are `),u(`i`,null,`header`),d(`, `),u(`i`,null,`content`),d(` and `),u(`i`,null,`footer`),d(`. Note that content overrides the default meter.`)],-1)]]),_:1},16),u(`div`,Je,[p(v,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e},{header:r(()=>[...t[2]||=[u(`div`,{class:`font-semibold text-xm mb-4`},`Reset Password`,-1)]]),footer:r(()=>[p(_),t[3]||=u(`ul`,{class:`pl-2 my-0 leading-normal text-sm`},[u(`li`,null,`At least one lowercase`),u(`li`,null,`At least one uppercase`),u(`li`,null,`At least one numeric`),u(`li`,null,`Minimum 8 characters`)],-1)]),_:1},8,[`modelValue`])]),p(b,{code:s.code},null,8,[`code`])],64)}var Ye=b(qe,[[`render`,$]]),Xe={};function Ze(e,t){let o=w;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Qe=b(Xe,[[`render`,Ze]]),$e={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:k(`Password`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:ee(`Password`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`password`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Qe}]}]}}},et={class:`doc-main`};function tt(e,t,n,r,a,o){let s=C,d=T;return i(),c(l,null,[u(`div`,et,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Password Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var nt=b($e,[[`render`,tt]]),rt={data(){return{value:null,code:{basic:`
<Password v-model="value" toggleMask />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" toggleMask />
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
        <Password v-model="value" toggleMask />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},it={class:`card flex justify-center`};function at(e,t,a,o,s,m){let h=w,g=y,_=O;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`toggleMask`),d(` is present, an icon is displayed to show the value as plain text.`)],-1)]]),_:1},16),u(`div`,it,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,toggleMask:``},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var ot=b(rt,[[`render`,at]]),st={data(){return{docs:[{id:`import`,label:`Import`,component:Ce},{id:`basic`,label:`Basic`,component:H},{id:`forms`,label:`Forms`,component:ge},{id:`meter`,label:`Meter`,component:Fe},{id:`locale`,label:`Locale`,component:je},{id:`togglemask`,label:`ToggleMask`,component:ot},{id:`template`,label:`Template`,component:Ye},{id:`floatlabel`,label:`Float Label`,component:se},{id:`iftalabel`,label:`Ifta Label`,component:be},{id:`clearicon`,label:`Clear Icon`,component:K},{id:`sizes`,label:`Sizes`,component:Ke},{id:`fluid`,label:`Fluid`,component:de},{id:`filled`,label:`Filled`,component:re},{id:`disabled`,label:`Disabled`,component:X},{id:`invalid`,label:`Invalid`,component:De},{id:`accessibility`,label:`Accessibility`,component:R}],ptComponent:He,themingDoc:nt}}};function ct(e,t,n,r,o,s){let c=D;return i(),a(c,{title:`Vue Password Component`,header:`Password`,description:`Password displays strength indicator for password fields.`,componentDocs:o.docs,apiDocs:[`Password`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var lt=b(st,[[`render`,ct]]);export{lt as default};