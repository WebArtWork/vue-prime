import{Ft as e,Nt as t,Pt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./Bu2I9Izl.js";import{t as g}from"./DZuPBnNS.js";import{t as _}from"./NsQ0n4af.js";import{t as v}from"./KTRo5KmS.js";import{t as y}from"./BDNMzG2s.js";import{t as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as te}from"./TVEjftwL.js";import{c as j,p as M,s as N}from"./BGOawyKp.js";var P={data(){return{code:{basic:`
<span id="label_number">Number</span>
<Slider aria-labelledby="label_number" />

<Slider aria-label="Number" />
`}}}};function F(e,t,n,o,c,l){let f=E,m=S;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` Slider element component uses `),u(`i`,null,`slider`),d(` role on the handle in addition to the `),u(`i`,null,`aria-orientation`),d(`, `),u(`i`,null,`aria-valuemin`),d(`, `),u(`i`,null,`aria-valuemax`),d(` and `),u(`i`,null,`aria-valuenow`),d(` attributes. Value to describe the component can be defined using `),u(`i`,null,`aria-labelledby`),d(` and `),u(`i`,null,`aria-label`),d(` props. `)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=u(`h3`,null,`Keyboard Support`,-1),t[3]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the slider.`)]),u(`tr`,null,[u(`td`,null,[u(`span`,{class:`inline-flex flex-col`},[u(`i`,{class:`mb-1`},`left arrow`),u(`i`,null,`up arrow`)])]),u(`td`,null,`Decrements the value.`)]),u(`tr`,null,[u(`td`,null,[u(`span`,{class:`inline-flex flex-col`},[u(`i`,{class:`mb-1`},`right arrow`),u(`i`,null,`down arrow`)])]),u(`td`,null,`Increments the value.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Set the minimum value.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Set the maximum value.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`page up`)]),u(`td`,null,`Increments the value by 10 steps.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`page down`)]),u(`td`,null,`Decrements the value by 10 steps.`)])])])],-1)]),_:1},16)}var I=y(P,[[`render`,F]]),L={data(){return{value:null,code:{basic:`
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
`}}}},R={class:`card flex justify-center`};function z(e,n,a,o,s,m){let h=S,g=v,_=E;return i(),c(l,null,[p(h,t(f(e.$attrs)),{default:r(()=>[...n[1]||=[u(`p`,null,[d(`Slider is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding.`)],-1)]]),_:1},16),u(`div`,R,[p(g,{modelValue:s.value,"onUpdate:modelValue":n[0]||=e=>s.value=e,class:`w-56`},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var B=y(L,[[`render`,z]]),V={data(){return{filter:0,filterValues:[100,100,0],filterOptions:[{label:`Contrast`,value:0},{label:`Brightness`,value:1},{label:`Sepia`,value:2}],code:{basic:`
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
`}}},computed:{filterStyle(){return{filter:`contrast(${this.filterValues[0]}%) brightness(${this.filterValues[1]}%) sepia(${this.filterValues[2]}%)`}}}},H={class:`card flex flex-col items-center justify-center`};function U(e,a,o,s,d,m){let h=S,g=_,y=v,b=E;return i(),c(l,null,[p(h,t(f(e.$attrs)),{default:r(()=>[...a[2]||=[u(`p`,null,`Image filter implementation using multiple sliders.`,-1)]]),_:1},16),u(`div`,H,[u(`img`,{alt:`user header`,class:`w-full md:w-80 rounded mb-6`,src:`https://primefaces.org/cdn/primevue/images/card-vue.jpg`,style:n(m.filterStyle)},null,4),p(g,{modelValue:d.filter,"onUpdate:modelValue":a[0]||=e=>d.filter=e,options:d.filterOptions,optionLabel:`label`,optionValue:`value`,class:`mb-4`},null,8,[`modelValue`,`options`]),p(y,{modelValue:d.filterValues[d.filter],"onUpdate:modelValue":a[1]||=e=>d.filterValues[d.filter]=e,class:`w-56`,min:0,max:200},null,8,[`modelValue`])]),p(b,{code:d.code},null,8,[`code`])],64)}var W=y(V,[[`render`,U]]),G={data(){return{initialValues:{slider:0},resolver:M(j({slider:N().gt(25,{message:`Must be greater than 25.`}).lt(75,{message:`Must be less than 75.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},K={class:`card flex justify-center`},q={class:`flex flex-col gap-4`};function J(n,s,h,_,y,x){let C=m,w=S,T=v,D=g,O=b,k=te,A=E;return i(),c(l,null,[p(w,t(f(n.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`Slider integrates seamlessly with the `,-1),p(C,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,K,[p(k,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:x.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:r(t=>[u(`div`,q,[p(T,{name:`slider`}),t.slider?.invalid?(i(),a(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.slider.error?.message),1)]),_:2},1024)):o(``,!0)]),p(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(A,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Y=y(G,[[`render`,J]]),X={data(){return{code:{basic:`
import Slider from '@wawjs/vue-prime/slider';
`}}}};function Z(e,n,r,a,o,s){let u=S,d=E;return i(),c(l,null,[p(u,t(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Q=y(X,[[`render`,Z]]),ne={data(){return{value:50,code:{basic:`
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
`}}}},re={class:`card flex justify-center`},ie={class:`w-56`};function ae(e,n,a,o,s,d){let m=S,g=h,_=v,y=E;return i(),c(l,null,[p(m,t(f(e.$attrs)),{default:r(()=>[...n[2]||=[u(`p`,null,`Slider is connected to an input field using two-way binding.`,-1)]]),_:1},16),u(`div`,re,[u(`div`,ie,[p(g,{modelValue:s.value,"onUpdate:modelValue":n[0]||=e=>s.value=e,modelModifiers:{number:!0},class:`w-full mb-4`},null,8,[`modelValue`]),p(_,{modelValue:s.value,"onUpdate:modelValue":n[1]||=e=>s.value=e,class:`w-full`},null,8,[`modelValue`])])]),p(y,{code:s.code},null,8,[`code`])],64)}var oe=y(ne,[[`render`,ae]]),se={data(){return{value:[20,80],code:{basic:`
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
`}}}},ce={class:`card flex justify-center`};function le(e,n,a,o,s,m){let h=S,g=v,_=E;return i(),c(l,null,[p(h,t(f(e.$attrs)),{default:r(()=>[...n[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`range`),d(` property is present, slider provides two handles to define two values. In range mode, value should be an array instead of a single value.`)],-1)]]),_:1},16),u(`div`,ce,[p(g,{modelValue:s.value,"onUpdate:modelValue":n[0]||=e=>s.value=e,range:``,class:`w-56`},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var ue=y(se,[[`render`,le]]),de={data(){return{value:20,code:{basic:`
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
`}}}},fe={class:`card flex justify-center`};function pe(e,n,a,o,s,m){let h=S,g=v,_=E;return i(),c(l,null,[p(h,t(f(e.$attrs)),{default:r(()=>[...n[1]||=[u(`p`,null,[d(`Size of each movement is defined with the `),u(`i`,null,`step`),d(` property.`)],-1)]]),_:1},16),u(`div`,fe,[p(g,{modelValue:s.value,"onUpdate:modelValue":n[0]||=e=>s.value=e,step:20,class:`w-56`},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var me=y(de,[[`render`,pe]]),he={data(){return{value:50,code:{basic:`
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
`}}}},ge={class:`card flex justify-center`};function _e(e,n,a,o,s,m){let h=S,g=v,_=E;return i(),c(l,null,[p(h,t(f(e.$attrs)),{default:r(()=>[...n[1]||=[u(`p`,null,[d(`Default layout of slider is `),u(`i`,null,`horizontal`),d(`, use `),u(`i`,null,`orientation`),d(` property for the alternative `),u(`i`,null,`vertical`),d(` mode.`)],-1)]]),_:1},16),u(`div`,ge,[p(g,{modelValue:s.value,"onUpdate:modelValue":n[0]||=e=>s.value=e,orientation:`vertical`,class:`h-56`},null,8,[`modelValue`])]),p(_,{code:s.code},null,8,[`code`])],64)}var ve=y(he,[[`render`,_e]]),ye={data(){return{value:null,docs:[{data:k(`Slider`),key:`Slider`}]}}};function be(e,t,n,o,s,c){let l=v,u=A;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,class:`w-56`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var xe=y(ye,[[`render`,be]]),Se={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:xe},{id:`pt.doc.slider`,label:`Slider PT Options`,component:w,data:k(`Slider`)}]}}},Ce={class:`doc-main`};function we(e,t,n,r,a,o){let s=x,d=C;return i(),c(l,null,[u(`div`,Ce,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Slider Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Te=y(Se,[[`render`,we]]),Ee={};function De(e,n){let o=S;return i(),a(o,t(f(e.$attrs)),{default:r(()=>[...n[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=y(Ee,[[`render`,De]]),Oe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`Slider`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`Slider`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`slider`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ke={class:`doc-main`};function Ae(e,t,n,r,a,o){let s=x,d=C;return i(),c(l,null,[u(`div`,ke,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Slider Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var je=y(Oe,[[`render`,Ae]]),Me={data(){return{docs:[{id:`import`,label:`Import`,component:Q},{id:`basic`,label:`Basic`,component:B},{id:`forms`,label:`Forms`,component:Y},{id:`input`,label:`Input`,component:oe},{id:`step`,label:`Step`,component:me},{id:`range`,label:`Range`,component:ue},{id:`filter`,label:`Filter`,component:W},{id:`vertical`,label:`Vertical`,component:ve},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:Te,themingDoc:je}}};function Ne(e,t,n,r,o,s){let c=T;return i(),a(c,{title:`Vue Slider Component`,header:`Slider`,description:`Slider is a component to provide input with a drag handle.`,componentDocs:o.docs,apiDocs:[`Slider`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Pe=y(Me,[[`render`,Ne]]);export{Pe as default};