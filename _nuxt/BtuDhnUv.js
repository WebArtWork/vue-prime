import{$ as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./BJe5RCUZ.js";import{t as p}from"./BDNMzG2s.js";import{i as m}from"#entry";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{n as v,t as y}from"./UnDkH7mC.js";import{t as b}from"./DL-XYGXz.js";import{n as x,r as S,t as C}from"./Dnb0vtka.js";import{t as w}from"./CiMBWsLk.js";var T={};function E(e,t){let o=g;return r(),i(o,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[...t[0]||=[c(`h3`,null,`Screen Reader`,-1),c(`p`,null,[l(`Ripple element has the `),c(`i`,null,`aria-hidden`),l(` attribute as true so that it gets ignored by the screen readers.`)],-1),c(`h3`,null,`Keyboard Support`,-1),c(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{code:{basic:`
mounted() {
    this.$primevue.config.ripple = true;
}
`,options:`
mounted() {
    this.$primevue.config.ripple = true;
}
`,composition:`
import { usePrimeVue } from '@wawjs/vue-prime/config';

const PrimeVue = usePrimeVue();

PrimeVue.config.ripple = true;
`}}}};function k(e,i,a,p,m,h){let _=f,v=g,y=b;return r(),o(s,null,[d(v,t(u(e.$attrs)),{default:n(()=>[c(`p`,null,[i[1]||=l(`To start with, Ripple needs to be enabled globally. See the `,-1),d(_,{to:`/configuration/#ripple`},{default:n(()=>[...i[0]||=[l(`Configuration API`,-1)]]),_:1}),i[2]||=l(` for details.`,-1)])]),_:1},16),d(y,{code:m.code,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var A=p(O,[[`render`,k]]),j={data(){return{code:{basic:`
<div v-ripple class="box" style="border: 1px solid rgba(75, 175, 80, 0.3); --p-ripple-background: rgba(75, 175, 80, 0.3)">Green</div>
<div v-ripple class="box" style="border: 1px solid rgba(255, 193, 6, 0.3); --p-ripple-background: rgba(255, 193, 6, 0.3)">Orange</div>
<div v-ripple class="box" style="border: 1px solid rgba(156, 39, 176, 0.3); --p-ripple-background: rgba(156, 39, 176, 0.3)">Purple</div>
`,options:`
<template>
    <div class="flex justify-center items-center gap-2">
        <div v-ripple class="box" style="border: 1px solid rgba(75, 175, 80, 0.3); --p-ripple-background: rgba(75, 175, 80, 0.3)">Green</div>
        <div v-ripple class="box" style="border: 1px solid rgba(255, 193, 6, 0.3); --p-ripple-background: rgba(255, 193, 6, 0.3)">Orange</div>
        <div v-ripple class="box" style="border: 1px solid rgba(156, 39, 176, 0.3); --p-ripple-background: rgba(156, 39, 176, 0.3)">Purple</div>
    </div>
</template>

<style scoped>
.box {
    padding: 2rem;
    border-radius: 10px;
    width: 110px;
    text-align: center;
}
</style>
`,composition:`
<template>
    <div class="flex justify-center items-center gap-2">
        <div v-ripple class="box" style="border: 1px solid rgba(75, 175, 80, 0.3); --p-ripple-background: rgba(75, 175, 80, 0.3)">Green</div>
        <div v-ripple class="box" style="border: 1px solid rgba(255, 193, 6, 0.3); --p-ripple-background: rgba(255, 193, 6, 0.3)">Orange</div>
        <div v-ripple class="box" style="border: 1px solid rgba(156, 39, 176, 0.3); --p-ripple-background: rgba(156, 39, 176, 0.3)">Purple</div>
    </div>
</template>

<style scoped>
.box {
    padding: 2rem;
    border-radius: 10px;
    width: 110px;
    text-align: center;
}
</style>
`}}}},M={class:`card flex flex-col gap-4 items-center`},N={class:`flex justify-center gap-2`},P={class:`box`,style:{border:`1px solid rgba(75, 175, 80, 0.3)`,"--p-ripple-background":`rgba(75, 175, 80, 0.3)`}},F={class:`box`,style:{border:`1px solid rgba(255, 193, 6, 0.3)`,"--p-ripple-background":`rgba(255, 193, 6, 0.3)`}},I={class:`box`,style:{border:`1px solid rgba(156, 39, 176, 0.3)`,"--p-ripple-background":`rgba(156, 39, 176, 0.3)`}};function L(i,a,f,p,h,_){let v=g,y=b,x=m;return r(),o(s,null,[d(v,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`Default styling of the animation adds a shade of white. This can easily be customized using css that changes the color of `),c(`i`,null,`p-ink`),l(` element.`)],-1)]]),_:1},16),c(`div`,M,[a[4]||=c(`span`,null,[l(`Ripple option at the `),c(`span`,{class:`mx-1 h-8 w-8 rounded-border inline-flex items-center justify-center bg-primary text-primary-contrast`},[c(`i`,{class:`pi pi-palette`})]),l(` configurator needs to be turned on for the demo.`)],-1),c(`div`,N,[e((r(),o(`div`,P,[...a[1]||=[l(`Green`,-1)]])),[[x]]),e((r(),o(`div`,F,[...a[2]||=[l(`Orange`,-1)]])),[[x]]),e((r(),o(`div`,I,[...a[3]||=[l(`Purple`,-1)]])),[[x]])])]),d(y,{code:h.code},null,8,[`code`])],64)}var R=p(j,[[`render`,L],[`__scopeId`,`data-v-82b88514`]]),ee={data(){return{code:{basic:`
<div v-ripple class="ripple-box">Default</div>
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <div v-ripple class="ripple-box">Default</div>
    </div>
</template>

<script>
<\/script>

<style scoped>
.ripple-box {
    display: flex;
    user-select: none;
    justify-content: center;
    align-items: center;
    padding: 3rem;
    font-weight: bold;
    background: var(--p-content-background);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-content-border-radius);
}
</style>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <div v-ripple class="ripple-box">Default</div>
    </div>
