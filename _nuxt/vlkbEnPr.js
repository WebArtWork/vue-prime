//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,hn as l,jr as u,lr as d,nr as f,pn as p,t as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./nitYBdk4.js";import{t as b}from"./BQUX3Gbm.js";import{t as x}from"./znTv0_Wt.js";import{t as S}from"./DOkw7HVA.js";import{r as C,t as w}from"./CX0eGGVu.js";import{n as ee,r as te,t as T}from"./BVho7Rb6.js";import{t as E}from"./DPxNq1LU.js";import{t as D}from"./D16u7m1l.js";var O={};function k(e,r){return d(),o(_,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[r[35]||=t(`h3`,null,`Screen Reader`,-1),r[36]||=t(`p`,null,[n(` Carousel uses `),t(`i`,null,`region`),n(` role and since any attribute is passed to the main container element, attributes such as `),t(`i`,null,`aria-label`),n(` and `),t(`i`,null,`aria-roledescription`),n(` can be used as well. The slides container has `),t(`i`,null,`aria-live`),n(` attribute set as "polite" if carousel is not in autoplay mode, otherwise "off" would be the value in autoplay. `)],-1),t(`p`,null,[r[1]||=n(` A slide has a `,-1),r[2]||=t(`i`,null,`group`,-1),r[3]||=n(` role with an aria-label that refers to the `,-1),r[4]||=t(`i`,null,`aria.slideNumber`,-1),r[5]||=n(` property of the `,-1),l(p,{to:`/configuration/#locale`},{default:h(()=>[...r[0]||=[n(`locale`,-1)]]),_:1}),r[6]||=n(` API. Similarly `,-1),r[7]||=t(`i`,null,`aria.slide`,-1),r[8]||=n(` is used as the `,-1),r[9]||=t(`i`,null,`aria-roledescription`,-1),r[10]||=n(` of the item. Inactive slides are hidden from the readers with `,-1),r[11]||=t(`i`,null,`aria-hidden`,-1),r[12]||=n(`. `,-1)]),t(`p`,null,[r[14]||=n(` Next and Previous navigators are button elements with `,-1),r[15]||=t(`i`,null,`aria-label`,-1),r[16]||=n(` attributes referring to the `,-1),r[17]||=t(`i`,null,`aria.prevPageLabel`,-1),r[18]||=n(` and `,-1),r[19]||=t(`i`,null,`aria.nextPageLabel`,-1),r[20]||=n(` properties of the `,-1),l(p,{to:`/configuration/#locale`},{default:h(()=>[...r[13]||=[n(`locale`,-1)]]),_:1}),r[21]||=n(` API by default respectively, you may still use your own aria roles and attributes as any valid attribute is passed to the button elements implicitly by using `,-1),r[22]||=t(`i`,null,`nextButtonProps`,-1),r[23]||=n(` and `,-1),r[24]||=t(`i`,null,`prevButtonProps`,-1),r[25]||=n(`. `,-1)]),t(`p`,null,[r[27]||=n(` Quick navigation elements are button elements with an `,-1),r[28]||=t(`i`,null,`aria-label`,-1),r[29]||=n(` attribute referring to the `,-1),r[30]||=t(`i`,null,`aria.pageLabel`,-1),r[31]||=n(` of the `,-1),l(p,{to:`/configuration/#locale`},{default:h(()=>[...r[26]||=[n(`locale`,-1)]]),_:1}),r[32]||=n(` API. Current page is marked with `,-1),r[33]||=t(`i`,null,`aria-current`,-1),r[34]||=n(`. `,-1)]),r[37]||=t(`h3`,null,`Next/Prev Keyboard Support`,-1),r[38]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus through interactive elements in the carousel.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Activates navigation.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Activates navigation.`)])])])],-1),r[39]||=t(`h3`,null,`Quick Navigation Keyboard Support`,-1),r[40]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus through the active slide link.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Activates the focused slide link.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Activates the focused slide link.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`Moves focus to the next slide link.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`Moves focus to the previous slide link.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Moves focus to the first slide link.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Moves focus to the last slide link.`)])])])],-1)]),_:1},16)}var A=c(O,[[`render`,k]]),j={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],code:{basic:`
<Carousel :value="products" :numVisible="3" :numScroll="3" :responsiveOptions="responsiveOptions">
    <template #item="slotProps">
        <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
            <div class="mb-4">
                <div class="relative mx-auto">
                    <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                </div>
            </div>
            <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
            <div class="flex justify-between items-center">
                <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                <span>
                    <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                    <Button icon="pi pi-shopping-cart" class="ml-2"/>
                </span>
            </div>
        </div>
    </template>
