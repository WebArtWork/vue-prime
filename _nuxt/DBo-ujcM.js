//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Yn as o,_ as s,br as c,jr as l,lr as u,mr as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{n as g,r as _,t as v}from"./ES4xfkVw.js";var y={};function b(e,s){let p=d(`code`);return u(),t(a,null,[o(m,l(i(e.$attrs)),{default:f(()=>[...s[0]||=[n(`p`,null,[r(`With `),n(`i`,null,`@wawjs/vue-prime-icons`),r(` for icons and `),n(`i`,null,`primevue`),r(` for components (except Editor and Chart), multiple items can be imported together.`)],-1)]]),_:1},16),c((u(),t(`pre`,null,[...s[1]||=[n(`code`,null,`
import { Button, InputText } from '@wawjs/vue-prime';
import { SearchIcon, BellIcon } from '@wawjs/vue-prime-icons';

`,-1)]])),[[p,void 0,void 0,{script:!0}]]),s[3]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,`On the other hand, they enable the loading of multiple items from a specific structure as needed, making code management easier.`)],-1),c((u(),t(`pre`,null,[...s[2]||=[n(`code`,null,`
<script setup>
import * as PrimeVue from '@wawjs/vue-prime';

const items = [
    { as: 'Button', class: 'my-button-class' },
    { as: 'InputText', class: 'my-inputtext-class' }
};
<\/script>

<template>
    <component v-for="item of items" :is="PrimeVue[item.as]" :class="item.class" />
</template>

`,-1)]])),[[p]])],64)}var x=s(y,[[`render`,b]]),S={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`overview`,label:`Overview`,component:x}]}}},C={class:`doc`},w={class:`doc-main`},T={class:`doc-intro`},E={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function D(i,s,c,l,d,m){return u(),t(a,null,[o(v,null,{default:f(()=>[o(_,null,{default:f(()=>[...s[0]||=[r(`PrimeVue - Dynamic Imports`,-1)]]),_:1}),o(g,{name:`description`,content:`Dynamic imports enable the loading of multiple items as needed, streamlining the import process.`})]),_:1}),n(`div`,C,[n(`div`,w,[n(`div`,T,[n(`div`,E,[s[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Dynamic Imports`),n(`p`,null,`Dynamic imports enable the loading of multiple items as needed, streamlining the import process.`)],-1),o(e,{docType:`page`,class:`flex-shrink-0`})])]),o(p,{docs:d.docs},null,8,[`docs`])]),o(h,{docs:d.docs},null,8,[`docs`])])],64)}var O=s(S,[[`render`,D]]);export{O as default};