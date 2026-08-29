import{Ft as e,Nt as t,Q as n,R as r,d as i,it as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./UcwnQ40W.js";import{t as h}from"./BDNMzG2s.js";import{s as g,t as _}from"#entry";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{n as ee,t as te}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{t as S}from"./Dnb0vtka.js";import{t as C}from"./jygND3Lx.js";import{n as w}from"./tYVVEY5M.js";import{t as T}from"./IZ2gUfLB.js";var E={};function D(e,t){let a=p,s=y;return r(),i(s,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[l(`p`,null,[t[1]||=u(`Visit accessibility section of `,-1),f(a,{to:`/dialog/#accessibility`},{default:n(()=>[...t[0]||=[u(`dialog`,-1)]]),_:1}),t[2]||=u(` component for more information.`,-1)])]),_:1},16)}var O=h(E,[[`render`,D]]),k={data(){return{code:{basic:`
import { inject } from "vue";

const dialogRef = inject('dialogRef');

const closeDialog = () => {
    dialogRef.value.close();
}
`}}}};function A(e,i,a,o,p,m){let h=y,g=x;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[0]||=[l(`p`,null,[u(`The `),l(`i`,null,`close`),u(` function is available through a `),l(`i`,null,`dialogRef`),u(` that is injected to the component loaded by the dialog.`)],-1)]]),_:1},16),f(g,{code:p.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var j=h(k,[[`render`,A]]),M={data(){return{code:{basic:`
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
`}}}};function N(e,i,a,o,m,h){let g=p,_=y,v=x;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[1]||=u(`DynamicDialog uses the Dialog component internally, visit `,-1),f(g,{to:`/dialog`},{default:n(()=>[...i[0]||=[u(`dialog`,-1)]]),_:1}),i[2]||=u(` for more information about the available props.`,-1)])]),_:1},16),f(v,{code:m.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=h(M,[[`render`,N]]),F={data(){return{code1:{basic:`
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
`}}}};function I(e,a,o,s,c,p){let m=x,h=y;return r(),i(h,t(d(e.$attrs)),{default:n(()=>[a[0]||=l(`p`,null,`A single shared dialog instance is required in the application, ideal location would be defining it once at the main application template.`,-1),f(m,{code:c.code1,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=l(`p`,null,[u(`A dynamic dialog is controlled via the `),l(`i`,null,`DialogService`),u(` that needs to be installed as an application plugin.`)],-1),f(m,{code:c.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[2]||=l(`p`,null,[u(`The service is available with the `),l(`i`,null,`useDialog`),u(` function for Composition API or using the `),l(`i`,null,`$dialog`),u(` property of the application for Options API.`)],-1),f(m,{code:c.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var L=h(F,[[`render`,I]]),R={data(){return{code1:{basic:`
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
`}}}};function z(e,a,o,s,c,p){let m=x,h=y;return r(),i(h,t(d(e.$attrs)),{default:n(()=>[a[0]||=l(`p`,null,[u(`The `),l(`i`,null,`emits`),u(` object defines callbacks to handle events emitted by the component within the Dialog.`)],-1),f(m,{code:c.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),f(m,{code:c.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var B=h(R,[[`render`,z]]),V={inject:[`dialogRef`],methods:{closeDialog(e){this.dialogRef.close(e)}}};function H(e,t,n,a,o,s){let c=_;return r(),i(c,{type:`button`,label:`Cancel`,icon:`pi pi-times`,onClick:t[0]||=e=>s.closeDialog({buttonType:`Cancel`}),autofocus:``})}var U=h(V,[[`render`,H]]),W={inject:[`dialogRef`],data(){return{totalProducts:0}},mounted(){this.totalProducts=this.dialogRef.data.totalProducts},methods:{closeDialog(){this.dialogRef.close()}}},G={class:`flex justify-end`};function K(t,n,i,a,o,c){let d=_;return r(),s(`div`,null,[l(`p`,null,[n[0]||=u(` There are `,-1),l(`strong`,null,e(o.totalProducts),1),n[1]||=u(` products in total in this list. `,-1)]),l(`div`,G,[f(d,{autofocus:``,type:`button`,label:`Close`,onClick:c.closeDialog},null,8,[`onClick`])])])}var q=h(W,[[`render`,K]]),J={inject:[`dialogRef`],data(){return{products:null}},mounted(){C.getProductsSmall().then(e=>this.products=e.slice(0,5))},methods:{selectProduct(e){this.dialogRef.close(e)},showInfo(){this.$dialog.open(q,{props:{header:`Information`,modal:!0,dismissableMask:!0},data:{totalProducts:this.products?this.products.length:0}})}}},Y={class:`flex justify-end mt-1 mb-4`},X=[`src`,`alt`];function Z(e,t,i,a,o,c){let u=_,d=w,p=m;return r(),s(`div`,null,[l(`div`,Y,[f(u,{icon:`pi pi-external-link`,label:`Nested Dialog`,outlined:``,severity:`success`,onClick:c.showInfo},null,8,[`onClick`])]),f(p,{value:o.products},{default:n(()=>[f(d,{field:`code`,header:`Code`}),f(d,{field:`name`,header:`Name`}),f(d,{header:`Image`},{body:n(e=>[l(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/`+e.data.image,alt:e.data.name,class:`w-16`},null,8,X)]),_:1}),f(d,{field:`category`,header:`Category`}),f(d,{field:`quantity`,header:`Quantity`}),f(d,{style:{width:`5rem`}},{body:n(e=>[f(u,{type:`button`,icon:`pi pi-plus`,text:``,rounded:``,onClick:t=>c.selectProduct(e.data)},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`])])}var Q=h(J,[[`render`,Z]]),ne={data(){return{code:{basic:`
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
`}}}}},methods:{showProducts(){this.$dialog.open(Q,{props:{header:`Product List`,style:{width:`50vw`},breakpoints:{"960px":`75vw`,"640px":`90vw`},modal:!0},templates:{footer:a(U)},onClose:e=>{let t=e.data;if(t){let e=t.buttonType,n=e?{summary:`No Product Selected`,detail:`Pressed '${e}' button`}:{summary:`Product Selected`,detail:t.name};this.$toast.add({severity:`info`,...n,life:3e3})}}})}}},re={class:`card flex justify-center`};function ie(e,i,a,o,u,p){let m=y,h=_,g=T,v=x;return r(),s(c,null,[f(m,t(d(e.$attrs)),{default:n(()=>[...i[0]||=[l(`p`,null,`A sample implementation to demonstrate loading components asynchronously, nested content and passing data.`,-1)]]),_:1},16),l(`div`,re,[f(h,{label:`Select a Product`,icon:`pi pi-search`,onClick:p.showProducts},null,8,[`onClick`]),f(g)]),f(v,{code:u.code,extFiles:u.extFiles,service:[`ProductService`]},null,8,[`code`,`extFiles`])],64)}var ae=h(ne,[[`render`,ie]]),oe={data(){return{code:{basic:`
import DynamicDialog from '@wawjs/vue-prime/dynamicdialog';
`}}}};function se(e,n,i,a,o,l){let u=y,p=x;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ce=h(oe,[[`render`,se]]),le={data(){return{code1:{basic:`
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
`}}}};function ue(e,a,o,s,c,p){let m=x,h=y;return r(),i(h,t(d(e.$attrs)),{default:n(()=>[a[0]||=l(`p`,null,[u(`The `),l(`i`,null,`open`),u(` function of the `),l(`i`,null,`DialogService`),u(` is used to open a Dialog. First parameter is the component to load and second one is the configuration object to customize the Dialog.`)],-1),f(m,{code:c.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=l(`p`,null,`The component can also be loaded asynchronously, this approach is useful in conditional cases and to improve initial load times as well.`,-1),f(m,{code:c.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var de=h(le,[[`render`,ue]]),fe={data(){return{code1:{basic:`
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
`}}}};function pe(e,a,o,s,c,p){let m=x,h=y;return r(),i(h,t(d(e.$attrs)),{default:n(()=>[a[0]||=l(`p`,null,[u(`Use the `),l(`i`,null,`data`),u(` property to pass parameters when opening a Dialog, the internal component can later access this data using `),l(`i`,null,`dialogRef`),u(`.`)],-1),f(m,{code:c.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),f(m,{code:c.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=l(`p`,null,[u(`Similarly when hiding a Dialog, any parameter passed to the `),l(`i`,null,`close`),u(` function is received from the `),l(`i`,null,`onClose`),u(` callback.`)],-1),f(m,{code:c.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),f(m,{code:c.code4,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var me=h(fe,[[`render`,pe]]),he={};function ge(e,a){let o=g,s=y;return r(),i(s,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[a[1]||=u(`For more information visit `,-1),f(o,{to:`/dialog/#pt.viewer`},{default:n(()=>[...a[0]||=[u(`Dialog PT`,-1)]]),_:1}),a[2]||=u(`.`,-1)])]),_:1},16)}var _e=h(he,[[`render`,ge]]),ve={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:_e},{id:`pt.doc.dynamicdialog`,label:`Dialog PT Options`,component:ee,data:S(`Dialog`)}]}}},ye={class:`doc-main`};function be(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,ye,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Dynamic Dialog Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var xe=h(ve,[[`render`,be]]),Se={};function Ce(e,a){let o=g,s=y;return r(),i(s,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[a[1]||=u(`List of class names and desing tokens can be found in `,-1),f(o,{to:`/dialog/#theming.styled`},{default:n(()=>[...a[0]||=[u(`Dialog`,-1)]]),_:1}),a[2]||=u(` theming documentation.`,-1)])]),_:1},16)}var we=h(Se,[[`render`,Ce]]),Te={};function Ee(e,a){let o=y;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var De=h(Te,[[`render`,Ee]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,component:we},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:De}]}]}}},Oe={class:`doc-main`};function ke(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,Oe,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`DynamicDialog Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Ae=h($,[[`render`,ke]]),je={data(){return{docs:[{id:`import`,label:`Import`,component:ce},{id:`dialogservice`,label:`Dialog Service`,component:L},{id:`open`,label:`Open`,component:de},{id:`customization`,label:`Customization`,component:P},{id:`close`,label:`Close`,component:j},{id:`passingdata`,label:`Passing Data`,component:me},{id:`events`,label:`Events`,component:B},{id:`example`,label:`Example`,component:ae},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:xe,themingDoc:Ae}}};function Me(e,t,n,a,o,s){let c=te;return r(),i(c,{title:`Vue Dynamic Dialog Component`,header:`Dynamic Dialog`,description:`Dialogs can be created dynamically with any component as the content using a DialogService.`,componentDocs:o.docs,apiDocs:[`DynamicDialog`,`Dialog`,`DialogService-UseDialog`,`DynamicDialogOptions`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ne=h(je,[[`render`,Me]]);export{Ne as default};