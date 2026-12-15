//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,dr as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./YmMM6kjk.js";import{c as C,d as ee,p as te}from"./ax-hKbzX.js";import{t as w}from"./BtpykZoH.js";import{t as T}from"./tXiAznjk.js";import{t as E}from"./m0HD7MtZ.js";import{r as D,t as O}from"./CX0eGGVu.js";import{n as k,r as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={data(){return{code:{basic:`
<label for="rb1">One</label>
<RadioButton inputId="rb1" />

<span id="rb2">Two</span>
<RadioButton aria-labelledby="rb2" />

<RadioButton aria-label="Three" />
`}}}};function F(e,r,i,a,s,l){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` RadioButton component uses a hidden native radio button element internally that is only visible to screen readers. Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`id`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. `)],-1),c(x,m({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the checked radio button, if there is none within the group then first radio button receives the focus.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`left arrow`),t(`i`,null,`up arrow`)])]),t(`td`,null,`Moves focus to the previous radio button, if there is none then last radio button receives the focus.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`right arrow`),t(`i`,null,`down arrow`)])]),t(`td`,null,`Moves focus to the next radio button, if there is none then first radio button receives the focus.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`If the focused radio button is unchecked, changes the state to checked.`)])])])],-1)]),_:1},16)}var I=l(P,[[`render`,F]]),L={data(){return{value:2,code:{basic:`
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
`}}}},R={class:`card flex justify-center gap-2`};function z(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,R,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,value:1,disabled:``},null,8,[`modelValue`]),c(S,{modelValue:u.value,"onUpdate:modelValue":o[1]||=e=>u.value=e,value:2,disabled:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var B=l(L,[[`render`,z]]),V={data(){return{categories:[{name:`Accounting`,key:`A`},{name:`Marketing`,key:`M`},{name:`Production`,key:`P`},{name:`Research`,key:`R`}],selectedCategory:`Production`,code:{basic:`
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
`}}}},H={class:`card flex justify-center`},U={class:`flex flex-col gap-4`},W=[`for`];function G(n,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(n.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,`RadioButtons can be generated using a list of values.`,-1)]]),_:1},16),t(`div`,H,[t(`div`,U,[(p(!0),e(a,null,u(d.categories,n=>(p(),e(`div`,{key:n.key,class:`flex items-center gap-2`},[c(S,{modelValue:d.selectedCategory,"onUpdate:modelValue":o[0]||=e=>d.selectedCategory=e,inputId:n.key,name:`dynamic`,value:n.name},null,8,[`modelValue`,`inputId`,`value`]),t(`label`,{for:n.key},r(n.name),9,W)]))),128))])]),c(x,{code:d.code},null,8,[`code`])],64)}var K=l(V,[[`render`,G]]),q={data(){return{value:null,code:{basic:`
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
`}}}},J={class:`card flex justify-center`};function Y(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,J,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,value:`1`,variant:`filled`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var X=l(q,[[`render`,Y]]),Z={data(){return{initialValues:{ingredient:``},resolver:te(C({ingredient:ee().min(1,{message:`Ingredient is required.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Q={class:`card flex justify-center`},ne={class:`flex flex-col gap-2`},re={class:`flex items-center gap-2`},ie={class:`flex items-center gap-2`},ae={class:`flex items-center gap-2`},oe={class:`flex items-center gap-2`};function se(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`RadioButton integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,Q,[c(w,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:_(e=>[t(`div`,ne,[c(T,{name:`ingredient`,class:`flex flex-wrap gap-4`},{default:_(()=>[t(`div`,re,[c(S,{inputId:`cheese`,value:`Cheese`}),u[3]||=t(`label`,{for:`cheese`},`Cheese`,-1)]),t(`div`,ie,[c(S,{inputId:`mushroom`,value:`Mushroom`}),u[4]||=t(`label`,{for:`mushroom`},`Mushroom`,-1)]),t(`div`,ae,[c(S,{inputId:`pepper`,value:`Pepper`}),u[5]||=t(`label`,{for:`pepper`},`Pepper`,-1)]),t(`div`,oe,[c(S,{inputId:`onion`,value:`Onion`}),u[6]||=t(`label`,{for:`onion`},`Onion`,-1)])]),_:1}),e.ingredient?.invalid?(p(),o(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.ingredient.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ce=l(Z,[[`render`,se]]),le={data(){return{ingredient:``,code:{basic:`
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
`}}}},ue={class:`card flex justify-center`},de={class:`flex flex-wrap gap-4`},fe={class:`flex items-center gap-2`},pe={class:`flex items-center gap-2`},me={class:`flex items-center gap-2`},he={class:`flex items-center gap-2`};function ge(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[4]||=[t(`p`,null,[n(`RadioButton is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,ue,[t(`div`,de,[t(`div`,fe,[c(S,{modelValue:u.ingredient,"onUpdate:modelValue":o[0]||=e=>u.ingredient=e,inputId:`ingredient1`,name:`pizza`,value:`Cheese`},null,8,[`modelValue`]),o[5]||=t(`label`,{for:`ingredient1`},`Cheese`,-1)]),t(`div`,pe,[c(S,{modelValue:u.ingredient,"onUpdate:modelValue":o[1]||=e=>u.ingredient=e,inputId:`ingredient2`,name:`pizza`,value:`Mushroom`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`ingredient2`},`Mushroom`,-1)]),t(`div`,me,[c(S,{modelValue:u.ingredient,"onUpdate:modelValue":o[2]||=e=>u.ingredient=e,inputId:`ingredient3`,name:`pizza`,value:`Pepper`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`ingredient3`},`Pepper`,-1)]),t(`div`,he,[c(S,{modelValue:u.ingredient,"onUpdate:modelValue":o[3]||=e=>u.ingredient=e,inputId:`ingredient4`,name:`pizza`,value:`Onion`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`ingredient4`},`Onion`,-1)])])]),c(x,{code:u.code},null,8,[`code`])],64)}var _e=l(le,[[`render`,ge]]),ve={data(){return{code:{basic:`
import RadioButton from '@wawjs/vue-prime/radiobutton';
import RadioButtonGroup from '@wawjs/vue-prime/radiobuttongroup';
`}}}};function ye(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var be=l(ve,[[`render`,ye]]),xe={data(){return{size:null,code:{basic:`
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
`}}}},Se={class:`card flex justify-center`},Ce={class:`flex flex-wrap gap-4`},we={class:`flex items-center gap-2`},Te={class:`flex items-center gap-2`},Ee={class:`flex items-center gap-2`};function De(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`RadioButton provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,Se,[t(`div`,Ce,[t(`div`,we,[c(S,{modelValue:u.size,"onUpdate:modelValue":o[0]||=e=>u.size=e,inputId:`size_small`,name:`size`,value:`Small`,size:`small`},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`size_small`,class:`text-sm`},`Small`,-1)]),t(`div`,Te,[c(S,{modelValue:u.size,"onUpdate:modelValue":o[1]||=e=>u.size=e,inputId:`size_normal`,name:`size`,value:`Normal`},null,8,[`modelValue`]),o[5]||=t(`label`,{for:`size_normal`},`Normal`,-1)]),t(`div`,Ee,[c(S,{modelValue:u.size,"onUpdate:modelValue":o[2]||=e=>u.size=e,inputId:`size_large`,name:`size`,value:`Large`,size:`large`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`size_large`,class:`text-lg`},`Large`,-1)])])]),c(x,{code:u.code},null,8,[`code`])],64)}var Oe=l(xe,[[`render`,De]]),ke={data(){return{value:null,code:{basic:`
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
`}}}},Ae={class:`card flex justify-center`};function je(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,Ae,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,value:`1`,invalid:u.value===null},null,8,[`modelValue`,`invalid`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Me=l(ke,[[`render`,je]]),Ne={data(){return{value:null,docs:[{data:j(`RadioButton`),key:`RadioButton`}]}}};function Pe(e,t,n,r,i,a){return p(),o(M,{docs:i.docs},{default:_(()=>[c(S,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,value:`1`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var $=l(Ne,[[`render`,Pe]]),Fe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.radiobutton`,label:`RadioButton PT Options`,component:D,data:j(`RadioButton`)}]}}},Ie={class:`doc-main`};function Le(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Ie,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`RadioButton Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Re=l(Fe,[[`render`,Le]]),ze={};function Be(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ve=l(ze,[[`render`,Be]]),He={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`RadioButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:A(`RadioButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`radiobutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ve}]}]}}},Ue={class:`doc-main`};function We(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Ue,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`RadioButton Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Ge=l(He,[[`render`,We]]),Ke={data(){return{docs:[{id:`import`,label:`Import`,component:be},{id:`group`,label:`Group`,component:_e},{id:`forms`,label:`Forms`,component:ce},{id:`dynamic`,label:`Dynamic`,component:K},{id:`filled`,label:`Filled`,component:X},{id:`sizes`,label:`Sizes`,component:Oe},{id:`invalid`,label:`Invalid`,component:Me},{id:`disabled`,label:`Disabled`,component:B},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:Re,themingDoc:Ge}}};function qe(e,t,n,r,i,a){return p(),o(O,{title:`Vue RadioButton Component`,header:`RadioButton`,description:`RadioButton is an extension to standard radio button element with theming.`,componentDocs:i.docs,apiDocs:[`RadioButton`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Je=l(Ke,[[`render`,qe]]);export{Je as default};