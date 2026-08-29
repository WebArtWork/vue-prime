import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./UcwnQ40W.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{t as y}from"./Dnb0vtka.js";import{t as b}from"./CIbnC4CV.js";import{t as x}from"./jygND3Lx.js";import{n as S}from"./tYVVEY5M.js";import{t as C}from"./Dlj0Nv6s.js";var w={data(){return{code:{basic:`
<DeferredContent role="region" aria-live="polite" aria-label="Content loaded after page scrolled down">
    Content
</DeferredContent>
`}}}};function T(e,a,o,l,d,f){let p=v,h=m;return n(),r(h,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[a[0]||=s(`h3`,null,`Screen Reader`,-1),a[1]||=s(`p`,null,[c(` DeferredContent can be utilized in many use cases as a result no role is enforced, in fact a role may not be necessary if the card is used for presentational purposes only. Any valid attribute is passed to the container element so you have full control over the roles like `),s(`a`,{href:`https://www.w3.org/TR/wai-aria/#landmark`,alt:`Landmark Roles`},`landmark`),c(` and attributes like `),s(`i`,null,`aria-live`),c(`. `)],-1),u(p,i({code:d.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),a[2]||=s(`h3`,null,`Keyboard Support`,-1),a[3]||=s(`p`,null,`Component does not include any interactive elements.`,-1)]),_:1},16)}var E=f(w,[[`render`,T]]),D={data(){return{code:{basic:`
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
`}}},methods:{onImageLoad(){this.$toast.add({severity:`success`,summary:`Success`,detail:`Image loaded`,life:2e3})}}},O={class:`card`};function k(r,i,c,d,f,p){let h=m,g=C,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`DeferredContent is used by wrapping the target.`,-1)]]),_:1},16),s(`div`,O,[i[2]||=s(`div`,{style:{height:`1000px`}},`Scroll down to lazy load an image.`,-1),u(g,{onLoad:p.onImageLoad},{default:t(()=>[...i[1]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/nature/nature4.jpg`,alt:`Nature`,class:`rounded-xl w-full md:w-96 block sm:mx-auto`},null,-1)]]),_:1},8,[`onLoad`])]),u(_,{code:f.code},null,8,[`code`])],64)}var A=f(D,[[`render`,k]]),j={data(){return{code:{basic:`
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
`},products:null}},methods:{onDataLoad(){x.getProductsSmall().then(e=>this.products=e),this.$toast.add({severity:`success`,summary:`Data Initialized`,detail:`Render Completed`,life:2e3})}}},M={class:`card`};function N(r,c,f,p,h,g){let _=m,y=S,b=d,x=C,w=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...c[0]||=[s(`p`,null,`A practical example that triggers a fetch when the table becomes visible in viewport.`,-1)]]),_:1},16),s(`div`,M,[c[1]||=s(`div`,{style:{height:`800px`}},`Scroll down to lazy load a DataTable.`,-1),u(x,{onLoad:g.onDataLoad,role:`region`,"aria-live":`polite`,"aria-label":`Content loaded after page scrolled down`},{default:t(()=>[u(b,{value:h.products},{default:t(()=>[u(y,{field:`code`,header:`Code`}),u(y,{field:`name`,header:`Name`}),u(y,{field:`category`,header:`Category`}),u(y,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])]),_:1},8,[`onLoad`])]),u(w,i({code:h.code,service:[`ProductService`]},r.$attrs),null,16,[`code`])],64)}var P=f(j,[[`render`,N]]),F={data(){return{code:{basic:`
import DeferredContent from '@wawjs/vue-prime/deferredcontent';
`}}}};function I(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var L=f(F,[[`render`,I]]),R={data(){return{docs:[{data:y(`DeferredContent`),key:`DeferredContent`}]}}};function z(e,i,a,o,c,l){let d=C,f=b;return n(),r(f,{docs:c.docs},{default:t(()=>[u(d,null,{default:t(()=>[...i[0]||=[s(`img`,{src:`https://primefaces.org/cdn/primevue/images/nature/nature4.jpg`,alt:`Nature`},null,-1)]]),_:1})]),_:1},8,[`docs`])}var B=f(R,[[`render`,z]]),V={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:B},{id:`pt.doc.deferredcontent`,label:`DeferredContent PT Options`,component:g,data:y(`DeferredContent`)}]}}},H={class:`doc-main`};function U(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,H,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`DeferredContent Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var W=f(V,[[`render`,U]]),G={};function K(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,`Component does not apply any styling.`,-1)]]),_:1},16)}var q=f(G,[[`render`,K]]),J={data(){return{docs:[{id:`theming.styled`,label:`Styled`,component:q}]}}},Y={class:`doc-main`};function X(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Y,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`DeferredContent Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Z=f(J,[[`render`,X]]),Q={data(){return{docs:[{id:`import`,label:`Import`,component:L},{id:`basic`,label:`Basic`,component:A},{id:`datatable`,label:`DataTable`,component:P},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:W,themingDoc:Z}}};function $(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue Deferred Content Component`,header:`DeferredContent`,description:`DeferredContent postpones the loading the content that is initially not in the viewport until it becomes visible on scroll.`,componentDocs:o.docs,apiDocs:[`DeferredContent`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ee=f(Q,[[`render`,$]]);export{ee as default};