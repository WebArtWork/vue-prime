import{Nt as e,Q as t,R as n,d as r,p as i,r as a,u as o,v as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./BJe5RCUZ.js";import{t as d}from"./BESMw2Ru.js";import{t as f}from"./BDNMzG2s.js";import{t as p}from"#entry";import{n as m,r as h,t as g}from"./BGi-knRH.js";import{t as _}from"./BJ_cuMFF.js";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{t as x}from"./DL-XYGXz.js";var S={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}]}}},C={class:`card flex justify-center`};function w(r,u,f,p,m,h){let g=y,_=d;return n(),i(a,null,[l(g,e(c(r.$attrs)),{default:t(()=>[...u[1]||=[o(`p`,null,[s(` The term `),o(`i`,null,`unstyled`),s(` is used to define an alternative styling approach instead of the default theming with design tokens. In unstyled mode the css variables of the design tokens and the css rule sets that utilize them are not included. Here is an example of an Unstyled Select, the core functionality and accessibility is provided whereas styling is not included. Unstyled components still need to be styled on your end, in the next sections, we'll cover the styling solutions for both modes. `)],-1)]]),_:1},16),o(`div`,C,[l(_,{modelValue:m.selectedCity,"onUpdate:modelValue":u[0]||=e=>m.selectedCity=e,options:m.cities,optionLabel:`name`,placeholder:`Unstyled Select`,unstyled:``},null,8,[`modelValue`,`options`])])],64)}var T=f(S,[[`render`,w]]),E={data(){return{code:{basic:`
<Button
    label="Search"
    icon="pi pi-search"
    unstyled
    pt:root="bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2"
    pt:label="text-white font-bold text-lg"
    pt:icon="text-white text-xl"
/>
`}}}},D={class:`card flex justify-center`};function O(i,a,d,f,m,h){let g=u,_=p,v=x,b=y;return n(),r(b,e(c(i.$attrs)),{default:t(()=>[o(`p`,null,[a[2]||=s(` Here is a sample that styles a button component with Tailwind CSS using `,-1),l(g,{to:`/passthrough`},{default:t(()=>[...a[0]||=[s(`pass through`,-1)]]),_:1}),a[3]||=s(` attributes. Before beginning, head over to the the pass through section at `,-1),l(g,{to:`/button`},{default:t(()=>[...a[1]||=[s(`button`,-1)]]),_:1}),a[4]||=s(` documentation to learn more about the components internals section. We'll be using the `,-1),a[5]||=o(`i`,null,`root`,-1),a[6]||=s(`, `,-1),a[7]||=o(`i`,null,`label`,-1),a[8]||=s(` and `,-1),a[9]||=o(`i`,null,`icon`,-1),a[10]||=s(` elements to add a custom style. `,-1)]),o(`div`,D,[l(_,{label:`Search`,icon:`pi pi-search`,unstyled:``,"pt:root":`bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2`,"pt:label":`text-white font-bold text-lg`,"pt:icon":`text-white text-xl`})]),l(v,{code:m.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var k=f(E,[[`render`,O]]),A={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, {
    unstyled: true,
    pt: {
        button: {
            root: 'bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2',
            label: 'text-white font-bold text-lg',
            icon: 'text-white text-xl'
        },
        panel: {
            header: 'bg-primary text-primary-contrast border-primary',
            content: 'border-primary text-lg text-primary-700',
            title: 'bg-primary text-primary-contrast text-xl',
            pcToggleButton: {
                root: 'bg-primary text-primary-contrast hover:text-primary hover:bg-primary-contrast'
            }
        }
    }
});
`}}}};function j(r,u,d,f,p,m){let h=y,g=x;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` A global configuration can be created at application level to avoid repetition via the global `),o(`i`,null,`pt`),s(` option so that the styles can be shared from a single location. A particular component can still override a global configuration with its own `),o(`i`,null,`pt`),s(` property. `)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var M=f(A,[[`render`,j]]),N={data(){return{code1:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { unstyled: true });
`},code2:{basic:`
<Button label="Check" icon="pi pi-check" unstyled></Button>
`}}}},P={class:`card flex justify-center`};function F(i,a,u,d,f,m){let h=x,g=p,_=y;return n(),r(_,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(`Unstyled mode is enabled for the whole suite by enabling `),o(`i`,null,`unstyled`),s(` option during PrimeVue installation.`)],-1),l(h,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=o(`p`,null,[s(`Alternatively even in the default styled mode, a particular component can still be used as unstyled by adding the `),o(`i`,null,`unstyled`),s(` prop of the component.`)],-1),o(`div`,P,[l(g,{label:`Check`,icon:`pi pi-check`,unstyled:``})]),l(h,{code:f.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var I=f(N,[[`render`,F]]),L={};function R(i,a){let l=y;return n(),r(l,e(c(i.$attrs)),{default:t(()=>[...a[0]||=[o(`p`,null,[s(` Tailwind CSS is perfect fit for the unstyled mode, PrimeTek has initiated a new UI library called `),o(`a`,{href:`https://volt.primevue.org`,target:`_blank`,rel:`noopener noreferrer`},`Volt`),s(` based on the unstyled PrimeVue and Tailwind CSS v4. Volt follows the code ownership model where the components are located in the application codebase rather than node_modules. All components within Volt are essentially wrapped versions of the unstyled PrimeVue equivalents, with an added layer of theming through Tailwind CSS v4. This approach, along with the templating features, offers complete control over the theming and presentation. `)],-1)]]),_:1},16)}var z=f(L,[[`render`,R]]),B={components:{DocCopyMarkdown:_},data(){return{docs:[{id:`architecture`,label:`Architecture`,component:T},{id:`setup`,label:`Setup`,component:I},{id:`example`,label:`Example`,component:k},{id:`global`,label:`Global`,component:M},{id:`volt`,label:`Volt`,component:z}]}}},V={class:`doc`},H={class:`doc-main`},U={class:`doc-intro`},W={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function G(e,r,a,c,u,d){let f=h,p=m,y=g,x=_,S=v,C=b;return n(),i(`div`,null,[l(y,null,{default:t(()=>[l(f,null,{default:t(()=>[...r[0]||=[s(`Unstyled - PrimeVue`,-1)]]),_:1}),l(p,{name:`description`,content:`Theming PrimeVue with alternative styling approaches.`})]),_:1}),o(`div`,V,[o(`div`,H,[o(`div`,U,[o(`div`,W,[r[1]||=o(`div`,{class:`flex-1`},[o(`h1`,null,`Unstyled Mode`),o(`p`,null,`Theming PrimeVue with alternative styling approaches.`)],-1),l(x,{docType:`page`,class:`flex-shrink-0`})])]),l(S,{docs:u.docs},null,8,[`docs`])]),l(C,{docs:u.docs},null,8,[`docs`])])])}var K=f(B,[[`render`,G]]);export{K as default};