</Carousel>
`,options:`
<template>
    <div class="card">
        <Carousel :value="products" :numVisible="3" :numScroll="3" :responsiveOptions="responsiveOptions">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            responsiveOptions: [
                {
                    breakpoint: '1400px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '1199px',
                    numVisible: 3,
                    numScroll: 1
                },
                {
                    breakpoint: '767px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '575px',
                    numVisible: 1,
                    numScroll: 1
                }
            ]
        };
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data.slice(0, 9)));
    },
    methods: {
        getSeverity(status) {
            switch (status) {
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
        <Carousel :value="products" :numVisible="3" :numScroll="3" :responsiveOptions="responsiveOptions">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data.slice(0, 9)));
})

const products = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
]);

const getSeverity = (status) => {
    switch (status) {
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
...`}}},mounted(){y.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},M={class:`card`},N={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},P={class:`mb-4`},F={class:`relative mx-auto`},I=[`src`,`alt`],L={class:`mb-4 font-medium`},R={class:`flex justify-between items-center`},z={class:`mt-0 font-semibold text-xl`};function B(n,o,c,l,f,p){return d(),e(a,null,[s(_,u(i(n.$attrs)),{default:h(()=>[...o[0]||=[t(`p`,null,`Carousel requires a collection of items as its value along with a template to render each item.`,-1)]]),_:1},16),t(`div`,M,[s(b,{value:f.products,numVisible:3,numScroll:3,responsiveOptions:f.responsiveOptions},{item:h(e=>[t(`div`,N,[t(`div`,P,[t(`div`,F,[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+e.data.image,alt:e.data.name,class:`w-full rounded`},null,8,I),s(x,{value:e.data.inventoryStatus,severity:p.getSeverity(e.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),t(`div`,L,r(e.data.name),1),t(`div`,R,[t(`div`,z,`$`+r(e.data.price),1),t(`span`,null,[s(m,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),s(m,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),s(S,{code:f.code,service:[`ProductService`]},null,8,[`code`])],64)}var V=c(j,[[`render`,B]]),H={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],code:{basic:`
<Carousel :value="products" :numVisible="3" :numScroll="1" :responsiveOptions="responsiveOptions" circular :autoplayInterval="3000">
    <template #item="slotProps">
        <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
            <div class="mb-4">
                <div class="relative mx-auto">
                    <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                </div>
            </div>
            <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
            <div class="flex justify-between items-center">
                <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                <span>
                    <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                    <Button icon="pi pi-shopping-cart" class="ml-2"/>
                </span>
            </div>
        </div>
    </template>
</Carousel>
`,options:`
<template>
    <div class="card">
        <Carousel :value="products" :numVisible="3" :numScroll="1" :responsiveOptions="responsiveOptions" circular :autoplayInterval="3000">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            responsiveOptions: [
                {
                    breakpoint: '1400px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '1199px',
                    numVisible: 3,
                    numScroll: 1
                },
                {
                    breakpoint: '767px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '575px',
                    numVisible: 1,
                    numScroll: 1
                }
            ]
        };
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data.slice(0, 9)));
    },
    methods: {
        getSeverity(status) {
            switch (status) {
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
        <Carousel :value="products" :numVisible="3" :numScroll="1" :responsiveOptions="responsiveOptions" circular :autoplayInterval="3000">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data.slice(0, 9)));
})

