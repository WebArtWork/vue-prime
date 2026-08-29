import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./3ov5PR6A.js";import{t as f}from"./Bu2I9Izl.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as C}from"./CIbnC4CV.js";import{t as w}from"./CiMBWsLk.js";var T={};function E(e,a){let o=h;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,`IftaLabel does not require any roles and attributes.`,-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{value:null,code:{basic:`
<IftaLabel>
    <InputText id="username" v-model="value" />
    <label for="username">Username</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputText id="username" v-model="value" />
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script>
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
        <IftaLabel>
            <InputText id="username" v-model="value" />
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},k={class:`card flex justify-center`};function A(r,i,c,p,m,g){let _=h,v=f,b=d,x=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[1]||=[s(`p`,null,`IftaLabel is used by wrapping the input and its label.`,-1)]]),_:1},16),s(`div`,k,[u(b,null,{default:t(()=>[u(v,{id:`username`,modelValue:m.value,"onUpdate:modelValue":i[0]||=e=>m.value=e,autocomplete:`off`},null,8,[`modelValue`]),i[2]||=s(`label`,{for:`username`},`Username`,-1)]),_:1})]),u(x,{code:m.code},null,8,[`code`])],64)}var j=p(O,[[`render`,A]]),M={data(){return{code:{basic:`
import IftaLabel from '@wawjs/vue-prime/iftalabel';
`}}}};function N(t,r,i,s,c,d){let f=h,p=y;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=p(M,[[`render`,N]]),F={data(){return{value:``,code:{basic:`
<IftaLabel>
    <InputText id="username" v-model="value" :invalid="!value" />
    <label for="username">Username</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputText id="username" v-model="value" :invalid="!value" />
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputText id="username" v-model="value" :invalid="!value" />
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},I={class:`card flex justify-center`};function L(r,i,c,p,m,g){let _=h,v=f,b=d,x=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[1]||=[s(`p`,null,`When the form element is invalid, the label is also highlighted.`,-1)]]),_:1},16),s(`div`,I,[u(b,null,{default:t(()=>[u(v,{id:`username`,modelValue:m.value,"onUpdate:modelValue":i[0]||=e=>m.value=e,autocomplete:`off`,invalid:!m.value},null,8,[`modelValue`,`invalid`]),i[2]||=s(`label`,{for:`username`},`Username`,-1)]),_:1})]),u(x,{code:m.code},null,8,[`code`])],64)}var R=p(F,[[`render`,L]]),z={data(){return{value:null,docs:[{data:S(`IftaLabel`),key:`IftaLabel`}]}}};function B(e,i,a,o,c,l){let p=f,m=d,h=C;return n(),r(h,{docs:c.docs},{default:t(()=>[u(m,null,{default:t(()=>[u(p,{id:`username`,modelValue:c.value,"onUpdate:modelValue":i[0]||=e=>c.value=e,autocomplete:`off`},null,8,[`modelValue`]),i[1]||=s(`label`,{for:`username`},`Username`,-1)]),_:1})]),_:1},8,[`docs`])}var V=p(z,[[`render`,B]]),H={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:V},{id:`pt.doc.iftalabel`,label:`IftaLabel PT Options`,component:_,data:S(`IftaLabel`)}]}}},U={class:`doc-main`};function W(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,U,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`IftaLabel Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var G=p(H,[[`render`,W]]),K={};function q(i,a){let o=h;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var J=p(K,[[`render`,q]]),Y={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`IftaLabel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`IftaLabel`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`iftalabel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:J}]}]}}},X={class:`doc-main`};function Z(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,X,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`IftaLabel Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Q=p(Y,[[`render`,Z]]),$={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`invalid`,label:`Invalid`,component:R},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:G,themingDoc:Q}}};function ee(e,t,i,a,o,s){let c=v;return n(),r(c,{title:`Vue Ifta Label`,header:`IftaLabel`,description:`IftaLabel is used to create infield top aligned labels`,componentDocs:o.docs,ptTabComponent:o.ptComponent,apiDocs:[`IftaLabel`],themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var te=p($,[[`render`,ee]]);export{te as default};