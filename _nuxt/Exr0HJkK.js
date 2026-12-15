//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,dr as u,h as d,hn as f,jr as p,lr as m,nr as h,pn as g,t as _,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./nitYBdk4.js";import{t as C}from"./DdMau4co.js";import{t as w}from"./znTv0_Wt.js";import{t as T}from"./DOkw7HVA.js";import{t as E}from"./D8n9uTMG.js";import{t as D}from"./Czugk6LB.js";import{t as O}from"./Djgj69vt.js";import{r as k,t as ee}from"./CX0eGGVu.js";import{n as te,r as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={};function F(e,t){return m(),s(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[t[16]||=n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[t[1]||=r(` The container element that wraps the layout options buttons has a `,-1),t[2]||=n(`i`,null,`group`,-1),t[3]||=r(` role whereas each button element uses `,-1),t[4]||=n(`i`,null,`button`,-1),t[5]||=r(` role and `,-1),t[6]||=n(`i`,null,`aria-pressed`,-1),t[7]||=r(` is updated depending on selection state. Values to describe the buttons are derived from the `,-1),t[8]||=n(`i`,null,`aria.listView`,-1),t[9]||=r(` and `,-1),t[10]||=n(`i`,null,`aria.gridView`,-1),t[11]||=r(` properties of the `,-1),f(g,{to:`/configuration/#locale`},{default:v(()=>[...t[0]||=[r(`locale`,-1)]]),_:1}),t[12]||=r(` API respectively. `,-1)]),n(`p`,null,[t[14]||=r(`Refer to `,-1),c(d,{to:`/paginator`},{default:v(()=>[...t[13]||=[r(`paginator`,-1)]]),_:1}),t[15]||=r(` accessibility documentation for the paginator of the component.`,-1)]),t[17]||=n(`h3`,null,`Keyboard Support`,-1),t[18]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the buttons.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the checked state of a button.`)])])])],-1)]),_:1},16)}var I=l(P,[[`render`,F]]),L={data(){return{products:null,code:{basic:`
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
        `}}},mounted(){S.getProductsSmall().then(e=>this.products=e.slice(0,5))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},R={class:`card`},z={class:`flex flex-col`},B={class:`md:w-40 relative`},V=[`src`,`alt`],H={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},U={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},W={class:`flex flex-row md:flex-col justify-between items-start gap-2`},G={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},K={class:`text-lg font-medium mt-2`},q={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},J={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},Y={class:`text-surface-900 font-medium text-sm`},X={class:`flex flex-col md:items-end gap-8`},Z={class:`text-xl font-semibold`},Q={class:`flex flex-row-reverse md:flex-row gap-2`};function ne(s,l,d,f,h,g){return m(),t(o,null,[c(b,p(a(s.$attrs)),{default:v(()=>[...l[0]||=[n(`p`,null,[r(`DataView requires a `),n(`i`,null,`value`),r(` to display along with a `),n(`i`,null,`list`),r(` slot for item content.`)],-1)]]),_:1},16),n(`div`,R,[c(C,{value:h.products},{list:v(r=>[n(`div`,z,[(m(!0),t(o,null,u(r.items,(r,a)=>(m(),t(`div`,{key:a},[n(`div`,{class:e([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":a!==0}])},[n(`div`,B,[n(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${r.image}`,alt:r.name},null,8,V),n(`div`,H,[c(w,{value:r.inventoryStatus,severity:g.getSeverity(r)},null,8,[`value`,`severity`])])]),n(`div`,U,[n(`div`,W,[n(`div`,null,[n(`span`,G,i(r.category),1),n(`div`,K,i(r.name),1)]),n(`div`,q,[n(`div`,J,[n(`span`,Y,i(r.rating),1),l[1]||=n(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),n(`div`,X,[n(`span`,Z,`$`+i(r.price),1),n(`div`,Q,[c(_,{icon:`pi pi-heart`,variant:`outlined`}),c(_,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:r.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),_:1},8,[`value`])]),c(T,{code:h.code,service:[`ProductService`]},null,8,[`code`])],64)}var re=l(L,[[`render`,ne]]),ie={data(){return{code:{basic:`
import DataView from '@wawjs/vue-prime/dataview';
`}}}};function ae(e,n,r,i,s,l){return m(),t(o,null,[c(b,p(a(e.$attrs)),null,16),c(T,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var oe=l(ie,[[`render`,ae]]),se={data(){return{products:null,layout:`grid`,options:[`list`,`grid`],code:{basic:`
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
        `}}},mounted(){S.getProducts().then(e=>this.products=e.slice(0,12))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},ce={class:`card`},le={class:`flex justify-end`},ue={class:`flex flex-col`},de={class:`md:w-40 relative`},fe=[`src`,`alt`],pe={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},me={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},he={class:`flex flex-row md:flex-col justify-between items-start gap-2`},ge={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},_e={class:`text-lg font-medium mt-2`},ve={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},ye={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},be={class:`text-surface-900 font-medium text-sm`},xe={class:`flex flex-col md:items-end gap-8`},Se={class:`text-xl font-semibold`},Ce={class:`flex flex-row-reverse md:flex-row gap-2`},we={class:`grid grid-cols-12 gap-4`},Te={class:`p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded flex flex-col`},Ee={class:`bg-surface-50 flex justify-center rounded p-4`},De={class:`relative mx-auto`},Oe=[`src`,`alt`],ke={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},Ae={class:`pt-6`},je={class:`flex flex-row justify-between items-start gap-2`},Me={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},Ne={class:`text-lg font-medium mt-1`},Pe={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},Fe={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},Ie={class:`text-surface-900 font-medium text-sm`},Le={class:`flex flex-col gap-6 mt-6`},Re={class:`text-2xl font-semibold`},ze={class:`flex gap-2`};function Be(s,l,d,f,h,g){return m(),t(o,null,[c(b,p(a(s.$attrs)),{default:v(()=>[...l[1]||=[n(`p`,null,[r(`DataView supports `),n(`i`,null,`list`),r(` and `),n(`i`,null,`grid`),r(` display modes defined with the `),n(`i`,null,`layout`),r(` property. The `),n(`i`,null,`grid`),r(` mode is not built-in for flexibility purposes and requires a library with CSS grid features like Tailwind.`)],-1)]]),_:1},16),n(`div`,ce,[c(C,{value:h.products,layout:h.layout},{header:v(()=>[n(`div`,le,[c(E,{modelValue:h.layout,"onUpdate:modelValue":l[0]||=e=>h.layout=e,options:h.options,allowEmpty:!1},{option:v(({option:t})=>[n(`i`,{class:e([t===`list`?`pi pi-bars`:`pi pi-table`])},null,2)]),_:1},8,[`modelValue`,`options`])])]),list:v(r=>[n(`div`,ue,[(m(!0),t(o,null,u(r.items,(r,a)=>(m(),t(`div`,{key:a},[n(`div`,{class:e([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":a!==0}])},[n(`div`,de,[n(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${r.image}`,alt:r.name},null,8,fe),n(`div`,pe,[c(w,{value:r.inventoryStatus,severity:g.getSeverity(r)},null,8,[`value`,`severity`])])]),n(`div`,me,[n(`div`,he,[n(`div`,null,[n(`span`,ge,i(r.category),1),n(`div`,_e,i(r.name),1)]),n(`div`,ve,[n(`div`,ye,[n(`span`,be,i(r.rating),1),l[2]||=n(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),n(`div`,xe,[n(`span`,Se,`$`+i(r.price),1),n(`div`,Ce,[c(_,{icon:`pi pi-heart`,variant:`outlined`}),c(_,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:r.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),grid:v(e=>[n(`div`,we,[(m(!0),t(o,null,u(e.items,(e,r)=>(m(),t(`div`,{key:r,class:`col-span-12 sm:col-span-6 md:col-span-4 xl:col-span-6 p-2`},[n(`div`,Te,[n(`div`,Ee,[n(`div`,De,[n(`img`,{class:`rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name,style:{"max-width":`300px`}},null,8,Oe),n(`div`,ke,[c(w,{value:e.inventoryStatus,severity:g.getSeverity(e)},null,8,[`value`,`severity`])])])]),n(`div`,Ae,[n(`div`,je,[n(`div`,null,[n(`span`,Me,i(e.category),1),n(`div`,Ne,i(e.name),1)]),n(`div`,Pe,[n(`div`,Fe,[n(`span`,Ie,i(e.rating),1),l[3]||=n(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),n(`div`,Le,[n(`span`,Re,`$`+i(e.price),1),n(`div`,ze,[c(_,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto whitespace-nowrap`},null,8,[`disabled`]),c(_,{icon:`pi pi-heart`,variant:`outlined`})])])])])]))),128))])]),_:1},8,[`value`,`layout`])]),c(T,{code:h.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ve=l(se,[[`render`,Be]]),He={data(){return{products:null,layout:`grid`,options:[`list`,`grid`],code:{basic:`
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
        `}}},mounted(){S.getProductsSmall().then(e=>this.products=e.slice(0,6))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},Ue={class:`card`},We={class:`flex justify-end`},Ge={class:`flex flex-col`},Ke={class:`flex flex-col sm:flex-row justify-between items-center xl:items-start flex-1 gap-6`},qe={class:`flex flex-col items-center sm:items-start gap-4`},Je={class:`flex items-center gap-4`},Ye={class:`flex sm:flex-col items-center sm:items-end gap-4 sm:gap-2`},Xe={class:`grid grid-cols-12 gap-4`},Ze={class:`p-6 border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 rounded`},Qe={class:`flex flex-wrap items-center justify-between gap-2`},$e={class:`flex flex-col items-center gap-4 py-8`},et={class:`flex items-center justify-between`};function tt(i,s,l,f,h,g){return m(),t(o,null,[c(b,p(a(i.$attrs)),{default:v(()=>[n(`p`,null,[s[2]||=r(`While data is being loaded, `,-1),c(d,{to:`/skeleton`},{default:v(()=>[...s[1]||=[r(`Skeleton`,-1)]]),_:1}),s[3]||=r(` component may be used to indicate the busy state.`,-1)])]),_:1},16),n(`div`,Ue,[c(C,{value:h.products,layout:h.layout},{header:v(()=>[n(`div`,We,[c(E,{modelValue:h.layout,"onUpdate:modelValue":s[0]||=e=>h.layout=e,options:h.options,allowEmpty:!1},{option:v(({option:t})=>[n(`i`,{class:e([t===`list`?`pi pi-bars`:`pi pi-table`])},null,2)]),_:1},8,[`modelValue`,`options`])])]),list:v(()=>[n(`div`,Ge,[(m(),t(o,null,u(6,t=>n(`div`,{key:t},[n(`div`,{class:e([`flex flex-col xl:flex-row xl:items-start p-6 gap-6`,{"border-t border-surface-200 dark:border-surface-700":t!==0}])},[c(D,{class:`!w-9/12 sm:!w-64 xl:!w-40 !h-24 mx-auto`}),n(`div`,Ke,[n(`div`,qe,[c(D,{width:`8rem`,height:`2rem`}),c(D,{width:`6rem`,height:`1rem`}),n(`div`,Je,[c(D,{width:`6rem`,height:`1rem`}),c(D,{width:`3rem`,height:`1rem`})])]),n(`div`,Ye,[c(D,{width:`4rem`,height:`2rem`}),c(D,{size:`3rem`,shape:`circle`})])])],2)])),64))])]),grid:v(()=>[n(`div`,Xe,[(m(),t(o,null,u(6,e=>n(`div`,{key:e,class:`col-span-12 sm:col-span-6 xl:col-span-4 p-2`},[n(`div`,Ze,[n(`div`,Qe,[c(D,{width:`6rem`,height:`2rem`}),c(D,{width:`3rem`,height:`1rem`})]),n(`div`,$e,[c(D,{width:`75%`,height:`10rem`}),c(D,{width:`8rem`,height:`2rem`}),c(D,{width:`6rem`,height:`1rem`})]),n(`div`,et,[c(D,{width:`4rem`,height:`2rem`}),c(D,{width:`6rem`,height:`1rem`,shape:`circle`,size:`3rem`})])])])),64))])]),_:1},8,[`value`,`layout`])]),c(T,{code:h.code,service:[`ProductService`]},null,8,[`code`])],64)}var nt=l(He,[[`render`,tt]]),rt={data(){return{products:null,code:{basic:`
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
        `}}},mounted(){S.getProductsSmall().then(e=>this.products=e)},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},it={class:`card`},at={class:`flex flex-col`},ot={class:`md:w-40 relative`},st=[`src`,`alt`],ct={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},lt={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},ut={class:`flex flex-row md:flex-col justify-between items-start gap-2`},dt={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},ft={class:`text-lg font-medium mt-2`},pt={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},mt={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},ht={class:`text-surface-900 font-medium text-sm`},gt={class:`flex flex-col md:items-end gap-8`},_t={class:`text-xl font-semibold`},vt={class:`flex flex-row-reverse md:flex-row gap-2`};function yt(s,l,f,h,g,y){return m(),t(o,null,[c(b,p(a(s.$attrs)),{default:v(()=>[n(`p`,null,[l[1]||=r(`Pagination is enabled with the `,-1),l[2]||=n(`i`,null,`paginator`,-1),l[3]||=r(` and `,-1),l[4]||=n(`i`,null,`rows`,-1),l[5]||=r(` properties. Refer to the `,-1),c(d,{to:`/paginator`},{default:v(()=>[...l[0]||=[r(`Paginator`,-1)]]),_:1}),l[6]||=r(` for more information about customizing the paginator.`,-1)])]),_:1},16),n(`div`,it,[c(C,{value:g.products,paginator:``,rows:5},{list:v(r=>[n(`div`,at,[(m(!0),t(o,null,u(r.items,(r,a)=>(m(),t(`div`,{key:a},[n(`div`,{class:e([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":a!==0}])},[n(`div`,ot,[n(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${r.image}`,alt:r.name},null,8,st),n(`div`,ct,[c(w,{value:r.inventoryStatus,severity:y.getSeverity(r)},null,8,[`value`,`severity`])])]),n(`div`,lt,[n(`div`,ut,[n(`div`,null,[n(`span`,dt,i(r.category),1),n(`div`,ft,i(r.name),1)]),n(`div`,pt,[n(`div`,mt,[n(`span`,ht,i(r.rating),1),l[7]||=n(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),n(`div`,gt,[n(`span`,_t,`$`+i(r.price),1),n(`div`,vt,[c(_,{icon:`pi pi-heart`,variant:`outlined`}),c(_,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:r.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),_:1},8,[`value`])]),c(T,{code:g.code,service:[`ProductService`]},null,8,[`code`])],64)}var bt=l(rt,[[`render`,yt]]),xt={data(){return{products:null,sortKey:null,sortOrder:null,sortField:null,sortOptions:[{label:`Price High to Low`,value:`!price`},{label:`Price Low to High`,value:`price`}],code:{basic:`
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
        `}}},mounted(){S.getProductsSmall().then(e=>this.products=e.slice(0,5))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}},onSortChange(e){let t=e.value.value,n=e.value;t.indexOf(`!`)===0?(this.sortOrder=-1,this.sortField=t.substring(1,t.length),this.sortKey=n):(this.sortOrder=1,this.sortField=t,this.sortKey=n)}}},St={class:`card`},Ct={class:`flex flex-col`},wt={class:`md:w-40 relative`},Tt=[`src`,`alt`],Et={class:`absolute bg-black/70 rounded-border`,style:{left:`4px`,top:`4px`}},Dt={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},Ot={class:`flex flex-row md:flex-col justify-between items-start gap-2`},kt={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},At={class:`text-lg font-medium mt-2`},jt={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},Mt={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},Nt={class:`text-surface-900 font-medium text-sm`},Pt={class:`flex flex-col md:items-end gap-8`},Ft={class:`text-xl font-semibold`},It={class:`flex flex-row-reverse md:flex-row gap-2`};function Lt(s,l,d,f,h,g){return m(),t(o,null,[c(b,p(a(s.$attrs)),{default:v(()=>[...l[2]||=[n(`p`,null,[r(`Built-in sorting is controlled by bindings `),n(`i`,null,`sortField`),r(` and `),n(`i`,null,`sortField`),r(` properties from a custom UI.`)],-1)]]),_:1},16),n(`div`,St,[c(C,{value:h.products,sortOrder:h.sortOrder,sortField:h.sortField},{header:v(()=>[c(O,{modelValue:h.sortKey,"onUpdate:modelValue":l[0]||=e=>h.sortKey=e,options:h.sortOptions,optionLabel:`label`,placeholder:`Sort By Price`,onChange:l[1]||=e=>g.onSortChange(e)},null,8,[`modelValue`,`options`])]),list:v(r=>[n(`div`,Ct,[(m(!0),t(o,null,u(r.items,(r,a)=>(m(),t(`div`,{key:a},[n(`div`,{class:e([`flex flex-col sm:flex-row sm:items-center p-6 gap-4`,{"border-t border-surface-200 dark:border-surface-700":a!==0}])},[n(`div`,wt,[n(`img`,{class:`block xl:block mx-auto rounded w-full`,src:`https://primefaces.org/cdn/primevue/images/product/${r.image}`,alt:r.name},null,8,Tt),n(`div`,Et,[c(w,{value:r.inventoryStatus,severity:g.getSeverity(r)},null,8,[`value`,`severity`])])]),n(`div`,Dt,[n(`div`,Ot,[n(`div`,null,[n(`span`,kt,i(r.category),1),n(`div`,At,i(r.name),1)]),n(`div`,jt,[n(`div`,Mt,[n(`span`,Nt,i(r.rating),1),l[3]||=n(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),n(`div`,Pt,[n(`span`,Ft,`$`+i(r.price),1),n(`div`,It,[c(_,{icon:`pi pi-heart`,variant:`outlined`}),c(_,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:r.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])],2)]))),128))])]),_:1},8,[`value`,`sortOrder`,`sortField`])]),c(T,{code:h.code,service:[`ProductService`]},null,8,[`code`])],64)}var Rt=l(xt,[[`render`,Lt]]),zt={data(){return{products:null,docs:[{data:j(`DataView`),key:`DataView`}]}},mounted(){S.getProductsSmall().then(e=>this.products=e.slice(0,3))},methods:{getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},Bt={class:`flex flex-col`},Vt={class:`flex flex-col sm:flex-row sm:items-center gap-4`},Ht={class:`md:w-40 relative`},Ut=[`src`,`alt`],Wt={class:`dark:bg-surface-900 absolute rounded-border`,style:{left:`4px`,top:`4px`}},Gt={class:`flex flex-col md:flex-row justify-between md:items-center flex-1 gap-6`},Kt={class:`flex flex-row md:flex-col justify-between items-start gap-2`},qt={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},Jt={class:`text-lg font-medium mt-2`},Yt={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},Xt={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                                    0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},Zt={class:`text-surface-900 font-medium text-sm`},Qt={class:`flex flex-col md:items-end gap-8`},$t={class:`text-xl font-semibold`},en={class:`flex flex-row-reverse md:flex-row gap-2`};function $(e,r,a,l,d,f){return m(),s(M,{docs:d.docs},{default:v(()=>[c(C,{value:d.products},{list:v(e=>[n(`div`,Bt,[(m(!0),t(o,null,u(e.items,(e,a)=>(m(),t(`div`,{key:a},[n(`div`,Vt,[n(`div`,Ht,[n(`img`,{class:`rounded w-36`,src:`https://primefaces.org/cdn/primevue/images/product/${e.image}`,alt:e.name},null,8,Ut),n(`div`,Wt,[c(w,{value:e.inventoryStatus,severity:f.getSeverity(e)},null,8,[`value`,`severity`])])]),n(`div`,Gt,[n(`div`,Kt,[n(`div`,null,[n(`span`,qt,i(e.category),1),n(`div`,Jt,i(e.name),1)]),n(`div`,Yt,[n(`div`,Xt,[n(`span`,Zt,i(e.rating),1),r[0]||=n(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),n(`div`,Qt,[n(`span`,$t,`$`+i(e.price),1),n(`div`,en,[c(_,{icon:`pi pi-heart`,variant:`outlined`}),c(_,{icon:`pi pi-shopping-cart`,label:`Buy Now`,disabled:e.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto md:flex-initial whitespace-nowrap`},null,8,[`disabled`])])])])])]))),128))])]),_:1},8,[`value`])]),_:1},8,[`docs`])}var tn=l(zt,[[`render`,$]]),nn={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:tn},{id:`pt.doc.dataview`,label:`DataView PT Options`,component:k,data:j(`DataView`)}]}}},rn={class:`doc-main`};function an(e,r,i,a,s,l){return m(),t(o,null,[n(`div`,rn,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`DataView Pass Through`)],-1),c(y,{docs:s.docs},null,8,[`docs`])]),c(x,{docs:s.docs},null,8,[`docs`])],64)}var on=l(nn,[[`render`,an]]),sn={};function cn(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ln=l(sn,[[`render`,cn]]),un={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:k,data:te(`DataView`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:k,data:A(`DataView`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`dataview`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ln}]}]}}},dn={class:`doc-main`};function fn(e,r,i,a,s,l){return m(),t(o,null,[n(`div`,dn,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`DataView Theming`)],-1),c(y,{docs:s.docs},null,8,[`docs`])]),c(x,{docs:s.docs},null,8,[`docs`])],64)}var pn=l(un,[[`render`,fn]]),mn={data(){return{docs:[{id:`import`,label:`Import`,component:oe},{id:`basic`,label:`Basic`,component:re},{id:`pagination`,label:`Pagination`,component:bt},{id:`sorting`,label:`Sorting`,component:Rt},{id:`layout`,label:`Layout`,component:Ve},{id:`loading`,label:`Loading`,component:nt},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:on,themingDoc:pn}}};function hn(e,t,n,r,i,a){return m(),s(ee,{title:`Vue DataView Component`,header:`DataView`,description:`DataView displays data in grid or list layout with pagination and sorting features.`,componentDocs:i.docs,apiDocs:[`DataView`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var gn=l(mn,[[`render`,hn]]);export{gn as default};