//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,hn as d,jr as f,lr as p,nr as ee,pn as te,t as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./D8n9uTMG.js";import{t as b}from"./DOkw7HVA.js";import{c as x,d as S,l as C,p as w}from"./ax-hKbzX.js";import{t as T}from"./BtpykZoH.js";import{t as E}from"./m0HD7MtZ.js";import{r as D,t as O}from"./CX0eGGVu.js";import{n as k,r as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={data(){return{code:{basic:`
<span id="label_number">Number</span>
<Slider aria-labelledby="label_number" />

<Slider aria-label="Number" />
`}}}};function F(e,t,i,a,o,c){return p(),s(_,ee({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(`SelectButton component uses ToggleButton internally and has `),n(`i`,null,`group`),r(` role. Value to describe the component can be provided via `),n(`i`,null,`aria-labelledby`),r(` property.`)],-1),n(`h3`,null,`Keyboard Support`,-1),n(`p`,null,`Keyboard interaction is derived from the native browser handling of checkboxs in a group.`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next the focusable element in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the previous the focusable element in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the checked state of a button.`)])])])],-1)]]),_:1},16)}var I=u(P,[[`render`,F]]),L={data(){return{value:`One-Way`,options:[`One-Way`,`Return`],code:{basic:`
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
`}}}},R={class:`card flex justify-center`};function z(e,i,s,c,u,d){return p(),t(o,null,[l(_,f(a(e.$attrs)),{default:h(()=>[...i[1]||=[n(`p`,null,[r(` SelectButton is used with the `),n(`i`,null,`v-model`),r(` property for two-way value binding along with the `),n(`i`,null,`options`),r(` collection. Label and value of an option are defined with the `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` would be necessary. `)],-1)]]),_:1},16),n(`div`,R,[l(y,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,options:u.options},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var B=u(L,[[`render`,z]]),V={data(){return{value:`Off`,value2:null,options1:[`Off`,`On`],options2:[{name:`Option 1`,value:1,constant:!1},{name:`Option 2`,value:2,constant:!0}],code:{basic:`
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
`}}}},H={class:`card flex flex-wrap justify-center flex-wrap gap-4`};function U(e,i,s,c,u,d){return p(),t(o,null,[l(_,f(a(e.$attrs)),{default:h(()=>[...i[2]||=[n(`p`,null,[r(`When `),n(`i`,null,`disabled`),r(` is present, the element cannot be edited and focused entirely. Certain options can also be disabled using the `),n(`i`,null,`optionDisabled`),r(` property.`)],-1)]]),_:1},16),n(`div`,H,[l(y,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,options:u.options1,disabled:``},null,8,[`modelValue`,`options`]),l(y,{modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,options:u.options2,optionDisabled:`constant`,optionLabel:`name`},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var W=u(V,[[`render`,U]]),G={data(){return{value:`One-Way`,options:[`One-Way`,`Return`],code:{basic:`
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
`}}}},K={class:`card`};function q(e,i,s,c,u,d){return p(),t(o,null,[l(_,f(a(e.$attrs)),{default:h(()=>[...i[1]||=[n(`p`,null,[r(`The `),n(`i`,null,`fluid`),r(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),n(`div`,K,[l(y,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,options:u.options,fluid:``},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var J=u(G,[[`render`,q]]),Y={data(){return{initialValues:{selection:``},resolver:w(x({selection:C(e=>e===null?``:e,S().min(1,{message:`Selection is required`}))})),options:[`One-Way`,`Return`],code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},X={class:`card flex justify-center`},Z={class:`flex items-center flex-col gap-1`};function Q(e,u,ee,g,v,x){return p(),t(o,null,[l(_,f(a(e.$attrs)),{default:h(()=>[n(`p`,null,[u[1]||=r(`SelectButton integrates seamlessly with the `,-1),d(te,{to:`/forms`},{default:h(()=>[...u[0]||=[r(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=r(` library.`,-1)])]),_:1},16),n(`div`,X,[l(T,{resolver:v.resolver,initialValues:v.initialValues,onSubmit:x.onFormSubmit,class:`flex flex-col gap-4`},{default:h(e=>[n(`div`,Z,[l(y,{name:`selection`,options:v.options},null,8,[`options`]),e.selection?.invalid?(p(),s(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:h(()=>[r(i(e.selection.error?.message),1)]),_:2},1024)):c(``,!0)]),l(m,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),l(b,{code:v.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ne=u(Y,[[`render`,Q]]),re={data(){return{code:{basic:`
import SelectButton from '@wawjs/vue-prime/selectbutton';
`}}}};function ie(e,n,r,i,s,c){return p(),t(o,null,[l(_,f(a(e.$attrs)),null,16),l(b,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ae=u(re,[[`render`,ie]]),oe={data(){return{value:null,options:[`One-Way`,`Return`],code:{basic:`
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
`}}}},se={class:`card flex justify-center`};function ce(e,i,s,c,u,d){return p(),t(o,null,[l(_,f(a(e.$attrs)),{default:h(()=>[...i[1]||=[n(`p`,null,[r(`Invalid state is displayed using the `),n(`i`,null,`invalid`),r(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),n(`div`,se,[l(y,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,options:u.options,"aria-labelledby":`basic`,allowEmpty:``,invalid:u.value===null},null,8,[`modelValue`,`options`,`invalid`])]),l(b,{code:u.code},null,8,[`code`])],64)}var le=u(oe,[[`render`,ce]]),ue={data(){return{value:null,options:[{name:`Option 1`,value:1},{name:`Option 2`,value:2},{name:`Option 3`,value:3}],code:{basic:`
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
`}}}},de={class:`card flex justify-center`};function fe(e,i,s,c,u,d){return p(),t(o,null,[l(_,f(a(e.$attrs)),{default:h(()=>[...i[1]||=[n(`p`,null,[r(`SelectButton allows selecting only one item by default and setting `),n(`i`,null,`multiple`),r(` option enables choosing more than one item. In multiple case, model property should be an array.`)],-1)]]),_:1},16),n(`div`,de,[l(y,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,options:u.options,optionLabel:`name`,multiple:``,"aria-labelledby":`multiple`},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var pe=u(ue,[[`render`,fe]]),me={data(){return{value1:null,value2:`Beginner`,value3:`Expert`,options:[`Beginner`,`Expert`],code:{basic:`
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
`}}}},he={class:`card flex flex-col items-center gap-4`};function ge(e,i,s,c,u,d){return p(),t(o,null,[l(_,f(a(e.$attrs)),{default:h(()=>[...i[3]||=[n(`p`,null,[r(`SelectButton provides `),n(`i`,null,`small`),r(` and `),n(`i`,null,`large`),r(` sizes as alternatives to the base.`)],-1)]]),_:1},16),n(`div`,he,[l(y,{modelValue:u.value1,"onUpdate:modelValue":i[0]||=e=>u.value1=e,options:u.options,size:`small`},null,8,[`modelValue`,`options`]),l(y,{modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,options:u.options},null,8,[`modelValue`,`options`]),l(y,{modelValue:u.value3,"onUpdate:modelValue":i[2]||=e=>u.value3=e,options:u.options,size:`large`},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var _e=u(me,[[`render`,ge]]),ve={data(){return{value:null,options:[{icon:`pi pi-align-left`,value:`Left`},{icon:`pi pi-align-right`,value:`Right`},{icon:`pi pi-align-center`,value:`Center`},{icon:`pi pi-align-justify`,value:`Justify`}],code:{basic:`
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
`}}}},ye={class:`card flex justify-center`};function be(i,s,c,u,d,ee){return p(),t(o,null,[l(_,f(a(i.$attrs)),{default:h(()=>[...s[1]||=[n(`p`,null,[r(`Label of an option is used as the display text of an item by default, for custom content support define an `),n(`i`,null,`option`),r(` template that gets the option instance as a parameter.`)],-1)]]),_:1},16),n(`div`,ye,[l(y,{modelValue:d.value,"onUpdate:modelValue":s[0]||=e=>d.value=e,options:d.options,optionLabel:`value`,dataKey:`value`,"aria-labelledby":`custom`},{option:h(t=>[n(`i`,{class:e(t.option.icon)},null,2)]),_:1},8,[`modelValue`,`options`])]),l(b,{code:d.code},null,8,[`code`])],64)}var xe=u(ve,[[`render`,be]]),Se={data(){return{value:`One-Way`,options:[`One-Way`,`Return`],docs:[{data:j(`SelectButton`),key:`SelectButton`}]}}};function Ce(e,t,n,r,i,a){return p(),s(M,{docs:i.docs},{default:h(()=>[l(y,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,options:i.options},null,8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var we=u(Se,[[`render`,Ce]]),Te={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:we},{id:`pt.doc.steps`,label:`SelectButton PT Options`,component:D,data:j(`SelectButton`)}]}}},Ee={class:`doc-main`};function De(e,r,i,a,s,c){return p(),t(o,null,[n(`div`,Ee,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`SelectButton Pass Through`)],-1),l(g,{docs:s.docs},null,8,[`docs`])]),l(v,{docs:s.docs},null,8,[`docs`])],64)}var $=u(Te,[[`render`,De]]),Oe={};function ke(e,t){return p(),s(_,f(a(e.$attrs)),{default:h(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ae=u(Oe,[[`render`,ke]]),je={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`SelectButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:A(`SelectButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`selectbutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ae}]}]}}},Me={class:`doc-main`};function Ne(e,r,i,a,s,c){return p(),t(o,null,[n(`div`,Me,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`SelectButton Theming`)],-1),l(g,{docs:s.docs},null,8,[`docs`])]),l(v,{docs:s.docs},null,8,[`docs`])],64)}var Pe=u(je,[[`render`,Ne]]),Fe={data(){return{docs:[{id:`import`,label:`Import`,component:ae},{id:`basic`,label:`Basic`,component:B},{id:`forms`,label:`Forms`,component:ne},{id:`multiple`,label:`Multiple`,component:pe},{id:`template`,label:`Template`,component:xe},{id:`sizes`,label:`Sizes`,component:_e},{id:`fluid`,label:`Fluid`,component:J},{id:`disabled`,label:`Disabled`,component:W},{id:`invalid`,label:`Invalid`,component:le},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:$,themingDoc:Pe}}};function Ie(e,t,n,r,i,a){return p(),s(O,{title:`Vue SelectButton Component`,header:`SelectButton`,description:`SelectButton is used to choose single or multiple items from a list using buttons.`,componentDocs:i.docs,apiDocs:[`SelectButton`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Le=u(Fe,[[`render`,Ie]]);export{Le as default};