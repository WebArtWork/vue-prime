import{Nt as e,Q as t,R as n,p as r,r as i,u as a,v as o,w as s,y as c}from"./C0jfPRRZ.js";import{t as l}from"./BJe5RCUZ.js";import{t as u}from"./BDNMzG2s.js";import{n as d,r as f,t as p}from"./BGi-knRH.js";import{t as m}from"./BJ_cuMFF.js";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{t as v}from"./DL-XYGXz.js";var y={data(){return{code:{basic:`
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
`}}}};function b(l,u,d,f,p,m){let h=g,_=v;return n(),r(i,null,[c(h,e(s(l.$attrs)),{default:t(()=>[...u[0]||=[a(`p`,null,[o(`Create an app container element and setup the application using `),a(`i`,null,`createApp`),o(`.`)],-1)]]),_:1},16),c(_,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var x=u(y,[[`render`,b]]),S={data(){return{code:{basic:`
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
`}}}};function C(l,u,d,f,p,m){let h=g,_=v;return n(),r(i,null,[c(h,e(s(l.$attrs)),{default:t(()=>[...u[0]||=[a(`p`,null,[o(`A complete example using a PrimeVue DatePicker. You can also view this sample live at `),a(`a`,{href:`https://stackblitz.com/edit/web-platform-jt1jz4?file=index.html`,target:`_blank`,rel:`noopener noreferrer`},`Stackblitz`),o(`.`)],-1)]]),_:1},16),c(_,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var w=u(S,[[`render`,C]]),T={data(){return{code:{basic:`
app.use(PrimeVue.Config);
`}}}};function E(u,d,f,p,m,h){let _=l,y=g,b=v;return n(),r(i,null,[c(y,e(s(u.$attrs)),{default:t(()=>[a(`p`,null,[d[1]||=o(`PrimeVue plugin is required to be installed as an application plugin to set up the default `,-1),c(_,{to:`/configuration`},{default:t(()=>[...d[0]||=[o(`configuration`,-1)]]),_:1}),d[2]||=o(`.`,-1)])]),_:1},16),c(b,{code:m.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var D=u(T,[[`render`,E]]),O={data(){return{code:{basic:`
https://unpkg.com/vue@3/dist/vue.global.js
https://unpkg.com/primevue/umd/primevue.min.js
https://unpkg.com/@wawjs/css-prime-themes/umd/aura.js  // see theming for alternatives
`}}}};function k(l,u,d,f,p,m){let h=g,_=v;return n(),r(i,null,[c(h,e(s(l.$attrs)),{default:t(()=>[...u[0]||=[a(`p`,null,[o(` You can use PrimeVue and Vue.js from a CDN with a script tag. This approach does not involve any build step, and is suitable for enhancing static HTML. This guide uses `),a(`a`,{href:`https://www.unpkg.com/`,rel:`noopener noreferrer`},`unpkg`),o(` however other providers such as `),a(`a`,{href:`https://www.jsdelivr.com`,target:`_blank`,rel:`noopener noreferrer`},`jsdeliver`),o(` and `),a(`a`,{href:`https://cdnjs.com`,target:`_blank`,rel:`noopener noreferrer`},`cdnjs`),o(` can also be used. `)],-1)]]),_:1},16),c(_,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var A=u(O,[[`render`,k]]),j={data(){return{code:{basic:`
<!-- <script src="https://unpkg.com/@wawjs/css-prime-themes/umd/{preset}.js"><\/script> -->

<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/aura.js"><\/script>
<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/lara.js"><\/script>
<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/nora.js"><\/script>
<script src="https://unpkg.com/@wawjs/css-prime-themes/umd/material.js"><\/script>
`}}}};function M(o,l,u,d,f,p){let m=g,h=v;return n(),r(i,null,[c(m,e(s(o.$attrs)),{default:t(()=>[...l[0]||=[a(`p`,null,`Include the theme preset via a script element after adding PrimeVue, valid options are Aura, Lara, Nora and Material.`,-1)]]),_:1},16),c(h,{code:f.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=u(j,[[`render`,M]]),P={components:{DocCopyMarkdown:m},data(){return{docs:[{id:`script`,label:`Script`,component:A},{id:`createapp`,label:`CreateApp`,component:x},{id:`plugin`,label:`Plugin`,component:D},{id:`theming`,label:`Theming`,component:N},{id:`example`,label:`Example`,component:w}]}}},F={class:`doc`},I={class:`doc-main`},L={class:`doc-intro`},R={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function z(e,s,l,u,g,v){let y=f,b=d,x=p,S=m,C=h,w=_;return n(),r(i,null,[c(x,null,{default:t(()=>[c(y,null,{default:t(()=>[...s[0]||=[o(`Install PrimeVue with CDN`,-1)]]),_:1}),c(b,{name:`description`,content:`Setting up PrimeVue in a project using CDN`})]),_:1}),a(`div`,F,[a(`div`,I,[a(`div`,L,[a(`div`,R,[s[1]||=a(`div`,{class:`flex-1`},[a(`h1`,null,`Install PrimeVue with CDN`),a(`p`,null,`Setting up PrimeVue in a project using CDN.`)],-1),c(S,{docType:`page`,class:`flex-shrink-0`})])]),c(C,{docs:g.docs},null,8,[`docs`])]),c(w,{docs:g.docs},null,8,[`docs`])])],64)}var B=u(P,[[`render`,z]]);export{B as default};