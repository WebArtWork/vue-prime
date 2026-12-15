//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,hn as c,jr as l,lr as u,nr as d,pn as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./BbXbNpH8.js";import{t as v}from"./DOkw7HVA.js";import{t as y}from"./BwV-B6vq.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as S,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";var T={};function E(e,r){return u(),a(h,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[r[7]||=t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[r[1]||=n(` ScrollTop uses a button element with an `,-1),r[2]||=t(`i`,null,`aria-label`,-1),r[3]||=n(` that refers to the `,-1),r[4]||=t(`i`,null,`aria.scrollTop`,-1),r[5]||=n(` property of the `,-1),c(f,{to:`/configuration/#locale`},{default:p(()=>[...r[0]||=[n(`locale`,-1)]]),_:1}),r[6]||=n(` API by default, you may use your own aria roles and attributes as any valid attribute is passed to the button element implicitly. `,-1)]),r[8]||=t(`h3`,null,`Keyboard Support`,-1),r[9]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Scrolls to top.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Scrolls to top.`)])])])],-1)]),_:1},16)}var D=s(T,[[`render`,E]]),O={data(){return{code:{basic:`
<ScrollTop />
`,options:`
<template>
    <div class="card flex flex-col items-center" style="height: 2000px">
        <p>Scroll down the page to display the ScrollTop component.</p>
        <i class="pi pi-angle-down animate-fadeout animate-duration-1000 animate-infinite text-[2rem] mb-[30rem]"></i>
        <ScrollTop />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center" style="height: 2000px">
        <p>Scroll down the page to display the ScrollTop component.</p>
        <i class="pi pi-angle-down animate-fadeout animate-duration-1000 animate-infinite text-[2rem] mb-[30rem]"></i>
        <ScrollTop />
    </div>
</template>

<script setup>
<\/script>
`}}}},k={class:`card flex flex-col items-center`};function A(n,a,s,c,d,f){return u(),e(i,null,[o(h,l(r(n.$attrs)),{default:p(()=>[...a[0]||=[t(`p`,null,`ScrollTop listens window scroll by default.`,-1)]]),_:1},16),t(`div`,k,[a[1]||=t(`p`,null,`Scroll down the page to display the ScrollTop component.`,-1),a[2]||=t(`i`,{class:`pi pi-angle-down animate-fadeout animate-duration-1000 animate-infinite text-[2rem] mb-[30rem]`},null,-1),o(_)]),o(v,{code:d.code},null,8,[`code`])],64)}var j=s(O,[[`render`,A]]),M={data(){return{code:{basic:`
<ScrollPanel style="width: 250px; height: 200px">
    <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing
        elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper
        feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet
        dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi.
        Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec.
    </p>
    <ScrollTop target="parent" :threshold="100" icon="pi pi-arrow-up" :buttonProps="{ severity: 'contrast', raised: true, rounded: true }" />
</ScrollPanel>
`,options:`
<template>
    <div class="card flex justify-center">
        <ScrollPanel style="width: 250px; height: 200px">
            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing
                elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper
                feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet
                dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi.
                Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec.
            </p>
            <ScrollTop target="parent" :threshold="100" icon="pi pi-arrow-up" :buttonProps="{ severity: 'contrast', raised: true, rounded: true }" />
        </ScrollPanel>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ScrollPanel style="width: 250px; height: 200px">
            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing
                elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper
                feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet
                dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi.
                Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec.
            </p>
            <ScrollTop target="parent" :threshold="100" icon="pi pi-arrow-up" :buttonProps="{ severity: 'contrast', raised: true, rounded: true }" />
        </ScrollPanel>
    </div>
</template>
`}}}},N={class:`card flex justify-center`};function P(a,s,c,d,f,m){return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,[n(`Setting the `),t(`i`,null,`target`),n(` property to `),t(`i`,null,`parent`),n(` binds ScrollTop to its parent element that has scrolling content.`)],-1)]]),_:1},16),t(`div`,N,[o(y,{style:{width:`250px`,height:`200px`}},{default:p(()=>[s[1]||=t(`p`,null,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi. Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec. `,-1),o(_,{target:`parent`,threshold:100,icon:`pi pi-arrow-up`,buttonProps:{severity:`contrast`,raised:!0,rounded:!0}})]),_:1})]),o(v,{code:f.code},null,8,[`code`])],64)}var F=s(M,[[`render`,P]]),I={data(){return{code:{basic:`
import ScrollTop from '@wawjs/vue-prime/scrolltop';
`}}}};function L(t,n,a,s,c,d){return u(),e(i,null,[o(h,l(r(t.$attrs)),null,16),o(v,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var R=s(I,[[`render`,L]]),ee={data(){return{docs:[{data:C(`ScrollTop`),key:`ScrollTop`}]}}};function z(e,n,r,i,s,c){return u(),a(w,{docs:s.docs},{default:p(()=>[o(y,{style:{width:`250px`,height:`200px`}},{default:p(()=>[n[0]||=t(`p`,null,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi. Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec. `,-1),o(_,{target:`parent`,threshold:100,icon:`pi pi-arrow-up`,buttonProps:{severity:`contrast`,raised:!0,rounded:!0}})]),_:1})]),_:1},8,[`docs`])}var B=s(ee,[[`render`,z]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.scrolltop`,label:`ScrollTop PT Options`,component:b,data:C(`ScrollTop`)}]}}},H={class:`doc-main`};function U(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,H,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ScrollTop Pass Through`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var W=s(V,[[`render`,U]]),G={};function K(e,i){return u(),a(h,l(r(e.$attrs)),{default:p(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var q=s(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:S(`ScrollTop`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:q}]}]}}},Y={class:`doc-main`};function X(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,Y,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ScrollTop Theming`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var Z=s(J,[[`render`,X]]),Q={data(){return{docs:[{id:`import`,label:`Import`,component:R},{id:`basic`,label:`Basic`,component:j},{id:`element`,label:`Element`,component:F},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:W,themingDoc:Z}}};function $(e,t,n,r,i,o){return u(),a(x,{title:`Vue ScrollTop Component`,header:`ScrollTop`,description:`ScrollTop gets displayed after a certain scroll position and used to navigates to the top of the page quickly.`,componentDocs:i.docs,apiDocs:[`ScrollTop`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var te=s(Q,[[`render`,$]]);export{te as default};