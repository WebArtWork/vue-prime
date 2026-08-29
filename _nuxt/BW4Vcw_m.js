import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./2BZXPMdV.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,r as b,t as x}from"./Dnb0vtka.js";import{t as S}from"./CIbnC4CV.js";import{t as C}from"./CiMBWsLk.js";var w={data(){return{code:{basic:`
<ProgressSpinner aria-label="Loading" />
`}}}};function T(e,a,o,l,d,f){let p=v,h=m;return n(),r(h,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[a[0]||=s(`h3`,null,`Screen Reader`,-1),a[1]||=s(`p`,null,[c(`ProgressSpinner components uses `),s(`i`,null,`progressbar`),c(` role. Value to describe the component can be defined using `),s(`i`,null,`aria-labelledby`),c(` and `),s(`i`,null,`aria-label`),c(` props.`)],-1),u(p,i({code:d.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),a[2]||=s(`h3`,null,`Keyboard Support`,-1),a[3]||=s(`p`,null,`Component does not include any interactive elements.`,-1)]),_:1},16)}var E=f(w,[[`render`,T]]),D={data(){return{code:{basic:`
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
`}}}},O={class:`card flex justify-center`};function k(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`An infinite spin animation is displayed by default.`,-1)]]),_:1},16),s(`div`,O,[u(_)]),u(y,{code:p.code},null,8,[`code`])],64)}var A=f(D,[[`render`,k]]),j={data(){return{code:{basic:`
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
`}}}},M={class:`card flex justify-center`};function N(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`ProgressSpinner can be customized with styling property like `),s(`i`,null,`style`),c(`, `),s(`i`,null,`strokeWidth`),c(),s(`i`,null,`fill`),c(` and `),s(`i`,null,`animationDuration`),c(`.`)],-1)]]),_:1},16),s(`div`,M,[u(y,{style:{width:`50px`,height:`50px`},strokeWidth:`8`,fill:`transparent`,animationDuration:`.5s`,"aria-label":`Custom ProgressSpinner`})]),u(b,{code:h.code},null,8,[`code`])],64)}var P=f(j,[[`render`,N]]),F={data(){return{code:{basic:`
import ProgressSpinner from '@wawjs/vue-prime/progressspinner';
`}}}};function I(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var L=f(F,[[`render`,I]]),R={data(){return{docs:[{data:x(`ProgressSpinner`),key:`ProgressSpinner`}]}}};function z(e,i,a,o,s,c){let l=d,f=S;return n(),r(f,{docs:s.docs},{default:t(()=>[u(l)]),_:1},8,[`docs`])}var B=f(R,[[`render`,z]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.progressspinner`,label:`ProgressSpinner PT Options`,component:g,data:x(`ProgressSpinner`)}]}}},H={class:`doc-main`};function U(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,H,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`ProgressSpinner Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var W=f(V,[[`render`,U]]),G={};function K(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var q=f(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`ProgressSpinner`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:g,data:b(`ProgressSpinner`)},{id:`theming.preset`,label:`Built-in Presets`,component:C,data:`progressspinner`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:q}]}]}}},Y={class:`doc-main`};function X(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Y,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`ProgressSpinner Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Z=f(J,[[`render`,X]]),Q={data(){return{docs:[{id:`import`,label:`Import`,component:L},{id:`basic`,label:`Basic`,component:A},{id:`custom`,label:`Custom`,component:P},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:W,themingDoc:Z}}};function $(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue ProgressSpinner Component`,header:`ProgressSpinner`,description:`ProgressSpinner is a process status indicator.`,componentDocs:o.docs,apiDocs:[`ProgressSpinner`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ee=f(Q,[[`render`,$]]);export{ee as default};