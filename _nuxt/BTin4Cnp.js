//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,nr as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./DOkw7HVA.js";import{t as _}from"./BC4bStK4.js";import{t as v}from"./ZK_P3ndf.js";import{r as y,t as ee}from"./CX0eGGVu.js";import{n as b,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={data(){return{code:{basic:`
<span id="label_status" />
<ProgressBar aria-labelledby="label_status" />

<ProgressBar aria-label="Status" />
`}}}};function E(e,r,i,a,c,l){return u(),o(m,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` ProgressBar components uses `),t(`i`,null,`progressbar`),n(` role along with `),t(`i`,null,`aria-valuemin`),n(`, `),t(`i`,null,`aria-valuemax`),n(` and `),t(`i`,null,`aria-valuenow`),n(` attributes. Value to describe the component can be defined using `),t(`i`,null,`aria-labelledby`),n(` and `),t(`i`,null,`aria-label`),n(` props. `)],-1),s(g,d({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`p`,null,`Not applicable.`,-1)]),_:1},16)}var D=c(T,[[`render`,E]]),O={data(){return{code:{basic:`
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
`}}}},k={class:`card`};function A(r,o,c,d,p,h){return u(),e(a,null,[s(m,l(i(r.$attrs)),{default:f(()=>[...o[0]||=[t(`p`,null,[n(`ProgressBar is used with the `),t(`i`,null,`value`),n(` property.`)],-1)]]),_:1},16),t(`div`,k,[s(_,{value:50})]),s(g,{code:p.code},null,8,[`code`])],64)}var j=c(O,[[`render`,A]]),M={data(){return{value:0,interval:null,code:{basic:`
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
`}}},mounted(){this.startProgress()},beforeUnmount(){this.endProgress()},methods:{startProgress(){this.interval=v(()=>{let e=this.value+Math.floor(Math.random()*10)+1;e>=100&&(e=100,this.$toast.add({severity:`info`,summary:`Success`,detail:`Process Completed`,life:1e3}),this.endProgress()),this.value=e},2e3)},endProgress(){clearInterval(this.interval),this.interval=null}}},N={class:`card`};function P(n,r,o,c,d,p){return u(),e(a,null,[s(m,l(i(n.$attrs)),{default:f(()=>[...r[0]||=[t(`p`,null,`Value is reactive so updating it dynamically changes the bar as well.`,-1)]]),_:1},16),t(`div`,N,[s(_,{value:d.value},null,8,[`value`])]),s(g,{code:d.code},null,8,[`code`])],64)}var F=c(M,[[`render`,P]]),I={data(){return{code:{basic:`
import ProgressBar from '@wawjs/vue-prime/progressbar';
`}}}};function L(t,n,r,o,c,d){return u(),e(a,null,[s(m,l(i(t.$attrs)),null,16),s(g,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var R=c(I,[[`render`,L]]),z={data(){return{code:{basic:`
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
`}}}},te={class:`card`};function B(r,o,c,d,p,h){return u(),e(a,null,[s(m,l(i(r.$attrs)),{default:f(()=>[...o[0]||=[t(`p`,null,[n(`For progresses with no value to track, set the `),t(`i`,null,`mode`),n(` property to `),t(`i`,null,`indeterminate`),n(`.`)],-1)]]),_:1},16),t(`div`,te,[s(_,{mode:`indeterminate`,style:{height:`6px`}})]),s(g,{code:p.code},null,8,[`code`])],64)}var V=c(z,[[`render`,B]]),H={data(){return{value:40,code:{basic:`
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
`}}}},U={class:`card`};function W(o,c,d,p,h,v){return u(),e(a,null,[s(m,l(i(o.$attrs)),{default:f(()=>[...c[0]||=[t(`p`,null,[n(`Custom content inside the ProgressBar is defined with the `),t(`i`,null,`default`),n(` slot.`)],-1)]]),_:1},16),t(`div`,U,[s(_,{value:h.value},{default:f(()=>[n(r(h.value)+`/100 `,1)]),_:1},8,[`value`])]),s(g,{code:h.code},null,8,[`code`])],64)}var G=c(H,[[`render`,W]]),K={data(){return{docs:[{data:S(`ProgressBar`),key:`ProgressBar`}]}}},q={class:`w-full`};function J(e,n,r,i,a,c){return u(),o(C,{docs:a.docs},{default:f(()=>[t(`div`,q,[s(_,{value:50})])]),_:1},8,[`docs`])}var Y=c(K,[[`render`,J]]),X={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Y},{id:`pt.doc.progressbar`,label:`ProgressBar PT Options`,component:y,data:S(`ProgressBar`)}]}}},Z={class:`doc-main`};function Q(n,r,i,o,c,l){return u(),e(a,null,[t(`div`,Z,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ProgressBar Pass Through`)],-1),s(p,{docs:c.docs},null,8,[`docs`])]),s(h,{docs:c.docs},null,8,[`docs`])],64)}var ne=c(X,[[`render`,Q]]),re={};function ie(e,r){return u(),o(m,l(i(e.$attrs)),{default:f(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ae=c(re,[[`render`,ie]]),oe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:b(`ProgressBar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:x(`ProgressBar`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`progressbar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ae}]}]}}},$={class:`doc-main`};function se(n,r,i,o,c,l){return u(),e(a,null,[t(`div`,$,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ProgressBar Theming`)],-1),s(p,{docs:c.docs},null,8,[`docs`])]),s(h,{docs:c.docs},null,8,[`docs`])],64)}var ce=c(oe,[[`render`,se]]),le={data(){return{docs:[{id:`import`,label:`Import`,component:R},{id:`basic`,label:`Basic`,component:j},{id:`dynamic`,label:`Dynamic`,component:F},{id:`template`,label:`Template`,component:G},{id:`indeterminate`,label:`Indeterminate`,component:V},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:ne,themingDoc:ce}}};function ue(e,t,n,r,i,a){return u(),o(ee,{title:`Vue ProgressBar Component`,header:`ProgressBar`,description:`ProgressBar is a process status indicator.`,componentDocs:i.docs,apiDocs:[`ProgressBar`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var de=c(le,[[`render`,ue]]);export{de as default};