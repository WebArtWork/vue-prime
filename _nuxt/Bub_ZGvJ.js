import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./Bs1MYtRU.js";import{t as h}from"./BDNMzG2s.js";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as T}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as E}from"./jygND3Lx.js";var D={data(){return{code:{basic:`
<span id="lb">Options</span>
<PickList aria-labelledby="lb" />

<PickList aria-label="City" />
`}}}};function O(e,t,n,s,c,d){let m=p,h=x,g=_;return i(),a(g,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[49]||=l(`h3`,null,`Screen Reader`,-1),t[50]||=l(`p`,null,[u(` Value to describe the source listbox and target listbox can be provided with `),l(`i`,null,`sourceListProps`),u(` and `),l(`i`,null,`targetListProps`),u(` by passing `),l(`i`,null,`aria-labelledby`),u(` or `),l(`i`,null,`aria-label`),u(` props. The list elements has a `),l(`i`,null,`listbox`),u(` role with the `),l(`i`,null,`aria-multiselectable`),u(` attribute. Each list item has an `),l(`i`,null,`option`),u(` role with `),l(`i`,null,`aria-selected`),u(` as their attributes. `)],-1),l(`p`,null,[t[1]||=u(` Controls buttons are `,-1),t[2]||=l(`i`,null,`button`,-1),t[3]||=u(` elements with an `,-1),t[4]||=l(`i`,null,`aria-label`,-1),t[5]||=u(` that refers to the `,-1),t[6]||=l(`i`,null,`aria.moveTop`,-1),t[7]||=u(`, `,-1),t[8]||=l(`i`,null,`aria.moveUp`,-1),t[9]||=u(`, `,-1),t[10]||=l(`i`,null,`aria.moveDown`,-1),t[11]||=u(`, `,-1),t[12]||=l(`i`,null,`aria.moveBottom`,-1),t[13]||=u(`,`,-1),t[14]||=l(`i`,null,`aria.moveToTarget`,-1),t[15]||=u(`, `,-1),t[16]||=l(`i`,null,`aria.moveAllToTarget`,-1),t[17]||=u(`, `,-1),t[18]||=l(`i`,null,`aria.moveToSource`,-1),t[19]||=u(` and `,-1),t[20]||=l(`i`,null,`aria.moveAllToSource`,-1),t[21]||=u(` properties of the `,-1),f(m,{to:`/configuration/#locale`},{default:r(()=>[...t[0]||=[u(`locale`,-1)]]),_:1}),t[22]||=u(` API by default, alternatively you may use `,-1),t[23]||=l(`i`,null,`moveTopButtonProps`,-1),t[24]||=u(`, `,-1),t[25]||=l(`i`,null,`moveUpButtonProps`,-1),t[26]||=u(`, `,-1),t[27]||=l(`i`,null,`moveDownButtonProps`,-1),t[28]||=u(`, `,-1),t[29]||=l(`i`,null,`moveToButtonProps`,-1),t[30]||=u(`, `,-1),t[31]||=l(`i`,null,`moveAllToButtonProps`,-1),t[32]||=u(`, `,-1),t[33]||=l(`i`,null,`moveFromButtonProps`,-1),t[34]||=u(`, `,-1),t[35]||=l(`i`,null,`moveFromButtonProps`,-1),t[36]||=u(),t[37]||=l(`i`,null,`moveAllFromButtonProps`,-1),t[38]||=u(),t[39]||=l(`i`,null,`moveToTargetProps`,-1),t[40]||=u(`, `,-1),t[41]||=l(`i`,null,`moveAllToTargetProps`,-1),t[42]||=u(`, `,-1),t[43]||=l(`i`,null,`moveToSourceProps`,-1),t[44]||=u(` and `,-1),t[45]||=l(`i`,null,`moveAllToSourceProps`,-1),t[46]||=u(` to customize the buttons like overriding the default `,-1),t[47]||=l(`i`,null,`aria-label`,-1),t[48]||=u(` attributes. `,-1)]),f(h,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[51]||=l(`h3`,null,`ListBox Keyboard Support`,-1),t[52]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the first selected option, if there is none then first option receives the focus.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`up arrow`)]),l(`td`,null,`Moves focus to the previous option.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`Moves focus to the next option.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Toggles the selected state of the focused option.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Toggles the selected state of the focused option.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`home`)]),l(`td`,null,`Moves focus to the first option.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`end`)]),l(`td`,null,`Moves focus to the last option.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`down arrow`)]),l(`td`,null,`Moves focus to the next option and toggles the selection state.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`up arrow`)]),l(`td`,null,`Moves focus to the previous option and toggles the selection state.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`space`)]),l(`td`,null,`Selects the items between the most recently selected option and the focused option.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`control`),u(` + `),l(`i`,null,`shift`),u(` + `),l(`i`,null,`home`)]),l(`td`,null,`Selects the focused options and all the options up to the first one.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`control`),u(` + `),l(`i`,null,`shift`),u(` + `),l(`i`,null,`end`)]),l(`td`,null,`Selects the focused options and all the options down to the first one.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`control`),u(` + `),l(`i`,null,`a`)]),l(`td`,null,`Selects all options.`)])])])],-1),t[53]||=l(`h3`,null,`Buttons Keyboard Support`,-1),t[54]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Executes button action.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Executes button action.`)])])])],-1)]),_:1},16)}var k=h(D,[[`render`,O]]),A={data(){return{products:null,code:{basic:`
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
        `}}},mounted(){E.getProductsSmall().then(e=>this.products=[e,[]])}},j={class:`card`};function M(t,a,p,h,g,v){let y=_,b=m,S=x;return i(),s(c,null,[f(y,n(d(t.$attrs)),{default:r(()=>[...a[1]||=[l(`p`,null,[u(`PickList requires a multidimensional array as its value bound with the `),l(`i`,null,`v-model `),u(`directive and a template for its content that gets the `),l(`i`,null,`option`),u(` instance and the index via slotProps.`)],-1)]]),_:1},16),l(`div`,j,[f(b,{modelValue:g.products,"onUpdate:modelValue":a[0]||=e=>g.products=e,dataKey:`id`,breakpoint:`1400px`},{option:r(({option:t})=>[u(e(t.name),1)]),_:1},8,[`modelValue`])]),f(S,o({code:g.code},t.$attrs,{service:[`ProductService`]}),null,16,[`code`])],64)}var N=h(A,[[`render`,M]]),P={data(){return{code:{basic:`
