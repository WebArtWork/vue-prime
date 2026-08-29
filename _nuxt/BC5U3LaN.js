import{Ft as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./BJe5RCUZ.js";import{t as p}from"./Rwb7K7ob.js";import{t as m}from"./Dt72uK-f.js";import{t as h}from"./BDNMzG2s.js";import{t as g}from"#entry";import{n as _,r as v,t as y}from"./YJ0vMrr-.js";import{n as b,t as x}from"./UnDkH7mC.js";import{t as S}from"./DL-XYGXz.js";import{n as C,r as w,t as T}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as E}from"./jygND3Lx.js";var D={};function O(e,t){let o=f,s=v;return r(),i(s,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[35]||=c(`h3`,null,`Screen Reader`,-1),t[36]||=c(`p`,null,[l(` Carousel uses `),c(`i`,null,`region`),l(` role and since any attribute is passed to the main container element, attributes such as `),c(`i`,null,`aria-label`),l(` and `),c(`i`,null,`aria-roledescription`),l(` can be used as well. The slides container has `),c(`i`,null,`aria-live`),l(` attribute set as "polite" if carousel is not in autoplay mode, otherwise "off" would be the value in autoplay. `)],-1),c(`p`,null,[t[1]||=l(` A slide has a `,-1),t[2]||=c(`i`,null,`group`,-1),t[3]||=l(` role with an aria-label that refers to the `,-1),t[4]||=c(`i`,null,`aria.slideNumber`,-1),t[5]||=l(` property of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[0]||=[l(`locale`,-1)]]),_:1}),t[6]||=l(` API. Similarly `,-1),t[7]||=c(`i`,null,`aria.slide`,-1),t[8]||=l(` is used as the `,-1),t[9]||=c(`i`,null,`aria-roledescription`,-1),t[10]||=l(` of the item. Inactive slides are hidden from the readers with `,-1),t[11]||=c(`i`,null,`aria-hidden`,-1),t[12]||=l(`. `,-1)]),c(`p`,null,[t[14]||=l(` Next and Previous navigators are button elements with `,-1),t[15]||=c(`i`,null,`aria-label`,-1),t[16]||=l(` attributes referring to the `,-1),t[17]||=c(`i`,null,`aria.prevPageLabel`,-1),t[18]||=l(` and `,-1),t[19]||=c(`i`,null,`aria.nextPageLabel`,-1),t[20]||=l(` properties of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[13]||=[l(`locale`,-1)]]),_:1}),t[21]||=l(` API by default respectively, you may still use your own aria roles and attributes as any valid attribute is passed to the button elements implicitly by using `,-1),t[22]||=c(`i`,null,`nextButtonProps`,-1),t[23]||=l(` and `,-1),t[24]||=c(`i`,null,`prevButtonProps`,-1),t[25]||=l(`. `,-1)]),c(`p`,null,[t[27]||=l(` Quick navigation elements are button elements with an `,-1),t[28]||=c(`i`,null,`aria-label`,-1),t[29]||=l(` attribute referring to the `,-1),t[30]||=c(`i`,null,`aria.pageLabel`,-1),t[31]||=l(` of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[26]||=[l(`locale`,-1)]]),_:1}),t[32]||=l(` API. Current page is marked with `,-1),t[33]||=c(`i`,null,`aria-current`,-1),t[34]||=l(`. `,-1)]),t[37]||=c(`h3`,null,`Next/Prev Keyboard Support`,-1),t[38]||=c(`div`,{class:`doc-tablewrapper`},[c(`table`,{class:`doc-table`},[c(`thead`,null,[c(`tr`,null,[c(`th`,null,`Key`),c(`th`,null,`Function`)])]),c(`tbody`,null,[c(`tr`,null,[c(`td`,null,[c(`i`,null,`tab`)]),c(`td`,null,`Moves focus through interactive elements in the carousel.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`enter`)]),c(`td`,null,`Activates navigation.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`space`)]),c(`td`,null,`Activates navigation.`)])])])],-1),t[39]||=c(`h3`,null,`Quick Navigation Keyboard Support`,-1),t[40]||=c(`div`,{class:`doc-tablewrapper`},[c(`table`,{class:`doc-table`},[c(`thead`,null,[c(`tr`,null,[c(`th`,null,`Key`),c(`th`,null,`Function`)])]),c(`tbody`,null,[c(`tr`,null,[c(`td`,null,[c(`i`,null,`tab`)]),c(`td`,null,`Moves focus through the active slide link.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`enter`)]),c(`td`,null,`Activates the focused slide link.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`space`)]),c(`td`,null,`Activates the focused slide link.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`right arrow`)]),c(`td`,null,`Moves focus to the next slide link.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`left arrow`)]),c(`td`,null,`Moves focus to the previous slide link.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`home`)]),c(`td`,null,`Moves focus to the first slide link.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`end`)]),c(`td`,null,`Moves focus to the last slide link.`)])])])],-1)]),_:1},16)}var k=h(D,[[`render`,O]]),A={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],code:{basic:`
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
...`}}},mounted(){E.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},j={class:`card`},M={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},N={class:`mb-4`},P={class:`relative mx-auto`},F=[`src`,`alt`],I={class:`mb-4 font-medium`},L={class:`flex justify-between items-center`},R={class:`mt-0 font-semibold text-xl`};function z(i,a,l,f,h,_){let y=v,b=m,x=g,C=p,w=S;return r(),o(s,null,[d(y,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,`Carousel requires a collection of items as its value along with a template to render each item.`,-1)]]),_:1},16),c(`div`,j,[d(C,{value:h.products,numVisible:3,numScroll:3,responsiveOptions:h.responsiveOptions},{item:n(t=>[c(`div`,M,[c(`div`,N,[c(`div`,P,[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+t.data.image,alt:t.data.name,class:`w-full rounded`},null,8,F),d(b,{value:t.data.inventoryStatus,severity:_.getSeverity(t.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),c(`div`,I,e(t.data.name),1),c(`div`,L,[c(`div`,R,`$`+e(t.data.price),1),c(`span`,null,[d(x,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),d(x,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),d(w,{code:h.code,service:[`ProductService`]},null,8,[`code`])],64)}var B=h(A,[[`render`,z]]),V={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],code:{basic:`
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
...`}}},mounted(){E.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},H={class:`card`},U={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},W={class:`mb-4`},G={class:`relative mx-auto`},K=[`src`,`alt`],q={class:`mb-4 font-medium`},J={class:`flex justify-between items-center`},Y={class:`mt-0 font-semibold text-xl`};function X(i,a,f,h,_,y){let b=v,x=m,C=g,w=p,T=S;return r(),o(s,null,[d(b,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`When `),c(`i`,null,`autoplayInterval`),l(` is defined in milliseconds, items are scrolled automatically. In addition, for infinite scrolling `),c(`i`,null,`circular`),l(` property needs to be added which is enabled automatically in auto play mode.`)],-1)]]),_:1},16),c(`div`,H,[d(w,{value:_.products,numVisible:3,numScroll:1,responsiveOptions:_.responsiveOptions,circular:``,autoplayInterval:3e3},{item:n(t=>[c(`div`,U,[c(`div`,W,[c(`div`,G,[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+t.data.image,alt:t.data.name,class:`w-full rounded`},null,8,K),d(x,{value:t.data.inventoryStatus,severity:y.getSeverity(t.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),c(`div`,q,e(t.data.name),1),c(`div`,J,[c(`div`,Y,`$`+e(t.data.price),1),c(`span`,null,[d(C,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),d(C,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),d(T,{code:_.code,service:[`ProductService`]},null,8,[`code`])],64)}var Z=h(V,[[`render`,X]]),Q={data(){return{code:{basic:`
import Carousel from '@wawjs/vue-prime/carousel';
`}}}};function ne(e,n,i,a,c,l){let f=v,p=S;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var re=h(Q,[[`render`,ne]]),ie={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],code:{basic:`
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
...`}}},mounted(){E.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},ae={class:`card`},oe={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},se={class:`mb-4`},ce={class:`relative mx-auto`},le=[`src`,`alt`],ue={class:`mb-4 font-medium`},de={class:`flex justify-between items-center`},fe={class:`mt-0 font-semibold text-xl`};function pe(i,a,f,h,_,y){let b=v,x=m,C=g,w=p,T=S;return r(),o(s,null,[d(b,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Carousel supports specific configuration per screen size with the `),c(`i`,null,`responsiveOptions`),l(` property that takes an array of objects where each object defines the max-width `),c(`i`,null,`breakpoint`),l(`, `),c(`i`,null,`numVisible`),l(` for the number of items items per page and `),c(`i`,null,`numScroll`),l(` for number of items to scroll. When `),c(`i`,null,`responsiveOptions`),l(` is defined, the `),c(`i`,null,`numScroll`),l(` and `),c(`i`,null,`numVisible`),l(` properties of the Carousel are used as default when there is breakpoint that applies. `)],-1)]]),_:1},16),c(`div`,ae,[d(w,{value:_.products,numVisible:3,numScroll:1,responsiveOptions:_.responsiveOptions},{item:n(t=>[c(`div`,oe,[c(`div`,se,[c(`div`,ce,[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+t.data.image,alt:t.data.name,class:`w-full rounded`},null,8,le),d(x,{value:t.data.inventoryStatus,severity:y.getSeverity(t.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),c(`div`,ue,e(t.data.name),1),c(`div`,de,[c(`div`,fe,`$`+e(t.data.price),1),c(`span`,null,[d(C,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),d(C,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),d(T,{code:_.code,service:[`ProductService`]},null,8,[`code`])],64)}var me=h(ie,[[`render`,pe]]),he={data(){return{products:null,code:{basic:`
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
...`}}},mounted(){E.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},ge={class:`card`},_e={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},ve={class:`mb-4`},ye={class:`relative mx-auto`},be=[`src`,`alt`],xe={class:`mb-4 font-medium`},Se={class:`flex justify-between items-center`},Ce={class:`mt-0 font-semibold text-xl`};function we(i,a,f,h,_,y){let b=v,x=m,C=g,w=p,T=S;return r(),o(s,null,[d(b,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`To create a vertical Carousel, `),c(`i`,null,`orientation`),l(` needs to be set to `),c(`i`,null,`vertical`),l(` along with a `),c(`i`,null,`verticalViewPortHeight`),l(`.`)],-1)]]),_:1},16),c(`div`,ge,[d(w,{value:_.products,numVisible:1,numScroll:1,orientation:`vertical`,verticalViewPortHeight:`330px`,containerClass:`flex items-center`},{item:n(t=>[c(`div`,_e,[c(`div`,ve,[c(`div`,ye,[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+t.data.image,alt:t.data.name,class:`w-full rounded`},null,8,be),d(x,{value:t.data.inventoryStatus,severity:y.getSeverity(t.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),c(`div`,xe,e(t.data.name),1),c(`div`,Se,[c(`div`,Ce,`$`+e(t.data.price),1),c(`span`,null,[d(C,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),d(C,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`])]),d(T,{code:_.code,service:[`ProductService`]},null,8,[`code`])],64)}var Te=h(he,[[`render`,we]]),Ee={data(){return{products:null,responsiveOptions:[{breakpoint:`1400px`,numVisible:2,numScroll:1},{breakpoint:`1199px`,numVisible:3,numScroll:1},{breakpoint:`767px`,numVisible:2,numScroll:1},{breakpoint:`575px`,numVisible:1,numScroll:1}],docs:[{data:T(`Carousel`),key:`Carousel`}]}},mounted(){E.getProductsSmall().then(e=>this.products=e.slice(0,9))},methods:{getSeverity(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},De={class:`border border-surface-200 dark:border-surface-700 rounded m-2 p-4`},Oe={class:`mb-4`},ke={class:`relative mx-auto`},Ae=[`src`,`alt`],je={class:`mb-4 font-medium`},Me={class:`flex justify-between items-center`},Ne={class:`mt-0 font-semibold text-xl`};function Pe(t,a,o,s,l,u){let f=m,h=g,_=p,v=ee;return r(),i(v,{docs:l.docs},{default:n(()=>[d(_,{value:l.products,numVisible:1,numScroll:1,responsiveOptions:l.responsiveOptions,class:`!w-3/4 !p-2`},{item:n(t=>[c(`div`,De,[c(`div`,Oe,[c(`div`,ke,[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+t.data.image,alt:t.data.name,class:`w-full rounded`},null,8,Ae),d(f,{value:t.data.inventoryStatus,severity:u.getSeverity(t.data.inventoryStatus),class:`absolute`,style:{left:`5px`,top:`5px`}},null,8,[`value`,`severity`])])]),c(`div`,je,e(t.data.name),1),c(`div`,Me,[c(`div`,Ne,`$`+e(t.data.price),1),c(`span`,null,[d(h,{icon:`pi pi-heart`,severity:`secondary`,variant:`outlined`}),d(h,{icon:`pi pi-shopping-cart`,class:`ml-2`})])])])]),_:1},8,[`value`,`responsiveOptions`])]),_:1},8,[`docs`])}var $=h(Ee,[[`render`,Pe]]),Fe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.carousel`,label:`Carousel PT Options`,component:b,data:T(`Carousel`)}]}}},Ie={class:`doc-main`};function Le(e,t,n,i,a,l){let u=_,f=y;return r(),o(s,null,[c(`div`,Ie,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Carousel Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var Re=h(Fe,[[`render`,Le]]),ze={};function Be(e,a){let o=v;return r(),i(o,t(u(e.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ve=h(ze,[[`render`,Be]]),He={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:C(`Carousel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:w(`Carousel`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`carousel`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ve}]}]}}},Ue={class:`doc-main`};function We(e,t,n,i,a,l){let u=_,f=y;return r(),o(s,null,[c(`div`,Ue,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Carousel Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var Ge=h(He,[[`render`,We]]),Ke={data(){return{docs:[{id:`import`,label:`Import`,component:re},{id:`basic`,label:`Basic`,component:B},{id:`circular`,label:`Circular`,component:Z},{id:`responsive`,label:`Responsive`,component:me},{id:`vertical`,label:`Vertical`,component:Te},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:Re,themingDoc:Ge}}};function qe(e,t,n,a,o,s){let c=x;return r(),i(c,{title:`Vue Carousel Component`,header:`Carousel`,description:`Carousel is a content slider featuring various customization options.`,componentDocs:o.docs,apiDocs:[`Carousel`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Je=h(Ke,[[`render`,qe]]);export{Je as default};