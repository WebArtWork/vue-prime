import{B as e,Ft as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./DZuPBnNS.js";import{t as g}from"./BoFPNNSA.js";import{t as _}from"./B-LKOkHq.js";import{t as v}from"./BDNMzG2s.js";import{t as y}from"#entry";import{n as b,r as x,t as S}from"./YJ0vMrr-.js";import{n as C,t as w}from"./UnDkH7mC.js";import{t as T}from"./DL-XYGXz.js";import{n as E,r as D,t as O}from"./Dnb0vtka.js";import{t as k}from"./CIbnC4CV.js";import{t as A}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as j,d as M,p as te}from"./BGOawyKp.js";var N={data(){return{code:{basic:`
<label for="rb1">One</label>
<RadioButton inputId="rb1" />

<span id="rb2">Two</span>
<RadioButton aria-labelledby="rb2" />

<RadioButton aria-label="Three" />
`}}}};function P(e,t,n,o,c,l){let f=T,m=x;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` RadioButton component uses a hidden native radio button element internally that is only visible to screen readers. Value to describe the component can either be provided via `),u(`i`,null,`label`),d(` tag combined with `),u(`i`,null,`id`),d(` prop or using `),u(`i`,null,`aria-labelledby`),d(`, `),u(`i`,null,`aria-label`),d(` props. `)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=u(`h3`,null,`Keyboard Support`,-1),t[3]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the checked radio button, if there is none within the group then first radio button receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`span`,{class:`inline-flex flex-col`},[u(`i`,{class:`mb-1`},`left arrow`),u(`i`,null,`up arrow`)])]),u(`td`,null,`Moves focus to the previous radio button, if there is none then last radio button receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`span`,{class:`inline-flex flex-col`},[u(`i`,{class:`mb-1`},`right arrow`),u(`i`,null,`down arrow`)])]),u(`td`,null,`Moves focus to the next radio button, if there is none then first radio button receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`If the focused radio button is unchecked, changes the state to checked.`)])])])],-1)]),_:1},16)}var F=v(N,[[`render`,P]]),I={data(){return{value:2,code:{basic:`
<RadioButton v-model="value" :value="1" disabled />
<RadioButton v-model="value" :value="2" disabled />
`,options:`
<template>
    <div class="card flex justify-center gap-2">
        <RadioButton v-model="value" :value="1" disabled />
        <RadioButton v-model="value" :value="2" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 2
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center gap-2">
        <RadioButton v-model="value" :value="1" disabled />
        <RadioButton v-model="value" :value="2" disabled />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(2);
<\/script>
`}}}},L={class:`card flex justify-center gap-2`};function R(e,t,a,o,s,m){let h=x,_=g,v=T;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,L,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,value:1,disabled:``},null,8,[`modelValue`]),p(_,{modelValue:s.value,"onUpdate:modelValue":t[1]||=e=>s.value=e,value:2,disabled:``},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var z=v(I,[[`render`,R]]),B={data(){return{categories:[{name:`Accounting`,key:`A`},{name:`Marketing`,key:`M`},{name:`Production`,key:`P`},{name:`Research`,key:`R`}],selectedCategory:`Production`,code:{basic:`
<div v-for="category in categories" :key="category.key" class="flex items-center gap-2">
    <RadioButton v-model="selectedCategory" :inputId="category.key" name="dynamic" :value="category.name" />
    <label :for="category.key">{{ category.name }}</label>
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col gap-4">
            <div v-for="category in categories" :key="category.key" class="flex items-center gap-2">
                <RadioButton v-model="selectedCategory" :inputId="category.key" name="dynamic" :value="category.name" />
                <label :for="category.key">{{ category.name }}</label>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCategory: 'Production',
            categories: [
                { name: 'Accounting', key: 'A' },
                { name: 'Marketing', key: 'M' },
                { name: 'Production', key: 'P' },
                { name: 'Research', key: 'R' }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col gap-4">
            <div v-for="category in categories" :key="category.key" class="flex items-center gap-2">
                <RadioButton v-model="selectedCategory" :inputId="category.key" name="dynamic" :value="category.name" />
                <label :for="category.key">{{ category.name }}</label>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const selectedCategory = ref('Production');
const categories = ref([
    { name: 'Accounting', key: 'A' },
    { name: 'Marketing', key: 'M' },
    { name: 'Production', key: 'P' },
    { name: 'Research', key: 'R' }
]);
<\/script>
`}}}},V={class:`card flex justify-center`},H={class:`flex flex-col gap-4`},U=[`for`];function W(a,o,s,d,m,h){let _=x,v=g,y=T;return i(),c(l,null,[p(_,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,`RadioButtons can be generated using a list of values.`,-1)]]),_:1},16),u(`div`,V,[u(`div`,H,[(i(!0),c(l,null,e(m.categories,e=>(i(),c(`div`,{key:e.key,class:`flex items-center gap-2`},[p(v,{modelValue:m.selectedCategory,"onUpdate:modelValue":o[0]||=e=>m.selectedCategory=e,inputId:e.key,name:`dynamic`,value:e.name},null,8,[`modelValue`,`inputId`,`value`]),u(`label`,{for:e.key},t(e.name),9,U)]))),128))])]),p(y,{code:m.code},null,8,[`code`])],64)}var G=v(B,[[`render`,W]]),K={data(){return{value:null,code:{basic:`
<RadioButton v-model="value" value="1" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <RadioButton v-model="value" value="1" variant="filled" />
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
        <RadioButton v-model="value" value="1" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
<\/script>
`}}}},q={class:`card flex justify-center`};function J(e,t,a,o,s,m){let h=x,_=g,v=T;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,q,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,value:`1`,variant:`filled`},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Y=v(K,[[`render`,J]]),X={data(){return{initialValues:{ingredient:``},resolver:te(j({ingredient:M().min(1,{message:`Ingredient is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col gap-2">
        <RadioButtonGroup name="ingredient" class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <RadioButton inputId="cheese" value="Cheese" />
                <label for="cheese">Cheese</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton inputId="mushroom" value="Mushroom" />
                <label for="mushroom">Mushroom</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton inputId="pepper" value="Pepper" />
                <label for="pepper">Pepper</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton inputId="onion" value="Onion" />
                <label for="onion">Onion</label>
            </div>
        </RadioButtonGroup>
        <Message v-if="$form.ingredient?.invalid" severity="error" size="small" variant="simple">{{ $form.ingredient.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-2">
                <RadioButtonGroup name="ingredient" class="flex flex-wrap gap-4">
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="cheese" value="Cheese" />
                        <label for="cheese">Cheese</label>
                    </div>
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="mushroom" value="Mushroom" />
                        <label for="mushroom">Mushroom</label>
                    </div>
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="pepper" value="Pepper" />
                        <label for="pepper">Pepper</label>
                    </div>
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="onion" value="Onion" />
                        <label for="onion">Onion</label>
                    </div>
                </RadioButtonGroup>
                <Message v-if="$form.ingredient?.invalid" severity="error" size="small" variant="simple">{{ $form.ingredient.error?.message }}</Message>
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
                ingredient: ''
            },
            resolver: zodResolver(
                z.object({
                    ingredient: z.string().min(1, { message: 'Ingredient is required.' })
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
            <div class="flex flex-col gap-2">
                <RadioButtonGroup name="ingredient" class="flex flex-wrap gap-4">
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="cheese" value="Cheese" />
                        <label for="cheese">Cheese</label>
                    </div>
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="mushroom" value="Mushroom" />
                        <label for="mushroom">Mushroom</label>
                    </div>
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="pepper" value="Pepper" />
                        <label for="pepper">Pepper</label>
                    </div>
                    <div class="flex items-center gap-2">
                        <RadioButton inputId="onion" value="Onion" />
                        <label for="onion">Onion</label>
                    </div>
                </RadioButtonGroup>
                <Message v-if="$form.ingredient?.invalid" severity="error" size="small" variant="simple">{{ $form.ingredient.error?.message }}</Message>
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
    ingredient: ''
});
const resolver = ref(zodResolver(
    z.object({
        ingredient: z.string().min(1, { message: 'Ingredient is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Z={class:`card flex justify-center`},Q={class:`flex flex-col gap-2`},ne={class:`flex items-center gap-2`},re={class:`flex items-center gap-2`},ie={class:`flex items-center gap-2`},ae={class:`flex items-center gap-2`};function oe(e,s,v,b,S,C){let w=m,E=x,D=g,O=_,k=h,A=y,j=ee,M=T;return i(),c(l,null,[p(E,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`RadioButton integrates seamlessly with the `,-1),p(w,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,Z,[p(j,{resolver:S.resolver,initialValues:S.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:r(e=>[u(`div`,Q,[p(O,{name:`ingredient`,class:`flex flex-wrap gap-4`},{default:r(()=>[u(`div`,ne,[p(D,{inputId:`cheese`,value:`Cheese`}),s[3]||=u(`label`,{for:`cheese`},`Cheese`,-1)]),u(`div`,re,[p(D,{inputId:`mushroom`,value:`Mushroom`}),s[4]||=u(`label`,{for:`mushroom`},`Mushroom`,-1)]),u(`div`,ie,[p(D,{inputId:`pepper`,value:`Pepper`}),s[5]||=u(`label`,{for:`pepper`},`Pepper`,-1)]),u(`div`,ae,[p(D,{inputId:`onion`,value:`Onion`}),s[6]||=u(`label`,{for:`onion`},`Onion`,-1)])]),_:1}),e.ingredient?.invalid?(i(),a(k,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(t(e.ingredient.error?.message),1)]),_:2},1024)):o(``,!0)]),p(A,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(M,{code:S.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var se=v(X,[[`render`,oe]]),ce={data(){return{ingredient:``,code:{basic:`
<div class="flex flex-wrap gap-4">
    <div class="flex items-center gap-2">
        <RadioButton v-model="ingredient" inputId="ingredient1" name="pizza" value="Cheese" />
        <label for="ingredient1">Cheese</label>
    </div>
    <div class="flex items-center gap-2">
        <RadioButton v-model="ingredient" inputId="ingredient2" name="pizza" value="Mushroom" />
        <label for="ingredient2">Mushroom</label>
    </div>
    <div class="flex items-center gap-2">
        <RadioButton v-model="ingredient" inputId="ingredient3" name="pizza" value="Pepper" />
        <label for="ingredient3">Pepper</label>
    </div>
    <div class="flex items-center gap-2">
        <RadioButton v-model="ingredient" inputId="ingredient4" name="pizza" value="Onion" />
        <label for="ingredient4">Onion</label>
    </div>
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient1" name="pizza" value="Cheese" />
                <label for="ingredient1">Cheese</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient2" name="pizza" value="Mushroom" />
                <label for="ingredient2">Mushroom</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient3" name="pizza" value="Pepper" />
                <label for="ingredient3">Pepper</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient4" name="pizza" value="Onion" />
                <label for="ingredient4">Onion</label>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            ingredient: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient1" name="pizza" value="Cheese" />
                <label for="ingredient1">Cheese</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient2" name="pizza" value="Mushroom" />
                <label for="ingredient2">Mushroom</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient3" name="pizza" value="Pepper" />
                <label for="ingredient3">Pepper</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="ingredient" inputId="ingredient4" name="pizza" value="Onion" />
                <label for="ingredient4">Onion</label>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const ingredient = ref('');
<\/script>
`}}}},le={class:`card flex justify-center`},ue={class:`flex flex-wrap gap-4`},de={class:`flex items-center gap-2`},fe={class:`flex items-center gap-2`},pe={class:`flex items-center gap-2`},me={class:`flex items-center gap-2`};function he(e,t,a,o,s,m){let h=x,_=g,v=T;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[4]||=[u(`p`,null,[d(`RadioButton is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding.`)],-1)]]),_:1},16),u(`div`,le,[u(`div`,ue,[u(`div`,de,[p(_,{modelValue:s.ingredient,"onUpdate:modelValue":t[0]||=e=>s.ingredient=e,inputId:`ingredient1`,name:`pizza`,value:`Cheese`},null,8,[`modelValue`]),t[5]||=u(`label`,{for:`ingredient1`},`Cheese`,-1)]),u(`div`,fe,[p(_,{modelValue:s.ingredient,"onUpdate:modelValue":t[1]||=e=>s.ingredient=e,inputId:`ingredient2`,name:`pizza`,value:`Mushroom`},null,8,[`modelValue`]),t[6]||=u(`label`,{for:`ingredient2`},`Mushroom`,-1)]),u(`div`,pe,[p(_,{modelValue:s.ingredient,"onUpdate:modelValue":t[2]||=e=>s.ingredient=e,inputId:`ingredient3`,name:`pizza`,value:`Pepper`},null,8,[`modelValue`]),t[7]||=u(`label`,{for:`ingredient3`},`Pepper`,-1)]),u(`div`,me,[p(_,{modelValue:s.ingredient,"onUpdate:modelValue":t[3]||=e=>s.ingredient=e,inputId:`ingredient4`,name:`pizza`,value:`Onion`},null,8,[`modelValue`]),t[8]||=u(`label`,{for:`ingredient4`},`Onion`,-1)])])]),p(v,{code:s.code},null,8,[`code`])],64)}var ge=v(ce,[[`render`,he]]),_e={data(){return{code:{basic:`
import RadioButton from '@wawjs/vue-prime/radiobutton';
import RadioButtonGroup from '@wawjs/vue-prime/radiobuttongroup';
`}}}};function ve(e,t,r,a,o,s){let u=x,d=T;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ye=v(_e,[[`render`,ve]]),be={data(){return{size:null,code:{basic:`
<div class="flex flex-wrap gap-4">
    <div class="flex items-center gap-2">
        <RadioButton v-model="size" inputId="size_small" name="size" value="Small" size="small" />
        <label for="size_small" class="text-sm">Small</label>
    </div>
    <div class="flex items-center gap-2">
        <RadioButton v-model="size" inputId="size_normal" name="size" value="Normal" />
        <label for="size_normal">Normal</label>
    </div>
    <div class="flex items-center gap-2">
        <RadioButton v-model="size" inputId="size_large" name="size" value="Large" size="large" />
        <label for="size_large" class="text-lg">Large</label>
    </div>
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <RadioButton v-model="size" inputId="size_small" name="size" value="Small" size="small" />
                <label for="size_small" class="text-sm">Small</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="size" inputId="size_normal" name="size" value="Normal" />
                <label for="size_normal">Normal</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="size" inputId="size_large" name="size" value="Large" size="large" />
                <label for="size_large" class="text-lg">Large</label>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            size: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <RadioButton v-model="size" inputId="size_small" name="size" value="Small" size="small" />
                <label for="size_small" class="text-sm">Small</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="size" inputId="size_normal" name="size" value="Normal" />
                <label for="size_normal">Normal</label>
            </div>
            <div class="flex items-center gap-2">
                <RadioButton v-model="size" inputId="size_large" name="size" value="Large" size="large" />
                <label for="size_large" class="text-lg">Large</label>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const size = ref(null);
<\/script>
`}}}},xe={class:`card flex justify-center`},Se={class:`flex flex-wrap gap-4`},Ce={class:`flex items-center gap-2`},we={class:`flex items-center gap-2`},Te={class:`flex items-center gap-2`};function Ee(e,t,a,o,s,m){let h=x,_=g,v=T;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`RadioButton provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,xe,[u(`div`,Se,[u(`div`,Ce,[p(_,{modelValue:s.size,"onUpdate:modelValue":t[0]||=e=>s.size=e,inputId:`size_small`,name:`size`,value:`Small`,size:`small`},null,8,[`modelValue`]),t[4]||=u(`label`,{for:`size_small`,class:`text-sm`},`Small`,-1)]),u(`div`,we,[p(_,{modelValue:s.size,"onUpdate:modelValue":t[1]||=e=>s.size=e,inputId:`size_normal`,name:`size`,value:`Normal`},null,8,[`modelValue`]),t[5]||=u(`label`,{for:`size_normal`},`Normal`,-1)]),u(`div`,Te,[p(_,{modelValue:s.size,"onUpdate:modelValue":t[2]||=e=>s.size=e,inputId:`size_large`,name:`size`,value:`Large`,size:`large`},null,8,[`modelValue`]),t[6]||=u(`label`,{for:`size_large`,class:`text-lg`},`Large`,-1)])])]),p(v,{code:s.code},null,8,[`code`])],64)}var De=v(be,[[`render`,Ee]]),Oe={data(){return{value:null,code:{basic:`
<RadioButton v-model="value" value="1" :invalid="value === null" />
`,options:`
<template>
    <div class="card flex justify-center">
        <RadioButton v-model="value" value="1" :invalid="value === null" />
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
        <RadioButton v-model="value" value="1" :invalid="value === null" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ke={class:`card flex justify-center`};function Ae(e,t,a,o,s,m){let h=x,_=g,v=T;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,ke,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,value:`1`,invalid:s.value===null},null,8,[`modelValue`,`invalid`])]),p(v,{code:s.code},null,8,[`code`])],64)}var je=v(Oe,[[`render`,Ae]]),Me={data(){return{value:null,docs:[{data:O(`RadioButton`),key:`RadioButton`}]}}};function Ne(e,t,n,o,s,c){let l=g,u=k;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,value:`1`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Pe=v(Me,[[`render`,Ne]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Pe},{id:`pt.doc.radiobutton`,label:`RadioButton PT Options`,component:C,data:O(`RadioButton`)}]}}},Fe={class:`doc-main`};function Ie(e,t,n,r,a,o){let s=b,d=S;return i(),c(l,null,[u(`div`,Fe,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`RadioButton Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Le=v($,[[`render`,Ie]]),Re={};function ze(e,t){let o=x;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Be=v(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:C,data:E(`RadioButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:C,data:D(`RadioButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:A,data:`radiobutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Be}]}]}}},He={class:`doc-main`};function Ue(e,t,n,r,a,o){let s=b,d=S;return i(),c(l,null,[u(`div`,He,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`RadioButton Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var We=v(Ve,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`import`,label:`Import`,component:ye},{id:`group`,label:`Group`,component:ge},{id:`forms`,label:`Forms`,component:se},{id:`dynamic`,label:`Dynamic`,component:G},{id:`filled`,label:`Filled`,component:Y},{id:`sizes`,label:`Sizes`,component:De},{id:`invalid`,label:`Invalid`,component:je},{id:`disabled`,label:`Disabled`,component:z},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:Le,themingDoc:We}}};function Ke(e,t,n,r,o,s){let c=w;return i(),a(c,{title:`Vue RadioButton Component`,header:`RadioButton`,description:`RadioButton is an extension to standard radio button element with theming.`,componentDocs:o.docs,apiDocs:[`RadioButton`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var qe=v(Ge,[[`render`,Ke]]);export{qe as default};