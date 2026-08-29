import{B as e,Ft as t,Mt as n,Nt as r,Q as i,R as a,d as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./C6nw5mIT.js";import{t as g}from"./BESMw2Ru.js";import{t as _}from"./NsQ0n4af.js";import{t as v}from"./DeVE6QBJ.js";import{t as y}from"./Dt72uK-f.js";import{t as b}from"./BDNMzG2s.js";import{s as x,t as S}from"#entry";import{n as C,r as w,t as T}from"./YJ0vMrr-.js";import{n as E,t as D}from"./UnDkH7mC.js";import{t as O}from"./DL-XYGXz.js";import{n as k,r as A,t as j}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as M}from"./jygND3Lx.js";var N={};function P(e,t){let n=m,r=x,c=w;return a(),o(c,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[t[16]||=u(`h3`,null,`Screen Reader`,-1),u(`p`,null,[t[1]||=d(` The container element that wraps the layout options buttons has a `,-1),t[2]||=u(`i`,null,`group`,-1),t[3]||=d(` role whereas each button element uses `,-1),t[4]||=u(`i`,null,`button`,-1),t[5]||=d(` role and `,-1),t[6]||=u(`i`,null,`aria-pressed`,-1),t[7]||=d(` is updated depending on selection state. Values to describe the buttons are derived from the `,-1),t[8]||=u(`i`,null,`aria.listView`,-1),t[9]||=d(` and `,-1),t[10]||=u(`i`,null,`aria.gridView`,-1),t[11]||=d(` properties of the `,-1),p(n,{to:`/configuration/#locale`},{default:i(()=>[...t[0]||=[d(`locale`,-1)]]),_:1}),t[12]||=d(` API respectively. `,-1)]),u(`p`,null,[t[14]||=d(`Refer to `,-1),p(r,{to:`/paginator`},{default:i(()=>[...t[13]||=[d(`paginator`,-1)]]),_:1}),t[15]||=d(` accessibility documentation for the paginator of the component.`,-1)]),t[17]||=u(`h3`,null,`Keyboard Support`,-1),t[18]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the buttons.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Toggles the checked state of a button.`)])])])],-1)]),_:1},16)}var F=b(N,[[`render`,P]]),I={data(){return{products:null,code:{basic:`
<DataView :value="products">
    <template #list="slotProps">
        <div class="flex flex-col">
            <div v-for="(item, index) in slotProps.items" :key="index">
                <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                    <div class="md:w-40 relative">
                        <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                        <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                            <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                        <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                            <div>
                                <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                            </div>
                            <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                    <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                    <i class="pi pi-star-fill text-yellow-500"></i>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col md:items-end gap-8">
                            <span class="text-xl font-semibold">\${{ item.price }}</span>
                            <div class="flex flex-row-reverse md:flex-row gap-2">
                                <Button icon="pi pi-heart" variant="outlined"></Button>
                                <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </template>
</DataView>
`,options:`
<template>
    <div class="card">
        <DataView :value="products">
            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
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
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data.slice(0, 5)));
    },
    methods: {
        getSeverity(product) {
            switch (product.inventoryStatus) {
                case 'INSTOCK':
                    return 'success';

                case 'LOWSTOCK':
                    return 'warn';

                case 'OUTOFSTOCK':
                    return 'danger';

                default:
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataView :value="products">
            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data.slice(0, 5)));
});

