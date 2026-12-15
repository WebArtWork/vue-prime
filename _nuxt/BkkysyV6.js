//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,t as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./DCeZk4r3.js";import{t as _}from"./BiG24H0w.js";import{t as v}from"./DOkw7HVA.js";import{r as y,t as b}from"./CX0eGGVu.js";import{n as x,r as S,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={};function D(e,r){return l(),a(m,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` BlockUI manages `),t(`i`,null,`aria-busy`),n(` state attribute when the UI gets blocked and unblocked. Any valid attribute is passed to the root element so additional attributes like `),t(`i`,null,`role`),n(` and `),t(`i`,null,`aria-live`),n(` can be used to define live regions. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var O=s(E,[[`render`,D]]),k={data(){return{blocked:!1,code:{basic:`
<div class="mb-4">
    <Button label="Block" @click="blocked = true" class="me-2" severity="secondary"></Button>
    <Button label="Unblock" @click="blocked = false" severity="secondary"></Button>
</div>
<BlockUI :blocked="blocked">
    <Panel header="Basic">
        <p class="m-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
    </Panel>
</BlockUI>
`,options:`
<template>
    <div class="card">
        <div class="mb-4">
            <Button label="Block" @click="blocked = true" class="me-2" severity="secondary"></Button>
            <Button label="Unblock" @click="blocked = false" severity="secondary"></Button>
        </div>
        <BlockUI :blocked="blocked">
            <Panel header="Basic">
                <p class="m-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </Panel>
        </BlockUI>
    </div>
</template>

<script>
export default {
    data() {
        return {
            blocked: false
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="mb-4">
            <Button label="Block" @click="blocked = true" class="me-2" severity="secondary"></Button>
            <Button label="Unblock" @click="blocked = false" severity="secondary"></Button>
        </div>
        <BlockUI :blocked="blocked">
            <Panel header="Basic">
                <p class="m-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </Panel>
        </BlockUI>
    </div>
</template>

<script setup>
import { ref } from "vue";

const blocked = ref(false);
<\/script>
`}}}},A={class:`card`},j={class:`mb-4`};function M(a,s,u,p,h,y){return l(),e(i,null,[o(m,c(r(a.$attrs)),{default:f(()=>[...s[2]||=[t(`p`,null,[n(`The element to block should be placed as a child of BlockUI and `),t(`i`,null,`blocked`),n(` property is required to control the state.`)],-1)]]),_:1},16),t(`div`,A,[t(`div`,j,[o(d,{label:`Block`,onClick:s[0]||=e=>h.blocked=!0,class:`me-2`,severity:`secondary`}),o(d,{label:`Unblock`,onClick:s[1]||=e=>h.blocked=!1,severity:`secondary`})]),o(g,{blocked:h.blocked},{default:f(()=>[o(_,{header:`Basic`},{default:f(()=>[...s[3]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1},8,[`blocked`])]),o(v,{code:h.code},null,8,[`code`])],64)}var N=s(k,[[`render`,M]]),P={data(){return{blocked:!1,code:{basic:`
<BlockUI :blocked="blocked" fullScreen />
<Button label="Block" @click="blocked = true" />
`,options:`
<template>
    <div class="card">
        <BlockUI :blocked="blocked" fullScreen />
        <Button label="Block" @click="blockDocument" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            blocked: false
        }
    },
    methods: {
        blockDocument() {
            this.blocked = true;

            setTimeout(() => {
                this.blocked = false;
            }, 3000);
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <BlockUI :blocked="blocked" fullScreen />
        <Button label="Block" @click="blockDocument" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const blocked = ref(false);
const blockDocument = () => {
    blocked.value = true;

    setTimeout(() => {
        blocked.value = false;
    }, 3000);
}
<\/script>
`}}},methods:{blockDocument(){this.blocked=!0,setTimeout(()=>{this.blocked=!1},3e3)}}},F={class:`card`};function I(a,s,u,p,h,_){return l(),e(i,null,[o(m,c(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Enabling `),t(`i`,null,`fullScreen`),n(` property controls the document.`)],-1)]]),_:1},16),t(`div`,F,[o(g,{blocked:h.blocked,fullScreen:``},null,8,[`blocked`]),o(d,{label:`Block`,onClick:_.blockDocument},null,8,[`onClick`])]),o(v,{code:h.code},null,8,[`code`])],64)}var L=s(P,[[`render`,I]]),ee={data(){return{code:{basic:`
import BlockUI from '@wawjs/vue-prime/blockui';
`}}}};function R(t,n,a,s,u,d){return l(),e(i,null,[o(m,c(r(t.$attrs)),null,16),o(v,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var z=s(ee,[[`render`,R]]),B={data(){return{docs:[{data:C(`BlockUI`),key:`BlockUI`}]}}};function V(e,n,r,i,s,c){return l(),a(w,{docs:s.docs},{default:f(()=>[o(g,{blocked:``},{default:f(()=>[o(_,{header:`Basic`},{default:f(()=>[...n[0]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1})]),_:1},8,[`docs`])}var H=s(B,[[`render`,V]]),U={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:H},{id:`pt.doc.blockui`,label:`BlockUI PT Options`,component:y,data:C(`BlockUI`)}]}}},W={class:`doc-main`};function G(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,W,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`BlockUI Pass Through`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var K=s(U,[[`render`,G]]),q={};function J(e,i){return l(),a(m,c(r(e.$attrs)),{default:f(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Y=s(q,[[`render`,J]]),X={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:x(`BlockUI`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:S(`BlockUI`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`blockui`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Y}]}]}}},Z={class:`doc-main`};function Q(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Z,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`BlockUI Theming`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var $=s(X,[[`render`,Q]]),te={data(){return{docs:[{id:`import`,label:`Import`,component:z},{id:`basic`,label:`Basic`,component:N},{id:`document`,label:`Document`,component:L},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:K,themingDoc:$}}};function ne(e,t,n,r,i,o){return l(),a(b,{title:`Vue BlockUI Component`,header:`BlockUI`,description:`BlockUI can either block other components or the whole page.`,componentDocs:i.docs,apiDocs:[`BlockUI`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var re=s(te,[[`render`,ne]]);export{re as default};