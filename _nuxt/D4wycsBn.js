//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,h as c,jr as l,lr as u,nr as d,t as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./Bn-FQCWB.js";import{t as v}from"./wilX9Ghv.js";import{t as y}from"./CedwN2Mo.js";import{t as b}from"./CMcMFhnp.js";import{t as x}from"./Djgj69vt.js";import{t as S}from"./DOkw7HVA.js";import{t as ee}from"./CRQmm7mk.js";import{t as C}from"./YmMM6kjk.js";import{t as w}from"./C9K21Teq.js";import{t as T}from"./C3vrpcXY.js";import{t as E}from"./7Xmd6W4m.js";import{r as D,t as O}from"./CX0eGGVu.js";import{n as k,r as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={};function F(e,n){return u(),a(h,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...n[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,`InputGroup and InputGroupAddon do not require any roles and attributes.`,-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var I=s(P,[[`render`,F]]),L={data(){return{text1:null,text2:null,number:null,selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<InputGroup>
    <InputGroupAddon>
        <i class="pi pi-user"></i>
    </InputGroupAddon>
    <InputText v-model="text1" placeholder="Username" />
</InputGroup>

<InputGroup>
    <InputGroupAddon>$</InputGroupAddon>
    <InputNumber v-model="number" placeholder="Price" />
    <InputGroupAddon>.00</InputGroupAddon>
</InputGroup>

<InputGroup>
    <InputGroupAddon>www</InputGroupAddon>
    <InputText v-model="text2" placeholder="Website" />
</InputGroup>

<InputGroup>
    <InputGroupAddon>
        <i class="pi pi-map"></i>
    </InputGroupAddon>
    <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="City" />
</InputGroup>
`,options:`
<template>
    <div class="card grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputGroup>
            <InputGroupAddon>
                <i class="pi pi-user"></i>
            </InputGroupAddon>
            <InputText v-model="text1" placeholder="Username" />
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>$</InputGroupAddon>
            <InputNumber v-model="number" placeholder="Price" />
            <InputGroupAddon>.00</InputGroupAddon>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>www</InputGroupAddon>
            <InputText v-model="text2" placeholder="Website" />
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>
                <i class="pi pi-map"></i>
            </InputGroupAddon>
            <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="City" />
        </InputGroup>
    </div>
</template>

