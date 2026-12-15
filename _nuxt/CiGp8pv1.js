//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,nr as d,t as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./DBm6evwV.js";import{t as v}from"./DOkw7HVA.js";import{t as ee}from"./CedwN2Mo.js";import{t as y}from"./nitYBdk4.js";import{t as b}from"./X1UB6ddv.js";import{n as x}from"./BcI9fDTK.js";import{r as S,t as C}from"./CX0eGGVu.js";import{n as w,r as T,t as E}from"./BVho7Rb6.js";import{t as D}from"./DPxNq1LU.js";import{t as O}from"./D16u7m1l.js";var k={};function A(e,r){return u(),o(h,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(`Inplace component defines `),t(`i`,null,`aria-live`),n(` as "polite" by default, since any valid attribute is passed to the main container aria roles and attributes of the root element can be customized easily.`)],-1),t(`h3`,null,`View Mode Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Switches to content.`)])])])],-1)]]),_:1},16)}var j=c(k,[[`render`,A]]),M={data(){return{code:{basic:`
<Inplace>
    <template #display> View Content </template>
    <template #content>
        <p class="m-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
    </template>
</Inplace>
`,options:`
<template>
    <div class="card">
        <Inplace>
            <template #display> View Content </template>
            <template #content>
                <p class="m-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </template>
        </Inplace>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card">
        <Inplace>
            <template #display> View Content </template>
            <template #content>
                <p class="m-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </template>
        </Inplace>
    </div>
</template>

<script setup>

<\/script>
`}}}},N={class:`card`};function P(r,o,c,d,f,m){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[0]||=[t(`p`,null,[t(`i`,null,`Inplace`),n(` component requires `),t(`i`,null,`display`),n(` and `),t(`i`,null,`content`),n(` templates to define the content of each state.`)],-1)]]),_:1},16),t(`div`,N,[s(_,null,{display:p(()=>[...o[1]||=[n(` View Content `,-1)]]),content:p(()=>[...o[2]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),s(v,{code:f.code},null,8,[`code`])],64)}var F=c(M,[[`render`,P]]),I={data(){return{code:{basic:`
<Inplace>
    <template #display>
        <span class="inline-flex items-center gap-2">
            <span class="pi pi-image"></span>
            <span>View Photo</span>
        </span>
    </template>
    <template #content>
        <img class="w-full sm:w-80 shadow-md" alt="Nature" src="https://primefaces.org/cdn/primevue/images/nature/nature8.jpg" />
    </template>
</Inplace>
`,options:`
<template>
    <div class="card">
        <Inplace>
            <template #display>
                <span class="inline-flex items-center gap-2">
                    <span class="pi pi-image"></span>
                    <span>View Photo</span>
                </span>
            </template>
            <template #content>
                <img class="w-full sm:w-80 shadow-md" alt="Nature" src="https://primefaces.org/cdn/primevue/images/nature/nature8.jpg" />
            </template>
        </Inplace>
    </div>
</template>
<script>

<\/script>
`,composition:`
<template>
    <div class="card">
        <Inplace>
            <template #display>
                <span class="inline-flex items-center gap-2">
                    <span class="pi pi-image"></span>
                    <span>View Photo</span>
                </span>
            </template>
            <template #content>
                <img class="w-full sm:w-80 shadow-md" alt="Nature" src="https://primefaces.org/cdn/primevue/images/nature/nature8.jpg" />
            </template>
        </Inplace>
    </div>
</template>

<script setup>

<\/script>
`}}}},L={class:`card`};function R(n,r,o,c,d,f){return u(),e(a,null,[s(h,l(i(n.$attrs)),{default:p(()=>[...r[0]||=[t(`p`,null,`Any content such as an image can be placed inside an Inplace.`,-1)]]),_:1},16),t(`div`,L,[s(_,null,{display:p(()=>[...r[1]||=[t(`span`,{class:`inline-flex items-center gap-2`},[t(`span`,{class:`pi pi-image`}),t(`span`,null,`View Photo`)],-1)]]),content:p(()=>[...r[2]||=[t(`img`,{class:`w-full sm:w-80 shadow-md`,alt:`Nature`,src:`https://primefaces.org/cdn/primevue/images/nature/nature8.jpg`},null,-1)]]),_:1})]),s(v,{code:d.code},null,8,[`code`])],64)}var z=c(I,[[`render`,R]]),B={data(){return{code:{basic:`
import Inplace from '@wawjs/vue-prime/inplace';
`}}}};function V(t,n,r,o,c,d){return u(),e(a,null,[s(h,l(i(t.$attrs)),null,16),s(v,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var te=c(B,[[`render`,V]]),H={data(){return{text:null,code:{basic:`
<Inplace>
    <template #display>
        {{ text || 'Click to Edit' }}
    </template>
    <template #content="{ closeCallback }">
        <span class="inline-flex items-center gap-2">
            <InputText v-model="text" autofocus />
            <Button icon="pi pi-times" text severity="danger" @click="closeCallback" />
        </span>
    </template>
</Inplace>
`,options:`
<template>
    <div class="card">
        <Inplace>
            <template #display>
                {{ text || 'Click to Edit' }}
            </template>
            <template #content="{ closeCallback }">
                <span class="inline-flex items-center gap-2">
                    <InputText v-model="text" autofocus />
                    <Button icon="pi pi-times" text severity="danger" @click="closeCallback" />
                </span>
            </template>
        </Inplace>
    </div>
</template>

