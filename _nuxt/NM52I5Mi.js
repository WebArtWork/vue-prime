import{B as e,Ft as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./SddbLFyR.js";import{t as g}from"./BvdFJZeU.js";import{t as _}from"./DZuPBnNS.js";import{t as v}from"./BDNMzG2s.js";import{t as y}from"#entry";import{n as b,r as x,t as S}from"./YJ0vMrr-.js";import{n as C,t as w}from"./UnDkH7mC.js";import{t as T}from"./DL-XYGXz.js";import{n as E,r as D,t as O}from"./Dnb0vtka.js";import{t as k}from"./CIbnC4CV.js";import{t as A}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as j,d as M,p as te,r as N}from"./BGOawyKp.js";var P={data(){return{code:{basic:`
<label for="chkbox1">Remember Me</label>
<Checkbox inputId="chkbox1" />

<span id="chkbox2">Remember Me</span>
<Checkbox aria-labelledby="chkbox2" />

<Checkbox aria-label="Remember Me" />
`}}}};function F(e,t,n,o,c,l){let f=T,m=x;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` Checkbox component uses a hidden native checkbox element internally that is only visible to screen readers. Value to describe the component can either be provided via `),u(`i`,null,`label`),d(` tag combined with `),u(`i`,null,`inputId`),d(` prop or using `),u(`i`,null,`aria-labelledby`),d(`, `),u(`i`,null,`aria-label`),d(` props. `)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=u(`h3`,null,`Keyboard Support`,-1),t[3]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the checkbox.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Toggles the checked state.`)])])])],-1)]),_:1},16)}var I=v(P,[[`render`,F]]),L={data(){return{checked:!1,code:{basic:`
<Checkbox v-model="checked" binary />
`,options:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" binary />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" binary />
    </div>
</template>

<script setup>
import { ref } from "vue";

const checked = ref(false);
<\/script>
`}}}},R={class:`card flex justify-center`};function z(e,t,a,o,s,m){let g=x,_=h,v=T;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Binary checkbox is used with the `),u(`i`,null,`v-model`),d(` for two-way value binding and the `),u(`i`,null,`binary`),d(` property.`)],-1)]]),_:1},16),u(`div`,R,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,binary:``},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var B=v(L,[[`render`,z]]),V={data(){return{checked1:!1,checked2:!0,code:{basic:`
<Checkbox v-model="checked1" binary disabled />
<Checkbox v-model="checked2" binary disabled />
`,options:`
<template>
    <div class="card flex justify-center gap-2">
        <Checkbox v-model="checked1" binary disabled />
        <Checkbox v-model="checked2" binary disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked1: false,
            checked2: true,
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center gap-2">
        <Checkbox v-model="checked1" binary disabled />
        <Checkbox v-model="checked2" binary disabled />
    </div>
</template>

<script setup>
import { ref } from "vue";

const checked1 = ref(false);
const checked2 = ref(true);
<\/script>
`}}}},H={class:`card flex justify-center gap-2`};function U(e,t,a,o,s,m){let g=x,_=h,v=T;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,H,[p(_,{modelValue:s.checked1,"onUpdate:modelValue":t[0]||=e=>s.checked1=e,binary:``,disabled:``},null,8,[`modelValue`]),p(_,{modelValue:s.checked2,"onUpdate:modelValue":t[1]||=e=>s.checked2=e,binary:``,disabled:``},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var W=v(V,[[`render`,U]]),G={data(){return{selectedCategories:[`Marketing`],categories:[{name:`Accounting`,key:`A`},{name:`Marketing`,key:`M`},{name:`Production`,key:`P`},{name:`Research`,key:`R`}],code:{basic:`
<div v-for="category of categories" :key="category.key" class="flex items-center gap-2">
    <Checkbox v-model="selectedCategories" :inputId="category.key" name="category" :value="category.name" />
    <label :for="category.key">{{ category.name }}</label>
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col gap-4">
            <div v-for="category of categories" :key="category.key" class="flex items-center gap-2">
                <Checkbox v-model="selectedCategories" :inputId="category.key" name="category" :value="category.name" />
                <label :for="category.key">{{ category.name }}</label>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCategories: ['Marketing'],
            categories: [
                { name: "Accounting", key: "A" },
                { name: "Marketing", key: "M" },
                { name: "Production", key: "P" },
                { name: "Research", key: "R" }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col gap-4">
            <div v-for="category of categories" :key="category.key" class="flex items-center gap-2">
                <Checkbox v-model="selectedCategories" :inputId="category.key" name="category" :value="category.name" />
                <label :for="category.key">{{ category.name }}</label>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const categories = ref([
    {name: "Accounting", key: "A"},
    {name: "Marketing", key: "M"},
    {name: "Production", key: "P"},
    {name: "Research", key: "R"}
]);
const selectedCategories = ref(['Marketing']);
<\/script>
`}}}},K={class:`card flex justify-center`},q={class:`flex flex-col gap-4`},J=[`for`];function Y(a,o,s,d,m,g){let _=x,v=h,y=T;return i(),c(l,null,[p(_,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,`Checkboxes can be generated using a list of values.`,-1)]]),_:1},16),u(`div`,K,[u(`div`,q,[(i(!0),c(l,null,e(m.categories,e=>(i(),c(`div`,{key:e.key,class:`flex items-center gap-2`},[p(v,{modelValue:m.selectedCategories,"onUpdate:modelValue":o[0]||=e=>m.selectedCategories=e,inputId:e.key,name:`category`,value:e.name},null,8,[`modelValue`,`inputId`,`value`]),u(`label`,{for:e.key},t(e.name),9,J)]))),128))])]),p(y,{code:m.code},null,8,[`code`])],64)}var X=v(G,[[`render`,Y]]),Z={data(){return{checked:!1,code:{basic:`
<Checkbox v-model="checked" binary variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" binary variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" binary variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const checked = ref(false);
<\/script>
`}}}},Q={class:`card flex justify-center`};function ne(e,t,a,o,s,m){let g=x,_=h,v=T;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,Q,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,binary:``,variant:`filled`},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var re=v(Z,[[`render`,ne]]),ie={data(){return{initialValues:{ingredient:[]},resolver:te(j({ingredient:N(M()).min(1,{message:`At least one ingredient must be selected.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
    <div class="flex flex-col gap-2">
        <CheckboxGroup name="ingredient" class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <Checkbox inputId="cheese" value="Cheese" />
                <label for="cheese"> Cheese </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="mushroom" value="Mushroom" />
                <label for="mushroom"> Mushroom </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="pepper" value="Pepper" />
                <label for="pepper"> Pepper </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="onion" value="Onion" />
                <label for="onion"> Onion </label>
            </div>
        </CheckboxGroup>
        <Message v-if="$form.ingredient?.invalid" severity="error" size="small" variant="simple">{{ $form.ingredient.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
            <div class="flex flex-col gap-2">
                <CheckboxGroup name="ingredient" class="flex flex-wrap gap-4">
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="cheese" value="Cheese" />
                        <label for="cheese"> Cheese </label>
                    </div>
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="mushroom" value="Mushroom" />
                        <label for="mushroom"> Mushroom </label>
                    </div>
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="pepper" value="Pepper" />
                        <label for="pepper"> Pepper </label>
                    </div>
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="onion" value="Onion" />
                        <label for="onion"> Onion </label>
                    </div>
                </CheckboxGroup>
                <Message v-if="$form.ingredient?.invalid" severity="error" size="small" variant="simple">{{ $form.ingredient.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
    <Toast />
</template>

<script>
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { z } from 'zod';

export default {
    data() {
        return {
            initialValues: {
                ingredient: []
            },
            resolver: zodResolver(
                z.object({
                    ingredient: z.array(z.string()).min(1, { message: 'At least one ingredient must be selected.' })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
            <div class="flex flex-col gap-2">
                <CheckboxGroup name="ingredient" class="flex flex-wrap gap-4">
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="cheese" value="Cheese" />
                        <label for="cheese"> Cheese </label>
                    </div>
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="mushroom" value="Mushroom" />
                        <label for="mushroom"> Mushroom </label>
                    </div>
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="pepper" value="Pepper" />
                        <label for="pepper"> Pepper </label>
                    </div>
                    <div class="flex items-center gap-2">
                        <Checkbox inputId="onion" value="Onion" />
                        <label for="onion"> Onion </label>
                    </div>
                </CheckboxGroup>
                <Message v-if="$form.ingredient?.invalid" severity="error" size="small" variant="simple">{{ $form.ingredient.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
    <Toast />
</template>

<script setup>
import { ref } from 'vue';
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { useToast } from "@wawjs/vue-prime/usetoast";
import { z } from 'zod';

const toast = useToast();
const initialValues = ref({
    ingredient: []
});
const resolver = ref(zodResolver(
    z.object({
        ingredient: z.array(z.string()).min(1, { message: 'At least one ingredient must be selected.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},ae={class:`card flex justify-center`},oe={class:`flex flex-col gap-2`},se={class:`flex items-center gap-2`},ce={class:`flex items-center gap-2`},le={class:`flex items-center gap-2`},ue={class:`flex items-center gap-2`};function de(e,s,v,b,S,C){let w=m,E=x,D=h,O=g,k=_,A=y,j=ee,M=T;return i(),c(l,null,[p(E,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`Checkbox integrates seamlessly with the `,-1),p(w,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,ae,[p(j,{resolver:S.resolver,initialValues:S.initialValues,onSubmit:C.onFormSubmit,class:`flex justify-center flex-col gap-4`},{default:r(e=>[u(`div`,oe,[p(O,{name:`ingredient`,class:`flex flex-wrap gap-4`},{default:r(()=>[u(`div`,se,[p(D,{inputId:`cheese`,value:`Cheese`}),s[3]||=u(`label`,{for:`cheese`},` Cheese `,-1)]),u(`div`,ce,[p(D,{inputId:`mushroom`,value:`Mushroom`}),s[4]||=u(`label`,{for:`mushroom`},` Mushroom `,-1)]),u(`div`,le,[p(D,{inputId:`pepper`,value:`Pepper`}),s[5]||=u(`label`,{for:`pepper`},` Pepper `,-1)]),u(`div`,ue,[p(D,{inputId:`onion`,value:`Onion`}),s[6]||=u(`label`,{for:`onion`},` Onion `,-1)])]),_:1}),e.ingredient?.invalid?(i(),a(k,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(t(e.ingredient.error?.message),1)]),_:2},1024)):o(``,!0)]),p(A,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(M,{code:S.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var fe=v(ie,[[`render`,de]]),pe={data(){return{pizza:null,ingredients:[],code:{basic:`
<div class="card flex flex-wrap justify-center gap-4">
    <div class="flex items-center gap-2">
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Cheese" />
        <label for="ingredient1"> Cheese </label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox v-model="pizza" inputId="ingredient2" name="pizza" value="Mushroom" />
        <label for="ingredient2"> Mushroom </label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox v-model="pizza" inputId="ingredient3" name="pizza" value="Pepper" />
        <label for="ingredient3"> Pepper </label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox v-model="pizza" inputId="ingredient4" name="pizza" value="Onion" />
        <label for="ingredient4"> Onion </label>
    </div>
</div>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Cheese" />
            <label for="ingredient1"> Cheese </label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient2" name="pizza" value="Mushroom" />
            <label for="ingredient2"> Mushroom </label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient3" name="pizza" value="Pepper" />
            <label for="ingredient3"> Pepper </label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient4" name="pizza" value="Onion" />
            <label for="ingredient4"> Onion </label>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            pizza: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Cheese" />
            <label for="ingredient1"> Cheese </label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient2" name="pizza" value="Mushroom" />
            <label for="ingredient2"> Mushroom </label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient3" name="pizza" value="Pepper" />
            <label for="ingredient3"> Pepper </label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="pizza" inputId="ingredient4" name="pizza" value="Onion" />
            <label for="ingredient4"> Onion </label>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const pizza = ref();
<\/script>
`},groupCode:{basic:`
<CheckboxGroup v-model="ingredients" class="flex flex-wrap gap-4">
    <div class="flex items-center gap-2">
        <Checkbox inputId="ingredient5" value="Cheese" />
        <label for="ingredient5"> Cheese </label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox inputId="ingredient6" value="Mushroom" />
        <label for="ingredient6"> Mushroom </label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox inputId="ingredient7" value="Pepper" />
        <label for="ingredient7"> Pepper </label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox inputId="ingredient8" value="Onion" />
        <label for="ingredient8"> Onion </label>
    </div>
</CheckboxGroup>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <CheckboxGroup v-model="ingredients" class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient5" value="Cheese" />
                <label for="ingredient5"> Cheese </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient6" value="Mushroom" />
                <label for="ingredient6"> Mushroom </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient7" value="Pepper" />
                <label for="ingredient7"> Pepper </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient8" value="Onion" />
                <label for="ingredient8"> Onion </label>
            </div>
        </CheckboxGroup>
    </div>
</template>

<script>
export default {
    data() {
        return {
            ingredients: []
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <CheckboxGroup v-model="ingredients" class="flex flex-wrap gap-4">
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient5" value="Cheese" />
                <label for="ingredient5"> Cheese </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient6" value="Mushroom" />
                <label for="ingredient6"> Mushroom </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient7" value="Pepper" />
                <label for="ingredient7"> Pepper </label>
            </div>
            <div class="flex items-center gap-2">
                <Checkbox inputId="ingredient8" value="Onion" />
                <label for="ingredient8"> Onion </label>
            </div>
        </CheckboxGroup>
    </div>
</template>

<script setup>
import { ref } from "vue";

const ingredients = ref([]);
<\/script>
`}}}},me={class:`card flex flex-wrap justify-center gap-4`},he={class:`flex items-center gap-2`},ge={class:`flex items-center gap-2`},_e={class:`flex items-center gap-2`},ve={class:`flex items-center gap-2`},ye={class:`card flex flex-wrap justify-center gap-4`},be={class:`flex items-center gap-2`},xe={class:`flex items-center gap-2`},Se={class:`flex items-center gap-2`},Ce={class:`flex items-center gap-2`};function we(e,t,a,o,s,m){let _=x,v=h,y=T,b=g;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[...t[5]||=[u(`p`,null,`Multiple checkboxes can be grouped by binding each one to the same model.`,-1)]]),_:1},16),u(`div`,me,[u(`div`,he,[p(v,{modelValue:s.pizza,"onUpdate:modelValue":t[0]||=e=>s.pizza=e,inputId:`ingredient1`,name:`pizza`,value:`Cheese`},null,8,[`modelValue`]),t[6]||=u(`label`,{for:`ingredient1`},` Cheese `,-1)]),u(`div`,ge,[p(v,{modelValue:s.pizza,"onUpdate:modelValue":t[1]||=e=>s.pizza=e,inputId:`ingredient2`,name:`pizza`,value:`Mushroom`},null,8,[`modelValue`]),t[7]||=u(`label`,{for:`ingredient2`},` Mushroom `,-1)]),u(`div`,_e,[p(v,{modelValue:s.pizza,"onUpdate:modelValue":t[2]||=e=>s.pizza=e,inputId:`ingredient3`,name:`pizza`,value:`Pepper`},null,8,[`modelValue`]),t[8]||=u(`label`,{for:`ingredient3`},` Pepper `,-1)]),u(`div`,ve,[p(v,{modelValue:s.pizza,"onUpdate:modelValue":t[3]||=e=>s.pizza=e,inputId:`ingredient4`,name:`pizza`,value:`Onion`},null,8,[`modelValue`]),t[9]||=u(`label`,{for:`ingredient4`},` Onion `,-1)])]),p(y,{code:s.code},null,8,[`code`]),p(_,null,{default:r(()=>[...t[10]||=[u(`p`,null,[d(` Alternatively, a `),u(`i`,null,`CheckboxGroup`),d(` wrapper can be used to group checkboxes. In this case, the `),u(`i`,null,`v-model`),d(` should be defined on the `),u(`i`,null,`CheckboxGroup`),d(`, not on the individual checkboxes. When a Checkbox is inside a CheckboxGroup, it reads and writes the group's value instead of its own. `)],-1)]]),_:1}),u(`div`,ye,[p(b,{modelValue:s.ingredients,"onUpdate:modelValue":t[4]||=e=>s.ingredients=e,class:`flex flex-wrap gap-4`},{default:r(()=>[u(`div`,be,[p(v,{inputId:`ingredient5`,value:`Cheese`}),t[11]||=u(`label`,{for:`ingredient5`},` Cheese `,-1)]),u(`div`,xe,[p(v,{inputId:`ingredient6`,value:`Mushroom`}),t[12]||=u(`label`,{for:`ingredient6`},` Mushroom `,-1)]),u(`div`,Se,[p(v,{inputId:`ingredient7`,value:`Pepper`}),t[13]||=u(`label`,{for:`ingredient7`},` Pepper `,-1)]),u(`div`,Ce,[p(v,{inputId:`ingredient8`,value:`Onion`}),t[14]||=u(`label`,{for:`ingredient8`},` Onion `,-1)])]),_:1},8,[`modelValue`])]),p(y,{code:s.groupCode},null,8,[`code`])],64)}var Te=v(pe,[[`render`,we]]),Ee={data(){return{code:{basic:`
import Checkbox from '@wawjs/vue-prime/checkbox';
import CheckboxGroup from '@wawjs/vue-prime/checkboxgroup';
`}}}};function De(e,t,r,a,o,s){let u=x,d=T;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Oe=v(Ee,[[`render`,De]]),ke={data(){return{checked:!1,code:{basic:`
<Checkbox v-model="checked" indeterminate binary />
`,options:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" indeterminate binary />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" indeterminate binary />
    </div>
</template>

<script setup>
import { ref } from "vue";

const checked = ref(false);
<\/script>
`}}}},Ae={class:`card flex justify-center`};function je(e,t,a,o,s,m){let g=x,_=h,v=T;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`indeterminate`),d(` is present, the checkbox masks the actual value visually.`)],-1)]]),_:1},16),u(`div`,Ae,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,indeterminate:``,binary:``},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Me=v(ke,[[`render`,je]]),Ne={data(){return{checked:!1,code:{basic:`
<Checkbox v-model="checked" :invalid="!checked"  binary />
`,options:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" :invalid="!checked"  binary />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Checkbox v-model="checked" :invalid="!checked"  binary />
    </div>
</template>

<script setup>
import { ref } from "vue";

const checked = ref(false);
<\/script>
`}}}},Pe={class:`card flex justify-center`};function Fe(e,t,a,o,s,m){let g=x,_=h,v=T;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,Pe,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,invalid:!s.checked,binary:``},null,8,[`modelValue`,`invalid`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Ie=v(Ne,[[`render`,Fe]]),Le={data(){return{checked:!1,docs:[{data:O(`Checkbox`),key:`Checkbox`}]}}};function Re(e,t,n,o,s,c){let l=h,u=k;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,binary:!0},null,8,[`modelValue`])]),_:1},8,[`docs`])}var ze=v(Le,[[`render`,Re]]),Be={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ze},{id:`pt.doc.checkbox`,label:`Checkbox PT Options`,component:C,data:O(`Checkbox`)}]}}},Ve={class:`doc-main`};function He(e,t,n,r,a,o){let s=b,d=S;return i(),c(l,null,[u(`div`,Ve,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Checkbox Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Ue=v(Be,[[`render`,He]]),We={data(){return{size:null,code:{basic:`
<div class="card flex flex-wrap justify-center gap-4">
    <div class="flex items-center gap-2">
        <Checkbox v-model="size" inputId="size_small" name="size" value="Small" size="small" />
        <label for="size_small" class="text-sm">Small</label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox v-model="size" inputId="size_normal" name="size" value="Normal" />
        <label for="size_normal">Normal</label>
    </div>
    <div class="flex items-center gap-2">
        <Checkbox v-model="size" inputId="size_large" name="size" value="Large" size="large" />
        <label for="size_large" class="text-lg">Large</label>
    </div>
</div>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <div class="flex items-center gap-2">
            <Checkbox v-model="size" inputId="size_small" name="size" value="Small" size="small" />
            <label for="size_small" class="text-sm">Small</label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="size" inputId="size_normal" name="size" value="Normal" />
            <label for="size_normal">Normal</label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="size" inputId="size_large" name="size" value="Large" size="large" />
            <label for="size_large" class="text-lg">Large</label>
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
    <div class="card flex flex-wrap justify-center gap-4">
        <div class="flex items-center gap-2">
            <Checkbox v-model="size" inputId="size_small" name="size" value="Small" size="small" />
            <label for="size_small" class="text-sm">Small</label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="size" inputId="size_normal" name="size" value="Normal" />
            <label for="size_normal">Normal</label>
        </div>
        <div class="flex items-center gap-2">
            <Checkbox v-model="size" inputId="size_large" name="size" value="Large" size="large" />
            <label for="size_large" class="text-lg">Large</label>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const size = ref();
<\/script>
`}}}},Ge={class:`card flex flex-wrap justify-center gap-4`},Ke={class:`flex items-center gap-2`},qe={class:`flex items-center gap-2`},Je={class:`flex items-center gap-2`};function $(e,t,a,o,s,m){let g=x,_=h,v=T;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`Checkbox provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,Ge,[u(`div`,Ke,[p(_,{modelValue:s.size,"onUpdate:modelValue":t[0]||=e=>s.size=e,inputId:`size_small`,name:`size`,value:`Small`,size:`small`},null,8,[`modelValue`]),t[4]||=u(`label`,{for:`size_small`,class:`text-sm`},`Small`,-1)]),u(`div`,qe,[p(_,{modelValue:s.size,"onUpdate:modelValue":t[1]||=e=>s.size=e,inputId:`size_normal`,name:`size`,value:`Normal`},null,8,[`modelValue`]),t[5]||=u(`label`,{for:`size_normal`},`Normal`,-1)]),u(`div`,Je,[p(_,{modelValue:s.size,"onUpdate:modelValue":t[2]||=e=>s.size=e,inputId:`size_large`,name:`size`,value:`Large`,size:`large`},null,8,[`modelValue`]),t[6]||=u(`label`,{for:`size_large`,class:`text-lg`},`Large`,-1)])]),p(v,{code:s.code},null,8,[`code`])],64)}var Ye=v(We,[[`render`,$]]),Xe={};function Ze(e,t){let o=x;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Qe=v(Xe,[[`render`,Ze]]),$e={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:C,data:E(`Checkbox`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:C,data:D(`Checkbox`)},{id:`theming.preset`,label:`Built-in Presets`,component:A,data:`checkbox`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Qe}]}]}}},et={class:`doc-main`};function tt(e,t,n,r,a,o){let s=b,d=S;return i(),c(l,null,[u(`div`,et,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Checkbox Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var nt=v($e,[[`render`,tt]]),rt={data(){return{docs:[{id:`import`,label:`Import`,component:Oe},{id:`basic`,label:`Basic`,component:B},{id:`group`,label:`Group`,component:Te},{id:`forms`,label:`Forms`,component:fe},{id:`dynamic`,label:`Dynamic`,component:X},{id:`indeterminate`,label:`Indeterminate`,component:Me},{id:`filled`,label:`Filled`,component:re},{id:`sizes`,label:`Sizes`,component:Ye},{id:`invalid`,label:`Invalid`,component:Ie},{id:`disabled`,label:`Disabled`,component:W},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:Ue,themingDoc:nt}}};function it(e,t,n,r,o,s){let c=w;return i(),a(c,{title:`Vue Checkbox Component`,header:`Checkbox`,description:`Checkbox is an extension to standard checkbox element with theming.`,componentDocs:o.docs,apiDocs:[`Checkbox`,`CheckboxGroup`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var at=v(rt,[[`render`,it]]);export{at as default};