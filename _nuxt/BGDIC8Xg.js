import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./SddbLFyR.js";import{t as f}from"./aWtJLJ76.js";import{t as p}from"./3ov5PR6A.js";import{t as m}from"./C3Y5lzc5.js";import{t as h}from"./Ml85u6AS.js";import{t as g}from"./Bu2I9Izl.js";import{t as _}from"./3o51ckl2.js";import{t as v}from"./BoFPNNSA.js";import{t as y}from"./BESMw2Ru.js";import{t as b}from"./BDNMzG2s.js";import{s as x,t as S}from"#entry";import{n as C,r as w,t as T}from"./YJ0vMrr-.js";import{n as E,t as ee}from"./UnDkH7mC.js";import{t as D}from"./DL-XYGXz.js";import{n as O,r as k,t as A}from"./Dnb0vtka.js";import{t as te}from"./CIbnC4CV.js";import{t as j}from"./CiMBWsLk.js";import{t as M}from"./COPLkww4.js";var N={};function P(e,a){let o=w;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,`InputGroup and InputGroupAddon do not require any roles and attributes.`,-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var F=b(N,[[`render`,P]]),I={data(){return{text1:null,text2:null,number:null,selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},L={class:`card grid grid-cols-1 md:grid-cols-2 gap-4`};function R(r,i,d,f,p,_){let v=w,b=M,x=g,S=m,C=h,T=y,E=D;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[4]||=[s(`p`,null,[c(`A group is created by wrapping the input and add-ons with the `),s(`i`,null,`InputGroup`),c(` component. Each add-on element is defined as a child of `),s(`i`,null,`InputGroupAddon`),c(` component.`)],-1)]]),_:1},16),s(`div`,L,[u(S,null,{default:t(()=>[u(b,null,{default:t(()=>[...i[5]||=[s(`i`,{class:`pi pi-user`},null,-1)]]),_:1}),u(x,{modelValue:p.text1,"onUpdate:modelValue":i[0]||=e=>p.text1=e,placeholder:`Username`},null,8,[`modelValue`])]),_:1}),u(S,null,{default:t(()=>[u(b,null,{default:t(()=>[...i[6]||=[c(`$`,-1)]]),_:1}),u(C,{modelValue:p.number,"onUpdate:modelValue":i[1]||=e=>p.number=e,placeholder:`Price`},null,8,[`modelValue`]),u(b,null,{default:t(()=>[...i[7]||=[c(`.00`,-1)]]),_:1})]),_:1}),u(S,null,{default:t(()=>[u(b,null,{default:t(()=>[...i[8]||=[c(`www`,-1)]]),_:1}),u(x,{modelValue:p.text2,"onUpdate:modelValue":i[2]||=e=>p.text2=e,placeholder:`Website`},null,8,[`modelValue`])]),_:1}),u(S,null,{default:t(()=>[u(b,null,{default:t(()=>[...i[9]||=[s(`i`,{class:`pi pi-map`},null,-1)]]),_:1}),u(T,{modelValue:p.selectedCity,"onUpdate:modelValue":i[3]||=e=>p.selectedCity=e,options:p.cities,optionLabel:`name`,placeholder:`City`},null,8,[`modelValue`,`options`])]),_:1})]),u(E,{code:p.code},null,8,[`code`])],64)}var z=b(I,[[`render`,R]]),B={data(){return{items:[{label:`Web Search`},{label:`AI Assistant`},{label:`History`}],code:{basic:`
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
`}}},methods:{toggle(e){this.$refs.menu.toggle(e)}}},V={class:`card flex flex-col md:flex-row gap-4`};function H(r,i,c,d,f,p){let h=w,v=S,y=g,b=m,x=M,C=_,T=D;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Buttons can be placed at either side of an input element.`,-1)]]),_:1},16),s(`div`,V,[u(b,null,{default:t(()=>[u(v,{label:`Search`}),u(y,{placeholder:`Keyword`})]),_:1}),u(b,null,{default:t(()=>[u(y,{placeholder:`Keyword`}),u(x,null,{default:t(()=>[u(v,{icon:`pi pi-search`,severity:`secondary`,variant:`text`,onClick:p.toggle},null,8,[`onClick`])]),_:1})]),_:1}),u(C,{ref:`menu`,model:f.items,popup:``,class:`!min-w-fit`},null,8,[`model`]),u(b,null,{default:t(()=>[u(x,null,{default:t(()=>[u(v,{icon:`pi pi-check`,severity:`secondary`})]),_:1}),u(y,{placeholder:`Vote`}),u(x,null,{default:t(()=>[u(v,{icon:`pi pi-times`,severity:`secondary`})]),_:1})]),_:1})]),u(T,{code:f.code},null,8,[`code`])],64)}var U=b(B,[[`render`,H]]),W={data(){return{checked1:!1,checked2:!1,radioValue1:``,radioValue2:``,code:{basic:`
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
`}}}},G={class:`card flex flex-col md:flex-row gap-4`};function K(r,i,c,f,p,h){let _=w,y=g,b=v,x=M,S=m,C=d,T=D;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[4]||=[s(`p`,null,`Checkbox and RadioButton components can be combined with an input element under the same group.`,-1)]]),_:1},16),s(`div`,G,[u(S,null,{default:t(()=>[u(y,{placeholder:`Price`}),u(x,null,{default:t(()=>[u(b,{modelValue:p.radioValue1,"onUpdate:modelValue":i[0]||=e=>p.radioValue1=e,name:`rb1`,value:`rb1`},null,8,[`modelValue`])]),_:1})]),_:1}),u(S,null,{default:t(()=>[u(x,null,{default:t(()=>[u(C,{modelValue:p.checked1,"onUpdate:modelValue":i[1]||=e=>p.checked1=e,binary:!0},null,8,[`modelValue`])]),_:1}),u(y,{placeholder:`Username`})]),_:1}),u(S,null,{default:t(()=>[u(x,null,{default:t(()=>[u(C,{modelValue:p.checked2,"onUpdate:modelValue":i[2]||=e=>p.checked2=e,binary:!0},null,8,[`modelValue`])]),_:1}),u(y,{placeholder:`Website`}),u(x,null,{default:t(()=>[u(b,{modelValue:p.radioValue2,"onUpdate:modelValue":i[3]||=e=>p.radioValue2=e,name:`rb2`,value:`rb2`},null,8,[`modelValue`])]),_:1})]),_:1})]),u(T,{code:p.code},null,8,[`code`])],64)}var q=b(W,[[`render`,K]]),J={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},Y={class:`card flex flex-col md:items-end md:flex-row gap-4`};function X(r,i,d,p,h,_){let v=x,y=w,b=M,S=g,C=f,T=m,E=D;return n(),a(o,null,[u(y,e(l(r.$attrs)),{default:t(()=>[s(`p`,null,[i[4]||=c(`FloatLabel visually integrates a label with its form element. Visit `,-1),u(v,{to:`/floatlabel`},{default:t(()=>[...i[3]||=[c(`FloatLabel`,-1)]]),_:1}),i[5]||=c(` documentation for more information.`,-1)])]),_:1},16),s(`div`,Y,[u(T,null,{default:t(()=>[u(b,null,{default:t(()=>[...i[6]||=[s(`i`,{class:`pi pi-user`},null,-1)]]),_:1}),u(C,null,{default:t(()=>[u(S,{id:`over_label`,modelValue:h.value1,"onUpdate:modelValue":i[0]||=e=>h.value1=e},null,8,[`modelValue`]),i[7]||=s(`label`,{for:`over_label`},`Over Label`,-1)]),_:1})]),_:1}),u(T,null,{default:t(()=>[u(b,null,{default:t(()=>[...i[8]||=[c(`$`,-1)]]),_:1}),u(C,{variant:`in`},{default:t(()=>[u(S,{id:`in_label`,modelValue:h.value2,"onUpdate:modelValue":i[1]||=e=>h.value2=e},null,8,[`modelValue`]),i[9]||=s(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),u(b,null,{default:t(()=>[...i[10]||=[c(`.00`,-1)]]),_:1})]),_:1}),u(T,null,{default:t(()=>[u(b,null,{default:t(()=>[...i[11]||=[c(`www`,-1)]]),_:1}),u(C,{variant:`on`},{default:t(()=>[u(S,{id:`on_label`,modelValue:h.value3,"onUpdate:modelValue":i[2]||=e=>h.value3=e},null,8,[`modelValue`]),i[12]||=s(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),_:1})]),u(E,{code:h.code},null,8,[`code`])],64)}var Z=b(J,[[`render`,X]]),Q={data(){return{value:10,code:{basic:`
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
`}}}},ne={class:`card flex justify-center`};function re(r,i,d,f,g,_){let v=x,y=w,b=M,S=h,C=p,T=m,E=D;return n(),a(o,null,[u(y,e(l(r.$attrs)),{default:t(()=>[s(`p`,null,[i[2]||=c(`IftaLabel is used to create infield top aligned labels. Visit `,-1),u(v,{to:`/iftalabel`},{default:t(()=>[...i[1]||=[c(`IftaLabel`,-1)]]),_:1}),i[3]||=c(` documentation for more information.`,-1)])]),_:1},16),s(`div`,ne,[u(T,{class:`md:w-80`},{default:t(()=>[u(b,null,{default:t(()=>[...i[4]||=[s(`i`,{class:`pi pi-shopping-cart`},null,-1)]]),_:1}),u(C,null,{default:t(()=>[u(S,{modelValue:g.value,"onUpdate:modelValue":i[0]||=e=>g.value=e,inputId:`price`,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`]),i[5]||=s(`label`,{for:`price`},`Price`,-1)]),_:1})]),_:1})]),u(E,{code:g.code},null,8,[`code`])],64)}var ie=b(Q,[[`render`,re]]),ae={data(){return{code:{basic:`
import InputGroup from '@wawjs/vue-prime/inputgroup';
import InputGroupAddon from '@wawjs/vue-prime/inputgroupaddon';
`}}}};function oe(t,r,i,s,c,d){let f=w,p=D;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var se=b(ae,[[`render`,oe]]),ce={data(){return{code:{basic:`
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
`}}}},le={class:`card flex justify-center`};function ue(r,i,d,f,p,g){let _=w,v=M,y=h,b=m,x=D;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Multiple add-ons can be placed inside the same group.`,-1)]]),_:1},16),s(`div`,le,[u(b,{class:`sm:!w-96`},{default:t(()=>[u(v,null,{default:t(()=>[...i[1]||=[s(`i`,{class:`pi pi-clock`},null,-1)]]),_:1}),u(v,null,{default:t(()=>[...i[2]||=[s(`i`,{class:`pi pi-star-fill`},null,-1)]]),_:1}),u(y,{placeholder:`Price`}),u(v,null,{default:t(()=>[...i[3]||=[c(`$`,-1)]]),_:1}),u(v,null,{default:t(()=>[...i[4]||=[c(`.00`,-1)]]),_:1})]),_:1})]),u(x,{code:p.code},null,8,[`code`])],64)}var de=b(ce,[[`render`,ue]]),fe={data(){return{value:null,docs:[{data:A(`InputGroup`),key:`InputGroup`},{data:A(`InputGroupAddon`),key:`InputGroupAddon`}]}}};function pe(e,i,a,o,s,l){let d=M,f=h,p=m,g=te;return n(),r(g,{docs:s.docs},{default:t(()=>[u(p,null,{default:t(()=>[u(d,null,{default:t(()=>[...i[1]||=[c(`$`,-1)]]),_:1}),u(f,{modelValue:s.value,"onUpdate:modelValue":i[0]||=e=>s.value=e,placeholder:`Price`},null,8,[`modelValue`]),u(d,null,{default:t(()=>[...i[2]||=[c(`.00`,-1)]]),_:1})]),_:1})]),_:1},8,[`docs`])}var me=b(fe,[[`render`,pe]]),he={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:me},{id:`pt.doc.inputgroup`,label:`InputGroup PT Options`,component:E,data:A(`InputGroup`)},{id:`pt.doc.inputgroupaddon`,label:`InputGroupAddon PT Options`,component:E,data:A(`InputGroupAddon`)}]}}},ge={class:`doc-main`};function _e(e,t,r,i,c,l){let d=C,f=T;return n(),a(o,null,[s(`div`,ge,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`InputGroup Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var ve=b(he,[[`render`,_e]]),ye={};function be(i,a){let o=w;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=b(ye,[[`render`,be]]),xe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.inputgroup`,label:`InputGroup CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:O(`InputGroup`)},{id:`theming.classes.inputgroupaddon`,label:`InputGroupAddon CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:O(`InputGroupAddon`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:k(`InputGroup`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`inputgroup`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},Se={class:`doc-main`};function Ce(e,t,r,i,c,l){let d=C,f=T;return n(),a(o,null,[s(`div`,Se,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`InputGroup Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var we=b(xe,[[`render`,Ce]]),Te={data(){return{docs:[{id:`import`,label:`Import`,component:se},{id:`basic`,label:`Basic`,component:z},{id:`multiple`,label:`Multiple`,component:de},{id:`button`,label:`Button`,component:U},{id:`checkbox`,label:`Checkbox & Radio`,component:q},{id:`floatlabel`,label:`Float Label`,component:Z},{id:`iftalabel`,label:`Ifta Label`,component:ie},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:ve,themingDoc:we}}};function Ee(e,t,i,a,o,s){let c=ee;return n(),r(c,{title:`Vue InputGroup Component`,header:`InputGroup`,description:`Text, icon, buttons and other content can be grouped next to an input.`,componentDocs:o.docs,apiDocs:[`InputGroup`,`InputGroupAddon`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var De=b(Te,[[`render`,Ee]]);export{De as default};