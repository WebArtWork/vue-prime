//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Sr as o,Un as s,Yn as c,_ as l,h as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as ee}from"./nitYBdk4.js";import{t as te}from"./X1UB6ddv.js";import{n as S}from"./BcI9fDTK.js";import{t as C}from"./CpKgRjaU.js";import{r as w,t as T}from"./CX0eGGVu.js";import{t as E}from"./BVho7Rb6.js";var D={};function O(e,r){return p(),s(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[t(`p`,null,[r[1]||=n(`Visit accessibility section of `,-1),d(h,{to:`/dialog/#accessibility`},{default:_(()=>[...r[0]||=[n(`dialog`,-1)]]),_:1}),r[2]||=n(` component for more information.`,-1)])]),_:1},16)}var k=l(D,[[`render`,O]]),A={data(){return{code:{basic:`
import { inject } from "vue";

const dialogRef = inject('dialogRef');

const closeDialog = () => {
    dialogRef.value.close();
}
`}}}};function j(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[0]||=[t(`p`,null,[n(`The `),t(`i`,null,`close`),n(` function is available through a `),t(`i`,null,`dialogRef`),n(` that is injected to the component loaded by the dialog.`)],-1)]]),_:1},16),c(x,{code:u.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var M=l(A,[[`render`,j]]),N={data(){return{code:{basic:`
import ProductListDemo from './ProductListDemo';
import { useDialog } from '@wawjs/vue-prime/usedialog';

const dialog = useDialog();

const showProducts = () => {
    dialog.open(ProductListDemo, {
        props: {
            header: 'Product List',
            style: {
                width: '50vw',
            },
            breakpoints:{
                '960px': '75vw',
                '640px': '90vw'
            },
            modal: true
        }
    });
}
`}}}};function P(r,o,s,l,u,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[1]||=n(`DynamicDialog uses the Dialog component internally, visit `,-1),d(h,{to:`/dialog`},{default:_(()=>[...o[0]||=[n(`dialog`,-1)]]),_:1}),o[2]||=n(` for more information about the available props.`,-1)])]),_:1},16),c(x,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=l(N,[[`render`,P]]),I={data(){return{code1:{basic:`
<DynamicDialog />
`},code2:{basic:`
import {createApp} from 'vue';
import DialogService from '@wawjs/vue-prime/dialogservice';

const app = createApp(App);
app.use(DialogService);
`},code3:{basic:`
/* Composition API */
import { useDialog } from '@wawjs/vue-prime/usedialog';

const dialog = useDialog();

/* Options API */
const dialog = this.$dialog;
`}}}};function L(e,r,a,o,l,u){return p(),s(y,f(i(e.$attrs)),{default:_(()=>[r[0]||=t(`p`,null,`A single shared dialog instance is required in the application, ideal location would be defining it once at the main application template.`,-1),c(x,{code:l.code1,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),r[1]||=t(`p`,null,[n(`A dynamic dialog is controlled via the `),t(`i`,null,`DialogService`),n(` that needs to be installed as an application plugin.`)],-1),c(x,{code:l.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),r[2]||=t(`p`,null,[n(`The service is available with the `),t(`i`,null,`useDialog`),n(` function for Composition API or using the `),t(`i`,null,`$dialog`),n(` property of the application for Options API.`)],-1),c(x,{code:l.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var R=l(I,[[`render`,L]]),z={data(){return{code1:{basic:`
import ProductListDemo from './ProductListDemo';
import { useDialog } from '@wawjs/vue-prime/usedialog';

const dialog = useDialog();

const showProducts = () => {
    dialog.open(ProductListDemo, {
        emits: {
            onCancel: (e) => {
                console.log(e);  // {user: 'primetime'}
            },
            onSave: (e) => {
                console.log(e);  // {user: 'primetime'}
            }
        }
    });
}
`},code2:{basic:`
<script setup>
/* ProductListDemo.vue */
const emit = defineEmits(['cancel', 'save'])

function buttonClick() {
    emit('cancel', {user: 'primetime'});
}