</template>

<script setup>
<\/script>

<style scoped>
.ripple-box {
    display: flex;
    user-select: none;
    justify-content: center;
    align-items: center;
    padding: 3rem;
    font-weight: bold;
    background: var(--p-content-background);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-content-border-radius);
}
</style>
`}}}},z={class:`card flex flex-col items-center gap-4`},B={class:`ripple-box`};function V(i,a,f,p,h,_){let v=g,y=b,x=m;return r(),o(s,null,[d(v,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`Ripple is enabled by adding add `),c(`i`,null,`p-ripple`),l(` class to the target and attach the directive with the v- prefix.`)],-1)]]),_:1},16),c(`div`,z,[a[2]||=c(`span`,null,[l(`Ripple option at the `),c(`span`,{class:`mx-1 h-8 w-8 rounded-border inline-flex items-center justify-center bg-primary text-primary-contrast`},[c(`i`,{class:`pi pi-palette`})]),l(` configurator needs to be turned on for the demo.`)],-1),e((r(),o(`div`,B,[...a[1]||=[l(`Default`,-1)]])),[[x]])]),d(y,{code:h.code},null,8,[`code`])],64)}var H=p(ee,[[`render`,V],[`__scopeId`,`data-v-02c710c9`]]),U={data(){return{code1:{basic:`
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';
const app = createApp(App);

app.use(PrimeVue, { ripple: true });
`},code2:{basic:`
import Ripple from '@wawjs/vue-prime/ripple';

app.directive('ripple', Ripple);
`}}}};function W(e,a,o,s,f,p){let m=b,h=g;return r(),i(h,t(u(e.$attrs)),{default:n(()=>[a[0]||=c(`p`,null,`Ripple is an optional animation for the supported components such as buttons. It is disabled by default and needs to be enabled at your app's entry file (e.g. main.js) during the PrimeVue setup.`,-1),d(m,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=c(`p`,null,[l(`Ripple describes how to use it with your own components and standard elements that needs to be imported and configured with a name of your choice. Global configuration is done with the `),c(`i`,null,`app.directive`),l(` function.`)],-1),d(m,{code:f.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var G=p(U,[[`render`,W]]),K={data(){return{docs:[{id:`pt.doc.ripple`,label:`Ripple PT Options`,component:v,data:C(`Ripple`)}]}}},q={class:`doc-main`};function J(e,t,n,i,a,l){let u=h,f=_;return r(),o(s,null,[c(`div`,q,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Ripple Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var Y=p(K,[[`render`,J]]),X={};function Z(e,a){let o=g;return r(),i(o,t(u(e.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Q=p(X,[[`render`,Z]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`Ripple`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:S(`Ripple`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`ripple`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Q}]}]}}},te={class:`doc-main`};function ne(e,t,n,i,a,l){let u=h,f=_;return r(),o(s,null,[c(`div`,te,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Ripple Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var re=p($,[[`render`,ne]]),ie={data(){return{docs:[{id:`import`,label:`Import`,component:G},{id:`configuration`,label:`Configuration`,component:A},{id:`default`,label:`Default`,component:H},{id:`custom`,label:`Custom`,component:R},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:Y,themingDoc:re}}};function ae(e,t,n,a,o,s){let c=y;return r(),i(c,{title:`Vue Ripple Component`,header:`Ripple`,description:`Ripple directive adds ripple effect to the host element.`,componentDocs:o.docs,apiDocs:[`Ripple`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var oe=p(ie,[[`render`,ae]]);export{oe as default};