const products = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
]);

const getSeverity = (status) => {
    switch (status) {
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
...`}}},mounted(){y.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},U={class:`card`},W={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},G={class:`mb-4`},K={class:`relative mx-auto`},q=[`src`,`alt`],J={class:`mb-4 font-medium`},Y={class:`flex justify-between items-center`},X={class:`mt-0 font-semibold text-xl`};function Z(o,c,l,f,p,g){return d(),e(a,null,[s(_,u(i(o.$attrs)),{default:h(()=>[...c[0]||=[t(`p`,null,[n(`When `),t(`i`,null,`autoplayInterval`),n(` is defined in milliseconds, items are scrolled automatically. In addition, for infinite scrolling `),t(`i`,null,`circular`),n(` property needs to be added which is enabled automatically in auto play mode.`)],-1)]]),_:1},16),t(`div`,U,[s(b,{value:p.products,numVisible:3,numScroll:1,responsiveOptions:p.responsiveOptions,circular:``,autoplayInterval:3e3},{item:h(e=>[t(`div`,W,[t(`div`,G,[t(`div`,K,[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+e.data.image,alt:e.data.name,class:`w-full rounded`},null,8,q),s(x,{value:e.data.inventoryStatus,severity:g.getSeverity(e.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),t(`div`,J,r(e.data.name),1),t(`div`,Y,[t(`div`,X,`$`+r(e.data.price),1),t(`span`,null,[s(m,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),s(m,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),s(S,{code:p.code,service:[`ProductService`]},null,8,[`code`])],64)}var Q=c(H,[[`render`,Z]]),ne={data(){return{code:{basic:`
import Carousel from '@wawjs/vue-prime/carousel';
`}}}};function re(t,n,r,o,c,l){return d(),e(a,null,[s(_,u(i(t.$attrs)),null,16),s(S,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ie=c(ne,[[`render`,re]]),ae={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],code:{basic:`
<Carousel :value="products" :numVisible="3" :numScroll="1" :responsiveOptions="responsiveOptions">
    <template #item="slotProps">
        <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
            <div class="mb-4">
                <div class="relative mx-auto">
                    <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                </div>
            </div>
            <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
            <div class="flex justify-between items-center">
                <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                <span>
                    <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                    <Button icon="pi pi-shopping-cart" class="ml-2"/>
                </span>
            </div>
        </div>
    </template>
</Carousel>
`,options:`
<template>
    <div class="card">
        <Carousel :value="products" :numVisible="3" :numScroll="1" :responsiveOptions="responsiveOptions">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            responsiveOptions: [
                {
                    breakpoint: '1400px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '1199px',
                    numVisible: 3,
                    numScroll: 1
                },
                {
                    breakpoint: '767px',
                    numVisible: 2,
                    numScroll: 1
                },
                {
                    breakpoint: '575px',
                    numVisible: 1,
                    numScroll: 1
                }
            ]
        };
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data.slice(0, 9)));
    },
    methods: {
        getSeverity(status) {
            switch (status) {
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
        <Carousel :value="products" :numVisible="3" :numScroll="1" :responsiveOptions="responsiveOptions">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
        </Carousel>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data.slice(0, 9)));
})

const products = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1400px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '1199px',
        numVisible: 3,
        numScroll: 1
    },
    {
        breakpoint: '767px',
        numVisible: 2,
        numScroll: 1
    },
    {
        breakpoint: '575px',
        numVisible: 1,
        numScroll: 1
    }
]);

