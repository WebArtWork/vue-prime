//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./DOkw7HVA.js";import{t as g}from"./BorUzdj6.js";import{t as _}from"./nitYBdk4.js";import{t as v}from"./X1UB6ddv.js";import{n as y}from"./BcI9fDTK.js";import{r as b,t as x}from"./CX0eGGVu.js";import{t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";var w={data(){return{code:{basic:`
<DeferredContent role="region" aria-live="polite" aria-label="Content loaded after page scrolled down">
    Content
</DeferredContent>
`}}}};function T(e,r,i,s,c,f){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` DeferredContent can be utilized in many use cases as a result no role is enforced, in fact a role may not be necessary if the card is used for presentational purposes only. Any valid attribute is passed to the container element so you have full control over the roles like `),t(`a`,{href:`https://www.w3.org/TR/wai-aria/#landmark`,alt:`Landmark Roles`},`landmark`),n(` and attributes like `),t(`i`,null,`aria-live`),n(`. `)],-1),o(h,u({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`p`,null,`Component does not include any interactive elements.`,-1)]),_:1},16)}var E=s(w,[[`render`,T]]),D={data(){return{code:{basic:`
<DeferredContent @load="onImageLoad">
    <img src="/images/nature/nature4.jpg" alt="Nature" class="rounded-xl w-full md:w-96 block sm:mx-auto" />
</DeferredContent>
`,options:`
<template>
    <div class="card">
        <Toast />
        <div style="height: 1000px">Scroll down to lazy load an image.</div>

        <DeferredContent @load="onImageLoad">
            <img src="https://primefaces.org/cdn/primevue/images/nature/nature4.jpg" alt="Nature" class="rounded-xl w-full md:w-96 block sm:mx-auto" />
        </DeferredContent>
    </div>
</template>

