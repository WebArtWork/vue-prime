//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,hn as l,jr as u,lr as d,pn as f,t as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./DOkw7HVA.js";import{n as y,r as b,t as x}from"./ES4xfkVw.js";var S={data(){return{code:{basic:`
# Using npm
npm install primevue @wawjs/css-prime-themes

# Using yarn
yarn add primevue @wawjs/css-prime-themes

# Using pnpm
pnpm add primevue @wawjs/css-prime-themes
`}}}};function C(e,o,c,l,f,p){return d(),t(a,null,[s(g,u(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`PrimeVue is available for download on `),n(`a`,{href:`https://www.npmjs.com/package/primevue`},`npm registry`),r(`.`)],-1)]]),_:1},16),s(v,{code:f.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var w=c(S,[[`render`,C]]),T={};function E(e,t){return d(),o(g,u(i(e.$attrs)),{default:m(()=>[...t[0]||=[n(`p`,{class:`mb-0`},[r(` We've created various samples for the popular options in the Vue ecosystem. Visit the `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples`},`primevue-examples`),r(` repository for more samples including `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples/tree/main/laravel-quickstart`,target:`_blank`,rel:`noopener noreferrer`},`laravel-quickstart`),r(` and `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples/tree/main/inertia-quickstart`,target:`_blank`,rel:`noopener noreferrer`},`inertia-quickstart`),r(`. `)],-1)]]),_:1},16)}var D=c(T,[[`render`,E]]),O={},k={class:`leading-relaxed`};function A(e,t){return d(),o(g,u(i(e.$attrs)),{default:m(()=>[t[5]||=n(`p`,null,`Welcome to the Prime UI Ecosystem! Once you have PrimeVue up and running, we recommend exploring the following resources to gain a deeper understanding of the library.`,-1),n(`ul`,k,[n(`li`,null,[l(f,{to:`/configuration`,class:`doc-link`},{default:m(()=>[...t[0]||=[r(`Global configuration`,-1)]]),_:1})]),n(`li`,null,[l(f,{to:`/autoimport`,class:`doc-link`},{default:m(()=>[...t[1]||=[r(`Auto imports with tree-shaking`,-1)]]),_:1})]),n(`li`,null,[l(f,{to:`/theming/styled`,class:`doc-link`},{default:m(()=>[...t[2]||=[r(`Customization of styles`,-1)]]),_:1})]),n(`li`,null,[l(f,{to:`/passthrough`,class:`doc-link`},{default:m(()=>[...t[3]||=[r(`Pass through attributes`,-1)]]),_:1})]),n(`li`,null,[l(f,{to:`/support`,class:`doc-link`},{default:m(()=>[...t[4]||=[r(`Getting support`,-1)]]),_:1})])])]),_:1},16)}var j=c(O,[[`render`,A]]),M={data(){return{code:{basic:`
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';

const app = createApp(App);
app.use(PrimeVue);
`}}}};function N(e,o,c,p,h,_){return d(),t(a,null,[s(g,u(i(e.$attrs)),{default:m(()=>[n(`p`,null,[o[1]||=r(`PrimeVue plugin is required to be installed as an application plugin to set up the default `,-1),l(f,{to:`/configuration`},{default:m(()=>[...o[0]||=[r(`configuration`,-1)]]),_:1}),o[2]||=r(`. The plugin is lightweight, and only utilized for configuration purposes.`,-1)])]),_:1},16),s(v,{code:h.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=c(M,[[`render`,N]]),F={data(){return{code:{basic:`
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

const app = createApp(App);
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});
`}}}};function I(e,t,r,a,c,l){return d(),o(g,u(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,`Configure PrimeVue to use a theme like Aura.`,-1),s(v,{code:c.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var L=c(F,[[`render`,I]]),R={data(){return{code:{basic:`
import Button from "@wawjs/vue-prime/button"

const app = createApp(App);
app.component('Button', Button);
`,options:`
<template>
    <div class="card flex justify-center">
        <Button label="Verify" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button label="Verify" />
    </div>
</template>

<script setup>
<\/script>
`}}}},z={class:`card flex justify-center`};function B(e,o,c,h,_,y){return d(),t(a,null,[s(g,u(i(e.$attrs)),{default:m(()=>[n(`p`,null,[o[1]||=r(` Verify your setup by adding a component such as `,-1),l(f,{to:`/button`},{default:m(()=>[...o[0]||=[r(`Button`,-1)]]),_:1}),o[2]||=r(`. Each component can be imported and registered individually so that you only include what you use for bundle optimization. Import path is available in the documentation of the corresponding component. `,-1)])]),_:1},16),n(`div`,z,[s(p,{label:`Verify`})]),s(v,{code:_.code,importCode:``},null,8,[`code`])],64)}var V=c(R,[[`render`,B]]),H={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`download`,label:`Download`,component:w},{id:`theme`,label:`Plugin`,component:P},{id:`theme`,label:`Theme`,component:L},{id:`verify`,label:`Verify`,component:V},{id:`examples`,label:`Examples`,component:D},{id:`nextsteps`,label:`Next Steps`,component:j}]}}},U={class:`doc`},W={class:`doc-main`},G={class:`doc-intro`},K={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function q(i,o,c,l,u,f){return d(),t(a,null,[s(x,null,{default:m(()=>[s(b,null,{default:m(()=>[...o[0]||=[r(`Install PrimeVue with Laravel`,-1)]]),_:1}),s(y,{name:`description`,content:`Setting up PrimeVue in a Laravel project`})]),_:1}),n(`div`,U,[n(`div`,W,[n(`div`,G,[n(`div`,K,[o[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Install PrimeVue with Laravel`),n(`p`,null,`Setting up PrimeVue in a Laravel project.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(h,{docs:u.docs},null,8,[`docs`])]),s(_,{docs:u.docs},null,8,[`docs`])])],64)}var J=c(H,[[`render`,q]]);export{J as default};