import{Nt as e,Pt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./BJe5RCUZ.js";import{t as p}from"./DJfsfY0t.js";import{t as m}from"./BDNMzG2s.js";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{n as v,t as y}from"./UnDkH7mC.js";import{t as b}from"./DL-XYGXz.js";import{n as x,r as S,t as C}from"./Dnb0vtka.js";import{t as w}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={};function D(e,t){let o=f,s=g;return r(),i(s,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[26]||=c(`h3`,null,`Screen Reader`,-1),c(`p`,null,[t[1]||=l(` The preview button is a native `,-1),t[2]||=c(`i`,null,`button`,-1),t[3]||=l(` element with an `,-1),t[4]||=c(`i`,null,`aria-label`,-1),t[5]||=l(` that refers to the `,-1),t[6]||=c(`i`,null,`aria.zoomImage`,-1),t[7]||=l(` property of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[0]||=[l(`locale`,-1)]]),_:1}),t[8]||=l(` API by default, with `,-1),t[9]||=c(`i`,null,`previewButtonProps`,-1),t[10]||=l(` you may use your own aria roles and attributes as any valid attribute is passed to the button element implicitly. `,-1)]),t[27]||=c(`p`,null,[l(`When preview is active, `),c(`i`,null,`dialog`),l(` role with `),c(`i`,null,`aria-modal`),l(` is applied to the overlay image container.`)],-1),c(`p`,null,[t[12]||=l(`Button controls use `,-1),t[13]||=c(`i`,null,`aria.rotateRight`,-1),t[14]||=l(`, `,-1),t[15]||=c(`i`,null,`aria.rotateLeft`,-1),t[16]||=l(`, `,-1),t[17]||=c(`i`,null,`aria.zoomIn`,-1),t[18]||=l(`, `,-1),t[19]||=c(`i`,null,`aria.zoomOut`,-1),t[20]||=l(` and `,-1),t[21]||=c(`i`,null,`aria.close`,-1),t[22]||=l(` from the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[11]||=[l(`locale`,-1)]]),_:1}),t[23]||=l(` API as `,-1),t[24]||=c(`i`,null,`aria-label`,-1),t[25]||=l(`.`,-1)]),t[28]||=c(`h3`,null,`ButtonBar Keyboard Support`,-1),t[29]||=c(`p`,null,`When preview is activated, close button receives the initial focus.`,-1),t[30]||=c(`div`,{class:`doc-tablewrapper`},[c(`table`,{class:`doc-table`},[c(`thead`,null,[c(`tr`,null,[c(`th`,null,`Key`),c(`th`,null,`Function`)])]),c(`tbody`,null,[c(`tr`,null,[c(`td`,null,[c(`i`,null,`tab`)]),c(`td`,null,`Moves focus through button bar.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`enter`)]),c(`td`,null,`Activates the button.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`space`)]),c(`td`,null,`Activates the button.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`esc`)]),c(`td`,null,`Closes the image preview.`)])])])],-1)]),_:1},16)}var O=m(E,[[`render`,D]]),k={data(){return{code:{basic:`
<Image src="/image.jpg" alt="Image" width="250" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Image src="https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg" alt="Image" width="250" />
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Image src="https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg" alt="Image" width="250" />
    </div>
</template>
`}}}},A={class:`card flex justify-center`};function j(t,i,a,f,m,h){let _=g,v=p,y=b;return r(),o(s,null,[d(_,e(u(t.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Image is used similar to the standard `),c(`i`,null,`img`),l(` element.`)],-1)]]),_:1},16),c(`div`,A,[d(v,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg`,alt:`Image`,width:`250`})]),d(y,{code:m.code},null,8,[`code`])],64)}var M=m(k,[[`render`,j]]),N={data(){return{code:{basic:`
import Image from '@wawjs/vue-prime/image';
`}}}};function P(t,n,i,a,c,l){let f=g,p=b;return r(),o(s,null,[d(f,e(u(t.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=m(N,[[`render`,P]]),I={data(){return{code:{basic:`
<Image src="/image.jpg" alt="Image" width="250" preview />
`,options:`
<template>
    <div class="card flex justify-center">
        <Image src="https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg" alt="Image" width="250" preview />
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Image src="https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg" alt="Image" width="250" preview />
    </div>
</template>
`}}}},L={class:`card flex justify-center`};function R(t,i,a,f,m,h){let _=g,v=p,y=b;return r(),o(s,null,[d(_,e(u(t.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Enabling `),c(`i`,null,`preview`),l(` mode displays a modal layer when the image is clicked to provide transformation options such as rotating and zooming.`)],-1)]]),_:1},16),c(`div`,L,[d(v,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg`,alt:`Image`,width:`250`,preview:``})]),d(y,{code:m.code},null,8,[`code`])],64)}var z=m(I,[[`render`,R]]),ee={data(){return{code:{basic:`
<Image alt="Image" preview>
    <template #previewicon>
        <i class="pi pi-search"></i>
    </template>
    <template #image>
        <img src="/thumbnail.jpg" alt="image" />
    </template>
    <template #preview="slotProps">
        <img src="/image.jpg" alt="preview" :style="slotProps.style" @click="slotProps.onClick" />
    </template>
</Image>
`,options:`
<template>
    <div class="card flex justify-center">
        <Image alt="Image" preview>
            <template #previewicon>
                <i class="pi pi-search"></i>
            </template>
            <template #image>
                <img src="https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg" alt="image" width="250" />
            </template>
            <template #preview="slotProps">
                <img src="https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg" alt="preview" :style="slotProps.style" @click="slotProps.onClick" />
            </template>
        </Image>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Image alt="Image" preview>
            <template #previewicon>
                <i class="pi pi-search"></i>
            </template>
            <template #image>
                <img src="https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg" alt="image" width="250" />
            </template>
            <template #preview="slotProps">
                <img src="https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg" alt="preview" :style="slotProps.style" @click="slotProps.onClick" />
            </template>
        </Image>
    </div>
</template>
`}}}},B={class:`card flex justify-center`},V=[`onClick`];function H(i,a,f,m,h,_){let v=g,y=p,x=b;return r(),o(s,null,[d(v,e(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` An eye icon is displayed by default when the image is hovered in preview mode, use the `),c(`i`,null,`previewicon`),l(` slot for custom content. In addition, the `),c(`i`,null,`image`),l(` and `),c(`i`,null,`preview`),l(` slots are available to define the thumbnail and detailed image respectively. `)],-1)]]),_:1},16),c(`div`,B,[d(y,{alt:`Image`,preview:``},{previewicon:n(()=>[...a[1]||=[c(`i`,{class:`pi pi-search`},null,-1)]]),image:n(()=>[...a[2]||=[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg`,alt:`image`,width:`250`},null,-1)]]),preview:n(e=>[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg`,alt:`preview`,style:t(e.style),onClick:e.onClick},null,12,V)]),_:1})]),d(x,{code:h.code},null,8,[`code`])],64)}var U=m(ee,[[`render`,H]]),W={data(){return{docs:[{data:C(`Image`),key:`Image`}]}}};function G(e,t,a,o,s,c){let l=p,u=w;return r(),i(u,{docs:s.docs},{default:n(()=>[d(l,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg`,alt:`Image`,width:`250`,preview:``})]),_:1},8,[`docs`])}var K=m(W,[[`render`,G]]),q={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:K},{id:`pt.doc.image`,label:`Image PT Options`,component:v,data:C(`Image`)}]}}},J={class:`doc-main`};function Y(e,t,n,i,a,l){let u=h,f=_;return r(),o(s,null,[c(`div`,J,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Image Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var X=m(q,[[`render`,Y]]),Z={};function Q(t,a){let o=g;return r(),i(o,e(u(t.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=m(Z,[[`render`,Q]]),te={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`Image`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:S(`Image`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`image`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ne={class:`doc-main`};function re(e,t,n,i,a,l){let u=h,f=_;return r(),o(s,null,[c(`div`,ne,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Image Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var ie=m(te,[[`render`,re]]),ae={data(){return{docs:[{id:`import`,label:`Import`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`preview`,label:`Preview`,component:z},{id:`template`,label:`Template`,component:U},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:X,themingDoc:ie}}};function oe(e,t,n,a,o,s){let c=y;return r(),i(c,{title:`Vue Image Component`,header:`Image`,description:`Displays a single image with preview and tranformation options.`,componentDocs:o.docs,apiDocs:[`Image`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var se=m(ae,[[`render`,oe]]);export{se as default};