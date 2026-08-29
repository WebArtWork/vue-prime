import{Ft as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./DwiQ6qc-.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as C}from"./CiMBWsLk.js";import{t as w}from"./CSenir33.js";var T={data(){return{code:{basic:`
<span id="label_status" />
<ProgressBar aria-labelledby="label_status" />

<ProgressBar aria-label="Status" />
`}}}};function E(e,t,o,s,u,f){let p=y,m=h;return r(),i(m,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=c(`h3`,null,`Screen Reader`,-1),t[1]||=c(`p`,null,[l(` ProgressBar components uses `),c(`i`,null,`progressbar`),l(` role along with `),c(`i`,null,`aria-valuemin`),l(`, `),c(`i`,null,`aria-valuemax`),l(` and `),c(`i`,null,`aria-valuenow`),l(` attributes. Value to describe the component can be defined using `),c(`i`,null,`aria-labelledby`),l(` and `),c(`i`,null,`aria-label`),l(` props. `)],-1),d(p,a({code:u.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=c(`h3`,null,`Keyboard Support`,-1),t[3]||=c(`p`,null,`Not applicable.`,-1)]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{code:{basic:`
<ProgressBar :value="50"></ProgressBar>
`,options:`
<template>
    <div class="card">
        <ProgressBar :value="50"></ProgressBar>
    </div>
</template>

<script >

<\/script>
`,composition:`
<template>
    <div class="card">
        <ProgressBar :value="50"></ProgressBar>
    </div>
</template>

<script setup>

<\/script>
`}}}},k={class:`card`};function A(e,i,a,p,m,g){let _=h,v=f,b=y;return r(),o(s,null,[d(_,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`ProgressBar is used with the `),c(`i`,null,`value`),l(` property.`)],-1)]]),_:1},16),c(`div`,k,[d(v,{value:50})]),d(b,{code:m.code},null,8,[`code`])],64)}var j=p(O,[[`render`,A]]),M={data(){return{value:0,interval:null,code:{basic:`
<ProgressBar :value="value"></ProgressBar>
`,options:`
<template>
    <div class="card">
        <Toast></Toast>
        <ProgressBar :value="value1" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: 0,
            interval: null
        };
    },
    mounted() {
        this.startProgress();
    },
    beforeUnmount() {
        this.endProgress();
    },
    methods: {
        startProgress() {
            this.interval = setInterval(() => {
                let newValue = this.value1 + Math.floor(Math.random() * 10) + 1;

                if (newValue >= 100) {
                    newValue = 100;
                    this.$toast.add({ severity: 'info', summary: 'Success', detail: 'Process Completed', life: 1000 });
                }

                this.value1 = newValue;
            }, 2000);
        },
        endProgress() {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast></Toast>
        <ProgressBar :value="value1" />
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useToast } from "@wawjs/vue-prime/usetoast";

onMounted(() => {
    startProgress();
});

onBeforeUnmount(() => {
    endProgress();
});

const toast = useToast();
const value1 = ref(0);
const interval = ref();
const startProgress = () => {
    interval.value = setInterval(() => {
        let newValue = value1.value + Math.floor(Math.random() * 10) + 1;
        if (newValue >= 100) {
            newValue = 100;
            toast.add({ severity: 'info', summary: 'Success', detail: 'Process Completed', life: 1000 });
        }
        value1.value = newValue;
    }, 2000);
};
const endProgress = () => {
    clearInterval(interval.value);
    interval.value = null;
};
<\/script>
`}}},mounted(){this.startProgress()},beforeUnmount(){this.endProgress()},methods:{startProgress(){this.interval=w(()=>{let e=this.value+Math.floor(Math.random()*10)+1;e>=100&&(e=100,this.$toast.add({severity:`info`,summary:`Success`,detail:`Process Completed`,life:1e3}),this.endProgress()),this.value=e},2e3)},endProgress(){clearInterval(this.interval),this.interval=null}}},N={class:`card`};function P(e,i,a,l,p,m){let g=h,_=f,v=y;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,`Value is reactive so updating it dynamically changes the bar as well.`,-1)]]),_:1},16),c(`div`,N,[d(_,{value:p.value},null,8,[`value`])]),d(v,{code:p.code},null,8,[`code`])],64)}var F=p(M,[[`render`,P]]),I={data(){return{code:{basic:`
import ProgressBar from '@wawjs/vue-prime/progressbar';
`}}}};function L(e,n,i,a,c,l){let f=h,p=y;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var R=p(I,[[`render`,L]]),z={data(){return{code:{basic:`
<ProgressBar mode="indeterminate" style="height: 6px"></ProgressBar>
`,options:`
<template>
    <div class="card">
        <ProgressBar mode="indeterminate" style="height: 6px"></ProgressBar>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card">
        <ProgressBar mode="indeterminate" style="height: 6px"></ProgressBar>
    </div>
</template>

<script setup>

<\/script>
`}}}},B={class:`card`};function V(e,i,a,p,m,g){let _=h,v=f,b=y;return r(),o(s,null,[d(_,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`For progresses with no value to track, set the `),c(`i`,null,`mode`),l(` property to `),c(`i`,null,`indeterminate`),l(`.`)],-1)]]),_:1},16),c(`div`,B,[d(v,{mode:`indeterminate`,style:{height:`6px`}})]),d(b,{code:m.code},null,8,[`code`])],64)}var H=p(z,[[`render`,V]]),te={data(){return{value:40,code:{basic:`
<ProgressBar :value="40"> {{ value }}/100 </ProgressBar>
`,options:`
<template>
    <div class="card">
        <ProgressBar :value="40"> {{ value }}/100 </ProgressBar>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 40
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <ProgressBar :value="40"> {{ value }}/100 </ProgressBar>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(40);
<\/script>
`}}}},U={class:`card`};function W(i,a,p,m,g,_){let v=h,b=f,x=y;return r(),o(s,null,[d(v,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`Custom content inside the ProgressBar is defined with the `),c(`i`,null,`default`),l(` slot.`)],-1)]]),_:1},16),c(`div`,U,[d(b,{value:g.value},{default:n(()=>[l(e(g.value)+`/100 `,1)]),_:1},8,[`value`])]),d(x,{code:g.code},null,8,[`code`])],64)}var G=p(te,[[`render`,W]]),K={data(){return{docs:[{data:S(`ProgressBar`),key:`ProgressBar`}]}}},q={class:`w-full`};function J(e,t,a,o,s,l){let u=f,p=ee;return r(),i(p,{docs:s.docs},{default:n(()=>[c(`div`,q,[d(u,{value:50})])]),_:1},8,[`docs`])}var Y=p(K,[[`render`,J]]),X={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Y},{id:`pt.doc.progressbar`,label:`ProgressBar PT Options`,component:_,data:S(`ProgressBar`)}]}}},Z={class:`doc-main`};function Q(e,t,n,i,a,l){let u=m,f=g;return r(),o(s,null,[c(`div`,Z,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`ProgressBar Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var ne=p(X,[[`render`,Q]]),re={};function ie(e,a){let o=h;return r(),i(o,t(u(e.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ae=p(re,[[`render`,ie]]),oe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`ProgressBar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`ProgressBar`)},{id:`theming.preset`,label:`Built-in Presets`,component:C,data:`progressbar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ae}]}]}}},$={class:`doc-main`};function se(e,t,n,i,a,l){let u=m,f=g;return r(),o(s,null,[c(`div`,$,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`ProgressBar Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var ce=p(oe,[[`render`,se]]),le={data(){return{docs:[{id:`import`,label:`Import`,component:R},{id:`basic`,label:`Basic`,component:j},{id:`dynamic`,label:`Dynamic`,component:F},{id:`template`,label:`Template`,component:G},{id:`indeterminate`,label:`Indeterminate`,component:H},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:ne,themingDoc:ce}}};function ue(e,t,n,a,o,s){let c=v;return r(),i(c,{title:`Vue ProgressBar Component`,header:`ProgressBar`,description:`ProgressBar is a process status indicator.`,componentDocs:o.docs,apiDocs:[`ProgressBar`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var de=p(le,[[`render`,ue]]);export{de as default};