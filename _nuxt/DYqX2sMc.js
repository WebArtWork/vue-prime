import{Nt as e,Q as t,R as n,d as r,p as i,r as a,u as o,v as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./BJe5RCUZ.js";import{t as d}from"./BDNMzG2s.js";import{n as f,r as p,t as m}from"./BGi-knRH.js";import{t as h}from"./BJ_cuMFF.js";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{t as y}from"./DL-XYGXz.js";var b={};function x(i,a){let d=u,f=_;return n(),r(f,e(c(i.$attrs)),{default:t(()=>[o(`p`,null,[a[1]||=s(`A complete example using PrimeVue with auto imports is available at the `,-1),l(d,{to:`/playground`},{default:t(()=>[...a[0]||=[s(`playground`,-1)]]),_:1}),a[2]||=s(`.`,-1)])]),_:1},16)}var S=d(b,[[`render`,x]]),C={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
import InputText from '@wawjs/vue-prime/inputtext';
import Button from '@wawjs/vue-prime/button';
import App from './App.vue'
const app = createApp(App);

app.use(PrimeVue);
app.component('InputText', InputText);
app.component('Button', Button);
`}}}};function w(r,s,u,d,f,p){let m=_,h=y;return n(),i(a,null,[l(m,e(c(r.$attrs)),{default:t(()=>[...s[0]||=[o(`p`,null,`PrimeVue components need to be imported and configured individually. In the next section, we'll cleanup the code using auto imports.`,-1)]]),_:1},16),l(h,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var T=d(C,[[`render`,w]]),E={data(){return{code1:{basic:`
npm i unplugin-vue-components -D
npm i @wawjs/vue-prime-auto-import-resolver -D
`},code2:{basic:`
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite';
import {PrimeVueResolver} from '@wawjs/vue-prime-auto-import-resolver';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    Components({
      resolvers: [
        PrimeVueResolver()
      ]
    })
  ]
})
`},code3:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
import App from './App.vue'
const app = createApp(App);

app.use(PrimeVue);
`}}}};function D(i,a,u,d,f,p){let m=y,h=_;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(` The `),o(`a`,{href:`https://github.com/unplugin/unplugin-vue-components`,target:`_blank`,rel:`noopener noreferrer`},`unplugin-vue-components`),s(` library can automatically import and register PrimeVue components with the help of `),o(`i`,null,`@wawjs/vue-prime-auto-import-resolver`),s(`. Begin with installing the packages as dev dependencies. `)],-1),l(m,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=o(`p`,null,[s(`Next step would be adding the `),o(`i`,null,`PrimeVueResolver`),s(` at vite.config using the `),o(`i`,null,`Components`),s(` plugin.`)],-1),l(m,{code:f.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[2]||=o(`p`,null,[s(` That's it, now the initialization code can be refactored as the following. For configuration like namespacing, visit the `),o(`a`,{href:`https://github.com/unplugin/unplugin-vue-components?tab=readme-ov-file#configuration`,target:`_blank`,rel:`noopener noreferrer`},`official documentation`),s(`. `)],-1),l(m,{code:f.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var O=d(E,[[`render`,D]]),k={components:{DocCopyMarkdown:h},data(){return{docs:[{id:`overview`,label:`Overview`,component:T},{id:`unplugin`,label:`Unplugin`,component:O},{id:`example`,label:`Example`,component:S}]}}},A={class:`doc`},j={class:`doc-main`},M={class:`doc-intro`},N={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function P(e,r,c,u,d,_){let y=p,b=f,x=m,S=h,C=g,w=v;return n(),i(a,null,[l(x,null,{default:t(()=>[l(y,null,{default:t(()=>[...r[0]||=[s(`Auto Import - PrimeVue`,-1)]]),_:1}),l(b,{name:`description`,content:`On-demand PrimeVue components with auto imports and tree-shaking.`})]),_:1}),o(`div`,A,[o(`div`,j,[o(`div`,M,[o(`div`,N,[r[1]||=o(`div`,{class:`flex-1`},[o(`h1`,null,`Auto Import`),o(`p`,null,`On-demand PrimeVue components with auto imports and tree-shaking.`)],-1),l(S,{docType:`page`,class:`flex-shrink-0`})])]),l(C,{docs:d.docs},null,8,[`docs`])]),l(w,{docs:d.docs},null,8,[`docs`])])],64)}var F=d(k,[[`render`,P]]);export{F as default};