function saveButtonClick() {
    emit('save', {user: 'primetime'});
}
<\/script>
`}}}};function B(e,r,a,o,l,u){return p(),s(y,f(i(e.$attrs)),{default:_(()=>[r[0]||=t(`p`,null,[n(`The `),t(`i`,null,`emits`),n(` object defines callbacks to handle events emitted by the component within the Dialog.`)],-1),c(x,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),c(x,{code:l.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var V=l(z,[[`render`,B]]),H={inject:[`dialogRef`],methods:{closeDialog(e){this.dialogRef.close(e)}}};function U(e,t,n,r,i,a){return p(),s(g,{type:`button`,label:`Cancel`,icon:`pi pi-times`,onClick:t[0]||=e=>a.closeDialog({buttonType:`Cancel`}),autofocus:``})}var W=l(H,[[`render`,U]]),G={inject:[`dialogRef`],data(){return{totalProducts:0}},mounted(){this.totalProducts=this.dialogRef.data.totalProducts},methods:{closeDialog(){this.dialogRef.close()}}},K={class:`flex justify-end`};function q(i,a,o,s,l,u){return p(),e(`div`,null,[t(`p`,null,[a[0]||=n(` There are `,-1),t(`strong`,null,r(l.totalProducts),1),a[1]||=n(` products in total in this list. `,-1)]),t(`div`,K,[c(g,{autofocus:``,type:`button`,label:`Close`,onClick:u.closeDialog},null,8,[`onClick`])])])}var J=l(G,[[`render`,q]]),Y={inject:[`dialogRef`],data(){return{products:null}},mounted(){ee.getProductsSmall().then(e=>this.products=e.slice(0,5))},methods:{selectProduct(e){this.dialogRef.close(e)},showInfo(){this.$dialog.open(J,{props:{header:`Information`,modal:!0,dismissableMask:!0},data:{totalProducts:this.products?this.products.length:0}})}}},X={class:`flex justify-end mt-1 mb-4`},Z=[`src`,`alt`];function Q(n,r,i,a,o,s){return p(),e(`div`,null,[t(`div`,X,[c(g,{icon:`pi pi-external-link`,label:`Nested Dialog`,outlined:``,severity:`success`,onClick:s.showInfo},null,8,[`onClick`])]),c(te,{value:o.products},{default:_(()=>[c(S,{field:`code`,header:`Code`}),c(S,{field:`name`,header:`Name`}),c(S,{header:`Image`},{body:_(e=>[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+e.data.image,alt:e.data.name,class:`w-16`},null,8,Z)]),_:1}),c(S,{field:`category`,header:`Category`}),c(S,{field:`quantity`,header:`Quantity`}),c(S,{style:{width:`5rem`}},{body:_(e=>[c(g,{type:`button`,icon:`pi pi-plus`,text:``,rounded:``,onClick:t=>s.selectProduct(e.data)},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`])])}var ne=l(Y,[[`render`,Q]]),re={data(){return{code:{basic:`
<Button label="Select a Product" icon="pi pi-search" @click="showProducts" />

<DynamicDialog />
`,options:`
<template>
    <div class="card flex justify-center">
        <Button label="Select a Product" icon="pi pi-search" @click="showProducts" />
        <Toast />
        <DynamicDialog />
    </div>
</template>

<script>
import Button from '@wawjs/vue-prime/button';
import { markRaw, defineAsyncComponent } from 'vue';
const ProductListDemo = defineAsyncComponent(() => import('./components/ProductListDemo.vue'));
const FooterDemo = defineAsyncComponent(() => import('./components/FooterDemo.vue'));

export default {
    methods: {
        showProducts() {
            const dialogRef = this.$dialog.open(ProductListDemo, {
                props: {
                    header: 'Product List',
                    style: {
                        width: '50vw'
                    },
                    breakpoints: {
                        '960px': '75vw',
                        '640px': '90vw'
                    },
                    modal: true
                },
                templates: {
                    footer: markRaw(FooterDemo)
                },
                onClose: (options) => {
                    const data = options.data;

                    if (data) {
                        const buttonType = data.buttonType;
                        const summary_and_detail = buttonType ? { summary: 'No Product Selected', detail: \`Pressed '\${buttonType}' button\` } : { summary: 'Product Selected', detail: data.name };

                        this.$toast.add({ severity: 'info', ...summary_and_detail, life: 3000 });
                    }
                }
            });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button label="Select a Product" icon="pi pi-search" @click="showProducts" />
        <Toast />
        <DynamicDialog />
    </div>
</template>

<script setup>
import { markRaw, defineAsyncComponent } from 'vue';
import { useDialog } from '@wawjs/vue-prime/usedialog';
import { useToast } from '@wawjs/vue-prime/usetoast';
import Button from '@wawjs/vue-prime/button';
const ProductListDemo = defineAsyncComponent(() => import('./components/ProductListDemo.vue'));
const FooterDemo = defineAsyncComponent(() => import('./components/FooterDemo.vue'));

const dialog = useDialog();
const toast = useToast();

const showProducts = () => {
    const dialogRef = dialog.open(ProductListDemo, {
        props: {
            header: 'Product List',
            style: {
                width: '50vw',
            },
            breakpoints:{
                '960px': '75vw',
                '640px': '90vw'
            },
            modal: true
        },
        templates: {
            footer: markRaw(FooterDemo)
        },
        onClose: (options) => {
            const data = options.data;
            if (data) {
                const buttonType = data.buttonType;
                const summary_and_detail = buttonType ? { summary: 'No Product Selected', detail: \`Pressed '\${buttonType}' button\` } : { summary: 'Product Selected', detail: data.name };

                toast.add({ severity:'info', ...summary_and_detail, life: 3000 });
            }
        }
    });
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
...`},extFiles:{options:{"src/components/ProductListDemo.vue":{content:`
<template>
	<div>
        <div class="flex justify-end mt-1 mb-4">
            <Button icon="pi pi-external-link" label="Nested Dialog" variant="outlined" severity="success" @click="showInfo" />
        </div>
        <DataTable :value="products">
			<Column field="code" header="Code"></Column>
			<Column field="name" header="Name"></Column>
            <Column header="Image">
                <template #body="slotProps">
                    <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-16" />
                </template>
            </Column>
			<Column field="category" header="Category"></Column>
			<Column field="quantity" header="Quantity"></Column>
            <Column style="width:5rem">
                <template #body="slotProps">
                    <Button type="button" icon="pi pi-plus" text rounded @click="selectProduct(slotProps.data)"></Button>
                </template>
            </Column>
		</DataTable>

	</div>
</template>

<script>
import { ProductService } from '@/service/ProductService';
import InfoDemo from './InfoDemo.vue';

export default {
    inject: ['dialogRef'],
    data() {
        return {
            products: null
        }
    },
    mounted() {
        ProductService.getProductsSmall().then(data => this.products = data.slice(0,5));
    },
    methods: {
        selectProduct(data) {
            this.dialogRef.close(data);
        },
        showInfo() {
            this.$dialog.open(InfoDemo, {
                props: {
                    header: 'Information',
                    modal: true,
                    dismissableMask: true
                },
                data: {
                    totalProducts: this.products ? this.products.length : 0
                }
            });
        }
    }
}
<\/script>
`},"src/components/InfoDemo.vue":{content:`
<template>
    <div>
        <p>There are <strong>{{totalProducts}}</strong> products in total in this list.</p>
        <div class="flex justify-end">
            <Button type="button" label="Close" @click="closeDialog"></Button>
        </div>
    </div>
</template>

<script>
export default {
    inject: ['dialogRef'],
    data() {
        return {
            totalProducts: 0
        }
    },
    mounted() {
        this.totalProducts = this.dialogRef.data.totalProducts;
    },
    methods: {
        closeDialog() {
            this.dialogRef.close();
        }
    }
}
<\/script>
                            `},"src/components/FooterDemo.vue":{content:`
<template>
    <Button type="button" label="Cancel" icon="pi pi-times" @click="closeDialog({ buttonType: 'Cancel' })" autofocus></Button>
</template>

<script>
export default {
    inject: ['dialogRef'],
    methods: {
        closeDialog(e) {
            this.dialogRef.close(e);
        }
    }
};
<\/script>
`}},composition:{"src/components/ProductListDemo.vue":{content:`
<template>
	<div>
        <div class="flex justify-end mt-1 mb-4">
            <Button icon="pi pi-external-link" label="Nested Dialog" variant="outlined" severity="success" @click="showInfo" />
        </div>
        <DataTable :value="products">
			<Column field="code" header="Code"></Column>
			<Column field="name" header="Name"></Column>
            <Column header="Image">
                <template #body="slotProps">
                    <img :src="'https://primefaces.org/cdn/primevue/images/product/' + slotProps.data.image" :alt="slotProps.data.name" class="w-16" />
                </template>
            </Column>
			<Column field="category" header="Category"></Column>
			<Column field="quantity" header="Quantity"></Column>
            <Column style="width:5rem">
                <template #body="slotProps">
                    <Button type="button" icon="pi pi-plus" text rounded @click="selectProduct(slotProps.data)"></Button>
                </template>
            </Column>
		</DataTable>

	</div>
</template>

<script setup>
import { ref, onMounted, inject } from "vue";
import { useDialog } from "@wawjs/vue-prime/usedialog";
import { ProductService } from "@/service/ProductService";
import InfoDemo from "./InfoDemo.vue";

const dialogRef = inject("dialogRef");
const dialog = useDialog();
const products = ref(null);

onMounted(() => {
    ProductService
        .getProductsSmall()
        .then((data) => (products.value = data.slice(0, 5)));
});

const selectProduct = (data) => {
    dialogRef.value.close(data);
};

const showInfo = () => {
    dialog.open(InfoDemo, {
        props: {
            header: "Information",
            modal: true,
            dismissableMask: true,
        },
        data: {
            totalProducts: products.value ? products.value.length : 0,
        }
    });
};
<\/script>
`},"src/components/InfoDemo.vue":{content:`
<template>
    <div>
        <p>There are <strong>{{totalProducts}}</strong> products in total in this list.</p>
        <div class="flex justify-end">
            <Button type="button" label="Close" @click="closeDialog"></Button>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, inject } from "vue";

const totalProducts = ref(0);
const dialogRef = inject("dialogRef");

onMounted(() => {
    totalProducts.value = dialogRef.value.data.totalProducts;
});

const closeDialog = () => {
    dialogRef.value.close();
};
<\/script>
                            `},"src/components/FooterDemo.vue":{content:`
<template>
    <Button type="button" label="Cancel" icon="pi pi-times" @click="closeDialog({ buttonType: 'Cancel' })" autofocus></Button>
</template>

<script setup>
import { inject } from "vue";

const dialogRef = inject("dialogRef");

const closeDialog = (e) => {
    dialogRef.value.close(e);
};
<\/script>
`}}}}},methods:{showProducts(){this.$dialog.open(ne,{props:{header:`Product List`,style:{width:`50vw`},breakpoints:{"960px":`75vw`,"640px":`90vw`},modal:!0},templates:{footer:o(W)},onClose:e=>{let t=e.data;if(t){let e=t.buttonType,n=e?{summary:`No Product Selected`,detail:`Pressed '${e}' button`}:{summary:`Product Selected`,detail:t.name};this.$toast.add({severity:`info`,...n,life:3e3})}}})}}},ie={class:`card flex justify-center`};function ae(n,r,o,s,l,u){return p(),e(a,null,[c(y,f(i(n.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,`A sample implementation to demonstrate loading components asynchronously, nested content and passing data.`,-1)]]),_:1},16),t(`div`,ie,[c(g,{label:`Select a Product`,icon:`pi pi-search`,onClick:u.showProducts},null,8,[`onClick`]),c(C)]),c(x,{code:l.code,extFiles:l.extFiles,service:[`ProductService`]},null,8,[`code`,`extFiles`])],64)}var oe=l(re,[[`render`,ae]]),se={data(){return{code:{basic:`
import DynamicDialog from '@wawjs/vue-prime/dynamicdialog';
`}}}};function ce(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var le=l(se,[[`render`,ce]]),ue={data(){return{code1:{basic:`
import ProductListDemo from './ProductListDemo';
import { useDialog } from '@wawjs/vue-prime/usedialog';

const dialog = useDialog();

const showProducts = () => {
    dialog.open(ProductListDemo, {});
}
`},code2:{basic:`
import { useDialog } from '@wawjs/vue-prime/usedialog';

const dialog = useDialog();

const dynamicComponent = defineAsyncComponent(() => import('./ProductListDemo.vue'));

const showProducts = () => {
    dialog.open(dynamicComponent, {});
}
`}}}};function de(e,r,a,o,l,u){return p(),s(y,f(i(e.$attrs)),{default:_(()=>[r[0]||=t(`p`,null,[n(`The `),t(`i`,null,`open`),n(` function of the `),t(`i`,null,`DialogService`),n(` is used to open a Dialog. First parameter is the component to load and second one is the configuration object to customize the Dialog.`)],-1),c(x,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),r[1]||=t(`p`,null,`The component can also be loaded asynchronously, this approach is useful in conditional cases and to improve initial load times as well.`,-1),c(x,{code:l.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var fe=l(ue,[[`render`,de]]),pe={data(){return{code1:{basic:`
const dialog = useDialog();

const showProducts = () => {
    dialog.open(ProductListDemo, {
        data: {
            user: 'primetime'
        }
    });
}
`},code2:{basic:`
import { inject, onMounted } from "vue";

const dialogRef = inject('dialogRef');

onMounted(() => {
    const params = dialogRef.value.data; // {user: 'primetime'}
})
`},code3:{basic:`
const dialog = useDialog();

const showProducts = () => {
    dialog.open(ProductListDemo, {
        onClose: (opt) => {
            const callbackParams = opt.data; // {selectedId: 12}
        }
    });
}
`},code4:{basic:`
import { inject } from "vue";

const dialogRef = inject('dialogRef');

const closeDialog = () => {
    dialogRef.value.close({
        selectedId: 12
    });
}
`}}}};function me(e,r,a,o,l,u){return p(),s(y,f(i(e.$attrs)),{default:_(()=>[r[0]||=t(`p`,null,[n(`Use the `),t(`i`,null,`data`),n(` property to pass parameters when opening a Dialog, the internal component can later access this data using `),t(`i`,null,`dialogRef`),n(`.`)],-1),c(x,{code:l.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),c(x,{code:l.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),r[1]||=t(`p`,null,[n(`Similarly when hiding a Dialog, any parameter passed to the `),t(`i`,null,`close`),n(` function is received from the `),t(`i`,null,`onClose`),n(` callback.`)],-1),c(x,{code:l.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),c(x,{code:l.code4,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var he=l(pe,[[`render`,me]]),ge={};function _e(e,r){return p(),s(y,f(i(e.$attrs)),{default:_(()=>[t(`p`,null,[r[1]||=n(`For more information visit `,-1),c(u,{to:`/dialog/#pt.viewer`},{default:_(()=>[...r[0]||=[n(`Dialog PT`,-1)]]),_:1}),r[2]||=n(`.`,-1)])]),_:1},16)}var ve=l(ge,[[`render`,_e]]),ye={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ve},{id:`pt.doc.dynamicdialog`,label:`Dialog PT Options`,component:w,data:E(`Dialog`)}]}}},be={class:`doc-main`};function xe(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,be,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Dynamic Dialog Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Se=l(ye,[[`render`,xe]]),Ce={};function we(e,r){return p(),s(y,f(i(e.$attrs)),{default:_(()=>[t(`p`,null,[r[1]||=n(`List of class names and desing tokens can be found in `,-1),c(u,{to:`/dialog/#theming.styled`},{default:_(()=>[...r[0]||=[n(`Dialog`,-1)]]),_:1}),r[2]||=n(` theming documentation.`,-1)])]),_:1},16)}var Te=l(Ce,[[`render`,we]]),Ee={};function De(e,r){return p(),s(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=l(Ee,[[`render`,De]]),Oe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,component:Te},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ke={class:`doc-main`};function Ae(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,ke,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`DynamicDialog Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var je=l(Oe,[[`render`,Ae]]),Me={data(){return{docs:[{id:`import`,label:`Import`,component:le},{id:`dialogservice`,label:`Dialog Service`,component:R},{id:`open`,label:`Open`,component:fe},{id:`customization`,label:`Customization`,component:F},{id:`close`,label:`Close`,component:M},{id:`passingdata`,label:`Passing Data`,component:he},{id:`events`,label:`Events`,component:V},{id:`example`,label:`Example`,component:oe},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:Se,themingDoc:je}}};function Ne(e,t,n,r,i,a){return p(),s(T,{title:`Vue Dynamic Dialog Component`,header:`Dynamic Dialog`,description:`Dialogs can be created dynamically with any component as the content using a DialogService.`,componentDocs:i.docs,apiDocs:[`DynamicDialog`,`Dialog`,`DialogService-UseDialog`,`DynamicDialogOptions`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Pe=l(Me,[[`render`,Ne]]);export{Pe as default};