<script>
export default {
    methods: {
        onImageLoad() {
            this.$toast.add({ severity: 'success', summary: 'Image Initialized', detail: 'Scroll down to load the datatable', life: 2000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast />
        <div style="height: 1000px">Scroll down to lazy load an image.</div>

        <DeferredContent @load="onImageLoad">
            <img src="https://primefaces.org/cdn/primevue/images/nature/nature4.jpg" alt="Nature" class="rounded-xl w-full md:w-96 block sm:mx-auto" />
        </DeferredContent>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const onImageLoad = () => {
    toast.add({ severity: 'success', summary: 'Image Initialized', detail: 'Scroll down to load the datatable', life: 2000 });
};
<\/script>
`}}},methods:{onImageLoad(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Image loaded`,life:2e3})}}},O={class:`card`};function k(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`DeferredContent is used by wrapping the target.`,-1)]]),_:1},16),t(`div`,O,[a[2]||=t(`div`,{style:{height:`1000px`}},`Scroll down to lazy load an image.`,-1),o(g,{onLoad:m.onImageLoad},{default:d(()=>[...a[1]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/nature/nature4.jpg`,alt:`Nature`,class:`rounded-xl w-full md:w-96 block sm:mx-auto`},null,-1)]]),_:1},8,[`onLoad`])]),o(h,{code:f.code},null,8,[`code`])],64)}var A=s(D,[[`render`,k]]),j={data(){return{code:{basic:`
<DeferredContent @load="onDataLoad" role="region" aria-live="polite" aria-label="Content loaded after page scrolled down">
    <DataTable :value="products">
        <Column field="code" header="Code"></Column>
        <Column field="name" header="Name"></Column>
        <Column field="category" header="Category"></Column>
        <Column field="quantity" header="Quantity"></Column>
    </DataTable>
</DeferredContent>
`,options:`
<template>
    <div class="card">
        <Toast />
        <div style="height: 800px">Scroll down to lazy load a DataTable.</div>
        
        <DeferredContent @load="onDataLoad" role="region" aria-live="polite" aria-label="Content loaded after page scrolled down">
            <DataTable :value="products">
                <Column field="code" header="Code"></Column>
                <Column field="name" header="Name"></Column>
                <Column field="category" header="Category"></Column>
                <Column field="quantity" header="Quantity"></Column>
            </DataTable>
        </DeferredContent>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null
        };
    },
    methods: {
        onDataLoad() {
            ProductService.getProductsSmall().then((data) => (this.products = data));
            this.$toast.add({ severity: 'success', summary: 'Data Initialized', detail: 'Render Completed', life: 2000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast />
        <div style="height: 800px">Scroll down to lazy load a DataTable.</div>

        <DeferredContent @load="onDataLoad" role="region" aria-live="polite" aria-label="Content loaded after page scrolled down">
            <DataTable :value="products">
                <Column field="code" header="Code"></Column>
                <Column field="name" header="Name"></Column>
                <Column field="category" header="Category"></Column>
                <Column field="quantity" header="Quantity"></Column>
            </DataTable>
        </DeferredContent>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { ProductService } from '@/service/ProductService';

const products = ref(null);

const onDataLoad = () => {
    ProductService.getProductsSmall().then((data) => (products.value = data));
    toast.add({ severity: 'success', summary: 'Data Initialized', detail: 'Render Completed', life: 2000 });
};
<\/script>
`},products:null}},methods:{onDataLoad(){_.getProductsSmall().then(e=>this.products=e),this.$toast.add({severity:`success`,summary:`Data Initialized`,detail:`Render Completed`,life:2e3})}}},M={class:`card`};function N(n,a,s,f,m,_){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`A practical example that triggers a fetch when the table becomes visible in viewport.`,-1)]]),_:1},16),t(`div`,M,[a[1]||=t(`div`,{style:{height:`800px`}},`Scroll down to lazy load a DataTable.`,-1),o(g,{onLoad:_.onDataLoad,role:`region`,"aria-live":`polite`,"aria-label":`Content loaded after page scrolled down`},{default:d(()=>[o(v,{value:m.products},{default:d(()=>[o(y,{field:`code`,header:`Code`}),o(y,{field:`name`,header:`Name`}),o(y,{field:`category`,header:`Category`}),o(y,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])]),_:1},8,[`onLoad`])]),o(h,u({code:m.code,service:[`ProductService`]},n.$attrs),null,16,[`code`])],64)}var P=s(j,[[`render`,N]]),F={data(){return{code:{basic:`
import DeferredContent from '@wawjs/vue-prime/deferredcontent';
`}}}};function I(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(h,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ee=s(F,[[`render`,I]]),L={data(){return{docs:[{data:S(`DeferredContent`),key:`DeferredContent`}]}}};function R(e,n,r,i,s,c){return l(),a(C,{docs:s.docs},{default:d(()=>[o(g,null,{default:d(()=>[...n[0]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/nature/nature4.jpg`,alt:`Nature`},null,-1)]]),_:1})]),_:1},8,[`docs`])}var z=s(L,[[`render`,R]]),B={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:z},{id:`pt.doc.deferredcontent`,label:`DeferredContent PT Options`,component:b,data:S(`DeferredContent`)}]}}},V={class:`doc-main`};function H(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,V,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`DeferredContent Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var U=s(B,[[`render`,H]]),W={};function G(e,n){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...n[0]||=[t(`p`,null,`Component does not apply any styling.`,-1)]]),_:1},16)}var K=s(W,[[`render`,G]]),q={data(){return{docs:[{id:`theming.styled`,label:`Styled`,component:K}]}}},J={class:`doc-main`};function Y(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,J,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`DeferredContent Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var X=s(q,[[`render`,Y]]),Z={data(){return{docs:[{id:`import`,label:`Import`,component:ee},{id:`basic`,label:`Basic`,component:A},{id:`datatable`,label:`DataTable`,component:P},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:U,themingDoc:X}}};function Q(e,t,n,r,i,o){return l(),a(x,{title:`Vue Deferred Content Component`,header:`DeferredContent`,description:`DeferredContent postpones the loading the content that is initially not in the viewport until it becomes visible on scroll.`,componentDocs:i.docs,apiDocs:[`DeferredContent`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var $=s(Z,[[`render`,Q]]);export{$ as default};