import PickList from '@wawjs/vue-prime/picklist';
`}}}};function F(e,t,r,a,o,l){let u=_,p=x;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=h(P,[[`render`,F]]),L={data(){return{products:null,code:{basic:`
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
        `}}},mounted(){E.getProductsSmall().then(e=>this.products=[e,[]])}},R={class:`card`},z={class:`flex flex-wrap p-1 items-center gap-4 w-full`},B=[`src`,`alt`],V={class:`flex-1 flex flex-col`},te={class:`font-medium text-sm`},H={class:`font-bold`};function U(a,p,h,g,v,y){let b=_,S=m,C=x;return i(),s(c,null,[f(b,n(d(a.$attrs)),{default:r(()=>[...p[1]||=[l(`p`,null,[u(`For custom content support define an `),l(`i`,null,`option`),u(` template that gets the item instance as a parameter. In addition `),l(`i`,null,`sourceheader`),u(` and `),l(`i`,null,`targetheader`),u(` slots are provided for further customization.`)],-1)]]),_:1},16),l(`div`,R,[f(S,{modelValue:v.products,"onUpdate:modelValue":p[0]||=e=>v.products=e,dataKey:`id`,breakpoint:`1400px`,scrollHeight:`20rem`},{option:r(({option:n,selected:r})=>[l(`div`,z,[l(`img`,{class:`w-12 shrink-0 rounded`,src:`https://primefaces.org/cdn/primevue/images/product/`+n.image,alt:n.name},null,8,B),l(`div`,V,[l(`span`,te,e(n.name),1),l(`span`,{class:t([`text-sm`,{"text-surface-500 dark:text-surface-400":!r,"text-inherit":r}])},e(n.category),3)]),l(`span`,H,`$`+e(n.price),1)])]),_:1},8,[`modelValue`])]),f(C,o({code:v.code},a.$attrs,{service:[`ProductService`]}),null,16,[`code`])],64)}var W=h(L,[[`render`,U]]),G={data(){return{products:null,docs:[{data:w(`PickList`),key:`PickList`}]}},mounted(){E.getProductsSmall().then(e=>this.products=[e,[]])}};function K(t,n,o,s,c,l){let d=m,p=T;return i(),a(p,{docs:c.docs},{default:r(()=>[f(d,{modelValue:c.products,"onUpdate:modelValue":n[0]||=e=>c.products=e,dataKey:`id`,breakpoint:`1400px`,class:`w-full`},{option:r(({option:t})=>[u(e(t.name),1)]),_:1},8,[`modelValue`])]),_:1},8,[`docs`])}var q=h(G,[[`render`,K]]),J={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:q},{id:`pt.doc.picklist`,label:`PickList PT Options`,component:y,data:w(`PickList`)}]}}},Y={class:`doc-main`};function X(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,Y,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`PickList Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Z=h(J,[[`render`,X]]),Q={};function ne(e,t){let o=_;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var re=h(Q,[[`render`,ne]]),ie={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`PickList`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`PickList`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`picklist`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:re}]}]}}},ae={class:`doc-main`};function oe(e,t,n,r,a,o){let u=g,d=v;return i(),s(c,null,[l(`div`,ae,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`PickList Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var $=h(ie,[[`render`,oe]]),se={data(){return{docs:[{id:`import`,label:`Import`,component:I},{id:`basic`,label:`Basic`,component:N},{id:`template`,label:`Template`,component:W},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:Z,themingDoc:$}}};function ce(e,t,n,r,o,s){let c=b;return i(),a(c,{title:`Vue PickList Component`,header:`PickList`,description:`PickList is used to reorder items between different lists.`,componentDocs:o.docs,apiDocs:[`PickList`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var le=h(se,[[`render`,ce]]);export{le as default};