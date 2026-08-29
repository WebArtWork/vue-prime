import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./DIQzvK5r.js";import{t as f}from"./BhndAJ5D.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as C}from"./CIbnC4CV.js";import{t as w}from"./CiMBWsLk.js";var T={};function E(e,a){let o=h;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Fieldset component uses the semantic `),s(`i`,null,`fieldset`),c(` element. When toggleable option is enabled, a button element is included inside the `),s(`i`,null,`legend`),c(` element, this button has `),s(`i`,null,`aria-controls`),c(` to define the id of the content section along with `),s(`i`,null,`aria-expanded`),c(` for the visibility state. The value to read the button defaults to the value of the `),s(`i`,null,`legend`),c(` property and can be customized by defining an `),s(`i`,null,`aria-label`),c(` or `),s(`i`,null,`aria-labelledby`),c(` via the `),s(`i`,null,`toggleButtonProps`),c(` property. `)],-1),s(`p`,null,[c(`The content uses `),s(`i`,null,`region`),c(`, defines an id that matches the `),s(`i`,null,`aria-controls`),c(` of the content toggle button and `),s(`i`,null,`aria-labelledby`),c(` referring to the id of the header.`)],-1),s(`h6`,null,`Content Toggle Button Keyboard Support`,-1),s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`tab`)]),s(`td`,null,`Moves focus to the next the focusable element in the page tab sequence.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`shift`),c(` + `),s(`i`,null,`tab`)]),s(`td`,null,`Moves focus to the previous the focusable element in the page tab sequence.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`enter`)]),s(`td`,null,`Toggles the visibility of the content.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`space`)]),s(`td`,null,`Toggles the visibility of the content.`)])])])],-1)]]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{code:{basic:`
<Fieldset legend="Header">
    <p class="m-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
</Fieldset>
`,options:`
<template>
    <div class="card">
        <Fieldset legend="Header">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Fieldset>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Fieldset legend="Header">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Fieldset>
    </div>
</template>

<script setup>
<\/script>
`}}}},k={class:`card`};function A(r,i,d,p,m,g){let _=h,v=f,b=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A simple Fieldset is created with a `),s(`i`,null,`legend`),c(` property along with the content as children.`)],-1)]]),_:1},16),s(`div`,k,[u(v,{legend:`Header`},{default:t(()=>[...i[1]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),u(b,{code:m.code},null,8,[`code`])],64)}var j=p(O,[[`render`,A]]),M={data(){return{code:{basic:`
import Fieldset from '@wawjs/vue-prime/fieldset';
`}}}};function N(t,r,i,s,c,d){let f=h,p=y;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=p(M,[[`render`,N]]),F={data(){return{code:{basic:`
<Fieldset>
    <template #legend>
        <div class="flex items-center pl-2">
            <Avatar image="/images/avatar/amyelsner.png" shape="circle" />
            <span class="font-bold p-2">Amy Elsner</span>
        </div>
    </template>
    <p class="m-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
</Fieldset>
`,options:`
<template>
    <div class="card">
        <Fieldset>
            <template #legend>
                <div class="flex items-center pl-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                    <span class="font-bold p-2">Amy Elsner</span>
                </div>
            </template>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Fieldset>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Fieldset>
            <template #legend>
                <div class="flex items-center pl-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                    <span class="font-bold p-2">Amy Elsner</span>
                </div>
            </template>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Fieldset>
    </div>
</template>

<script setup>
<\/script>
`}}}},I={class:`card`},L={class:`flex items-center pl-2`};function R(r,i,c,p,m,g){let _=h,v=d,b=f,x=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Legend section can be customized with custom content using templating.`,-1)]]),_:1},16),s(`div`,I,[u(b,null,{legend:t(()=>[s(`div`,L,[u(v,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),i[1]||=s(`span`,{class:`font-bold p-2`},`Amy Elsner`,-1)])]),default:t(()=>[i[2]||=s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]),_:1})]),u(x,{code:m.code},null,8,[`code`])],64)}var z=p(F,[[`render`,R]]),ee={data(){return{code:{basic:`
<Fieldset legend="Header" :toggleable="true">
    <p class="m-0">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
</Fieldset>
`,options:`
<template>
    <div class="card">
        <Fieldset legend="Header" :toggleable="true">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Fieldset>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Fieldset legend="Header" :toggleable="true">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </Fieldset>
    </div>
</template>

<script setup>
<\/script>
`}}}},B={class:`card`};function V(r,i,d,p,m,g){let _=h,v=f,b=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Content of the fieldset can be expanded and collapsed when `),s(`i`,null,`toggleable`),c(` option is enabled.`)],-1)]]),_:1},16),s(`div`,B,[u(v,{legend:`Header`,toggleable:!0},{default:t(()=>[...i[1]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),u(b,{code:m.code},null,8,[`code`])],64)}var H=p(ee,[[`render`,V]]),U={data(){return{docs:[{data:S(`Fieldset`),key:`Fieldset`}]}}};function W(e,i,a,o,c,l){let d=f,p=C;return n(),r(p,{docs:c.docs},{default:t(()=>[u(d,{legend:`Header`,toggleable:``},{default:t(()=>[...i[0]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1},8,[`docs`])}var G=p(U,[[`render`,W]]),K={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:G},{id:`pt.doc.fieldset`,label:`Fieldset PT Options`,component:_,data:S(`Fieldset`)}]}}},q={class:`doc-main`};function J(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,q,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Fieldset Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Y=p(K,[[`render`,J]]),X={};function Z(i,a){let o=h;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Q=p(X,[[`render`,Z]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`Fieldset`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`Fieldset`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`fieldset`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Q}]}]}}},te={class:`doc-main`};function ne(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,te,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Fieldset Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var re=p($,[[`render`,ne]]),ie={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`toggleable`,label:`Toggleable`,component:H},{id:`template`,label:`Template`,component:z},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:Y,themingDoc:re}}};function ae(e,t,i,a,o,s){let c=v;return n(),r(c,{title:`Vue Fieldset Component`,header:`Fieldset`,description:`Fieldset is a grouping component with a content toggle feature.`,componentDocs:o.docs,apiDocs:[`Fieldset`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var oe=p(ie,[[`render`,ae]]);export{oe as default};