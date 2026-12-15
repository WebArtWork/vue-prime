//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./7Xmd6W4m.js";import{t as g}from"./CedwN2Mo.js";import{t as _}from"./DOkw7HVA.js";import{r as v,t as y}from"./CX0eGGVu.js";import{n as b,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={};function E(e,n){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...n[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,`IftaLabel does not require any roles and attributes.`,-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=s(T,[[`render`,E]]),O={data(){return{value:null,code:{basic:`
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
`}}}},k={class:`card flex justify-center`};function A(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[1]||=[t(`p`,null,`IftaLabel is used by wrapping the input and its label.`,-1)]]),_:1},16),t(`div`,k,[o(h,null,{default:d(()=>[o(g,{id:`username`,modelValue:f.value,"onUpdate:modelValue":a[0]||=e=>f.value=e,autocomplete:`off`},null,8,[`modelValue`]),a[2]||=t(`label`,{for:`username`},`Username`,-1)]),_:1})]),o(_,{code:f.code},null,8,[`code`])],64)}var j=s(O,[[`render`,A]]),M={data(){return{code:{basic:`
import IftaLabel from '@wawjs/vue-prime/iftalabel';
`}}}};function N(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=s(M,[[`render`,N]]),F={data(){return{value:``,code:{basic:`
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
`}}}},I={class:`card flex justify-center`};function ee(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[1]||=[t(`p`,null,`When the form element is invalid, the label is also highlighted.`,-1)]]),_:1},16),t(`div`,I,[o(h,null,{default:d(()=>[o(g,{id:`username`,modelValue:f.value,"onUpdate:modelValue":a[0]||=e=>f.value=e,autocomplete:`off`,invalid:!f.value},null,8,[`modelValue`,`invalid`]),a[2]||=t(`label`,{for:`username`},`Username`,-1)]),_:1})]),o(_,{code:f.code},null,8,[`code`])],64)}var L=s(F,[[`render`,ee]]),R={data(){return{value:null,docs:[{data:S(`IftaLabel`),key:`IftaLabel`}]}}};function z(e,n,r,i,s,c){return l(),a(C,{docs:s.docs},{default:d(()=>[o(h,null,{default:d(()=>[o(g,{id:`username`,modelValue:s.value,"onUpdate:modelValue":n[0]||=e=>s.value=e,autocomplete:`off`},null,8,[`modelValue`]),n[1]||=t(`label`,{for:`username`},`Username`,-1)]),_:1})]),_:1},8,[`docs`])}var B=s(R,[[`render`,z]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.iftalabel`,label:`IftaLabel PT Options`,component:v,data:S(`IftaLabel`)}]}}},H={class:`doc-main`};function U(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,H,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`IftaLabel Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var W=s(V,[[`render`,U]]),G={};function K(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var q=s(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:b(`IftaLabel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:x(`IftaLabel`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`iftalabel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:q}]}]}}},Y={class:`doc-main`};function X(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Y,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`IftaLabel Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var Z=s(J,[[`render`,X]]),Q={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`invalid`,label:`Invalid`,component:L},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:W,themingDoc:Z}}};function $(e,t,n,r,i,o){return l(),a(y,{title:`Vue Ifta Label`,header:`IftaLabel`,description:`IftaLabel is used to create infield top aligned labels`,componentDocs:i.docs,ptTabComponent:i.ptComponent,apiDocs:[`IftaLabel`],themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var te=s(Q,[[`render`,$]]);export{te as default};