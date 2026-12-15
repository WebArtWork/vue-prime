//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./DOkw7HVA.js";import{t as g}from"./Dd57oU9c.js";import{r as _,t as v}from"./CX0eGGVu.js";import{n as y,r as b,t as x}from"./BVho7Rb6.js";import{t as S}from"./DPxNq1LU.js";import{t as C}from"./D16u7m1l.js";var w={data(){return{code:{basic:`
<span id="image_label">Compare Images</span>
<ImageCompare class="shadow-lg rounded-2xl" aria-labelledby="image-label">
    ...
</ImageCompare>

<ImageCompare class="shadow-lg rounded-2xl" aria-label="Compare Images">
    ...
</ImageCompare>
`}}}};function T(e,r,i,s,c,f){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(`ImageComponent component uses a native range `),t(`i`,null,`slider`),n(` internally. Value to describe the component can be defined using `),t(`i`,null,`aria-labelledby`),n(` and `),t(`i`,null,`aria-label`),n(` props.`)],-1),o(h,u({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the component.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`left arrow`),t(`i`,null,`up arrow`)])]),t(`td`,null,`Decrements the value.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`right arrow`),t(`i`,null,`down arrow`)])]),t(`td`,null,`Increments the value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Set the minimum value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Set the maximum value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page up`)]),t(`td`,null,`Increments the value by 10 steps.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page down`)]),t(`td`,null,`Decrements the value by 10 steps.`)])])])],-1)]),_:1},16)}var E=s(w,[[`render`,T]]),D={data(){return{code:{basic:`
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
`}}}},O={class:`card flex justify-center`};function k(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`Images are defined using templating with `),t(`i`,null,`left`),n(` and `),t(`i`,null,`right`),n(` slots. Use the `),t(`i`,null,`style`),n(` or `),t(`i`,null,`class`),n(` properties to define the size of the container.`)],-1)]]),_:1},16),t(`div`,O,[o(g,{class:`shadow-lg rounded-2xl`},{left:d(()=>[...s[1]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`},null,-1)]]),right:d(()=>[...s[2]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`},null,-1)]]),_:1})]),o(h,{code:m.code},null,8,[`code`])],64)}var A=s(D,[[`render`,k]]),j={data(){return{code:{basic:`
import ImageCompare from '@wawjs/vue-prime/imagecompare';
`}}}};function M(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(h,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=s(j,[[`render`,M]]),P={data(){return{code:{basic:`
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
`}}}},F={class:`card flex justify-center`};function ee(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Apply responsive styles to the container element to optimize display per screen size.`,-1)]]),_:1},16),t(`div`,F,[o(g,{class:`sm:!w-96 shadow-lg rounded-2xl`},{left:d(()=>[...a[1]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`},null,-1)]]),right:d(()=>[...a[2]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`},null,-1)]]),_:1})]),o(h,{code:f.code},null,8,[`code`])],64)}var I=s(P,[[`render`,ee]]),L={data(){return{docs:[{data:x(`ImageCompare`),key:`ImageCompare`}]}}};function R(e,n,r,i,s,c){return l(),a(S,{docs:s.docs},{default:d(()=>[o(g,{style:{width:`728px`,height:`410px`}},{left:d(()=>[...n[0]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`},null,-1)]]),right:d(()=>[...n[1]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`},null,-1)]]),_:1})]),_:1},8,[`docs`])}var z=s(L,[[`render`,R]]),B={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:z},{id:`pt.doc.imagecompare`,label:`ImageCompare PT Options`,component:_,data:x(`ImageCompare`)}]}}},V={class:`doc-main`};function H(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,V,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ImageCompare Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var U=s(B,[[`render`,H]]),W={};function G(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var K=s(W,[[`render`,G]]),q={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:y(`ImageCompare`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:b(`ImageCompare`)},{id:`theming.preset`,label:`Built-in Presets`,component:C,data:`imagecompare`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:K}]}]}}},J={class:`doc-main`};function Y(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,J,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ImageCompare Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var X=s(q,[[`render`,Y]]),Z={data(){return{docs:[{id:`import`,label:`Import`,component:N},{id:`basic`,label:`Basic`,component:A},{id:`responsive`,label:`Responsive`,component:I},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:U,themingDoc:X}}};function Q(e,t,n,r,i,o){return l(),a(v,{title:`Vue ImageCompare Component`,header:`ImageCompare`,description:`Compare two images side by side with a slider.`,componentDocs:i.docs,apiDocs:[`ImageCompare`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var $=s(Z,[[`render`,Q]]);export{$ as default};