const getSeverity = (status) => {
    switch (status) {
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
...`}}},mounted(){y.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},oe={class:`card`},se={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},ce={class:`mb-4`},le={class:`relative mx-auto`},ue=[`src`,`alt`],de={class:`mb-4 font-medium`},fe={class:`flex justify-between items-center`},pe={class:`mt-0 font-semibold text-xl`};function me(o,c,l,f,p,g){return d(),e(a,null,[s(_,u(i(o.$attrs)),{default:h(()=>[...c[0]||=[t(`p`,null,[n(` Carousel supports specific configuration per screen size with the `),t(`i`,null,`responsiveOptions`),n(` property that takes an array of objects where each object defines the max-width `),t(`i`,null,`breakpoint`),n(`, `),t(`i`,null,`numVisible`),n(` for the number of items items per page and `),t(`i`,null,`numScroll`),n(` for number of items to scroll. When `),t(`i`,null,`responsiveOptions`),n(` is defined, the `),t(`i`,null,`numScroll`),n(` and `),t(`i`,null,`numVisible`),n(` properties of the Carousel are used as default when there is breakpoint that applies. `)],-1)]]),_:1},16),t(`div`,oe,[s(b,{value:p.products,numVisible:3,numScroll:1,responsiveOptions:p.responsiveOptions},{item:h(e=>[t(`div`,se,[t(`div`,ce,[t(`div`,le,[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+e.data.image,alt:e.data.name,class:`w-full rounded`},null,8,ue),s(x,{value:e.data.inventoryStatus,severity:g.getSeverity(e.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),t(`div`,de,r(e.data.name),1),t(`div`,fe,[t(`div`,pe,`$`+r(e.data.price),1),t(`span`,null,[s(m,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),s(m,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),s(S,{code:p.code,service:[`ProductService`]},null,8,[`code`])],64)}var he=c(ae,[[`render`,me]]),ge={data(){return{products:null,code:{basic:`
<Carousel :value="products" :numVisible="1" :numScroll="1" orientation="vertical" verticalViewPortHeight="330px" containerClass="flex items-center">
    <template #item="slotProps">
        <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
            <div class="mb-4">
                <div class="relative mx-auto">
                    <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                </div>
            </div>
            <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
            <div class="flex justify-between items-center">
                <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                <span>
                    <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                    <Button icon="pi pi-shopping-cart" class="ml-2"/>
                </span>
            </div>
        </div>
    </template>
</Carousel>
`,options:`
<template>
    <div class="card">
        <Carousel :value="products" :numVisible="1" :numScroll="1" orientation="vertical" verticalViewPortHeight="330px" containerClass="flex items-center">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
        </Carousel>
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
        ProductService.getProductsSmall().then((data) => (this.products = data.slice(0, 9)));
    },
    methods: {
        getSeverity(status) {
            switch (status) {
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
        <Carousel :value="products" :numVisible="1" :numScroll="1" orientation="vertical" verticalViewPortHeight="330px" containerClass="flex items-center">
            <template #item="slotProps">
                <div class="border border-surface-200 dark:border-surface-700 rounded m-2  p-4">
                    <div class="mb-4">
                        <div class="relative mx-auto">
                            <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-full rounded" />
                            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data.inventoryStatus)" class="absolute" style="left:5px; top: 5px"/>
                        </div>
                    </div>
                    <div class="mb-4 font-medium">{{ slotProps.data.name }}</div>
                    <div class="flex justify-between items-center">
                        <div class="mt-0 font-semibold text-xl">\${{ slotProps.data.price }}</div>
                        <span>
                            <Button icon="pi pi-heart" severity="secondary" variant="outlined" />
                            <Button icon="pi pi-shopping-cart" class="ml-2"/>
                        </span>
                    </div>
                </div>
            </template>
                </Carousel>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data.slice(0, 9)));
})

const products = ref();

