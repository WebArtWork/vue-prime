import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./aWtJLJ76.js";import{t as f}from"./Bu2I9Izl.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as C}from"./CIbnC4CV.js";import{t as w}from"./CiMBWsLk.js";var T={};function E(e,a){let o=h;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,`FloatLabel does not require any roles and attributes.`,-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{value:null,code:{basic:`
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
`}}}},k={class:`card flex justify-center`};function A(r,i,c,p,m,g){let _=h,v=f,b=d,x=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[1]||=[s(`p`,null,`FloatLabel is used by wrapping the input and its label.`,-1)]]),_:1},16),s(`div`,k,[u(b,null,{default:t(()=>[u(v,{id:`username`,modelValue:m.value,"onUpdate:modelValue":i[0]||=e=>m.value=e,autocomplete:`off`},null,8,[`modelValue`]),i[2]||=s(`label`,{for:`username`},`Username`,-1)]),_:1})]),u(x,{code:m.code},null,8,[`code`])],64)}var j=p(O,[[`render`,A]]),M={data(){return{code:{basic:`
import FloatLabel from '@wawjs/vue-prime/floatlabel';
`}}}};function N(t,r,i,s,c,d){let f=h,p=y;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=p(M,[[`render`,N]]),F={data(){return{value1:``,value2:``,value3:``,code:{basic:`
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
`}}}},I={class:`card flex flex-wrap justify-center items-end gap-4`};function L(r,i,c,p,m,g){let _=h,v=f,b=d,x=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[3]||=[s(`p`,null,`When the form element is invalid, the label is also highlighted.`,-1)]]),_:1},16),s(`div`,I,[u(b,null,{default:t(()=>[u(v,{id:`value1`,modelValue:m.value1,"onUpdate:modelValue":i[0]||=e=>m.value1=e,autocomplete:`off`,invalid:!m.value1},null,8,[`modelValue`,`invalid`]),i[4]||=s(`label`,{for:`value1`},`Username`,-1)]),_:1}),u(b,{variant:`in`},{default:t(()=>[u(v,{id:`value2`,modelValue:m.value2,"onUpdate:modelValue":i[1]||=e=>m.value2=e,autocomplete:`off`,invalid:!m.value2},null,8,[`modelValue`,`invalid`]),i[5]||=s(`label`,{for:`value2`},`Username`,-1)]),_:1}),u(b,{variant:`on`},{default:t(()=>[u(v,{id:`value3`,modelValue:m.value3,"onUpdate:modelValue":i[2]||=e=>m.value3=e,autocomplete:`off`,invalid:!m.value3},null,8,[`modelValue`,`invalid`]),i[6]||=s(`label`,{for:`value3`},`Username`,-1)]),_:1})]),u(x,{code:m.code},null,8,[`code`])],64)}var R=p(F,[[`render`,L]]),z={data(){return{value:null,docs:[{data:S(`FloatLabel`),key:`FloatLabel`}]}}};function ee(e,i,a,o,c,l){let p=f,m=d,h=C;return n(),r(h,{docs:c.docs},{default:t(()=>[u(m,null,{default:t(()=>[u(p,{id:`username`,modelValue:c.value,"onUpdate:modelValue":i[0]||=e=>c.value=e,autocomplete:`off`},null,8,[`modelValue`]),i[1]||=s(`label`,{for:`username`},`Username`,-1)]),_:1})]),_:1},8,[`docs`])}var B=p(z,[[`render`,ee]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.floatlabel`,label:`FloatLabel PT Options`,component:_,data:S(`FloatLabel`)}]}}},H={class:`doc-main`};function U(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,H,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`FloatLabel Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var W=p(V,[[`render`,U]]),G={};function K(i,a){let o=h;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var q=p(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`FloatLabel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`FloatLabel`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`floatlabel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:q}]}]}}},Y={class:`doc-main`};function X(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,Y,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`FloatLabel Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Z=p(J,[[`render`,X]]),Q={data(){return{value1:null,value2:null,code:{basic:`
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
`}}}},$={class:`card flex flex-wrap justify-center items-end gap-4`};function te(r,i,p,m,g,_){let v=h,b=f,x=d,S=y;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[2]||=[s(`p`,null,[c(`The `),s(`i`,null,`variant`),c(` property defines the position of the label. Default value is `),s(`i`,null,`over`),c(`, whereas `),s(`i`,null,`in`),c(` and `),s(`i`,null,`on`),c(` are the alternatives.`)],-1)]]),_:1},16),s(`div`,$,[u(x,{variant:`in`},{default:t(()=>[u(b,{id:`in_label`,modelValue:g.value1,"onUpdate:modelValue":i[0]||=e=>g.value1=e,autocomplete:`off`},null,8,[`modelValue`]),i[3]||=s(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),u(x,{variant:`on`},{default:t(()=>[u(b,{id:`on_label`,modelValue:g.value2,"onUpdate:modelValue":i[1]||=e=>g.value2=e,autocomplete:`off`},null,8,[`modelValue`]),i[4]||=s(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),u(S,{code:g.code},null,8,[`code`])],64)}var ne=p(Q,[[`render`,te]]),re={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`variants`,label:`Variants`,component:ne},{id:`invalid`,label:`Invalid`,component:R},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:W,themingDoc:Z}}};function ie(e,t,i,a,o,s){let c=v;return n(),r(c,{title:`Vue Float Label`,header:`FloatLabel`,description:`FloatLabel visually integrates a label with its form element.`,componentDocs:o.docs,ptTabComponent:o.ptComponent,apiDocs:[`FloatLabel`],themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ae=p(re,[[`render`,ie]]);export{ae as default};