<script>
export default {
    data() {
        return {
            text1: null,
            text2: null,
            number: null,
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputGroup>
            <InputGroupAddon>
                <i class="pi pi-user"></i>
            </InputGroupAddon>
            <InputText v-model="text1" placeholder="Username" />
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>$</InputGroupAddon>
            <InputNumber v-model="number" placeholder="Price" />
            <InputGroupAddon>.00</InputGroupAddon>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>www</InputGroupAddon>
            <InputText v-model="text2" placeholder="Website" />
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>
                <i class="pi pi-map"></i>
            </InputGroupAddon>
            <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="City" />
        </InputGroup>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const text1 = ref(null);
const text2 = ref(null);
const number = ref(null);
const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},R={class:`card grid grid-cols-1 md:grid-cols-2 gap-4`};function z(a,s,c,d,f,m){return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[...s[4]||=[t(`p`,null,[n(`A group is created by wrapping the input and add-ons with the `),t(`i`,null,`InputGroup`),n(` component. Each add-on element is defined as a child of `),t(`i`,null,`InputGroupAddon`),n(` component.`)],-1)]]),_:1},16),t(`div`,R,[o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...s[5]||=[t(`i`,{class:`pi pi-user`},null,-1)]]),_:1}),o(y,{modelValue:f.text1,"onUpdate:modelValue":s[0]||=e=>f.text1=e,placeholder:`Username`},null,8,[`modelValue`])]),_:1}),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...s[6]||=[n(`$`,-1)]]),_:1}),o(b,{modelValue:f.number,"onUpdate:modelValue":s[1]||=e=>f.number=e,placeholder:`Price`},null,8,[`modelValue`]),o(v,null,{default:p(()=>[...s[7]||=[n(`.00`,-1)]]),_:1})]),_:1}),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...s[8]||=[n(`www`,-1)]]),_:1}),o(y,{modelValue:f.text2,"onUpdate:modelValue":s[2]||=e=>f.text2=e,placeholder:`Website`},null,8,[`modelValue`])]),_:1}),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...s[9]||=[t(`i`,{class:`pi pi-map`},null,-1)]]),_:1}),o(x,{modelValue:f.selectedCity,"onUpdate:modelValue":s[3]||=e=>f.selectedCity=e,options:f.cities,optionLabel:`name`,placeholder:`City`},null,8,[`modelValue`,`options`])]),_:1})]),o(S,{code:f.code},null,8,[`code`])],64)}var B=s(L,[[`render`,z]]),V={data(){return{items:[{label:`Web Search`},{label:`AI Assistant`},{label:`History`}],code:{basic:`
<InputGroup>
    <Button label="Search" />
    <InputText placeholder="Keyword" />
</InputGroup>

<InputGroup>
    <InputText placeholder="Keyword" />
    <InputGroupAddon>
        <Button icon="pi pi-search" severity="secondary" variant="text" @click="toggle" />
    </InputGroupAddon>
</InputGroup>
<Menu ref="menu" :model="items" popup class="!min-w-fit" />

<InputGroup>
    <InputGroupAddon>
        <Button icon="pi pi-check" severity="secondary" />
    </InputGroupAddon>
    <InputText placeholder="Vote" />
    <InputGroupAddon>
        <Button icon="pi pi-times" severity="secondary" />
    </InputGroupAddon>
</InputGroup>
`,options:`
<template>
    <div class="card flex flex-col md:flex-row gap-4">
        <InputGroup>
            <Button label="Search" />
            <InputText placeholder="Keyword" />
        </InputGroup>

        <InputGroup>
            <InputText placeholder="Keyword" />
            <InputGroupAddon>
                <Button icon="pi pi-search" severity="secondary" variant="text" @click="toggle" />
            </InputGroupAddon>
        </InputGroup>
        <Menu ref="menu" :model="items" popup class="!min-w-fit" />

        <InputGroup>
            <InputGroupAddon>
                <Button icon="pi pi-check" severity="secondary" />
            </InputGroupAddon>
            <InputText placeholder="Vote" />
            <InputGroupAddon>
                <Button icon="pi pi-times" severity="secondary" />
            </InputGroupAddon>
        </InputGroup>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [{ label: 'Web Search' }, { label: 'AI Assistant' }, { label: 'History' }],
        };
    },
    methods: {
        toggle(event) {
            this.$refs.menu.toggle(event);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col md:flex-row gap-4">
        <InputGroup>
            <Button label="Search" />
            <InputText placeholder="Keyword" />
        </InputGroup>

        <InputGroup>
            <InputText placeholder="Keyword" />
            <InputGroupAddon>
                <Button icon="pi pi-search" severity="secondary" variant="text" @click="toggle" />
            </InputGroupAddon>
        </InputGroup>
        <Menu ref="menu" :model="items" popup class="!min-w-fit" />

        <InputGroup>
            <InputGroupAddon>
                <Button icon="pi pi-check" severity="secondary" />
            </InputGroupAddon>
            <InputText placeholder="Vote" />
            <InputGroupAddon>
                <Button icon="pi pi-times" severity="secondary" />
            </InputGroupAddon>
        </InputGroup>
    </div>
</template>

<script setup>
import { ref } from "vue";

const menu = ref();
const items = ref([{ label: 'Web Search' }, { label: 'AI Assistant' }, { label: 'History' }]);

const toggle = (event) => {
    menu.value.toggle(event);
};
<\/script>
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)}}},H={class:`card flex flex-col md:flex-row gap-4`};function U(n,a,s,c,d,m){return u(),e(i,null,[o(h,l(r(n.$attrs)),{default:p(()=>[...a[0]||=[t(`p`,null,`Buttons can be placed at either side of an input element.`,-1)]]),_:1},16),t(`div`,H,[o(_,null,{default:p(()=>[o(f,{label:`Search`}),o(y,{placeholder:`Keyword`})]),_:1}),o(_,null,{default:p(()=>[o(y,{placeholder:`Keyword`}),o(v,null,{default:p(()=>[o(f,{icon:`pi pi-search`,severity:`secondary`,variant:`text`,onClick:m.toggle},null,8,[`onClick`])]),_:1})]),_:1}),o(ee,{ref:`menu`,model:d.items,popup:``,class:`!min-w-fit`},null,8,[`model`]),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[o(f,{icon:`pi pi-check`,severity:`secondary`})]),_:1}),o(y,{placeholder:`Vote`}),o(v,null,{default:p(()=>[o(f,{icon:`pi pi-times`,severity:`secondary`})]),_:1})]),_:1})]),o(S,{code:d.code},null,8,[`code`])],64)}var W=s(V,[[`render`,U]]),G={data(){return{checked1:!1,checked2:!1,radioValue1:``,radioValue2:``,code:{basic:`
<InputGroup>
    <InputText placeholder="Price" />
    <InputGroupAddon>
        <RadioButton v-model="radioValue1" name="rb1" value="rb1" />
    </InputGroupAddon>
</InputGroup>

<InputGroup>
    <InputGroupAddon>
        <Checkbox v-model="checked1" :binary="true" />
    </InputGroupAddon>
    <InputText placeholder="Username" />
</InputGroup>

<InputGroup>
    <InputGroupAddon>
        <Checkbox v-model="checked2" :binary="true" />
    </InputGroupAddon>
    <InputText placeholder="Website" />
    <InputGroupAddon>
        <RadioButton v-model="radioValue2" name="rb2" value="rb2" />
    </InputGroupAddon>
</InputGroup>
`,options:`
<template>
    <div class="card flex flex-col md:flex-row gap-4">
        <InputGroup>
            <InputText placeholder="Price" />
            <InputGroupAddon>
                <RadioButton v-model="radioValue1" name="rb1" value="rb1" />
            </InputGroupAddon>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>
                <Checkbox v-model="checked1" :binary="true" />
            </InputGroupAddon>
            <InputText placeholder="Username" />
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>
                <Checkbox v-model="checked2" :binary="true" />
            </InputGroupAddon>
            <InputText placeholder="Website" />
            <InputGroupAddon>
                <RadioButton v-model="radioValue2" name="rb2" value="rb2" />
            </InputGroupAddon>
        </InputGroup>
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked1: false,
            checked2: false,
            radioValue1: '',
            radioValue2: ''
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col md:flex-row gap-4">
        <InputGroup>
            <InputText placeholder="Price" />
            <InputGroupAddon>
                <RadioButton v-model="radioValue1" name="rb1" value="rb1" />
            </InputGroupAddon>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>
                <Checkbox v-model="checked1" :binary="true" />
            </InputGroupAddon>
            <InputText placeholder="Username" />
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>
                <Checkbox v-model="checked2" :binary="true" />
            </InputGroupAddon>
            <InputText placeholder="Website" />
            <InputGroupAddon>
                <RadioButton v-model="radioValue2" name="rb2" value="rb2" />
            </InputGroupAddon>
        </InputGroup>
    </div>
</template>

<script setup>
import { ref } from "vue";

const checked1 = ref(false);
const checked2 = ref(false);
const radioValue1 = ref('');
const radioValue2 = ref('');
<\/script>
`}}}},K={class:`card flex flex-col md:flex-row gap-4`};function q(n,a,s,c,d,f){return u(),e(i,null,[o(h,l(r(n.$attrs)),{default:p(()=>[...a[4]||=[t(`p`,null,`Checkbox and RadioButton components can be combined with an input element under the same group.`,-1)]]),_:1},16),t(`div`,K,[o(_,null,{default:p(()=>[o(y,{placeholder:`Price`}),o(v,null,{default:p(()=>[o(C,{modelValue:d.radioValue1,"onUpdate:modelValue":a[0]||=e=>d.radioValue1=e,name:`rb1`,value:`rb1`},null,8,[`modelValue`])]),_:1})]),_:1}),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[o(w,{modelValue:d.checked1,"onUpdate:modelValue":a[1]||=e=>d.checked1=e,binary:!0},null,8,[`modelValue`])]),_:1}),o(y,{placeholder:`Username`})]),_:1}),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[o(w,{modelValue:d.checked2,"onUpdate:modelValue":a[2]||=e=>d.checked2=e,binary:!0},null,8,[`modelValue`])]),_:1}),o(y,{placeholder:`Website`}),o(v,null,{default:p(()=>[o(C,{modelValue:d.radioValue2,"onUpdate:modelValue":a[3]||=e=>d.radioValue2=e,name:`rb2`,value:`rb2`},null,8,[`modelValue`])]),_:1})]),_:1})]),o(S,{code:d.code},null,8,[`code`])],64)}var J=s(G,[[`render`,q]]),Y={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<InputGroup>
    <InputGroupAddon>
        <i class="pi pi-user"></i>
    </InputGroupAddon>
    <FloatLabel>
        <InputText id="over_label" v-model="value1" />
        <label for="over_label">Over Label</label>
    </FloatLabel>
</InputGroup>

<InputGroup>
    <InputGroupAddon>$</InputGroupAddon>
    <FloatLabel variant="in">
        <InputText id="in_label" v-model="value2" />
        <label for="in_label">In Label</label>
    </FloatLabel>
    <InputGroupAddon>.00</InputGroupAddon>
</InputGroup>

<InputGroup>
    <InputGroupAddon>www</InputGroupAddon>
    <FloatLabel variant="on">
        <InputText id="on_label" v-model="value3" />
        <label for="on_label">On Label</label>
    </FloatLabel>
</InputGroup>
`,options:`
<template>
    <div class="card flex flex-col md:items-end md:flex-row gap-4">
        <InputGroup>
            <InputGroupAddon>
                <i class="pi pi-user"></i>
            </InputGroupAddon>
            <FloatLabel>
                <InputText id="over_label" v-model="value1" />
                <label for="over_label">Over Label</label>
            </FloatLabel>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>$</InputGroupAddon>
            <FloatLabel variant="in">
                <InputText id="in_label" v-model="value2" />
                <label for="in_label">In Label</label>
            </FloatLabel>
            <InputGroupAddon>.00</InputGroupAddon>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>www</InputGroupAddon>
            <FloatLabel variant="on">
                <InputText id="on_label" v-model="value3" />
                <label for="on_label">On Label</label>
            </FloatLabel>
        </InputGroup>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col md:items-end md:flex-row gap-4">
        <InputGroup>
            <InputGroupAddon>
                <i class="pi pi-user"></i>
            </InputGroupAddon>
            <FloatLabel>
                <InputText id="over_label" v-model="value1" />
                <label for="over_label">Over Label</label>
            </FloatLabel>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>$</InputGroupAddon>
            <FloatLabel variant="in">
                <InputText id="in_label" v-model="value2" />
                <label for="in_label">In Label</label>
            </FloatLabel>
            <InputGroupAddon>.00</InputGroupAddon>
        </InputGroup>

        <InputGroup>
            <InputGroupAddon>www</InputGroupAddon>
            <FloatLabel variant="on">
                <InputText id="on_label" v-model="value3" />
                <label for="on_label">On Label</label>
            </FloatLabel>
        </InputGroup>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},X={class:`card flex flex-col md:items-end md:flex-row gap-4`};function Z(a,s,d,f,m,g){return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[t(`p`,null,[s[4]||=n(`FloatLabel visually integrates a label with its form element. Visit `,-1),o(c,{to:`/floatlabel`},{default:p(()=>[...s[3]||=[n(`FloatLabel`,-1)]]),_:1}),s[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,X,[o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...s[6]||=[t(`i`,{class:`pi pi-user`},null,-1)]]),_:1}),o(T,null,{default:p(()=>[o(y,{id:`over_label`,modelValue:m.value1,"onUpdate:modelValue":s[0]||=e=>m.value1=e},null,8,[`modelValue`]),s[7]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1})]),_:1}),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...s[8]||=[n(`$`,-1)]]),_:1}),o(T,{variant:`in`},{default:p(()=>[o(y,{id:`in_label`,modelValue:m.value2,"onUpdate:modelValue":s[1]||=e=>m.value2=e},null,8,[`modelValue`]),s[9]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),o(v,null,{default:p(()=>[...s[10]||=[n(`.00`,-1)]]),_:1})]),_:1}),o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...s[11]||=[n(`www`,-1)]]),_:1}),o(T,{variant:`on`},{default:p(()=>[o(y,{id:`on_label`,modelValue:m.value3,"onUpdate:modelValue":s[2]||=e=>m.value3=e},null,8,[`modelValue`]),s[12]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),_:1})]),o(S,{code:m.code},null,8,[`code`])],64)}var te=s(Y,[[`render`,Z]]),Q={data(){return{value:10,code:{basic:`
<InputGroup class="md:w-80">
    <InputGroupAddon>
        <i class="pi pi-shopping-cart"></i>
    </InputGroupAddon>
    <IftaLabel>
        <InputNumber v-model="value" inputId="price" mode="currency" currency="USD" locale="en-US" />
        <label for="price">Price</label>
    </IftaLabel>
</InputGroup>
`,options:`
<template>
    <div class="card flex justify-center">
        <InputGroup class="md:w-80">
            <InputGroupAddon>
                <i class="pi pi-shopping-cart"></i>
            </InputGroupAddon>
            <IftaLabel>
                <InputNumber v-model="value" inputId="price" mode="currency" currency="USD" locale="en-US" />
                <label for="price">Price</label>
            </IftaLabel>
        </InputGroup>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 10
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputGroup class="md:w-80">
            <InputGroupAddon>
                <i class="pi pi-shopping-cart"></i>
            </InputGroupAddon>
            <IftaLabel>
                <InputNumber v-model="value" inputId="price" mode="currency" currency="USD" locale="en-US" />
                <label for="price">Price</label>
            </IftaLabel>
        </InputGroup>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(10);
<\/script>
`}}}},ne={class:`card flex justify-center`};function re(a,s,d,f,m,g){return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[t(`p`,null,[s[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),o(c,{to:`/iftalabel`},{default:p(()=>[...s[1]||=[n(`IftaLabel`,-1)]]),_:1}),s[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,ne,[o(_,{class:`md:w-80`},{default:p(()=>[o(v,null,{default:p(()=>[...s[4]||=[t(`i`,{class:`pi pi-shopping-cart`},null,-1)]]),_:1}),o(E,null,{default:p(()=>[o(b,{modelValue:m.value,"onUpdate:modelValue":s[0]||=e=>m.value=e,inputId:`price`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),s[5]||=t(`label`,{for:`price`},`Price`,-1)]),_:1})]),_:1})]),o(S,{code:m.code},null,8,[`code`])],64)}var ie=s(Q,[[`render`,re]]),ae={data(){return{code:{basic:`
import InputGroup from '@wawjs/vue-prime/inputgroup';
import InputGroupAddon from '@wawjs/vue-prime/inputgroupaddon';
`}}}};function oe(t,n,a,s,c,d){return u(),e(i,null,[o(h,l(r(t.$attrs)),null,16),o(S,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var se=s(ae,[[`render`,oe]]),ce={data(){return{code:{basic:`
<InputGroup class="sm:!w-96">
    <InputGroupAddon>
        <i class="pi pi-clock"></i>
    </InputGroupAddon>
    <InputGroupAddon>
        <i class="pi pi-star-fill"></i>
    </InputGroupAddon>
    <InputNumber placeholder="Price" />
    <InputGroupAddon>$</InputGroupAddon>
    <InputGroupAddon>.00</InputGroupAddon>
</InputGroup>
`,options:`
<template>
    <div class="card flex justify-center">
        <InputGroup class="sm:!w-96">
            <InputGroupAddon>
                <i class="pi pi-clock"></i>
            </InputGroupAddon>
            <InputGroupAddon>
                <i class="pi pi-star-fill"></i>
            </InputGroupAddon>
            <InputNumber placeholder="Price" />
            <InputGroupAddon>$</InputGroupAddon>
            <InputGroupAddon>.00</InputGroupAddon>
        </InputGroup>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <InputGroup class="sm:!w-96">
            <InputGroupAddon>
                <i class="pi pi-clock"></i>
            </InputGroupAddon>
            <InputGroupAddon>
                <i class="pi pi-star-fill"></i>
            </InputGroupAddon>
            <InputNumber placeholder="Price" />
            <InputGroupAddon>$</InputGroupAddon>
            <InputGroupAddon>.00</InputGroupAddon>
        </InputGroup>
    </div>
</template>
`}}}},le={class:`card flex justify-center`};function ue(a,s,c,d,f,m){return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,`Multiple add-ons can be placed inside the same group.`,-1)]]),_:1},16),t(`div`,le,[o(_,{class:`sm:!w-96`},{default:p(()=>[o(v,null,{default:p(()=>[...s[1]||=[t(`i`,{class:`pi pi-clock`},null,-1)]]),_:1}),o(v,null,{default:p(()=>[...s[2]||=[t(`i`,{class:`pi pi-star-fill`},null,-1)]]),_:1}),o(b,{placeholder:`Price`}),o(v,null,{default:p(()=>[...s[3]||=[n(`$`,-1)]]),_:1}),o(v,null,{default:p(()=>[...s[4]||=[n(`.00`,-1)]]),_:1})]),_:1})]),o(S,{code:f.code},null,8,[`code`])],64)}var de=s(ce,[[`render`,ue]]),fe={data(){return{value:null,docs:[{data:j(`InputGroup`),key:`InputGroup`},{data:j(`InputGroupAddon`),key:`InputGroupAddon`}]}}};function pe(e,t,r,i,s,c){return u(),a(M,{docs:s.docs},{default:p(()=>[o(_,null,{default:p(()=>[o(v,null,{default:p(()=>[...t[1]||=[n(`$`,-1)]]),_:1}),o(b,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,placeholder:`Price`},null,8,[`modelValue`]),o(v,null,{default:p(()=>[...t[2]||=[n(`.00`,-1)]]),_:1})]),_:1})]),_:1},8,[`docs`])}var me=s(fe,[[`render`,pe]]),he={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:me},{id:`pt.doc.inputgroup`,label:`InputGroup PT Options`,component:D,data:j(`InputGroup`)},{id:`pt.doc.inputgroupaddon`,label:`InputGroupAddon PT Options`,component:D,data:j(`InputGroupAddon`)}]}}},ge={class:`doc-main`};function _e(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,ge,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputGroup Pass Through`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var ve=s(he,[[`render`,_e]]),ye={};function be(e,i){return u(),a(h,l(r(e.$attrs)),{default:p(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=s(ye,[[`render`,be]]),xe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.inputgroup`,label:`InputGroup CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`InputGroup`)},{id:`theming.classes.inputgroupaddon`,label:`InputGroupAddon CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`InputGroupAddon`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:A(`InputGroup`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`inputgroup`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},Se={class:`doc-main`};function Ce(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,Se,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputGroup Theming`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var we=s(xe,[[`render`,Ce]]),Te={data(){return{docs:[{id:`import`,label:`Import`,component:se},{id:`basic`,label:`Basic`,component:B},{id:`multiple`,label:`Multiple`,component:de},{id:`button`,label:`Button`,component:W},{id:`checkbox`,label:`Checkbox & Radio`,component:J},{id:`floatlabel`,label:`Float Label`,component:te},{id:`iftalabel`,label:`Ifta Label`,component:ie},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:ve,themingDoc:we}}};function Ee(e,t,n,r,i,o){return u(),a(O,{title:`Vue InputGroup Component`,header:`InputGroup`,description:`Text, icon, buttons and other content can be grouped next to an input.`,componentDocs:i.docs,apiDocs:[`InputGroup`,`InputGroupAddon`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var De=s(Te,[[`render`,Ee]]);export{De as default};