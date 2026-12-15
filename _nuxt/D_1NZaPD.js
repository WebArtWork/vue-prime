//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,hn as l,jr as u,lr as d,pn as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./DOkw7HVA.js";import{n as v,r as y,t as b}from"./ES4xfkVw.js";var x={};function S(e,t){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[n(`p`,null,[t[1]||=r(`A complete example using PrimeVue with auto imports is available at the `,-1),l(f,{to:`/playground`},{default:p(()=>[...t[0]||=[r(`playground`,-1)]]),_:1}),t[2]||=r(`.`,-1)])]),_:1},16)}var C=c(x,[[`render`,S]]),w={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
import InputText from '@wawjs/vue-prime/inputtext';
import Button from '@wawjs/vue-prime/button';
import App from './App.vue'
const app = createApp(App);

app.use(PrimeVue);
app.component('InputText', InputText);
app.component('Button', Button);
`}}}};function T(e,r,o,c,l,f){return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...r[0]||=[n(`p`,null,`PrimeVue components need to be imported and configured individually. In the next section, we'll cleanup the code using auto imports.`,-1)]]),_:1},16),s(_,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var E=c(w,[[`render`,T]]),D={data(){return{code1:{basic:`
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
`}}}};function O(e,t,a,c,l,f){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[t[0]||=n(`p`,null,[r(` The `),n(`a`,{href:`https://github.com/unplugin/unplugin-vue-components`,target:`_blank`,rel:`noopener noreferrer`},`unplugin-vue-components`),r(` library can automatically import and register PrimeVue components with the help of `),n(`i`,null,`@wawjs/vue-prime-auto-import-resolver`),r(`. Begin with installing the packages as dev dependencies. `)],-1),s(_,{code:l.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=n(`p`,null,[r(`Next step would be adding the `),n(`i`,null,`PrimeVueResolver`),r(` at vite.config using the `),n(`i`,null,`Components`),r(` plugin.`)],-1),s(_,{code:l.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[2]||=n(`p`,null,[r(` That's it, now the initialization code can be refactored as the following. For configuration like namespacing, visit the `),n(`a`,{href:`https://github.com/unplugin/unplugin-vue-components?tab=readme-ov-file#configuration`,target:`_blank`,rel:`noopener noreferrer`},`official documentation`),r(`. `)],-1),s(_,{code:l.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var k=c(D,[[`render`,O]]),A={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`overview`,label:`Overview`,component:E},{id:`unplugin`,label:`Unplugin`,component:k},{id:`example`,label:`Example`,component:C}]}}},j={class:`doc`},M={class:`doc-main`},N={class:`doc-intro`},P={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function F(i,o,c,l,u,f){return d(),t(a,null,[s(b,null,{default:p(()=>[s(y,null,{default:p(()=>[...o[0]||=[r(`Auto Import - PrimeVue`,-1)]]),_:1}),s(v,{name:`description`,content:`On-demand PrimeVue components with auto imports and tree-shaking.`})]),_:1}),n(`div`,j,[n(`div`,M,[n(`div`,N,[n(`div`,P,[o[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Auto Import`),n(`p`,null,`On-demand PrimeVue components with auto imports and tree-shaking.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(m,{docs:u.docs},null,8,[`docs`])]),s(g,{docs:u.docs},null,8,[`docs`])])],64)}var I=c(A,[[`render`,F]]);export{I as default};