const getSeverity = (status) => {
    switch (status) {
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
...`}}},mounted(){y.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},_e={class:`card`},ve={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},ye={class:`mb-4`},be={class:`relative mx-auto`},xe=[`src`,`alt`],Se={class:`mb-4 font-medium`},Ce={class:`flex justify-between items-center`},we={class:`mt-0 font-semibold text-xl`};function Te(o,c,l,f,p,g){return d(),e(a,null,[s(_,u(i(o.$attrs)),{default:h(()=>[...c[0]||=[t(`p`,null,[n(`To create a vertical Carousel, `),t(`i`,null,`orientation`),n(` needs to be set to `),t(`i`,null,`vertical`),n(` along with a `),t(`i`,null,`verticalViewPortHeight`),n(`.`)],-1)]]),_:1},16),t(`div`,_e,[s(b,{value:p.products,numVisible:1,numScroll:1,orientation:`vertical`,verticalViewPortHeight:`330px`,containerClass:`flex items-center`},{item:h(e=>[t(`div`,ve,[t(`div`,ye,[t(`div`,be,[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+e.data.image,alt:e.data.name,class:`w-full rounded`},null,8,xe),s(x,{value:e.data.inventoryStatus,severity:g.getSeverity(e.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),t(`div`,Se,r(e.data.name),1),t(`div`,Ce,[t(`div`,we,`$`+r(e.data.price),1),t(`span`,null,[s(m,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),s(m,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`])]),s(S,{code:p.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ee=c(ge,[[`render`,Te]]),De={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],docs:[{data:T(`Carousel`),key:`Carousel`}]}},mounted(){y.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},Oe={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},ke={class:`mb-4`},Ae={class:`relative mx-auto`},je=[`src`,`alt`],Me={class:`mb-4 font-medium`},Ne={class:`flex justify-between items-center`},Pe={class:`mt-0 font-semibold text-xl`};function Fe(e,n,i,a,c,l){return d(),o(E,{docs:c.docs},{default:h(()=>[s(b,{value:c.products,numVisible:1,numScroll:1,responsiveOptions:c.responsiveOptions,class:`!w-3/4 !p-2`},{item:h(e=>[t(`div`,Oe,[t(`div`,ke,[t(`div`,Ae,[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+e.data.image,alt:e.data.name,class:`w-full rounded`},null,8,je),s(x,{value:e.data.inventoryStatus,severity:l.getSeverity(e.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),t(`div`,Me,r(e.data.name),1),t(`div`,Ne,[t(`div`,Pe,`$`+r(e.data.price),1),t(`span`,null,[s(m,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),s(m,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),_:1},8,[`docs`])}var Ie=c(De,[[`render`,Fe]]),Le={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ie},{id:`pt.doc.carousel`,label:`Carousel PT Options`,component:C,data:T(`Carousel`)}]}}},Re={class:`doc-main`};function ze(n,r,i,o,c,l){return d(),e(a,null,[t(`div`,Re,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Carousel Pass Through`)],-1),s(g,{docs:c.docs},null,8,[`docs`])]),s(v,{docs:c.docs},null,8,[`docs`])],64)}var Be=c(Le,[[`render`,ze]]),Ve={};function $(e,r){return d(),o(_,u(i(e.$attrs)),{default:h(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var He=c(Ve,[[`render`,$]]),Ue={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:C,data:ee(`Carousel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:C,data:te(`Carousel`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`carousel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:He}]}]}}},We={class:`doc-main`};function Ge(n,r,i,o,c,l){return d(),e(a,null,[t(`div`,We,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Carousel Theming`)],-1),s(g,{docs:c.docs},null,8,[`docs`])]),s(v,{docs:c.docs},null,8,[`docs`])],64)}var Ke=c(Ue,[[`render`,Ge]]),qe={data(){return{docs:[{id:`import`,label:`Import`,component:ie},{id:`basic`,label:`Basic`,component:V},{id:`circular`,label:`Circular`,component:Q},{id:`responsive`,label:`Responsive`,component:he},{id:`vertical`,label:`Vertical`,component:Ee},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:Be,themingDoc:Ke}}};function Je(e,t,n,r,i,a){return d(),o(w,{title:`Vue Carousel Component`,header:`Carousel`,description:`Carousel is a content slider featuring various customization options.`,componentDocs:i.docs,apiDocs:[`Carousel`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ye=c(qe,[[`render`,Je]]);export{Ye as default};