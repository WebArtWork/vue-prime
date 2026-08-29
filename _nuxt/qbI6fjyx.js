import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./yOz2TqQk.js";import{t as f}from"./DbRJgyJ5.js";import{t as p}from"./BDNMzG2s.js";import{t as m}from"#entry";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{n as v,t as y}from"./UnDkH7mC.js";import{t as b}from"./DL-XYGXz.js";import{n as x,r as S,t as C}from"./Dnb0vtka.js";import{t as w}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={};function D(e,a){let o=g;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` BlockUI manages `),s(`i`,null,`aria-busy`),c(` state attribute when the UI gets blocked and unblocked. Any valid attribute is passed to the root element so additional attributes like `),s(`i`,null,`role`),c(` and `),s(`i`,null,`aria-live`),c(` can be used to define live regions. `)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var O=p(E,[[`render`,D]]),k={data(){return{blocked:!1,code:{basic:`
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
`}}}},A={class:`card`},j={class:`mb-4`};function M(r,i,p,h,_,v){let y=g,x=m,S=f,C=d,w=b;return n(),a(o,null,[u(y,e(l(r.$attrs)),{default:t(()=>[...i[2]||=[s(`p`,null,[c(`The element to block should be placed as a child of BlockUI and `),s(`i`,null,`blocked`),c(` property is required to control the state.`)],-1)]]),_:1},16),s(`div`,A,[s(`div`,j,[u(x,{label:`Block`,onClick:i[0]||=e=>_.blocked=!0,class:`me-2`,severity:`secondary`}),u(x,{label:`Unblock`,onClick:i[1]||=e=>_.blocked=!1,severity:`secondary`})]),u(C,{blocked:_.blocked},{default:t(()=>[u(S,{header:`Basic`},{default:t(()=>[...i[3]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1},8,[`blocked`])]),u(w,{code:_.code},null,8,[`code`])],64)}var N=p(k,[[`render`,M]]),P={data(){return{blocked:!1,code:{basic:`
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
`}}},methods:{blockDocument(){this.blocked=!0,setTimeout(()=>{this.blocked=!1},3e3)}}},F={class:`card`};function I(r,i,f,p,h,_){let v=g,y=d,x=m,S=b;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Enabling `),s(`i`,null,`fullScreen`),c(` property controls the document.`)],-1)]]),_:1},16),s(`div`,F,[u(y,{blocked:h.blocked,fullScreen:``},null,8,[`blocked`]),u(x,{label:`Block`,onClick:_.blockDocument},null,8,[`onClick`])]),u(S,{code:h.code},null,8,[`code`])],64)}var L=p(P,[[`render`,I]]),R={data(){return{code:{basic:`
import BlockUI from '@wawjs/vue-prime/blockui';
`}}}};function z(t,r,i,s,c,d){let f=g,p=b;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var B=p(R,[[`render`,z]]),V={data(){return{docs:[{data:C(`BlockUI`),key:`BlockUI`}]}}};function H(e,i,a,o,c,l){let p=f,m=d,h=w;return n(),r(h,{docs:c.docs},{default:t(()=>[u(m,{blocked:``},{default:t(()=>[u(p,{header:`Basic`},{default:t(()=>[...i[0]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1})]),_:1},8,[`docs`])}var U=p(V,[[`render`,H]]),W={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:U},{id:`pt.doc.blockui`,label:`BlockUI PT Options`,component:v,data:C(`BlockUI`)}]}}},G={class:`doc-main`};function K(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,G,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`BlockUI Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var q=p(W,[[`render`,K]]),J={};function Y(i,a){let o=g;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var X=p(J,[[`render`,Y]]),Z={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`BlockUI`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:S(`BlockUI`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`blockui`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:X}]}]}}},Q={class:`doc-main`};function $(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,Q,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`BlockUI Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var ee=p(Z,[[`render`,$]]),te={data(){return{docs:[{id:`import`,label:`Import`,component:B},{id:`basic`,label:`Basic`,component:N},{id:`document`,label:`Document`,component:L},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:q,themingDoc:ee}}};function ne(e,t,i,a,o,s){let c=y;return n(),r(c,{title:`Vue BlockUI Component`,header:`BlockUI`,description:`BlockUI can either block other components or the whole page.`,componentDocs:o.docs,apiDocs:[`BlockUI`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var re=p(te,[[`render`,ne]]);export{re as default};