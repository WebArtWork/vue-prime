//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Mr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,hn as l,jr as u,lr as d,nr as f,pn as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./Bggkd_sz.js";import{t as y}from"./DOkw7HVA.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as S,r as C,t as w}from"./BVho7Rb6.js";import{t as T}from"./DPxNq1LU.js";import{t as E}from"./D16u7m1l.js";var D={};function O(e,r){return d(),o(g,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:m(()=>[r[26]||=t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[r[1]||=n(` The preview button is a native `,-1),r[2]||=t(`i`,null,`button`,-1),r[3]||=n(` element with an `,-1),r[4]||=t(`i`,null,`aria-label`,-1),r[5]||=n(` that refers to the `,-1),r[6]||=t(`i`,null,`aria.zoomImage`,-1),r[7]||=n(` property of the `,-1),l(p,{to:`/configuration/#locale`},{default:m(()=>[...r[0]||=[n(`locale`,-1)]]),_:1}),r[8]||=n(` API by default, with `,-1),r[9]||=t(`i`,null,`previewButtonProps`,-1),r[10]||=n(` you may use your own aria roles and attributes as any valid attribute is passed to the button element implicitly. `,-1)]),r[27]||=t(`p`,null,[n(`When preview is active, `),t(`i`,null,`dialog`),n(` role with `),t(`i`,null,`aria-modal`),n(` is applied to the overlay image container.`)],-1),t(`p`,null,[r[12]||=n(`Button controls use `,-1),r[13]||=t(`i`,null,`aria.rotateRight`,-1),r[14]||=n(`, `,-1),r[15]||=t(`i`,null,`aria.rotateLeft`,-1),r[16]||=n(`, `,-1),r[17]||=t(`i`,null,`aria.zoomIn`,-1),r[18]||=n(`, `,-1),r[19]||=t(`i`,null,`aria.zoomOut`,-1),r[20]||=n(` and `,-1),r[21]||=t(`i`,null,`aria.close`,-1),r[22]||=n(` from the `,-1),l(p,{to:`/configuration/#locale`},{default:m(()=>[...r[11]||=[n(`locale`,-1)]]),_:1}),r[23]||=n(` API as `,-1),r[24]||=t(`i`,null,`aria-label`,-1),r[25]||=n(`.`,-1)]),r[28]||=t(`h3`,null,`ButtonBar Keyboard Support`,-1),r[29]||=t(`p`,null,`When preview is activated, close button receives the initial focus.`,-1),r[30]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus through button bar.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Activates the button.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Activates the button.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`esc`)]),t(`td`,null,`Closes the image preview.`)])])])],-1)]),_:1},16)}var k=c(D,[[`render`,O]]),A={data(){return{code:{basic:`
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
`}}}},j={class:`card flex justify-center`};function M(r,o,c,l,f,p){return d(),e(a,null,[s(g,u(i(r.$attrs)),{default:m(()=>[...o[0]||=[t(`p`,null,[n(`Image is used similar to the standard `),t(`i`,null,`img`),n(` element.`)],-1)]]),_:1},16),t(`div`,j,[s(v,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg`,alt:`Image`,width:`250`})]),s(y,{code:f.code},null,8,[`code`])],64)}var N=c(A,[[`render`,M]]),P={data(){return{code:{basic:`
import Image from '@wawjs/vue-prime/image';
`}}}};function F(t,n,r,o,c,l){return d(),e(a,null,[s(g,u(i(t.$attrs)),null,16),s(y,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=c(P,[[`render`,F]]),L={data(){return{code:{basic:`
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
`}}}},R={class:`card flex justify-center`};function z(r,o,c,l,f,p){return d(),e(a,null,[s(g,u(i(r.$attrs)),{default:m(()=>[...o[0]||=[t(`p`,null,[n(`Enabling `),t(`i`,null,`preview`),n(` mode displays a modal layer when the image is clicked to provide transformation options such as rotating and zooming.`)],-1)]]),_:1},16),t(`div`,R,[s(v,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg`,alt:`Image`,width:`250`,preview:``})]),s(y,{code:f.code},null,8,[`code`])],64)}var B=c(L,[[`render`,z]]),V={data(){return{code:{basic:`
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
`}}}},H={class:`card flex justify-center`},ee=[`onClick`];function U(o,c,l,f,p,h){return d(),e(a,null,[s(g,u(i(o.$attrs)),{default:m(()=>[...c[0]||=[t(`p`,null,[n(` An eye icon is displayed by default when the image is hovered in preview mode, use the `),t(`i`,null,`previewicon`),n(` slot for custom content. In addition, the `),t(`i`,null,`image`),n(` and `),t(`i`,null,`preview`),n(` slots are available to define the thumbnail and detailed image respectively. `)],-1)]]),_:1},16),t(`div`,H,[s(v,{alt:`Image`,preview:``},{previewicon:m(()=>[...c[1]||=[t(`i`,{class:`pi pi-search`},null,-1)]]),image:m(()=>[...c[2]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg`,alt:`image`,width:`250`},null,-1)]]),preview:m(e=>[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria11.jpg`,alt:`preview`,style:r(e.style),onClick:e.onClick},null,12,ee)]),_:1})]),s(y,{code:p.code},null,8,[`code`])],64)}var W=c(V,[[`render`,U]]),G={data(){return{docs:[{data:w(`Image`),key:`Image`}]}}};function K(e,t,n,r,i,a){return d(),o(T,{docs:i.docs},{default:m(()=>[s(v,{src:`https://primefaces.org/cdn/primevue/images/galleria/galleria10.jpg`,alt:`Image`,width:`250`,preview:``})]),_:1},8,[`docs`])}var q=c(G,[[`render`,K]]),J={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:q},{id:`pt.doc.image`,label:`Image PT Options`,component:b,data:w(`Image`)}]}}},Y={class:`doc-main`};function X(n,r,i,o,c,l){return d(),e(a,null,[t(`div`,Y,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Image Pass Through`)],-1),s(h,{docs:c.docs},null,8,[`docs`])]),s(_,{docs:c.docs},null,8,[`docs`])],64)}var Z=c(J,[[`render`,X]]),Q={};function $(e,r){return d(),o(g,u(i(e.$attrs)),{default:m(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var te=c(Q,[[`render`,$]]),ne={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:S(`Image`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:C(`Image`)},{id:`theming.preset`,label:`Built-in Presets`,component:E,data:`image`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:te}]}]}}},re={class:`doc-main`};function ie(n,r,i,o,c,l){return d(),e(a,null,[t(`div`,re,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Image Theming`)],-1),s(h,{docs:c.docs},null,8,[`docs`])]),s(_,{docs:c.docs},null,8,[`docs`])],64)}var ae=c(ne,[[`render`,ie]]),oe={data(){return{docs:[{id:`import`,label:`Import`,component:I},{id:`basic`,label:`Basic`,component:N},{id:`preview`,label:`Preview`,component:B},{id:`template`,label:`Template`,component:W},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:Z,themingDoc:ae}}};function se(e,t,n,r,i,a){return d(),o(x,{title:`Vue Image Component`,header:`Image`,description:`Displays a single image with preview and tranformation options.`,componentDocs:i.docs,apiDocs:[`Image`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ce=c(oe,[[`render`,se]]);export{ce as default};