<script>
export default {
    data() {
        return {
            text: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Inplace>
            <template #display>
                {{ text || 'Click to Edit' }}
            </template>
            <template #content="{ closeCallback }">
                <span class="inline-flex items-center gap-2">
                    <InputText v-model="text" autofocus />
                    <Button icon="pi pi-times" text severity="danger" @click="closeCallback" />
                </span>
            </template>
        </Inplace>
    </div>
</template>

<script setup>
import { ref } from "vue";

const text = ref();
<\/script>
`}}}},U={class:`card`},W={class:`inline-flex items-center gap-2`};function G(o,c,d,m,g,y){return u(),e(a,null,[s(h,l(i(o.$attrs)),{default:p(()=>[...c[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`closeCallback`),n(` switches the state back to display mode when called from an event.`)],-1)]]),_:1},16),t(`div`,U,[s(_,null,{display:p(()=>[n(r(g.text||`Click to Edit`),1)]),content:p(({closeCallback:e})=>[t(`span`,W,[s(ee,{modelValue:g.text,"onUpdate:modelValue":c[0]||=e=>g.text=e,autofocus:``},null,8,[`modelValue`]),s(f,{icon:`pi pi-times`,text:``,severity:`danger`,onClick:e},null,8,[`onClick`])])]),_:1})]),s(v,{code:g.code},null,8,[`code`])],64)}var K=c(H,[[`render`,G]]),q={data(){return{products:null,code:{basic:`
<Inplace @open="loadData">
    <template #display> View Data </template>
    <template #content>
        <DataTable :value="products">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </template>
</Inplace>
`,options:`
<template>
    <div class="card">
        <Inplace @open="loadData">
            <template #display> View Data </template>
            <template #content>
                <DataTable :value="products">
                    <Column field="code" header="Code"></Column>
                    <Column field="name" header="Name"></Column>
                    <Column field="category" header="Category"></Column>
                    <Column field="quantity" header="Quantity"></Column>
                </DataTable>
            </template>
        </Inplace>
    </div>
</template>

<script>
import {ProductService} from '@/service/ProductService';

export default {
    data() {
        return {
            products: null
        }
    },
    methods: {
        loadData() {
            ProductService.getProductsMini().then((data) => (this.products = data));
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Inplace @open="loadData">
            <template #display> View Data </template>
            <template #content>
                <DataTable :value="products">
                    <Column field="code" header="Code"></Column>
                    <Column field="name" header="Name"></Column>
                    <Column field="category" header="Category"></Column>
                    <Column field="quantity" header="Quantity"></Column>
                </DataTable>
            </template>
        </Inplace>
    </div>
</template>

<script setup>
import { ref } from "vue";
import {ProductService} from "@/service/ProductService";


const products = ref();
const loadData = () => {
    ProductService.getProductsMini().then((data) => (products.value = data));
}
<\/script>
`}}},methods:{loadData(){y.getProductsMini().then(e=>this.products=e)}}},J={class:`card`};function Y(r,o,c,d,f,m){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[0]||=[t(`p`,null,[n(`The `),t(`i`,null,`open`),n(` event is used to initialize the content such as loading data in a lazy manner.`)],-1)]]),_:1},16),t(`div`,J,[s(_,{onOpen:m.loadData},{display:p(()=>[...o[1]||=[n(` View Data `,-1)]]),content:p(()=>[s(b,{value:f.products},{default:p(()=>[s(x,{field:`code`,header:`Code`}),s(x,{field:`name`,header:`Name`}),s(x,{field:`category`,header:`Category`}),s(x,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])]),_:1},8,[`onOpen`])]),s(v,{code:f.code,service:[`ProductService`]},null,8,[`code`])],64)}var X=c(q,[[`render`,Y]]),Z={data(){return{docs:[{data:E(`Inplace`),key:`Inplace`}]}}};function Q(e,r,i,a,c,l){return u(),o(D,{docs:c.docs},{default:p(()=>[s(_,null,{display:p(()=>[...r[0]||=[n(` View Content `,-1)]]),content:p(()=>[...r[1]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1},8,[`docs`])}var ne=c(Z,[[`render`,Q]]),re={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ne},{id:`pt.doc.inplace`,label:`Inplace PT Options`,component:S,data:E(`Inplace`)}]}}},ie={class:`doc-main`};function ae(n,r,i,o,c,l){return u(),e(a,null,[t(`div`,ie,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Inplace Pass Through`)],-1),s(m,{docs:c.docs},null,8,[`docs`])]),s(g,{docs:c.docs},null,8,[`docs`])],64)}var oe=c(re,[[`render`,ae]]),$={};function se(e,r){return u(),o(h,l(i(e.$attrs)),{default:p(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ce=c($,[[`render`,se]]),le={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:w(`Inplace`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:T(`Inplace`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`inplace`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ce}]}]}}},ue={class:`doc-main`};function de(n,r,i,o,c,l){return u(),e(a,null,[t(`div`,ue,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Inplace Theming`)],-1),s(m,{docs:c.docs},null,8,[`docs`])]),s(g,{docs:c.docs},null,8,[`docs`])],64)}var fe=c(le,[[`render`,de]]),pe={data(){return{docs:[{id:`import`,label:`Import`,component:te},{id:`basic`,label:`Basic`,component:F},{id:`input`,label:`Input`,component:K},{id:`image`,label:`Image`,component:z},{id:`lazy`,label:`Lazy`,component:X},{id:`accessibility`,label:`Accessibility`,component:j}],ptComponent:oe,themingDoc:fe}}};function me(e,t,n,r,i,a){return u(),o(C,{title:`Vue Inplace Component`,header:`Inplace`,description:`Inplace provides an easy to do editing and display at the same time where clicking the output displays the actual content.`,componentDocs:i.docs,apiDocs:[`Inplace`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var he=c(pe,[[`render`,me]]);export{he as default};