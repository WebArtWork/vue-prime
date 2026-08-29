import{Nt as e,Q as t,R as n,d as r,p as i,r as a,u as o,v as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./BJe5RCUZ.js";import{t as d}from"./BDNMzG2s.js";import{t as f}from"#entry";import{n as p,r as m,t as h}from"./BGi-knRH.js";import{t as g}from"./BJ_cuMFF.js";import{n as _,r as v,t as y}from"./YJ0vMrr-.js";import{t as b}from"./DL-XYGXz.js";var x={data(){return{code:{basic:`
# Using npm
npm install primevue @wawjs/css-prime-themes

# Using yarn
yarn add primevue @wawjs/css-prime-themes

# Using pnpm
pnpm add primevue @wawjs/css-prime-themes
`}}}};function S(r,u,d,f,p,m){let h=v,g=b;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(`PrimeVue is available for download on `),o(`a`,{href:`https://www.npmjs.com/package/primevue`},`npm registry`),s(`.`)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var C=d(x,[[`render`,S]]),w={};function T(i,a){let l=v;return n(),r(l,e(c(i.$attrs)),{default:t(()=>[...a[0]||=[o(`p`,{class:`mb-0`},[s(` We've created various samples for the popular options in the Vue ecosystem. Visit the `),o(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples`},`primevue-examples`),s(` repository for more samples including `),o(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples/tree/main/vite-quickstart`,target:`_blank`,rel:`noopener noreferrer`},`vite-quickstart`),s(` and `),o(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples/tree/main/vite-ts-quickstart`,target:`_blank`,rel:`noopener noreferrer`},`vite-ts-quickstart`),s(`. `)],-1)]]),_:1},16)}var E=d(w,[[`render`,T]]),D={},O={class:`leading-relaxed`};function k(i,a){let d=u,f=v;return n(),r(f,e(c(i.$attrs)),{default:t(()=>[a[5]||=o(`p`,null,`Welcome to the Prime UI Ecosystem! Once you have PrimeVue up and running, we recommend exploring the following resources to gain a deeper understanding of the library.`,-1),o(`ul`,O,[o(`li`,null,[l(d,{to:`/configuration`,class:`doc-link`},{default:t(()=>[...a[0]||=[s(`Global configuration`,-1)]]),_:1})]),o(`li`,null,[l(d,{to:`/autoimport`,class:`doc-link`},{default:t(()=>[...a[1]||=[s(`Auto imports with tree-shaking`,-1)]]),_:1})]),o(`li`,null,[l(d,{to:`/theming/styled`,class:`doc-link`},{default:t(()=>[...a[2]||=[s(`Customization of styles`,-1)]]),_:1})]),o(`li`,null,[l(d,{to:`/passthrough`,class:`doc-link`},{default:t(()=>[...a[3]||=[s(`Pass through attributes`,-1)]]),_:1})]),o(`li`,null,[l(d,{to:`/support`,class:`doc-link`},{default:t(()=>[...a[4]||=[s(`Getting support`,-1)]]),_:1})])])]),_:1},16)}var A=d(D,[[`render`,k]]),j={data(){return{code:{basic:`
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';

const app = createApp(App);
app.use(PrimeVue);
`}}}};function M(r,d,f,p,m,h){let g=u,_=v,y=b;return n(),i(a,null,[l(_,e(c(r.$attrs)),{default:t(()=>[o(`p`,null,[d[1]||=s(`PrimeVue plugin is required to be installed as an application plugin to set up the default `,-1),l(g,{to:`/configuration`},{default:t(()=>[...d[0]||=[s(`configuration`,-1)]]),_:1}),d[2]||=s(`. The plugin is lightweight, and only utilized for configuration purposes.`,-1)])]),_:1},16),l(y,{code:m.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=d(j,[[`render`,M]]),P={data(){return{code:{basic:`
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

const app = createApp(App);
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});
`}}}};function F(i,a,s,u,d,f){let p=b,m=v;return n(),r(m,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,`Configure PrimeVue to use a theme like Aura.`,-1),l(p,{code:d.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var I=d(P,[[`render`,F]]),L={data(){return{code:{basic:`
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
`}}}},R={class:`card flex justify-center`};function z(r,d,p,m,h,g){let _=u,y=v,x=f,S=b;return n(),i(a,null,[l(y,e(c(r.$attrs)),{default:t(()=>[o(`p`,null,[d[1]||=s(` Verify your setup by adding a component such as `,-1),l(_,{to:`/button`},{default:t(()=>[...d[0]||=[s(`Button`,-1)]]),_:1}),d[2]||=s(`. Each component can be imported and registered individually so that you only include what you use for bundle optimization. Import path is available in the documentation of the corresponding component. `,-1)])]),_:1},16),o(`div`,R,[l(x,{label:`Verify`})]),l(S,{code:h.code,importCode:``},null,8,[`code`])],64)}var B=d(L,[[`render`,z]]),V={};function H(r,u){let d=v;return n(),i(a,null,[l(d,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(`Watch the short video tutorial from Çağatay Çivici to setup PrimeVue in styled mode with `),o(`a`,{alt:`Create Vue App`,href:`https://github.com/vuejs/create-vue`},`Create-Vue`),s(`.`)],-1)]]),_:1},16),u[1]||=o(`div`,{class:`video-container`},[o(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/xW8EFqalm4I`,frameborder:`0`,allowfullscreen:``})],-1)],64)}var U=d(V,[[`render`,H]]),W={components:{DocCopyMarkdown:g},data(){return{docs:[{id:`download`,label:`Download`,component:C},{id:`theme`,label:`Plugin`,component:N},{id:`theme`,label:`Theme`,component:I},{id:`verify`,label:`Verify`,component:B},{id:`examples`,label:`Examples`,component:E},{id:`video`,label:`Video`,component:U},{id:`nextsteps`,label:`Next Steps`,component:A}]}}},G={class:`doc`},K={class:`doc-main`},q={class:`doc-intro`},J={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function Y(e,r,c,u,d,f){let v=m,b=p,x=h,S=g,C=_,w=y;return n(),i(a,null,[l(x,null,{default:t(()=>[l(v,null,{default:t(()=>[...r[0]||=[s(`Install PrimeVue with Vite`,-1)]]),_:1}),l(b,{name:`description`,content:`Setting up PrimeVue in a Vite project`})]),_:1}),o(`div`,G,[o(`div`,K,[o(`div`,q,[o(`div`,J,[r[1]||=o(`div`,{class:`flex-1`},[o(`h1`,null,`Install PrimeVue with Vite`),o(`p`,null,`Setting up PrimeVue in a Vite project.`)],-1),l(S,{docType:`page`,class:`flex-shrink-0`})])]),l(C,{docs:d.docs},null,8,[`docs`])]),l(w,{docs:d.docs},null,8,[`docs`])])],64)}var X=d(W,[[`render`,Y]]);export{X as default};