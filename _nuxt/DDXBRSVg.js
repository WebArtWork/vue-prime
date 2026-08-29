import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./qkE6vBQ4.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,r as b,t as x}from"./Dnb0vtka.js";import{t as S}from"./CIbnC4CV.js";import{t as C}from"./CiMBWsLk.js";var w={data(){return{code:{basic:`
<span id="image_label">Compare Images</span>
<ImageCompare class="shadow-lg rounded-2xl" aria-labelledby="image-label">
    ...
</ImageCompare>

<ImageCompare class="shadow-lg rounded-2xl" aria-label="Compare Images">
    ...
</ImageCompare>
`}}}};function T(e,a,o,l,d,f){let p=v,h=m;return n(),r(h,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[a[0]||=s(`h3`,null,`Screen Reader`,-1),a[1]||=s(`p`,null,[c(`ImageComponent component uses a native range `),s(`i`,null,`slider`),c(` internally. Value to describe the component can be defined using `),s(`i`,null,`aria-labelledby`),c(` and `),s(`i`,null,`aria-label`),c(` props.`)],-1),u(p,i({code:d.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),a[2]||=s(`h3`,null,`Keyboard Support`,-1),a[3]||=s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`tab`)]),s(`td`,null,`Moves focus to the component.`)]),s(`tr`,null,[s(`td`,null,[s(`span`,{class:`inline-flex flex-col`},[s(`i`,{class:`mb-1`},`left arrow`),s(`i`,null,`up arrow`)])]),s(`td`,null,`Decrements the value.`)]),s(`tr`,null,[s(`td`,null,[s(`span`,{class:`inline-flex flex-col`},[s(`i`,{class:`mb-1`},`right arrow`),s(`i`,null,`down arrow`)])]),s(`td`,null,`Increments the value.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`home`)]),s(`td`,null,`Set the minimum value.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`end`)]),s(`td`,null,`Set the maximum value.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`page up`)]),s(`td`,null,`Increments the value by 10 steps.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`page down`)]),s(`td`,null,`Decrements the value by 10 steps.`)])])])],-1)]),_:1},16)}var E=f(w,[[`render`,T]]),D={data(){return{code:{basic:`
<ImageCompare class="shadow-lg rounded-2xl">
    <template #left>
        <img src="~/assets/images/island1.jpg" />
    </template>
    <template #right>
        <img src="~/assets/images/island2.jpg" />
    </template>
</ImageCompare>
`,options:`
<template>
    <div class="card flex justify-center">
        <ImageCompare class="shadow-lg rounded-2xl">
            <template #left>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island1.jpg" />
            </template>
            <template #right>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island2.jpg" />
            </template>
        </ImageCompare>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ImageCompare class="shadow-lg rounded-2xl">
            <template #left>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island1.jpg" />
            </template>
            <template #right>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island2.jpg" />
            </template>
        </ImageCompare>
    </div>
</template>
`}}}},O={class:`card flex justify-center`};function k(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Images are defined using templating with `),s(`i`,null,`left`),c(` and `),s(`i`,null,`right`),c(` slots. Use the `),s(`i`,null,`style`),c(` or `),s(`i`,null,`class`),c(` properties to define the size of the container.`)],-1)]]),_:1},16),s(`div`,O,[u(y,{class:`shadow-lg rounded-2xl`},{left:t(()=>[...i[1]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`},null,-1)]]),right:t(()=>[...i[2]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`},null,-1)]]),_:1})]),u(b,{code:h.code},null,8,[`code`])],64)}var A=f(D,[[`render`,k]]),j={data(){return{code:{basic:`
import ImageCompare from '@wawjs/vue-prime/imagecompare';
`}}}};function M(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=f(j,[[`render`,M]]),P={data(){return{code:{basic:`
<ImageCompare class="sm:!w-96 shadow-lg rounded-2xl">
    <template #left>
        <img src="~/assets/images/island1.jpg" />
    </template>
    <template #right>
        <img src="~/assets/images/island2.jpg" />
    </template>
</ImageCompare>
`,options:`
<template>
    <div class="card flex justify-center">
        <ImageCompare class="sm:!w-96 shadow-lg rounde-2xl">
            <template #left>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island1.jpg" />
            </template>
            <template #right>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island2.jpg" />
            </template>
        </ImageCompare>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ImageCompare class="sm:!w-96 shadow-lg">
            <template #left>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island1.jpg" />
            </template>
            <template #right>
                <img src="https://primefaces.org/cdn/primevue/images/compare/island2.jpg" />
            </template>
        </ImageCompare>
    </div>
</template>
`}}}},F={class:`card flex justify-center`};function I(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Apply responsive styles to the container element to optimize display per screen size.`,-1)]]),_:1},16),s(`div`,F,[u(_,{class:`sm:!w-96 shadow-lg rounded-2xl`},{left:t(()=>[...i[1]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`},null,-1)]]),right:t(()=>[...i[2]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`},null,-1)]]),_:1})]),u(y,{code:p.code},null,8,[`code`])],64)}var L=f(P,[[`render`,I]]),R={data(){return{docs:[{data:x(`ImageCompare`),key:`ImageCompare`}]}}};function z(e,i,a,o,c,l){let f=d,p=S;return n(),r(p,{docs:c.docs},{default:t(()=>[u(f,{style:{width:`728px`,height:`410px`}},{left:t(()=>[...i[0]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`},null,-1)]]),right:t(()=>[...i[1]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`},null,-1)]]),_:1})]),_:1},8,[`docs`])}var B=f(R,[[`render`,z]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.imagecompare`,label:`ImageCompare PT Options`,component:g,data:x(`ImageCompare`)}]}}},H={class:`doc-main`};function U(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,H,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`ImageCompare Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var W=f(V,[[`render`,U]]),G={};function K(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var q=f(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`ImageCompare`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:g,data:b(`ImageCompare`)},{id:`theming.preset`,label:`Built-in Presets`,component:C,data:`imagecompare`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:q}]}]}}},Y={class:`doc-main`};function X(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Y,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`ImageCompare Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Z=f(J,[[`render`,X]]),Q={data(){return{docs:[{id:`import`,label:`Import`,component:N},{id:`basic`,label:`Basic`,component:A},{id:`responsive`,label:`Responsive`,component:L},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:W,themingDoc:Z}}};function $(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue ImageCompare Component`,header:`ImageCompare`,description:`Compare two images side by side with a slider.`,componentDocs:o.docs,apiDocs:[`ImageCompare`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ee=f(Q,[[`render`,$]]);export{ee as default};