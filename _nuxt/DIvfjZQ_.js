import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./DUTHdjLr.js";import{t as g}from"./DZuPBnNS.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"#entry";import{n as y,r as b,t as x}from"./YJ0vMrr-.js";import{n as S,t as C}from"./UnDkH7mC.js";import{t as w}from"./DL-XYGXz.js";import{n as T,r as E,t as D}from"./Dnb0vtka.js";import{t as O}from"./CIbnC4CV.js";import{t as k}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as A,d as te,f as j,n as M,p as N}from"./BGOawyKp.js";var P={data(){return{code:{basic:`
<span id="lb"></span>Options</span>
<Listbox aria-labelledby="lb" />

<Listbox aria-label="City" />
`}}}};function F(e,t,n,o,c,l){let f=w,m=b;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` Value to describe the component can be provided `),u(`i`,null,`aria-labelledby`),d(` or `),u(`i`,null,`aria-label`),d(` props. The list element has a `),u(`i`,null,`listbox`),d(` role with the `),u(`i`,null,`aria-multiselectable`),d(` attribute that sets to true when multiple selection is enabled. Each list item has an `),u(`i`,null,`option`),d(` role with `),u(`i`,null,`aria-selected`),d(` and `),u(`i`,null,`aria-disabled`),d(` as their attributes. `)],-1),t[2]||=u(`p`,null,[d(`If filtering is enabled, `),u(`i`,null,`filterInputProps`),d(` can be defined to give `),u(`i`,null,`aria-*`),d(` props to the input element. Alternatively `),u(`i`,null,`filterPlaceholder`),d(` is usually utilized by the screen readers as well.`)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=u(`h3`,null,`Keyboard Support`,-1),t[4]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the first selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Toggles the selected state of the focused option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Toggles the selected state of the focused option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option and toggles the selection state.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option and toggles the selection state.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`space`)]),u(`td`,null,`Selects the items between the most recently selected option and the focused option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`shift`),d(` + `),u(`i`,null,`home`)]),u(`td`,null,`Selects the focused options and all the options up to the first one.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`shift`),d(` + `),u(`i`,null,`end`)]),u(`td`,null,`Selects the focused options and all the options down to the last one.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`a`)]),u(`td`,null,`Selects all options.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageUp`)]),u(`td`,null,`Jumps visual focus to first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageDown`)]),u(`td`,null,`Jumps visual focus to last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Moves focus to the option whose label starts with the characters being typed.`)])])])],-1),t[5]||=u(`h3`,null,`Filter Input Keyboard Support`,-1),t[6]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character left.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character right.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next focusable element in the component. If there is none, moves focus to next element in page.`)])])])],-1)]),_:1},16)}var I=_(P,[[`render`,F]]),L={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Listbox v-model="selectedCity" :options="cities" optionLabel="name" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},R={class:`card flex justify-center`};function z(e,t,a,o,s,m){let g=b,_=h,v=w;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` Listbox is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding along with the `),u(`i`,null,`options`),d(` collection. Label and value of an option are defined with the `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` would be necessary. `)],-1)]]),_:1},16),u(`div`,R,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var B=_(L,[[`render`,z]]),V={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Listbox v-model="selectedCity" :options="cities" optionLabel="name" checkmark :highlightOnSelect="false" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" optionLabel="name" checkmark :highlightOnSelect="false" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" optionLabel="name" checkmark :highlightOnSelect="false" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},H={class:`card flex justify-center`};function U(e,t,a,o,s,d){let m=b,g=h,_=w;return i(),c(l,null,[p(m,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,`An alternative way to highlight the selected option is displaying a checkmark instead.`,-1)]]),_:1},16),u(`div`,H,[p(g,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,optionLabel:`name`,checkmark:``,highlightOnSelect:!1,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var W=_(V,[[`render`,U]]),G={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Listbox v-model="selectedCity" disabled :options="cities" optionLabel="name" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" disabled :options="cities" optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" disabled :options="cities" optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},K={class:`card flex justify-center`};function q(e,t,a,o,s,m){let g=b,_=h,v=w;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,K,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,disabled:``,options:s.cities,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var J=_(G,[[`render`,q]]),Y={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Listbox v-model="selectedCity" :options="cities" filter optionLabel="name" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" filter optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" filter optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},X={class:`card flex justify-center`};function Z(e,t,a,o,s,m){let g=b,_=h,v=w;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Listbox provides built-in filtering that is enabled by adding the `),u(`i`,null,`filter`),d(` property.`)],-1)]]),_:1},16),u(`div`,X,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,filter:``,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Q=_(Y,[[`render`,Z]]),ne={data(){return{initialValues:{city:{name:``}},resolver:N(A({city:j([A({name:te().min(1,`City is required.`)}),M().refine(e=>!1,{message:`City is required.`})])})),cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
    <div class="flex flex-col gap-1">
        <Listbox name="city" :options="cities" optionLabel="name" fluid />
        <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-1">
                <Listbox name="city" :options="cities" optionLabel="name" fluid />
                <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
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
                city: { name: '' }
            },
            resolver: zodResolver(
                z.object({
                    city: z.union([
                        z.object({
                            name: z.string().min(1, 'City is required.')
                        }),
                        z.any().refine((val) => false, { message: 'City is required.' })
                    ])
                })
            ),
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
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
            <div class="flex flex-col gap-1">
                <Listbox name="city" :options="cities" optionLabel="name" fluid />
                <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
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
    city: { name: '' }
});
const resolver = ref(zodResolver(
    z.object({
        city: z.union([
            z.object({
                name: z.string().min(1, 'City is required.')
            }),
            z.any().refine((val) => false, { message: 'City is required.' })
        ])
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},re={class:`card flex justify-center`},ie={class:`flex flex-col gap-1`};function ae(t,s,_,y,x,S){let C=m,T=b,E=h,D=g,O=v,k=ee,A=w;return i(),c(l,null,[p(T,n(f(t.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`Listbox integrates seamlessly with the `,-1),p(C,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,re,[p(k,{resolver:x.resolver,initialValues:x.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:r(t=>[u(`div`,ie,[p(E,{name:`city`,options:x.cities,optionLabel:`name`,fluid:``},null,8,[`options`]),t.city?.invalid?(i(),a(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.city.error?.message),1)]),_:2},1024)):o(``,!0)]),p(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(A,{code:x.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var oe=_(ne,[[`render`,ae]]),se={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],code:{basic:`
<Listbox v-model="selectedCity" :options="groupedCities" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" class="w-full md:w-56" listStyle="max-height:250px">
    <template #optiongroup="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
            <div>{{ slotProps.option.label }}</div>
        </div>
    </template>
</Listbox>
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="groupedCities" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" class="w-full md:w-56" listStyle="max-height:250px">
            <template #optiongroup="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </Listbox>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            groupedCities: [
                {
                    label: 'Germany',
                    code: 'DE',
                    items: [
                        { label: 'Berlin', value: 'Berlin' },
                        { label: 'Frankfurt', value: 'Frankfurt' },
                        { label: 'Hamburg', value: 'Hamburg' },
                        { label: 'Munich', value: 'Munich' }
                    ]
                },
                {
                    label: 'USA',
                    code: 'US',
                    items: [
                        { label: 'Chicago', value: 'Chicago' },
                        { label: 'Los Angeles', value: 'Los Angeles' },
                        { label: 'New York', value: 'New York' },
                        { label: 'San Francisco', value: 'San Francisco' }
                    ]
                },
                {
                    label: 'Japan',
                    code: 'JP',
                    items: [
                        { label: 'Kyoto', value: 'Kyoto' },
                        { label: 'Osaka', value: 'Osaka' },
                        { label: 'Tokyo', value: 'Tokyo' },
                        { label: 'Yokohama', value: 'Yokohama' }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="groupedCities" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" class="w-full md:w-56" listStyle="max-height:250px">
            <template #optiongroup="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </Listbox>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const groupedCities = ref([
    {
        label: 'Germany',
        code: 'DE',
        items: [
            { label: 'Berlin', value: 'Berlin' },
            { label: 'Frankfurt', value: 'Frankfurt' },
            { label: 'Hamburg', value: 'Hamburg' },
            { label: 'Munich', value: 'Munich' }
        ]
    },
    {
        label: 'USA',
        code: 'US',
        items: [
            { label: 'Chicago', value: 'Chicago' },
            { label: 'Los Angeles', value: 'Los Angeles' },
            { label: 'New York', value: 'New York' },
            { label: 'San Francisco', value: 'San Francisco' }
        ]
    },
    {
        label: 'Japan',
        code: 'JP',
        items: [
            { label: 'Kyoto', value: 'Kyoto' },
            { label: 'Osaka', value: 'Osaka' },
            { label: 'Tokyo', value: 'Tokyo' },
            { label: 'Yokohama', value: 'Yokohama' }
        ]
    }
]);
<\/script>
`}}}},ce={class:`card flex justify-center`},le={class:`flex items-center`},ue=[`alt`];function de(a,o,s,m,g,_){let v=b,y=h,x=w;return i(),c(l,null,[p(v,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,[d(` Options can be grouped when a nested data structures is provided. To define the label of a group `),u(`i`,null,`optionGroupLabel`),d(` property is needed and also `),u(`i`,null,`optionGroupChildren`),d(` is required to define the property that refers to the children of a group. `)],-1)]]),_:1},16),u(`div`,ce,[p(y,{modelValue:g.selectedCity,"onUpdate:modelValue":o[0]||=e=>g.selectedCity=e,options:g.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,class:`w-full md:w-56`,listStyle:`max-height:250px`},{optiongroup:r(n=>[u(`div`,le,[u(`img`,{alt:n.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,ue),u(`div`,null,e(n.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),p(x,{code:g.code},null,8,[`code`])],64)}var fe=_(se,[[`render`,de]]),pe={data(){return{code:{basic:`
import Listbox from '@wawjs/vue-prime/listbox';
`}}}};function me(e,t,r,a,o,s){let u=b,d=w;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var he=_(pe,[[`render`,me]]),ge={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Listbox v-model="selectedCity" :options="cities" optionLabel="name" :invalid="selectedCity === null"  class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" optionLabel="name" :invalid="selectedCity === null"  class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" optionLabel="name" :invalid="selectedCity === null"  class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},_e={class:`card flex justify-center`};function ve(e,t,a,o,s,m){let g=b,_=h,v=w;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,_e,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,optionLabel:`name`,invalid:s.selectedCity===null,class:`w-full md:w-56`},null,8,[`modelValue`,`options`,`invalid`])]),p(v,{code:s.code},null,8,[`code`])],64)}var ye=_(ge,[[`render`,ve]]),be={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Listbox v-model="selectedCity" :options="cities" multiple optionLabel="name" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" multiple optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCity" :options="cities" multiple optionLabel="name" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},xe={class:`card flex justify-center`};function Se(e,t,a,o,s,m){let g=b,_=h,v=w;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` Listbox allows choosing a single item by default, enable `),u(`i`,null,`multiple`),d(` property to choose more than one. When the optional `),u(`i`,null,`metaKeySelection`),d(` is present, behavior is changed in a way that selecting a new item requires meta key to be present. `)],-1)]]),_:1},16),u(`div`,xe,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,multiple:``,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Ce=_(be,[[`render`,Se]]),we={data(){return{selectedCountry:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
<Listbox v-model="selectedCountry" :options="countries" optionLabel="name" class="w-full md:w-56" listStyle="max-height:250px">
    <template #option="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
            <div>{{ slotProps.option.name }}</div>
        </div>
    </template>
</Listbox>
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCountry" :options="countries" optionLabel="name" class="w-full md:w-56" listStyle="max-height:250px">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
        </Listbox>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCountry: null,
            countries: [
                { name: 'Australia', code: 'AU' },
                { name: 'Brazil', code: 'BR' },
                { name: 'China', code: 'CN' },
                { name: 'Egypt', code: 'EG' },
                { name: 'France', code: 'FR' },
                { name: 'Germany', code: 'DE' },
                { name: 'India', code: 'IN' },
                { name: 'Japan', code: 'JP' },
                { name: 'Spain', code: 'ES' },
                { name: 'United States', code: 'US' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedCountry" :options="countries" optionLabel="name" class="w-full md:w-56" listStyle="max-height:250px">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
        </Listbox>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCountry = ref();
const countries = ref([
    { name: 'Australia', code: 'AU' },
    { name: 'Brazil', code: 'BR' },
    { name: 'China', code: 'CN' },
    { name: 'Egypt', code: 'EG' },
    { name: 'France', code: 'FR' },
    { name: 'Germany', code: 'DE' },
    { name: 'India', code: 'IN' },
    { name: 'Japan', code: 'JP' },
    { name: 'Spain', code: 'ES' },
    { name: 'United States', code: 'US' }
]);
<\/script>
`}}}},Te={class:`card flex justify-center`},Ee={class:`flex items-center`},De=[`alt`];function Oe(a,o,s,m,g,_){let v=b,y=h,x=w;return i(),c(l,null,[p(v,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,[d(`Custom content for an option is displayed with the `),u(`i`,null,`option`),d(` slot that takes an option as a parameter. Additional available templating sections are `),u(`i`,null,`filter`),d(` and `),u(`i`,null,`optionGroup`),d(`.`)],-1)]]),_:1},16),u(`div`,Te,[p(y,{modelValue:g.selectedCountry,"onUpdate:modelValue":o[0]||=e=>g.selectedCountry=e,options:g.countries,optionLabel:`name`,class:`w-full md:w-56`,listStyle:`max-height:250px`},{option:r(n=>[u(`div`,Ee,[u(`img`,{alt:n.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,De),u(`div`,null,e(n.option.name),1)])]),_:1},8,[`modelValue`,`options`])]),p(x,{code:g.code},null,8,[`code`])],64)}var ke=_(we,[[`render`,Oe]]),Ae={data(){return{selectedItem:null,items:Array.from({length:1e5},(e,t)=>({label:`Item #${t}`,value:t})),code:{basic:`
<Listbox v-model="selectedItem" :options="items" optionLabel="label" optionValue="value"
    :virtualScrollerOptions="{ itemSize: 38 }" class="w-full md:w-56" listStyle="height:250px" striped />
`,options:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedItem" :options="items" optionLabel="label" optionValue="value"
            :virtualScrollerOptions="{ itemSize: 38 }" class="w-full md:w-56" listStyle="height:250px" striped />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedItem: null,
            items: Array.from({ length: 100000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i }))
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Listbox v-model="selectedItem" :options="items" optionLabel="label" optionValue="value"
            :virtualScrollerOptions="{ itemSize: 38 }" class="w-full md:w-56" listStyle="height:250px" striped />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedItem = ref();
const items = ref(Array.from({ length: 100000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i })));
<\/script>
`}}}},je={class:`card flex justify-center`};function Me(e,t,a,o,s,m){let g=b,_=h,v=w;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` VirtualScroller is used to render a long list of options efficiently like 100K records in this demo. The configuration is done with `),u(`i`,null,`virtualScrollerOptions`),d(` property, refer to the `),u(`a`,{href:`https://webartwork.github.io/vue-prime/virtualscroller`,target:`_blank`,rel:`noopener noreferrer`},`VirtualScroller`),d(` for more information about the available options as it is used internally by Listbox. `)],-1)]]),_:1},16),u(`div`,je,[p(_,{modelValue:s.selectedItem,"onUpdate:modelValue":t[0]||=e=>s.selectedItem=e,options:s.items,optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{itemSize:38},class:`w-full md:w-56`,listStyle:`height:250px`,striped:``},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Ne=_(Ae,[[`render`,Me]]),Pe={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],docs:[{data:D(`Listbox`),key:`Listbox`}]}}},Fe={class:`flex items-center`},Ie=[`alt`];function Le(n,o,s,c,l,d){let f=h,m=O;return i(),a(m,{docs:l.docs},{default:r(()=>[p(f,{modelValue:l.selectedCity,"onUpdate:modelValue":o[0]||=e=>l.selectedCity=e,filter:``,checkmark:``,highlightOnSelect:!1,options:l.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,class:`w-full md:w-56`,listStyle:`max-height:250px`},{optiongroup:r(n=>[u(`div`,Fe,[u(`img`,{alt:n.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Ie),u(`div`,null,e(n.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var Re=_(Pe,[[`render`,Le]]),ze={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Re},{id:`pt.doc.listbox`,label:`Listbox PT Options`,component:S,data:D(`Listbox`)}]}}},Be={class:`doc-main`};function Ve(e,t,n,r,a,o){let s=y,d=x;return i(),c(l,null,[u(`div`,Be,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Listbox Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var $=_(ze,[[`render`,Ve]]),He={};function Ue(e,t){let o=b;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var We=_(He,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`Listbox`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:E(`Listbox`)},{id:`theming.preset`,label:`Built-in Presets`,component:k,data:`listbox`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:We}]}]}}},Ke={class:`doc-main`};function qe(e,t,n,r,a,o){let s=y,d=x;return i(),c(l,null,[u(`div`,Ke,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Listbox Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Je=_(Ge,[[`render`,qe]]),Ye={data(){return{docs:[{id:`import`,label:`Import`,component:he},{id:`basic`,label:`Basic`,component:B},{id:`forms`,label:`Forms`,component:oe},{id:`checkmark`,label:`Checkmark`,component:W},{id:`multiple`,label:`Multiple`,component:Ce},{id:`group`,label:`Group`,component:fe},{id:`filter`,label:`Filter`,component:Q},{id:`template`,label:`Template`,component:ke},{id:`virtualscroll`,label:`Virtual Scroll`,component:Ne},{id:`invalid`,label:`Invalid`,component:ye},{id:`disabled`,label:`Disabled`,component:J},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:$,themingDoc:Je}}};function Xe(e,t,n,r,o,s){let c=C;return i(),a(c,{title:`Vue Listbox Component`,header:`Listbox`,description:`Listbox is used to select one or more values from a list of items.`,componentDocs:o.docs,apiDocs:[`Listbox`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ze=_(Ye,[[`render`,Xe]]);export{Ze as default};