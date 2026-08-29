import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./BJe5RCUZ.js";import{t as f}from"./DTgU0paO.js";import{t as p}from"./M1eoU8Cu.js";import{t as m}from"./BDNMzG2s.js";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{n as v,t as y}from"./UnDkH7mC.js";import{t as b}from"./DL-XYGXz.js";import{n as x,t as S}from"./Dnb0vtka.js";import{t as C}from"./CIbnC4CV.js";var w={};function T(e,a){let o=d,l=g;return n(),r(l,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[a[7]||=s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[a[1]||=c(` ScrollTop uses a button element with an `,-1),a[2]||=s(`i`,null,`aria-label`,-1),a[3]||=c(` that refers to the `,-1),a[4]||=s(`i`,null,`aria.scrollTop`,-1),a[5]||=c(` property of the `,-1),u(o,{to:`/configuration/#locale`},{default:t(()=>[...a[0]||=[c(`locale`,-1)]]),_:1}),a[6]||=c(` API by default, you may use your own aria roles and attributes as any valid attribute is passed to the button element implicitly. `,-1)]),a[8]||=s(`h3`,null,`Keyboard Support`,-1),a[9]||=s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`enter`)]),s(`td`,null,`Scrolls to top.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`space`)]),s(`td`,null,`Scrolls to top.`)])])])],-1)]),_:1},16)}var E=m(w,[[`render`,T]]),D={data(){return{code:{basic:`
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
`}}}},O={class:`card flex flex-col items-center`};function k(r,i,c,d,f,m){let h=g,_=p,v=b;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`ScrollTop listens window scroll by default.`,-1)]]),_:1},16),s(`div`,O,[i[1]||=s(`p`,null,`Scroll down the page to display the ScrollTop component.`,-1),i[2]||=s(`i`,{class:`pi pi-angle-down animate-fadeout animate-duration-1000 animate-infinite text-[2rem] mb-[30rem]`},null,-1),u(_)]),u(v,{code:f.code},null,8,[`code`])],64)}var A=m(D,[[`render`,k]]),j={data(){return{code:{basic:`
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
`}}}},M={class:`card flex justify-center`};function N(r,i,d,m,h,_){let v=g,y=p,x=f,S=b;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Setting the `),s(`i`,null,`target`),c(` property to `),s(`i`,null,`parent`),c(` binds ScrollTop to its parent element that has scrolling content.`)],-1)]]),_:1},16),s(`div`,M,[u(x,{style:{width:`250px`,height:`200px`}},{default:t(()=>[i[1]||=s(`p`,null,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi. Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec. `,-1),u(y,{target:`parent`,threshold:100,icon:`pi pi-arrow-up`,buttonProps:{severity:`contrast`,raised:!0,rounded:!0}})]),_:1})]),u(S,{code:h.code},null,8,[`code`])],64)}var P=m(j,[[`render`,N]]),F={data(){return{code:{basic:`
import ScrollTop from '@wawjs/vue-prime/scrolltop';
`}}}};function I(t,r,i,s,c,d){let f=g,p=b;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var L=m(F,[[`render`,I]]),R={data(){return{docs:[{data:S(`ScrollTop`),key:`ScrollTop`}]}}};function z(e,i,a,o,c,l){let d=p,m=f,h=C;return n(),r(h,{docs:c.docs},{default:t(()=>[u(m,{style:{width:`250px`,height:`200px`}},{default:t(()=>[i[0]||=s(`p`,null,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Vitae et leo duis ut diam. Ultricies mi quis hendrerit dolor magna eget est lorem. Amet consectetur adipiscing elit ut. Nam libero justo laoreet sit amet. Pharetra massa massa ultricies mi quis hendrerit dolor magna. Est ultricies integer quis auctor elit sed vulputate. Consequat ac felis donec et. Tellus orci ac auctor augue mauris. Semper feugiat nibh sed pulvinar proin gravida hendrerit lectus a. Tincidunt arcu non sodales neque sodales. Metus aliquam eleifend mi in nulla posuere sollicitudin aliquam ultrices. Sodales ut etiam sit amet nisl purus. Cursus sit amet dictum sit amet. Tristique senectus et netus et malesuada fames ac turpis egestas. Et tortor consequat id porta nibh venenatis cras sed. Diam maecenas ultricies mi eget mauris. Eget egestas purus viverra accumsan in nisl nisi. Suscipit adipiscing bibendum est ultricies integer. Mattis aliquam faucibus purus in massa tempor nec. `,-1),u(d,{target:`parent`,threshold:100,icon:`pi pi-arrow-up`,buttonProps:{severity:`contrast`,raised:!0,rounded:!0}})]),_:1})]),_:1},8,[`docs`])}var B=m(R,[[`render`,z]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.scrolltop`,label:`ScrollTop PT Options`,component:v,data:S(`ScrollTop`)}]}}},H={class:`doc-main`};function U(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,H,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`ScrollTop Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var W=m(V,[[`render`,U]]),G={};function K(i,a){let o=g;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var q=m(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`ScrollTop`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:q}]}]}}},Y={class:`doc-main`};function X(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,Y,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`ScrollTop Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Z=m(J,[[`render`,X]]),Q={data(){return{docs:[{id:`import`,label:`Import`,component:L},{id:`basic`,label:`Basic`,component:A},{id:`element`,label:`Element`,component:P},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:W,themingDoc:Z}}};function $(e,t,i,a,o,s){let c=y;return n(),r(c,{title:`Vue ScrollTop Component`,header:`ScrollTop`,description:`ScrollTop gets displayed after a certain scroll position and used to navigates to the top of the page quickly.`,componentDocs:o.docs,apiDocs:[`ScrollTop`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ee=m(Q,[[`render`,$]]);export{ee as default};