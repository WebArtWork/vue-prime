//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Yn as o,_ as s,hn as c,jr as l,lr as u,pn as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./DOkw7HVA.js";import{n as _,r as v,t as y}from"./ES4xfkVw.js";var b={data(){return{code:{basic:`
<body>
    <script src="https://unpkg.com/vue@3/dist/vue.global.js"><\/script>

    <div id="app">
    </div>

    <script>
        const { createApp, ref } = Vue;

        const app = createApp({
            setup() {

            }
        });

        app.mount('#app');
    <\/script>
</body>
`}}}};function x(e,s,c,d,p,h){return u(),t(a,null,[o(m,l(i(e.$attrs)),{default:f(()=>[...s[0]||=[n(`p`,null,[r(`Create an app container element and setup the application using `),n(`i`,null,`createApp`),r(`.`)],-1)]]),_:1},16),o(g,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var S=s(b,[[`render`,x]]),C={data(){return{code:{basic:`
<!DOCTYPE html>
<html lang="en">
    <head>
        <title>PrimeVue + CDN</title>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width" />
    </head>
    <body>
        <script src="https://unpkg.com/vue@3/dist/vue.global.js"><\/script>
        <script src="https://unpkg.com/primevue/umd/primevue.min.js"><\/script>
        <script src="https://unpkg.com/@wawjs/css-prime-themes/umd/aura.js"><\/script>

        <div id="app">
            <p-datepicker v-model="date"></p-datepicker>
            <br /><br />
            {{ date }}
        </div>

        <script>
            const { createApp, ref } = Vue;

            const app = createApp({
                setup() {
                const date = ref();

                return {
                    date
                };
                },
            });

            app.use(PrimeVue.Config, {
                theme: {
                    preset: PrimeUIX.Themes.Aura
                }
            });

            app.component('p-datepicker', PrimeVue.DatePicker);

            app.mount('#app');
        <\/script>
    </body>
</html>
`}}}};function w(e,s,c,d,p,h){return u(),t(a,null,[o(m,l(i(e.$attrs)),{default:f(()=>[...s[0]||=[n(`p`,null,[r(`A complete example using a PrimeVue DatePicker. You can also view this sample live at `),n(`a`,{href:`https://stackblitz.com/edit/web-platform-jt1jz4?file=index.html`,target:`_blank`,rel:`noopener noreferrer`},`Stackblitz`),r(`.`)],-1)]]),_:1},16),o(g,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var T=s(C,[[`render`,w]]),E={data(){return{code:{basic:`
app.use(PrimeVue.Config);
`}}}};function D(e,s,p,h,_,v){return u(),t(a,null,[o(m,l(i(e.$attrs)),{default:f(()=>[n(`p`,null,[s[1]||=r(`PrimeVue plugin is required to be installed as an application plugin to set up the default `,-1),c(d,{to:`/configuration`},{default:f(()=>[...s[0]||=[r(`configuration`,-1)]]),_:1}),s[2]||=r(`.`,-1)])]),_:1},16),o(g,{code:_.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var O=s(E,[[`render`,D]]),k={data(){return{code:{basic:`
https://unpkg.com/vue@3/dist/vue.global.js
https://unpkg.com/primevue/umd/primevue.min.js
https://unpkg.com/@wawjs/css-prime-themes/umd/aura.js  // see theming for alternatives
`}}}};function A(e,s,c,d,p,h){return u(),t(a,null,[o(m,l(i(e.$attrs)),{default:f(()=>[...s[0]||=[n(`p`,null,[r(` You can use PrimeVue and Vue.js from a CDN with a script tag. This approach does not involve any build step, and is suitable for enhancing static HTML. This guide uses `),n(`a`,{href:`https://www.unpkg.com/`,rel:`noopener noreferrer`},`unpkg`),r(` however other providers such as `),n(`a`,{href:`https://www.jsdelivr.com`,target:`_blank`,rel:`noopener noreferrer`},`jsdeliver`),r(` and `),n(`a`,{href:`https://cdnjs.com`,target:`_blank`,rel:`noopener noreferrer`},`cdnjs`),r(` can also be used. `)],-1)]]),_:1},16),o(g,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var j=s(k,[[`render`,A]]),M={data(){return{code:{basic:`
<!-- <script src="https://unpkg.com/@wawjs/css-prime-themes/umd/{preset}.js"><\/script> -->

<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/aura.js"><\/script>
<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/lara.js"><\/script>
<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/nora.js"><\/script>
<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/material.js"><\/script>
`}}}};function N(e,r,s,c,d,p){return u(),t(a,null,[o(m,l(i(e.$attrs)),{default:f(()=>[...r[0]||=[n(`p`,null,`Include the theme preset via a script element after adding PrimeVue, valid options are Aura, Lara, Nora and Material.`,-1)]]),_:1},16),o(g,{code:d.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=s(M,[[`render`,N]]),F={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`script`,label:`Script`,component:j},{id:`createapp`,label:`CreateApp`,component:S},{id:`plugin`,label:`Plugin`,component:O},{id:`theming`,label:`Theming`,component:P},{id:`example`,label:`Example`,component:T}]}}},I={class:`doc`},L={class:`doc-main`},R={class:`doc-intro`},z={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function B(i,s,c,l,d,m){return u(),t(a,null,[o(y,null,{default:f(()=>[o(v,null,{default:f(()=>[...s[0]||=[r(`Install PrimeVue with CDN`,-1)]]),_:1}),o(_,{name:`description`,content:`Setting up PrimeVue in a project using CDN`})]),_:1}),n(`div`,I,[n(`div`,L,[n(`div`,R,[n(`div`,z,[s[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Install PrimeVue with CDN`),n(`p`,null,`Setting up PrimeVue in a project using CDN.`)],-1),o(e,{docType:`page`,class:`flex-shrink-0`})])]),o(p,{docs:d.docs},null,8,[`docs`])]),o(h,{docs:d.docs},null,8,[`docs`])])],64)}var V=s(F,[[`render`,B]]);export{V as default};