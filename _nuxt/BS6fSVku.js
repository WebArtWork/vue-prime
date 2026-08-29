import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./Bu2I9Izl.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,t as b}from"./Dnb0vtka.js";import{t as x}from"./CIbnC4CV.js";import{t as S}from"./Q2GYKb7E.js";var C={};function w(e,a){let o=m;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,`Fluid does not require any roles and attributes.`,-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var T=f(C,[[`render`,w]]),E={data(){return{value:null,code:{basic:`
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
`}}}},D={class:`card flex flex-col gap-6`},O={class:`grid grid-cols-2 gap-4`},k={class:`col-span-full`};function A(r,i,f,p,h,g){let _=m,y=d,b=S,x=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(` Components with the `),s(`i`,null,`fluid`),c(` option like `),s(`i`,null,`InputText`),c(` have the ability to span the full width of their component. Enabling the `),s(`i`,null,`fluid`),c(` for each component individually may be cumbersome so wrap the content with `),s(`i`,null,`Fluid`),c(` to instead for an easier alternative. `)],-1),s(`p`,null,[c(`Any component that has the `),s(`i`,null,`fluid`),c(` property can be nested inside the `),s(`i`,null,`Fluid`),c(` component. The `),s(`i`,null,`fluid`),c(` property of a child component has higher precedence than the fluid container as shown in the last sample.`)],-1)]]),_:1},16),s(`div`,D,[s(`div`,null,[i[1]||=s(`label`,{for:`non-fluid`,class:`font-bold mb-2 block`},`Non-Fluid`,-1),u(y,{id:`non-fluid`})]),s(`div`,null,[i[2]||=s(`label`,{for:`fluid`,class:`font-bold mb-2 block`},`Fluid Prop`,-1),u(y,{id:`fluid`,fluid:``})]),u(b,null,{default:t(()=>[i[3]||=s(`span`,{class:`font-bold mb-2 block`},`Fluid Container`,-1),s(`div`,O,[s(`div`,null,[u(y)]),s(`div`,null,[u(y)]),s(`div`,k,[u(y)]),s(`div`,null,[u(y,{fluid:!1,placeholder:`Non-Fluid`})])])]),_:1})]),u(x,{code:h.code},null,8,[`code`])],64)}var j=f(E,[[`render`,A]]),M={data(){return{code:{basic:`
import Fluid from '@wawjs/vue-prime/fluid';
`}}}};function N(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=f(M,[[`render`,N]]),F={data(){return{docs:[{data:b(`Fluid`),key:`Fluid`}]}}};function I(e,i,a,o,s,c){let l=d,f=S,p=x;return n(),r(p,{docs:s.docs},{default:t(()=>[u(f,null,{default:t(()=>[u(l)]),_:1})]),_:1},8,[`docs`])}var L=f(F,[[`render`,I]]),R={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:L},{id:`pt.doc.floatlabel`,label:`Fluid PT Options`,component:g,data:b(`Fluid`)}]}}},z={class:`doc-main`};function B(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,z,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Fluid Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var V=f(R,[[`render`,B]]),H={};function U(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var W=f(H,[[`render`,U]]),G={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`Fluid`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:W}]}]}}},K={class:`doc-main`};function q(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,K,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Fluid Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var J=f(G,[[`render`,q]]),Y={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`accessibility`,label:`Accessibility`,component:T}],ptComponent:V,themingDoc:J}}};function X(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue Fluid Component`,header:`Fluid`,description:`Fluid is a layout component to make descendant components span full width of their container.`,componentDocs:o.docs,ptTabComponent:o.ptComponent,apiDocs:[`Fluid`],themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Z=f(Y,[[`render`,X]]);export{Z as default};