const products = ref();
const getSeverity = (product) => {
    switch (product.inventoryStatus) {
        case 'INSTOCK':
            return 'success';

        case 'LOWSTOCK':
            return 'warn';

        case 'OUTOFSTOCK':
            return 'danger';

        default:
            return null;
    }
};
<\/script>
`,data:`
/* ProductService */
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){M.getProductsSmall().then(e=>this.products=e.slice(0,5))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},L={class:`card`},R={class:`flex flex-col`},z={class:`md:w-40 relative`},B=[`src`,`alt`],V={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},H={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},U={class:`flex flex-row md:flex-col justify-between items-start gap-2`},W={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},G={class:`text-lg font-medium mt-2`},K={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},q={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},J={class:`text-surface-900 font-medium text-sm`},Y={class:`flex flex-col md:items-end gap-8`},X={class:`text-xl font-semibold`},Z={class:`flex flex-row-reverse md:flex-row gap-2`};function Q(o,s,m,g,_,v){let b=w,x=y,C=S,T=h,E=O;return a(),c(l,null,[p(b,r(f(o.$attrs)),{default:i(()=>[...s[0]||=[u(`p`,null,[d(`DataView requires a `),u(`i`,null,`value`),d(` to display along with a `),u(`i`,null,`list`),d(` slot for item content.`)],-1)]]),_:1},16),u(`div`,L,[p(T,{value:_.products},{list:i(r=>[u(`div`,R,[(a(!0),c(l,null,e(r.items,(e,r)=>(a(),c(`div`,{key:r},[u(`div`,{class:n([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":r!==0}])},[u(`div`,z,[u(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name},null,8,B),u(`div`,V,[p(x,{value:e.inventoryStatus,severity:v.getSeverity(e)},null,8,[`value`,`severity`])])]),u(`div`,H,[u(`div`,U,[u(`div`,null,[u(`span`,W,t(e.category),1),u(`div`,G,t(e.name),1)]),u(`div`,K,[u(`div`,q,[u(`span`,J,t(e.rating),1),s[1]||=u(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),u(`div`,Y,[u(`span`,X,`$`+t(e.price),1),u(`div`,Z,[p(C,{icon:`pi pi-heart`,variant:`outlined`}),p(C,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),_:1},8,[`value`])]),p(E,{code:_.code,service:[`ProductService`]},null,8,[`code`])],64)}var ne=b(I,[[`render`,Q]]),re={data(){return{code:{basic:`
import DataView from '@wawjs/vue-prime/dataview';
`}}}};function ie(e,t,n,i,o,s){let u=w,d=O;return a(),c(l,null,[p(u,r(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ae=b(re,[[`render`,ie]]),oe={data(){return{products:null,layout:`grid`,options:[`list`,`grid`],code:{basic:`
<DataView :value="products" :layout="layout">
    <template #header>
        <div class="flex justify-end">
            <SelectButton v-model="layout" :options="options" :allowEmpty="false">
                <template #option="{ option }">
                    <i :class="[option === 'list' ? 'pi pi-bars' : 'pi pi-table']" />
                </template>
            </SelectButton>
        </div>
    </template>

    <template #list="slotProps">
        <div class="flex flex-col">
            <div v-for="(item, index) in slotProps.items" :key="index">
                <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                    <div class="md:w-40 relative">
                        <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                        <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                            <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                        <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                            <div>
                                <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                            </div>
                            <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                    <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                    <i class="pi pi-star-fill text-yellow-500"></i>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col md:items-end gap-8">
                            <span class="text-xl font-semibold">\${{ item.price }}</span>
                            <div class="flex flex-row-reverse md:flex-row gap-2">
                                <Button icon="pi pi-heart" variant="outlined"></Button>
                                <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </template>

    <template #grid="slotProps">
        <div class="grid grid-cols-12 gap-4">
            <div v-for="(item, index) in slotProps.items" :key="index" class="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-6 p-2">
                <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded flex flex-col">
                    <div class="bg-surface-50 flex justify-center rounded p-4">
                        <div class="relative mx-auto">
                            <img class="rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" style="max-width: 300px"/>
                            <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                            </div>
                        </div>
                    </div>
                    <div class="pt-6">
                        <div class="flex flex-row justify-between items-start gap-2">
                            <div>
                                <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                <div class="text-lg font-medium mt-1">{{ item.name }}</div>
                            </div>
                            <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                    <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                    <i class="pi pi-star-fill text-yellow-500"></i>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col gap-6 mt-6">
                            <span class="text-2xl font-semibold">\${{ item.price }}</span>
                            <div class="flex gap-2">
                                <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto whitespace-nowrap"></Button>
                                <Button icon="pi pi-heart" variant="outlined"></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </template>
</DataView>
`,options:`
<template>
    <div class="card">
        <DataView :value="products" :layout="layout">
            <template #header>
                <div class="flex justify-end">
                    <SelectButton v-model="layout" :options="options" :allowEmpty="false">
                        <template #option="{ option }">
                            <i :class="[option === 'list' ? 'pi pi-bars' : 'pi pi-table']" />
                        </template>
                    </SelectButton>
                </div>
            </template>

            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <template #grid="slotProps">
                <div class="grid grid-cols-12 gap-4">
                    <div v-for="(item, index) in slotProps.items" :key="index" class="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-6 p-2">
                        <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded flex flex-col">
                            <div class="bg-surface-50 flex justify-center rounded p-4">
                                <div class="relative mx-auto">
                                    <img class="rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" style="max-width: 300px"/>
                                    <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                        <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                    </div>
                                </div>
                            </div>
                            <div class="pt-6">
                                <div class="flex flex-row justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-1">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col gap-6 mt-6">
                                    <span class="text-2xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex gap-2">
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto whitespace-nowrap"></Button>
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            layout: 'grid',
            options: ['list', 'grid'],
        }
    },
    mounted() {
        ProductService.getProducts().then((data) => (this.products = data.slice(0, 12)));
    },
    methods: {
        getSeverity(product) {
            switch (product.inventoryStatus) {
                case 'INSTOCK':
                    return 'success';

                case 'LOWSTOCK':
                    return 'warn';

                case 'OUTOFSTOCK':
                    return 'danger';

                default:
                    return null;
            }
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataView :value="products" :layout="layout">
            <template #header>
                <div class="flex justify-end">
                    <SelectButton v-model="layout" :options="options" :allowEmpty="false">
                        <template #option="{ option }">
                            <i :class="[option === 'list' ? 'pi pi-bars' : 'pi pi-table']" />
                        </template>
                    </SelectButton>
                </div>
            </template>

            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                 <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <template #grid="slotProps">
                <div class="grid grid-cols-12 gap-4">
                    <div v-for="(item, index) in slotProps.items" :key="index" class="col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-6 p-2">
                        <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded flex flex-col">
                            <div class="bg-surface-50 flex justify-center rounded p-4">
                                <div class="relative mx-auto">
                                    <img class="rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" style="max-width: 300px"/>
                                    <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                        <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                    </div>
                                </div>
                            </div>
                            <div class="pt-6">
                                <div class="flex flex-row justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-1">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col gap-6 mt-6">
                                    <span class="text-2xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex gap-2">
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto whitespace-nowrap"></Button>
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProducts().then((data) => (products.value = data.slice(0, 12)));
});

const products = ref();
const layout = ref('grid');
const options = ref(['list', 'grid']);

const getSeverity = (product) => {
    switch (product.inventoryStatus) {
        case 'INSTOCK':
            return 'success';

        case 'LOWSTOCK':
            return 'warn';

        case 'OUTOFSTOCK':
            return 'danger';

        default:
            return null;
    }
}

<\/script>
`,data:`
/* ProductService */
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){M.getProducts().then(e=>this.products=e.slice(0,12))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},se={class:`card`},ce={class:`flex justify-end`},le={class:`flex flex-col`},ue={class:`md:w-40 relative`},de=[`src`,`alt`],fe={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},pe={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},me={class:`flex flex-row md:flex-col justify-between items-start gap-2`},he={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},ge={class:`text-lg font-medium mt-2`},_e={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},ve={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},ye={class:`text-surface-900 font-medium text-sm`},be={class:`flex flex-col md:items-end gap-8`},xe={class:`text-xl font-semibold`},Se={class:`flex flex-row-reverse md:flex-row gap-2`},Ce={class:`grid grid-cols-12 gap-4`},we={class:`p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded flex flex-col`},Te={class:`bg-surface-50 flex justify-center rounded p-4`},Ee={class:`relative mx-auto`},De=[`src`,`alt`],Oe={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},ke={class:`pt-6`},Ae={class:`flex flex-row justify-between items-start gap-2`},je={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},Me={class:`text-lg font-medium mt-1`},Ne={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},Pe={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},Fe={class:`text-surface-900 font-medium text-sm`},Ie={class:`flex flex-col gap-6 mt-6`},Le={class:`text-2xl font-semibold`},Re={class:`flex gap-2`};function ze(o,s,m,g,v,b){let x=w,C=_,T=y,E=S,D=h,k=O;return a(),c(l,null,[p(x,r(f(o.$attrs)),{default:i(()=>[...s[1]||=[u(`p`,null,[d(`DataView supports `),u(`i`,null,`list`),d(` and `),u(`i`,null,`grid`),d(` display modes defined with the `),u(`i`,null,`layout`),d(` property. The `),u(`i`,null,`grid`),d(` mode is not built-in for flexibility purposes and requires a library with CSS grid features like Tailwind.`)],-1)]]),_:1},16),u(`div`,se,[p(D,{value:v.products,layout:v.layout},{header:i(()=>[u(`div`,ce,[p(C,{modelValue:v.layout,"onUpdate:modelValue":s[0]||=e=>v.layout=e,options:v.options,allowEmpty:!1},{option:i(({option:e})=>[u(`i`,{class:n([e===`list`?`pi pi-bars`:`pi pi-table`])},null,2)]),_:1},8,[`modelValue`,`options`])])]),list:i(r=>[u(`div`,le,[(a(!0),c(l,null,e(r.items,(e,r)=>(a(),c(`div`,{key:r},[u(`div`,{class:n([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":r!==0}])},[u(`div`,ue,[u(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name},null,8,de),u(`div`,fe,[p(T,{value:e.inventoryStatus,severity:b.getSeverity(e)},null,8,[`value`,`severity`])])]),u(`div`,pe,[u(`div`,me,[u(`div`,null,[u(`span`,he,t(e.category),1),u(`div`,ge,t(e.name),1)]),u(`div`,_e,[u(`div`,ve,[u(`span`,ye,t(e.rating),1),s[2]||=u(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),u(`div`,be,[u(`span`,xe,`$`+t(e.price),1),u(`div`,Se,[p(E,{icon:`pi pi-heart`,variant:`outlined`}),p(E,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),grid:i(n=>[u(`div`,Ce,[(a(!0),c(l,null,e(n.items,(e,n)=>(a(),c(`div`,{key:n,class:`col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-6 p-2`},[u(`div`,we,[u(`div`,Te,[u(`div`,Ee,[u(`img`,{class:`rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name,style:{"max-width":`300px`}},null,8,De),u(`div`,Oe,[p(T,{value:e.inventoryStatus,severity:b.getSeverity(e)},null,8,[`value`,`severity`])])])]),u(`div`,ke,[u(`div`,Ae,[u(`div`,null,[u(`span`,je,t(e.category),1),u(`div`,Me,t(e.name),1)]),u(`div`,Ne,[u(`div`,Pe,[u(`span`,Fe,t(e.rating),1),s[3]||=u(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),u(`div`,Ie,[u(`span`,Le,`$`+t(e.price),1),u(`div`,Re,[p(E,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto whitespace-nowrap`},null,8,[`disabled`]),p(E,{icon:`pi pi-heart`,variant:`outlined`})])])])])]))),128))])]),_:1},8,[`value`,`layout`])]),p(k,{code:v.code,service:[`ProductService`]},null,8,[`code`])],64)}var Be=b(oe,[[`render`,ze]]),Ve={data(){return{products:null,layout:`grid`,options:[`list`,`grid`],code:{basic:`
<DataView :value="products" :layout="layout">
    <template #header>
        <div class="flex justify-end">
            <SelectButton v-model="layout" :options="options" :allowEmpty="false">
                <template #option="{ option }">
                    <i :class="[option === 'list' ? 'pi pi-bars' : 'pi pi-table']" />
                </template>
            </SelectButton>
        </div>
    </template>

    <template #list>
        <div class="flex flex-col">
            <div v-for="i in 6" :key="i">
                <div class="flex flex-col xl:flex-row xl:items-start p-6 gap-6" :class="{ 'border-t border-surface-200 dark:border-surface-700': i !== 0 }">
                    <Skeleton class="!w-9/12 sm:!w-64 xl:!w-40 !h-24 mx-auto" />
                    <div class="flex flex-col sm:flex-row justify-between items-center xl:items-start flex-1 gap-6">
                        <div class="flex flex-col items-center sm:items-start gap-4">
                            <Skeleton width="8rem" height="2rem" />
                            <Skeleton width="6rem" height="1rem" />

                            <div class="flex items-center gap-4">
                                <Skeleton width="6rem" height="1rem" />
                                <Skeleton width="3rem" height="1rem" />
                            </div>
                        </div>
                        <div class="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2">
                            <Skeleton width="4rem" height="2rem" />
                            <Skeleton size="3rem" shape="circle" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </template>

    <template #grid>
        <div class="grid grid-cols-12 gap-4">
            <div v-for="i in 6" :key="i" class="col-span-12 sm:col-span-6 xl:col-span-4 p-2">
                <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <Skeleton width="6rem" height="2rem" />
                        <Skeleton width="3rem" height="1rem" />
                    </div>
                    <div class="flex flex-col items-center gap-4 py-8">
                        <Skeleton width="75%" height="10rem" />
                        <Skeleton width="8rem" height="2rem" />
                        <Skeleton width="6rem" height="1rem" />
                    </div>
                    <div class="flex items-center justify-between">
                        <Skeleton width="4rem" height="2rem" />
                        <Skeleton width="6rem" height="1rem" shape="circle" size="3rem" />
                    </div>
                </div>
            </div>
        </div>
    </template>
</DataView>
`,options:`
<template>
    <div class="card">
        <DataView :value="products" :layout="layout">
            <template #header>
                <div class="flex justify-end">
                    <SelectButton v-model="layout" :options="options" :allowEmpty="false">
                        <template #option="{ option }">
                            <i :class="[option === 'list' ? 'pi pi-bars' : 'pi pi-table']" />
                        </template>
                    </SelectButton>
                </div>
            </template>

            <template #list>
                <div class="flex flex-col">
                    <div v-for="i in 6" :key="i">
                        <div class="flex flex-col xl:flex-row xl:items-start p-6 gap-6" :class="{ 'border-t border-surface-200 dark:border-surface-700': i !== 0 }">
                            <Skeleton class="!w-9/12 sm:!w-64 xl:!w-40 !h-24 mx-auto" />
                            <div class="flex flex-col sm:flex-row justify-between items-center xl:items-start flex-1 gap-6">
                                <div class="flex flex-col items-center sm:items-start gap-4">
                                    <Skeleton width="8rem" height="2rem" />
                                    <Skeleton width="6rem" height="1rem" />

                                    <div class="flex items-center gap-4">
                                        <Skeleton width="6rem" height="1rem" />
                                        <Skeleton width="3rem" height="1rem" />
                                    </div>
                                </div>
                                <div class="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2">
                                    <Skeleton width="4rem" height="2rem" />
                                    <Skeleton size="3rem" shape="circle" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <template #grid>
                <div class="grid grid-cols-12 gap-4">
                    <div v-for="i in 6" :key="i" class="col-span-12 sm:col-span-6 xl:col-span-4 p-2">
                        <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <Skeleton width="6rem" height="2rem" />
                                <Skeleton width="3rem" height="1rem" />
                            </div>
                            <div class="flex flex-col items-center gap-4 py-8">
                                <Skeleton width="75%" height="10rem" />
                                <Skeleton width="8rem" height="2rem" />
                                <Skeleton width="6rem" height="1rem" />
                            </div>
                            <div class="flex items-center justify-between">
                                <Skeleton width="4rem" height="2rem" />
                                <Skeleton width="6rem" height="1rem" shape="circle" size="3rem" />
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            layout: 'grid',
            options: ['list', 'grid'],
        }
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data.slice(0, 6)));
    },
    methods: {
        getSeverity(product) {
            switch (product.inventoryStatus) {
                case 'INSTOCK':
                    return 'success';

                case 'LOWSTOCK':
                    return 'warn';

                case 'OUTOFSTOCK':
                    return 'danger';

                default:
                    return null;
            }
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataView :value="products" :layout="layout">
            <template #header>
                <div class="flex justify-end">
                    <SelectButton v-model="layout" :options="options" :allowEmpty="false">
                        <template #option="{ option }">
                            <i :class="[option === 'list' ? 'pi pi-bars' : 'pi pi-table']" />
                        </template>
                    </SelectButton>
                </div>
            </template>

            <template #list>
                <div class="flex flex-col">
                    <div v-for="i in 6" :key="i">
                        <div class="flex flex-col xl:flex-row xl:items-start p-6 gap-6" :class="{ 'border-t border-surface-200 dark:border-surface-700': i !== 0 }">
                            <Skeleton class="!w-9/12 sm:!w-64 xl:!w-40 !h-24 mx-auto" />
                            <div class="flex flex-col sm:flex-row justify-between items-center xl:items-start flex-1 gap-6">
                                <div class="flex flex-col items-center sm:items-start gap-4">
                                    <Skeleton width="8rem" height="2rem" />
                                    <Skeleton width="6rem" height="1rem" />

                                    <div class="flex items-center gap-4">
                                        <Skeleton width="6rem" height="1rem" />
                                        <Skeleton width="3rem" height="1rem" />
                                    </div>
                                </div>
                                <div class="flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2">
                                    <Skeleton width="4rem" height="2rem" />
                                    <Skeleton size="3rem" shape="circle" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <template #grid>
                <div class="grid grid-cols-12 gap-4">
                    <div v-for="i in 6" :key="i" class="col-span-12 sm:col-span-6 xl:col-span-4 p-2">
                        <div class="p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <Skeleton width="6rem" height="2rem" />
                                <Skeleton width="3rem" height="1rem" />
                            </div>
                            <div class="flex flex-col items-center gap-4 py-8">
                                <Skeleton width="75%" height="10rem" />
                                <Skeleton width="8rem" height="2rem" />
                                <Skeleton width="6rem" height="1rem" />
                            </div>
                            <div class="flex items-center justify-between">
                                <Skeleton width="4rem" height="2rem" />
                                <Skeleton width="6rem" height="1rem" shape="circle" size="3rem" />
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data.slice(0, 6)));
});

const products = ref();
const layout = ref('grid');
const options = ref(['list', 'grid']);

const getSeverity = (product) => {
    switch (product.inventoryStatus) {
        case 'INSTOCK':
            return 'success';

        case 'LOWSTOCK':
            return 'warn';

        case 'OUTOFSTOCK':
            return 'danger';

        default:
            return null;
    }
}

<\/script>
`,data:`
/* ProductService */
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){M.getProductsSmall().then(e=>this.products=e.slice(0,6))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},He={class:`card`},Ue={class:`flex justify-end`},We={class:`flex flex-col`},Ge={class:`flex flex-col sm:flex-row justify-between items-center xl:items-start flex-1 gap-6`},Ke={class:`flex flex-col items-center sm:items-start gap-4`},qe={class:`flex items-center gap-4`},Je={class:`flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2`},Ye={class:`grid grid-cols-12 gap-4`},Xe={class:`p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded`},Ze={class:`flex flex-wrap items-center justify-between gap-2`},Qe={class:`flex flex-col items-center gap-4 py-8`},$e={class:`flex items-center justify-between`};function et(t,o,s,m,g,y){let b=x,S=w,C=_,T=v,E=h,D=O;return a(),c(l,null,[p(S,r(f(t.$attrs)),{default:i(()=>[u(`p`,null,[o[2]||=d(`While data is being loaded, `,-1),p(b,{to:`/skeleton`},{default:i(()=>[...o[1]||=[d(`Skeleton`,-1)]]),_:1}),o[3]||=d(` component may be used to indicate the busy state.`,-1)])]),_:1},16),u(`div`,He,[p(E,{value:g.products,layout:g.layout},{header:i(()=>[u(`div`,Ue,[p(C,{modelValue:g.layout,"onUpdate:modelValue":o[0]||=e=>g.layout=e,options:g.options,allowEmpty:!1},{option:i(({option:e})=>[u(`i`,{class:n([e===`list`?`pi pi-bars`:`pi pi-table`])},null,2)]),_:1},8,[`modelValue`,`options`])])]),list:i(()=>[u(`div`,We,[(a(),c(l,null,e(6,e=>u(`div`,{key:e},[u(`div`,{class:n([`flex flex-col xl:flex-row xl:items-start p-6 gap-6`,{"border-t border-surface-200 dark:border-surface-700":e!==0}])},[p(T,{class:`!w-9/12 sm:!w-64 xl:!w-40 !h-24 mx-auto`}),u(`div`,Ge,[u(`div`,Ke,[p(T,{width:`8rem`,height:`2rem`}),p(T,{width:`6rem`,height:`1rem`}),u(`div`,qe,[p(T,{width:`6rem`,height:`1rem`}),p(T,{width:`3rem`,height:`1rem`})])]),u(`div`,Je,[p(T,{width:`4rem`,height:`2rem`}),p(T,{size:`3rem`,shape:`circle`})])])],2)])),64))])]),grid:i(()=>[u(`div`,Ye,[(a(),c(l,null,e(6,e=>u(`div`,{key:e,class:`col-span-12 sm:col-span-6 xl:col-span-4 p-2`},[u(`div`,Xe,[u(`div`,Ze,[p(T,{width:`6rem`,height:`2rem`}),p(T,{width:`3rem`,height:`1rem`})]),u(`div`,Qe,[p(T,{width:`75%`,height:`10rem`}),p(T,{width:`8rem`,height:`2rem`}),p(T,{width:`6rem`,height:`1rem`})]),u(`div`,$e,[p(T,{width:`4rem`,height:`2rem`}),p(T,{width:`6rem`,height:`1rem`,shape:`circle`,size:`3rem`})])])])),64))])]),_:1},8,[`value`,`layout`])]),p(D,{code:g.code,service:[`ProductService`]},null,8,[`code`])],64)}var tt=b(Ve,[[`render`,et]]),nt={data(){return{products:null,code:{basic:`
<DataView :value="products" paginator :rows="5">
    <template #list="slotProps">
        <div class="flex flex-col">
            <div v-for="(item, index) in slotProps.items" :key="index">
                <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                    <div class="md:w-40 relative">
                        <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                        <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                            <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                        <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                            <div>
                                <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                            </div>
                            <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                    <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                    <i class="pi pi-star-fill text-yellow-500"></i>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col md:items-end gap-8">
                            <span class="text-xl font-semibold">\${{ item.price }}</span>
                            <div class="flex flex-row-reverse md:flex-row gap-2">
                                <Button icon="pi pi-heart" variant="outlined"></Button>
                                <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </template>
</DataView>
`,options:`
<template>
    <div class="card">
        <DataView :value="products" paginator :rows="5">
            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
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
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data));
    },
    methods: {
        getSeverity(product) {
            switch (product.inventoryStatus) {
                case 'INSTOCK':
                    return 'success';

                case 'LOWSTOCK':
                    return 'warn';

                case 'OUTOFSTOCK':
                    return 'danger';

                default:
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataView :value="products" paginator :rows="5">
            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data));
});

const products = ref();
const getSeverity = (product) => {
    switch (product.inventoryStatus) {
        case 'INSTOCK':
            return 'success';

        case 'LOWSTOCK':
            return 'warn';

        case 'OUTOFSTOCK':
            return 'danger';

        default:
            return null;
    }
};
<\/script>
`,data:`
/* ProductService */
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){M.getProductsSmall().then(e=>this.products=e)},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},rt={class:`card`},it={class:`flex flex-col`},at={class:`md:w-40 relative`},ot=[`src`,`alt`],st={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},ct={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},lt={class:`flex flex-row md:flex-col justify-between items-start gap-2`},ut={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},dt={class:`text-lg font-medium mt-2`},ft={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},pt={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},mt={class:`text-surface-900 font-medium text-sm`},ht={class:`flex flex-col md:items-end gap-8`},gt={class:`text-xl font-semibold`},_t={class:`flex flex-row-reverse md:flex-row gap-2`};function vt(o,s,m,g,_,v){let b=x,C=w,T=y,E=S,D=h,k=O;return a(),c(l,null,[p(C,r(f(o.$attrs)),{default:i(()=>[u(`p`,null,[s[1]||=d(`Pagination is enabled with the `,-1),s[2]||=u(`i`,null,`paginator`,-1),s[3]||=d(` and `,-1),s[4]||=u(`i`,null,`rows`,-1),s[5]||=d(` properties. Refer to the `,-1),p(b,{to:`/paginator`},{default:i(()=>[...s[0]||=[d(`Paginator`,-1)]]),_:1}),s[6]||=d(` for more information about customizing the paginator.`,-1)])]),_:1},16),u(`div`,rt,[p(D,{value:_.products,paginator:``,rows:5},{list:i(r=>[u(`div`,it,[(a(!0),c(l,null,e(r.items,(e,r)=>(a(),c(`div`,{key:r},[u(`div`,{class:n([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":r!==0}])},[u(`div`,at,[u(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name},null,8,ot),u(`div`,st,[p(T,{value:e.inventoryStatus,severity:v.getSeverity(e)},null,8,[`value`,`severity`])])]),u(`div`,ct,[u(`div`,lt,[u(`div`,null,[u(`span`,ut,t(e.category),1),u(`div`,dt,t(e.name),1)]),u(`div`,ft,[u(`div`,pt,[u(`span`,mt,t(e.rating),1),s[7]||=u(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),u(`div`,ht,[u(`span`,gt,`$`+t(e.price),1),u(`div`,_t,[p(E,{icon:`pi pi-heart`,variant:`outlined`}),p(E,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),_:1},8,[`value`])]),p(k,{code:_.code,service:[`ProductService`]},null,8,[`code`])],64)}var yt=b(nt,[[`render`,vt]]),bt={data(){return{products:null,sortKey:null,sortOrder:null,sortField:null,sortOptions:[{label:`Price High to Low`,value:`!price`},{label:`Price Low to High`,value:`price`}],code:{basic:`
<DataView :value="products" :sortOrder="sortOrder" :sortField="sortField">
    <template #header>
        <Select v-model="sortKey" :options="sortOptions" optionLabel="label" placeholder="Sort By Price" @change="onSortChange($event)" />
    </template>
    <template #list="slotProps">
        <div class="flex flex-col">
            <div v-for="(item, index) in slotProps.items" :key="index">
                <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                    <div class="md:w-40 relative">
                        <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                        <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                            <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                        </div>
                    </div>
                    <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                        <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                            <div>
                                <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                            </div>
                            <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                    <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                    <i class="pi pi-star-fill text-yellow-500"></i>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col md:items-end gap-8">
                            <span class="text-xl font-semibold">\${{ item.price }}</span>
                            <div class="flex flex-row-reverse md:flex-row gap-2">
                                <Button icon="pi pi-heart" variant="outlined"></Button>
                                <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </template>
</DataView>
`,options:`
<template>
    <div class="card">
        <DataView :value="products" :sortOrder="sortOrder" :sortField="sortField">
            <template #header>
                <Select v-model="sortKey" :options="sortOptions" optionLabel="label" placeholder="Sort By Price" @change="onSortChange($event)" />
            </template>
            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            sortKey: null,
            sortOrder: null,
            sortField: null,
            sortOptions: [
                { label: 'Price High to Low', value: '!price' },
                { label: 'Price Low to High', value: 'price' }
            ]
        };
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data.slice(0, 5)));
    },
    methods: {
        getSeverity(product) {
            switch (product.inventoryStatus) {
                case 'INSTOCK':
                    return 'success';

                case 'LOWSTOCK':
                    return 'warn';

                case 'OUTOFSTOCK':
                    return 'danger';

                default:
                    return null;
            }
        },
        onSortChange(event) {
            const value = event.value.value;
            const sortValue = event.value;

            if (value.indexOf('!') === 0) {
                this.sortOrder = -1;
                this.sortField = value.substring(1, value.length);
                this.sortKey = sortValue;
            } else {
                this.sortOrder = 1;
                this.sortField = value;
                this.sortKey = sortValue;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataView :value="products" :sortOrder="sortOrder" :sortField="sortField">
            <template #header>
                <Select v-model="sortKey" :options="sortOptions" optionLabel="label" placeholder="Sort By Price" @change="onSortChange($event)" />
            </template>
            <template #list="slotProps">
                <div class="flex flex-col">
                    <div v-for="(item, index) in slotProps.items" :key="index">
                        <div class="flex flex-col sm:flex-row sm:items-center p-6 gap-4" :class="{ 'border-t border-surface-200 dark:border-surface-700': index !== 0 }">
                            <div class="md:w-40 relative">
                                <img class="block xl:block mx-auto rounded w-full" :src="\`https://primefaces.org/cdn/primevue/images/product/\${item.image}\`" :alt="item.name" />
                                <div class="absolute bg-black/70 rounded-border" style="left: 4px; top: 4px">
                                    <Tag :value="item.inventoryStatus" :severity="getSeverity(item)"></Tag>
                                </div>
                            </div>
                            <div class="flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6">
                                <div class="flex flex-row md:flex-col justify-between items-start gap-2">
                                    <div>
                                        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ item.category }}</span>
                                        <div class="text-lg font-medium mt-2">{{ item.name }}</div>
                                    </div>
                                    <div class="bg-surface-100 p-1" style="border-radius: 30px">
                                        <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                            <span class="text-surface-900 font-medium text-sm">{{ item.rating }}</span>
                                            <i class="pi pi-star-fill text-yellow-500"></i>
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col md:items-end gap-8">
                                    <span class="text-xl font-semibold">\${{ item.price }}</span>
                                    <div class="flex flex-row-reverse md:flex-row gap-2">
                                        <Button icon="pi pi-heart" variant="outlined"></Button>
                                        <Button icon="pi pi-shopping-cart" label="Buy Now" :disabled="item.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto md:flex-initial whitespace-nowrap"></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </DataView>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data.slice(0, 5)));
});

const products = ref();
const sortKey = ref();
const sortOrder = ref();
const sortField = ref();
const sortOptions = ref([
    {label: 'Price High to Low', value: '!price'},
    {label: 'Price Low to High', value: 'price'},
]);
const onSortChange = (event) => {
    const value = event.value.value;
    const sortValue = event.value;

    if (value.indexOf('!') === 0) {
        sortOrder.value = -1;
        sortField.value = value.substring(1, value.length);
        sortKey.value = sortValue;
    }
    else {
        sortOrder.value = 1;
        sortField.value = value;
        sortKey.value = sortValue;
    }
};
const getSeverity = (product) => {
    switch (product.inventoryStatus) {
        case 'INSTOCK':
            return 'success';

        case 'LOWSTOCK':
            return 'warn';

        case 'OUTOFSTOCK':
            return 'danger';

        default:
            return null;
    }
};
<\/script>
`,data:`
/* ProductService */
{
    id: '1000',
    code: 'f230fh0g3',
    name: 'Bamboo Watch',
    description: 'Product Description',
    image: 'bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){M.getProductsSmall().then(e=>this.products=e.slice(0,5))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}},onSortChange(e){let t=e.value.value,n=e.value;t.indexOf(`!`)===0?(this.sortOrder=-1,this.sortField=t.substring(1,t.length),this.sortKey=n):(this.sortOrder=1,this.sortField=t,this.sortKey=n)}}},xt={class:`card`},St={class:`flex flex-col`},Ct={class:`md:w-40 relative`},wt=[`src`,`alt`],Tt={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},Et={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},Dt={class:`flex flex-row md:flex-col justify-between items-start gap-2`},Ot={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},kt={class:`text-lg font-medium mt-2`},At={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},jt={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},Mt={class:`text-surface-900 font-medium text-sm`},Nt={class:`flex flex-col md:items-end gap-8`},Pt={class:`text-xl font-semibold`},Ft={class:`flex flex-row-reverse md:flex-row gap-2`};function It(o,s,m,_,v,b){let x=w,C=g,T=y,E=S,D=h,k=O;return a(),c(l,null,[p(x,r(f(o.$attrs)),{default:i(()=>[...s[2]||=[u(`p`,null,[d(`Built-in sorting is controlled by bindings `),u(`i`,null,`sortField`),d(` and `),u(`i`,null,`sortField`),d(` properties from a custom UI.`)],-1)]]),_:1},16),u(`div`,xt,[p(D,{value:v.products,sortOrder:v.sortOrder,sortField:v.sortField},{header:i(()=>[p(C,{modelValue:v.sortKey,"onUpdate:modelValue":s[0]||=e=>v.sortKey=e,options:v.sortOptions,optionLabel:`label`,placeholder:`Sort By Price`,onChange:s[1]||=e=>b.onSortChange(e)},null,8,[`modelValue`,`options`])]),list:i(r=>[u(`div`,St,[(a(!0),c(l,null,e(r.items,(e,r)=>(a(),c(`div`,{key:r},[u(`div`,{class:n([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":r!==0}])},[u(`div`,Ct,[u(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name},null,8,wt),u(`div`,Tt,[p(T,{value:e.inventoryStatus,severity:b.getSeverity(e)},null,8,[`value`,`severity`])])]),u(`div`,Et,[u(`div`,Dt,[u(`div`,null,[u(`span`,Ot,t(e.category),1),u(`div`,kt,t(e.name),1)]),u(`div`,At,[u(`div`,jt,[u(`span`,Mt,t(e.rating),1),s[3]||=u(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),u(`div`,Nt,[u(`span`,Pt,`$`+t(e.price),1),u(`div`,Ft,[p(E,{icon:`pi pi-heart`,variant:`outlined`}),p(E,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),_:1},8,[`value`,`sortOrder`,`sortField`])]),p(k,{code:v.code,service:[`ProductService`]},null,8,[`code`])],64)}var Lt=b(bt,[[`render`,It]]),Rt={data(){return{products:null,docs:[{data:j(`DataView`),key:`DataView`}]}},mounted(){M.getProductsSmall().then(e=>this.products=e.slice(0,3))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},zt={class:`flex flex-col`},Bt={class:`flex flex-col sm:flex-row sm:items-center gap-4`},Vt={class:`md:w-40 relative`},Ht=[`src`,`alt`],Ut={class:`dark:bg-surface-900 absolute rounded-border`,style:{left:`4px`,top:`4px`}},Wt={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},Gt={class:`flex flex-row md:flex-col justify-between items-start gap-2`},Kt={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},qt={class:`text-lg font-medium mt-2`},Jt={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},Yt={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},Xt={class:`text-surface-900 font-medium text-sm`},Zt={class:`flex flex-col md:items-end gap-8`},Qt={class:`text-xl font-semibold`},$t={class:`flex flex-row-reverse md:flex-row gap-2`};function en(n,r,s,d,f,m){let g=y,_=S,v=h,b=ee;return a(),o(b,{docs:f.docs},{default:i(()=>[p(v,{value:f.products},{list:i(n=>[u(`div`,zt,[(a(!0),c(l,null,e(n.items,(e,n)=>(a(),c(`div`,{key:n},[u(`div`,Bt,[u(`div`,Vt,[u(`img`,{class:`rounded w-36`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name},null,8,Ht),u(`div`,Ut,[p(g,{value:e.inventoryStatus,severity:m.getSeverity(e)},null,8,[`value`,`severity`])])]),u(`div`,Wt,[u(`div`,Gt,[u(`div`,null,[u(`span`,Kt,t(e.category),1),u(`div`,qt,t(e.name),1)]),u(`div`,Jt,[u(`div`,Yt,[u(`span`,Xt,t(e.rating),1),r[0]||=u(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),u(`div`,Zt,[u(`span`,Qt,`$`+t(e.price),1),u(`div`,$t,[p(_,{icon:`pi pi-heart`,variant:`outlined`}),p(_,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])])]))),128))])]),_:1},8,[`value`])]),_:1},8,[`docs`])}var $=b(Rt,[[`render`,en]]),tn={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.dataview`,label:`DataView PT Options`,component:E,data:j(`DataView`)}]}}},nn={class:`doc-main`};function rn(e,t,n,r,i,o){let s=C,d=T;return a(),c(l,null,[u(`div`,nn,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`DataView Pass Through`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var an=b(tn,[[`render`,rn]]),on={};function sn(e,t){let n=w;return a(),o(n,r(f(e.$attrs)),{default:i(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var cn=b(on,[[`render`,sn]]),ln={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:k(`DataView`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:A(`DataView`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`dataview`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:cn}]}]}}},un={class:`doc-main`};function dn(e,t,n,r,i,o){let s=C,d=T;return a(),c(l,null,[u(`div`,un,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`DataView Theming`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var fn=b(ln,[[`render`,dn]]),pn={data(){return{docs:[{id:`import`,label:`Import`,component:ae},{id:`basic`,label:`Basic`,component:ne},{id:`pagination`,label:`Pagination`,component:yt},{id:`sorting`,label:`Sorting`,component:Lt},{id:`layout`,label:`Layout`,component:Be},{id:`loading`,label:`Loading`,component:tt},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:an,themingDoc:fn}}};function mn(e,t,n,r,i,s){let c=D;return a(),o(c,{title:`Vue DataView Component`,header:`DataView`,description:`DataView displays data in grid or list layout with pagination and sorting features.`,componentDocs:i.docs,apiDocs:[`DataView`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var hn=b(pn,[[`render`,mn]]);export{hn as default};