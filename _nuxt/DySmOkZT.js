//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./CedwN2Mo.js";import{t as g}from"./BSJ4lrrJ.js";import{t as _}from"./DOkw7HVA.js";import{r as v,t as y}from"./CX0eGGVu.js";import{n as b,t as x}from"./BVho7Rb6.js";import{t as S}from"./DPxNq1LU.js";var C={};function w(e,n){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...n[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,`Fluid does not require any roles and attributes.`,-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var T=s(C,[[`render`,w]]),E={data(){return{value:null,code:{basic:`
<div>
    <label for="non-fluid" class="font-bold mb-2 block">Non-Fluid</label>
    <InputText id="non-fluid" />
</div>

<div>
    <label for="fluid" class="font-bold mb-2 block">Fluid Prop</label>
    <InputText id="fluid" fluid />
</div>

<Fluid>
    <span class="font-bold mb-2 block">Fluid Container</span>
    <div class="grid grid-cols-2 gap-4">
        <div><InputText /></div>
        <div><InputText /></div>
        <div class="col-span-full"><InputText /></div>
        <div><InputText :fluid="false" placeholder="Non-Fluid" /></div>
    </div>
</Fluid>
`,options:`
<template>
    <div class="card flex flex-col gap-6">
        <div>
            <label for="non-fluid" class="font-bold mb-2 block">Non-Fluid</label>
            <InputText id="non-fluid" />
        </div>

        <div>
            <label for="fluid" class="font-bold mb-2 block">Fluid Prop</label>
            <InputText id="fluid" fluid />
        </div>

        <Fluid>
            <span class="font-bold mb-2 block">Fluid Container</span>
            <div class="grid grid-cols-2 gap-4">
                <div><InputText /></div>
                <div><InputText /></div>
                <div class="col-span-full"><InputText /></div>
                <div><InputText :fluid="false" placeholder="Non-Fluid" /></div>
            </div>
        </Fluid>
    </div>
</template>

<script>

<\/script>

`,composition:`
<template>
    <div class="card flex flex-col gap-6">
        <div>
            <label for="non-fluid" class="font-bold mb-2 block">Non-Fluid</label>
            <InputText id="non-fluid" />
        </div>

        <div>
            <label for="fluid" class="font-bold mb-2 block">Fluid Prop</label>
            <InputText id="fluid" fluid />
        </div>

        <Fluid>
            <span class="font-bold mb-2 block">Fluid Container</span>
            <div class="grid grid-cols-2 gap-4">
                <div><InputText /></div>
                <div><InputText /></div>
                <div class="col-span-full"><InputText /></div>
                <div><InputText :fluid="false" placeholder="Non-Fluid" /></div>
            </div>
        </Fluid>
    </div>
</template>

<script setup>

<\/script>
`}}}},D={class:`card flex flex-col gap-6`},O={class:`grid grid-cols-2 gap-4`},k={class:`col-span-full`};function A(a,s,u,f,m,v){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(` Components with the `),t(`i`,null,`fluid`),n(` option like `),t(`i`,null,`InputText`),n(` have the ability to span the full width of their component. Enabling the `),t(`i`,null,`fluid`),n(` for each component individually may be cumbersome so wrap the content with `),t(`i`,null,`Fluid`),n(` to instead for an easier alternative. `)],-1),t(`p`,null,[n(`Any component that has the `),t(`i`,null,`fluid`),n(` property can be nested inside the `),t(`i`,null,`Fluid`),n(` component. The `),t(`i`,null,`fluid`),n(` property of a child component has higher precedence than the fluid container as shown in the last sample.`)],-1)]]),_:1},16),t(`div`,D,[t(`div`,null,[s[1]||=t(`label`,{for:`non-fluid`,class:`font-bold mb-2 block`},`Non-Fluid`,-1),o(h,{id:`non-fluid`})]),t(`div`,null,[s[2]||=t(`label`,{for:`fluid`,class:`font-bold mb-2 block`},`Fluid Prop`,-1),o(h,{id:`fluid`,fluid:``})]),o(g,null,{default:d(()=>[s[3]||=t(`span`,{class:`font-bold mb-2 block`},`Fluid Container`,-1),t(`div`,O,[t(`div`,null,[o(h)]),t(`div`,null,[o(h)]),t(`div`,k,[o(h)]),t(`div`,null,[o(h,{fluid:!1,placeholder:`Non-Fluid`})])])]),_:1})]),o(_,{code:m.code},null,8,[`code`])],64)}var j=s(E,[[`render`,A]]),M={data(){return{code:{basic:`
import Fluid from '@wawjs/vue-prime/fluid';
`}}}};function N(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=s(M,[[`render`,N]]),F={data(){return{docs:[{data:x(`Fluid`),key:`Fluid`}]}}};function I(e,t,n,r,i,s){return l(),a(S,{docs:i.docs},{default:d(()=>[o(g,null,{default:d(()=>[o(h)]),_:1})]),_:1},8,[`docs`])}var L=s(F,[[`render`,I]]),R={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:L},{id:`pt.doc.floatlabel`,label:`Fluid PT Options`,component:v,data:x(`Fluid`)}]}}},z={class:`doc-main`};function B(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,z,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Fluid Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var V=s(R,[[`render`,B]]),H={};function U(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var W=s(H,[[`render`,U]]),G={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:b(`Fluid`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:W}]}]}}},K={class:`doc-main`};function q(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,K,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Fluid Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var J=s(G,[[`render`,q]]),Y={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`accessibility`,label:`Accessibility`,component:T}],ptComponent:V,themingDoc:J}}};function X(e,t,n,r,i,o){return l(),a(y,{title:`Vue Fluid Component`,header:`Fluid`,description:`Fluid is a layout component to make descendant components span full width of their container.`,componentDocs:i.docs,ptTabComponent:i.ptComponent,apiDocs:[`Fluid`],themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Z=s(Y,[[`render`,X]]);export{Z as default};