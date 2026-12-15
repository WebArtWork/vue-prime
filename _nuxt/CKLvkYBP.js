//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./DOkw7HVA.js";import{t as g}from"./B0BQsp6O.js";import{r as _,t as v}from"./CX0eGGVu.js";import{n as y,r as b,t as x}from"./BVho7Rb6.js";import{t as S}from"./DPxNq1LU.js";import{t as C}from"./D16u7m1l.js";var w={data(){return{code:{basic:`
<ProgressSpinner aria-label="Loading" />
`}}}};function T(e,r,i,s,c,f){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(`ProgressSpinner components uses `),t(`i`,null,`progressbar`),n(` role. Value to describe the component can be defined using `),t(`i`,null,`aria-labelledby`),n(` and `),t(`i`,null,`aria-label`),n(` props.`)],-1),o(h,u({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`p`,null,`Component does not include any interactive elements.`,-1)]),_:1},16)}var E=s(w,[[`render`,T]]),D={data(){return{code:{basic:`
<ProgressSpinner />
`,options:`
<template>
    <div class="card flex justify-center">
        <ProgressSpinner />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ProgressSpinner />
    </div>
</template>

<script setup>
<\/script>
`}}}},O={class:`card flex justify-center`};function k(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`An infinite spin animation is displayed by default.`,-1)]]),_:1},16),t(`div`,O,[o(g)]),o(h,{code:f.code},null,8,[`code`])],64)}var A=s(D,[[`render`,k]]),j={data(){return{code:{basic:`
<ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent"
    animationDuration=".5s" aria-label="Custom ProgressSpinner" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent"
            animationDuration=".5s" aria-label="Custom ProgressSpinner" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ProgressSpinner style="width: 50px; height: 50px" strokeWidth="8" fill="transparent"
            animationDuration=".5s" aria-label="Custom ProgressSpinner" />
    </div>
</template>

<script setup>
<\/script>
`}}}},M={class:`card flex justify-center`};function N(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`ProgressSpinner can be customized with styling property like `),t(`i`,null,`style`),n(`, `),t(`i`,null,`strokeWidth`),n(),t(`i`,null,`fill`),n(` and `),t(`i`,null,`animationDuration`),n(`.`)],-1)]]),_:1},16),t(`div`,M,[o(g,{style:{width:`50px`,height:`50px`},strokeWidth:`8`,fill:`transparent`,animationDuration:`.5s`,"aria-label":`Custom ProgressSpinner`})]),o(h,{code:m.code},null,8,[`code`])],64)}var P=s(j,[[`render`,N]]),F={data(){return{code:{basic:`
import ProgressSpinner from '@wawjs/vue-prime/progressspinner';
`}}}};function ee(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(h,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=s(F,[[`render`,ee]]),L={data(){return{docs:[{data:x(`ProgressSpinner`),key:`ProgressSpinner`}]}}};function R(e,t,n,r,i,s){return l(),a(S,{docs:i.docs},{default:d(()=>[o(g)]),_:1},8,[`docs`])}var z=s(L,[[`render`,R]]),B={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:z},{id:`pt.doc.progressspinner`,label:`ProgressSpinner PT Options`,component:_,data:x(`ProgressSpinner`)}]}}},V={class:`doc-main`};function H(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,V,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ProgressSpinner Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var U=s(B,[[`render`,H]]),W={};function G(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var K=s(W,[[`render`,G]]),q={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:y(`ProgressSpinner`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:b(`ProgressSpinner`)},{id:`theming.preset`,label:`Built-in Presets`,component:C,data:`progressspinner`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:K}]}]}}},J={class:`doc-main`};function Y(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,J,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ProgressSpinner Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var X=s(q,[[`render`,Y]]),Z={data(){return{docs:[{id:`import`,label:`Import`,component:I},{id:`basic`,label:`Basic`,component:A},{id:`custom`,label:`Custom`,component:P},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:U,themingDoc:X}}};function Q(e,t,n,r,i,o){return l(),a(v,{title:`Vue ProgressSpinner Component`,header:`ProgressSpinner`,description:`ProgressSpinner is a process status indicator.`,componentDocs:i.docs,apiDocs:[`ProgressSpinner`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var $=s(Z,[[`render`,Q]]);export{$ as default};