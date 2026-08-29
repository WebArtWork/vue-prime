import{B as e,Ft as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./UcwnQ40W.js";import{t as h}from"./C3Y5lzc5.js";import{t as g}from"./Bu2I9Izl.js";import{t as _}from"./DG3DVdws.js";import{t as v}from"./Dt72uK-f.js";import{t as y}from"./BDNMzG2s.js";import{t as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as te}from"./jygND3Lx.js";import{n as j}from"./tYVVEY5M.js";import{t as M}from"./COPLkww4.js";var N={};function P(e,t){let n=S;return i(),a(n,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[...t[0]||=[u(`h3`,null,`Screen Reader`,-1),u(`p`,null,[d(` Popover component uses `),u(`i`,null,`dialog`),d(` role and since any attribute is passed to the root element you may define attributes like `),u(`i`,null,`aria-label`),d(` or `),u(`i`,null,`aria-labelledby`),d(` to describe the popup contents. In addition `),u(`i`,null,`aria-modal`),d(` is added since focus is kept within the popup. `)],-1),u(`p`,null,[d(`Popover adds `),u(`i`,null,`aria-expanded`),d(` state attribute and `),u(`i`,null,`aria-controls`),d(` to the trigger so that the relation between the trigger and the popup is defined.`)],-1),u(`h3`,null,`Popover Keyboard Support`,-1),u(`p`,null,[d(`When the popup gets opened, the first focusable element receives the focus and this can be customized by adding `),u(`i`,null,`autofocus`),d(` to an element within the popup.`)],-1),u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next the focusable element within the popup.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the previous the focusable element within the popup.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup and moves focus to the trigger.`)])])])],-1)]]),_:1},16)}var F=y(N,[[`render`,P]]),I={data(){return{members:[{name:`Amy Elsner`,image:`amyelsner.png`,email:`amy@email.com`,role:`Owner`},{name:`Bernardo Dominic`,image:`bernardodominic.png`,email:`bernardo@email.com`,role:`Editor`},{name:`Ioni Bowcher`,image:`ionibowcher.png`,email:`ioni@email.com`,role:`Viewer`}],code:{basic:`
<Button type="button" icon="pi pi-share-alt" label="Share" @click="toggle" />

<Popover ref="op">
    <div class="flex flex-col gap-4 w-[25rem]">
        <div>
            <span class="font-medium block mb-2">Share this document</span>
            <InputGroup>
                <InputText value="https://webartwork.github.io/vue-prime/12323ff26t2g243g423g234gg52hy25XADXAG3" readonly class="w-[25rem]"></InputText>
                <InputGroupAddon>
                    <i class="pi pi-copy"></i>
                </InputGroupAddon>
            </InputGroup>
        </div>
        <div>
            <span class="font-medium block mb-2">Invite Member</span>
            <InputGroup>
                <InputText disabled />
                <Button label="Invite" icon="pi pi-users"></Button>
            </InputGroup>
        </div>
        <div>
            <span class="font-medium block mb-2">Team Members</span>
            <ul class="list-none p-0 m-0 flex flex-col gap-4">
                <li v-for="member in members" :key="member.name" class="flex items-center gap-2">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${member.image}\`" style="width: 32px" />
                    <div>
                        <span class="font-medium">{{ member.name }}</span>
                        <div class="text-sm text-surface-500 dark:text-surface-400">{{ member.email }}</div>
                    </div>
                    <div class="flex items-center gap-2 text-surface-500 dark:text-surface-400 ml-auto text-sm">
                        <span>{{ member.role }}</span>
                        <i class="pi pi-angle-down"></i>
                    </div>
                </li>
            </ul>
        </div>
    </div>
</Popover>
`,options:`
<template>
    <div class="card flex justify-center">
        <Button type="button" icon="pi pi-share-alt" label="Share" @click="toggle" />

        <Popover ref="op">
            <div class="flex flex-col gap-4 w-[25rem]">
                <div>
                    <span class="font-medium block mb-2">Share this document</span>
                    <InputGroup>
                        <InputText value="https://webartwork.github.io/vue-prime/12323ff26t2g243g423g234gg52hy25XADXAG3" readonly class="w-[25rem]"></InputText>
                        <InputGroupAddon>
                            <i class="pi pi-copy"></i>
                        </InputGroupAddon>
                    </InputGroup>
                </div>
                <div>
                    <span class="font-medium block mb-2">Invite Member</span>
                    <InputGroup>
                        <InputText disabled />
                        <Button label="Invite" icon="pi pi-users"></Button>
                    </InputGroup>
                </div>
                <div>
                    <span class="font-medium block mb-2">Team Members</span>
                    <ul class="list-none p-0 m-0 flex flex-col gap-4">
                        <li v-for="member in members" :key="member.name" class="flex items-center gap-2">
                            <img :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${member.image}\`" style="width: 32px" />
                            <div>
                                <span class="font-medium">{{ member.name }}</span>
                                <div class="text-sm text-surface-500 dark:text-surface-400">{{ member.email }}</div>
                            </div>
                            <div class="flex items-center gap-2 text-surface-500 dark:text-surface-400 ml-auto text-sm">
                                <span>{{ member.role }}</span>
                                <i class="pi pi-angle-down"></i>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </Popover>
    </div>
</template>

<script>
export default {
    data() {
        return {
            members: [
                { name: 'Amy Elsner', image: 'amyelsner.png', email: 'amy@email.com', role: 'Owner' },
                { name: 'Bernardo Dominic', image: 'bernardodominic.png', email: 'bernardo@email.com', role: 'Editor' },
                { name: 'Ioni Bowcher', image: 'ionibowcher.png', email: 'ioni@email.com', role: 'Viewer' }
            ]
        }
    },
    methods: {
        toggle(event) {
            this.$refs.op.toggle(event);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button type="button" icon="pi pi-share-alt" label="Share" @click="toggle" />

        <Popover ref="op">
            <div class="flex flex-col gap-4 w-[25rem]">
                <div>
                    <span class="font-medium block mb-2">Share this document</span>
                    <InputGroup>
                        <InputText value="https://webartwork.github.io/vue-prime/12323ff26t2g243g423g234gg52hy25XADXAG3" readonly class="w-[25rem]"></InputText>
                        <InputGroupAddon>
                            <i class="pi pi-copy"></i>
                        </InputGroupAddon>
                    </InputGroup>
                </div>
                <div>
                    <span class="font-medium block mb-2">Invite Member</span>
                    <InputGroup>
                        <InputText disabled />
                        <Button label="Invite" icon="pi pi-users"></Button>
                    </InputGroup>
                </div>
                <div>
                    <span class="font-medium block mb-2">Team Members</span>
                    <ul class="list-none p-0 m-0 flex flex-col gap-4">
                        <li v-for="member in members" :key="member.name" class="flex items-center gap-2">
                            <img :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${member.image}\`" style="width: 32px" />
                            <div>
                                <span class="font-medium">{{ member.name }}</span>
                                <div class="text-sm text-surface-500 dark:text-surface-400">{{ member.email }}</div>
                            </div>
                            <div class="flex items-center gap-2 text-surface-500 dark:text-surface-400 ml-auto text-sm">
                                <span>{{ member.role }}</span>
                                <i class="pi pi-angle-down"></i>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </Popover>
    </div>
</template>

<script setup>
import { ref } from "vue";

const op = ref();
const members = ref([
    { name: 'Amy Elsner', image: 'amyelsner.png', email: 'amy@email.com', role: 'Owner' },
    { name: 'Bernardo Dominic', image: 'bernardodominic.png', email: 'bernardo@email.com', role: 'Editor' },
    { name: 'Ioni Bowcher', image: 'ionibowcher.png', email: 'ioni@email.com', role: 'Viewer' }
]);

const toggle = (event) => {
    op.value.toggle(event);
}
<\/script>
`}}},methods:{toggle(e){this.$refs.op.toggle(e)}}},L={class:`card flex justify-center`},R={class:`flex flex-col gap-4 w-[25rem]`},z={class:`list-none p-0 m-0 flex flex-col gap-4`},B=[`src`],V={class:`font-medium`},H={class:`text-sm text-surface-500 dark:text-surface-400`},U={class:`flex items-center gap-2 text-surface-500 dark:text-surface-400 ml-auto text-sm`};function W(a,o,s,m,v,y){let x=S,C=b,w=g,T=M,D=h,O=_,k=E;return i(),c(l,null,[p(x,n(f(a.$attrs)),{default:r(()=>[...o[0]||=[u(`p`,null,[d(`Popover is accessed via its ref and visibility is controlled using `),u(`i`,null,`toggle`),d(`, `),u(`i`,null,`show`),d(` and `),u(`i`,null,`hide`),d(` functions with an event of the target.`)],-1)]]),_:1},16),u(`div`,L,[p(C,{type:`button`,icon:`pi pi-share-alt`,label:`Share`,onClick:y.toggle},null,8,[`onClick`]),p(O,{ref:`op`},{default:r(()=>[u(`div`,R,[u(`div`,null,[o[2]||=u(`span`,{class:`font-medium block mb-2`},`Share this document`,-1),p(D,null,{default:r(()=>[p(w,{value:`https://webartwork.github.io/vue-prime/12323ff26t2g243g423g234gg52hy25XADXAG3`,readonly:``,class:`w-[25rem]`}),p(T,null,{default:r(()=>[...o[1]||=[u(`i`,{class:`pi pi-copy`},null,-1)]]),_:1})]),_:1})]),u(`div`,null,[o[3]||=u(`span`,{class:`font-medium block mb-2`},`Invite Member`,-1),p(D,null,{default:r(()=>[p(w,{disabled:``}),p(C,{label:`Invite`,icon:`pi pi-users`})]),_:1})]),u(`div`,null,[o[5]||=u(`span`,{class:`font-medium block mb-2`},`Team Members`,-1),u(`ul`,z,[(i(!0),c(l,null,e(v.members,e=>(i(),c(`li`,{key:e.name,class:`flex items-center gap-2`},[u(`img`,{src:`https://primefaces.org/cdn/primevue/images/avatar/${e.image}`,style:{width:`32px`}},null,8,B),u(`div`,null,[u(`span`,V,t(e.name),1),u(`div`,H,t(e.email),1)]),u(`div`,U,[u(`span`,null,t(e.role),1),o[4]||=u(`i`,{class:`pi pi-angle-down`},null,-1)])]))),128))])])])]),_:1},512)]),p(k,{code:v.code},null,8,[`code`])],64)}var G=y(I,[[`render`,W]]),K={data(){return{products:null,selectedProduct:null,code:{basic:`
<DataTable :value="products" :rows="5" paginator tableStyle="min-width: 50rem">
    <Column field="id" header="Id" class="w-1/6"></Column>
    <Column field="code" header="Code" class="w-1/6"></Column>
    <Column field="name" header="Name" class="w-1/6" bodyClass="whitespace-nowrap"></Column>
    <Column field="price" header="Price" sortable class="w-1/6">
        <template #body="slotProps"> $ {{ slotProps.data.price }} </template>
    </Column>
    <Column header="Image" class="w-1/6">
        <template #body="slotProps">
            <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="w-16 shadow-sm" />
        </template>
    </Column>
    <Column header="Details" class="w-1/6">
        <template #body="slotProps">
            <Button type="button" @click="displayProduct($event, slotProps.data)" icon="pi pi-search" severity="secondary" rounded></Button>
        </template>
    </Column>
</DataTable>

<Popover ref="op">
    <div v-if="selectedProduct" class="rounded flex flex-col">
        <div class="flex justify-center rounded">
            <div class="relative mx-auto">
                <img class="rounded w-44 sm:w-64" :src="\`https://primefaces.org/cdn/primevue/images/product/\${selectedProduct.image}\`" :alt="selectedProduct.name" />
                <Tag :value="selectedProduct.inventoryStatus" :severity="getSeverity(selectedProduct)" class="absolute dark:!bg-surface-900" style="left: 4px; top: 4px"></Tag>
            </div>
        </div>
        <div class="pt-4">
            <div class="flex flex-row justify-between items-start gap-2 mb-4">
                <div>
                    <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ selectedProduct.category }}</span>
                    <div class="text-lg font-medium mt-1">{{ selectedProduct.name }}</div>
                </div>
                <div class="bg-surface-100 p-1" style="border-radius: 30px">
                    <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                        <span class="text-surface-900 font-medium text-sm">{{ selectedProduct.rating }}</span>
                        <i class="pi pi-star-fill text-yellow-500"></i>
                    </div>
                </div>
            </div>
            <div class="flex gap-2">
                <Button icon="pi pi-shopping-cart" :label="\`Buy Now | \\$\${selectedProduct.price}\`" :disabled="selectedProduct.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto whitespace-nowrap" @click="hidePopover"></Button>
                <Button icon="pi pi-heart" variant="outlined" @click="hidePopover"></Button>
            </div>
        </div>
    </div>
</Popover>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" :rows="5" paginator tableStyle="min-width: 50rem">
            <Column field="id" header="Id" class="w-1/6"></Column>
            <Column field="code" header="Code" class="w-1/6"></Column>
            <Column field="name" header="Name" class="w-1/6" bodyClass="whitespace-nowrap"></Column>
            <Column field="price" header="Price" sortable class="w-1/6">
                <template #body="slotProps"> $ {{ slotProps.data.price }} </template>
            </Column>
            <Column header="Image" class="w-1/6">
                <template #body="slotProps">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="w-16 shadow-sm" />
                </template>
            </Column>
            <Column header="Details" class="w-1/6">
                <template #body="slotProps">
                    <Button type="button" @click="displayProduct($event, slotProps.data)" icon="pi pi-search" severity="secondary" rounded></Button>
                </template>
            </Column>
        </DataTable>

        <Popover ref="op">
            <div v-if="selectedProduct" class="rounded flex flex-col">
                <div class="flex justify-center rounded">
                    <div class="relative mx-auto">
                        <img class="rounded w-44 sm:w-64" :src="\`https://primefaces.org/cdn/primevue/images/product/\${selectedProduct.image}\`" :alt="selectedProduct.name" />
                        <Tag :value="selectedProduct.inventoryStatus" :severity="getSeverity(selectedProduct)" class="absolute dark:!bg-surface-900" style="left: 4px; top: 4px"></Tag>
                    </div>
                </div>
                <div class="pt-4">
                    <div class="flex flex-row justify-between items-start gap-2 mb-4">
                        <div>
                            <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ selectedProduct.category }}</span>
                            <div class="text-lg font-medium mt-1">{{ selectedProduct.name }}</div>
                        </div>
                        <div class="bg-surface-100 p-1" style="border-radius: 30px">
                            <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                <span class="text-surface-900 font-medium text-sm">{{ selectedProduct.rating }}</span>
                                <i class="pi pi-star-fill text-yellow-500"></i>
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <Button icon="pi pi-shopping-cart" :label="\`Buy Now | \\$\${selectedProduct.price}\`" :disabled="selectedProduct.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto whitespace-nowrap" @click="hidePopover"></Button>
                        <Button icon="pi pi-heart" variant="outlined" @click="hidePopover"></Button>
                    </div>
                </div>
            </div>
        </Popover>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            selectedProduct: null
        };
    },
    mounted() {
        ProductService.getProductsSmall().then((data) => (this.products = data));
    },
    methods: {
        displayProduct(event, product) {
            this.$refs.op.hide();

            if (this.selectedProduct?.id === product.id) {
                this.selectedProduct = null;
            } else {
                this.selectedProduct = product;

                this.$nextTick(() => {
                    this.$refs.op.show(event);
                });
            }
        },
        hidePopover() {
            this.$refs.op.hide();
        },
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
        <DataTable :value="products" :rows="5" paginator tableStyle="min-width: 50rem">
            <Column field="id" header="Id" class="w-1/6"></Column>
            <Column field="code" header="Code" class="w-1/6"></Column>
            <Column field="name" header="Name" class="w-1/6" bodyClass="whitespace-nowrap"></Column>
            <Column field="price" header="Price" sortable class="w-1/6">
                <template #body="slotProps"> $ {{ slotProps.data.price }} </template>
            </Column>
            <Column header="Image" class="w-1/6">
                <template #body="slotProps">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="w-16 shadow-sm" />
                </template>
            </Column>
            <Column header="Details" class="w-1/6">
                <template #body="slotProps">
                    <Button type="button" @click="displayProduct($event, slotProps.data)" icon="pi pi-search" severity="secondary" rounded></Button>
                </template>
            </Column>
        </DataTable>

        <Popover ref="op">
            <div v-if="selectedProduct" class="rounded flex flex-col">
                <div class="flex justify-center rounded">
                    <div class="relative mx-auto">
                        <img class="rounded w-44 sm:w-64" :src="\`https://primefaces.org/cdn/primevue/images/product/\${selectedProduct.image}\`" :alt="selectedProduct.name" />
                        <Tag :value="selectedProduct.inventoryStatus" :severity="getSeverity(selectedProduct)" class="absolute dark:!bg-surface-900" style="left: 4px; top: 4px"></Tag>
                    </div>
                </div>
                <div class="pt-4">
                    <div class="flex flex-row justify-between items-start gap-2 mb-4">
                        <div>
                            <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{ selectedProduct.category }}</span>
                            <div class="text-lg font-medium mt-1">{{ selectedProduct.name }}</div>
                        </div>
                        <div class="bg-surface-100 p-1" style="border-radius: 30px">
                            <div class="bg-surface-0 flex items-center gap-2 justify-center py-1 px-2" style="border-radius: 30px; box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.04), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)">
                                <span class="text-surface-900 font-medium text-sm">{{ selectedProduct.rating }}</span>
                                <i class="pi pi-star-fill text-yellow-500"></i>
                            </div>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <Button icon="pi pi-shopping-cart" :label="\`Buy Now | \\$\${selectedProduct.price}\`" :disabled="selectedProduct.inventoryStatus === 'OUTOFSTOCK'" class="flex-auto whitespace-nowrap" @click="hidePopover"></Button>
                        <Button icon="pi pi-heart" variant="outlined" @click="hidePopover"></Button>
                    </div>
                </div>
            </div>
        </Popover>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { useToast } from "@wawjs/vue-prime/usetoast";
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (products.value = data));
});

const op = ref();
const products = ref();
const selectedProduct = ref();

const displayProduct = (event, product) => {
    op.value.hide();

    if (selectedProduct.value?.id === product.id) {
        selectedProduct.value = null;
    } else {
        selectedProduct.value = product;

        nextTick(() => {
            op.value.show(event);
        });
    }
}

const hidePopover = () => {
    op.value.hide();
}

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
    image: '/bamboo-watch.jpg',
    price: 65,
    category: 'Accessories',
    quantity: 24,
    inventoryStatus: 'INSTOCK',
    rating: 5
},
...
        `}}},mounted(){te.getProductsSmall().then(e=>this.products=e)},methods:{displayProduct(e,t){this.$refs.op.hide(),this.selectedProduct?.id===t.id?this.selectedProduct=null:(this.selectedProduct=t,this.$nextTick(()=>{this.$refs.op.show(e)}))},hidePopover(){this.$refs.op.hide()},getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},q={class:`card`},J=[`src`,`alt`],Y={key:0,class:`rounded flex flex-col`},X={class:`flex justify-center rounded`},Z={class:`relative mx-auto`},Q=[`src`,`alt`],ne={class:`pt-4`},re={class:`flex flex-row justify-between items-start gap-2 mb-4`},ie={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},ae={class:`text-lg font-medium mt-1`},oe={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},se={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                        0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},ce={class:`text-surface-900 font-medium text-sm`},le={class:`flex gap-2`};function ue(e,a,s,h,g,y){let x=S,C=j,w=b,T=m,D=v,O=_,k=E;return i(),c(l,null,[p(x,n(f(e.$attrs)),{default:r(()=>[...a[0]||=[u(`p`,null,`Place the Popover outside of the data iteration components to avoid rendering it multiple times.`,-1)]]),_:1},16),u(`div`,q,[p(T,{value:g.products,rows:5,paginator:``,tableStyle:`min-width: 50rem`},{default:r(()=>[p(C,{field:`id`,header:`Id`,class:`w-1/6`}),p(C,{field:`code`,header:`Code`,class:`w-1/6`}),p(C,{field:`name`,header:`Name`,class:`w-1/6`,bodyClass:`whitespace-nowrap`}),p(C,{field:`price`,header:`Price`,sortable:``,class:`w-1/6`},{body:r(e=>[d(` $ `+t(e.data.price),1)]),_:1}),p(C,{header:`Image`,class:`w-1/6`},{body:r(e=>[u(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`w-16 shadow-sm`},null,8,J)]),_:1}),p(C,{header:`Details`,class:`w-1/6`},{body:r(e=>[p(w,{type:`button`,onClick:t=>y.displayProduct(t,e.data),icon:`pi pi-search`,severity:`secondary`,rounded:``},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`]),p(O,{ref:`op`},{default:r(()=>[g.selectedProduct?(i(),c(`div`,Y,[u(`div`,X,[u(`div`,Z,[u(`img`,{class:`rounded w-44 sm:w-64`,src:`https://primefaces.org/cdn/primevue/images/product/${g.selectedProduct.image}`,alt:g.selectedProduct.name},null,8,Q),p(D,{value:g.selectedProduct.inventoryStatus,severity:y.getSeverity(g.selectedProduct),class:`absolute dark:!bg-surface-900`,style:{left:`4px`,top:`4px`}},null,8,[`value`,`severity`])])]),u(`div`,ne,[u(`div`,re,[u(`div`,null,[u(`span`,ie,t(g.selectedProduct.category),1),u(`div`,ae,t(g.selectedProduct.name),1)]),u(`div`,oe,[u(`div`,se,[u(`span`,ce,t(g.selectedProduct.rating),1),a[1]||=u(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),u(`div`,le,[p(w,{icon:`pi pi-shopping-cart`,label:`Buy Now | \$${g.selectedProduct.price}`,disabled:g.selectedProduct.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto whitespace-nowrap`,onClick:y.hidePopover},null,8,[`label`,`disabled`,`onClick`]),p(w,{icon:`pi pi-heart`,variant:`outlined`,onClick:y.hidePopover},null,8,[`onClick`])])])])):o(``,!0)]),_:1},512)]),p(k,{code:g.code,service:[`ProductService`]},null,8,[`code`])],64)}var de=y(K,[[`render`,ue]]),fe={data(){return{code:{basic:`
import Popover from '@wawjs/vue-prime/popover';
`}}}};function pe(e,t,r,a,o,s){let u=S,d=E;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var me=y(fe,[[`render`,pe]]),he={data(){return{members:[{name:`Amy Elsner`,image:`amyelsner.png`,email:`amy@email.com`,role:`Owner`},{name:`Bernardo Dominic`,image:`bernardodominic.png`,email:`bernardo@email.com`,role:`Editor`},{name:`Ioni Bowcher`,image:`ionibowcher.png`,email:`ioni@email.com`,role:`Viewer`}],docs:[{data:k(`Popover`),key:`Popover`}]}},methods:{toggle(e){this.$refs.op.show(e)}}},ge={class:`flex flex-col gap-4 w-[25rem]`},_e={class:`list-none p-0 m-0 flex flex-col gap-4`},ve=[`src`],ye={class:`font-medium`},be={class:`text-sm text-surface-500 dark:text-surface-400`},xe={class:`flex items-center gap-2 text-surface-500 dark:text-surface-400 ml-auto text-sm`};function Se(n,o,s,d,f,m){let v=b,y=g,x=M,S=h,C=_,w=A;return i(),a(w,{docs:f.docs},{default:r(()=>[p(v,{ref:`btn`,type:`button`,icon:`pi pi-share-alt`,label:`Share`,onClick:m.toggle},null,8,[`onClick`]),p(C,{ref:`op`,appendTo:`self`},{default:r(()=>[u(`div`,ge,[u(`div`,null,[o[1]||=u(`span`,{class:`font-medium block mb-2`},`Share this document`,-1),p(S,null,{default:r(()=>[p(y,{value:`https://webartwork.github.io/vue-prime/12323ff26t2g243g423g234gg52hy25XADXAG3`,readonly:``,class:`w-[25rem]`}),p(x,null,{default:r(()=>[...o[0]||=[u(`i`,{class:`pi pi-copy`},null,-1)]]),_:1})]),_:1})]),u(`div`,null,[o[2]||=u(`span`,{class:`font-medium block mb-2`},`Invite Member`,-1),p(S,null,{default:r(()=>[p(y,{disabled:``}),p(v,{label:`Invite`,icon:`pi pi-users`})]),_:1})]),u(`div`,null,[o[4]||=u(`span`,{class:`font-medium block mb-2`},`Team Members`,-1),u(`ul`,_e,[(i(!0),c(l,null,e(f.members,e=>(i(),c(`li`,{key:e.name,class:`flex items-center gap-2`},[u(`img`,{src:`https://primefaces.org/cdn/primevue/images/avatar/${e.image}`,style:{width:`32px`}},null,8,ve),u(`div`,null,[u(`span`,ye,t(e.name),1),u(`div`,be,t(e.email),1)]),u(`div`,xe,[u(`span`,null,t(e.role),1),o[3]||=u(`i`,{class:`pi pi-angle-down`},null,-1)])]))),128))])])])]),_:1},512)]),_:1},8,[`docs`])}var Ce=y(he,[[`render`,Se]]),we={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ce},{id:`pt.doc.popover`,label:`Popover PT Options`,component:w,data:k(`Popover`)}]}}},Te={class:`doc-main`};function Ee(e,t,n,r,a,o){let s=x,d=C;return i(),c(l,null,[u(`div`,Te,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Popover Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var De=y(we,[[`render`,Ee]]),Oe={data(){return{selectedMember:null,members:[{name:`Amy Elsner`,image:`amyelsner.png`,email:`amy@email.com`,role:`Owner`},{name:`Bernardo Dominic`,image:`bernardodominic.png`,email:`bernardo@email.com`,role:`Editor`},{name:`Ioni Bowcher`,image:`ionibowcher.png`,email:`ioni@email.com`,role:`Viewer`}],code:{basic:`
<Button type="button" :label="selectedMember ? selectedMember.name : 'Select Member'" @click="toggle" class="min-w-48" />

<Popover ref="op">
    <div class="flex flex-col gap-4">
        <div>
            <span class="font-medium block mb-2">Team Members</span>
            <ul class="list-none p-0 m-0 flex flex-col">
                <li v-for="member in members" :key="member.name" class="flex items-center gap-2 px-2 py-3 hover:bg-emphasis cursor-pointer rounded-border" @click="selectMember(member)">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${member.image}\`" style="width: 32px" />
                    <div>
                        <span class="font-medium">{{ member.name }}</span>
                        <div class="text-sm text-surface-500 dark:text-surface-400">{{ member.email }}</div>
                    </div>
                </li>
            </ul>
        </div>
    </div>
</Popover>
`,options:`
<template>
    <div class="card flex justify-center">
        <Button type="button" :label="selectedMember ? selectedMember.name : 'Select Member'" @click="toggle" class="min-w-48" />

        <Popover ref="op">
            <div class="flex flex-col gap-4">
                <div>
                    <span class="font-medium block mb-2">Team Members</span>
                    <ul class="list-none p-0 m-0 flex flex-col">
                        <li v-for="member in members" :key="member.name" class="flex items-center gap-2 px-2 py-3 hover:bg-emphasis cursor-pointer rounded-border" @click="selectMember(member)">
                            <img :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${member.image}\`" style="width: 32px" />
                            <div>
                                <span class="font-medium">{{ member.name }}</span>
                                <div class="text-sm text-surface-500 dark:text-surface-400">{{ member.email }}</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </Popover>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedMember: null,
            members: [
                { name: 'Amy Elsner', image: 'amyelsner.png', email: 'amy@email.com', role: 'Owner' },
                { name: 'Bernardo Dominic', image: 'bernardodominic.png', email: 'bernardo@email.com', role: 'Editor' },
                { name: 'Ioni Bowcher', image: 'ionibowcher.png', email: 'ioni@email.com', role: 'Viewer' }
            ]
        }
    },
    methods: {
        toggle(event) {
            this.$refs.op.toggle(event);
        },
        selectMember(member) {
            this.selectedMember = member;
            this.$refs.op.hide();
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button type="button" :label="selectedMember ? selectedMember.name : 'Select Member'" @click="toggle" class="min-w-48" />

        <Popover ref="op">
            <div class="flex flex-col gap-4">
                <div>
                    <span class="font-medium block mb-2">Team Members</span>
                    <ul class="list-none p-0 m-0 flex flex-col">
                        <li v-for="member in members" :key="member.name" class="flex items-center gap-2 px-2 py-3 hover:bg-emphasis cursor-pointer rounded-border" @click="selectMember(member)">
                            <img :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${member.image}\`" style="width: 32px" />
                            <div>
                                <span class="font-medium">{{ member.name }}</span>
                                <div class="text-sm text-surface-500 dark:text-surface-400">{{ member.email }}</div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </Popover>
    </div>
</template>

<script setup>
import { ref } from "vue";

const op = ref();
const selectedMember = ref(null);
const members = ref([
    { name: 'Amy Elsner', image: 'amyelsner.png', email: 'amy@email.com', role: 'Owner' },
    { name: 'Bernardo Dominic', image: 'bernardodominic.png', email: 'bernardo@email.com', role: 'Editor' },
    { name: 'Ioni Bowcher', image: 'ionibowcher.png', email: 'ioni@email.com', role: 'Viewer' }
]);

const toggle = (event) => {
    op.value.toggle(event);
}

const selectMember = (member) => {
    selectedMember.value = member;
    op.value.hide();
}
<\/script>
`}}},methods:{toggle(e){this.$refs.op.toggle(e)},selectMember(e){this.selectedMember=e,this.$refs.op.hide()}}},ke={class:`card flex justify-center`},Ae={class:`flex flex-col gap-4`},je={class:`list-none p-0 m-0 flex flex-col`},Me=[`onClick`],Ne=[`src`],Pe={class:`font-medium`},$={class:`text-sm text-surface-500 dark:text-surface-400`};function Fe(a,o,s,d,m,h){let g=S,v=b,y=_,x=E;return i(),c(l,null,[p(g,n(f(a.$attrs)),{default:r(()=>[...o[0]||=[u(`p`,null,`In this sample, data is retrieved from the content inside the popover.`,-1)]]),_:1},16),u(`div`,ke,[p(v,{type:`button`,label:m.selectedMember?m.selectedMember.name:`Select Member`,onClick:h.toggle,class:`min-w-48`},null,8,[`label`,`onClick`]),p(y,{ref:`op`},{default:r(()=>[u(`div`,Ae,[u(`div`,null,[o[1]||=u(`span`,{class:`font-medium block mb-2`},`Team Members`,-1),u(`ul`,je,[(i(!0),c(l,null,e(m.members,e=>(i(),c(`li`,{key:e.name,class:`flex items-center gap-2 px-2 py-3 hover:bg-emphasis cursor-pointer rounded-border`,onClick:t=>h.selectMember(e)},[u(`img`,{src:`https://primefaces.org/cdn/primevue/images/avatar/${e.image}`,style:{width:`32px`}},null,8,Ne),u(`div`,null,[u(`span`,Pe,t(e.name),1),u(`div`,$,t(e.email),1)])],8,Me))),128))])])])]),_:1},512)]),p(x,{code:m.code},null,8,[`code`])],64)}var Ie=y(Oe,[[`render`,Fe]]),Le={};function Re(e,t){let o=S;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ze=y(Le,[[`render`,Re]]),Be={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`Popover`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`Popover`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`popover`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ze}]}]}}},Ve={class:`doc-main`};function He(e,t,n,r,a,o){let s=x,d=C;return i(),c(l,null,[u(`div`,Ve,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Popover Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Ue=y(Be,[[`render`,He]]),We={data(){return{docs:[{id:`import`,label:`Import`,component:me},{id:`basic`,label:`Basic`,component:G},{id:`selectdata`,label:`Select Data`,component:Ie},{id:`datatable`,label:`DataTable`,component:de},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:De,themingDoc:Ue}}};function Ge(e,t,n,r,o,s){let c=T;return i(),a(c,{title:`Vue Popover Component`,header:`Popover`,description:`Popover is a container component that can overlay other components on page.`,componentDocs:o.docs,apiDocs:[`Popover`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ke=y(We,[[`render`,Ge]]);export{Ke as default};