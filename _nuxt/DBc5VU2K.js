//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,hn as u,jr as d,lr as f,nr as p,pn as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./DOkw7HVA.js";import{t as b}from"./nitYBdk4.js";import{t as x}from"./CUOycM7C.js";import{r as S,t as ee}from"./CX0eGGVu.js";import{n as C,r as w,t as T}from"./BVho7Rb6.js";import{t as E}from"./DPxNq1LU.js";import{t as D}from"./D16u7m1l.js";var O={data(){return{code:{basic:`
<span id="lb">Options</span>
<PickList aria-labelledby="lb" />

<PickList aria-label="City" />
`}}}};function k(e,t,i,a,o,l){return f(),s(_,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[t[49]||=n(`h3`,null,`Screen Reader`,-1),t[50]||=n(`p`,null,[r(` Value to describe the source listbox and target listbox can be provided with `),n(`i`,null,`sourceListProps`),r(` and `),n(`i`,null,`targetListProps`),r(` by passing `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. The list elements has a `),n(`i`,null,`listbox`),r(` role with the `),n(`i`,null,`aria-multiselectable`),r(` attribute. Each list item has an `),n(`i`,null,`option`),r(` role with `),n(`i`,null,`aria-selected`),r(` as their attributes. `)],-1),n(`p`,null,[t[1]||=r(` Controls buttons are `,-1),t[2]||=n(`i`,null,`button`,-1),t[3]||=r(` elements with an `,-1),t[4]||=n(`i`,null,`aria-label`,-1),t[5]||=r(` that refers to the `,-1),t[6]||=n(`i`,null,`aria.moveTop`,-1),t[7]||=r(`, `,-1),t[8]||=n(`i`,null,`aria.moveUp`,-1),t[9]||=r(`, `,-1),t[10]||=n(`i`,null,`aria.moveDown`,-1),t[11]||=r(`, `,-1),t[12]||=n(`i`,null,`aria.moveBottom`,-1),t[13]||=r(`,`,-1),t[14]||=n(`i`,null,`aria.moveToTarget`,-1),t[15]||=r(`, `,-1),t[16]||=n(`i`,null,`aria.moveAllToTarget`,-1),t[17]||=r(`, `,-1),t[18]||=n(`i`,null,`aria.moveToSource`,-1),t[19]||=r(` and `,-1),t[20]||=n(`i`,null,`aria.moveAllToSource`,-1),t[21]||=r(` properties of the `,-1),u(m,{to:`/configuration/#locale`},{default:h(()=>[...t[0]||=[r(`locale`,-1)]]),_:1}),t[22]||=r(` API by default, alternatively you may use `,-1),t[23]||=n(`i`,null,`moveTopButtonProps`,-1),t[24]||=r(`, `,-1),t[25]||=n(`i`,null,`moveUpButtonProps`,-1),t[26]||=r(`, `,-1),t[27]||=n(`i`,null,`moveDownButtonProps`,-1),t[28]||=r(`, `,-1),t[29]||=n(`i`,null,`moveToButtonProps`,-1),t[30]||=r(`, `,-1),t[31]||=n(`i`,null,`moveAllToButtonProps`,-1),t[32]||=r(`, `,-1),t[33]||=n(`i`,null,`moveFromButtonProps`,-1),t[34]||=r(`, `,-1),t[35]||=n(`i`,null,`moveFromButtonProps`,-1),t[36]||=r(),t[37]||=n(`i`,null,`moveAllFromButtonProps`,-1),t[38]||=r(),t[39]||=n(`i`,null,`moveToTargetProps`,-1),t[40]||=r(`, `,-1),t[41]||=n(`i`,null,`moveAllToTargetProps`,-1),t[42]||=r(`, `,-1),t[43]||=n(`i`,null,`moveToSourceProps`,-1),t[44]||=r(` and `,-1),t[45]||=n(`i`,null,`moveAllToSourceProps`,-1),t[46]||=r(` to customize the buttons like overriding the default `,-1),t[47]||=n(`i`,null,`aria-label`,-1),t[48]||=r(` attributes. `,-1)]),c(y,p({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[51]||=n(`h3`,null,`ListBox Keyboard Support`,-1),t[52]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the first selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Toggles the selected state of the focused option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the selected state of the focused option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option and toggles the selection state.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option and toggles the selection state.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`space`)]),n(`td`,null,`Selects the items between the most recently selected option and the focused option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`shift`),r(` + `),n(`i`,null,`home`)]),n(`td`,null,`Selects the focused options and all the options up to the first one.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`shift`),r(` + `),n(`i`,null,`end`)]),n(`td`,null,`Selects the focused options and all the options down to the first one.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`a`)]),n(`td`,null,`Selects all options.`)])])])],-1),t[53]||=n(`h3`,null,`Buttons Keyboard Support`,-1),t[54]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Executes button action.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Executes button action.`)])])])],-1)]),_:1},16)}var A=l(O,[[`render`,k]]),j={data(){return{products:null,code:{basic:`
<PickList v-model="products" dataKey="id" breakpoint="1400px">
    <template #option="{ option  }">
        {{ option.name }}
    </template>
</PickList>
`,options:`
<template>
    <div class="card">
        <PickList v-model="products" dataKey="id" breakpoint="1400px">
            <template #option="{ option  }">
                {{ option.name }}
            </template>
        </PickList>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService'
export default {
    data() {
        return {
            products: null
        }
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = [data, []]));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <PickList v-model="products" dataKey="id" breakpoint="1400px">
            <template #option="{ option  }">
                {{ option.name }}
            </template>
        </PickList>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService'

const products = ref(null);

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = [data, []]));
});
<\/script>
`,data:`
/* ProductService */
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: '/bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){b.getProductsSmall().then(e=>this.products=[e,[]])}},M={class:`card`};function N(e,s,l,u,m,g){return f(),t(o,null,[c(_,d(a(e.$attrs)),{default:h(()=>[...s[1]||=[n(`p`,null,[r(`PickList requires a multidimensional array as its value bound with the `),n(`i`,null,`v-model `),r(`directive and a template for its content that gets the `),n(`i`,null,`option`),r(` instance and the index via slotProps.`)],-1)]]),_:1},16),n(`div`,M,[c(x,{modelValue:m.products,"onUpdate:modelValue":s[0]||=e=>m.products=e,dataKey:`id`,breakpoint:`1400px`},{option:h(({option:e})=>[r(i(e.name),1)]),_:1},8,[`modelValue`])]),c(y,p({code:m.code},e.$attrs,{service:[`ProductService`]}),null,16,[`code`])],64)}var P=l(j,[[`render`,N]]),F={data(){return{code:{basic:`
import PickList from '@wawjs/vue-prime/picklist';
`}}}};function I(e,n,r,i,s,l){return f(),t(o,null,[c(_,d(a(e.$attrs)),null,16),c(y,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var L=l(F,[[`render`,I]]),R={data(){return{products:null,code:{basic:`
<PickList v-model="products" dataKey="id" breakpoint="1400px" scrollHeight="20rem">
    <template #option="{ option , selected }">
        <div class="flex flex-wrap p-1 items-center gap-4 w-full">
            <img class="w-12 shrink-0 rounded" :src="'https://primefaces.org/cdn/primevue/images/product/' + option.image" :alt="option.name" />
            <div class="flex-1 flex flex-col">
                <span class="font-medium text-sm">{{ option.name }}</span>
                <span :class="['text-sm', { 'text-surface-500 dark:text-surface-400': !selected, 'text-inherit': selected }]">{{ option.category }}</span>
            </div>
            <span class="font-bold">\${{ option.price }}</span>
        </div>
    </template>
</PickList>
`,options:`
<template>
    <div class="card">
        <PickList v-model="products" dataKey="id" breakpoint="1400px" scrollHeight="20rem>
            <template #option="{ option , selected }">
                <div class="flex flex-wrap p-1 items-center gap-4 w-full">
                    <img class="w-12 shrink-0 rounded" :src="'https://primefaces.org/cdn/primevue/images/product/' + option.image" :alt="option.name" />
                    <div class="flex-1 flex flex-col">
                        <span class="font-medium text-sm">{{ option.name }}</span>
                        <span :class="['text-sm', { 'text-surface-500 dark:text-surface-400': !selected, 'text-inherit': selected }]">{{ option.category }}</span>
                    </div>
                    <span class="font-bold">\${{ option.price }}</span>
                </div>
            </template>
        </PickList>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService'
export default {
    data() {
        return {
            products: null
        }
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = [data, []]));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <PickList v-model="products" dataKey="id" breakpoint="1400px">
            <template #option="{ option , selected }">
                <div class="flex flex-wrap p-1 items-center gap-4 w-full">
                    <img class="w-12 shrink-0 rounded" :src="'https://primefaces.org/cdn/primevue/images/product/' + option.image" :alt="option.name" />
                    <div class="flex-1 flex flex-col">
                        <span class="font-medium text-sm">{{ option.name }}</span>
                        <span :class="['text-sm', { 'text-surface-500 dark:text-surface-400': !selected, 'text-inherit': selected }]">{{ option.category }}</span>
                    </div>
                    <span class="font-bold">\${{ option.price }}</span>
                </div>
            </template>
        </PickList>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService'

const products = ref(null);

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = [data, []]));
});
<\/script>
`,data:`
/* ProductService */
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: '/bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){b.getProductsSmall().then(e=>this.products=[e,[]])}},z={class:`card`},B={class:`flex flex-wrap p-1 items-center gap-4 w-full`},V=[`src`,`alt`],H={class:`flex-1 flex flex-col`},te={class:`font-medium text-sm`},U={class:`font-bold`};function W(s,l,u,m,g,v){return f(),t(o,null,[c(_,d(a(s.$attrs)),{default:h(()=>[...l[1]||=[n(`p`,null,[r(`For custom content support define an `),n(`i`,null,`option`),r(` template that gets the item instance as a parameter. In addition `),n(`i`,null,`sourceheader`),r(` and `),n(`i`,null,`targetheader`),r(` slots are provided for further customization.`)],-1)]]),_:1},16),n(`div`,z,[c(x,{modelValue:g.products,"onUpdate:modelValue":l[0]||=e=>g.products=e,dataKey:`id`,breakpoint:`1400px`,scrollHeight:`20rem`},{option:h(({option:t,selected:r})=>[n(`div`,B,[n(`img`,{class:`w-12 shrink-0 rounded`,src:`https://primefaces.org/cdn/primevue/images/product/`+t.image,alt:t.name},null,8,V),n(`div`,H,[n(`span`,te,i(t.name),1),n(`span`,{class:e([`text-sm`,{"text-surface-500 dark:text-surface-400":!r,"text-inherit":r}])},i(t.category),3)]),n(`span`,U,`$`+i(t.price),1)])]),_:1},8,[`modelValue`])]),c(y,p({code:g.code},s.$attrs,{service:[`ProductService`]}),null,16,[`code`])],64)}var G=l(R,[[`render`,W]]),K={data(){return{products:null,docs:[{data:T(`PickList`),key:`PickList`}]}},mounted(){b.getProductsSmall().then(e=>this.products=[e,[]])}};function q(e,t,n,a,o,l){return f(),s(E,{docs:o.docs},{default:h(()=>[c(x,{modelValue:o.products,"onUpdate:modelValue":t[0]||=e=>o.products=e,dataKey:`id`,breakpoint:`1400px`,class:`w-full`},{option:h(({option:e})=>[r(i(e.name),1)]),_:1},8,[`modelValue`])]),_:1},8,[`docs`])}var J=l(K,[[`render`,q]]),Y={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:J},{id:`pt.doc.picklist`,label:`PickList PT Options`,component:S,data:T(`PickList`)}]}}},X={class:`doc-main`};function Z(e,r,i,a,s,l){return f(),t(o,null,[n(`div`,X,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`PickList Pass Through`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var Q=l(Y,[[`render`,Z]]),ne={};function re(e,t){return f(),s(_,d(a(e.$attrs)),{default:h(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ie=l(ne,[[`render`,re]]),ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:C(`PickList`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:w(`PickList`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`picklist`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ie}]}]}}},oe={class:`doc-main`};function $(e,r,i,a,s,l){return f(),t(o,null,[n(`div`,oe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`PickList Theming`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var se=l(ae,[[`render`,$]]),ce={data(){return{docs:[{id:`import`,label:`Import`,component:L},{id:`basic`,label:`Basic`,component:P},{id:`template`,label:`Template`,component:G},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:Q,themingDoc:se}}};function le(e,t,n,r,i,a){return f(),s(ee,{title:`Vue PickList Component`,header:`PickList`,description:`PickList is used to reorder items between different lists.`,componentDocs:i.docs,apiDocs:[`PickList`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ue=l(ce,[[`render`,le]]);export{ue as default};