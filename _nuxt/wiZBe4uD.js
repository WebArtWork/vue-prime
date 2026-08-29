import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./DZuPBnNS.js";import{t as g}from"./NsQ0n4af.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"#entry";import{n as y,r as b,t as x}from"./YJ0vMrr-.js";import{n as S,t as C}from"./UnDkH7mC.js";import{t as w}from"./DL-XYGXz.js";import{n as T,r as E,t as D}from"./Dnb0vtka.js";import{t as O}from"./CIbnC4CV.js";import{t as k}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as A,d as te,l as j,p as M}from"./BGOawyKp.js";var N={data(){return{code:{basic:`
<span id="label_number">Number</span>
<Slider aria-labelledby="label_number" />

<Slider aria-label="Number" />
`}}}};function P(e,t,n,o,c,l){let f=b;return i(),a(f,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[...t[0]||=[u(`h3`,null,`Screen Reader`,-1),u(`p`,null,[d(`SelectButton component uses ToggleButton internally and has `),u(`i`,null,`group`),d(` role. Value to describe the component can be provided via `),u(`i`,null,`aria-labelledby`),d(` property.`)],-1),u(`h3`,null,`Keyboard Support`,-1),u(`p`,null,`Keyboard interaction is derived from the native browser handling of checkboxs in a group.`,-1),u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next the focusable element in the page tab sequence.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the previous the focusable element in the page tab sequence.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Toggles the checked state of a button.`)])])])],-1)]]),_:1},16)}var F=_(N,[[`render`,P]]),I={data(){return{value:`One-Way`,options:[`One-Way`,`Return`],code:{basic:`
<SelectButton v-model="value" :options="options" />
`,options:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 'One-Way',
            options: ['One-Way', 'Return']
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('One-Way');
const options = ref(['One-Way', 'Return']);
<\/script>
`}}}},L={class:`card flex justify-center`};function R(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` SelectButton is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding along with the `),u(`i`,null,`options`),d(` collection. Label and value of an option are defined with the `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` would be necessary. `)],-1)]]),_:1},16),u(`div`,L,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,options:s.options},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var z=_(I,[[`render`,R]]),B={data(){return{value:`Off`,value2:null,options1:[`Off`,`On`],options2:[{name:`Option 1`,value:1,constant:!1},{name:`Option 2`,value:2,constant:!0}],code:{basic:`
<SelectButton v-model="value" :options="options" disabled />
<SelectButton v-model="value" :options="options2" optionDisabled="constant" optionLabel="name" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center flex-wrap gap-4">
        <SelectButton v-model="value" :options="options" disabled />
        <SelectButton v-model="value" :options="options2" optionDisabled="constant" optionLabel="name" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 'Off',
            value2: null,
            options1: ['Off', 'On'],
            options2: [
                { name: 'Option 1', value: 1, constant: false },
                { name: 'Option 2', value: 2, constant: true }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center flex-wrap gap-4">
        <SelectButton v-model="value" :options="options" disabled />
        <SelectButton v-model="value" :options="options2" optionDisabled="constant" optionLabel="name" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('Off');
const value2 = ref();
const options1 = ref(['Off', 'On']);
const options2 = ref([
    { name: 'Option 1', value: 1, constant: false },
    { name: 'Option 2', value: 2, constant: true }
]);
<\/script>
`}}}},V={class:`card flex flex-wrap justify-center flex-wrap gap-4`};function H(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused entirely. Certain options can also be disabled using the `),u(`i`,null,`optionDisabled`),d(` property.`)],-1)]]),_:1},16),u(`div`,V,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,options:s.options1,disabled:``},null,8,[`modelValue`,`options`]),p(_,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,options:s.options2,optionDisabled:`constant`,optionLabel:`name`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var U=_(B,[[`render`,H]]),W={data(){return{value:`One-Way`,options:[`One-Way`,`Return`],code:{basic:`
<SelectButton v-model="value" :options="options" fluid />
`,options:`
<template>
    <div class="card">
        <SelectButton v-model="value" :options="options" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 'One-Way',
            options: ['One-Way', 'Return']
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <SelectButton v-model="value" :options="options" fluid />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('One-Way');
const options = ref(['One-Way', 'Return']);
<\/script>
`}}}},G={class:`card`};function K(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`The `),u(`i`,null,`fluid`),d(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),u(`div`,G,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,options:s.options,fluid:``},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var q=_(W,[[`render`,K]]),J={data(){return{initialValues:{selection:``},resolver:M(A({selection:j(e=>e===null?``:e,te().min(1,{message:`Selection is required`}))})),options:[`One-Way`,`Return`],code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
        <SelectButton name="selection" :options="options" />
        <Message v-if="$form.selection?.invalid" severity="error">{{ $form.selection.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <SelectButton name="selection" :options="options" />
                <Message v-if="$form.selection?.invalid" severity="error">{{ $form.selection.error?.message }}</Message>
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
                selection: ''
            },
            resolver: zodResolver(
                z.object({
                    selection: z.preprocess((val) => (val === null ? '' : val), z.string().min(1, { message: 'Selection is required' }))
                })
            ),
            options: ['One-Way', 'Return'],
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
                <SelectButton name="selection" :options="options" />
                <Message v-if="$form.selection?.invalid" severity="error">{{ $form.selection.error?.message }}</Message>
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
    selection: ''
});
const resolver = ref(zodResolver(
    z.object({
        selection: z.preprocess((val) => (val === null ? '' : val), z.string().min(1, { message: 'Selection is required' }))
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Y={class:`card flex justify-center`},X={class:`flex items-center flex-col gap-1`};function Z(t,s,_,y,x,S){let C=m,T=b,E=g,D=h,O=v,k=ee,A=w;return i(),c(l,null,[p(T,n(f(t.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`SelectButton integrates seamlessly with the `,-1),p(C,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,Y,[p(k,{resolver:x.resolver,initialValues:x.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4`},{default:r(t=>[u(`div`,X,[p(E,{name:`selection`,options:x.options},null,8,[`options`]),t.selection?.invalid?(i(),a(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.selection.error?.message),1)]),_:2},1024)):o(``,!0)]),p(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(A,{code:x.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Q=_(J,[[`render`,Z]]),ne={data(){return{code:{basic:`
import SelectButton from '@wawjs/vue-prime/selectbutton';
`}}}};function re(e,t,r,a,o,s){let u=b,d=w;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ie=_(ne,[[`render`,re]]),ae={data(){return{value:null,options:[`One-Way`,`Return`],code:{basic:`
<SelectButton v-model="value" :options="options" aria-labelledby="basic" allowEmpty :invalid="value === null"  />
`,options:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" aria-labelledby="basic" allowEmpty :invalid="value === null"  />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null,
            options: ['One-Way', 'Return'],
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" aria-labelledby="basic" allowEmpty :invalid="value === null"  />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
const options = ref(['One-Way', 'Return']);
<\/script>
`}}}},oe={class:`card flex justify-center`};function se(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,oe,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,options:s.options,"aria-labelledby":`basic`,allowEmpty:``,invalid:s.value===null},null,8,[`modelValue`,`options`,`invalid`])]),p(v,{code:s.code},null,8,[`code`])],64)}var ce=_(ae,[[`render`,se]]),le={data(){return{value:null,options:[{name:`Option 1`,value:1},{name:`Option 2`,value:2},{name:`Option 3`,value:3}],code:{basic:`
<SelectButton v-model="value" :options="options" optionLabel="name" multiple aria-labelledby="multiple" />
`,options:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" optionLabel="name" multiple aria-labelledby="multiple" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null,
            options: [
                { name: 'Option 1', value: 1 },
                { name: 'Option 2', value: 2 },
                { name: 'Option 3', value: 3 }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" optionLabel="name" multiple aria-labelledby="multiple" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
const options = ref([
    { name: 'Option 1', value: 1 },
    { name: 'Option 2', value: 2 },
    { name: 'Option 3', value: 3 }
]);
<\/script>
`}}}},ue={class:`card flex justify-center`};function de(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`SelectButton allows selecting only one item by default and setting `),u(`i`,null,`multiple`),d(` option enables choosing more than one item. In multiple case, model property should be an array.`)],-1)]]),_:1},16),u(`div`,ue,[p(_,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,options:s.options,optionLabel:`name`,multiple:``,"aria-labelledby":`multiple`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var fe=_(le,[[`render`,de]]),pe={data(){return{value1:null,value2:`Beginner`,value3:`Expert`,options:[`Beginner`,`Expert`],code:{basic:`
<SelectButton v-model="value1" :options="options" size="small" />
<SelectButton v-model="value2" :options="options" />
<SelectButton v-model="value3" :options="options" size="large" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <SelectButton v-model="value1" :options="options" size="small" />
        <SelectButton v-model="value2" :options="options" />
        <SelectButton v-model="value3" :options="options" size="large" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: 'Beginner',
            value3: 'Expert',
            options: ['Beginner', 'Expert'],
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <SelectButton v-model="value1" :options="options" size="small" />
        <SelectButton v-model="value2" :options="options" />
        <SelectButton v-model="value3" :options="options" size="large" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref('Beginner');
const value3 = ref('Expert');
const options = ref(['Beginner', 'Expert']);
<\/script>
`}}}},me={class:`card flex flex-col items-center gap-4`};function he(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`SelectButton provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,me,[p(_,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,options:s.options,size:`small`},null,8,[`modelValue`,`options`]),p(_,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,options:s.options},null,8,[`modelValue`,`options`]),p(_,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,options:s.options,size:`large`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var ge=_(pe,[[`render`,he]]),_e={data(){return{value:null,options:[{icon:`pi pi-align-left`,value:`Left`},{icon:`pi pi-align-right`,value:`Right`},{icon:`pi pi-align-center`,value:`Center`},{icon:`pi pi-align-justify`,value:`Justify`}],code:{basic:`
<SelectButton v-model="value" :options="options" optionLabel="value" dataKey="value" aria-labelledby="custom">
    <template #option="slotProps">
        <i :class="slotProps.option.icon"></i>
    </template>
</SelectButton>
`,options:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" optionLabel="value" dataKey="value" aria-labelledby="custom">
            <template #option="slotProps">
                <i :class="slotProps.option.icon"></i>
            </template>
        </SelectButton>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null,
            options: [
                { icon: 'pi pi-align-left', value: 'Left' },
                { icon: 'pi pi-align-right', value: 'Right' },
                { icon: 'pi pi-align-center', value: 'Center' },
                { icon: 'pi pi-align-justify', value: 'Justify' }
            ]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <SelectButton v-model="value" :options="options" optionLabel="value" dataKey="value" aria-labelledby="custom">
            <template #option="slotProps">
                <i :class="slotProps.option.icon"></i>
            </template>
        </SelectButton>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
const options = ref([
    { icon: 'pi pi-align-left', value: 'Left' },
    { icon: 'pi pi-align-right', value: 'Right' },
    { icon: 'pi pi-align-center', value: 'Center' },
    { icon: 'pi pi-align-justify', value: 'Justify' }
]);
<\/script>
`}}}},ve={class:`card flex justify-center`};function ye(e,a,o,s,m,h){let _=b,v=g,y=w;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[...a[1]||=[u(`p`,null,[d(`Label of an option is used as the display text of an item by default, for custom content support define an `),u(`i`,null,`option`),d(` template that gets the option instance as a parameter.`)],-1)]]),_:1},16),u(`div`,ve,[p(v,{modelValue:m.value,"onUpdate:modelValue":a[0]||=e=>m.value=e,options:m.options,optionLabel:`value`,dataKey:`value`,"aria-labelledby":`custom`},{option:r(e=>[u(`i`,{class:t(e.option.icon)},null,2)]),_:1},8,[`modelValue`,`options`])]),p(y,{code:m.code},null,8,[`code`])],64)}var be=_(_e,[[`render`,ye]]),xe={data(){return{value:`One-Way`,options:[`One-Way`,`Return`],docs:[{data:D(`SelectButton`),key:`SelectButton`}]}}};function Se(e,t,n,o,s,c){let l=g,u=O;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,options:s.options},null,8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var Ce=_(xe,[[`render`,Se]]),we={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ce},{id:`pt.doc.steps`,label:`SelectButton PT Options`,component:S,data:D(`SelectButton`)}]}}},Te={class:`doc-main`};function Ee(e,t,n,r,a,o){let s=y,d=x;return i(),c(l,null,[u(`div`,Te,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`SelectButton Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var De=_(we,[[`render`,Ee]]),$={};function Oe(e,t){let o=b;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ke=_($,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`SelectButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:E(`SelectButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:k,data:`selectbutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ke}]}]}}},je={class:`doc-main`};function Me(e,t,n,r,a,o){let s=y,d=x;return i(),c(l,null,[u(`div`,je,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`SelectButton Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Ne=_(Ae,[[`render`,Me]]),Pe={data(){return{docs:[{id:`import`,label:`Import`,component:ie},{id:`basic`,label:`Basic`,component:z},{id:`forms`,label:`Forms`,component:Q},{id:`multiple`,label:`Multiple`,component:fe},{id:`template`,label:`Template`,component:be},{id:`sizes`,label:`Sizes`,component:ge},{id:`fluid`,label:`Fluid`,component:q},{id:`disabled`,label:`Disabled`,component:U},{id:`invalid`,label:`Invalid`,component:ce},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:De,themingDoc:Ne}}};function Fe(e,t,n,r,o,s){let c=C;return i(),a(c,{title:`Vue SelectButton Component`,header:`SelectButton`,description:`SelectButton is used to choose single or multiple items from a list using buttons.`,componentDocs:o.docs,apiDocs:[`SelectButton`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ie=_(Pe,[[`render`,Fe]]);export{Ie as default};