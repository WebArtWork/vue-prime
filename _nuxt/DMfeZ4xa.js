//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Mr as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./CxTf4Pya.js";import{t as C}from"./D8n9uTMG.js";import{c as ee,p as te,s as w}from"./ax-hKbzX.js";import{t as T}from"./BtpykZoH.js";import{t as E}from"./m0HD7MtZ.js";import{t as D}from"./CedwN2Mo.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as j,t as M}from"./BVho7Rb6.js";import{t as N}from"./DPxNq1LU.js";import{t as P}from"./D16u7m1l.js";var F={data(){return{code:{basic:`
<span id="label_number">Number</span>
<Slider aria-labelledby="label_number" />

<Slider aria-label="Number" />
`}}}};function I(e,r,i,a,o,c){return p(),s(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Slider element component uses `),t(`i`,null,`slider`),n(` role on the handle in addition to the `),t(`i`,null,`aria-orientation`),n(`, `),t(`i`,null,`aria-valuemin`),n(`, `),t(`i`,null,`aria-valuemax`),n(` and `),t(`i`,null,`aria-valuenow`),n(` attributes. Value to describe the component can be defined using `),t(`i`,null,`aria-labelledby`),n(` and `),t(`i`,null,`aria-label`),n(` props. `)],-1),l(x,m({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the slider.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`left arrow`),t(`i`,null,`up arrow`)])]),t(`td`,null,`Decrements the value.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`right arrow`),t(`i`,null,`down arrow`)])]),t(`td`,null,`Increments the value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Set the minimum value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Set the maximum value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page up`)]),t(`td`,null,`Increments the value by 10 steps.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page down`)]),t(`td`,null,`Decrements the value by 10 steps.`)])])])],-1)]),_:1},16)}var L=u(F,[[`render`,I]]),R={data(){return{value:null,code:{basic:`
<Slider v-model="value" class="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Slider v-model="value" class="w-56" />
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
        <Slider v-model="value" class="w-56" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},z={class:`card flex justify-center`};function B(r,i,s,c,u,d){return p(),e(o,null,[l(y,f(a(r.$attrs)),{default:_(()=>[...i[1]||=[t(`p`,null,[n(`Slider is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,z,[l(S,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,class:`w-56`},null,8,[`modelValue`])]),l(x,{code:u.code},null,8,[`code`])],64)}var V=u(R,[[`render`,B]]),H={data(){return{filter:0,filterValues:[100,100,0],filterOptions:[{label:`Contrast`,value:0},{label:`Brightness`,value:1},{label:`Sepia`,value:2}],code:{basic:`
<img alt="user header" class="w-full md:w-80 rounded mb-6" src="https://primefaces.org/cdn/primevue/images/card-vue.jpg" :style="filterStyle" />
<SelectButton v-model="filter" :options="filterOptions" optionLabel="label" optionValue="value" class="mb-4" />
<Slider v-model="filterValues[filter]" class="w-56" :min="0" :max="200" />
`,options:`
<template>
    <div class="card flex flex-col items-center justify-center">
        <img alt="user header" class="w-full md:w-80 rounded mb-6" src="https://primefaces.org/cdn/primevue/images/card-vue.jpg" :style="filterStyle" />
        <SelectButton v-model="filter" :options="filterOptions" optionLabel="label" optionValue="value" class="mb-4" />
        <Slider v-model="filterValues[filter]" class="w-56" :min="0" :max="200" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            filter: 0,
            filterValues: [100, 100, 0],
            filterOptions: [
                { label: 'Contrast', value: 0 },
                { label: 'Brightness', value: 1 },
                { label: 'Sepia', value: 2 }
            ]
        }
    },
    computed: {
        filterStyle() {
            return {
                filter: \`contrast(\${filterValues.value[0]}%) brightness(\${filterValues.value[1]}%) sepia(\${filterValues.value[2]}%)\`
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center justify-center">
        <img alt="user header" class="w-full md:w-80 rounded mb-6" src="https://primefaces.org/cdn/primevue/images/card-vue.jpg" :style="filterStyle" />
        <SelectButton v-model="filter" :options="filterOptions" optionLabel="label" optionValue="value" class="mb-4" />
        <Slider v-model="filterValues[filter]" class="w-56" :min="0" :max="200" />
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const filter = ref(0);
const filterValues = ref([100, 100, 0]);
const filterOptions = ref([
    { label: 'Contrast', value: 0 },
    { label: 'Brightness', value: 1 },
    { label: 'Sepia', value: 2 }
]);
const filterStyle = computed(() => {
    return {
        filter: \`contrast(\${filterValues.value[0]}%) brightness(\${filterValues.value[1]}%) sepia(\${filterValues.value[2]}%)\`
    };
})
<\/script>
`}}},computed:{filterStyle(){return{filter:`contrast(${this.filterValues[0]}%) brightness(${this.filterValues[1]}%) sepia(${this.filterValues[2]}%)`}}}},U={class:`card flex flex-col items-center justify-center`};function W(n,i,s,c,u,d){return p(),e(o,null,[l(y,f(a(n.$attrs)),{default:_(()=>[...i[2]||=[t(`p`,null,`Image filter implementation using multiple sliders.`,-1)]]),_:1},16),t(`div`,U,[t(`img`,{alt:`user header`,class:`w-full md:w-80 rounded mb-6`,src:`https://primefaces.org/cdn/primevue/images/card-vue.jpg`,style:r(d.filterStyle)},null,4),l(C,{modelValue:u.filter,"onUpdate:modelValue":i[0]||=e=>u.filter=e,options:u.filterOptions,optionLabel:`label`,optionValue:`value`,class:`mb-4`},null,8,[`modelValue`,`options`]),l(S,{modelValue:u.filterValues[u.filter],"onUpdate:modelValue":i[1]||=e=>u.filterValues[u.filter]=e,class:`w-56`,min:0,max:200},null,8,[`modelValue`])]),l(x,{code:u.code},null,8,[`code`])],64)}var G=u(H,[[`render`,W]]),K={data(){return{initialValues:{slider:0},resolver:te(ee({slider:w().gt(25,{message:`Must be greater than 25.`}).lt(75,{message:`Must be less than 75.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
    <div class="flex flex-col gap-4">
        <Slider name="slider" />
        <Message v-if="$form.slider?.invalid" severity="error" size="small" variant="simple">{{ $form.slider.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-4">
                <Slider name="slider" />
                <Message v-if="$form.slider?.invalid" severity="error" size="small" variant="simple">{{ $form.slider.error?.message }}</Message>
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
                slider: 0
            },
            resolver: zodResolver(
                z.object({
                    slider: z.number().gt(25, { message: 'Must be greater than 25.' }).lt(75, { message: 'Must be less than 75.' })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-4">
                <Slider name="slider" />
                <Message v-if="$form.slider?.invalid" severity="error" size="small" variant="simple">{{ $form.slider.error?.message }}</Message>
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
    slider: 0
});
const resolver = ref(zodResolver(
    z.object({
        slider: z.number().gt(25, { message: 'Must be greater than 25.' }).lt(75, { message: 'Must be less than 75.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},q={class:`card flex justify-center`},J={class:`flex flex-col gap-4`};function Y(r,u,m,v,b,C){return p(),e(o,null,[l(y,f(a(r.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`Slider integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,q,[l(T,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:_(e=>[t(`div`,J,[l(S,{name:`slider`}),e.slider?.invalid?(p(),s(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(i(e.slider.error?.message),1)]),_:2},1024)):c(``,!0)]),l(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),l(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var X=u(K,[[`render`,Y]]),Z={data(){return{code:{basic:`
import Slider from '@wawjs/vue-prime/slider';
`}}}};function Q(t,n,r,i,s,c){return p(),e(o,null,[l(y,f(a(t.$attrs)),null,16),l(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ne=u(Z,[[`render`,Q]]),re={data(){return{value:50,code:{basic:`
<InputText v-model.number="value" />
<Slider v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="w-56">
            <InputText v-model.number="value" class="w-full mb-4" />
            <Slider v-model="value" class="w-full" />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 50
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div class="w-56">
            <InputText v-model.number="value" class="w-full mb-4" />
            <Slider v-model="value" class="w-full" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(50);
<\/script>
`}}}},ie={class:`card flex justify-center`},ae={class:`w-56`};function oe(n,r,i,s,c,u){return p(),e(o,null,[l(y,f(a(n.$attrs)),{default:_(()=>[...r[2]||=[t(`p`,null,`Slider is connected to an input field using two-way binding.`,-1)]]),_:1},16),t(`div`,ie,[t(`div`,ae,[l(D,{modelValue:c.value,"onUpdate:modelValue":r[0]||=e=>c.value=e,modelModifiers:{number:!0},class:`w-full mb-4`},null,8,[`modelValue`]),l(S,{modelValue:c.value,"onUpdate:modelValue":r[1]||=e=>c.value=e,class:`w-full`},null,8,[`modelValue`])])]),l(x,{code:c.code},null,8,[`code`])],64)}var se=u(re,[[`render`,oe]]),ce={data(){return{value:[20,80],code:{basic:`
<Slider v-model="value" range class="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Slider v-model="value" range class="w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [20, 80]
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Slider v-model="value" range class="w-56" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref([20, 80]);
<\/script>
`}}}},le={class:`card flex justify-center`};function ue(r,i,s,c,u,d){return p(),e(o,null,[l(y,f(a(r.$attrs)),{default:_(()=>[...i[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`range`),n(` property is present, slider provides two handles to define two values. In range mode, value should be an array instead of a single value.`)],-1)]]),_:1},16),t(`div`,le,[l(S,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,range:``,class:`w-56`},null,8,[`modelValue`])]),l(x,{code:u.code},null,8,[`code`])],64)}var de=u(ce,[[`render`,ue]]),fe={data(){return{value:20,code:{basic:`
<Slider v-model="value" :step="20" class="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Slider v-model="value" :step="20" class="w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 20
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Slider v-model="value" :step="20" class="w-56" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(20);
<\/script>
`}}}},pe={class:`card flex justify-center`};function me(r,i,s,c,u,d){return p(),e(o,null,[l(y,f(a(r.$attrs)),{default:_(()=>[...i[1]||=[t(`p`,null,[n(`Size of each movement is defined with the `),t(`i`,null,`step`),n(` property.`)],-1)]]),_:1},16),t(`div`,pe,[l(S,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,step:20,class:`w-56`},null,8,[`modelValue`])]),l(x,{code:u.code},null,8,[`code`])],64)}var he=u(fe,[[`render`,me]]),ge={data(){return{value:50,code:{basic:`
<Slider v-model="value" orientation="vertical" class="h-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Slider v-model="value" orientation="vertical" class="h-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 50
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Slider v-model="value" orientation="vertical" class="h-56" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(50);
<\/script>
`}}}},_e={class:`card flex justify-center`};function ve(r,i,s,c,u,d){return p(),e(o,null,[l(y,f(a(r.$attrs)),{default:_(()=>[...i[1]||=[t(`p`,null,[n(`Default layout of slider is `),t(`i`,null,`horizontal`),n(`, use `),t(`i`,null,`orientation`),n(` property for the alternative `),t(`i`,null,`vertical`),n(` mode.`)],-1)]]),_:1},16),t(`div`,_e,[l(S,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,orientation:`vertical`,class:`h-56`},null,8,[`modelValue`])]),l(x,{code:u.code},null,8,[`code`])],64)}var ye=u(ge,[[`render`,ve]]),be={data(){return{value:null,docs:[{data:M(`Slider`),key:`Slider`}]}}};function xe(e,t,n,r,i,a){return p(),s(N,{docs:i.docs},{default:_(()=>[l(S,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,class:`w-56`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Se=u(be,[[`render`,xe]]),Ce={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Se},{id:`pt.doc.slider`,label:`Slider PT Options`,component:O,data:M(`Slider`)}]}}},we={class:`doc-main`};function Te(n,r,i,a,s,c){return p(),e(o,null,[t(`div`,we,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Slider Pass Through`)],-1),l(v,{docs:s.docs},null,8,[`docs`])]),l(b,{docs:s.docs},null,8,[`docs`])],64)}var Ee=u(Ce,[[`render`,Te]]),De={};function $(e,r){return p(),s(y,f(a(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Oe=u(De,[[`render`,$]]),ke={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`Slider`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:j(`Slider`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`slider`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Oe}]}]}}},Ae={class:`doc-main`};function je(n,r,i,a,s,c){return p(),e(o,null,[t(`div`,Ae,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Slider Theming`)],-1),l(v,{docs:s.docs},null,8,[`docs`])]),l(b,{docs:s.docs},null,8,[`docs`])],64)}var Me=u(ke,[[`render`,je]]),Ne={data(){return{docs:[{id:`import`,label:`Import`,component:ne},{id:`basic`,label:`Basic`,component:V},{id:`forms`,label:`Forms`,component:X},{id:`input`,label:`Input`,component:se},{id:`step`,label:`Step`,component:he},{id:`range`,label:`Range`,component:de},{id:`filter`,label:`Filter`,component:G},{id:`vertical`,label:`Vertical`,component:ye},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:Ee,themingDoc:Me}}};function Pe(e,t,n,r,i,a){return p(),s(k,{title:`Vue Slider Component`,header:`Slider`,description:`Slider is a component to provide input with a drag handle.`,componentDocs:i.docs,apiDocs:[`Slider`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Fe=u(Ne,[[`render`,Pe]]);export{Fe as default};