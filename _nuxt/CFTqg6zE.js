//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,br as c,c as l,hn as u,jr as d,lr as f,nr as p,pn as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./DOkw7HVA.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as S,r as C,t as w}from"./BVho7Rb6.js";import{t as T}from"./D16u7m1l.js";var E={};function D(e,r){return f(),a(_,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(`Ripple element has the `),t(`i`,null,`aria-hidden`),n(` attribute as true so that it gets ignored by the screen readers.`)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var O=s(E,[[`render`,D]]),k={data(){return{code:{basic:`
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
`}}}};function A(a,s,c,l,p,g){return f(),e(i,null,[o(_,d(r(a.$attrs)),{default:h(()=>[t(`p`,null,[s[1]||=n(`To start with, Ripple needs to be enabled globally. See the `,-1),u(m,{to:`/configuration/#ripple`},{default:h(()=>[...s[0]||=[n(`Configuration API`,-1)]]),_:1}),s[2]||=n(` for details.`,-1)])]),_:1},16),o(y,{code:p.code,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var j=s(k,[[`render`,A]]),M={data(){return{code:{basic:`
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
`}}}},N={class:`card flex flex-col gap-4 items-center`},P={class:`flex justify-center gap-2`},F={class:`box`,style:{border:`1px solid rgba(75, 175, 80, 0.3)`,"--p-ripple-background":`rgba(75, 175, 80, 0.3)`}},I={class:`box`,style:{border:`1px solid rgba(255, 193, 6, 0.3)`,"--p-ripple-background":`rgba(255, 193, 6, 0.3)`}},L={class:`box`,style:{border:`1px solid rgba(156, 39, 176, 0.3)`,"--p-ripple-background":`rgba(156, 39, 176, 0.3)`}};function R(a,s,u,p,m,g){let v=l;return f(),e(i,null,[o(_,d(r(a.$attrs)),{default:h(()=>[...s[0]||=[t(`p`,null,[n(`Default styling of the animation adds a shade of white. This can easily be customized using css that changes the color of `),t(`i`,null,`p-ink`),n(` element.`)],-1)]]),_:1},16),t(`div`,N,[s[4]||=t(`span`,null,[n(`Ripple option at the `),t(`span`,{class:`mx-1 h-8 w-8 rounded-border inline-flex items-center justify-center bg-primary text-primary-contrast`},[t(`i`,{class:`pi pi-palette`})]),n(` configurator needs to be turned on for the demo.`)],-1),t(`div`,P,[c((f(),e(`div`,F,[...s[1]||=[n(`Green`,-1)]])),[[v]]),c((f(),e(`div`,I,[...s[2]||=[n(`Orange`,-1)]])),[[v]]),c((f(),e(`div`,L,[...s[3]||=[n(`Purple`,-1)]])),[[v]])])]),o(y,{code:m.code},null,8,[`code`])],64)}var z=s(M,[[`render`,R],[`__scopeId`,`data-v-82b88514`]]),B={data(){return{code:{basic:`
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
`}}}},ee={class:`card flex flex-col items-center gap-4`},V={class:`ripple-box`};function H(a,s,u,p,m,g){let v=l;return f(),e(i,null,[o(_,d(r(a.$attrs)),{default:h(()=>[...s[0]||=[t(`p`,null,[n(`Ripple is enabled by adding add `),t(`i`,null,`p-ripple`),n(` class to the target and attach the directive with the v- prefix.`)],-1)]]),_:1},16),t(`div`,ee,[s[2]||=t(`span`,null,[n(`Ripple option at the `),t(`span`,{class:`mx-1 h-8 w-8 rounded-border inline-flex items-center justify-center bg-primary text-primary-contrast`},[t(`i`,{class:`pi pi-palette`})]),n(` configurator needs to be turned on for the demo.`)],-1),c((f(),e(`div`,V,[...s[1]||=[n(`Default`,-1)]])),[[v]])]),o(y,{code:m.code},null,8,[`code`])],64)}var U=s(B,[[`render`,H],[`__scopeId`,`data-v-02c710c9`]]),W={data(){return{code1:{basic:`
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';
const app = createApp(App);

app.use(PrimeVue, { ripple: true });
`},code2:{basic:`
import Ripple from '@wawjs/vue-prime/ripple';

app.directive('ripple', Ripple);
`}}}};function G(e,i,s,c,l,u){return f(),a(_,d(r(e.$attrs)),{default:h(()=>[i[0]||=t(`p`,null,`Ripple is an optional animation for the supported components such as buttons. It is disabled by default and needs to be enabled at your app's entry file (e.g. main.js) during the PrimeVue setup.`,-1),o(y,{code:l.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),i[1]||=t(`p`,null,[n(`Ripple describes how to use it with your own components and standard elements that needs to be imported and configured with a name of your choice. Global configuration is done with the `),t(`i`,null,`app.directive`),n(` function.`)],-1),o(y,{code:l.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var K=s(W,[[`render`,G]]),q={data(){return{docs:[{id:`pt.doc.ripple`,label:`Ripple PT Options`,component:b,data:w(`Ripple`)}]}}},J={class:`doc-main`};function Y(n,r,a,s,c,l){return f(),e(i,null,[t(`div`,J,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Ripple Pass Through`)],-1),o(g,{docs:c.docs},null,8,[`docs`])]),o(v,{docs:c.docs},null,8,[`docs`])],64)}var X=s(q,[[`render`,Y]]),Z={};function Q(e,i){return f(),a(_,d(r(e.$attrs)),{default:h(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=s(Z,[[`render`,Q]]),te={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:S(`Ripple`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:C(`Ripple`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`ripple`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ne={class:`doc-main`};function re(n,r,a,s,c,l){return f(),e(i,null,[t(`div`,ne,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Ripple Theming`)],-1),o(g,{docs:c.docs},null,8,[`docs`])]),o(v,{docs:c.docs},null,8,[`docs`])],64)}var ie=s(te,[[`render`,re]]),ae={data(){return{docs:[{id:`import`,label:`Import`,component:K},{id:`configuration`,label:`Configuration`,component:j},{id:`default`,label:`Default`,component:U},{id:`custom`,label:`Custom`,component:z},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:X,themingDoc:ie}}};function oe(e,t,n,r,i,o){return f(),a(x,{title:`Vue Ripple Component`,header:`Ripple`,description:`Ripple directive adds ripple effect to the host element.`,componentDocs:i.docs,apiDocs:[`Ripple`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var se=s(ae,[[`render`,oe]]);export{se as default};