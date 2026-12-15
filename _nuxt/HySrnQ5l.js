//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,hn as ee,jr as d,lr as f,nr as p,pn as m,t as h,yr as g}from"#entry";import{n as _,r as v,t as y}from"./B8afjFUy.js";import{t as b}from"./DOkw7HVA.js";import{t as x}from"./ClfR-WO-.js";import{c as S,d as te,f as C,n as w,p as T}from"./ax-hKbzX.js";import{t as E}from"./BtpykZoH.js";import{t as D}from"./m0HD7MtZ.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as j,t as M}from"./BVho7Rb6.js";import{t as N}from"./DPxNq1LU.js";import{t as P}from"./D16u7m1l.js";var F={data(){return{code:{basic:`
<span id="lb"></span>Options</span>
<Listbox aria-labelledby="lb" />

<Listbox aria-label="City" />
`}}}};function I(e,t,i,a,o,c){return f(),s(v,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:g(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` Value to describe the component can be provided `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. The list element has a `),n(`i`,null,`listbox`),r(` role with the `),n(`i`,null,`aria-multiselectable`),r(` attribute that sets to true when multiple selection is enabled. Each list item has an `),n(`i`,null,`option`),r(` role with `),n(`i`,null,`aria-selected`),r(` and `),n(`i`,null,`aria-disabled`),r(` as their attributes. `)],-1),t[2]||=n(`p`,null,[r(`If filtering is enabled, `),n(`i`,null,`filterInputProps`),r(` can be defined to give `),n(`i`,null,`aria-*`),r(` props to the input element. Alternatively `),n(`i`,null,`filterPlaceholder`),r(` is usually utilized by the screen readers as well.`)],-1),l(b,p({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=n(`h3`,null,`Keyboard Support`,-1),t[4]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the first selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Toggles the selected state of the focused option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the selected state of the focused option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option and toggles the selection state.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option and toggles the selection state.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`space`)]),n(`td`,null,`Selects the items between the most recently selected option and the focused option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`shift`),r(` + `),n(`i`,null,`home`)]),n(`td`,null,`Selects the focused options and all the options up to the first one.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`shift`),r(` + `),n(`i`,null,`end`)]),n(`td`,null,`Selects the focused options and all the options down to the last one.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`a`)]),n(`td`,null,`Selects all options.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`pageUp`)]),n(`td`,null,`Jumps visual focus to first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`pageDown`)]),n(`td`,null,`Jumps visual focus to last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the option whose label starts with the characters being typed.`)])])])],-1),t[5]||=n(`h3`,null,`Filter Input Keyboard Support`,-1),t[6]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character left.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character right.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next focusable element in the component. If there is none, moves focus to next element in page.`)])])])],-1)]),_:1},16)}var L=u(F,[[`render`,I]]),R={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},z={class:`card flex justify-center`};function B(e,i,s,c,u,ee){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(` Listbox is used with the `),n(`i`,null,`v-model`),r(` property for two-way value binding along with the `),n(`i`,null,`options`),r(` collection. Label and value of an option are defined with the `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` would be necessary. `)],-1)]]),_:1},16),n(`div`,z,[l(x,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.cities,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var V=u(R,[[`render`,B]]),H={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},U={class:`card flex justify-center`};function W(e,r,i,s,c,u){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[...r[1]||=[n(`p`,null,`An alternative way to highlight the selected option is displaying a checkmark instead.`,-1)]]),_:1},16),n(`div`,U,[l(x,{modelValue:c.selectedCity,"onUpdate:modelValue":r[0]||=e=>c.selectedCity=e,options:c.cities,optionLabel:`name`,checkmark:``,highlightOnSelect:!1,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(b,{code:c.code},null,8,[`code`])],64)}var G=u(H,[[`render`,W]]),K={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},q={class:`card flex justify-center`};function J(e,i,s,c,u,ee){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(`When `),n(`i`,null,`disabled`),r(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),n(`div`,q,[l(x,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,disabled:``,options:u.cities,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var Y=u(K,[[`render`,J]]),X={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Z={class:`card flex justify-center`};function Q(e,i,s,c,u,ee){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(`Listbox provides built-in filtering that is enabled by adding the `),n(`i`,null,`filter`),r(` property.`)],-1)]]),_:1},16),n(`div`,Z,[l(x,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.cities,filter:``,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var ne=u(X,[[`render`,Q]]),re={data(){return{initialValues:{city:{name:``}},resolver:T(S({city:C([S({name:te().min(1,`City is required.`)}),w().refine(e=>!1,{message:`City is required.`})])})),cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},ie={class:`card flex justify-center`},ae={class:`flex flex-col gap-1`};function oe(e,u,p,_,y,S){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[n(`p`,null,[u[1]||=r(`Listbox integrates seamlessly with the `,-1),ee(m,{to:`/forms`},{default:g(()=>[...u[0]||=[r(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=r(` library.`,-1)])]),_:1},16),n(`div`,ie,[l(E,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:g(e=>[n(`div`,ae,[l(x,{name:`city`,options:y.cities,optionLabel:`name`,fluid:``},null,8,[`options`]),e.city?.invalid?(f(),s(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:g(()=>[r(i(e.city.error?.message),1)]),_:2},1024)):c(``,!0)]),l(h,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),l(b,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var se=u(re,[[`render`,oe]]),ce={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],code:{basic:`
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
`}}}},le={class:`card flex justify-center`},ue={class:`flex items-center`},de=[`alt`];function fe(s,c,u,ee,p,m){return f(),t(o,null,[l(v,d(a(s.$attrs)),{default:g(()=>[...c[1]||=[n(`p`,null,[r(` Options can be grouped when a nested data structures is provided. To define the label of a group `),n(`i`,null,`optionGroupLabel`),r(` property is needed and also `),n(`i`,null,`optionGroupChildren`),r(` is required to define the property that refers to the children of a group. `)],-1)]]),_:1},16),n(`div`,le,[l(x,{modelValue:p.selectedCity,"onUpdate:modelValue":c[0]||=e=>p.selectedCity=e,options:p.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,class:`w-full md:w-56`,listStyle:`max-height:250px`},{optiongroup:g(t=>[n(`div`,ue,[n(`img`,{alt:t.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,de),n(`div`,null,i(t.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),l(b,{code:p.code},null,8,[`code`])],64)}var pe=u(ce,[[`render`,fe]]),me={data(){return{code:{basic:`
import Listbox from '@wawjs/vue-prime/listbox';
`}}}};function he(e,n,r,i,s,c){return f(),t(o,null,[l(v,d(a(e.$attrs)),null,16),l(b,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ge=u(me,[[`render`,he]]),_e={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},ve={class:`card flex justify-center`};function ye(e,i,s,c,u,ee){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(`Invalid state is displayed using the `),n(`i`,null,`invalid`),r(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),n(`div`,ve,[l(x,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.cities,optionLabel:`name`,invalid:u.selectedCity===null,class:`w-full md:w-56`},null,8,[`modelValue`,`options`,`invalid`])]),l(b,{code:u.code},null,8,[`code`])],64)}var be=u(_e,[[`render`,ye]]),xe={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Se={class:`card flex justify-center`};function Ce(e,i,s,c,u,ee){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(` Listbox allows choosing a single item by default, enable `),n(`i`,null,`multiple`),r(` property to choose more than one. When the optional `),n(`i`,null,`metaKeySelection`),r(` is present, behavior is changed in a way that selecting a new item requires meta key to be present. `)],-1)]]),_:1},16),n(`div`,Se,[l(x,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.cities,multiple:``,optionLabel:`name`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var we=u(xe,[[`render`,Ce]]),Te={data(){return{selectedCountry:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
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
`}}}},Ee={class:`card flex justify-center`},De={class:`flex items-center`},Oe=[`alt`];function ke(s,c,u,ee,p,m){return f(),t(o,null,[l(v,d(a(s.$attrs)),{default:g(()=>[...c[1]||=[n(`p`,null,[r(`Custom content for an option is displayed with the `),n(`i`,null,`option`),r(` slot that takes an option as a parameter. Additional available templating sections are `),n(`i`,null,`filter`),r(` and `),n(`i`,null,`optionGroup`),r(`.`)],-1)]]),_:1},16),n(`div`,Ee,[l(x,{modelValue:p.selectedCountry,"onUpdate:modelValue":c[0]||=e=>p.selectedCountry=e,options:p.countries,optionLabel:`name`,class:`w-full md:w-56`,listStyle:`max-height:250px`},{option:g(t=>[n(`div`,De,[n(`img`,{alt:t.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Oe),n(`div`,null,i(t.option.name),1)])]),_:1},8,[`modelValue`,`options`])]),l(b,{code:p.code},null,8,[`code`])],64)}var Ae=u(Te,[[`render`,ke]]),je={data(){return{selectedItem:null,items:Array.from({length:1e5},(e,t)=>({label:`Item #${t}`,value:t})),code:{basic:`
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
`}}}},Me={class:`card flex justify-center`};function Ne(e,i,s,c,u,ee){return f(),t(o,null,[l(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(` VirtualScroller is used to render a long list of options efficiently like 100K records in this demo. The configuration is done with `),n(`i`,null,`virtualScrollerOptions`),r(` property, refer to the `),n(`a`,{href:`https://webartwork.github.io/vue-prime/virtualscroller`,target:`_blank`,rel:`noopener noreferrer`},`VirtualScroller`),r(` for more information about the available options as it is used internally by Listbox. `)],-1)]]),_:1},16),n(`div`,Me,[l(x,{modelValue:u.selectedItem,"onUpdate:modelValue":i[0]||=e=>u.selectedItem=e,options:u.items,optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{itemSize:38},class:`w-full md:w-56`,listStyle:`height:250px`,striped:``},null,8,[`modelValue`,`options`])]),l(b,{code:u.code},null,8,[`code`])],64)}var Pe=u(je,[[`render`,Ne]]),Fe={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],docs:[{data:M(`Listbox`),key:`Listbox`}]}}},Ie={class:`flex items-center`},Le=[`alt`];function Re(t,r,a,o,c,u){return f(),s(N,{docs:c.docs},{default:g(()=>[l(x,{modelValue:c.selectedCity,"onUpdate:modelValue":r[0]||=e=>c.selectedCity=e,filter:``,checkmark:``,highlightOnSelect:!1,options:c.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,class:`w-full md:w-56`,listStyle:`max-height:250px`},{optiongroup:g(t=>[n(`div`,Ie,[n(`img`,{alt:t.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Le),n(`div`,null,i(t.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var ze=u(Fe,[[`render`,Re]]),Be={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ze},{id:`pt.doc.listbox`,label:`Listbox PT Options`,component:O,data:M(`Listbox`)}]}}},Ve={class:`doc-main`};function $(e,r,i,a,s,c){return f(),t(o,null,[n(`div`,Ve,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Listbox Pass Through`)],-1),l(_,{docs:s.docs},null,8,[`docs`])]),l(y,{docs:s.docs},null,8,[`docs`])],64)}var He=u(Be,[[`render`,$]]),Ue={};function We(e,t){return f(),s(v,d(a(e.$attrs)),{default:g(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ge=u(Ue,[[`render`,We]]),Ke={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`Listbox`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:j(`Listbox`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`listbox`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ge}]}]}}},qe={class:`doc-main`};function Je(e,r,i,a,s,c){return f(),t(o,null,[n(`div`,qe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Listbox Theming`)],-1),l(_,{docs:s.docs},null,8,[`docs`])]),l(y,{docs:s.docs},null,8,[`docs`])],64)}var Ye=u(Ke,[[`render`,Je]]),Xe={data(){return{docs:[{id:`import`,label:`Import`,component:ge},{id:`basic`,label:`Basic`,component:V},{id:`forms`,label:`Forms`,component:se},{id:`checkmark`,label:`Checkmark`,component:G},{id:`multiple`,label:`Multiple`,component:we},{id:`group`,label:`Group`,component:pe},{id:`filter`,label:`Filter`,component:ne},{id:`template`,label:`Template`,component:Ae},{id:`virtualscroll`,label:`Virtual Scroll`,component:Pe},{id:`invalid`,label:`Invalid`,component:be},{id:`disabled`,label:`Disabled`,component:Y},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:He,themingDoc:Ye}}};function Ze(e,t,n,r,i,a){return f(),s(k,{title:`Vue Listbox Component`,header:`Listbox`,description:`Listbox is used to select one or more values from a list of items.`,componentDocs:i.docs,apiDocs:[`Listbox`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Qe=u(Xe,[[`render`,Ze]]);export{Qe as default};