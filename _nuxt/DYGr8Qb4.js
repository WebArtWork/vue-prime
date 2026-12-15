//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./C3vrpcXY.js";import{t as g}from"./CedwN2Mo.js";import{t as _}from"./DOkw7HVA.js";import{r as v,t as y}from"./CX0eGGVu.js";import{n as b,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={};function E(e,n){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...n[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,`FloatLabel does not require any roles and attributes.`,-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=s(T,[[`render`,E]]),O={data(){return{value:null,code:{basic:`
<FloatLabel>
    <InputText id="username" v-model="value" />
    <label for="username">Username</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <FloatLabel>
            <InputText id="username" v-model="value" />
            <label for="username">Username</label>
        </FloatLabel>
    </div>
</template>

<script setup>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex justify-center">
        <FloatLabel>
            <InputText id="username" v-model="value" />
            <label for="username">Username</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},k={class:`card flex justify-center`};function A(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[1]||=[t(`p`,null,`FloatLabel is used by wrapping the input and its label.`,-1)]]),_:1},16),t(`div`,k,[o(h,null,{default:d(()=>[o(g,{id:`username`,modelValue:f.value,"onUpdate:modelValue":a[0]||=e=>f.value=e,autocomplete:`off`},null,8,[`modelValue`]),a[2]||=t(`label`,{for:`username`},`Username`,-1)]),_:1})]),o(_,{code:f.code},null,8,[`code`])],64)}var j=s(O,[[`render`,A]]),M={data(){return{code:{basic:`
import FloatLabel from '@wawjs/vue-prime/floatlabel';
`}}}};function N(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=s(M,[[`render`,N]]),F={data(){return{value1:``,value2:``,value3:``,code:{basic:`
<FloatLabel>
    <InputText id="value1" v-model="value1" :invalid="!value1" />
    <label for="value1">Username</label>
</FloatLabel>

<FloatLabel variant="in">
    <InputText id="value2" v-model="value2" :invalid="!value2" />
    <label for="value2">Username</label>
</FloatLabel>

<FloatLabel variant="on">
    <InputText id="value3" v-model="value3" :invalid="!value3" />
    <label for="value3">Username</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputText id="value1" v-model="value1" :invalid="!value1" />
            <label for="value1">Username</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputText id="value2" v-model="value2" :invalid="!value2" />
            <label for="value2">Username</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="value3" v-model="value3" :invalid="!value3" />
            <label for="value3">Username</label>
        </FloatLabel>
    </div>
</template>

<script setup>
export default {
    data() {
        return {
            value1: '',
            value2: '',
            value3: ''
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputText id="value1" v-model="value1" :invalid="!value1" />
            <label for="value1">Username</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputText id="value2" v-model="value2" :invalid="!value2" />
            <label for="value2">Username</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="value3" v-model="value3" :invalid="!value3" />
            <label for="value3">Username</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('');
const value2 = ref('');
const value3 = ref('');
<\/script>
`}}}},I={class:`card flex flex-wrap justify-center items-end gap-4`};function ee(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[3]||=[t(`p`,null,`When the form element is invalid, the label is also highlighted.`,-1)]]),_:1},16),t(`div`,I,[o(h,null,{default:d(()=>[o(g,{id:`value1`,modelValue:f.value1,"onUpdate:modelValue":a[0]||=e=>f.value1=e,autocomplete:`off`,invalid:!f.value1},null,8,[`modelValue`,`invalid`]),a[4]||=t(`label`,{for:`value1`},`Username`,-1)]),_:1}),o(h,{variant:`in`},{default:d(()=>[o(g,{id:`value2`,modelValue:f.value2,"onUpdate:modelValue":a[1]||=e=>f.value2=e,autocomplete:`off`,invalid:!f.value2},null,8,[`modelValue`,`invalid`]),a[5]||=t(`label`,{for:`value2`},`Username`,-1)]),_:1}),o(h,{variant:`on`},{default:d(()=>[o(g,{id:`value3`,modelValue:f.value3,"onUpdate:modelValue":a[2]||=e=>f.value3=e,autocomplete:`off`,invalid:!f.value3},null,8,[`modelValue`,`invalid`]),a[6]||=t(`label`,{for:`value3`},`Username`,-1)]),_:1})]),o(_,{code:f.code},null,8,[`code`])],64)}var L=s(F,[[`render`,ee]]),R={data(){return{value:null,docs:[{data:S(`FloatLabel`),key:`FloatLabel`}]}}};function z(e,n,r,i,s,c){return l(),a(C,{docs:s.docs},{default:d(()=>[o(h,null,{default:d(()=>[o(g,{id:`username`,modelValue:s.value,"onUpdate:modelValue":n[0]||=e=>s.value=e,autocomplete:`off`},null,8,[`modelValue`]),n[1]||=t(`label`,{for:`username`},`Username`,-1)]),_:1})]),_:1},8,[`docs`])}var B=s(R,[[`render`,z]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.floatlabel`,label:`FloatLabel PT Options`,component:v,data:S(`FloatLabel`)}]}}},H={class:`doc-main`};function U(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,H,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`FloatLabel Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var W=s(V,[[`render`,U]]),G={};function K(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var q=s(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:b(`FloatLabel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:x(`FloatLabel`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`floatlabel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:q}]}]}}},Y={class:`doc-main`};function X(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Y,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`FloatLabel Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var Z=s(J,[[`render`,X]]),Q={data(){return{value1:null,value2:null,code:{basic:`
<FloatLabel variant="in">
    <InputText id="in_label" v-model="value1" autocomplete="off" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <InputText id="on_label" v-model="value2" autocomplete="off" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel variant="in">
            <InputText id="in_label" v-model="value1" autocomplete="off" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="on_label" v-model="value2" autocomplete="off" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null
        }
    }
}
<\/script>
`,composition:`
<div class="card flex flex-wrap justify-center items-end gap-4">
    <div class="card flex flex-wrap justify-center gap-4">
        <FloatLabel variant="in">
            <InputText id="in_label" v-model="value1" autocomplete="off" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="on_label" v-model="value2" autocomplete="off" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
<\/script>
`}}}},$={class:`card flex flex-wrap justify-center items-end gap-4`};function te(a,s,u,f,m,v){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[2]||=[t(`p`,null,[n(`The `),t(`i`,null,`variant`),n(` property defines the position of the label. Default value is `),t(`i`,null,`over`),n(`, whereas `),t(`i`,null,`in`),n(` and `),t(`i`,null,`on`),n(` are the alternatives.`)],-1)]]),_:1},16),t(`div`,$,[o(h,{variant:`in`},{default:d(()=>[o(g,{id:`in_label`,modelValue:m.value1,"onUpdate:modelValue":s[0]||=e=>m.value1=e,autocomplete:`off`},null,8,[`modelValue`]),s[3]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),o(h,{variant:`on`},{default:d(()=>[o(g,{id:`on_label`,modelValue:m.value2,"onUpdate:modelValue":s[1]||=e=>m.value2=e,autocomplete:`off`},null,8,[`modelValue`]),s[4]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),o(_,{code:m.code},null,8,[`code`])],64)}var ne=s(Q,[[`render`,te]]),re={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`variants`,label:`Variants`,component:ne},{id:`invalid`,label:`Invalid`,component:L},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:W,themingDoc:Z}}};function ie(e,t,n,r,i,o){return l(),a(y,{title:`Vue Float Label`,header:`FloatLabel`,description:`FloatLabel visually integrates a label with its form element.`,componentDocs:i.docs,ptTabComponent:i.ptComponent,apiDocs:[`FloatLabel`],themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ae=s(re,[[`render`,ie]]);export{ae as default};