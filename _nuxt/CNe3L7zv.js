//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,dr as u,jr as d,lr as f,nr as p,t as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./TzjR2OFM.js";import{t as b}from"./Bn-FQCWB.js";import{t as x}from"./CedwN2Mo.js";import{t as S}from"./wilX9Ghv.js";import{t as C}from"./DOkw7HVA.js";import{t as w}from"./nitYBdk4.js";import{t as ee}from"./X1UB6ddv.js";import{n as T}from"./BcI9fDTK.js";import{t as te}from"./znTv0_Wt.js";import{r as E,t as D}from"./CX0eGGVu.js";import{n as O,r as k,t as A}from"./BVho7Rb6.js";import{t as j}from"./DPxNq1LU.js";import{t as M}from"./D16u7m1l.js";var N={};function P(e,r){return f(),o(_,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Popover component uses `),t(`i`,null,`dialog`),n(` role and since any attribute is passed to the root element you may define attributes like `),t(`i`,null,`aria-label`),n(` or `),t(`i`,null,`aria-labelledby`),n(` to describe the popup contents. In addition `),t(`i`,null,`aria-modal`),n(` is added since focus is kept within the popup. `)],-1),t(`p`,null,[n(`Popover adds `),t(`i`,null,`aria-expanded`),n(` state attribute and `),t(`i`,null,`aria-controls`),n(` to the trigger so that the relation between the trigger and the popup is defined.`)],-1),t(`h3`,null,`Popover Keyboard Support`,-1),t(`p`,null,[n(`When the popup gets opened, the first focusable element receives the focus and this can be customized by adding `),t(`i`,null,`autofocus`),n(` to an element within the popup.`)],-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the next the focusable element within the popup.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the previous the focusable element within the popup.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`escape`)]),t(`td`,null,`Closes the popup and moves focus to the trigger.`)])])])],-1)]]),_:1},16)}var F=l(N,[[`render`,P]]),I={data(){return{members:[{name:`Amy Elsner`,image:`amyelsner.png`,email:`amy@email.com`,role:`Owner`},{name:`Bernardo Dominic`,image:`bernardodominic.png`,email:`bernardo@email.com`,role:`Editor`},{name:`Ioni Bowcher`,image:`ionibowcher.png`,email:`ioni@email.com`,role:`Viewer`}],code:{basic:`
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
`}}},methods:{toggle(e){this.$refs.op.toggle(e)}}},L={class:`card flex justify-center`},R={class:`flex flex-col gap-4 w-[25rem]`},z={class:`list-none p-0 m-0 flex flex-col gap-4`},B=[`src`],V={class:`font-medium`},H={class:`text-sm text-surface-500 dark:text-surface-400`},U={class:`flex items-center gap-2 text-surface-500 dark:text-surface-400 ml-auto text-sm`};function W(o,s,l,p,g,v){return f(),e(a,null,[c(_,d(i(o.$attrs)),{default:h(()=>[...s[0]||=[t(`p`,null,[n(`Popover is accessed via its ref and visibility is controlled using `),t(`i`,null,`toggle`),n(`, `),t(`i`,null,`show`),n(` and `),t(`i`,null,`hide`),n(` functions with an event of the target.`)],-1)]]),_:1},16),t(`div`,L,[c(m,{type:`button`,icon:`pi pi-share-alt`,label:`Share`,onClick:v.toggle},null,8,[`onClick`]),c(y,{ref:`op`},{default:h(()=>[t(`div`,R,[t(`div`,null,[s[2]||=t(`span`,{class:`font-medium block mb-2`},`Share this document`,-1),c(b,null,{default:h(()=>[c(x,{value:`https://webartwork.github.io/vue-prime/12323ff26t2g243g423g234gg52hy25XADXAG3`,readonly:``,class:`w-[25rem]`}),c(S,null,{default:h(()=>[...s[1]||=[t(`i`,{class:`pi pi-copy`},null,-1)]]),_:1})]),_:1})]),t(`div`,null,[s[3]||=t(`span`,{class:`font-medium block mb-2`},`Invite Member`,-1),c(b,null,{default:h(()=>[c(x,{disabled:``}),c(m,{label:`Invite`,icon:`pi pi-users`})]),_:1})]),t(`div`,null,[s[5]||=t(`span`,{class:`font-medium block mb-2`},`Team Members`,-1),t(`ul`,z,[(f(!0),e(a,null,u(g.members,n=>(f(),e(`li`,{key:n.name,class:`flex items-center gap-2`},[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/avatar/${n.image}`,style:{width:`32px`}},null,8,B),t(`div`,null,[t(`span`,V,r(n.name),1),t(`div`,H,r(n.email),1)]),t(`div`,U,[t(`span`,null,r(n.role),1),s[4]||=t(`i`,{class:`pi pi-angle-down`},null,-1)])]))),128))])])])]),_:1},512)]),c(C,{code:g.code},null,8,[`code`])],64)}var G=l(I,[[`render`,W]]),K={data(){return{products:null,selectedProduct:null,code:{basic:`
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
        `}}},mounted(){w.getProductsSmall().then(e=>this.products=e)},methods:{displayProduct(e,t){this.$refs.op.hide(),this.selectedProduct?.id===t.id?this.selectedProduct=null:(this.selectedProduct=t,this.$nextTick(()=>{this.$refs.op.show(e)}))},hidePopover(){this.$refs.op.hide()},getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},q={class:`card`},J=[`src`,`alt`],Y={key:0,class:`rounded flex flex-col`},X={class:`flex justify-center rounded`},Z={class:`relative mx-auto`},Q=[`src`,`alt`],ne={class:`pt-4`},re={class:`flex flex-row justify-between items-start gap-2 mb-4`},ie={class:`font-medium text-surface-500 dark:text-surface-400 text-sm`},ae={class:`text-lg font-medium mt-1`},oe={class:`bg-surface-100 p-1`,style:{"border-radius":`30px`}},se={class:`bg-surface-0 flex items-center gap-2 justify-center py-1 px-2`,style:{"border-radius":`30px`,"box-shadow":`0px 1px 2px 0px rgba(0, 0, 0, 0.04),
                                        0px 1px 2px 0px rgba(0, 0, 0, 0.06)`}},ce={class:`text-surface-900 font-medium text-sm`},le={class:`flex gap-2`};function ue(o,l,u,p,g,v){return f(),e(a,null,[c(_,d(i(o.$attrs)),{default:h(()=>[...l[0]||=[t(`p`,null,`Place the Popover outside of the data iteration components to avoid rendering it multiple times.`,-1)]]),_:1},16),t(`div`,q,[c(ee,{value:g.products,rows:5,paginator:``,tableStyle:`min-width: 50rem`},{default:h(()=>[c(T,{field:`id`,header:`Id`,class:`w-1/6`}),c(T,{field:`code`,header:`Code`,class:`w-1/6`}),c(T,{field:`name`,header:`Name`,class:`w-1/6`,bodyClass:`whitespace-nowrap`}),c(T,{field:`price`,header:`Price`,sortable:``,class:`w-1/6`},{body:h(e=>[n(` $ `+r(e.data.price),1)]),_:1}),c(T,{header:`Image`,class:`w-1/6`},{body:h(e=>[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`w-16 shadow-sm`},null,8,J)]),_:1}),c(T,{header:`Details`,class:`w-1/6`},{body:h(e=>[c(m,{type:`button`,onClick:t=>v.displayProduct(t,e.data),icon:`pi pi-search`,severity:`secondary`,rounded:``},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`]),c(y,{ref:`op`},{default:h(()=>[g.selectedProduct?(f(),e(`div`,Y,[t(`div`,X,[t(`div`,Z,[t(`img`,{class:`rounded w-44 sm:w-64`,src:`https://primefaces.org/cdn/primevue/images/product/${g.selectedProduct.image}`,alt:g.selectedProduct.name},null,8,Q),c(te,{value:g.selectedProduct.inventoryStatus,severity:v.getSeverity(g.selectedProduct),class:`absolute dark:!bg-surface-900`,style:{left:`4px`,top:`4px`}},null,8,[`value`,`severity`])])]),t(`div`,ne,[t(`div`,re,[t(`div`,null,[t(`span`,ie,r(g.selectedProduct.category),1),t(`div`,ae,r(g.selectedProduct.name),1)]),t(`div`,oe,[t(`div`,se,[t(`span`,ce,r(g.selectedProduct.rating),1),l[1]||=t(`i`,{class:`pi pi-star-fill text-yellow-500`},null,-1)])])]),t(`div`,le,[c(m,{icon:`pi pi-shopping-cart`,label:`Buy Now | $${g.selectedProduct.price}`,disabled:g.selectedProduct.inventoryStatus===`OUTOFSTOCK`,class:`flex-auto whitespace-nowrap`,onClick:v.hidePopover},null,8,[`label`,`disabled`,`onClick`]),c(m,{icon:`pi pi-heart`,variant:`outlined`,onClick:v.hidePopover},null,8,[`onClick`])])])])):s(``,!0)]),_:1},512)]),c(C,{code:g.code,service:[`ProductService`]},null,8,[`code`])],64)}var de=l(K,[[`render`,ue]]),fe={data(){return{code:{basic:`
import Popover from '@wawjs/vue-prime/popover';
`}}}};function pe(t,n,r,o,s,l){return f(),e(a,null,[c(_,d(i(t.$attrs)),null,16),c(C,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var me=l(fe,[[`render`,pe]]),he={data(){return{members:[{name:`Amy Elsner`,image:`amyelsner.png`,email:`amy@email.com`,role:`Owner`},{name:`Bernardo Dominic`,image:`bernardodominic.png`,email:`bernardo@email.com`,role:`Editor`},{name:`Ioni Bowcher`,image:`ionibowcher.png`,email:`ioni@email.com`,role:`Viewer`}],docs:[{data:A(`Popover`),key:`Popover`}]}},methods:{toggle(e){this.$refs.op.show(e)}}},ge={class:`flex flex-col gap-4 w-[25rem]`},_e={class:`list-none p-0 m-0 flex flex-col gap-4`},ve=[`src`],ye={class:`font-medium`},be={class:`text-sm text-surface-500 dark:text-surface-400`},xe={class:`flex items-center gap-2 text-surface-500 dark:text-surface-400 ml-auto text-sm`};function Se(n,i,s,l,d,p){return f(),o(j,{docs:d.docs},{default:h(()=>[c(m,{ref:`btn`,type:`button`,icon:`pi pi-share-alt`,label:`Share`,onClick:p.toggle},null,8,[`onClick`]),c(y,{ref:`op`,appendTo:`self`},{default:h(()=>[t(`div`,ge,[t(`div`,null,[i[1]||=t(`span`,{class:`font-medium block mb-2`},`Share this document`,-1),c(b,null,{default:h(()=>[c(x,{value:`https://webartwork.github.io/vue-prime/12323ff26t2g243g423g234gg52hy25XADXAG3`,readonly:``,class:`w-[25rem]`}),c(S,null,{default:h(()=>[...i[0]||=[t(`i`,{class:`pi pi-copy`},null,-1)]]),_:1})]),_:1})]),t(`div`,null,[i[2]||=t(`span`,{class:`font-medium block mb-2`},`Invite Member`,-1),c(b,null,{default:h(()=>[c(x,{disabled:``}),c(m,{label:`Invite`,icon:`pi pi-users`})]),_:1})]),t(`div`,null,[i[4]||=t(`span`,{class:`font-medium block mb-2`},`Team Members`,-1),t(`ul`,_e,[(f(!0),e(a,null,u(d.members,n=>(f(),e(`li`,{key:n.name,class:`flex items-center gap-2`},[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/avatar/${n.image}`,style:{width:`32px`}},null,8,ve),t(`div`,null,[t(`span`,ye,r(n.name),1),t(`div`,be,r(n.email),1)]),t(`div`,xe,[t(`span`,null,r(n.role),1),i[3]||=t(`i`,{class:`pi pi-angle-down`},null,-1)])]))),128))])])])]),_:1},512)]),_:1},8,[`docs`])}var Ce=l(he,[[`render`,Se]]),we={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ce},{id:`pt.doc.popover`,label:`Popover PT Options`,component:E,data:A(`Popover`)}]}}},Te={class:`doc-main`};function Ee(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Te,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Popover Pass Through`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var De=l(we,[[`render`,Ee]]),Oe={data(){return{selectedMember:null,members:[{name:`Amy Elsner`,image:`amyelsner.png`,email:`amy@email.com`,role:`Owner`},{name:`Bernardo Dominic`,image:`bernardodominic.png`,email:`bernardo@email.com`,role:`Editor`},{name:`Ioni Bowcher`,image:`ionibowcher.png`,email:`ioni@email.com`,role:`Viewer`}],code:{basic:`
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
`}}},methods:{toggle(e){this.$refs.op.toggle(e)},selectMember(e){this.selectedMember=e,this.$refs.op.hide()}}},ke={class:`card flex justify-center`},Ae={class:`flex flex-col gap-4`},je={class:`list-none p-0 m-0 flex flex-col`},Me=[`onClick`],Ne=[`src`],Pe={class:`font-medium`},$={class:`text-sm text-surface-500 dark:text-surface-400`};function Fe(n,o,s,l,p,g){return f(),e(a,null,[c(_,d(i(n.$attrs)),{default:h(()=>[...o[0]||=[t(`p`,null,`In this sample, data is retrieved from the content inside the popover.`,-1)]]),_:1},16),t(`div`,ke,[c(m,{type:`button`,label:p.selectedMember?p.selectedMember.name:`Select Member`,onClick:g.toggle,class:`min-w-48`},null,8,[`label`,`onClick`]),c(y,{ref:`op`},{default:h(()=>[t(`div`,Ae,[t(`div`,null,[o[1]||=t(`span`,{class:`font-medium block mb-2`},`Team Members`,-1),t(`ul`,je,[(f(!0),e(a,null,u(p.members,n=>(f(),e(`li`,{key:n.name,class:`flex items-center gap-2 px-2 py-3 hover:bg-emphasis cursor-pointer rounded-border`,onClick:e=>g.selectMember(n)},[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/avatar/${n.image}`,style:{width:`32px`}},null,8,Ne),t(`div`,null,[t(`span`,Pe,r(n.name),1),t(`div`,$,r(n.email),1)])],8,Me))),128))])])])]),_:1},512)]),c(C,{code:p.code},null,8,[`code`])],64)}var Ie=l(Oe,[[`render`,Fe]]),Le={};function Re(e,r){return f(),o(_,d(i(e.$attrs)),{default:h(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ze=l(Le,[[`render`,Re]]),Be={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:O(`Popover`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:k(`Popover`)},{id:`theming.preset`,label:`Built-in Presets`,component:M,data:`popover`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ze}]}]}}},Ve={class:`doc-main`};function He(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Ve,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Popover Theming`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var Ue=l(Be,[[`render`,He]]),We={data(){return{docs:[{id:`import`,label:`Import`,component:me},{id:`basic`,label:`Basic`,component:G},{id:`selectdata`,label:`Select Data`,component:Ie},{id:`datatable`,label:`DataTable`,component:de},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:De,themingDoc:Ue}}};function Ge(e,t,n,r,i,a){return f(),o(D,{title:`Vue Popover Component`,header:`Popover`,description:`Popover is a container component that can overlay other components on page.`,componentDocs:i.docs,apiDocs:[`Popover`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ke=l(We,[[`render`,Ge]]);export{Ke as default};