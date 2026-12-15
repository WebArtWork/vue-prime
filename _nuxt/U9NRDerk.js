//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,hn as l,jr as u,lr as d,pn as f,t as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./Djgj69vt.js";import{t as y}from"./DOkw7HVA.js";import{n as b,r as x,t as S}from"./ES4xfkVw.js";var C={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}]}}},w={class:`card flex justify-center`};function T(e,o,c,l,f,p){return d(),t(a,null,[s(g,u(i(e.$attrs)),{default:m(()=>[...o[1]||=[n(`p`,null,[r(` The term `),n(`i`,null,`unstyled`),r(` is used to define an alternative styling approach instead of the default theming with design tokens. In unstyled mode the css variables of the design tokens and the css rule sets that utilize them are not included. Here is an example of an Unstyled Select, the core functionality and accessibility is provided whereas styling is not included. Unstyled components still need to be styled on your end, in the next sections, we'll cover the styling solutions for both modes. `)],-1)]]),_:1},16),n(`div`,w,[s(v,{modelValue:f.selectedCity,"onUpdate:modelValue":o[0]||=e=>f.selectedCity=e,options:f.cities,optionLabel:`name`,placeholder:`Unstyled Select`,unstyled:``},null,8,[`modelValue`,`options`])])],64)}var E=c(C,[[`render`,T]]),D={data(){return{code:{basic:`
<Button
    label="Search"
    icon="pi pi-search"
    unstyled
    pt:root="bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2"
    pt:label="text-white font-bold text-lg"
    pt:icon="text-white text-xl"
/>
`}}}},O={class:`card flex justify-center`};function k(e,t,a,c,h,_){return d(),o(g,u(i(e.$attrs)),{default:m(()=>[n(`p`,null,[t[2]||=r(` Here is a sample that styles a button component with Tailwind CSS using `,-1),l(f,{to:`/passthrough`},{default:m(()=>[...t[0]||=[r(`pass through`,-1)]]),_:1}),t[3]||=r(` attributes. Before beginning, head over to the the pass through section at `,-1),l(f,{to:`/button`},{default:m(()=>[...t[1]||=[r(`button`,-1)]]),_:1}),t[4]||=r(` documentation to learn more about the components internals section. We'll be using the `,-1),t[5]||=n(`i`,null,`root`,-1),t[6]||=r(`, `,-1),t[7]||=n(`i`,null,`label`,-1),t[8]||=r(` and `,-1),t[9]||=n(`i`,null,`icon`,-1),t[10]||=r(` elements to add a custom style. `,-1)]),n(`div`,O,[s(p,{label:`Search`,icon:`pi pi-search`,unstyled:``,"pt:root":`bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2`,"pt:label":`text-white font-bold text-lg`,"pt:icon":`text-white text-xl`})]),s(y,{code:h.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var A=c(D,[[`render`,k]]),j={data(){return{code:{basic:`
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
`}}}};function M(e,o,c,l,f,p){return d(),t(a,null,[s(g,u(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(` A global configuration can be created at application level to avoid repetition via the global `),n(`i`,null,`pt`),r(` option so that the styles can be shared from a single location. A particular component can still override a global configuration with its own `),n(`i`,null,`pt`),r(` property. `)],-1)]]),_:1},16),s(y,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=c(j,[[`render`,M]]),P={data(){return{code1:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { unstyled: true });
`},code2:{basic:`
<Button label="Check" icon="pi pi-check" unstyled></Button>
`}}}},F={class:`card flex justify-center`};function I(e,t,a,c,l,f){return d(),o(g,u(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,[r(`Unstyled mode is enabled for the whole suite by enabling `),n(`i`,null,`unstyled`),r(` option during PrimeVue installation.`)],-1),s(y,{code:l.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=n(`p`,null,[r(`Alternatively even in the default styled mode, a particular component can still be used as unstyled by adding the `),n(`i`,null,`unstyled`),r(` prop of the component.`)],-1),n(`div`,F,[s(p,{label:`Check`,icon:`pi pi-check`,unstyled:``})]),s(y,{code:l.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var L=c(P,[[`render`,I]]),R={};function z(e,t){return d(),o(g,u(i(e.$attrs)),{default:m(()=>[...t[0]||=[n(`p`,null,[r(` Tailwind CSS is perfect fit for the unstyled mode, PrimeTek has initiated a new UI library called `),n(`a`,{href:`https://volt.primevue.org`,target:`_blank`,rel:`noopener noreferrer`},`Volt`),r(` based on the unstyled PrimeVue and Tailwind CSS v4. Volt follows the code ownership model where the components are located in the application codebase rather than node_modules. All components within Volt are essentially wrapped versions of the unstyled PrimeVue equivalents, with an added layer of theming through Tailwind CSS v4. This approach, along with the templating features, offers complete control over the theming and presentation. `)],-1)]]),_:1},16)}var B=c(R,[[`render`,z]]),V={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`architecture`,label:`Architecture`,component:E},{id:`setup`,label:`Setup`,component:L},{id:`example`,label:`Example`,component:A},{id:`global`,label:`Global`,component:N},{id:`volt`,label:`Volt`,component:B}]}}},H={class:`doc`},U={class:`doc-main`},W={class:`doc-intro`},G={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function K(i,a,o,c,l,u){return d(),t(`div`,null,[s(S,null,{default:m(()=>[s(x,null,{default:m(()=>[...a[0]||=[r(`Unstyled - PrimeVue`,-1)]]),_:1}),s(b,{name:`description`,content:`Theming PrimeVue with alternative styling approaches.`})]),_:1}),n(`div`,H,[n(`div`,U,[n(`div`,W,[n(`div`,G,[a[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Unstyled Mode`),n(`p`,null,`Theming PrimeVue with alternative styling approaches.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(h,{docs:l.docs},null,8,[`docs`])]),s(_,{docs:l.docs},null,8,[`docs`])])])}var q=c(V,[[`render`,K]]);export{q as default};