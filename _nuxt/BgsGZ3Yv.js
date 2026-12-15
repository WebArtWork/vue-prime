//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,dr as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./C9K21Teq.js";import{c as C,d as w,p as ee,r as te}from"./ax-hKbzX.js";import{t as T}from"./BtpykZoH.js";import{t as E}from"./DRUUonCi.js";import{t as D}from"./m0HD7MtZ.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as j,t as M}from"./BVho7Rb6.js";import{t as N}from"./DPxNq1LU.js";import{t as P}from"./D16u7m1l.js";var F={data(){return{code:{basic:`
<label for="chkbox1">Remember Me</label>
<Checkbox inputId="chkbox1" />

<span id="chkbox2">Remember Me</span>
<Checkbox aria-labelledby="chkbox2" />

<Checkbox aria-label="Remember Me" />
`}}}};function I(e,r,i,a,s,l){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Checkbox component uses a hidden native checkbox element internally that is only visible to screen readers. Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`inputId`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. `)],-1),c(x,m({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the checkbox.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Toggles the checked state.`)])])])],-1)]),_:1},16)}var L=l(F,[[`render`,I]]),R={data(){return{checked:!1,code:{basic:`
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
`}}}},z={class:`card flex justify-center`};function B(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Binary checkbox is used with the `),t(`i`,null,`v-model`),n(` for two-way value binding and the `),t(`i`,null,`binary`),n(` property.`)],-1)]]),_:1},16),t(`div`,z,[c(S,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,binary:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var V=l(R,[[`render`,B]]),H={data(){return{checked1:!1,checked2:!0,code:{basic:`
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
`}}}},U={class:`card flex justify-center gap-2`};function W(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,U,[c(S,{modelValue:u.checked1,"onUpdate:modelValue":o[0]||=e=>u.checked1=e,binary:``,disabled:``},null,8,[`modelValue`]),c(S,{modelValue:u.checked2,"onUpdate:modelValue":o[1]||=e=>u.checked2=e,binary:``,disabled:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var G=l(H,[[`render`,W]]),K={data(){return{selectedCategories:[`Marketing`],categories:[{name:`Accounting`,key:`A`},{name:`Marketing`,key:`M`},{name:`Production`,key:`P`},{name:`Research`,key:`R`}],code:{basic:`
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
`}}}},q={class:`card flex justify-center`},J={class:`flex flex-col gap-4`},Y=[`for`];function X(n,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(n.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,`Checkboxes can be generated using a list of values.`,-1)]]),_:1},16),t(`div`,q,[t(`div`,J,[(p(!0),e(a,null,u(d.categories,n=>(p(),e(`div`,{key:n.key,class:`flex items-center gap-2`},[c(S,{modelValue:d.selectedCategories,"onUpdate:modelValue":o[0]||=e=>d.selectedCategories=e,inputId:n.key,name:`category`,value:n.name},null,8,[`modelValue`,`inputId`,`value`]),t(`label`,{for:n.key},r(n.name),9,Y)]))),128))])]),c(x,{code:d.code},null,8,[`code`])],64)}var Z=l(K,[[`render`,X]]),Q={data(){return{checked:!1,code:{basic:`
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
`}}}},ne={class:`card flex justify-center`};function re(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,ne,[c(S,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,binary:``,variant:`filled`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ie=l(Q,[[`render`,re]]),ae={data(){return{initialValues:{ingredient:[]},resolver:ee(C({ingredient:te(w()).min(1,{message:`At least one ingredient must be selected.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},oe={class:`card flex justify-center`},se={class:`flex flex-col gap-2`},ce={class:`flex items-center gap-2`},le={class:`flex items-center gap-2`},ue={class:`flex items-center gap-2`},de={class:`flex items-center gap-2`};function fe(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`Checkbox integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,oe,[c(T,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex justify-center flex-col gap-4`},{default:_(e=>[t(`div`,se,[c(E,{name:`ingredient`,class:`flex flex-wrap gap-4`},{default:_(()=>[t(`div`,ce,[c(S,{inputId:`cheese`,value:`Cheese`}),u[3]||=t(`label`,{for:`cheese`},` Cheese `,-1)]),t(`div`,le,[c(S,{inputId:`mushroom`,value:`Mushroom`}),u[4]||=t(`label`,{for:`mushroom`},` Mushroom `,-1)]),t(`div`,ue,[c(S,{inputId:`pepper`,value:`Pepper`}),u[5]||=t(`label`,{for:`pepper`},` Pepper `,-1)]),t(`div`,de,[c(S,{inputId:`onion`,value:`Onion`}),u[6]||=t(`label`,{for:`onion`},` Onion `,-1)])]),_:1}),e.ingredient?.invalid?(p(),o(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.ingredient.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var pe=l(ae,[[`render`,fe]]),me={data(){return{pizza:null,ingredients:[],code:{basic:`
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
`}}}},he={class:`card flex flex-wrap justify-center gap-4`},ge={class:`flex items-center gap-2`},_e={class:`flex items-center gap-2`},ve={class:`flex items-center gap-2`},ye={class:`flex items-center gap-2`},be={class:`card flex flex-wrap justify-center gap-4`},xe={class:`flex items-center gap-2`},Se={class:`flex items-center gap-2`},Ce={class:`flex items-center gap-2`},we={class:`flex items-center gap-2`};function Te(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[5]||=[t(`p`,null,`Multiple checkboxes can be grouped by binding each one to the same model.`,-1)]]),_:1},16),t(`div`,he,[t(`div`,ge,[c(S,{modelValue:u.pizza,"onUpdate:modelValue":o[0]||=e=>u.pizza=e,inputId:`ingredient1`,name:`pizza`,value:`Cheese`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`ingredient1`},` Cheese `,-1)]),t(`div`,_e,[c(S,{modelValue:u.pizza,"onUpdate:modelValue":o[1]||=e=>u.pizza=e,inputId:`ingredient2`,name:`pizza`,value:`Mushroom`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`ingredient2`},` Mushroom `,-1)]),t(`div`,ve,[c(S,{modelValue:u.pizza,"onUpdate:modelValue":o[2]||=e=>u.pizza=e,inputId:`ingredient3`,name:`pizza`,value:`Pepper`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`ingredient3`},` Pepper `,-1)]),t(`div`,ye,[c(S,{modelValue:u.pizza,"onUpdate:modelValue":o[3]||=e=>u.pizza=e,inputId:`ingredient4`,name:`pizza`,value:`Onion`},null,8,[`modelValue`]),o[9]||=t(`label`,{for:`ingredient4`},` Onion `,-1)])]),c(x,{code:u.code},null,8,[`code`]),c(y,null,{default:_(()=>[...o[10]||=[t(`p`,null,[n(` Alternatively, a `),t(`i`,null,`CheckboxGroup`),n(` wrapper can be used to group checkboxes. In this case, the `),t(`i`,null,`v-model`),n(` should be defined on the `),t(`i`,null,`CheckboxGroup`),n(`, not on the individual checkboxes. When a Checkbox is inside a CheckboxGroup, it reads and writes the group's value instead of its own. `)],-1)]]),_:1}),t(`div`,be,[c(E,{modelValue:u.ingredients,"onUpdate:modelValue":o[4]||=e=>u.ingredients=e,class:`flex flex-wrap gap-4`},{default:_(()=>[t(`div`,xe,[c(S,{inputId:`ingredient5`,value:`Cheese`}),o[11]||=t(`label`,{for:`ingredient5`},` Cheese `,-1)]),t(`div`,Se,[c(S,{inputId:`ingredient6`,value:`Mushroom`}),o[12]||=t(`label`,{for:`ingredient6`},` Mushroom `,-1)]),t(`div`,Ce,[c(S,{inputId:`ingredient7`,value:`Pepper`}),o[13]||=t(`label`,{for:`ingredient7`},` Pepper `,-1)]),t(`div`,we,[c(S,{inputId:`ingredient8`,value:`Onion`}),o[14]||=t(`label`,{for:`ingredient8`},` Onion `,-1)])]),_:1},8,[`modelValue`])]),c(x,{code:u.groupCode},null,8,[`code`])],64)}var Ee=l(me,[[`render`,Te]]),De={data(){return{code:{basic:`
import Checkbox from '@wawjs/vue-prime/checkbox';
import CheckboxGroup from '@wawjs/vue-prime/checkboxgroup';
`}}}};function Oe(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ke=l(De,[[`render`,Oe]]),Ae={data(){return{checked:!1,code:{basic:`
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
`}}}},je={class:`card flex justify-center`};function Me(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`indeterminate`),n(` is present, the checkbox masks the actual value visually.`)],-1)]]),_:1},16),t(`div`,je,[c(S,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,indeterminate:``,binary:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Ne=l(Ae,[[`render`,Me]]),Pe={data(){return{checked:!1,code:{basic:`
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
`}}}},Fe={class:`card flex justify-center`};function Ie(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,Fe,[c(S,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,invalid:!u.checked,binary:``},null,8,[`modelValue`,`invalid`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Le=l(Pe,[[`render`,Ie]]),Re={data(){return{checked:!1,docs:[{data:M(`Checkbox`),key:`Checkbox`}]}}};function ze(e,t,n,r,i,a){return p(),o(N,{docs:i.docs},{default:_(()=>[c(S,{modelValue:i.checked,"onUpdate:modelValue":t[0]||=e=>i.checked=e,binary:!0},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Be=l(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Be},{id:`pt.doc.checkbox`,label:`Checkbox PT Options`,component:O,data:M(`Checkbox`)}]}}},He={class:`doc-main`};function Ue(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,He,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Checkbox Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var We=l(Ve,[[`render`,Ue]]),Ge={data(){return{size:null,code:{basic:`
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
`}}}},Ke={class:`card flex flex-wrap justify-center gap-4`},qe={class:`flex items-center gap-2`},Je={class:`flex items-center gap-2`},$={class:`flex items-center gap-2`};function Ye(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`Checkbox provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,Ke,[t(`div`,qe,[c(S,{modelValue:u.size,"onUpdate:modelValue":o[0]||=e=>u.size=e,inputId:`size_small`,name:`size`,value:`Small`,size:`small`},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`size_small`,class:`text-sm`},`Small`,-1)]),t(`div`,Je,[c(S,{modelValue:u.size,"onUpdate:modelValue":o[1]||=e=>u.size=e,inputId:`size_normal`,name:`size`,value:`Normal`},null,8,[`modelValue`]),o[5]||=t(`label`,{for:`size_normal`},`Normal`,-1)]),t(`div`,$,[c(S,{modelValue:u.size,"onUpdate:modelValue":o[2]||=e=>u.size=e,inputId:`size_large`,name:`size`,value:`Large`,size:`large`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`size_large`,class:`text-lg`},`Large`,-1)])]),c(x,{code:u.code},null,8,[`code`])],64)}var Xe=l(Ge,[[`render`,Ye]]),Ze={};function Qe(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $e=l(Ze,[[`render`,Qe]]),et={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`Checkbox`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:j(`Checkbox`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`checkbox`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$e}]}]}}},tt={class:`doc-main`};function nt(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,tt,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Checkbox Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var rt=l(et,[[`render`,nt]]),it={data(){return{docs:[{id:`import`,label:`Import`,component:ke},{id:`basic`,label:`Basic`,component:V},{id:`group`,label:`Group`,component:Ee},{id:`forms`,label:`Forms`,component:pe},{id:`dynamic`,label:`Dynamic`,component:Z},{id:`indeterminate`,label:`Indeterminate`,component:Ne},{id:`filled`,label:`Filled`,component:ie},{id:`sizes`,label:`Sizes`,component:Xe},{id:`invalid`,label:`Invalid`,component:Le},{id:`disabled`,label:`Disabled`,component:G},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:We,themingDoc:rt}}};function at(e,t,n,r,i,a){return p(),o(k,{title:`Vue Checkbox Component`,header:`Checkbox`,description:`Checkbox is an extension to standard checkbox element with theming.`,componentDocs:i.docs,apiDocs:[`Checkbox`,`CheckboxGroup`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ot=l(it,[[`render`,at]]);export{ot as default};