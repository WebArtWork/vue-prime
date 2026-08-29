import{$ as e,Nt as t,Q as n,R as r,U as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./BDNMzG2s.js";import{n as f,r as p,t as m}from"./BGi-knRH.js";import{t as h}from"./BJ_cuMFF.js";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";var y={};function b(d,f){let p=_,m=i(`code`);return r(),a(o,null,[u(p,t(l(d.$attrs)),{default:n(()=>[...f[0]||=[s(`p`,null,[c(`With `),s(`i`,null,`@wawjs/vue-prime-icons`),c(` for icons and `),s(`i`,null,`primevue`),c(` for components (except Editor and Chart), multiple items can be imported together.`)],-1)]]),_:1},16),e((r(),a(`pre`,null,[...f[1]||=[s(`code`,null,`
import { Button, InputText } from '@wawjs/vue-prime';
import { SearchIcon, BellIcon } from '@wawjs/vue-prime-icons';

`,-1)]])),[[m,void 0,void 0,{script:!0}]]),f[3]||=s(`div`,{class:`doc-section-description mt-4`},[s(`p`,null,`On the other hand, they enable the loading of multiple items from a specific structure as needed, making code management easier.`)],-1),e((r(),a(`pre`,null,[...f[2]||=[s(`code`,null,`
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

`,-1)]])),[[m]])],64)}var x=d(y,[[`render`,b]]),S={components:{DocCopyMarkdown:h},data(){return{docs:[{id:`overview`,label:`Overview`,component:x}]}}},C={class:`doc`},w={class:`doc-main`},T={class:`doc-intro`},E={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function D(e,t,i,l,d,_){let y=p,b=f,x=m,S=h,D=g,O=v;return r(),a(o,null,[u(x,null,{default:n(()=>[u(y,null,{default:n(()=>[...t[0]||=[c(`PrimeVue - Dynamic Imports`,-1)]]),_:1}),u(b,{name:`description`,content:`Dynamic imports enable the loading of multiple items as needed, streamlining the import process.`})]),_:1}),s(`div`,C,[s(`div`,w,[s(`div`,T,[s(`div`,E,[t[1]||=s(`div`,{class:`flex-1`},[s(`h1`,null,`Dynamic Imports`),s(`p`,null,`Dynamic imports enable the loading of multiple items as needed, streamlining the import process.`)],-1),u(S,{docType:`page`,class:`flex-shrink-0`})])]),u(D,{docs:d.docs},null,8,[`docs`])]),u(O,{docs:d.docs},null,8,[`docs`])])],64)}var O=d(S,[[`render`,D]]);export{O as default};