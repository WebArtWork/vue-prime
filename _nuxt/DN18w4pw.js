//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,H as n,Hn as r,Jn as i,Nr as a,Qn as o,Rn as s,Un as c,Wn as l,Yn as u,_ as d,dr as f,g as p,h as m,hn as h,jr as g,lr as _,nr as ee,pn as v,r as te,t as y,yr as b}from"#entry";import{n as x,r as S,t as C}from"./B8afjFUy.js";import{t as w}from"./nitYBdk4.js";import{i as T,t as E}from"./X1UB6ddv.js";import{n as D}from"./BcI9fDTK.js";import{t as O}from"./DOkw7HVA.js";import{n as k}from"./B4NCiwc5.js";import{n as A}from"./tbkuGgF6.js";import{t as j}from"./CJ-74ANM.js";import{t as ne}from"./DFwN1CZT.js";import{t as M}from"./Czugk6LB.js";import{t as N}from"./CCBWf7Iw.js";import{t as P}from"./znTv0_Wt.js";import{t as F}from"./D8n9uTMG.js";import{t as I}from"./C-RZSTLk.js";import{t as L}from"./DNhZyKK3.js";import{t as R}from"./CXb2Ka0N.js";import{t as z}from"./CedwN2Mo.js";import{t as B}from"./Djgj69vt.js";import{t as V}from"./CMcMFhnp.js";import{t as H}from"./D1CkYBeX.js";import{t as U}from"./BC4bStK4.js";import{t as W}from"./CxTf4Pya.js";import{t as G}from"./C9K21Teq.js";import{r as K,t as re}from"./CX0eGGVu.js";import{n as ie,r as ae,t as q}from"./BVho7Rb6.js";import{t as J}from"./DPxNq1LU.js";import{t as Y}from"./Bbl6VKL8.js";import{t as oe}from"./BrwbOp32.js";import{t as se}from"./BM1v0mis.js";import{t as X}from"./B8NSOK2_.js";import{t as ce}from"./ClFJQ1tF.js";import{t as Z}from"./YmMM6kjk.js";import{t as le}from"./CbTrwRh7.js";import{t as ue}from"./D16u7m1l.js";var de={};function fe(e,t){return _(),c(S,ee({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:b(()=>[t[33]||=r(`h3`,null,`Screen Reader`,-1),t[34]||=r(`p`,null,[i(` DataTable uses a `),r(`i`,null,`table`),i(` element whose attributes can be extended with the `),r(`i`,null,`tableProps`),i(` option. This property allows passing aria roles and attributes like `),r(`i`,null,`aria-label`),i(` and `),r(`i`,null,`aria-describedby`),i(` to define the table for readers. Default role of the table is `),r(`i`,null,`table`),i(`. Header, body and footer elements use `),r(`i`,null,`rowgroup`),i(`, rows use `),r(`i`,null,`row`),i(` role, header cells have `),r(`i`,null,`columnheader`),i(` and body cells use `),r(`i`,null,`cell`),i(` roles. Sortable headers utilizer `),r(`i`,null,`aria-sort`),i(` attribute either set to "ascending" or "descending". `)],-1),r(`p`,null,[t[1]||=i(` Built-in checkbox and radiobutton components for row selection use `,-1),t[2]||=r(`i`,null,`checkbox`,-1),t[3]||=i(` and `,-1),t[4]||=r(`i`,null,`radiobutton`,-1),t[5]||=i(`. The label to describe them is retrieved from the `,-1),t[6]||=r(`i`,null,`aria.selectRow`,-1),t[7]||=i(` and `,-1),t[8]||=r(`i`,null,`aria.unselectRow`,-1),t[9]||=i(` properties of the `,-1),h(v,{to:`/configuration/#locale`},{default:b(()=>[...t[0]||=[i(`locale`,-1)]]),_:1}),t[10]||=i(` API. Similarly header checkbox uses `,-1),t[11]||=r(`i`,null,`selectAll`,-1),t[12]||=i(` and `,-1),t[13]||=r(`i`,null,`unselectAll`,-1),t[14]||=i(` keys. When a row is selected, `,-1),t[15]||=r(`i`,null,`aria-selected`,-1),t[16]||=i(` is set to true on a row. `,-1)]),r(`p`,null,[t[18]||=i(` The element to expand or collapse a row is a `,-1),t[19]||=r(`i`,null,`button`,-1),t[20]||=i(` with `,-1),t[21]||=r(`i`,null,`aria-expanded`,-1),t[22]||=i(` and `,-1),t[23]||=r(`i`,null,`aria-controls`,-1),t[24]||=i(` properties. Value to describe the buttons is derived from `,-1),t[25]||=r(`i`,null,`aria.expandRow`,-1),t[26]||=i(` and `,-1),t[27]||=r(`i`,null,`aria.collapseRow`,-1),t[28]||=i(` properties of the `,-1),h(v,{to:`/configuration/#locale`},{default:b(()=>[...t[17]||=[i(`locale`,-1)]]),_:1}),t[29]||=i(` API. `,-1)]),t[35]||=r(`p`,null,[i(` The filter menu button use `),r(`i`,null,`aria.showFilterMenu`),i(` and `),r(`i`,null,`aria.hideFilterMenu`),i(` properties as `),r(`i`,null,`aria-label`),i(` in addition to the `),r(`i`,null,`aria-haspopup`),i(`, `),r(`i`,null,`aria-expanded`),i(` and `),r(`i`,null,`aria-controls`),i(` to define the relation between the button and the overlay. Popop menu has `),r(`i`,null,`dialog`),i(` role with `),r(`i`,null,`aria-modal`),i(` as focus is kept within the overlay. The operator dropdown use `),r(`i`,null,`aria.filterOperator`),i(` and filter constraints dropdown use `),r(`i`,null,`aria.filterConstraint`),i(` properties. Buttons to add rules on the other hand utilize `),r(`i`,null,`aria.addRule`),i(` and `),r(`i`,null,`aria.removeRule`),i(` properties. The footer buttons similarly use `),r(`i`,null,`aria.clear`),i(` and `),r(`i`,null,`aria.apply`),i(` properties. `),r(`i`,null,`filterInputProps`),i(` of the Column component can be used to define aria labels for the built-in filter components, if a custom component is used with templating you also may define your own aria labels as well. `)],-1),t[36]||=r(`p`,null,[i(` Editable cells use custom templating so you need to manage aria roles and attributes manually if required. The row editor controls are button elements with `),r(`i`,null,`aria.editRow`),i(`, `),r(`i`,null,`aria.cancelEdit`),i(` and `),r(`i`,null,`aria.saveEdit`),i(` used for the `),r(`i`,null,`aria-label`),i(`. `)],-1),r(`p`,null,[t[31]||=i(`Paginator is a standalone component used inside the DataTable, refer to the `,-1),u(m,{to:`/paginator`},{default:b(()=>[...t[30]||=[i(`paginator`,-1)]]),_:1}),t[32]||=i(` for more information about the accessibility features.`,-1)]),t[37]||=r(`h3`,null,`Keyboard Support`,-1),t[38]||=r(`p`,null,[i(`Any button element inside the DataTable used for cases like filter, row expansion, edit are tabbable and can be used with `),r(`i`,null,`space`),i(` and `),r(`i`,null,`enter`),i(` keys.`)],-1),t[39]||=r(`h3`,null,`Sortable Headers Keyboard Support`,-1),t[40]||=r(`div`,{class:`doc-tablewrapper`},[r(`table`,{class:`doc-table`},[r(`thead`,null,[r(`tr`,null,[r(`th`,null,`Key`),r(`th`,null,`Function`)])]),r(`tbody`,null,[r(`tr`,null,[r(`td`,null,[r(`i`,null,`tab`)]),r(`td`,null,`Moves through the headers.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`enter`)]),r(`td`,null,`Sorts the column.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`space`)]),r(`td`,null,`Sorts the column.`)])])])],-1),t[41]||=r(`h3`,null,`Filter Menu Keyboard Support`,-1),t[42]||=r(`div`,{class:`doc-tablewrapper`},[r(`table`,{class:`doc-table`},[r(`thead`,null,[r(`tr`,null,[r(`th`,null,`Key`),r(`th`,null,`Function`)])]),r(`tbody`,null,[r(`tr`,null,[r(`td`,null,[r(`i`,null,`tab`)]),r(`td`,null,`Moves through the elements inside the popup.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`escape`)]),r(`td`,null,`Hides the popup.`)])])])],-1),t[43]||=r(`h3`,null,`Selection Keyboard Support`,-1),t[44]||=r(`div`,{class:`doc-tablewrapper`},[r(`table`,{class:`doc-table`},[r(`thead`,null,[r(`tr`,null,[r(`th`,null,`Key`),r(`th`,null,`Function`)])]),r(`tbody`,null,[r(`tr`,null,[r(`td`,null,[r(`i`,null,`tab`)]),r(`td`,null,`Moves focus to the first selected row, if there is none then first row receives the focus.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`up arrow`)]),r(`td`,null,`Moves focus to the previous row.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`down arrow`)]),r(`td`,null,`Moves focus to the next row.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`enter`)]),r(`td`,null,`Toggles the selected state of the focused row depending on the metaKeySelection setting.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`space`)]),r(`td`,null,`Toggles the selected state of the focused row depending on the metaKeySelection setting.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`home`)]),r(`td`,null,`Moves focus to the first row.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`end`)]),r(`td`,null,`Moves focus to the last row.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`shift`),i(` + `),r(`i`,null,`down arrow`)]),r(`td`,null,`Moves focus to the next row and toggles the selection state.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`shift`),i(` + `),r(`i`,null,`up arrow`)]),r(`td`,null,`Moves focus to the previous row and toggles the selection state.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`shift`),i(` + `),r(`i`,null,`space`)]),r(`td`,null,`Selects the rows between the most recently selected row and the focused row.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`control`),i(` + `),r(`i`,null,`shift`),i(` + `),r(`i`,null,`home`)]),r(`td`,null,`Selects the focused rows and all the options up to the first one.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`control`),i(` + `),r(`i`,null,`shift`),i(` + `),r(`i`,null,`end`)]),r(`td`,null,`Selects the focused rows and all the options down to the last one.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`control`),i(` + `),r(`i`,null,`a`)]),r(`td`,null,`Selects all rows.`)])])])],-1)]),_:1},16)}var pe=d(de,[[`render`,fe]]),me={data(){return{products:null,code:{basic:`
<DataTable :value="products" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},he={class:`card`};function ge(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`DataTable requires a `),r(`i`,null,`value`),i(` as data to display and `),r(`i`,null,`Column`),i(` components as children for the representation.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,he,[u(E,{value:l.products,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var _e=d(me,[[`render`,ge]]),ve={data(){return{sales:null,code:{basic:`
<DataTable :value="sales" tableStyle="min-width: 50rem">
    <ColumnGroup type="header">
        <Row>
            <Column header="Product" :rowspan="3" />
            <Column header="Sale Rate" :colspan="4" />
        </Row>
        <Row>
            <Column header="Sales" :colspan="2" />
            <Column header="Profits" :colspan="2" />
        </Row>
        <Row>
            <Column header="Last Year" sortable field="lastYearSale" />
            <Column header="This Year" sortable field="thisYearSale" />
            <Column header="Last Year" sortable field="lastYearProfit" />
            <Column header="This Year" sortable field="thisYearProfit" />
        </Row>
    </ColumnGroup>
    <Column field="product" />
    <Column field="lastYearSale">
        <template #body="slotProps"> {{ slotProps.data.lastYearSale }}% </template>
    </Column>
    <Column field="thisYearSale">
        <template #body="slotProps"> {{ slotProps.data.thisYearSale }}% </template>
    </Column>
    <Column field="lastYearProfit">
        <template #body="slotProps">
            {{ formatCurrency(slotProps.data.lastYearProfit) }}
        </template>
    </Column>
    <Column field="thisYearProfit">
        <template #body="slotProps">
            {{ formatCurrency(slotProps.data.thisYearProfit) }}
        </template>
    </Column>
    <ColumnGroup type="footer">
        <Row>
            <Column footer="Totals:" :colspan="3" footerStyle="text-align:right" />
            <Column :footer="lastYearTotal" />
            <Column :footer="thisYearTotal" />
        </Row>
    </ColumnGroup>
</DataTable>
`,options:`
<template>
    <DataTable :value="sales" tableStyle="min-width: 50rem">
        <ColumnGroup type="header">
            <Row>
                <Column header="Product" :rowspan="3" />
                <Column header="Sale Rate" :colspan="4" />
            </Row>
            <Row>
                <Column header="Sales" :colspan="2" />
                <Column header="Profits" :colspan="2" />
            </Row>
            <Row>
                <Column header="Last Year" sortable field="lastYearSale"/>
                <Column header="This Year" sortable field="thisYearSale"/>
                <Column header="Last Year" sortable field="lastYearProfit"/>
                <Column header="This Year" sortable field="thisYearProfit"/>
            </Row>
        </ColumnGroup>
        <Column field="product" />
        <Column field="lastYearSale">
            <template #body="slotProps">
                {{slotProps.data.lastYearSale}}%
            </template>
        </Column>
        <Column field="thisYearSale">
            <template #body="slotProps">
                {{slotProps.data.thisYearSale}}%
            </template>
        </Column>
        <Column field="lastYearProfit">
            <template #body="slotProps">
                {{formatCurrency(slotProps.data.lastYearProfit)}}
            </template>
        </Column>
        <Column field="thisYearProfit">
            <template #body="slotProps">
                {{formatCurrency(slotProps.data.thisYearProfit)}}
            </template>
        </Column>
        <ColumnGroup type="footer">
            <Row>
                <Column footer="Totals:" :colspan="3" footerStyle="text-align:right"/>
                <Column :footer="lastYearTotal" />
                <Column :footer="thisYearTotal" />
            </Row>
        </ColumnGroup>
    </DataTable>
</template>

<script>
export default {
    data() {
        return {
            sales: null
        }
    },
    created() {
        this.sales = [
            {product: 'Bamboo Watch', lastYearSale: 51, thisYearSale: 40, lastYearProfit: 54406, thisYearProfit: 43342},
            {product: 'Black Watch', lastYearSale: 83, thisYearSale: 9, lastYearProfit: 423132, thisYearProfit: 312122},
            {product: 'Blue Band', lastYearSale: 38, thisYearSale: 5, lastYearProfit: 12321, thisYearProfit: 8500},
            {product: 'Blue T-Shirt', lastYearSale: 49, thisYearSale: 22, lastYearProfit: 745232, thisYearProfit: 65323},
            {product: 'Brown Purse', lastYearSale: 17, thisYearSale: 79, lastYearProfit: 643242, thisYearProfit: 500332},
            {product: 'Chakra Bracelet', lastYearSale: 52, thisYearSale:  65, lastYearProfit: 421132, thisYearProfit: 150005},
            {product: 'Galaxy Earrings', lastYearSale: 82, thisYearSale: 12, lastYearProfit: 131211, thisYearProfit: 100214},
            {product: 'Game Controller', lastYearSale: 44, thisYearSale: 45, lastYearProfit: 66442, thisYearProfit: 53322},
            {product: 'Gaming Set', lastYearSale: 90, thisYearSale: 56, lastYearProfit: 765442, thisYearProfit: 296232},
            {product: 'Gold Phone Case', lastYearSale: 75, thisYearSale: 54, lastYearProfit: 21212, thisYearProfit: 12533}
        ];
    },
    methods: {
        formatCurrency(value) {
            return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
        }
    },
    computed: {
        lastYearTotal() {
            let total = 0;
            for(let sale of this.sales) {
                total += sale.lastYearProfit;
            }

            return this.formatCurrency(total);
        },
        thisYearTotal() {
            let total = 0;
            for(let sale of this.sales) {
                total += sale.thisYearProfit;
            }

            return this.formatCurrency(total);
        }
    }
}
<\/script>

`,composition:`
<template>
    <DataTable :value="sales" tableStyle="min-width: 50rem">
        <ColumnGroup type="header">
            <Row>
                <Column header="Product" :rowspan="3" />
                <Column header="Sale Rate" :colspan="4" />
            </Row>
            <Row>
                <Column header="Sales" :colspan="2" />
                <Column header="Profits" :colspan="2" />
            </Row>
            <Row>
                <Column header="Last Year" sortable field="lastYearSale"/>
                <Column header="This Year" sortable field="thisYearSale"/>
                <Column header="Last Year" sortable field="lastYearProfit"/>
                <Column header="This Year" sortable field="thisYearProfit"/>
            </Row>
        </ColumnGroup>
        <Column field="product" />
        <Column field="lastYearSale">
            <template #body="slotProps">
                {{slotProps.data.lastYearSale}}%
            </template>
        </Column>
        <Column field="thisYearSale">
            <template #body="slotProps">
                {{slotProps.data.thisYearSale}}%
            </template>
        </Column>
        <Column field="lastYearProfit">
            <template #body="slotProps">
                {{formatCurrency(slotProps.data.lastYearProfit)}}
            </template>
        </Column>
        <Column field="thisYearProfit">
            <template #body="slotProps">
                {{formatCurrency(slotProps.data.thisYearProfit)}}
            </template>
        </Column>
        <ColumnGroup type="footer">
            <Row>
                <Column footer="Totals:" :colspan="3" footerStyle="text-align:right"/>
                <Column :footer="lastYearTotal" />
                <Column :footer="thisYearTotal" />
            </Row>
        </ColumnGroup>
    </DataTable>
</template>

<script setup>
import { ref, computed } from 'vue';

const sales = ref([
    {product: 'Bamboo Watch', lastYearSale: 51, thisYearSale: 40, lastYearProfit: 54406, thisYearProfit: 43342},
    {product: 'Black Watch', lastYearSale: 83, thisYearSale: 9, lastYearProfit: 423132, thisYearProfit: 312122},
    {product: 'Blue Band', lastYearSale: 38, thisYearSale: 5, lastYearProfit: 12321, thisYearProfit: 8500},
    {product: 'Blue T-Shirt', lastYearSale: 49, thisYearSale: 22, lastYearProfit: 745232, thisYearProfit: 65323},
    {product: 'Brown Purse', lastYearSale: 17, thisYearSale: 79, lastYearProfit: 643242, thisYearProfit: 500332},
    {product: 'Chakra Bracelet', lastYearSale: 52, thisYearSale:  65, lastYearProfit: 421132, thisYearProfit: 150005},
    {product: 'Galaxy Earrings', lastYearSale: 82, thisYearSale: 12, lastYearProfit: 131211, thisYearProfit: 100214},
    {product: 'Game Controller', lastYearSale: 44, thisYearSale: 45, lastYearProfit: 66442, thisYearProfit: 53322},
    {product: 'Gaming Set', lastYearSale: 90, thisYearSale: 56, lastYearProfit: 765442, thisYearProfit: 296232},
    {product: 'Gold Phone Case', lastYearSale: 75, thisYearSale: 54, lastYearProfit: 21212, thisYearProfit: 12533}
]);

const formatCurrency = (value) => {
    return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
};

const lastYearTotal = computed(() => {
    let total = 0;
    for(let sale of sales.value) {
        total += sale.lastYearProfit;
    }

    return formatCurrency(total);
});

const thisYearTotal = computed(() => {
    let total = 0;
    for(let sale of sales.value) {
        total += sale.thisYearProfit;
    }

    return formatCurrency(total);
});

<\/script>
`}}},methods:{loadDemoData(){this.sales=[{product:`Bamboo Watch`,lastYearSale:51,thisYearSale:40,lastYearProfit:54406,thisYearProfit:43342},{product:`Black Watch`,lastYearSale:83,thisYearSale:9,lastYearProfit:423132,thisYearProfit:312122},{product:`Blue Band`,lastYearSale:38,thisYearSale:5,lastYearProfit:12321,thisYearProfit:8500},{product:`Blue T-Shirt`,lastYearSale:49,thisYearSale:22,lastYearProfit:745232,thisYearProfit:65323},{product:`Brown Purse`,lastYearSale:17,thisYearSale:79,lastYearProfit:643242,thisYearProfit:500332},{product:`Chakra Bracelet`,lastYearSale:52,thisYearSale:65,lastYearProfit:421132,thisYearProfit:150005},{product:`Galaxy Earrings`,lastYearSale:82,thisYearSale:12,lastYearProfit:131211,thisYearProfit:100214},{product:`Game Controller`,lastYearSale:44,thisYearSale:45,lastYearProfit:66442,thisYearProfit:53322},{product:`Gaming Set`,lastYearSale:90,thisYearSale:56,lastYearProfit:765442,thisYearProfit:296232},{product:`Gold Phone Case`,lastYearSale:75,thisYearSale:54,lastYearProfit:21212,thisYearProfit:12533}]},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}},computed:{lastYearTotal(){let e=0;for(let t of this.sales)e+=t.lastYearProfit;return this.formatCurrency(e)},thisYearTotal(){let e=0;for(let t of this.sales)e+=t.thisYearProfit;return this.formatCurrency(e)}}},ye={class:`card`};function be(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(` Columns can be grouped within a `),r(`i`,null,`Row`),i(` component and groups can be displayed within a ColumnGroup component. These groups can be displayed using `),r(`i`,null,`type`),i(` property that can be `),r(`i`,null,`header`),i(` or `),r(`i`,null,`footer`),i(`. Number of cells and rows to span are defined with the `),r(`i`,null,`colspan`),i(` and `),r(`i`,null,`rowspan`),i(` properties of a Column. `)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,ye,[u(E,{value:d.sales,tableStyle:`min-width: 50rem`},{default:b(()=>[u(k,{type:`header`},{default:b(()=>[u(A,null,{default:b(()=>[u(D,{header:`Product`,rowspan:3}),u(D,{header:`Sale Rate`,colspan:4})]),_:1}),u(A,null,{default:b(()=>[u(D,{header:`Sales`,colspan:2}),u(D,{header:`Profits`,colspan:2})]),_:1}),u(A,null,{default:b(()=>[u(D,{header:`Last Year`,sortable:``,field:`lastYearSale`}),u(D,{header:`This Year`,sortable:``,field:`thisYearSale`}),u(D,{header:`Last Year`,sortable:``,field:`lastYearProfit`}),u(D,{header:`This Year`,sortable:``,field:`thisYearProfit`})]),_:1})]),_:1}),u(D,{field:`product`}),u(D,{field:`lastYearSale`},{body:b(e=>[i(a(e.data.lastYearSale)+`% `,1)]),_:1}),u(D,{field:`thisYearSale`},{body:b(e=>[i(a(e.data.thisYearSale)+`% `,1)]),_:1}),u(D,{field:`lastYearProfit`},{body:b(e=>[i(a(f.formatCurrency(e.data.lastYearProfit)),1)]),_:1}),u(D,{field:`thisYearProfit`},{body:b(e=>[i(a(f.formatCurrency(e.data.thisYearProfit)),1)]),_:1}),u(k,{type:`footer`},{default:b(()=>[u(A,null,{default:b(()=>[u(D,{footer:`Totals:`,colspan:3,footerStyle:`text-align:right`}),u(D,{footer:f.lastYearTotal},null,8,[`footer`]),u(D,{footer:f.thisYearTotal},null,8,[`footer`])]),_:1})]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code},null,8,[`code`])],64)}var xe=d(ve,[[`render`,be]]),Se={data(){return{selectedColumns:null,columns:null,products:null,code:{basic:`
<DataTable :value="products" tableStyle="min-width: 50rem">
    <template #header>
        <div style="text-align:left">
            <MultiSelect :modelValue="selectedColumns" :options="columns" optionLabel="header" @update:modelValue="onToggle"
                display="chip" placeholder="Select Columns" />
        </div>
    </template>
    <Column field="code" header="Code" />
    <Column v-for="(col, index) of selectedColumns" :field="col.field" :header="col.header" :key="col.field + '_' + index"></Column>
</DataTable>
`,options:`
<template>
    <div>
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <template #header>
                <div style="text-align:left">
                    <MultiSelect :modelValue="selectedColumns" :options="columns" optionLabel="header" @update:modelValue="onToggle"
                        display="chip" placeholder="Select Columns" />
                </div>
            </template>
            <Column field="code" header="Code" />
            <Column v-for="(col, index) of selectedColumns" :field="col.field" :header="col.header" :key="col.field + '_' + index"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            selectedColumns: null,
            columns: null,
            products: null
        }
    },
    created() {
        this.columns = [
            {field: 'name', header: 'Name'},
            {field: 'category', header: 'Category'},
            {field: 'quantity', header: 'Quantity'}
        ];
        this.selectedColumns = this.columns;
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        onToggle(value) {
            this.selectedColumns = this.columns.filter(col => value.includes(col));
        }
    }
}
<\/script>

`,composition:`
<template>
    <div>
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <template #header>
                <div style="text-align:left">
                    <MultiSelect :modelValue="selectedColumns" :options="columns" optionLabel="header" @update:modelValue="onToggle"
                        display="chip" placeholder="Select Columns" />
                </div>
            </template>
            <Column field="code" header="Code" />
            <Column v-for="(col, index) of selectedColumns" :field="col.field" :header="col.header" :key="col.field + '_' + index"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const columns = ref([
    {field: 'name', header: 'Name'},
    {field: 'category', header: 'Category'},
    {field: 'quantity', header: 'Quantity'}
]);
const selectedColumns = ref(columns.value);
const products = ref();
const onToggle = (val) => {
    selectedColumns.value = columns.value.filter(col => val.includes(col));
};

<\/script>
`,data:`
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
...`}}},created(){this.columns=[{field:`name`,header:`Name`},{field:`category`,header:`Category`},{field:`quantity`,header:`Quantity`}],this.selectedColumns=this.columns},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},onToggle(e){this.selectedColumns=this.columns.filter(t=>e.includes(t))}}},Ce={class:`card`},we={style:{"text-align":`left`}};function Te(e,n,i,a,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,`Column visibility based on a condition can be implemented with dynamic columns, in this sample a MultiSelect is used to manage the visible columns.`,-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Ce,[u(E,{value:l.products,tableStyle:`min-width: 50rem`},{header:b(()=>[r(`div`,we,[u(j,{modelValue:l.selectedColumns,options:l.columns,optionLabel:`header`,"onUpdate:modelValue":d.onToggle,display:`chip`,placeholder:`Select Columns`},null,8,[`modelValue`,`options`,`onUpdate:modelValue`])])]),default:b(()=>[u(D,{field:`code`,header:`Code`}),(_(!0),t(s,null,f(l.selectedColumns,(e,t)=>(_(),c(D,{key:e.field+`_`+t,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ee=d(Se,[[`render`,Te]]),De={data(){return{products:null,code:{basic:`
<DataTable :value="products" :rowClass="rowClass" :rowStyle="rowStyle" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity">
        <template #body="slotProps">
            <Badge :value="slotProps.data.quantity" :severity="stockSeverity(slotProps.data)" />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" :rowClass="rowClass" :rowStyle="rowStyle" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity">
                <template #body="slotProps">
                    <Badge :value="slotProps.data.quantity" :severity="stockSeverity(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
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
        rowClass(data) {
            return [{ '!bg-primary !text-primary-contrast': data.category === 'Fitness' }];
        },
        rowStyle(data) {
            if (data.quantity === 0) {
                return { fontWeight: 'bold', fontStyle: 'italic' };
            }
        },
        stockSeverity(data) {
            if (data.quantity === 0) return 'danger';
            else if (data.quantity > 0 && data.quantity < 10) return 'warn';
            else return 'success';
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" :rowClass="rowClass" :rowStyle="rowStyle" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity">
                <template #body="slotProps">
                    <Badge :value="slotProps.data.quantity" :severity="stockSeverity(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsSmall().then((data) => (this.products = data));
});

const products = ref();

const rowClass = (data) => {
    return [{ '!bg-primary !text-primary-contrast': data.category === 'Fitness' }];
};
const rowStyle = (data) => {
    if (data.quantity === 0) {
        return { fontWeight: 'bold', fontStyle: 'italic' };
    }
};
const stockSeverity = (data) => {
    if (data.quantity === 0) return 'danger';
    else if (data.quantity > 0 && data.quantity < 10) return 'warn';
    else return 'success';
}

<\/script>
`,data:`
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
...`}}},methods:{loadDemoData(){w.getProductsSmall().then(e=>this.products=e)},rowClass(e){return[{"!bg-primary !text-primary-contrast":e.category===`Fitness`}]},rowStyle(e){if(e.quantity===0)return{fontWeight:`bold`,fontStyle:`italic`}},stockSeverity(e){return e.quantity===0?`danger`:e.quantity>0&&e.quantity<10?`warn`:`success`}}},Oe={class:`card`};function ke(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Particular rows and cells can be styled based on conditions. The `),r(`i`,null,`rowClass`),i(` receives a row data as a parameter to return a style class for a row whereas cells are customized using the `),r(`i`,null,`body`),i(` template.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Oe,[u(E,{value:l.products,rowClass:d.rowClass,rowStyle:d.rowStyle,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`},{body:b(e=>[u(te,{value:e.data.quantity,severity:d.stockSeverity(e.data)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`value`,`rowClass`,`rowStyle`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ae=d(De,[[`render`,ke]]),je={data(){return{products:null,selectedProduct:null,menuModel:[{label:`View`,icon:`pi pi-fw pi-search`,command:()=>this.viewProduct(this.selectedProduct)},{label:`Delete`,icon:`pi pi-fw pi-times`,command:()=>this.deleteProduct(this.selectedProduct)}],code:{basic:`
<ContextMenu ref="cm" :model="menuModel" @hide="selectedProduct = null" />
<DataTable v-model:contextMenuSelection="selectedProduct" :value="products" contextMenu
        @row-contextmenu="onRowContextMenu" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="price" header="Price">
        <template #body="slotProps">
            {{ formatCurrency(slotProps.data.price) }}
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <ContextMenu ref="cm" :model="menuModel" @hide="selectedProduct = null" />
        <DataTable :value="products" contextMenu v-model:contextMenuSelection="selectedProduct"
                @rowContextmenu="onRowContextMenu" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="price" header="Price">
                <template #body="slotProps">
                    {{formatCurrency(slotProps.data.price)}}
            </template>
            </Column>
        </DataTable>
        <Toast />
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            selectedProduct: null,
            menuModel: [
                {label: 'View', icon: 'pi pi-fw pi-search', command: () => this.viewProduct(this.selectedProduct)},
                {label: 'Delete', icon: 'pi pi-fw pi-times', command: () => this.deleteProduct(this.selectedProduct)}
            ]
        }
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        onRowContextMenu(event) {
            this.$refs.cm.show(event.originalEvent);
        },
        viewProduct(product) {
            this.$toast.add({severity: 'info', summary: 'Product Selected', detail: product.name, life: 3000});
        },
        deleteProduct(product) {
            this.products = this.products.filter((p) => p.id !== product.id);
            this.$toast.add({severity: 'error', summary: 'Product Deleted', detail: product.name, life: 3000});
            this.selectedProduct = null;
        },
        formatCurrency(value) {
            return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card">
        <ContextMenu ref="cm" :model="menuModel" @hide="selectedProduct = null" />
        <DataTable :value="products" contextMenu v-model:contextMenuSelection="selectedProduct"
                @rowContextmenu="onRowContextMenu" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="price" header="Price">
                <template #body="slotProps">
                    {{formatCurrency(slotProps.data.price)}}
                </template>
                </Column>
        </DataTable>
        <Toast />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const cm = ref();
const toast = useToast();
const products = ref();
const selectedProduct = ref();
const menuModel = ref([
    {label: 'View', icon: 'pi pi-fw pi-search', command: () => viewProduct(selectedProduct)},
    {label: 'Delete', icon: 'pi pi-fw pi-times', command: () => deleteProduct(selectedProduct)}
]);
const onRowContextMenu = (event) => {
    cm.value.show(event.originalEvent);
};
const viewProduct = (product) => {
    toast.add({severity: 'info', summary: 'Product Selected', detail: product.value.name, life: 3000});
};
const deleteProduct = (product) => {
    products.value = products.value.filter((p) => p.id !== product.value.id);
    toast.add({severity: 'error', summary: 'Product Deleted', detail: product.value.name, life: 3000});
    selectedProduct.value = null;
};
const formatCurrency = (value) => {
    return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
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
...`}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},onRowContextMenu(e){this.$refs.cm.show(e.originalEvent)},viewProduct(e){this.$toast.add({severity:`info`,summary:`Product Selected`,detail:e.name,life:3e3})},deleteProduct(e){this.products=this.products.filter(t=>t.id!==e.id),this.$toast.add({severity:`error`,summary:`Product Deleted`,detail:e.name,life:3e3}),this.selectedProduct=null},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},Me={class:`card`};function Ne(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[2]||=[r(`p`,null,[i(` DataTable has exclusive integration with ContextMenu using the `),r(`i`,null,`contextMenu`),i(` event to open a menu on right click along with `),r(`i`,null,`contextMenuSelection`),i(` property and `),r(`i`,null,`row-contextmenu`),i(` event to control the selection via the menu. `)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,Me,[u(ne,{ref:`cm`,model:d.menuModel,onHide:n[0]||=e=>d.selectedProduct=null},null,8,[`model`]),u(E,{contextMenuSelection:d.selectedProduct,"onUpdate:contextMenuSelection":n[1]||=e=>d.selectedProduct=e,value:d.products,contextMenu:``,onRowContextmenu:f.onRowContextMenu,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`price`,header:`Price`},{body:b(e=>[i(a(f.formatCurrency(e.data.price)),1)]),_:1})]),_:1},8,[`contextMenuSelection`,`value`,`onRowContextmenu`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`ProductService`]},null,8,[`code`])],64)}var Pe=d(je,[[`render`,Ne]]),Fe={data(){return{products:null,columns:null,code:{basic:`
<DataTable :value="products" tableStyle="min-width: 50rem">
    <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            columns: null
        };
    },
    created() {
        this.columns = [
            { field: 'code', header: 'Code' },
            { field: 'name', header: 'Name' },
            { field: 'category', header: 'Category' },
            { field: 'quantity', header: 'Quantity' }
        ];
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const columns = [
    { field: 'code', header: 'Code' },
    { field: 'name', header: 'Name' },
    { field: 'category', header: 'Category' },
    { field: 'quantity', header: 'Quantity' }
];

<\/script>
`,data:`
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
        `}}},created(){this.columns=[{field:`code`,header:`Code`},{field:`name`,header:`Name`},{field:`category`,header:`Category`},{field:`quantity`,header:`Quantity`}]},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Ie={class:`card`};function Le(e,n,i,a,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,`Columns can be created programmatically.`,-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Ie,[u(E,{value:l.products,tableStyle:`min-width: 50rem`},{default:b(()=>[(_(!0),t(s,null,f(l.columns,e=>(_(),c(D,{key:e.field,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Re=d(Fe,[[`render`,Le]]),ze={data(){return{products:null,code:{basic:`
<DataTable :value="products" ref="dt" tableStyle="min-width: 50rem">
    <template #header>
        <div class="text-end pb-4">
            <Button icon="pi pi-external-link" label="Export" @click="exportCSV($event)" />
        </div>
    </template>
    <Column field="code" header="Code" exportHeader="Product Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div>
        <DataTable :value="products" ref="dt" tableStyle="min-width: 50rem">
            <template #header>
                <div class="text-end pb-4">
                    <Button icon="pi pi-external-link" label="Export" @click="exportCSV($event)" />
                </div>
            </template>
            <Column field="code" header="Code" exportHeader="Product Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null
        }
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        exportCSV() {
            this.$refs.dt.exportCSV();
        }
    }
}
<\/script>

`,composition:`
<template>
    <div>
        <DataTable :value="products" ref="dt" tableStyle="min-width: 50rem">
            <template #header>
                <div class="text-end pb-4">
                    <Button icon="pi pi-external-link" label="Export" @click="exportCSV($event)" />
                </div>
            </template>
            <Column field="code" header="Code" exportHeader="Product Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const dt = ref();
const products = ref();
const exportCSV = () => {
    dt.value.exportCSV();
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
...`}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},exportCSV(){this.$refs.dt.exportCSV()}}},Be={class:`card`},Ve={class:`text-end pb-4`};function He(e,n,i,a,c,l){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,`DataTable can export its data to CSV format.`,-1)]]),_:1},16),u(p,{onLoad:l.loadDemoData},{default:b(()=>[r(`div`,Be,[u(E,{ref:`dt`,value:c.products,tableStyle:`min-width: 50rem`},{header:b(()=>[r(`div`,Ve,[u(y,{icon:`pi pi-external-link`,label:`Export`,onClick:n[0]||=e=>l.exportCSV(e)})])]),default:b(()=>[u(D,{field:`code`,header:`Code`,exportHeader:`Product Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:c.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ue=d(ze,[[`render`,He]]),We={data(){return{products:null,code:{basic:`
<DataTable :value="products" showGridlines tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" showGridlines tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" showGridlines tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Ge={class:`card`};function Ke(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Enabling `),r(`i`,null,`showGridlines`),i(` displays borders between cells.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Ge,[u(E,{value:l.products,showGridlines:``,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var qe=d(We,[[`render`,Ke]]),Je={data(){return{code:{basic:`
import DataTable from '@wawjs/vue-prime/datatable';
import Column from '@wawjs/vue-prime/column';
import ColumnGroup from '@wawjs/vue-prime/columngroup';   // optional
import Row from '@wawjs/vue-prime/row';                   // optional
`}}}};function Ye(e,n,r,i,a,c){return _(),t(s,null,[u(S,g(o(e.$attrs)),null,16),u(O,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Xe=d(Je,[[`render`,Ye]]),Ze={data(){return{products:null,loading:!1,code:{basic:`
<DataTable :value="products" :loading="true" tableStyle="min-width: 50rem">
    <Column field="code" header="Code" style="width: 25%"></Column>
    <Column field="name" header="Name" style="width: 25%"></Column>
    <Column field="category" header="Category" style="width: 25%"></Column>
    <Column field="quantity" header="Quantity" style="width: 25%"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" :loading="true" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" style="width: 25%"></Column>
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="category" header="Category" style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" style="width: 25%"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" :loading="true" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" style="width: 25%"></Column>
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="category" header="Category" style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();

<\/script>
`,data:`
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
`}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Qe={class:`card`};function $e(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`The `),r(`i`,null,`loading`),i(` property enables a loading mask overlay on the DataTable to indicate data is being processed.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Qe,[u(E,{value:l.products,loading:!0,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`,style:{width:`25%`}}),u(D,{field:`name`,header:`Name`,style:{width:`25%`}}),u(D,{field:`category`,header:`Category`,style:{width:`25%`}}),u(D,{field:`quantity`,header:`Quantity`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var et=d(Ze,[[`render`,$e]]),tt={data(){return{products:null,code:{basic:`
<DataTable :value="products" tableStyle="min-width: 50rem">
    <Column field="code" header="Code">
        <template #body>
            <Skeleton />
        </template>
    </Column>
    <Column field="name" header="Name">
        <template #body>
            <Skeleton />
        </template>
    </Column>
    <Column field="category" header="Category">
        <template #body>
            <Skeleton />
        </template>
    </Column>
    <Column field="quantity" header="Quantity">
        <template #body>
            <Skeleton />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="name" header="Name">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="category" header="Category">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="quantity" header="Quantity">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
export default {
    data() {
        return {
            products: null
        };
    },
    mounted() {
        this.products = Array.from({ length: 10 }).map((_, i) => ({id: i.toString()}));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="name" header="Name">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="category" header="Category">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="quantity" header="Quantity">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

onMounted(() => {
    products.value = Array.from({ length: 10 }).map((_, i) => ({id: i.toString()}));
});

const products = ref();

<\/script>
`}}},methods:{loadDemoData(){this.products=Array.from({length:10}).map((e,t)=>({id:t.toString()}))}}},nt={class:`card`};function rt(e,n,i,a,c,l){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,`Skeleton component can be used as a placeholder during the loading process.`,-1)]]),_:1},16),u(p,{onLoad:l.loadDemoData},{default:b(()=>[r(`div`,nt,[u(E,{value:c.products,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`},{body:b(()=>[u(M)]),_:1}),u(D,{field:`name`,header:`Name`},{body:b(()=>[u(M)]),_:1}),u(D,{field:`category`,header:`Category`},{body:b(()=>[u(M)]),_:1}),u(D,{field:`quantity`,header:`Quantity`},{body:b(()=>[u(M)]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:c.code},null,8,[`code`])],64)}var it=d(tt,[[`render`,rt]]),at={data(){return{columns:null,products:null,code:{basic:`
<DataTable :value="products" :reorderableColumns="true" @columnReorder="onColReorder" @rowReorder="onRowReorder" tableStyle="min-width: 50rem">
    <Column rowReorder headerStyle="width: 3rem" :reorderableColumn="false" />
    <Column v-for="col of columns" :field="col.field" :header="col.header" :key="col.field"></Column>
</DataTable>
`,options:`
<template>
	<div>
        <DataTable :value="products" :reorderableColumns="true" @columnReorder="onColReorder" @rowReorder="onRowReorder" tableStyle="min-width: 50rem">
            <Column rowReorder headerStyle="width: 3rem" :reorderableColumn="false" />
            <Column v-for="col of columns" :field="col.field" :header="col.header" :key="col.field"></Column>
        </DataTable>
        <Toast />
	</div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            columns: null,
            products: null
        }
    },
    created() {
        this.columns = [
            {field: 'code', header: 'Code'},
            {field: 'name', header: 'Name'},
            {field: 'category', header: 'Category'},
            {field: 'quantity', header: 'Quantity'}
        ];
    },
    mounted() {
        ProductService.getProductsMini().then(data => this.products = data);
    },
    methods: {
        onColReorder() {
            this.$toast.add({severity:'success', summary: 'Column Reordered', life: 3000});
        },
        onRowReorder(event) {
            this.products = event.value;
            this.$toast.add({severity:'success', summary: 'Rows Reordered', life: 3000});
        }
    }
}
<\/script>

`,composition:`
<template>
	<div>
        <DataTable :value="products" :reorderableColumns="true" @columnReorder="onColReorder" @rowReorder="onRowReorder" tableStyle="min-width: 50rem">
            <Column rowReorder headerStyle="width: 3rem" :reorderableColumn="false" />
            <Column v-for="col of columns" :field="col.field" :header="col.header" :key="col.field"></Column>
        </DataTable>
        <Toast />
	</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then(data => products.value = data);
});

const toast = useToast();
const columns = ref([
    {field: 'code', header: 'Code'},
    {field: 'name', header: 'Name'},
    {field: 'category', header: 'Category'},
    {field: 'quantity', header: 'Quantity'}
]);
const products = ref();

const onColReorder = () => {
    toast.add({severity:'success', summary: 'Column Reordered', life: 3000});
};
const onRowReorder = (event) => {
    products.value = event.value;
    toast.add({severity:'success', summary: 'Rows Reordered', life: 3000});
};

<\/script>
`,data:`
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
...`}}},created(){this.columns=[{field:`code`,header:`Code`},{field:`name`,header:`Name`},{field:`category`,header:`Category`},{field:`quantity`,header:`Quantity`}]},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},onColReorder(){this.$toast.add({severity:`success`,summary:`Column Reordered`,life:3e3})},onRowReorder(e){this.products=e.value,this.$toast.add({severity:`success`,summary:`Rows Reordered`,life:3e3})}}},ot={class:`card`};function st(e,n,a,l,d,m){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Order of the columns and rows can be changed using drag and drop. Column reordering is configured by adding `),r(`i`,null,`reorderableColumns`),i(` property.`)],-1),r(`p`,null,[i(` Similarly, adding `),r(`i`,null,`rowReorder`),i(` property to a column enables draggable rows. For the drag handle a column needs to have `),r(`i`,null,`rowReorder`),i(` property and table needs to have `),r(`i`,null,`row-reorder`),i(` event is required to control the state of the rows after reorder completes. `)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,ot,[u(E,{value:d.products,reorderableColumns:``,onColumnReorder:m.onColReorder,onRowReorder:m.onRowReorder,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{rowReorder:``,headerStyle:`width: 3rem`,reorderableColumn:!1}),(_(!0),t(s,null,f(d.columns,e=>(_(),c(D,{key:e.field,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`,`onColumnReorder`,`onRowReorder`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`ProductService`]},null,8,[`code`])],64)}var ct=d(at,[[`render`,st]]),lt={data(){return{products:null,expandedRows:{},code:{basic:`
<DataTable v-model:expandedRows="expandedRows" :value="products" dataKey="id"
        @rowExpand="onRowExpand" @rowCollapse="onRowCollapse" tableStyle="min-width: 60rem">
    <template #header>
        <div class="flex flex-wrap justify-end gap-2">
            <Button variant="text" icon="pi pi-plus" label="Expand All" @click="expandAll" />
            <Button variant="text" icon="pi pi-minus" label="Collapse All" @click="collapseAll" />
        </div>
    </template>
    <Column expander style="width: 5rem" />
    <Column field="name" header="Name"></Column>
    <Column header="Image">
        <template #body="slotProps">
            <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="shadow-lg" width="64" />
        </template>
    </Column>
    <Column field="price" header="Price">
        <template #body="slotProps">
            {{ formatCurrency(slotProps.data.price) }}
        </template>
    </Column>
    <Column field="category" header="Category"></Column>
    <Column field="rating" header="Reviews">
        <template #body="slotProps">
            <Rating :modelValue="slotProps.data.rating" readonly />
        </template>
    </Column>
    <Column header="Status">
        <template #body="slotProps">
            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data)" />
        </template>
    </Column>
    <template #expansion="slotProps">
        <div class="p-4">
            <h5>Orders for {{ slotProps.data.name }}</h5>
            <DataTable :value="slotProps.data.orders">
                <Column field="id" header="Id" sortable></Column>
                <Column field="customer" header="Customer" sortable></Column>
                <Column field="date" header="Date" sortable></Column>
                <Column field="amount" header="Amount" sortable>
                    <template #body="slotProps">
                        {{ formatCurrency(slotProps.data.amount) }}
                    </template>
                </Column>
                <Column field="status" header="Status" sortable>
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.status.toLowerCase()" :severity="getOrderSeverity(slotProps.data)" />
                    </template>
                </Column>
                <Column headerStyle="width:4rem">
                    <template #body>
                        <Button icon="pi pi-search" />
                    </template>
                </Column>
            </DataTable>
        </div>
    </template>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:expandedRows="expandedRows" :value="products" dataKey="id"
                @rowExpand="onRowExpand" @rowCollapse="onRowCollapse" tableStyle="min-width: 60rem">
            <template #header>
                <div class="flex flex-wrap justify-end gap-2">
                    <Button variant="text" icon="pi pi-plus" label="Expand All" @click="expandAll" />
                    <Button variant="text" icon="pi pi-minus" label="Collapse All" @click="collapseAll" />
                </div>
            </template>
            <Column expander style="width: 5rem" />
            <Column field="name" header="Name"></Column>
            <Column header="Image">
                <template #body="slotProps">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="shadow-lg" width="64" />
                </template>
            </Column>
            <Column field="price" header="Price">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.price) }}
                </template>
            </Column>
            <Column field="category" header="Category"></Column>
            <Column field="rating" header="Reviews">
                <template #body="slotProps">
                    <Rating :modelValue="slotProps.data.rating" readonly />
                </template>
            </Column>
            <Column header="Status">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data)" />
                </template>
            </Column>
            <template #expansion="slotProps">
                <div class="p-4">
                    <h5>Orders for {{ slotProps.data.name }}</h5>
                    <DataTable :value="slotProps.data.orders" >
                        <Column field="id" header="Id" sortable></Column>
                        <Column field="customer" header="Customer" sortable></Column>
                        <Column field="date" header="Date" sortable></Column>
                        <Column field="amount" header="Amount" sortable>
                            <template #body="slotProps">
                                {{ formatCurrency(slotProps.data.amount) }}
                            </template>
                        </Column>
                        <Column field="status" header="Status" sortable>
                            <template #body="slotProps">
                                <Tag :value="slotProps.data.status.toLowerCase()" :severity="getOrderSeverity(slotProps.data)" />
                            </template>
                        </Column>
                        <Column headerStyle="width:4rem">
                            <template #body>
                                <Button icon="pi pi-search" />
                            </template>
                        </Column>
                    </DataTable>
                </div>
            </template>
        </DataTable>
        <Toast />
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            expandedRows: {}
        };
    },
    mounted() {
        ProductService.getProductsWithOrdersSmall().then((data) => (this.products = data));
    },
    methods: {
        onRowExpand(event) {
            this.$toast.add({ severity: 'info', summary: 'Product Expanded', detail: event.data.name, life: 3000 });
        },
        onRowCollapse(event) {
            this.$toast.add({ severity: 'success', summary: 'Product Collapsed', detail: event.data.name, life: 3000 });
        },
        expandAll() {
            this.expandedRows = this.products.reduce((acc, p) => (acc[p.id] = true) && acc, {});
        },
        collapseAll() {
            this.expandedRows = null;
        },
        formatCurrency(value) {
            return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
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
        },
        getOrderSeverity(order) {
            switch (order.status) {
                case 'DELIVERED':
                    return 'success';

                case 'CANCELLED':
                    return 'danger';

                case 'PENDING':
                    return 'warn';

                case 'RETURNED':
                    return 'info';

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
        <DataTable v-model:expandedRows="expandedRows" :value="products" dataKey="id"
                @rowExpand="onRowExpand" @rowCollapse="onRowCollapse" tableStyle="min-width: 60rem">
            <template #header>
                <div class="flex flex-wrap justify-end gap-2">
                    <Button variant="text" icon="pi pi-plus" label="Expand All" @click="expandAll" />
                    <Button variant="text" icon="pi pi-minus" label="Collapse All" @click="collapseAll" />
                </div>
            </template>
            <Column expander style="width: 5rem" />
            <Column field="name" header="Name"></Column>
            <Column header="Image">
                <template #body="slotProps">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="shadow-lg" width="64" />
                </template>
            </Column>
            <Column field="price" header="Price">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.price) }}
                </template>
            </Column>
            <Column field="category" header="Category"></Column>
            <Column field="rating" header="Reviews">
                <template #body="slotProps">
                    <Rating :modelValue="slotProps.data.rating" readonly />
                </template>
            </Column>
            <Column header="Status">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data)" />
                </template>
            </Column>
            <template #expansion="slotProps">
                <div class="p-4">
                    <h5>Orders for {{ slotProps.data.name }}</h5>
                    <DataTable :value="slotProps.data.orders">
                        <Column field="id" header="Id" sortable></Column>
                        <Column field="customer" header="Customer" sortable></Column>
                        <Column field="date" header="Date" sortable></Column>
                        <Column field="amount" header="Amount" sortable>
                            <template #body="slotProps">
                                {{ formatCurrency(slotProps.data.amount) }}
                            </template>
                        </Column>
                        <Column field="status" header="Status" sortable>
                            <template #body="slotProps">
                                <Tag :value="slotProps.data.status.toLowerCase()" :severity="getOrderSeverity(slotProps.data)" />
                            </template>
                        </Column>
                        <Column headerStyle="width:4rem">
                            <template #body>
                                <Button icon="pi pi-search" />
                            </template>
                        </Column>
                    </DataTable>
                </div>
            </template>
        </DataTable>
        <Toast />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { ProductService } from '@/service/ProductService';

const products = ref();
const expandedRows = ref({});
const toast = useToast();

onMounted(() => {
    ProductService.getProductsWithOrdersSmall().then((data) => (products.value = data));
});

const onRowExpand = (event) => {
    toast.add({ severity: 'info', summary: 'Product Expanded', detail: event.data.name, life: 3000 });
};
const onRowCollapse = (event) => {
    toast.add({ severity: 'success', summary: 'Product Collapsed', detail: event.data.name, life: 3000 });
};
const expandAll = () => {
    expandedRows.value = products.value.reduce((acc, p) => (acc[p.id] = true) && acc, {});
};
const collapseAll = () => {
    expandedRows.value = null;
};
const formatCurrency = (value) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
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
const getOrderSeverity = (order) => {
    switch (order.status) {
        case 'DELIVERED':
            return 'success';

        case 'CANCELLED':
            return 'danger';

        case 'PENDING':
            return 'warn';

        case 'RETURNED':
            return 'info';

        default:
            return null;
    }
};

<\/script>
`,data:`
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
    rating: 5,
    orders: [
        {
            id: '1000-0',
            productCode: 'f230fh0g3',
            date: '2020-09-13',
            amount: 65,
            quantity: 1,
            customer: 'David James',
            status: 'PENDING'
        },
        ...
    ]
},
...
`}}},methods:{loadDemoData(){w.getProductsWithOrdersSmall().then(e=>this.products=e)},onRowExpand(e){this.$toast.add({severity:`info`,summary:`Product Expanded`,detail:e.data.name,life:3e3})},onRowCollapse(e){this.$toast.add({severity:`success`,summary:`Product Collapsed`,detail:e.data.name,life:3e3})},expandAll(){this.expandedRows=this.products.reduce((e,t)=>(e[t.id]=!0)&&e,{})},collapseAll(){this.expandedRows=null},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}},getOrderSeverity(e){switch(e.status){case`DELIVERED`:return`success`;case`CANCELLED`:return`danger`;case`PENDING`:return`warn`;case`RETURNED`:return`info`;default:return null}}}},ut={class:`card`},dt={class:`flex flex-wrap justify-end gap-2`},ft=[`src`,`alt`],pt={class:`p-4`};function mt(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,[i(` Row expansion is controlled with `),r(`i`,null,`expandedRows`),i(` property. The column that has the expander element requires `),r(`i`,null,`expander`),i(` property to be enabled. Optional `),r(`i`,null,`rowExpand`),i(` and `),r(`i`,null,`rowCollapse`),i(` events are available as callbacks. `)],-1),r(`p`,null,[i(` Expanded rows can either be an array of row data or when `),r(`i`,null,`dataKey`),i(` is present, an object whose keys are strings referring to the identifier of the row data and values are booleans to represent the expansion state e.g. `),r(`i`,null,`{'1004': true}`),i(`. The `),r(`i`,null,`dataKey`),i(` alternative is more performant for large amounts of data. `)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,ut,[u(E,{expandedRows:d.expandedRows,"onUpdate:expandedRows":n[0]||=e=>d.expandedRows=e,value:d.products,dataKey:`id`,onRowExpand:f.onRowExpand,onRowCollapse:f.onRowCollapse,tableStyle:`min-width: 60rem`},{header:b(()=>[r(`div`,dt,[u(y,{variant:`text`,icon:`pi pi-plus`,label:`Expand All`,onClick:f.expandAll},null,8,[`onClick`]),u(y,{variant:`text`,icon:`pi pi-minus`,label:`Collapse All`,onClick:f.collapseAll},null,8,[`onClick`])])]),expansion:b(e=>[r(`div`,pt,[r(`h5`,null,`Orders for `+a(e.data.name),1),u(E,{value:e.data.orders},{default:b(()=>[u(D,{field:`id`,header:`Id`,sortable:``}),u(D,{field:`customer`,header:`Customer`,sortable:``}),u(D,{field:`date`,header:`Date`,sortable:``}),u(D,{field:`amount`,header:`Amount`,sortable:``},{body:b(e=>[i(a(f.formatCurrency(e.data.amount)),1)]),_:2},1024),u(D,{field:`status`,header:`Status`,sortable:``},{body:b(e=>[u(P,{value:e.data.status.toLowerCase(),severity:f.getOrderSeverity(e.data)},null,8,[`value`,`severity`])]),_:2},1024),u(D,{headerStyle:`width:4rem`},{body:b(()=>[u(y,{icon:`pi pi-search`})]),_:1})]),_:2},1032,[`value`])])]),default:b(()=>[u(D,{expander:``,style:{width:`5rem`}}),u(D,{field:`name`,header:`Name`}),u(D,{header:`Image`},{body:b(e=>[r(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`shadow-lg`,width:`64`},null,8,ft)]),_:1}),u(D,{field:`price`,header:`Price`},{body:b(e=>[i(a(f.formatCurrency(e.data.price)),1)]),_:1}),u(D,{field:`category`,header:`Category`}),u(D,{field:`rating`,header:`Reviews`},{body:b(e=>[u(N,{modelValue:e.data.rating,readonly:``},null,8,[`modelValue`])]),_:1}),u(D,{header:`Status`},{body:b(e=>[u(P,{value:e.data.inventoryStatus,severity:f.getSeverity(e.data)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`expandedRows`,`value`,`onRowExpand`,`onRowCollapse`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`ProductService`]},null,8,[`code`])],64)}var ht=d(lt,[[`render`,mt]]),gt={data(){return{products:null,size:{label:`Normal`,value:`null`},sizeOptions:[{label:`Small`,value:`small`},{label:`Normal`,value:`null`},{label:`Large`,value:`large`}],code:{basic:`
<SelectButton v-model="size" :options="sizeOptions" optionLabel="label" dataKey="label" />
<DataTable :value="products" :size="size.value" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center mb-6">
            <SelectButton v-model="size" :options="sizeOptions" optionLabel="label" dataKey="label" />
        </div>
        <DataTable :value="products" :size="size.value" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            size: { label: 'Normal', value: 'null' },
            sizeOptions: [
                { label: 'Small', value: 'small' },
                { label: 'Normal', value: 'null' },
                { label: 'Large', value: 'large' }
            ]
        };
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center mb-6">
            <SelectButton v-model="size" :options="sizeOptions" optionLabel="label" dataKey="label" />
        </div>
        <DataTable :value="products" :size="size.value" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const size = ref({ label: 'Normal', value: 'null' });
const sizeOptions = ref([
    { label: 'Small', value: 'small' },
    { label: 'Normal', value: 'null' },
    { label: 'Large', value: 'large' }
]);

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},_t={class:`card`},vt={class:`flex justify-center mb-6`};function yt(e,n,i,a,c,l){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,`In addition to a regular table, alternatives with alternative sizes are available.`,-1)]]),_:1},16),u(p,{onLoad:l.loadDemoData},{default:b(()=>[r(`div`,_t,[r(`div`,vt,[u(F,{modelValue:c.size,"onUpdate:modelValue":n[0]||=e=>c.size=e,options:c.sizeOptions,optionLabel:`label`,dataKey:`label`},null,8,[`modelValue`,`options`])]),u(E,{value:c.products,size:c.size.value,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`,`size`])])]),_:1},8,[`onLoad`]),u(O,{code:c.code,service:[`ProductService`]},null,8,[`code`])],64)}var bt=d(gt,[[`render`,yt]]),xt={data(){return{customers:null,selectedCustomer:null,filters:null,representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],code:{basic:`
<DataTable v-model:filters="filters" v-model:selection="selectedCustomer" :value="customers"
    stateStorage="session" stateKey="dt-state-demo-session" paginator :rows="5" filterDisplay="menu"
    selectionMode="single" dataKey="id" :globalFilterFields="['name', 'country.name', 'representative.name', 'status']" tableStyle="min-width: 50rem">
    <template #header>
        <IconField>
            <InputIcon>
                <i class="pi pi-search" />
            </InputIcon>
            <InputText v-model="filters['global'].value" placeholder="Global Search" />
        </IconField>
    </template>
    <Column field="name" header="Name" sortable style="width: 25%">
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
        </template>
    </Column>
    <Column header="Country" sortable sortField="country.name" filterField="country.name" filterMatchMode="contains" style="width: 25%">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                <span>{{ data.country.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
        </template>
    </Column>
    <Column header="Representative" sortable sortField="representative.name" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="width: 25%">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                <span>{{ data.representative.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel }">
            <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                <template #option="slotProps">
                    <div class="flex items-center gap-2">
                        <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                        <span>{{ slotProps.option.name }}</span>
                    </div>
                </template>
            </MultiSelect>
        </template>
    </Column>
    <Column field="status" header="Status" sortable filterMatchMode="equals" style="width: 25%">
        <template #body="{ data }">
            <Tag :value="data.status" :severity="getSeverity(data.status)" />
        </template>
        <template #filter="{ filterModel }">
            <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                <template #option="slotProps">
                    <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                </template>
            </Select>
        </template>
    </Column>
    <template #empty> No customers found. </template>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" v-model:selection="selectedCustomer" :value="customers"
                stateStorage="session" stateKey="dt-state-demo-session" paginator :rows="5" filterDisplay="menu"
                selectionMode="single" dataKey="id" :globalFilterFields="['name', 'country.name', 'representative.name', 'status']" tableStyle="min-width: 50rem">
            <template #header>
                <IconField>
                    <InputIcon>
                        <i class="pi pi-search" />
                    </InputIcon>
                    <InputText v-model="filters['global'].value" placeholder="Global Search" />
                </IconField>
            </template>
            <Column field="name" header="Name" sortable style="width: 25%">
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" sortable sortField="country.name" filterField="country.name" filterMatchMode="contains" style="width: 25%">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
                </template>
            </Column>
            <Column header="Representative" sortable sortField="representative.name" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="width: 25%">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column field="status" header="Status" sortable filterMatchMode="equals" style="width: 25%">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel }">
                    <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <template #empty> No customers found. </template>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';
import { FilterMatchMode, FilterOperator } from '@wawjs/vue-prime-core/api';

export default {
    data() {
        return {
            customers: null,
            selectedCustomer: null,
            filters: null,
            representatives: [
                { name: 'Amy Elsner', image: 'amyelsner.png' },
                { name: 'Anna Fali', image: 'annafali.png' },
                { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
                { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
                { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
                { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
                { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
                { name: 'Onyama Limba', image: 'onyamalimba.png' },
                { name: 'Stephen Shaw', image: 'stephenshaw.png' },
                { name: 'XuXue Feng', image: 'xuxuefeng.png' }
            ],
            statuses: ['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal']
        };
    },
    created() {
        this.initFilters();
    },
    mounted() {
        CustomerService.getCustomersSmall().then((data) => (this.customers = data));
    },
    methods: {
        initFilters() {
            this.filters = {
                global: { value: null, matchMode: FilterMatchMode.CONTAINS },
                name: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                'country.name': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                representative: { value: null, matchMode: FilterMatchMode.IN },
                status: { operator: FilterOperator.OR, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] }
            };
        },
        getSeverity(status) {
            switch (status) {
                case 'unqualified':
                    return 'danger';

                case 'qualified':
                    return 'success';

                case 'new':
                    return 'info';

                case 'negotiation':
                    return 'warn';

                case 'renewal':
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" v-model:selection="selectedCustomer" :value="customers"
                stateStorage="session" stateKey="dt-state-demo-session" paginator :rows="5" filterDisplay="menu"
                selectionMode="single" dataKey="id" :globalFilterFields="['name', 'country.name', 'representative.name', 'status']" tableStyle="min-width: 50rem">
            <template #header>
                <IconField>
                <InputIcon>
                    <i class="pi pi-search" />
                </InputIcon>
                <InputText v-model="filters['global'].value" placeholder="Global Search" />
            </IconField>
            </template>
            <Column field="name" header="Name" sortable style="width: 25%">
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" sortable sortField="country.name" filterField="country.name" filterMatchMode="contains" style="width: 25%">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
                </template>
            </Column>
            <Column header="Representative" sortable sortField="representative.name" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="width: 25%">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column field="status" header="Status" sortable filterMatchMode="equals" style="width: 25%">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel }">
                    <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <template #empty> No customers found. </template>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';
import { FilterMatchMode, FilterOperator } from '@wawjs/vue-prime-core/api';

const customers = ref();
const selectedCustomer = ref();
const filters = ref(
    {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        'country.name': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        representative: { value: null, matchMode: FilterMatchMode.IN },
        status: { operator: FilterOperator.OR, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] }
    }
);
const representatives = ref([
    { name: 'Amy Elsner', image: 'amyelsner.png' },
    { name: 'Anna Fali', image: 'annafali.png' },
    { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
    { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
    { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
    { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
    { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
    { name: 'Onyama Limba', image: 'onyamalimba.png' },
    { name: 'Stephen Shaw', image: 'stephenshaw.png' },
    { name: 'XuXue Feng', image: 'xuxuefeng.png' }
]);
const statuses = ref(['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal']);

onMounted(() => {
    CustomerService.getCustomersSmall().then((data) => (customers.value = data));
});

const getSeverity = (status) => {
    switch (status) {
        case 'unqualified':
            return 'danger';

        case 'qualified':
            return 'success';

        case 'new':
            return 'info';

        case 'negotiation':
            return 'warn';

        case 'renewal':
            return null;
    }
};

<\/script>
`,data:`
/* CustomerService */
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...`}}},created(){this.initFilters()},methods:{loadDemoData(){I.getCustomersSmall().then(e=>this.customers=e)},initFilters(){this.filters={global:{value:null,matchMode:n.CONTAINS},name:{operator:T.AND,constraints:[{value:null,matchMode:n.STARTS_WITH}]},"country.name":{operator:T.AND,constraints:[{value:null,matchMode:n.STARTS_WITH}]},representative:{value:null,matchMode:n.IN},status:{operator:T.OR,constraints:[{value:null,matchMode:n.EQUALS}]}}},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},St={class:`card`},Ct={class:`flex items-center gap-2`},wt={class:`flex items-center gap-2`},Tt=[`alt`,`src`],Et={class:`flex items-center gap-2`},Dt=[`alt`,`src`];function Ot(n,c,l,d,f,m){return _(),t(s,null,[u(S,g(o(n.$attrs)),{default:b(()=>[...c[3]||=[r(`p`,null,`Stateful table allows keeping the state such as page, sort and filtering either at local storage or session storage so that when the page is visited again, table would render the data using the last settings.`,-1),r(`p`,null,[i(` Change the state of the table e.g paginate, navigate away and then return to this table again to test this feature, the setting is set as `),r(`i`,null,`session`),i(` with the `),r(`i`,null,`stateStorage`),i(` property so that Table retains the state until the browser is closed. Other alternative is `),r(`i`,null,`local`),i(` referring to `),r(`i`,null,`localStorage`),i(` for an extended lifetime. `)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,St,[u(E,{filters:f.filters,"onUpdate:filters":c[1]||=e=>f.filters=e,selection:f.selectedCustomer,"onUpdate:selection":c[2]||=e=>f.selectedCustomer=e,value:f.customers,stateStorage:`session`,stateKey:`dt-state-demo-session`,paginator:``,rows:5,filterDisplay:`menu`,selectionMode:`single`,dataKey:`id`,globalFilterFields:[`name`,`country.name`,`representative.name`,`status`],tableStyle:`min-width: 50rem`},{header:b(()=>[u(L,null,{default:b(()=>[u(R,null,{default:b(()=>[...c[4]||=[r(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),u(z,{modelValue:f.filters.global.value,"onUpdate:modelValue":c[0]||=e=>f.filters.global.value=e,placeholder:`Global Search`},null,8,[`modelValue`])]),_:1})]),empty:b(()=>[...c[5]||=[i(` No customers found. `,-1)]]),default:b(()=>[u(D,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}},{filter:b(({filterModel:e})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Country`,sortable:``,sortField:`country.name`,filterField:`country.name`,filterMatchMode:`contains`,style:{width:`25%`}},{body:b(({data:t})=>[r(`div`,Ct,[r(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.country.code}`),style:{width:`24px`}},null,2),r(`span`,null,a(t.country.name),1)])]),filter:b(({filterModel:e})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Representative`,sortable:``,sortField:`representative.name`,filterField:`representative`,showFilterMatchModes:!1,filterMenuStyle:{width:`14rem`},style:{width:`25%`}},{body:b(({data:e})=>[r(`div`,wt,[r(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,Tt),r(`span`,null,a(e.representative.name),1)])]),filter:b(({filterModel:e})=>[u(j,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:f.representatives,optionLabel:`name`,placeholder:`Any`},{option:b(e=>[r(`div`,Et,[r(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,Dt),r(`span`,null,a(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),u(D,{field:`status`,header:`Status`,sortable:``,filterMatchMode:`equals`,style:{width:`25%`}},{body:b(({data:e})=>[u(P,{value:e.status,severity:m.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:b(({filterModel:e})=>[u(B,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:f.statuses,placeholder:`Select One`,showClear:``},{option:b(e=>[u(P,{value:e.option,severity:m.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1})]),_:1},8,[`filters`,`selection`,`value`])])]),_:1},8,[`onLoad`]),u(O,{code:f.code,service:[`CustomerService`]},null,8,[`code`])],64)}var kt=d(xt,[[`render`,Ot]]),At={data(){return{products:null,code:{basic:`
<DataTable :value="products" stripedRows tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" stripedRows tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" stripedRows tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},jt={class:`card`};function Mt(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Alternating rows are displayed when `),r(`i`,null,`stripedRows`),i(` property is present.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,jt,[u(E,{value:l.products,stripedRows:``,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Nt=d(At,[[`render`,Mt]]),Pt={data(){return{products:null,code:{basic:`
<DataTable :value="products" tableStyle="min-width: 50rem">
    <template #header>
        <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="text-xl font-bold">Products</span>
            <Button icon="pi pi-refresh" rounded raised />
        </div>
    </template>
    <Column field="name" header="Name"></Column>
    <Column header="Image">
        <template #body="slotProps">
            <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="w-24 rounded" />
        </template>
    </Column>
    <Column field="price" header="Price">
        <template #body="slotProps">
            {{ formatCurrency(slotProps.data.price) }}
        </template>
    </Column>
    <Column field="category" header="Category"></Column>
    <Column field="rating" header="Reviews">
        <template #body="slotProps">
            <Rating :modelValue="slotProps.data.rating" readonly />
        </template>
    </Column>
    <Column header="Status">
        <template #body="slotProps">
            <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data)" />
        </template>
    </Column>
    <template #footer> In total there are {{ products ? products.length : 0 }} products. </template>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <template #header>
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xl font-bold">Products</span>
                    <Button icon="pi pi-refresh" rounded raised />
                </div>
            </template>
            <Column field="name" header="Name"></Column>
            <Column header="Image">
                <template #body="slotProps">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="w-24 rounded" />
                </template>
            </Column>
            <Column field="price" header="Price">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.price) }}
                </template>
            </Column>
            <Column field="category" header="Category"></Column>
            <Column field="rating" header="Reviews">
                <template #body="slotProps">
                    <Rating :modelValue="slotProps.data.rating" readonly />
                </template>
            </Column>
            <Column header="Status">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data)" />
                </template>
            </Column>
            <template #footer> In total there are {{ products ? products.length : 0 }} products. </template>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        formatCurrency(value) {
            return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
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
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <template #header>
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xl font-bold">Products</span>
                    <Button icon="pi pi-refresh" rounded raised />
                </div>
            </template>
            <Column field="name" header="Name"></Column>
            <Column header="Image">
                <template #body="slotProps">
                    <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="w-24 rounded" />
                </template>
            </Column>
            <Column field="price" header="Price">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.price) }}
                </template>
            </Column>
            <Column field="category" header="Category"></Column>
            <Column field="rating" header="Reviews">
                <template #body="slotProps">
                    <Rating :modelValue="slotProps.data.rating" readonly />
                </template>
            </Column>
            <Column header="Status">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getSeverity(slotProps.data)" />
                </template>
            </Column>
            <template #footer> In total there are {{ products ? products.length : 0 }} products. </template>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const formatCurrency = (value) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},Ft={class:`card`},It={class:`flex flex-wrap items-center justify-between gap-2`},Lt=[`src`,`alt`];function Rt(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Custom content at `),r(`i`,null,`header`),i(` and `),r(`i`,null,`footer`),i(` sections are supported via templating.`)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,Ft,[u(E,{value:d.products,tableStyle:`min-width: 50rem`},{header:b(()=>[r(`div`,It,[n[1]||=r(`span`,{class:`text-xl font-bold`},`Products`,-1),u(y,{icon:`pi pi-refresh`,rounded:``,raised:``})])]),footer:b(()=>[i(` In total there are `+a(d.products?d.products.length:0)+` products. `,1)]),default:b(()=>[u(D,{field:`name`,header:`Name`}),u(D,{header:`Image`},{body:b(e=>[r(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`w-24 rounded`},null,8,Lt)]),_:1}),u(D,{field:`price`,header:`Price`},{body:b(e=>[i(a(f.formatCurrency(e.data.price)),1)]),_:1}),u(D,{field:`category`,header:`Category`}),u(D,{field:`rating`,header:`Reviews`},{body:b(e=>[u(N,{modelValue:e.data.rating,readonly:``},null,8,[`modelValue`])]),_:1}),u(D,{header:`Status`},{body:b(e=>[u(P,{value:e.data.inventoryStatus,severity:f.getSeverity(e.data)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`ProductService`]},null,8,[`code`])],64)}var zt=d(Pt,[[`render`,Rt]]),Bt={data(){return{products:null,code:{basic:`
<DataTable :value="products" resizableColumns columnResizeMode="expand" showGridlines tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" resizableColumns columnResizeMode="expand" showGridlines tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" resizableColumns columnResizeMode="expand" showGridlines tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then(data => products.value = data);
});

const products = ref();
<\/script>
`,data:`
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
...`}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Vt={class:`card`};function Ht(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Setting `),r(`i`,null,`columnResizeMode`),i(` as `),r(`i`,null,`expand`),i(` changes the table width as well.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Vt,[u(E,{value:l.products,resizableColumns:``,columnResizeMode:`expand`,showGridlines:``,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ut=d(Bt,[[`render`,Ht]]),Wt={data(){return{products:null,code:{basic:`
<DataTable :value="products" resizableColumns columnResizeMode="fit" showGridlines tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" resizableColumns columnResizeMode="fit" showGridlines tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" resizableColumns columnResizeMode="fit" showGridlines tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then(data => products.value = data);
});

const products = ref();
<\/script>
`,data:`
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
...`}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Gt={class:`card`};function Kt(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(` Columns can be resized with drag and drop when `),r(`i`,null,`resizableColumns`),i(` is enabled. Default resize mode is `),r(`i`,null,`fit`),i(` that does not change the overall table width. `)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Gt,[u(E,{value:l.products,resizableColumns:``,columnResizeMode:`fit`,showGridlines:``,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var qt=d(Wt,[[`render`,Kt]]),Jt={data(){return{products:null,columns:[{field:`code`,header:`Code`},{field:`name`,header:`Name`},{field:`quantity`,header:`Quantity`},{field:`price`,header:`Price`}],code:{basic:`
<DataTable :value="products" editMode="cell" @cell-edit-complete="onCellEditComplete"
    :pt="{
        table: { style: 'min-width: 50rem' },
        column: {
            bodycell: ({ state }) => ({
                class: [{ '!py-0': state['d_editing'] }]
            })
        }
    }"
>
    <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header" style="width: 25%">
        <template #body="{ data, field }">
            {{ field === 'price' ? formatCurrency(data[field]) : data[field] }}
        </template>
        <template #editor="{ data, field }">
            <template v-if="field !== 'price'">
                <InputText v-model="data[field]" autofocus fluid />
            </template>
            <template v-else>
                <InputNumber v-model="data[field]" mode="currency" currency="USD" locale="en-US" autofocus fluid />
            </template>
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" editMode="cell" @cell-edit-complete="onCellEditComplete"
            :pt="{
                table: { style: 'min-width: 50rem' },
                column: {
                    bodycell: ({ state }) => ({
                        class: [{ '!py-0': state['d_editing'] }]
                    })
                }
            }"
        >
            <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header" style="width: 25%">
                <template #body="{ data, field }">
                    {{ field === 'price' ? formatCurrency(data[field]) : data[field] }}
                </template>
                <template #editor="{ data, field }">
                    <template v-if="field !== 'price'">
                        <InputText v-model="data[field]" autofocus fluid />
                    </template>
                    <template v-else>
                        <InputNumber v-model="data[field]" mode="currency" currency="USD" locale="en-US" autofocus fluid />
                    </template>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            columns: [
                { field: 'code', header: 'Code' },
                { field: 'name', header: 'Name' },
                { field: 'quantity', header: 'Quantity' },
                { field: 'price', header: 'Price' }
            ]
        };
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        onCellEditComplete(event) {
            let { data, newValue, field } = event;

            switch (field) {
                case 'quantity':
                case 'price':
                    if (this.isPositiveInteger(newValue)) data[field] = newValue;
                    else event.preventDefault();
                    break;

                default:
                    if (newValue.trim().length > 0) data[field] = newValue;
                    else event.preventDefault();
                    break;
            }
        },
        isPositiveInteger(val) {
            let str = String(val);

            str = str.trim();

            if (!str) {
                return false;
            }

            str = str.replace(/^0+/, '') || '0';
            var n = Math.floor(Number(str));

            return n !== Infinity && String(n) === str && n >= 0;
        },
        formatCurrency(value) {
            return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" editMode="cell" @cell-edit-complete="onCellEditComplete"
            :pt="{
                table: { style: 'min-width: 50rem' },
                column: {
                    bodycell: ({ state }) => ({
                        class: [{ '!py-0': state['d_editing'] }]
                    })
                }
            }"
        >
            <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header" style="width: 25%">
                <template #body="{ data, field }">
                    {{ field === 'price' ? formatCurrency(data[field]) : data[field] }}
                </template>
                <template #editor="{ data, field }">
                    <template v-if="field !== 'price'">
                        <InputText v-model="data[field]" autofocus fluid />
                    </template>
                    <template v-else>
                        <InputNumber v-model="data[field]" mode="currency" currency="USD" locale="en-US" autofocus fluid />
                    </template>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

const products = ref();
const columns = ref([
    { field: 'code', header: 'Code' },
    { field: 'name', header: 'Name' },
    { field: 'quantity', header: 'Quantity' },
    { field: 'price', header: 'Price' }
]);

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const onCellEditComplete = (event) => {
    let { data, newValue, field } = event;

    switch (field) {
        case 'quantity':
        case 'price':
            if (isPositiveInteger(newValue)) data[field] = newValue;
            else event.preventDefault();
            break;

        default:
            if (newValue.trim().length > 0) data[field] = newValue;
            else event.preventDefault();
            break;
    }
};
const isPositiveInteger = (val) => {
    let str = String(val);

    str = str.trim();

    if (!str) {
        return false;
    }

    str = str.replace(/^0+/, '') || '0';
    var n = Math.floor(Number(str));

    return n !== Infinity && String(n) === str && n >= 0;
};
const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},onCellEditComplete(e){let{data:t,newValue:n,field:r}=e;switch(r){case`quantity`:case`price`:this.isPositiveInteger(n)?t[r]=n:e.preventDefault();break;default:n.trim().length>0?t[r]=n:e.preventDefault()}},isPositiveInteger(e){let t=String(e);if(t=t.trim(),!t)return!1;t=t.replace(/^0+/,``)||`0`;var n=Math.floor(Number(t));return n!==1/0&&String(n)===t&&n>=0},formatCurrency(e){return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e)}}},Yt={class:`card`};function Xt(e,n,l,d,m,h){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Cell editing is enabled by setting `),r(`i`,null,`editMode`),i(` as `),r(`i`,null,`cell`),i(`, defining input elements with `),r(`i`,null,`editor`),i(` templating of a Column and implementing `),r(`i`,null,`cell-edit-complete`),i(` to update the state.`)],-1)]]),_:1},16),u(p,{onLoad:h.loadDemoData},{default:b(()=>[r(`div`,Yt,[u(E,{value:m.products,editMode:`cell`,onCellEditComplete:h.onCellEditComplete,pt:{table:{style:`min-width: 50rem`},column:{bodycell:({state:e})=>({class:[{"!py-0":e.d_editing}]})}}},{default:b(()=>[(_(!0),t(s,null,f(m.columns,e=>(_(),c(D,{key:e.field,field:e.field,header:e.header,style:{width:`25%`}},{body:b(({data:e,field:t})=>[i(a(t===`price`?h.formatCurrency(e[t]):e[t]),1)]),editor:b(({data:e,field:t})=>[t===`price`?(_(),c(V,{key:1,modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,mode:`currency`,currency:`USD`,locale:`en-US`,autofocus:``,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])):(_(),c(z,{key:0,modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,autofocus:``,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`]))]),_:1},8,[`field`,`header`]))),128))]),_:1},8,[`value`,`onCellEditComplete`,`pt`])])]),_:1},8,[`onLoad`]),u(O,{code:m.code,service:[`ProductService`],dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var Zt=d(Jt,[[`render`,Xt]]),Qt={data(){return{products:null,editingRows:[],statuses:[{label:`In Stock`,value:`INSTOCK`},{label:`Low Stock`,value:`LOWSTOCK`},{label:`Out of Stock`,value:`OUTOFSTOCK`}],code:{basic:`
<DataTable v-model:editingRows="editingRows" :value="products" editMode="row" dataKey="id" @row-edit-save="onRowEditSave"
    :pt="{
        table: { style: 'min-width: 50rem' },
        column: {
            bodycell: ({ state }) => ({
                style:  state['d_editing']&&'padding-top: 0.75rem; padding-bottom: 0.75rem'
            })
        }
    }"
>
    <Column field="code" header="Code" style="width: 20%">
        <template #editor="{ data, field }">
            <InputText v-model="data[field]" />
        </template>
    </Column>
    <Column field="name" header="Name" style="width: 20%">
        <template #editor="{ data, field }">
            <InputText v-model="data[field]" fluid />
        </template>
    </Column>
    <Column field="inventoryStatus" header="Status" style="width: 20%">
        <template #editor="{ data, field }">
            <Select v-model="data[field]" :options="statuses" optionLabel="label" optionValue="value" placeholder="Select a Status" fluid>
                <template #option="slotProps">
                    <Tag :value="slotProps.option.value" :severity="getStatusLabel(slotProps.option.value)" />
                </template>
            </Select>
        </template>
        <template #body="slotProps">
            <Tag :value="slotProps.data.inventoryStatus" :severity="getStatusLabel(slotProps.data.inventoryStatus)" />
        </template>
    </Column>
    <Column field="price" header="Price" style="width: 20%">
        <template #body="{ data, field }">
            {{ formatCurrency(data[field]) }}
        </template>
        <template #editor="{ data, field }">
            <InputNumber v-model="data[field]" mode="currency" currency="USD" locale="en-US" fluid />
        </template>
    </Column>
    <Column :rowEditor="true" style="width: 10%; min-width: 8rem" bodyStyle="text-align:center"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:editingRows="editingRows" :value="products" editMode="row" dataKey="id" @row-edit-save="onRowEditSave"
            :pt="{
                table: { style: 'min-width: 50rem' },
                column: {
                    bodycell: ({ state }) => ({
                        style:  state['d_editing']&&'padding-top: 0.75rem; padding-bottom: 0.75rem'
                    })
                }
            }"
        >
            <Column field="code" header="Code" style="width: 20%">
                <template #editor="{ data, field }">
                    <InputText v-model="data[field]" fluid />
                </template>
            </Column>
            <Column field="name" header="Name" style="width: 20%">
                <template #editor="{ data, field }">
                    <InputText v-model="data[field]" fluid />
                </template>
            </Column>
            <Column field="inventoryStatus" header="Status" style="width: 20%">
                <template #editor="{ data, field }">
                    <Select v-model="data[field]" :options="statuses" optionLabel="label" optionValue="value" placeholder="Select a Status" fluid>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option.value" :severity="getStatusLabel(slotProps.option.value)" />
                        </template>
                    </Select>
                </template>
                <template #body="slotProps">
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getStatusLabel(slotProps.data.inventoryStatus)" />
                </template>
            </Column>
            <Column field="price" header="Price" style="width: 20%">
                <template #body="{ data, field }">
                    {{ formatCurrency(data[field]) }}
                </template>
                <template #editor="{ data, field }">
                    <InputNumber v-model="data[field]" mode="currency" currency="USD" locale="en-US" fluid />
                </template>
            </Column>
            <Column :rowEditor="true" style="width: 10%; min-width: 8rem" bodyStyle="text-align:center"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            editingRows: [],
            statuses: [
                { label: 'In Stock', value: 'INSTOCK' },
                { label: 'Low Stock', value: 'LOWSTOCK' },
                { label: 'Out of Stock', value: 'OUTOFSTOCK' }
            ]
        };
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        onRowEditSave(event) {
            let { newData, index } = event;

            this.products[index] = newData;
        },
        getStatusLabel(status) {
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
        },
        formatCurrency(value) {
            return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:editingRows="editingRows" :value="products" editMode="row" dataKey="id" @row-edit-save="onRowEditSave"
            :pt="{
                table: { style: 'min-width: 50rem' },
                column: {
                    bodycell: ({ state }) => ({
                        style:  state['d_editing']&&'padding-top: 0.75rem; padding-bottom: 0.75rem'
                    })
                }
            }"
        >
            <Column field="code" header="Code" style="width: 20%">
                <template #editor="{ data, field }">
                    <InputText v-model="data[field]" fluid />
                </template>
            </Column>
            <Column field="name" header="Name" style="width: 20%">
                <template #editor="{ data, field }">
                    <InputText v-model="data[field]" fluid />
                </template>
            </Column>
            <Column field="inventoryStatus" header="Status" style="width: 20%">
                <template #editor="{ data, field }">
                    <Select v-model="data[field]" :options="statuses" optionLabel="label" optionValue="value" placeholder="Select a Status" fluid>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option.value" :severity="getStatusLabel(slotProps.option.value)" />
                        </template>
                    </Select>
                </template>
                <template #body="slotProps">
                    <Tag :value="slotProps.data.inventoryStatus" :severity="getStatusLabel(slotProps.data.inventoryStatus)" />
                </template>
            </Column>
            <Column field="price" header="Price" style="width: 20%">
                <template #body="{ data, field }">
                    {{ formatCurrency(data[field]) }}
                </template>
                <template #editor="{ data, field }">
                    <InputNumber v-model="data[field]" mode="currency" currency="USD" locale="en-US" fluid />
                </template>
            </Column>
            <Column :rowEditor="true" style="width: 10%; min-width: 8rem" bodyStyle="text-align:center"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

const products = ref();
const editingRows = ref([]);
const statuses = ref([
    { label: 'In Stock', value: 'INSTOCK' },
    { label: 'Low Stock', value: 'LOWSTOCK' },
    { label: 'Out of Stock', value: 'OUTOFSTOCK' }
]);

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const onRowEditSave = (event) => {
    let { newData, index } = event;

    products.value[index] = newData;
};
const getStatusLabel = (status) => {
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
const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},onRowEditSave(e){let{newData:t,index:n}=e;this.products[n]=t},getStatusLabel(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}},formatCurrency(e){return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e)}}},$t={class:`card`};function en(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,[i(` Row editing is configured with setting `),r(`i`,null,`editMode`),i(` as `),r(`i`,null,`row`),i(` and defining `),r(`i`,null,`editingRows`),i(` with the v-model directive to hold the reference of the editing rows. Similarly with cell edit mode, defining input elements with `),r(`i`,null,`editor`),i(` slot of a Column and implementing `),r(`i`,null,`row-edit-save`),i(` are necessary to update the state. The column to control the editing state should have `),r(`i`,null,`editor`),i(` templating applied. `)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,$t,[u(E,{editingRows:d.editingRows,"onUpdate:editingRows":n[0]||=e=>d.editingRows=e,value:d.products,editMode:`row`,dataKey:`id`,onRowEditSave:f.onRowEditSave,pt:{table:{style:`min-width: 50rem`},column:{bodycell:({state:e})=>({style:e.d_editing&&`padding-top: 0.75rem; padding-bottom: 0.75rem`})}}},{default:b(()=>[u(D,{field:`code`,header:`Code`,style:{width:`20%`}},{editor:b(({data:e,field:t})=>[u(z,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{field:`name`,header:`Name`,style:{width:`20%`}},{editor:b(({data:e,field:t})=>[u(z,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{field:`inventoryStatus`,header:`Status`,style:{width:`20%`}},{editor:b(({data:e,field:t})=>[u(B,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,options:d.statuses,optionLabel:`label`,optionValue:`value`,placeholder:`Select a Status`,fluid:``},{option:b(e=>[u(P,{value:e.option.value,severity:f.getStatusLabel(e.option.value)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),body:b(e=>[u(P,{value:e.data.inventoryStatus,severity:f.getStatusLabel(e.data.inventoryStatus)},null,8,[`value`,`severity`])]),_:1}),u(D,{field:`price`,header:`Price`,style:{width:`20%`}},{body:b(({data:e,field:t})=>[i(a(f.formatCurrency(e[t])),1)]),editor:b(({data:e,field:t})=>[u(V,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,mode:`currency`,currency:`USD`,locale:`en-US`,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{rowEditor:!0,style:{width:`10%`,"min-width":`8rem`},bodyStyle:`text-align:center`})]),_:1},8,[`editingRows`,`value`,`onRowEditSave`,`pt`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`ProductService`],dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var tn=d(Qt,[[`render`,en]]),nn={data(){return{customers:null,filters:null,representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],loading:!0,code:{basic:`
<DataTable v-model:filters="filters" :value="customers" paginator showGridlines :rows="10" dataKey="id"
        filterDisplay="menu" :loading="loading" :globalFilterFields="['name', 'country.name', 'representative.name', 'balance', 'status']">
    <template #header>
        <div class="flex justify-between">
            <Button type="button" icon="pi pi-filter-slash" label="Clear" variant="outlined" @click="clearFilter()" />
            <IconField>
                <InputIcon>
                    <i class="pi pi-search" />
                </InputIcon>
                <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
            </IconField>
        </div>
    </template>
    <template #empty> No customers found. </template>
    <template #loading> Loading customers data. Please wait. </template>
    <Column field="name" header="Name" style="min-width: 12rem">
        <template #body="{ data }">
            {{ data.name }}
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
        </template>
    </Column>
    <Column header="Country" filterField="country.name" style="min-width: 12rem">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                <span>{{ data.country.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
        </template>
        <template #filterclear="{ filterCallback }">
            <Button type="button" icon="pi pi-times" @click="filterCallback()" severity="secondary"></Button>
        </template>
        <template #filterapply="{ filterCallback }">
            <Button type="button" icon="pi pi-check" @click="filterCallback()" severity="success"></Button>
        </template>
        <template #filterfooter>
            <div class="px-4 pt-0 pb-4 text-center">Customized Buttons</div>
        </template>
    </Column>
    <Column header="Agent" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="min-width: 14rem">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                <span>{{ data.representative.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel }">
            <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                <template #option="slotProps">
                    <div class="flex items-center gap-2">
                        <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                        <span>{{ slotProps.option.name }}</span>
                    </div>
                </template>
            </MultiSelect>
        </template>
    </Column>
    <Column header="Date" filterField="date" dataType="date" style="min-width: 10rem">
        <template #body="{ data }">
            {{ formatDate(data.date) }}
        </template>
        <template #filter="{ filterModel }">
            <DatePicker v-model="filterModel.value" dateFormat="mm/dd/yy" placeholder="mm/dd/yyyy" />
        </template>
    </Column>
    <Column header="Balance" filterField="balance" dataType="numeric" style="min-width: 10rem">
        <template #body="{ data }">
            {{ formatCurrency(data.balance) }}
        </template>
        <template #filter="{ filterModel }">
            <InputNumber v-model="filterModel.value" mode="currency" currency="USD" locale="en-US" />
        </template>
    </Column>
    <Column header="Status" field="status" :filterMenuStyle="{ width: '14rem' }" style="min-width: 12rem">
        <template #body="{ data }">
            <Tag :value="data.status" :severity="getSeverity(data.status)" />
        </template>
        <template #filter="{ filterModel }">
            <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                <template #option="slotProps">
                    <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                </template>
            </Select>
        </template>
    </Column>
    <Column field="activity" header="Activity" :showFilterMatchModes="false" style="min-width: 12rem">
        <template #body="{ data }">
            <ProgressBar :value="data.activity" :showValue="false" style="height: 6px"></ProgressBar>
        </template>
        <template #filter="{ filterModel }">
            <Slider v-model="filterModel.value" range class="m-4"></Slider>
            <div class="flex items-center justify-between px-2">
                <span>{{ filterModel.value ? filterModel.value[0] : 0 }}</span>
                <span>{{ filterModel.value ? filterModel.value[1] : 100 }}</span>
            </div>
        </template>
    </Column>
    <Column field="verified" header="Verified" dataType="boolean" bodyClass="text-center" style="min-width: 8rem">
        <template #body="{ data }">
            <i class="pi" :class="{ 'pi-check-circle text-green-500 ': data.verified, 'pi-times-circle text-red-500': !data.verified }"></i>
        </template>
        <template #filter="{ filterModel }">
            <label for="verified-filter" class="font-bold"> Verified </label>
            <Checkbox v-model="filterModel.value" :indeterminate="filterModel.value === null" binary inputId="verified-filter" />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="customers" paginator showGridlines :rows="10" dataKey="id"
                filterDisplay="menu" :loading="loading" :globalFilterFields="['name', 'country.name', 'representative.name', 'balance', 'status']">
            <template #header>
                <div class="flex justify-between">
                    <Button type="button" icon="pi pi-filter-slash" label="Clear" variant="outlined" @click="clearFilter()" />
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found. </template>
            <template #loading> Loading customers data. Please wait. </template>
            <Column field="name" header="Name" style="min-width: 12rem">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" filterField="country.name" style="min-width: 12rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
                </template>
                <template #filterclear="{ filterCallback }">
                    <Button type="button" icon="pi pi-times" @click="filterCallback()" severity="secondary"></Button>
                </template>
                <template #filterapply="{ filterCallback }">
                    <Button type="button" icon="pi pi-check" @click="filterCallback()" severity="success"></Button>
                </template>
                <template #filterfooter>
                    <div class="px-4 pt-0 pb-4 text-center">Customized Buttons</div>
                </template>
            </Column>
            <Column header="Agent" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column header="Date" filterField="date" dataType="date" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatDate(data.date) }}
                </template>
                <template #filter="{ filterModel }">
                    <DatePicker v-model="filterModel.value" dateFormat="mm/dd/yy" placeholder="mm/dd/yyyy" />
                </template>
            </Column>
            <Column header="Balance" filterField="balance" dataType="numeric" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatCurrency(data.balance) }}
                </template>
                <template #filter="{ filterModel }">
                    <InputNumber v-model="filterModel.value" mode="currency" currency="USD" locale="en-US" />
                </template>
            </Column>
            <Column header="Status" field="status" :filterMenuStyle="{ width: '14rem' }" style="min-width: 12rem">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel }">
                    <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <Column field="activity" header="Activity" :showFilterMatchModes="false" style="min-width: 12rem">
                <template #body="{ data }">
                    <ProgressBar :value="data.activity" :showValue="false" style="height: 6px"></ProgressBar>
                </template>
                <template #filter="{ filterModel }">
                    <Slider v-model="filterModel.value" range class="m-4"></Slider>
                    <div class="flex items-center justify-between px-2">
                        <span>{{ filterModel.value ? filterModel.value[0] : 0 }}</span>
                        <span>{{ filterModel.value ? filterModel.value[1] : 100 }}</span>
                    </div>
                </template>
            </Column>
            <Column field="verified" header="Verified" dataType="boolean" bodyClass="text-center" style="min-width: 8rem">
                <template #body="{ data }">
                    <i class="pi" :class="{ 'pi-check-circle text-green-500 ': data.verified, 'pi-times-circle text-red-500': !data.verified }"></i>
                </template>
                <template #filter="{ filterModel }">
                    <label for="verified-filter" class="font-bold"> Verified </label>
                    <Checkbox v-model="filterModel.value" :indeterminate="filterModel.value === null" binary inputId="verified-filter" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';
import { FilterMatchMode, FilterOperator } from '@wawjs/vue-prime-core/api';

export default {
    data() {
        return {
            customers: null,
            filters: null,
            representatives: [
                { name: 'Amy Elsner', image: 'amyelsner.png' },
                { name: 'Anna Fali', image: 'annafali.png' },
                { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
                { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
                { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
                { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
                { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
                { name: 'Onyama Limba', image: 'onyamalimba.png' },
                { name: 'Stephen Shaw', image: 'stephenshaw.png' },
                { name: 'XuXue Feng', image: 'xuxuefeng.png' }
            ],
            statuses: ['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal'],
            loading: true
        };
    },
    created() {
        this.initFilters();
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => {
            this.customers = this.getCustomers(data);
            this.loading = false;
        });
    },
    methods: {
        formatDate(value) {
            return value.toLocaleDateString('en-US', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        },
        formatCurrency(value) {
            return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
        },
        clearFilter() {
            this.initFilters();
        },
        initFilters() {
            this.filters = {
                global: { value: null, matchMode: FilterMatchMode.CONTAINS },
                name: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                'country.name': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                representative: { value: null, matchMode: FilterMatchMode.IN },
                date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
                balance: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
                status: { operator: FilterOperator.OR, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
                activity: { value: [0, 100], matchMode: FilterMatchMode.BETWEEN },
                verified: { value: null, matchMode: FilterMatchMode.EQUALS }
            };
        },
        getCustomers(data) {
            return [...(data || [])].map((d) => {
                d.date = new Date(d.date);

                return d;
            });
        },
        getSeverity(status) {
            switch (status) {
                case 'unqualified':
                    return 'danger';

                case 'qualified':
                    return 'success';

                case 'new':
                    return 'info';

                case 'negotiation':
                    return 'warn';

                case 'renewal':
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="customers" paginator showGridlines :rows="10" dataKey="id"
                filterDisplay="menu" :loading="loading" :globalFilterFields="['name', 'country.name', 'representative.name', 'balance', 'status']">
            <template #header>
                <div class="flex justify-between">
                    <Button type="button" icon="pi pi-filter-slash" label="Clear" variant="outlined" @click="clearFilter()" />
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found. </template>
            <template #loading> Loading customers data. Please wait. </template>
            <Column field="name" header="Name" style="min-width: 12rem">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" filterField="country.name" style="min-width: 12rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
                </template>
                <template #filterclear="{ filterCallback }">
                    <Button type="button" icon="pi pi-times" @click="filterCallback()" severity="secondary"></Button>
                </template>
                <template #filterapply="{ filterCallback }">
                    <Button type="button" icon="pi pi-check" @click="filterCallback()" severity="success"></Button>
                </template>
                <template #filterfooter>
                    <div class="px-4 pt-0 pb-4 text-center">Customized Buttons</div>
                </template>
            </Column>
            <Column header="Agent" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column header="Date" filterField="date" dataType="date" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatDate(data.date) }}
                </template>
                <template #filter="{ filterModel }">
                    <DatePicker v-model="filterModel.value" dateFormat="mm/dd/yy" placeholder="mm/dd/yyyy" />
                </template>
            </Column>
            <Column header="Balance" filterField="balance" dataType="numeric" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatCurrency(data.balance) }}
                </template>
                <template #filter="{ filterModel }">
                    <InputNumber v-model="filterModel.value" mode="currency" currency="USD" locale="en-US" />
                </template>
            </Column>
            <Column header="Status" field="status" :filterMenuStyle="{ width: '14rem' }" style="min-width: 12rem">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel }">
                    <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <Column field="activity" header="Activity" :showFilterMatchModes="false" style="min-width: 12rem">
                <template #body="{ data }">
                    <ProgressBar :value="data.activity" :showValue="false" style="height: 6px"></ProgressBar>
                </template>
                <template #filter="{ filterModel }">
                    <Slider v-model="filterModel.value" range class="m-4"></Slider>
                    <div class="flex items-center justify-between px-2">
                        <span>{{ filterModel.value ? filterModel.value[0] : 0 }}</span>
                        <span>{{ filterModel.value ? filterModel.value[1] : 100 }}</span>
                    </div>
                </template>
            </Column>
            <Column field="verified" header="Verified" dataType="boolean" bodyClass="text-center" style="min-width: 8rem">
                <template #body="{ data }">
                    <i class="pi" :class="{ 'pi-check-circle text-green-500 ': data.verified, 'pi-times-circle text-red-500': !data.verified }"></i>
                </template>
                <template #filter="{ filterModel }">
                    <label for="verified-filter" class="font-bold"> Verified </label>
                    <Checkbox v-model="filterModel.value" :indeterminate="filterModel.value === null" binary inputId="verified-filter" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';
import { FilterMatchMode, FilterOperator } from '@wawjs/vue-prime-core/api';

const customers = ref();
const filters = ref();
const representatives = ref([
    { name: 'Amy Elsner', image: 'amyelsner.png' },
    { name: 'Anna Fali', image: 'annafali.png' },
    { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
    { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
    { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
    { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
    { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
    { name: 'Onyama Limba', image: 'onyamalimba.png' },
    { name: 'Stephen Shaw', image: 'stephenshaw.png' },
    { name: 'XuXue Feng', image: 'xuxuefeng.png' }
]);
const statuses = ref(['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal']);
const loading = ref(true);

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => {
        customers.value = getCustomers(data);
        loading.value = false;
    });
});


const initFilters = () => {
    filters.value = {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        'country.name': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        representative: { value: null, matchMode: FilterMatchMode.IN },
        date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
        balance: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
        status: { operator: FilterOperator.OR, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
        activity: { value: [0, 100], matchMode: FilterMatchMode.BETWEEN },
        verified: { value: null, matchMode: FilterMatchMode.EQUALS }
    };
};

initFilters();

const formatDate = (value) => {
    return value.toLocaleDateString('en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
};
const formatCurrency = (value) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
};
const clearFilter = () => {
    initFilters();
};
const getCustomers = (data) => {
    return [...(data || [])].map((d) => {
        d.date = new Date(d.date);

        return d;
    });
};
const getSeverity = (status) => {
    switch (status) {
        case 'unqualified':
            return 'danger';

        case 'qualified':
            return 'success';

        case 'new':
            return 'info';

        case 'negotiation':
            return 'warn';

        case 'renewal':
            return null;
    }
};
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...`}}},created(){this.initFilters()},methods:{loadDemoData(){I.getCustomersMedium().then(e=>{this.customers=this.getCustomers(e),this.loading=!1})},formatDate(e){return e.toLocaleDateString(`en-US`,{day:`2-digit`,month:`2-digit`,year:`numeric`})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},clearFilter(){this.initFilters()},initFilters(){this.filters={global:{value:null,matchMode:n.CONTAINS},name:{operator:T.AND,constraints:[{value:null,matchMode:n.STARTS_WITH}]},"country.name":{operator:T.AND,constraints:[{value:null,matchMode:n.STARTS_WITH}]},representative:{value:null,matchMode:n.IN},date:{operator:T.AND,constraints:[{value:null,matchMode:n.DATE_IS}]},balance:{operator:T.AND,constraints:[{value:null,matchMode:n.EQUALS}]},status:{operator:T.OR,constraints:[{value:null,matchMode:n.EQUALS}]},activity:{value:[0,100],matchMode:n.BETWEEN},verified:{value:null,matchMode:n.EQUALS}}},getCustomers(e){return[...e||[]].map(e=>(e.date=new Date(e.date),e))},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},rn={class:`card`},an={class:`flex justify-between`},on={class:`flex items-center gap-2`},sn={class:`flex items-center gap-2`},cn=[`alt`,`src`],ln={class:`flex items-center gap-2`},un=[`alt`,`src`],dn={class:`flex items-center justify-between px-2`};function fn(n,c,l,d,f,m){return _(),t(s,null,[u(S,g(o(n.$attrs)),{default:b(()=>[...c[3]||=[r(`p`,null,[i(`When `),r(`i`,null,`filterDisplay`),i(` is set as `),r(`i`,null,`menu`),i(`, filtering UI is placed inside a popover with support for multiple constraints and advanced templating.`)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,rn,[u(E,{filters:f.filters,"onUpdate:filters":c[2]||=e=>f.filters=e,value:f.customers,paginator:``,showGridlines:``,rows:10,dataKey:`id`,filterDisplay:`menu`,loading:f.loading,globalFilterFields:[`name`,`country.name`,`representative.name`,`balance`,`status`]},{header:b(()=>[r(`div`,an,[u(y,{type:`button`,icon:`pi pi-filter-slash`,label:`Clear`,variant:`outlined`,onClick:c[0]||=e=>m.clearFilter()}),u(L,null,{default:b(()=>[u(R,null,{default:b(()=>[...c[4]||=[r(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),u(z,{modelValue:f.filters.global.value,"onUpdate:modelValue":c[1]||=e=>f.filters.global.value=e,placeholder:`Keyword Search`},null,8,[`modelValue`])]),_:1})])]),empty:b(()=>[...c[5]||=[i(` No customers found. `,-1)]]),loading:b(()=>[...c[6]||=[i(` Loading customers data. Please wait. `,-1)]]),default:b(()=>[u(D,{field:`name`,header:`Name`,style:{"min-width":`12rem`}},{body:b(({data:e})=>[i(a(e.name),1)]),filter:b(({filterModel:e})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Country`,filterField:`country.name`,style:{"min-width":`12rem`}},{body:b(({data:t})=>[r(`div`,on,[r(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.country.code}`),style:{width:`24px`}},null,2),r(`span`,null,a(t.country.name),1)])]),filter:b(({filterModel:e})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`])]),filterclear:b(({filterCallback:e})=>[u(y,{type:`button`,icon:`pi pi-times`,onClick:t=>e(),severity:`secondary`},null,8,[`onClick`])]),filterapply:b(({filterCallback:e})=>[u(y,{type:`button`,icon:`pi pi-check`,onClick:t=>e(),severity:`success`},null,8,[`onClick`])]),filterfooter:b(()=>[...c[7]||=[r(`div`,{class:`px-4 pt-0 pb-4 text-center`},`Customized Buttons`,-1)]]),_:1}),u(D,{header:`Agent`,filterField:`representative`,showFilterMatchModes:!1,filterMenuStyle:{width:`14rem`},style:{"min-width":`14rem`}},{body:b(({data:e})=>[r(`div`,sn,[r(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,cn),r(`span`,null,a(e.representative.name),1)])]),filter:b(({filterModel:e})=>[u(j,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:f.representatives,optionLabel:`name`,placeholder:`Any`},{option:b(e=>[r(`div`,ln,[r(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,un),r(`span`,null,a(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),u(D,{header:`Date`,filterField:`date`,dataType:`date`,style:{"min-width":`10rem`}},{body:b(({data:e})=>[i(a(m.formatDate(e.date)),1)]),filter:b(({filterModel:e})=>[u(H,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,dateFormat:`mm/dd/yy`,placeholder:`mm/dd/yyyy`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Balance`,filterField:`balance`,dataType:`numeric`,style:{"min-width":`10rem`}},{body:b(({data:e})=>[i(a(m.formatCurrency(e.balance)),1)]),filter:b(({filterModel:e})=>[u(V,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Status`,field:`status`,filterMenuStyle:{width:`14rem`},style:{"min-width":`12rem`}},{body:b(({data:e})=>[u(P,{value:e.status,severity:m.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:b(({filterModel:e})=>[u(B,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:f.statuses,placeholder:`Select One`,showClear:``},{option:b(e=>[u(P,{value:e.option,severity:m.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),u(D,{field:`activity`,header:`Activity`,showFilterMatchModes:!1,style:{"min-width":`12rem`}},{body:b(({data:e})=>[u(U,{value:e.activity,showValue:!1,style:{height:`6px`}},null,8,[`value`])]),filter:b(({filterModel:e})=>[u(W,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,range:``,class:`m-4`},null,8,[`modelValue`,`onUpdate:modelValue`]),r(`div`,dn,[r(`span`,null,a(e.value?e.value[0]:0),1),r(`span`,null,a(e.value?e.value[1]:100),1)])]),_:1}),u(D,{field:`verified`,header:`Verified`,dataType:`boolean`,bodyClass:`text-center`,style:{"min-width":`8rem`}},{body:b(({data:t})=>[r(`i`,{class:e([`pi`,{"pi-check-circle text-green-500 ":t.verified,"pi-times-circle text-red-500":!t.verified}])},null,2)]),filter:b(({filterModel:e})=>[c[8]||=r(`label`,{for:`verified-filter`,class:`font-bold`},` Verified `,-1),u(G,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,indeterminate:e.value===null,binary:``,inputId:`verified-filter`},null,8,[`modelValue`,`onUpdate:modelValue`,`indeterminate`])]),_:1})]),_:1},8,[`filters`,`value`,`loading`])])]),_:1},8,[`onLoad`]),u(O,{code:f.code,service:[`CustomerService`]},null,8,[`code`])],64)}var pn=d(nn,[[`render`,fn]]),mn={data(){return{customers:null,filters:{global:{value:null,matchMode:n.CONTAINS},name:{value:null,matchMode:n.STARTS_WITH},"country.name":{value:null,matchMode:n.STARTS_WITH},representative:{value:null,matchMode:n.IN},status:{value:null,matchMode:n.EQUALS},verified:{value:null,matchMode:n.EQUALS}},representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],loading:!0,code:{basic:`
<DataTable v-model:filters="filters" :value="customers" paginator :rows="10" dataKey="id" filterDisplay="row" :loading="loading"
        :globalFilterFields="['name', 'country.name', 'representative.name', 'status']">
    <template #header>
        <div class="flex justify-end">
            <IconField>
                <InputIcon>
                    <i class="pi pi-search" />
                </InputIcon>
                <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
            </IconField>
        </div>
    </template>
    <template #empty> No customers found. </template>
    <template #loading> Loading customers data. Please wait. </template>
    <Column field="name" header="Name" style="min-width: 12rem">
        <template #body="{ data }">
            {{ data.name }}
        </template>
        <template #filter="{ filterModel, filterCallback }">
            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by name" />
        </template>
    </Column>
    <Column header="Country" filterField="country.name" style="min-width: 12rem">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                <span>{{ data.country.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel, filterCallback }">
            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by country" />
        </template>
    </Column>
    <Column header="Agent" filterField="representative" :showFilterMenu="false" style="min-width: 14rem">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                <span>{{ data.representative.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel, filterCallback }">
            <MultiSelect v-model="filterModel.value" @change="filterCallback()" :options="representatives" optionLabel="name" placeholder="Any" style="min-width: 14rem" :maxSelectedLabels="1">
                <template #option="slotProps">
                    <div class="flex items-center gap-2">
                        <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                        <span>{{ slotProps.option.name }}</span>
                    </div>
                </template>
            </MultiSelect>
        </template>
    </Column>
    <Column field="status" header="Status" :showFilterMenu="false" style="min-width: 12rem">
        <template #body="{ data }">
            <Tag :value="data.status" :severity="getSeverity(data.status)" />
        </template>
        <template #filter="{ filterModel, filterCallback }">
            <Select v-model="filterModel.value" @change="filterCallback()" :options="statuses" placeholder="Select One" style="min-width: 12rem" :showClear="true">
                <template #option="slotProps">
                    <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                </template>
            </Select>
        </template>
    </Column>
    <Column field="verified" header="Verified" dataType="boolean" style="min-width: 6rem">
        <template #body="{ data }">
            <i class="pi" :class="{ 'pi-check-circle text-green-500': data.verified, 'pi-times-circle text-red-400': !data.verified }"></i>
        </template>
        <template #filter="{ filterModel, filterCallback }">
            <Checkbox v-model="filterModel.value" :indeterminate="filterModel.value === null" binary @change="filterCallback()" />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="customers" paginator :rows="10" dataKey="id" filterDisplay="row" :loading="loading"
                :globalFilterFields="['name', 'country.name', 'representative.name', 'status']">
            <template #header>
                <div class="flex justify-end">
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found. </template>
            <template #loading> Loading customers data. Please wait. </template>
            <Column field="name" header="Name" style="min-width: 12rem">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" filterField="country.name" style="min-width: 12rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by country" />
                </template>
            </Column>
            <Column header="Agent" filterField="representative" :showFilterMenu="false" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <MultiSelect v-model="filterModel.value" @change="filterCallback()" :options="representatives" optionLabel="name" placeholder="Any" style="min-width: 14rem" :maxSelectedLabels="1">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column field="status" header="Status" :showFilterMenu="false" style="min-width: 12rem">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <Select v-model="filterModel.value" @change="filterCallback()" :options="statuses" placeholder="Select One" style="min-width: 12rem" :showClear="true">
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <Column field="verified" header="Verified" dataType="boolean" style="min-width: 6rem">
                <template #body="{ data }">
                    <i class="pi" :class="{ 'pi-check-circle text-green-500': data.verified, 'pi-times-circle text-red-400': !data.verified }"></i>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <Checkbox v-model="filterModel.value" :indeterminate="filterModel.value === null" binary @change="filterCallback()" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { FilterMatchMode } from '@wawjs/vue-prime-core/api';
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null,
            filters: {
                global: { value: null, matchMode: FilterMatchMode.CONTAINS },
                name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
                'country.name': { value: null, matchMode: FilterMatchMode.STARTS_WITH },
                representative: { value: null, matchMode: FilterMatchMode.IN },
                status: { value: null, matchMode: FilterMatchMode.EQUALS },
                verified: { value: null, matchMode: FilterMatchMode.EQUALS }
            },
            representatives: [
                { name: 'Amy Elsner', image: 'amyelsner.png' },
                { name: 'Anna Fali', image: 'annafali.png' },
                { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
                { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
                { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
                { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
                { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
                { name: 'Onyama Limba', image: 'onyamalimba.png' },
                { name: 'Stephen Shaw', image: 'stephenshaw.png' },
                { name: 'XuXue Feng', image: 'xuxuefeng.png' }
            ],
            statuses: ['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal'],
            loading: true
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => {
            this.customers = this.getCustomers(data);
            this.loading = false;
        });
    },
    methods: {
        getCustomers(data) {
            return [...(data || [])].map((d) => {
                d.date = new Date(d.date);

                return d;
            });
        },
        getSeverity(status) {
            switch (status) {
                case 'unqualified':
                    return 'danger';

                case 'qualified':
                    return 'success';

                case 'new':
                    return 'info';

                case 'negotiation':
                    return 'warn';

                case 'renewal':
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" :value="customers" paginator :rows="10" dataKey="id" filterDisplay="row" :loading="loading"
                :globalFilterFields="['name', 'country.name', 'representative.name', 'status']">
            <template #header>
                <div class="flex justify-end">
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found. </template>
            <template #loading> Loading customers data. Please wait. </template>
            <Column field="name" header="Name" style="min-width: 12rem">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" filterField="country.name" style="min-width: 12rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" placeholder="Search by country" />
                </template>
            </Column>
            <Column header="Agent" filterField="representative" :showFilterMenu="false" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <MultiSelect v-model="filterModel.value" @change="filterCallback()" :options="representatives" optionLabel="name" placeholder="Any" style="min-width: 14rem" :maxSelectedLabels="1">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column field="status" header="Status" :showFilterMenu="false" style="min-width: 12rem">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <Select v-model="filterModel.value" @change="filterCallback()" :options="statuses" placeholder="Select One" style="min-width: 12rem" :showClear="true">
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <Column field="verified" header="Verified" dataType="boolean" style="min-width: 6rem">
                <template #body="{ data }">
                    <i class="pi" :class="{ 'pi-check-circle text-green-500': data.verified, 'pi-times-circle text-red-400': !data.verified }"></i>
                </template>
                <template #filter="{ filterModel, filterCallback }">
                    <Checkbox v-model="filterModel.value" :indeterminate="filterModel.value === null" binary @change="filterCallback()" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { FilterMatchMode } from '@wawjs/vue-prime-core/api';
import { CustomerService } from '@/service/CustomerService';

const customers = ref();
const filters = ref({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    name: { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    'country.name': { value: null, matchMode: FilterMatchMode.STARTS_WITH },
    representative: { value: null, matchMode: FilterMatchMode.IN },
    status: { value: null, matchMode: FilterMatchMode.EQUALS },
    verified: { value: null, matchMode: FilterMatchMode.EQUALS }
});
const representatives = ref([
    { name: 'Amy Elsner', image: 'amyelsner.png' },
    { name: 'Anna Fali', image: 'annafali.png' },
    { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
    { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
    { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
    { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
    { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
    { name: 'Onyama Limba', image: 'onyamalimba.png' },
    { name: 'Stephen Shaw', image: 'stephenshaw.png' },
    { name: 'XuXue Feng', image: 'xuxuefeng.png' }
]);
const statuses = ref(['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal']);
const loading = ref(true);

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => {
            customers.value = getCustomers(data);
            loading.value = false;
        });
});

const getCustomers = (data) => {
    return [...(data || [])].map((d) => {
        d.date = new Date(d.date);

        return d;
    });
};
const getSeverity = (status) => {
    switch (status) {
        case 'unqualified':
            return 'danger';

        case 'qualified':
            return 'success';

        case 'new':
            return 'info';

        case 'negotiation':
            return 'warn';

        case 'renewal':
            return null;
    }
}

<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>{this.customers=this.getCustomers(e),this.loading=!1})},getCustomers(e){return[...e||[]].map(e=>(e.date=new Date(e.date),e))},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},hn={class:`card`},gn={class:`flex justify-end`},_n={class:`flex items-center gap-2`},vn={class:`flex items-center gap-2`},yn=[`alt`,`src`],bn={class:`flex items-center gap-2`},xn=[`alt`,`src`];function Sn(n,c,l,d,f,m){return _(),t(s,null,[u(S,g(o(n.$attrs)),{default:b(()=>[...c[2]||=[r(`p`,null,[i(` Data filtering is enabled by defining the `),r(`i`,null,`filters`),i(` model referring to a `),r(`i`,null,`DataTableFilterMeta`),i(` instance and specifying a filter element for a column using the `),r(`i`,null,`filter`),i(` template. This template receives a `),r(`i`,null,`filterModel`),i(` and `),r(`i`,null,`filterCallback`),i(` to build your own UI. `)],-1),r(`p`,null,[i(`The optional global filtering searches the data against a single value that is bound to the `),r(`i`,null,`global`),i(` key of the `),r(`i`,null,`filters`),i(` object. The fields to search against are defined with the `),r(`i`,null,`globalFilterFields`),i(`.`)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,hn,[u(E,{filters:f.filters,"onUpdate:filters":c[1]||=e=>f.filters=e,value:f.customers,paginator:``,rows:10,dataKey:`id`,filterDisplay:`row`,loading:f.loading,globalFilterFields:[`name`,`country.name`,`representative.name`,`status`]},{header:b(()=>[r(`div`,gn,[u(L,null,{default:b(()=>[u(R,null,{default:b(()=>[...c[3]||=[r(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),u(z,{modelValue:f.filters.global.value,"onUpdate:modelValue":c[0]||=e=>f.filters.global.value=e,placeholder:`Keyword Search`},null,8,[`modelValue`])]),_:1})])]),empty:b(()=>[...c[4]||=[i(` No customers found. `,-1)]]),loading:b(()=>[...c[5]||=[i(` Loading customers data. Please wait. `,-1)]]),default:b(()=>[u(D,{field:`name`,header:`Name`,style:{"min-width":`12rem`}},{body:b(({data:e})=>[i(a(e.name),1)]),filter:b(({filterModel:e,filterCallback:t})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,onInput:e=>t(),placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`,`onInput`])]),_:1}),u(D,{header:`Country`,filterField:`country.name`,style:{"min-width":`12rem`}},{body:b(({data:t})=>[r(`div`,_n,[r(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.country.code}`),style:{width:`24px`}},null,2),r(`span`,null,a(t.country.name),1)])]),filter:b(({filterModel:e,filterCallback:t})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,onInput:e=>t(),placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`,`onInput`])]),_:1}),u(D,{header:`Agent`,filterField:`representative`,showFilterMenu:!1,style:{"min-width":`14rem`}},{body:b(({data:e})=>[r(`div`,vn,[r(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,yn),r(`span`,null,a(e.representative.name),1)])]),filter:b(({filterModel:e,filterCallback:t})=>[u(j,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,onChange:e=>t(),options:f.representatives,optionLabel:`name`,placeholder:`Any`,style:{"min-width":`14rem`},maxSelectedLabels:1},{option:b(e=>[r(`div`,bn,[r(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,xn),r(`span`,null,a(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`onChange`,`options`])]),_:1}),u(D,{field:`status`,header:`Status`,showFilterMenu:!1,style:{"min-width":`12rem`}},{body:b(({data:e})=>[u(P,{value:e.status,severity:m.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:b(({filterModel:e,filterCallback:t})=>[u(B,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,onChange:e=>t(),options:f.statuses,placeholder:`Select One`,style:{"min-width":`12rem`},showClear:!0},{option:b(e=>[u(P,{value:e.option,severity:m.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`onChange`,`options`])]),_:1}),u(D,{field:`verified`,header:`Verified`,dataType:`boolean`,style:{"min-width":`6rem`}},{body:b(({data:t})=>[r(`i`,{class:e([`pi`,{"pi-check-circle text-green-500":t.verified,"pi-times-circle text-red-400":!t.verified}])},null,2)]),filter:b(({filterModel:e,filterCallback:t})=>[u(G,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,indeterminate:e.value===null,binary:``,onChange:e=>t()},null,8,[`modelValue`,`onUpdate:modelValue`,`indeterminate`,`onChange`])]),_:1})]),_:1},8,[`filters`,`value`,`loading`])])]),_:1},8,[`onLoad`]),u(O,{code:f.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Cn=d(mn,[[`render`,Sn]]),wn={data(){return{customers:null,code:{basic:`
<DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" style="width: 25%"></Column>
    <Column field="country.name" header="Country" style="width: 25%"></Column>
    <Column field="company" header="Company" style="width: 25%"></Column>
    <Column field="representative.name" header="Representative" style="width: 25%"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="country.name" header="Country" style="width: 25%"></Column>
            <Column field="company" header="Company" style="width: 25%"></Column>
            <Column field="representative.name" header="Representative" style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => (this.customers = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="country.name" header="Country" style="width: 25%"></Column>
            <Column field="company" header="Company" style="width: 25%"></Column>
            <Column field="representative.name" header="Representative" style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => (customers.value = data));
});

const customers = ref();

<\/script>
`,data:`
                {
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>this.customers=e)}}},Tn={class:`card`};function En(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Pagination is enabled by adding `),r(`i`,null,`paginator`),i(` property and defining `),r(`i`,null,`rows`),i(` per page.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Tn,[u(E,{value:l.customers,paginator:``,rows:5,rowsPerPageOptions:[5,10,20,50],tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`name`,header:`Name`,style:{width:`25%`}}),u(D,{field:`country.name`,header:`Country`,style:{width:`25%`}}),u(D,{field:`company`,header:`Company`,style:{width:`25%`}}),u(D,{field:`representative.name`,header:`Representative`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Dn=d(wn,[[`render`,En]]),On={data(){return{customers:null,code:{basic:`
<DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" style="width: 25%"></Column>
    <Column field="country.name" header="Country" style="width: 25%"></Column>
    <Column field="company" header="Company" style="width: 25%"></Column>
    <Column field="representative.name" header="Representative" style="width: 25%"></Column>
    <template #paginatorcontainer="{ first, last, page, pageCount, prevPageCallback, nextPageCallback, totalRecords }">
        <div class="flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between">
            <Button icon="pi pi-chevron-left" rounded text @click="prevPageCallback" :disabled="page === 0" />
            <div class="text-color font-medium">
                <span class="hidden sm:block">Showing {{ first }} to {{ last }} of {{ totalRecords }}</span>
                <span class="block sm:hidden">Page {{ page + 1 }} of {{ pageCount }}</span>
            </div>
            <Button icon="pi pi-chevron-right" rounded text @click="nextPageCallback" :disabled="page === pageCount - 1" />
        </div>
    </template>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="country.name" header="Country" style="width: 25%"></Column>
            <Column field="company" header="Company" style="width: 25%"></Column>
            <Column field="representative.name" header="Representative" style="width: 25%"></Column>
            <template #paginatorcontainer="{ first, last, page, pageCount, prevPageCallback, nextPageCallback, totalRecords }">
                <div class="flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between">
                    <Button icon="pi pi-chevron-left" rounded text @click="prevPageCallback" :disabled="page === 0" />
                    <div class="text-color font-medium">
                        <span class="hidden sm:block">Showing {{ first }} to {{ last }} of {{ totalRecords }}</span>
                        <span class="block sm:hidden">Page {{ page + 1 }} of {{ pageCount }}</span>
                    </div>
                    <Button icon="pi pi-chevron-right" rounded text @click="nextPageCallback" :disabled="page === pageCount - 1" />
                </div>
            </template>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => (this.customers = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="country.name" header="Country" style="width: 25%"></Column>
            <Column field="company" header="Company" style="width: 25%"></Column>
            <Column field="representative.name" header="Representative" style="width: 25%"></Column>
            <template #paginatorcontainer="{ first, last, page, pageCount, prevPageCallback, nextPageCallback, totalRecords }">
                <div class="flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between">
                    <Button icon="pi pi-chevron-left" rounded text @click="prevPageCallback" :disabled="page === 0" />
                    <div class="text-color font-medium">
                        <span class="hidden sm:block">Showing {{ first }} to {{ last }} of {{ totalRecords }}</span>
                        <span class="block sm:hidden">Page {{ page + 1 }} of {{ pageCount }}</span>
                    </div>
                    <Button icon="pi pi-chevron-right" rounded text @click="nextPageCallback" :disabled="page === pageCount - 1" />
                </div>
            </template>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => (customers.value = data));
});

const customers = ref();

<\/script>
`,data:`
                {
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>this.customers=e)}}},kn={class:`card`},An={class:`flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between`},jn={class:`text-color font-medium`},Mn={class:`hidden sm:block`},Nn={class:`block sm:hidden`};function Pn(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Headless mode on Pagination is enabled by adding using `),r(`i`,null,`paginatorcontainer`),i(`.`)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,kn,[u(E,{value:d.customers,paginator:``,rows:5,tableStyle:`min-width: 50rem`},{paginatorcontainer:b(({first:e,last:t,page:n,pageCount:i,prevPageCallback:o,nextPageCallback:s,totalRecords:c})=>[r(`div`,An,[u(y,{icon:`pi pi-chevron-left`,rounded:``,text:``,onClick:o,disabled:n===0},null,8,[`onClick`,`disabled`]),r(`div`,jn,[r(`span`,Mn,`Showing `+a(e)+` to `+a(t)+` of `+a(c),1),r(`span`,Nn,`Page `+a(n+1)+` of `+a(i),1)]),u(y,{icon:`pi pi-chevron-right`,rounded:``,text:``,onClick:s,disabled:n===i-1},null,8,[`onClick`,`disabled`])])]),default:b(()=>[u(D,{field:`name`,header:`Name`,style:{width:`25%`}}),u(D,{field:`country.name`,header:`Country`,style:{width:`25%`}}),u(D,{field:`company`,header:`Company`,style:{width:`25%`}}),u(D,{field:`representative.name`,header:`Representative`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Fn=d(On,[[`render`,Pn]]),In={data(){return{customers:null,code:{basic:`
<DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem"
        paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
        currentPageReportTemplate="{first} to {last} of {totalRecords}">
    <template #paginatorstart>
        <Button type="button" icon="pi pi-refresh" text />
    </template>
    <template #paginatorend>
        <Button type="button" icon="pi pi-download" text />
    </template>
    <Column field="name" header="Name" style="width: 25%"></Column>
    <Column field="country.name" header="Country" style="width: 25%"></Column>
    <Column field="company" header="Company" style="width: 25%"></Column>
    <Column field="representative.name" header="Representative" style="width: 25%"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem"
                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                currentPageReportTemplate="{first} to {last} of {totalRecords}">
            <template #paginatorstart>
                <Button type="button" icon="pi pi-refresh" text />
            </template>
            <template #paginatorend>
                <Button type="button" icon="pi pi-download" text />
            </template>
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="country.name" header="Country" style="width: 25%"></Column>
            <Column field="company" header="Company" style="width: 25%"></Column>
            <Column field="representative.name" header="Representative" style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => (this.customers = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="customers" paginator :rows="5" :rowsPerPageOptions="[5, 10, 20, 50]" tableStyle="min-width: 50rem"
                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                currentPageReportTemplate="{first} to {last} of {totalRecords}">
            <template #paginatorstart>
                <Button type="button" icon="pi pi-refresh" text />
            </template>
            <template #paginatorend>
                <Button type="button" icon="pi pi-download" text />
            </template>
            <Column field="name" header="Name" style="width: 25%"></Column>
            <Column field="country.name" header="Country" style="width: 25%"></Column>
            <Column field="company" header="Company" style="width: 25%"></Column>
            <Column field="representative.name" header="Representative" style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => (customers.value = data));
});

const customers = ref();

<\/script>
`,data:`
                {
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>this.customers=e)}}},Ln={class:`card`};function Rn(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[r(`p`,null,[n[1]||=i(` Paginator UI is customized using the `,-1),n[2]||=r(`i`,null,`paginatorTemplate`,-1),n[3]||=i(` property. Each element can also be customized further with your own UI to replace the default one, refer to the `,-1),u(m,{to:`/paginator`},{default:b(()=>[...n[0]||=[i(`Paginator`,-1)]]),_:1}),n[4]||=i(` component for more information about the advanced customization options. `,-1)])]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Ln,[u(E,{value:l.customers,paginator:``,rows:5,rowsPerPageOptions:[5,10,20,50],paginatorTemplate:`RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,currentPageReportTemplate:`{first} to {last} of {totalRecords}`,tableStyle:`min-width: 50rem`},{paginatorstart:b(()=>[u(y,{type:`button`,icon:`pi pi-refresh`,text:``})]),paginatorend:b(()=>[u(y,{type:`button`,icon:`pi pi-download`,text:``})]),default:b(()=>[u(D,{field:`name`,header:`Name`,style:{width:`25%`}}),u(D,{field:`country.name`,header:`Country`,style:{width:`25%`}}),u(D,{field:`company`,header:`Company`,style:{width:`25%`}}),u(D,{field:`representative.name`,header:`Representative`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`CustomerService`]},null,8,[`code`])],64)}var zn=d(In,[[`render`,Rn]]),Bn={data(){return{products:null,docs:[{data:q(`DataTable`),key:`DataTable`},{data:q(`Column`),key:`Column`}]}},mounted(){w.getProductsMini().then(e=>this.products=e)}};function Vn(e,t,n,r,i,a){return _(),c(J,{docs:i.docs},{default:b(()=>[u(E,{value:i.products,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])]),_:1},8,[`docs`])}var Hn=d(Bn,[[`render`,Vn]]),Un={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Hn},{id:`pt.doc.datatable`,label:`DataTable PT Options`,component:K,data:q(`DataTable`)},{id:`pt.doc.column`,label:`Column PT Options`,component:K,data:q(`Column`)},{id:`pt.doc.columngroup`,label:`ColumnGroup PT Options`,component:K,data:q(`ColumnGroup`)},{id:`pt.doc.row`,label:`Row PT Options`,component:K,data:q(`Row`)}]}}},Wn={class:`doc-main`};function Gn(e,n,i,a,o,c){return _(),t(s,null,[r(`div`,Wn,[n[0]||=r(`div`,{class:`doc-intro`},[r(`h1`,null,`DataTable Pass Through`)],-1),u(x,{docs:o.docs},null,8,[`docs`])]),u(C,{docs:o.docs},null,8,[`docs`])],64)}var Kn=d(Un,[[`render`,Gn]]),qn={data(){return{customers:null,expandedRowGroups:null,code:{basic:`
<DataTable v-model:expandedRowGroups="expandedRowGroups" :value="customers" tableStyle="min-width: 50rem"
        expandableRowGroups rowGroupMode="subheader" groupRowsBy="representative.name" @rowgroup-expand="onRowGroupExpand" @rowgroup-collapse="onRowGroupCollapse"
        sortMode="single" sortField="representative.name" :sortOrder="1">
    <template #groupheader="slotProps">
        <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle; display: inline-block" class="ml-2" />
        <span class="align-middle ml-2 font-bold leading-normal">{{ slotProps.data.representative.name }}</span>
    </template>
    <Column field="representative.name" header="Representative"></Column>
    <Column field="name" header="Name" style="width: 20%"></Column>
    <Column field="country" header="Country" style="width: 20%">
        <template #body="slotProps">
            <div class="flex items-center gap-2">
                <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                <span>{{ slotProps.data.country.name }}</span>
            </div>
        </template>
    </Column>
    <Column field="company" header="Company" style="width: 20%"></Column>
    <Column field="status" header="Status" style="width: 20%">
        <template #body="slotProps">
            <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
        </template>
    </Column>
    <Column field="date" header="Date" style="width: 20%"></Column>
    <template #groupfooter="slotProps">
        <div class="flex justify-end font-bold w-full">Total Customers: {{ calculateCustomerTotal(slotProps.data.representative.name) }}</div>
    </template>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:expandedRowGroups="expandedRowGroups" :value="customers" tableStyle="min-width: 50rem"
                expandableRowGroups rowGroupMode="subheader" groupRowsBy="representative.name" @rowgroup-expand="onRowGroupExpand" @rowgroup-collapse="onRowGroupCollapse"
                sortMode="single" sortField="representative.name" :sortOrder="1">
            <template #groupheader="slotProps">
                <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle; display: inline-block" class="ml-2" />
                <span class="align-middle ml-2 font-bold leading-normal">{{ slotProps.data.representative.name }}</span>
            </template>
            <Column field="representative.name" header="Representative"></Column>
            <Column field="name" header="Name" style="width: 20%"></Column>
            <Column field="country" header="Country" style="width: 20%">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                        <span>{{ slotProps.data.country.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="company" header="Company" style="width: 20%"></Column>
            <Column field="status" header="Status" style="width: 20%">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
                </template>
            </Column>
            <Column field="date" header="Date" style="width: 20%"></Column>
            <template #groupfooter="slotProps">
                <div class="flex justify-end font-bold w-full">Total Customers: {{ calculateCustomerTotal(slotProps.data.representative.name) }}</div>
            </template>
        </DataTable>
        <Toast />
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null,
            expandedRowGroups: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => (this.customers = data));
    },
    methods: {
        onRowGroupExpand(event) {
            this.$toast.add({ severity: 'info', summary: 'Row Group Expanded', detail: 'Value: ' + event.data, life: 3000 });
        },
        onRowGroupCollapse(event) {
            this.$toast.add({ severity: 'success', summary: 'Row Group Collapsed', detail: 'Value: ' + event.data, life: 3000 });
        },
        calculateCustomerTotal(name) {
            let total = 0;

            if (this.customers) {
                for (let customer of this.customers) {
                    if (customer.representative.name === name) {
                        total++;
                    }
                }
            }

            return total;
        },
        getSeverity(status) {
            switch (status) {
                case 'unqualified':
                    return 'danger';

                case 'qualified':
                    return 'success';

                case 'new':
                    return 'info';

                case 'negotiation':
                    return 'warn';

                case 'renewal':
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:expandedRowGroups="expandedRowGroups" :value="customers" tableStyle="min-width: 50rem"
                expandableRowGroups rowGroupMode="subheader" groupRowsBy="representative.name" @rowgroup-expand="onRowGroupExpand" @rowgroup-collapse="onRowGroupCollapse"
                sortMode="single" sortField="representative.name" :sortOrder="1">
            <template #groupheader="slotProps">
                <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle; display: inline-block" class="ml-2" />
                <span class="align-middle ml-2 font-bold leading-normal">{{ slotProps.data.representative.name }}</span>
            </template>
            <Column field="representative.name" header="Representative"></Column>
            <Column field="name" header="Name" style="width: 20%"></Column>
            <Column field="country" header="Country" style="width: 20%">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                        <span>{{ slotProps.data.country.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="company" header="Company" style="width: 20%"></Column>
            <Column field="status" header="Status" style="width: 20%">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
                </template>
            </Column>
            <Column field="date" header="Date" style="width: 20%"></Column>
            <template #groupfooter="slotProps">
                <div class="flex justify-end font-bold w-full">Total Customers: {{ calculateCustomerTotal(slotProps.data.representative.name) }}</div>
            </template>
        </DataTable>
        <Toast />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { CustomerService } from '@/service/CustomerService';

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => (customers.value = data));
});

const customers = ref();
const expandedRowGroups = ref();
const toast = useToast();
const onRowGroupExpand = (event) => {
    toast.add({ severity: 'info', summary: 'Row Group Expanded', detail: 'Value: ' + event.data, life: 3000 });
};
const onRowGroupCollapse = (event) => {
    toast.add({ severity: 'success', summary: 'Row Group Collapsed', detail: 'Value: ' + event.data, life: 3000 });
};
const calculateCustomerTotal = (name) => {
    let total = 0;

    if (customers.value) {
        for (let customer of customers.value) {
            if (customer.representative.name === name) {
                total++;
            }
        }
    }

    return total;
};
const getSeverity = (status) => {
    switch (status) {
        case 'unqualified':
            return 'danger';

        case 'qualified':
            return 'success';

        case 'new':
            return 'info';

        case 'negotiation':
            return 'warn';

        case 'renewal':
            return null;
    }
};
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>this.customers=e)},onRowGroupExpand(e){this.$toast.add({severity:`info`,summary:`Row Group Expanded`,detail:`Value: `+e.data,life:3e3})},onRowGroupCollapse(e){this.$toast.add({severity:`success`,summary:`Row Group Collapsed`,detail:`Value: `+e.data,life:3e3})},calculateCustomerTotal(e){let t=0;if(this.customers)for(let n of this.customers)n.representative.name===e&&t++;return t},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},Jn={class:`card`},Yn=[`alt`,`src`],Xn={class:`align-middle ml-2 font-bold leading-normal`},Zn={class:`flex items-center gap-2`},Qn={class:`flex justify-end font-bold w-full`};function $n(n,c,l,d,f,m){return _(),t(s,null,[u(S,g(o(n.$attrs)),{default:b(()=>[...c[1]||=[r(`p`,null,[i(` When `),r(`i`,null,`expandableRowGroups`),i(` is present in subheader based row grouping, groups can be expanded and collapsed. State of the expansions are controlled using the `),r(`i`,null,`expandedRows`),i(` property and `),r(`i`,null,`rowgroup-expand`),i(` and `),r(`i`,null,`rowgroup-collapse`),i(` events. `)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,Jn,[u(E,{expandedRowGroups:f.expandedRowGroups,"onUpdate:expandedRowGroups":c[0]||=e=>f.expandedRowGroups=e,value:f.customers,expandableRowGroups:``,rowGroupMode:`subheader`,groupRowsBy:`representative.name`,sortMode:`single`,sortField:`representative.name`,sortOrder:1,onRowgroupExpand:m.onRowGroupExpand,onRowgroupCollapse:m.onRowGroupCollapse,tableStyle:`min-width: 50rem`},{groupheader:b(e=>[r(`img`,{alt:e.data.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.data.representative.image}`,width:`32`,style:{"vertical-align":`middle`,display:`inline-block`},class:`ml-2`},null,8,Yn),r(`span`,Xn,a(e.data.representative.name),1)]),groupfooter:b(e=>[r(`div`,Qn,`Total Customers: `+a(m.calculateCustomerTotal(e.data.representative.name)),1)]),default:b(()=>[u(D,{field:`representative.name`,header:`Representative`}),u(D,{field:`name`,header:`Name`,style:{width:`20%`}}),u(D,{field:`country`,header:`Country`,style:{width:`20%`}},{body:b(t=>[r(`div`,Zn,[r(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.data.country.code}`),style:{width:`24px`}},null,2),r(`span`,null,a(t.data.country.name),1)])]),_:1}),u(D,{field:`company`,header:`Company`,style:{width:`20%`}}),u(D,{field:`status`,header:`Status`,style:{width:`20%`}},{body:b(e=>[u(P,{value:e.data.status,severity:m.getSeverity(e.data.status)},null,8,[`value`,`severity`])]),_:1}),u(D,{field:`date`,header:`Date`,style:{width:`20%`}})]),_:1},8,[`expandedRowGroups`,`value`,`onRowgroupExpand`,`onRowgroupCollapse`])])]),_:1},8,[`onLoad`]),u(O,{code:f.code,service:[`CustomerService`]},null,8,[`code`])],64)}var er=d(qn,[[`render`,$n]]),tr={data(){return{customers:null,expandedRowGroups:null,code:{basic:`
<DataTable :value="customers" rowGroupMode="rowspan" groupRowsBy="representative.name" sortMode="single" sortField="representative.name" :sortOrder="1" tableStyle="min-width: 50rem">
    <Column header="#" headerStyle="width:3rem">
        <template #body="slotProps">
            {{ slotProps.index + 1 }}
        </template>
    </Column>
    <Column field="representative.name" header="Representative" style="min-width: 200px">
        <template #body="slotProps">
            <div class="flex items-center gap-2">
                <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle" />
                <span>{{ slotProps.data.representative.name }}</span>
            </div>
        </template>
    </Column>
    <Column field="name" header="Name" style="min-width: 200px"></Column>
    <Column field="country" header="Country" style="min-width: 150px">
        <template #body="slotProps">
            <div class="flex items-center gap-2">
                <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                <span>{{ slotProps.data.country.name }}</span>
            </div>
        </template>
    </Column>
    <Column field="company" header="Company" style="min-width: 200px"></Column>
    <Column field="status" header="Status" style="min-width: 100px">
        <template #body="slotProps">
            <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="customers" rowGroupMode="rowspan" groupRowsBy="representative.name" sortMode="single" sortField="representative.name" :sortOrder="1" tableStyle="min-width: 50rem">
            <Column header="#" headerStyle="width:3rem">
                <template #body="slotProps">
                    {{ slotProps.index + 1 }}
                </template>
            </Column>
            <Column field="representative.name" header="Representative" style="min-width: 200px">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle" />
                        <span>{{ slotProps.data.representative.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="name" header="Name" style="min-width: 200px"></Column>
            <Column field="country" header="Country" style="min-width: 150px">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                        <span>{{ slotProps.data.country.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="company" header="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" style="min-width: 100px">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => (this.customers = data));
    },
    methods: {
        getSeverity(status) {
            switch (status) {
                case 'unqualified':
                    return 'danger';

                case 'qualified':
                    return 'success';

                case 'new':
                    return 'info';

                case 'negotiation':
                    return 'warn';

                case 'renewal':
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="customers" rowGroupMode="rowspan" groupRowsBy="representative.name" sortMode="single" sortField="representative.name" :sortOrder="1" tableStyle="min-width: 50rem">
            <Column header="#" headerStyle="width:3rem">
                <template #body="slotProps">
                    {{ slotProps.index + 1 }}
                </template>
            </Column>
            <Column field="representative.name" header="Representative" style="min-width: 200px">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle" />
                        <span>{{ slotProps.data.representative.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="name" header="Name" style="min-width: 200px"></Column>
            <Column field="country" header="Country" style="min-width: 150px">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                        <span>{{ slotProps.data.country.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="company" header="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" style="min-width: 100px">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { CustomerService } from '@/service/CustomerService';

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => (customers.value = data));
});

const customers = ref();
const getSeverity = (status) => {
    switch (status) {
        case 'unqualified':
            return 'danger';

        case 'qualified':
            return 'success';

        case 'new':
            return 'info';

        case 'negotiation':
            return 'warn';

        case 'renewal':
            return null;
    }
};
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>this.customers=e)},onRowGroupExpand(e){this.$toast.add({severity:`info`,summary:`Row Group Expanded`,detail:`Value: `+e.data,life:3e3})},onRowGroupCollapse(e){this.$toast.add({severity:`success`,summary:`Row Group Collapsed`,detail:`Value: `+e.data,life:3e3})},calculateCustomerTotal(e){let t=0;if(this.customers)for(let n of this.customers)n.representative.name===e&&t++;return t},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},nr={class:`card`},rr={class:`flex items-center gap-2`},ir=[`alt`,`src`],ar={class:`flex items-center gap-2`};function or(n,c,l,d,f,m){return _(),t(s,null,[u(S,g(o(n.$attrs)),{default:b(()=>[...c[0]||=[r(`p`,null,[i(`When `),r(`i`,null,`rowGroupMode`),i(` is configured to be `),r(`i`,null,`rowspan`),i(`, the grouping column spans multiple rows.`)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,nr,[u(E,{value:f.customers,rowGroupMode:`rowspan`,groupRowsBy:`representative.name`,sortMode:`single`,sortField:`representative.name`,sortOrder:1,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{header:`#`,headerStyle:`width:3rem`},{body:b(e=>[i(a(e.index+1),1)]),_:1}),u(D,{field:`representative.name`,header:`Representative`,style:{"min-width":`200px`}},{body:b(e=>[r(`div`,rr,[r(`img`,{alt:e.data.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.data.representative.image}`,width:`32`,style:{"vertical-align":`middle`}},null,8,ir),r(`span`,null,a(e.data.representative.name),1)])]),_:1}),u(D,{field:`name`,header:`Name`,style:{"min-width":`200px`}}),u(D,{field:`country`,header:`Country`,style:{"min-width":`150px`}},{body:b(t=>[r(`div`,ar,[r(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.data.country.code}`),style:{width:`24px`}},null,2),r(`span`,null,a(t.data.country.name),1)])]),_:1}),u(D,{field:`company`,header:`Company`,style:{"min-width":`200px`}}),u(D,{field:`status`,header:`Status`,style:{"min-width":`100px`}},{body:b(e=>[u(P,{value:e.data.status,severity:m.getSeverity(e.data.status)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:f.code,service:[`CustomerService`]},null,8,[`code`])],64)}var sr=d(tr,[[`render`,or]]),cr={data(){return{customers:null,code:{basic:`
<DataTable :value="customers" rowGroupMode="subheader" groupRowsBy="representative.name" sortMode="single"
        sortField="representative.name" :sortOrder="1" scrollable scrollHeight="400px" tableStyle="min-width: 50rem">
    <Column field="representative.name" header="Representative"></Column>
    <Column field="name" header="Name" style="min-width: 200px"></Column>
    <Column field="country" header="Country" style="min-width: 200px">
        <template #body="slotProps">
            <div class="flex items-center gap-2">
                <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                <span>{{ slotProps.data.country.name }}</span>
            </div>
        </template>
    </Column>
    <Column field="company" header="Company" style="min-width: 200px"></Column>
    <Column field="status" header="Status" style="min-width: 200px">
        <template #body="slotProps">
            <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
        </template>
    </Column>
    <Column field="date" header="Date" style="min-width: 200px"></Column>
    <template #groupheader="slotProps">
        <div class="flex items-center gap-2">
            <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle" />
            <span>{{ slotProps.data.representative.name }}</span>
        </div>
    </template>
    <template #groupfooter="slotProps">
        <div class="flex justify-end font-bold w-full">Total Customers: {{ calculateCustomerTotal(slotProps.data.representative.name) }}</div>
    </template>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="customers" rowGroupMode="subheader" groupRowsBy="representative.name" sortMode="single"
                sortField="representative.name" :sortOrder="1" scrollable scrollHeight="400px" tableStyle="min-width: 50rem">
            <Column field="representative.name" header="Representative"></Column>
            <Column field="name" header="Name" style="min-width: 200px"></Column>
            <Column field="country" header="Country" style="min-width: 200px">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                        <span>{{ slotProps.data.country.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="company" header="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" style="min-width: 200px">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
                </template>
            </Column>
            <Column field="date" header="Date" style="min-width: 200px"></Column>
            <template #groupheader="slotProps">
                <div class="flex items-center gap-2">
                    <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle" />
                    <span>{{ slotProps.data.representative.name }}</span>
                </div>
            </template>
            <template #groupfooter="slotProps">
                <div class="flex justify-end font-bold w-full">Total Customers: {{ calculateCustomerTotal(slotProps.data.representative.name) }}</div>
            </template>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => (this.customers = data));
    },
    methods: {
        calculateCustomerTotal(name) {
            let total = 0;

            if (this.customers) {
                for (let customer of this.customers) {
                    if (customer.representative.name === name) {
                        total++;
                    }
                }
            }

            return total;
        },
        getSeverity(status) {
            switch (status) {
                case 'unqualified':
                    return 'danger';

                case 'qualified':
                    return 'success';

                case 'new':
                    return 'info';

                case 'negotiation':
                    return 'warn';

                case 'renewal':
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="customers" rowGroupMode="subheader" groupRowsBy="representative.name" sortMode="single"
                sortField="representative.name" :sortOrder="1" scrollable scrollHeight="400px" tableStyle="min-width: 50rem">
            <Column field="representative.name" header="Representative"></Column>
            <Column field="name" header="Name" style="min-width: 200px"></Column>
            <Column field="country" header="Country" style="min-width: 200px">
                <template #body="slotProps">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.data.country.code}\`" style="width: 24px" />
                        <span>{{ slotProps.data.country.name }}</span>
                    </div>
                </template>
            </Column>
            <Column field="company" header="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" style="min-width: 200px">
                <template #body="slotProps">
                    <Tag :value="slotProps.data.status" :severity="getSeverity(slotProps.data.status)" />
                </template>
            </Column>
            <Column field="date" header="Date" style="min-width: 200px"></Column>
            <template #groupheader="slotProps">
                <div class="flex items-center gap-2">
                    <img :alt="slotProps.data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.data.representative.image}\`" width="32" style="vertical-align: middle" />
                    <span>{{ slotProps.data.representative.name }}</span>
                </div>
            </template>
            <template #groupfooter="slotProps">
                <div class="flex justify-end font-bold w-full">Total Customers: {{ calculateCustomerTotal(slotProps.data.representative.name) }}</div>
            </template>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => (customers.value = data));
});

const customers = ref();
const calculateCustomerTotal = (name) => {
    let total = 0;

    if (customers.value) {
        for (let customer of customers.value) {
            if (customer.representative.name === name) {
                total++;
            }
        }
    }

    return total;
};
const getSeverity = (status) => {
    switch (status) {
        case 'unqualified':
            return 'danger';

        case 'qualified':
            return 'success';

        case 'new':
            return 'info';

        case 'negotiation':
            return 'warn';

        case 'renewal':
            return null;
    }
};
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>this.customers=e)},calculateCustomerTotal(e){let t=0;if(this.customers)for(let n of this.customers)n.representative.name===e&&t++;return t},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},lr={class:`card`},ur={class:`flex items-center gap-2`},dr=[`alt`,`src`],fr={class:`flex items-center gap-2`},pr={class:`flex justify-end font-bold w-full`};function mr(n,c,l,d,f,m){return _(),t(s,null,[u(S,g(o(n.$attrs)),{default:b(()=>[...c[0]||=[r(`p`,null,[i(` Rows are grouped with the `),r(`i`,null,`groupRowsBy`),i(` property. When `),r(`i`,null,`rowGroupMode`),i(` is set as `),r(`i`,null,`subheader`),i(`, a header and footer can be displayed for each group. The content of a group header is provided with `),r(`i`,null,`groupheader`),i(` and footer with `),r(`i`,null,`groupfooter`),i(` slots. `)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,lr,[u(E,{value:f.customers,rowGroupMode:`subheader`,groupRowsBy:`representative.name`,sortMode:`single`,sortField:`representative.name`,sortOrder:1,scrollable:``,scrollHeight:`400px`,tableStyle:`min-width: 50rem`},{groupheader:b(e=>[r(`div`,ur,[r(`img`,{alt:e.data.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.data.representative.image}`,width:`32`,style:{"vertical-align":`middle`}},null,8,dr),r(`span`,null,a(e.data.representative.name),1)])]),groupfooter:b(e=>[r(`div`,pr,`Total Customers: `+a(m.calculateCustomerTotal(e.data.representative.name)),1)]),default:b(()=>[u(D,{field:`representative.name`,header:`Representative`}),u(D,{field:`name`,header:`Name`,style:{"min-width":`200px`}}),u(D,{field:`country`,header:`Country`,style:{"min-width":`200px`}},{body:b(t=>[r(`div`,fr,[r(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.data.country.code}`),style:{width:`24px`}},null,2),r(`span`,null,a(t.data.country.name),1)])]),_:1}),u(D,{field:`company`,header:`Company`,style:{"min-width":`200px`}}),u(D,{field:`status`,header:`Status`,style:{"min-width":`200px`}},{body:b(e=>[u(P,{value:e.data.status,severity:m.getSeverity(e.data.status)},null,8,[`value`,`severity`])]),_:1}),u(D,{field:`date`,header:`Date`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:f.code,service:[`CustomerService`]},null,8,[`code`])],64)}var hr=d(cr,[[`render`,mr]]),gr={data(){return{products:null,selectedProducts:null,metaKey:!0,code:{basic:`
<DataTable v-model:selection="selectedProducts" :value="products" dataKey="id" tableStyle="min-width: 50rem">
    <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:selection="selectedProducts" :value="products" dataKey="id" tableStyle="min-width: 50rem">
            <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            selectedProducts: null,
            metaKey: true
        };
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:selection="selectedProducts" :value="products" dataKey="id" tableStyle="min-width: 50rem">
            <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const selectedProducts = ref();
const metaKey = ref(true);

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},_r={class:`card`};function vr(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,[i(`Specifying `),r(`i`,null,`selectionMode`),i(` as `),r(`i`,null,`multiple`),i(` on a Column, displays a checkbox inside that column for selection.`)],-1),r(`p`,null,[i(`The header checkbox toggles the selection state of the whole dataset by default, when paginator is enabled you may add `),r(`i`,null,`selectAll`),i(` property and `),r(`i`,null,`select-all-change`),i(` event to only control the selection of visible rows.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,_r,[u(E,{selection:l.selectedProducts,"onUpdate:selection":n[0]||=e=>l.selectedProducts=e,value:l.products,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{selectionMode:`multiple`,headerStyle:`width: 3rem`}),u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var yr=d(gr,[[`render`,vr]]),br={data(){return{products:null,code:{basic:`
<DataTable :value="products" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
    <Column class="w-24 !text-end">
        <template #body="{ data }">
            <Button icon="pi pi-search" @click="selectRow(data)" severity="secondary" rounded></Button>
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
            <Column class="w-24 !text-end">
                <template #body="{ data }">
                    <Button icon="pi pi-search" @click="selectRow(data)" severity="secondary" rounded></Button>
                </template>
            </Column>
        </DataTable>
        <Toast/>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        selectRow(data) {
            this.$toast.add({ severity: 'info', summary: data.name, detail: data.inventoryStatus + ' | $' + data.price, life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
            <Column class="w-24 !text-end">
                <template #body="{ data }">
                    <Button icon="pi pi-search" @click="selectRow(data)" severity="secondary" rounded></Button>
                </template>
            </Column>
        </DataTable>
        <Toast />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const toast = useToast();
const selectRow = (data) => {
    toast.add({ severity: 'info', summary: data.name, detail: data.inventoryStatus + ' | $' + data.price, life: 3000 });
};
<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},selectRow(e){this.$toast.add({severity:`info`,summary:e.name,detail:e.inventoryStatus+` | $`+e.price,life:3e3})}}},xr={class:`card`};function Sr(e,n,i,a,c,l){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,`Row selection with an element inside a column is implemented with templating.`,-1)]]),_:1},16),u(p,{onLoad:l.loadDemoData},{default:b(()=>[r(`div`,xr,[u(E,{value:c.products,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`}),u(D,{class:`w-24 !text-end`},{body:b(({data:e})=>[u(y,{icon:`pi pi-search`,onClick:t=>l.selectRow(e),severity:`secondary`,rounded:``},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:c.code,service:[`ProductService`]},null,8,[`code`])],64)}var Cr=d(br,[[`render`,Sr]]),wr={data(){return{products:null,selectedProducts:null,metaKey:!0,code:{basic:`
<ToggleSwitch v-model="metaKey" inputId="input-metakey" />

<DataTable v-model:selection="selectedProducts" :value="products" selectionMode="multiple" :metaKeySelection="metaKey" dataKey="id" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <DataTable v-model:selection="selectedProducts" :value="products" selectionMode="multiple" :metaKeySelection="metaKey" dataKey="id" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            selectedProducts: null,
            metaKey: true
        };
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <DataTable v-model:selection="selectedProducts" :value="products" selectionMode="multiple" :metaKeySelection="metaKey" dataKey="id" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const selectedProducts = ref();
const metaKey = ref(true);

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Tr={class:`card`},Er={class:`flex justify-center items-center mb-6 gap-2`};function Dr(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[2]||=[r(`p`,null,[i(` More than one row is selectable by setting `),r(`i`,null,`selectionMode`),i(` to `),r(`i`,null,`multiple`),i(`. By default in multiple selection mode, metaKey press (e.g. `),r(`i`,null,`⌘`),i(`) is not necessary to add to existing selections. When the optional `),r(`i`,null,`metaKeySelection`),i(` is present, behavior is changed in a way that selecting a new row requires meta key to be present. Note that in touch enabled devices, DataTable always ignores metaKey. `)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Tr,[r(`div`,Er,[u(Y,{modelValue:l.metaKey,"onUpdate:modelValue":n[0]||=e=>l.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),n[3]||=r(`label`,{for:`input-metakey`},`MetaKey`,-1)]),u(E,{selection:l.selectedProducts,"onUpdate:selection":n[1]||=e=>l.selectedProducts=e,value:l.products,selectionMode:`multiple`,metaKeySelection:l.metaKey,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Or=d(wr,[[`render`,Dr]]),kr={data(){return{products:null,selectedProduct:null,code:{basic:`
<DataTable v-model:selection="selectedProduct" :value="products" dataKey="id" tableStyle="min-width: 50rem">
    <Column selectionMode="single" headerStyle="width: 3rem"></Column>
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:selection="selectedProduct" :value="products" dataKey="id" tableStyle="min-width: 50rem">
            <Column selectionMode="single" headerStyle="width: 3rem"></Column>
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:selection="selectedProduct" :value="products" dataKey="id" tableStyle="min-width: 50rem">
            <Column selectionMode="single" headerStyle="width: 3rem"></Column>
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const selectedProduct = ref();

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Ar={class:`card`};function jr(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,[i(` Specifying `),r(`i`,null,`selectionMode`),i(` as `),r(`i`,null,`single`),i(` on a Column, displays a radio button inside that column for selection. By default, row clicks also trigger selection, set `),r(`i`,null,`selectionMode`),i(` of DataTable to `),r(`i`,null,`radiobutton`),i(` to only trigger selection using the radio buttons. `)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Ar,[u(E,{selection:l.selectedProduct,"onUpdate:selection":n[0]||=e=>l.selectedProduct=e,value:l.products,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{selectionMode:`single`,headerStyle:`width: 3rem`}),u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Mr=d(kr,[[`render`,jr]]),Nr={data(){return{products:null,selectedProduct:null,metaKey:!0,code:{basic:`
<DataTable v-model:selection="selectedProduct" :value="products" selectionMode="single" dataKey="id" :metaKeySelection="false"
        @rowSelect="onRowSelect" @rowUnselect="onRowUnselect" tableStyle="min-width: 50rem">
    <Column selectionMode="single" headerStyle="width: 3rem"></Column>
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:selection="selectedProduct" :value="products" selectionMode="single" dataKey="id" :metaKeySelection="false"
                @rowSelect="onRowSelect" @rowUnselect="onRowUnselect" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
        <Toast/>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        onRowSelect(event) {
            this.$toast.add({ severity: 'info', summary: 'Product Selected', detail: 'Name: ' + event.data.name, life: 3000 });
        },
        onRowUnselect(event) {
            this.$toast.add({ severity: 'warn', summary: 'Product Unselected', detail: 'Name: ' + event.data.name, life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:selection="selectedProduct" :value="products" selectionMode="single" dataKey="id" :metaKeySelection="false"
                @rowSelect="onRowSelect" @rowUnselect="onRowUnselect" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
        <Toast/>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const selectedProduct = ref();
const toast = useToast();
const onRowSelect = (event) => {
    toast.add({ severity: 'info', summary: 'Product Selected', detail: 'Name: ' + event.data.name, life: 3000 });
};
const onRowUnselect = (event) => {
    toast.add({ severity: 'warn', summary: 'Product Unselected', detail: 'Name: ' + event.data.name, life: 3000 });
}

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},onRowSelect(e){this.$toast.add({severity:`info`,summary:`Product Selected`,detail:`Name: `+e.data.name,life:3e3})},onRowUnselect(e){this.$toast.add({severity:`warn`,summary:`Product Unselected`,detail:`Name: `+e.data.name,life:3e3})}}},Pr={class:`card`};function Fr(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,[i(`DataTable provides `),r(`i`,null,`row-select`),i(` and `),r(`i`,null,`row-unselect`),i(` events to listen selection events.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Pr,[u(E,{selection:l.selectedProduct,"onUpdate:selection":n[0]||=e=>l.selectedProduct=e,value:l.products,selectionMode:`single`,dataKey:`id`,metaKeySelection:!1,onRowSelect:d.onRowSelect,onRowUnselect:d.onRowUnselect,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`,`onRowSelect`,`onRowUnselect`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ir=d(Nr,[[`render`,Fr]]),Lr={data(){return{products:null,selectedProduct:null,metaKey:!0,code:{basic:`
<ToggleSwitch v-model="metaKey" inputId="input-metakey" />

<DataTable v-model:selection="selectedProduct" :value="products" selectionMode="single" :metaKeySelection="metaKey" dataKey="id" tableStyle="min-width: 50rem">
    <Column field="code" header="Code"></Column>
    <Column field="name" header="Name"></Column>
    <Column field="category" header="Category"></Column>
    <Column field="quantity" header="Quantity"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <DataTable v-model:selection="selectedProduct" :value="products" selectionMode="single" :metaKeySelection="metaKey" dataKey="id" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script>
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            selectedProduct: null,
            metaKey: true
        };
    },
    mounted() {
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <DataTable v-model:selection="selectedProduct" :value="products" selectionMode="single" :metaKeySelection="metaKey" dataKey="id" tableStyle="min-width: 50rem">
            <Column field="code" header="Code"></Column>
            <Column field="name" header="Name"></Column>
            <Column field="category" header="Category"></Column>
            <Column field="quantity" header="Quantity"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const selectedProduct = ref();
const metaKey = ref(true);

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Rr={class:`card`},zr={class:`flex justify-center items-center mb-6 gap-2`};function Br(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[2]||=[r(`p`,null,[i(` Single row selection is enabled by defining `),r(`i`,null,`selectionMode`),i(` as `),r(`i`,null,`single`),i(` along with a value binding using `),r(`i`,null,`selection`),i(` property. When available, it is suggested to provide a unique identifier of a row with `),r(`i`,null,`dataKey`),i(` to optimize performance. `)],-1),r(`p`,null,[i(` By default, metaKey press (e.g. `),r(`i`,null,`⌘`),i(`) is necessary to unselect a row however this can be configured with disabling the `),r(`i`,null,`metaKeySelection`),i(` property. In touch enabled devices this option has no effect and behavior is same as setting it to false. `)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Rr,[r(`div`,zr,[u(Y,{modelValue:l.metaKey,"onUpdate:modelValue":n[0]||=e=>l.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),n[3]||=r(`label`,{for:`input-metakey`},`MetaKey`,-1)]),u(E,{selection:l.selectedProduct,"onUpdate:selection":n[1]||=e=>l.selectedProduct=e,value:l.products,selectionMode:`single`,metaKeySelection:l.metaKey,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`}),u(D,{field:`name`,header:`Name`}),u(D,{field:`category`,header:`Category`}),u(D,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Vr=d(Lr,[[`render`,Br]]),Hr={data(){return{customers:null,selectedCustomers:null,filters:null,representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],code:{basic:`
<DataTable v-model:filters="filters" v-model:selection="selectedCustomers" :value="customers" paginator :rows="10" dataKey="id" filterDisplay="menu"
    :globalFilterFields="['name', 'country.name', 'representative.name', 'balance', 'status']">
    <template #header>
        <div class="flex justify-between">
            <Button type="button" icon="pi pi-filter-slash" label="Clear" variant="outlined" @click="clearFilter()" />
            <IconField>
                <InputIcon>
                    <i class="pi pi-search" />
                </InputIcon>
                <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
            </IconField>
        </div>
    </template>
    <template #empty> No customers found. </template>
    <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
    <Column field="name" header="Name" sortable style="min-width: 14rem">
        <template #body="{ data }">
            {{ data.name }}
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
        </template>
    </Column>
    <Column header="Country" sortable sortField="country.name" filterField="country.name" style="min-width: 14rem">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                <span>{{ data.country.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel }">
            <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
        </template>
    </Column>
    <Column header="Agent" sortable sortField="representative.name" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="min-width: 14rem">
        <template #body="{ data }">
            <div class="flex items-center gap-2">
                <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                <span>{{ data.representative.name }}</span>
            </div>
        </template>
        <template #filter="{ filterModel }">
            <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                <template #option="slotProps">
                    <div class="flex items-center gap-2">
                        <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                        <span>{{ slotProps.option.name }}</span>
                    </div>
                </template>
            </MultiSelect>
        </template>
    </Column>
    <Column field="date" header="Date" sortable filterField="date" dataType="date" style="min-width: 10rem">
        <template #body="{ data }">
            {{ formatDate(data.date) }}
        </template>
        <template #filter="{ filterModel }">
            <DatePicker v-model="filterModel.value" dateFormat="mm/dd/yy" placeholder="mm/dd/yyyy" />
        </template>
    </Column>
    <Column field="balance" header="Balance" sortable filterField="balance" dataType="numeric" style="min-width: 10rem">
        <template #body="{ data }">
            {{ formatCurrency(data.balance) }}
        </template>
        <template #filter="{ filterModel }">
            <InputNumber v-model="filterModel.value" mode="currency" currency="USD" locale="en-US" />
        </template>
    </Column>
    <Column header="Status" field="status" sortable :filterMenuStyle="{ width: '14rem' }" style="min-width: 12rem">
        <template #body="{ data }">
            <Tag :value="data.status" :severity="getSeverity(data.status)" />
        </template>
        <template #filter="{ filterModel }">
            <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                <template #option="slotProps">
                    <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                </template>
            </Select>
        </template>
    </Column>
    <Column field="activity" header="Activity" sortable :showFilterMatchModes="false" style="min-width: 12rem">
        <template #body="{ data }">
            <ProgressBar :value="data.activity" :showValue="false" style="height: 6px"></ProgressBar>
        </template>
        <template #filter="{ filterModel }">
            <Slider v-model="filterModel.value" range class="m-4"></Slider>
            <div class="flex items-center justify-between px-2">
                <span>{{ filterModel.value ? filterModel.value[0] : 0 }}</span>
                <span>{{ filterModel.value ? filterModel.value[1] : 100 }}</span>
            </div>
        </template>
    </Column>
    <Column headerStyle="width: 5rem; text-align: center" bodyStyle="text-align: center; overflow: visible">
        <template #body>
            <Button type="button" icon="pi pi-cog" rounded />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" v-model:selection="selectedCustomers" :value="customers" paginator :rows="10" dataKey="id" filterDisplay="menu"
            :globalFilterFields="['name', 'country.name', 'representative.name', 'balance', 'status']">
            <template #header>
                <div class="flex justify-between">
                    <Button type="button" icon="pi pi-filter-slash" label="Clear" variant="outlined" @click="clearFilter()" />
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found. </template>
            <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
            <Column field="name" header="Name" sortable style="min-width: 14rem">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" sortable sortField="country.name" filterField="country.name" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
                </template>
            </Column>
            <Column header="Agent" sortable sortField="representative.name" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column field="date" header="Date" sortable filterField="date" dataType="date" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatDate(data.date) }}
                </template>
                <template #filter="{ filterModel }">
                    <DatePicker v-model="filterModel.value" dateFormat="mm/dd/yy" placeholder="mm/dd/yyyy" />
                </template>
            </Column>
            <Column field="balance" header="Balance" sortable filterField="balance" dataType="numeric" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatCurrency(data.balance) }}
                </template>
                <template #filter="{ filterModel }">
                    <InputNumber v-model="filterModel.value" mode="currency" currency="USD" locale="en-US" />
                </template>
            </Column>
            <Column header="Status" field="status" sortable :filterMenuStyle="{ width: '14rem' }" style="min-width: 12rem">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel }">
                    <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <Column field="activity" header="Activity" sortable :showFilterMatchModes="false" style="min-width: 12rem">
                <template #body="{ data }">
                    <ProgressBar :value="data.activity" :showValue="false" style="height: 6px"></ProgressBar>
                </template>
                <template #filter="{ filterModel }">
                    <Slider v-model="filterModel.value" range class="m-4"></Slider>
                    <div class="flex items-center justify-between px-2">
                        <span>{{ filterModel.value ? filterModel.value[0] : 0 }}</span>
                        <span>{{ filterModel.value ? filterModel.value[1] : 100 }}</span>
                    </div>
                </template>
            </Column>
            <Column headerStyle="width: 5rem; text-align: center" bodyStyle="text-align: center; overflow: visible">
                <template #body>
                    <Button type="button" icon="pi pi-cog" rounded />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';
import { FilterMatchMode, FilterOperator } from '@wawjs/vue-prime-core/api';

export default {
    data() {
        return {
            customers: null,
            selectedCustomers: null,
            filters: null,
            representatives: [
                { name: 'Amy Elsner', image: 'amyelsner.png' },
                { name: 'Anna Fali', image: 'annafali.png' },
                { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
                { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
                { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
                { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
                { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
                { name: 'Onyama Limba', image: 'onyamalimba.png' },
                { name: 'Stephen Shaw', image: 'stephenshaw.png' },
                { name: 'XuXue Feng', image: 'xuxuefeng.png' }
            ],
            statuses: ['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal']
        };
    },
    created() {
        this.initFilters();
    },
    mounted() {
        CustomerService.getCustomersLarge().then((data) => {
            this.customers = this.getCustomers(data);
        });
    },
    methods: {
        formatDate(value) {
            return value.toLocaleDateString('en-US', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        },
        formatCurrency(value) {
            return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
        },
        clearFilter() {
            this.initFilters();
        },
        initFilters() {
            this.filters = {
                global: { value: null, matchMode: FilterMatchMode.CONTAINS },
                name: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                'country.name': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
                representative: { value: null, matchMode: FilterMatchMode.IN },
                date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
                balance: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
                status: { operator: FilterOperator.OR, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
                activity: { value: [0, 100], matchMode: FilterMatchMode.BETWEEN },
                verified: { value: null, matchMode: FilterMatchMode.EQUALS }
            };
        },
        getCustomers(data) {
            return [...(data || [])].map((d) => {
                d.date = new Date(d.date);

                return d;
            });
        },
        getSeverity(status) {
            switch (status) {
                case 'unqualified':
                    return 'danger';

                case 'qualified':
                    return 'success';

                case 'new':
                    return 'info';

                case 'negotiation':
                    return 'warn';

                case 'renewal':
                    return null;
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable v-model:filters="filters" v-model:selection="selectedCustomers" :value="customers" paginator :rows="10" dataKey="id" filterDisplay="menu"
            :globalFilterFields="['name', 'country.name', 'representative.name', 'balance', 'status']">
            <template #header>
                <div class="flex justify-between">
                    <Button type="button" icon="pi pi-filter-slash" label="Clear" variant="outlined" @click="clearFilter()" />
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found. </template>
            <Column selectionMode="multiple" headerStyle="width: 3rem"></Column>
            <Column field="name" header="Name" sortable style="min-width: 14rem">
                <template #body="{ data }">
                    {{ data.name }}
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by name" />
                </template>
            </Column>
            <Column header="Country" sortable sortField="country.name" filterField="country.name" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img alt="flag" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${data.country.code}\`" style="width: 24px" />
                        <span>{{ data.country.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <InputText v-model="filterModel.value" type="text" placeholder="Search by country" />
                </template>
            </Column>
            <Column header="Agent" sortable sortField="representative.name" filterField="representative" :showFilterMatchModes="false" :filterMenuStyle="{ width: '14rem' }" style="min-width: 14rem">
                <template #body="{ data }">
                    <div class="flex items-center gap-2">
                        <img :alt="data.representative.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${data.representative.image}\`" style="width: 32px" />
                        <span>{{ data.representative.name }}</span>
                    </div>
                </template>
                <template #filter="{ filterModel }">
                    <MultiSelect v-model="filterModel.value" :options="representatives" optionLabel="name" placeholder="Any">
                        <template #option="slotProps">
                            <div class="flex items-center gap-2">
                                <img :alt="slotProps.option.name" :src="\`https://primefaces.org/cdn/primevue/images/avatar/\${slotProps.option.image}\`" style="width: 32px" />
                                <span>{{ slotProps.option.name }}</span>
                            </div>
                        </template>
                    </MultiSelect>
                </template>
            </Column>
            <Column field="date" header="Date" sortable filterField="date" dataType="date" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatDate(data.date) }}
                </template>
                <template #filter="{ filterModel }">
                    <DatePicker v-model="filterModel.value" dateFormat="mm/dd/yy" placeholder="mm/dd/yyyy" />
                </template>
            </Column>
            <Column field="balance" header="Balance" sortable filterField="balance" dataType="numeric" style="min-width: 10rem">
                <template #body="{ data }">
                    {{ formatCurrency(data.balance) }}
                </template>
                <template #filter="{ filterModel }">
                    <InputNumber v-model="filterModel.value" mode="currency" currency="USD" locale="en-US" />
                </template>
            </Column>
            <Column header="Status" field="status" sortable :filterMenuStyle="{ width: '14rem' }" style="min-width: 12rem">
                <template #body="{ data }">
                    <Tag :value="data.status" :severity="getSeverity(data.status)" />
                </template>
                <template #filter="{ filterModel }">
                    <Select v-model="filterModel.value" :options="statuses" placeholder="Select One" showClear>
                        <template #option="slotProps">
                            <Tag :value="slotProps.option" :severity="getSeverity(slotProps.option)" />
                        </template>
                    </Select>
                </template>
            </Column>
            <Column field="activity" header="Activity" sortable :showFilterMatchModes="false" style="min-width: 12rem">
                <template #body="{ data }">
                    <ProgressBar :value="data.activity" :showValue="false" style="height: 6px"></ProgressBar>
                </template>
                <template #filter="{ filterModel }">
                    <Slider v-model="filterModel.value" range class="m-4"></Slider>
                    <div class="flex items-center justify-between px-2">
                        <span>{{ filterModel.value ? filterModel.value[0] : 0 }}</span>
                        <span>{{ filterModel.value ? filterModel.value[1] : 100 }}</span>
                    </div>
                </template>
            </Column>
            <Column headerStyle="width: 5rem; text-align: center" bodyStyle="text-align: center; overflow: visible">
                <template #body>
                    <Button type="button" icon="pi pi-cog" rounded />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';
import { FilterMatchMode, FilterOperator } from '@wawjs/vue-prime-core/api';

const customers = ref();
const selectedCustomers = ref();
const filters = ref();
const representatives = ref([
    { name: 'Amy Elsner', image: 'amyelsner.png' },
    { name: 'Anna Fali', image: 'annafali.png' },
    { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
    { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
    { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
    { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
    { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
    { name: 'Onyama Limba', image: 'onyamalimba.png' },
    { name: 'Stephen Shaw', image: 'stephenshaw.png' },
    { name: 'XuXue Feng', image: 'xuxuefeng.png' }
]);
const statuses = ref(['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal']);

onMounted(() => {
    CustomerService.getCustomersLarge().then((data) => {
        customers.value = getCustomers(data);
    });
});


const initFilters = () => {
    filters.value = {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        'country.name': { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.STARTS_WITH }] },
        representative: { value: null, matchMode: FilterMatchMode.IN },
        date: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.DATE_IS }] },
        balance: { operator: FilterOperator.AND, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
        status: { operator: FilterOperator.OR, constraints: [{ value: null, matchMode: FilterMatchMode.EQUALS }] },
        activity: { value: [0, 100], matchMode: FilterMatchMode.BETWEEN },
        verified: { value: null, matchMode: FilterMatchMode.EQUALS }
    };
};

initFilters();

const formatDate = (value) => {
    return value.toLocaleDateString('en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
};
const formatCurrency = (value) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
};
const clearFilter = () => {
    initFilters();
};
const getCustomers = (data) => {
    return [...(data || [])].map((d) => {
        d.date = new Date(d.date);

        return d;
    });
};
const getSeverity = (status) => {
    switch (status) {
        case 'unqualified':
            return 'danger';

        case 'qualified':
            return 'success';

        case 'new':
            return 'info';

        case 'negotiation':
            return 'warn';

        case 'renewal':
            return null;
    }
};
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...`}}},created(){this.initFilters()},methods:{loadDemoData(){I.getCustomersLarge().then(e=>{this.customers=this.getCustomers(e)})},formatDate(e){return e.toLocaleDateString(`en-US`,{day:`2-digit`,month:`2-digit`,year:`numeric`})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},clearFilter(){this.initFilters()},initFilters(){this.filters={global:{value:null,matchMode:n.CONTAINS},name:{operator:T.AND,constraints:[{value:null,matchMode:n.STARTS_WITH}]},"country.name":{operator:T.AND,constraints:[{value:null,matchMode:n.STARTS_WITH}]},representative:{value:null,matchMode:n.IN},date:{operator:T.AND,constraints:[{value:null,matchMode:n.DATE_IS}]},balance:{operator:T.AND,constraints:[{value:null,matchMode:n.EQUALS}]},status:{operator:T.OR,constraints:[{value:null,matchMode:n.EQUALS}]},activity:{value:[0,100],matchMode:n.BETWEEN},verified:{value:null,matchMode:n.EQUALS}}},getCustomers(e){return[...e||[]].map(e=>(e.date=new Date(e.date),e))},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},Ur={class:`card`},Wr={class:`flex justify-between`},Gr={class:`flex items-center gap-2`},Kr={class:`flex items-center gap-2`},qr=[`alt`,`src`],Jr={class:`flex items-center gap-2`},Yr=[`alt`,`src`],Xr={class:`flex items-center justify-between px-2`};function Zr(n,c,l,d,f,m){return _(),t(s,null,[u(S,g(o(n.$attrs)),{default:b(()=>[...c[4]||=[r(`p`,null,`DataTable with selection, pagination, filtering, sorting and templating.`,-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,Ur,[u(E,{filters:f.filters,"onUpdate:filters":c[2]||=e=>f.filters=e,selection:f.selectedCustomers,"onUpdate:selection":c[3]||=e=>f.selectedCustomers=e,value:f.customers,paginator:``,rows:10,dataKey:`id`,filterDisplay:`menu`,globalFilterFields:[`name`,`country.name`,`representative.name`,`balance`,`status`]},{header:b(()=>[r(`div`,Wr,[u(y,{type:`button`,icon:`pi pi-filter-slash`,label:`Clear`,variant:`outlined`,onClick:c[0]||=e=>m.clearFilter()}),u(L,null,{default:b(()=>[u(R,null,{default:b(()=>[...c[5]||=[r(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),u(z,{modelValue:f.filters.global.value,"onUpdate:modelValue":c[1]||=e=>f.filters.global.value=e,placeholder:`Keyword Search`},null,8,[`modelValue`])]),_:1})])]),empty:b(()=>[...c[6]||=[i(` No customers found. `,-1)]]),default:b(()=>[u(D,{selectionMode:`multiple`,headerStyle:`width: 3rem`}),u(D,{field:`name`,header:`Name`,sortable:``,style:{"min-width":`14rem`}},{body:b(({data:e})=>[i(a(e.name),1)]),filter:b(({filterModel:e})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Country`,sortable:``,sortField:`country.name`,filterField:`country.name`,style:{"min-width":`14rem`}},{body:b(({data:t})=>[r(`div`,Gr,[r(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.country.code}`),style:{width:`24px`}},null,2),r(`span`,null,a(t.country.name),1)])]),filter:b(({filterModel:e})=>[u(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Agent`,sortable:``,sortField:`representative.name`,filterField:`representative`,showFilterMatchModes:!1,filterMenuStyle:{width:`14rem`},style:{"min-width":`14rem`}},{body:b(({data:e})=>[r(`div`,Kr,[r(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,qr),r(`span`,null,a(e.representative.name),1)])]),filter:b(({filterModel:e})=>[u(j,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:f.representatives,optionLabel:`name`,placeholder:`Any`},{option:b(e=>[r(`div`,Jr,[r(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,Yr),r(`span`,null,a(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),u(D,{field:`date`,header:`Date`,sortable:``,filterField:`date`,dataType:`date`,style:{"min-width":`10rem`}},{body:b(({data:e})=>[i(a(m.formatDate(e.date)),1)]),filter:b(({filterModel:e})=>[u(H,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,dateFormat:`mm/dd/yy`,placeholder:`mm/dd/yyyy`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{field:`balance`,header:`Balance`,sortable:``,filterField:`balance`,dataType:`numeric`,style:{"min-width":`10rem`}},{body:b(({data:e})=>[i(a(m.formatCurrency(e.balance)),1)]),filter:b(({filterModel:e})=>[u(V,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),u(D,{header:`Status`,sortable:``,field:`status`,filterMenuStyle:{width:`14rem`},style:{"min-width":`12rem`}},{body:b(({data:e})=>[u(P,{value:e.status,severity:m.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:b(({filterModel:e})=>[u(B,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:f.statuses,placeholder:`Select One`,showClear:``},{option:b(e=>[u(P,{value:e.option,severity:m.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),u(D,{field:`activity`,header:`Activity`,sortable:``,showFilterMatchModes:!1,style:{"min-width":`12rem`}},{body:b(({data:e})=>[u(U,{value:e.activity,showValue:!1,style:{height:`6px`}},null,8,[`value`])]),filter:b(({filterModel:e})=>[u(W,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,range:``,class:`m-4`},null,8,[`modelValue`,`onUpdate:modelValue`]),r(`div`,Xr,[r(`span`,null,a(e.value?e.value[0]:0),1),r(`span`,null,a(e.value?e.value[1]:100),1)])]),_:1}),u(D,{headerStyle:`width: 5rem; text-align: center`,bodyStyle:`text-align: center; overflow: visible`},{body:b(()=>[u(y,{type:`button`,icon:`pi pi-cog`,rounded:``})]),_:1})]),_:1},8,[`filters`,`selection`,`value`])])]),_:1},8,[`onLoad`]),u(O,{code:f.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Qr=d(Hr,[[`render`,Zr]]),$r={data(){return{products:null,productDialog:!1,deleteProductDialog:!1,deleteProductsDialog:!1,product:{},selectedProducts:null,filters:{},submitted:!1,statuses:[{label:`INSTOCK`,value:`instock`},{label:`LOWSTOCK`,value:`lowstock`},{label:`OUTOFSTOCK`,value:`outofstock`}],code:{basic:`
<Toolbar class="mb-6">
    <template #start>
        <Button label="New" icon="pi pi-plus" class="mr-2" @click="openNew" />
        <Button label="Delete" icon="pi pi-trash" severity="danger" variant="outlined" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
    </template>

    <template #end>
        <FileUpload mode="basic" accept="image/*" :maxFileSize="1000000" label="Import" customUpload chooseLabel="Import" class="mr-2" auto :chooseButtonProps="{ severity: 'secondary' }" />
        <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
    </template>
</Toolbar>

<DataTable
    ref="dt"
    v-model:selection="selectedProducts"
    :value="products"
    dataKey="id"
    :paginator="true"
    :rows="10"
    :filters="filters"
    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
    :rowsPerPageOptions="[5, 10, 25]"
    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
>
    <template #header>
        <div class="flex flex-wrap gap-2 items-center justify-between">
            <h4 class="m-0">Manage Products</h4>
            <IconField>
                <InputIcon>
                    <i class="pi pi-search" />
                </InputIcon>
                <InputText v-model="filters['global'].value" placeholder="Search..." />
            </IconField>
        </div>
    </template>

    <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
    <Column field="code" header="Code" sortable style="min-width: 12rem"></Column>
    <Column field="name" header="Name" sortable style="min-width: 16rem"></Column>
    <Column header="Image">
        <template #body="slotProps">
            <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="rounded" style="width: 64px" />
        </template>
    </Column>
    <Column field="price" header="Price" sortable style="min-width: 8rem">
        <template #body="slotProps">
            {{ formatCurrency(slotProps.data.price) }}
        </template>
    </Column>
    <Column field="category" header="Category" sortable style="min-width: 10rem"></Column>
    <Column field="rating" header="Reviews" sortable style="min-width: 12rem">
        <template #body="slotProps">
            <Rating :modelValue="slotProps.data.rating" :readonly="true" />
        </template>
    </Column>
    <Column field="inventoryStatus" header="Status" sortable style="min-width: 12rem">
        <template #body="slotProps">
            <Tag :value="slotProps.data.inventoryStatus" :severity="getStatusLabel(slotProps.data.inventoryStatus)" />
        </template>
    </Column>
    <Column :exportable="false" style="min-width: 12rem">
        <template #body="slotProps">
            <Button icon="pi pi-pencil" variant="outlined" rounded class="mr-2" @click="editProduct(slotProps.data)" />
            <Button icon="pi pi-trash" variant="outlined" rounded severity="danger" @click="confirmDeleteProduct(slotProps.data)" />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" class="mr-2" @click="openNew" />
                    <Button label="Delete" icon="pi pi-trash" severity="danger" variant="outlined" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
                </template>

                <template #end>
                    <FileUpload mode="basic" accept="image/*" :maxFileSize="1000000" label="Import" customUpload chooseLabel="Import" class="mr-2" auto :chooseButtonProps="{ severity: 'secondary' }" />
                    <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                v-model:selection="selectedProducts"
                :value="products"
                dataKey="id"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">Manage Products</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
                <Column field="code" header="Code" sortable style="min-width: 12rem"></Column>
                <Column field="name" header="Name" sortable style="min-width: 16rem"></Column>
                <Column header="Image">
                    <template #body="slotProps">
                        <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="rounded" style="width: 64px" />
                    </template>
                </Column>
                <Column field="price" header="Price" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        {{ formatCurrency(slotProps.data.price) }}
                    </template>
                </Column>
                <Column field="category" header="Category" sortable style="min-width: 10rem"></Column>
                <Column field="rating" header="Reviews" sortable style="min-width: 12rem">
                    <template #body="slotProps">
                        <Rating :modelValue="slotProps.data.rating" :readonly="true" />
                    </template>
                </Column>
                <Column field="inventoryStatus" header="Status" sortable style="min-width: 12rem">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.inventoryStatus" :severity="getStatusLabel(slotProps.data.inventoryStatus)" />
                    </template>
                </Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" variant="outlined" rounded class="mr-2" @click="editProduct(slotProps.data)" />
                        <Button icon="pi pi-trash" variant="outlined" rounded severity="danger" @click="confirmDeleteProduct(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="productDialog" :style="{ width: '450px' }" header="Product Details" :modal="true">
            <div class="flex flex-col gap-6">
                <img v-if="product.image" :src="\`https://primefaces.org/cdn/primevue/images/product/\${product.image}\`" :alt="product.image" class="block m-auto pb-4" />
                <div>
                    <label for="name" class="block font-bold mb-3">Name</label>
                    <InputText id="name" v-model.trim="product.name" required="true" autofocus :invalid="submitted && !product.name" fluid />
                    <small v-if="submitted && !product.name" class="text-red-500">Name is required.</small>
                </div>
                <div>
                    <label for="description" class="block font-bold mb-3">Description</label>
                    <Textarea id="description" v-model="product.description" required="true" rows="3" cols="20" fluid />
                </div>
                <div>
                    <label for="inventoryStatus" class="block font-bold mb-3">Inventory Status</label>
                    <Select id="inventoryStatus" v-model="product.inventoryStatus" :options="statuses" optionLabel="label" placeholder="Select a Status" fluid></Select>
                </div>

                <div>
                    <span class="block font-bold mb-4">Category</span>
                    <div class="grid grid-cols-12 gap-4">
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category1" v-model="product.category" name="category" value="Accessories" />
                            <label for="category1">Accessories</label>
                        </div>
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category2" v-model="product.category" name="category" value="Clothing" />
                            <label for="category2">Clothing</label>
                        </div>
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category3" v-model="product.category" name="category" value="Electronics" />
                            <label for="category3">Electronics</label>
                        </div>
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category4" v-model="product.category" name="category" value="Fitness" />
                            <label for="category4">Fitness</label>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                        <label for="price" class="block font-bold mb-3">Price</label>
                        <InputNumber id="price" v-model="product.price" mode="currency" currency="USD" locale="en-US" fluid />
                    </div>
                    <div class="col-span-6">
                        <label for="quantity" class="block font-bold mb-3">Quantity</label>
                        <InputNumber id="quantity" v-model="product.quantity" integeronly fluid />
                    </div>
                </div>
            </div>

            <template #footer>
                <Button label="Cancel" icon="pi pi-times" text @click="hideDialog" />
                <Button label="Save" icon="pi pi-check" @click="saveProduct" />
            </template>
        </Dialog>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="product"
                    >Are you sure you want to delete <b>{{ product.name }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" severity="secondary" variant="text" />
                <Button label="Yes" icon="pi pi-check" @click="deleteProduct" severity="danger" />
            </template>
        </Dialog>

        <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="product">Are you sure you want to delete the selected products?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" severity="secondary" variant="text" />
                <Button label="Yes" icon="pi pi-check" text @click="deleteSelectedProducts" severity="danger" />
            </template>
        </Dialog>
	</div>
</template>

<script>
import { FilterMatchMode } from '@wawjs/vue-prime-core/api';
import { ProductService } from '@/service/ProductService';

export default {
    data() {
        return {
            products: null,
            productDialog: false,
            deleteProductDialog: false,
            deleteProductsDialog: false,
            product: {},
            selectedProducts: null,
            filters: {},
            submitted: false,
            statuses: [
				{label: 'INSTOCK', value: 'instock'},
				{label: 'LOWSTOCK', value: 'lowstock'},
				{label: 'OUTOFSTOCK', value: 'outofstock'}
            ]
        }
    },
    created() {
        this.initFilters();
    },
    mounted() {
        ProductService.getProducts().then((data) => (this.products = data));
    },
    methods: {
        formatCurrency(value) {
            if(value)
				return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
			return;
        },
        openNew() {
            this.product = {};
            this.submitted = false;
            this.productDialog = true;
        },
        hideDialog() {
            this.productDialog = false;
            this.submitted = false;
        },
        saveProduct() {
            this.submitted = true;

			if (this.product?.name?.trim()) {
                if (this.product.id) {
                    this.product.inventoryStatus = this.product.inventoryStatus.value ? this.product.inventoryStatus.value: this.product.inventoryStatus;
                    this.products[this.findIndexById(this.product.id)] = this.product;
                    this.$toast.add({severity:'success', summary: 'Successful', detail: 'Product Updated', life: 3000});
                }
                else {
                    this.product.id = this.createId();
                    this.product.code = this.createId();
                    this.product.image = 'product-placeholder.svg';
                    this.product.inventoryStatus = this.product.inventoryStatus ? this.product.inventoryStatus.value : 'INSTOCK';
                    this.products.push(this.product);
                    this.$toast.add({severity:'success', summary: 'Successful', detail: 'Product Created', life: 3000});
                }

                this.productDialog = false;
                this.product = {};
            }
        },
        editProduct(product) {
            this.product = {...product};
            this.productDialog = true;
        },
        confirmDeleteProduct(product) {
            this.product = product;
            this.deleteProductDialog = true;
        },
        deleteProduct() {
            this.products = this.products.filter(val => val.id !== this.product.id);
            this.deleteProductDialog = false;
            this.product = {};
            this.$toast.add({severity:'success', summary: 'Successful', detail: 'Product Deleted', life: 3000});
        },
        findIndexById(id) {
            let index = -1;
            for (let i = 0; i < this.products.length; i++) {
                if (this.products[i].id === id) {
                    index = i;
                    break;
                }
            }

            return index;
        },
        createId() {
            let id = '';
            var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            for ( var i = 0; i < 5; i++ ) {
                id += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            return id;
        },
        exportCSV() {
            this.$refs.dt.exportCSV();
        },
        confirmDeleteSelected() {
            this.deleteProductsDialog = true;
        },
        deleteSelectedProducts() {
            this.products = this.products.filter(val => !this.selectedProducts.includes(val));
            this.deleteProductsDialog = false;
            this.selectedProducts = null;
            this.$toast.add({severity:'success', summary: 'Successful', detail: 'Products Deleted', life: 3000});
        },
        initFilters() {
            this.filters = {
                'global': {value: null, matchMode: FilterMatchMode.CONTAINS},
            }
        },
        getStatusLabel(status) {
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
}
<\/script>

`,composition:`
<template>
    <div>
        <div class="card">
            <Toolbar class="mb-6">
                <template #start>
                    <Button label="New" icon="pi pi-plus" class="mr-2" @click="openNew" />
                    <Button label="Delete" icon="pi pi-trash" severity="danger" variant="outlined" @click="confirmDeleteSelected" :disabled="!selectedProducts || !selectedProducts.length" />
                </template>

                <template #end>
                    <FileUpload mode="basic" accept="image/*" :maxFileSize="1000000" label="Import" customUpload chooseLabel="Import" class="mr-2" auto :chooseButtonProps="{ severity: 'secondary' }" />
                    <Button label="Export" icon="pi pi-upload" severity="secondary" @click="exportCSV($event)" />
                </template>
            </Toolbar>

            <DataTable
                ref="dt"
                v-model:selection="selectedProducts"
                :value="products"
                dataKey="id"
                :paginator="true"
                :rows="10"
                :filters="filters"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                :rowsPerPageOptions="[5, 10, 25]"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products"
            >
                <template #header>
                    <div class="flex flex-wrap gap-2 items-center justify-between">
                        <h4 class="m-0">Manage Products</h4>
                        <IconField>
                            <InputIcon>
                                <i class="pi pi-search" />
                            </InputIcon>
                            <InputText v-model="filters['global'].value" placeholder="Search..." />
                        </IconField>
                    </div>
                </template>

                <Column selectionMode="multiple" style="width: 3rem" :exportable="false"></Column>
                <Column field="code" header="Code" sortable style="min-width: 12rem"></Column>
                <Column field="name" header="Name" sortable style="min-width: 16rem"></Column>
                <Column header="Image">
                    <template #body="slotProps">
                        <img :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.data.image}\`" :alt="slotProps.data.image" class="rounded" style="width: 64px" />
                    </template>
                </Column>
                <Column field="price" header="Price" sortable style="min-width: 8rem">
                    <template #body="slotProps">
                        {{ formatCurrency(slotProps.data.price) }}
                    </template>
                </Column>
                <Column field="category" header="Category" sortable style="min-width: 10rem"></Column>
                <Column field="rating" header="Reviews" sortable style="min-width: 12rem">
                    <template #body="slotProps">
                        <Rating :modelValue="slotProps.data.rating" :readonly="true" />
                    </template>
                </Column>
                <Column field="inventoryStatus" header="Status" sortable style="min-width: 12rem">
                    <template #body="slotProps">
                        <Tag :value="slotProps.data.inventoryStatus" :severity="getStatusLabel(slotProps.data.inventoryStatus)" />
                    </template>
                </Column>
                <Column :exportable="false" style="min-width: 12rem">
                    <template #body="slotProps">
                        <Button icon="pi pi-pencil" variant="outlined" rounded class="mr-2" @click="editProduct(slotProps.data)" />
                        <Button icon="pi pi-trash" variant="outlined" rounded severity="danger" @click="confirmDeleteProduct(slotProps.data)" />
                    </template>
                </Column>
            </DataTable>
        </div>

        <Dialog v-model:visible="productDialog" :style="{ width: '450px' }" header="Product Details" :modal="true">
            <div class="flex flex-col gap-6">
                <img v-if="product.image" :src="\`https://primefaces.org/cdn/primevue/images/product/\${product.image}\`" :alt="product.image" class="block m-auto pb-4" />
                <div>
                    <label for="name" class="block font-bold mb-3">Name</label>
                    <InputText id="name" v-model.trim="product.name" required="true" autofocus :invalid="submitted && !product.name" fluid />
                    <small v-if="submitted && !product.name" class="text-red-500">Name is required.</small>
                </div>
                <div>
                    <label for="description" class="block font-bold mb-3">Description</label>
                    <Textarea id="description" v-model="product.description" required="true" rows="3" cols="20" fluid />
                </div>
                <div>
                    <label for="inventoryStatus" class="block font-bold mb-3">Inventory Status</label>
                    <Select id="inventoryStatus" v-model="product.inventoryStatus" :options="statuses" optionLabel="label" placeholder="Select a Status" fluid></Select>
                </div>

                <div>
                    <span class="block font-bold mb-4">Category</span>
                    <div class="grid grid-cols-12 gap-4">
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category1" v-model="product.category" name="category" value="Accessories" />
                            <label for="category1">Accessories</label>
                        </div>
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category2" v-model="product.category" name="category" value="Clothing" />
                            <label for="category2">Clothing</label>
                        </div>
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category3" v-model="product.category" name="category" value="Electronics" />
                            <label for="category3">Electronics</label>
                        </div>
                        <div class="flex items-center gap-2 col-span-6">
                            <RadioButton id="category4" v-model="product.category" name="category" value="Fitness" />
                            <label for="category4">Fitness</label>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-12 gap-4">
                    <div class="col-span-6">
                        <label for="price" class="block font-bold mb-3">Price</label>
                        <InputNumber id="price" v-model="product.price" mode="currency" currency="USD" locale="en-US" fluid />
                    </div>
                    <div class="col-span-6">
                        <label for="quantity" class="block font-bold mb-3">Quantity</label>
                        <InputNumber id="quantity" v-model="product.quantity" integeronly fluid />
                    </div>
                </div>
            </div>

            <template #footer>
                <Button label="Cancel" icon="pi pi-times" text @click="hideDialog" />
                <Button label="Save" icon="pi pi-check" @click="saveProduct" />
            </template>
        </Dialog>

        <Dialog v-model:visible="deleteProductDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="product"
                    >Are you sure you want to delete <b>{{ product.name }}</b
                    >?</span
                >
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductDialog = false" severity="secondary" variant="text" />
                <Button label="Yes" icon="pi pi-check" @click="deleteProduct" severity="danger" />
            </template>
        </Dialog>

        <Dialog v-model:visible="deleteProductsDialog" :style="{ width: '450px' }" header="Confirm" :modal="true">
            <div class="flex items-center gap-4">
                <i class="pi pi-exclamation-triangle !text-3xl" />
                <span v-if="product">Are you sure you want to delete the selected products?</span>
            </div>
            <template #footer>
                <Button label="No" icon="pi pi-times" text @click="deleteProductsDialog = false" severity="secondary" variant="text" />
                <Button label="Yes" icon="pi pi-check" text @click="deleteSelectedProducts" severity="danger" />
            </template>
        </Dialog>
	</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { FilterMatchMode } from '@wawjs/vue-prime-core/api';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProducts().then((data) => (products.value = data));
});

const toast = useToast();
const dt = ref();
const products = ref();
const productDialog = ref(false);
const deleteProductDialog = ref(false);
const deleteProductsDialog = ref(false);
const product = ref({});
const selectedProducts = ref();
const filters = ref({
    'global': {value: null, matchMode: FilterMatchMode.CONTAINS},
});
const submitted = ref(false);
const statuses = ref([
    {label: 'INSTOCK', value: 'instock'},
    {label: 'LOWSTOCK', value: 'lowstock'},
    {label: 'OUTOFSTOCK', value: 'outofstock'}
]);

const formatCurrency = (value) => {
    if(value)
        return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
    return;
};
const openNew = () => {
    product.value = {};
    submitted.value = false;
    productDialog.value = true;
};
const hideDialog = () => {
    productDialog.value = false;
    submitted.value = false;
};
const saveProduct = () => {
    submitted.value = true;

    if (product?.value.name?.trim()) {
        if (product.value.id) {
            product.value.inventoryStatus = product.value.inventoryStatus.value ? product.value.inventoryStatus.value : product.value.inventoryStatus;
            products.value[findIndexById(product.value.id)] = product.value;
            toast.add({severity:'success', summary: 'Successful', detail: 'Product Updated', life: 3000});
        }
        else {
            product.value.id = createId();
            product.value.code = createId();
            product.value.image = 'product-placeholder.svg';
            product.value.inventoryStatus = product.value.inventoryStatus ? product.value.inventoryStatus.value : 'INSTOCK';
            products.value.push(product.value);
            toast.add({severity:'success', summary: 'Successful', detail: 'Product Created', life: 3000});
        }

        productDialog.value = false;
        product.value = {};
    }
};
const editProduct = (prod) => {
    product.value = {...prod};
    productDialog.value = true;
};
const confirmDeleteProduct = (prod) => {
    product.value = prod;
    deleteProductDialog.value = true;
};
const deleteProduct = () => {
    products.value = products.value.filter(val => val.id !== product.value.id);
    deleteProductDialog.value = false;
    product.value = {};
    toast.add({severity:'success', summary: 'Successful', detail: 'Product Deleted', life: 3000});
};
const findIndexById = (id) => {
    let index = -1;
    for (let i = 0; i < products.value.length; i++) {
        if (products.value[i].id === id) {
            index = i;
            break;
        }
    }

    return index;
};
const createId = () => {
    let id = '';
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for ( var i = 0; i < 5; i++ ) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}
const exportCSV = () => {
    dt.value.exportCSV();
};
const confirmDeleteSelected = () => {
    deleteProductsDialog.value = true;
};
const deleteSelectedProducts = () => {
    products.value = products.value.filter(val => !selectedProducts.value.includes(val));
    deleteProductsDialog.value = false;
    selectedProducts.value = null;
    toast.add({severity:'success', summary: 'Successful', detail: 'Products Deleted', life: 3000});
};

const getStatusLabel = (status) => {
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
...`}}},created(){this.initFilters()},methods:{loadDemoData(){w.getProducts().then(e=>this.products=e)},formatCurrency(e){if(e)return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},openNew(){this.product={},this.submitted=!1,this.productDialog=!0},hideDialog(){this.productDialog=!1,this.submitted=!1},saveProduct(){this.submitted=!0,this.product?.name?.trim()&&(this.product.id?(this.product.inventoryStatus=this.product.inventoryStatus.value?this.product.inventoryStatus.value:this.product.inventoryStatus,this.products[this.findIndexById(this.product.id)]=this.product,this.$toast.add({severity:`success`,summary:`Successful`,detail:`Product Updated`,life:3e3})):(this.product.id=this.createId(),this.product.code=this.createId(),this.product.image=`product-placeholder.svg`,this.product.inventoryStatus=this.product.inventoryStatus?this.product.inventoryStatus.value:`INSTOCK`,this.products.push(this.product),this.$toast.add({severity:`success`,summary:`Successful`,detail:`Product Created`,life:3e3})),this.productDialog=!1,this.product={})},editProduct(e){this.product={...e},this.productDialog=!0},confirmDeleteProduct(e){this.product=e,this.deleteProductDialog=!0},deleteProduct(){this.products=this.products.filter(e=>e.id!==this.product.id),this.deleteProductDialog=!1,this.product={},this.$toast.add({severity:`success`,summary:`Successful`,detail:`Product Deleted`,life:3e3})},findIndexById(e){let t=-1;for(let n=0;n<this.products.length;n++)if(this.products[n].id===e){t=n;break}return t},createId(){let e=``;for(var t=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`,n=0;n<5;n++)e+=t.charAt(Math.floor(Math.random()*t.length));return e},exportCSV(){this.$refs.dt.exportCSV()},confirmDeleteSelected(){this.deleteProductsDialog=!0},deleteSelectedProducts(){this.products=this.products.filter(e=>!this.selectedProducts.includes(e)),this.deleteProductsDialog=!1,this.selectedProducts=null,this.$toast.add({severity:`success`,summary:`Successful`,detail:`Products Deleted`,life:3e3})},initFilters(){this.filters={global:{value:null,matchMode:n.CONTAINS}}},getStatusLabel(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},ei={class:`card`},ti={class:`flex flex-wrap gap-2 items-center justify-between`},ni=[`src`,`alt`],ri={class:`flex flex-col gap-6`},ii=[`src`,`alt`],ai={key:0,class:`text-red-500`},oi={class:`grid grid-cols-12 gap-4`},si={class:`flex items-center gap-2 col-span-6`},ci={class:`flex items-center gap-2 col-span-6`},li={class:`flex items-center gap-2 col-span-6`},ui={class:`flex items-center gap-2 col-span-6`},di={class:`grid grid-cols-12 gap-4`},fi={class:`col-span-6`},pi={class:`col-span-6`},mi={class:`flex items-center gap-4`},hi={key:0},gi={class:`flex items-center gap-4`},_i={key:0};function vi(e,n,c,d,f,m){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[17]||=[r(`p`,null,`CRUD implementation example with a Dialog.`,-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[r(`div`,ei,[u(oe,{class:`mb-6`},{start:b(()=>[u(y,{label:`New`,icon:`pi pi-plus`,class:`mr-2`,onClick:m.openNew},null,8,[`onClick`]),u(y,{label:`Delete`,icon:`pi pi-trash`,severity:`danger`,variant:`outlined`,onClick:m.confirmDeleteSelected,disabled:!f.selectedProducts||!f.selectedProducts.length},null,8,[`onClick`,`disabled`])]),end:b(()=>[u(se,{mode:`basic`,accept:`image/*`,maxFileSize:1e6,label:`Import`,customUpload:``,chooseLabel:`Import`,class:`mr-2`,auto:``,chooseButtonProps:{severity:`secondary`}}),u(y,{label:`Export`,icon:`pi pi-upload`,severity:`secondary`,onClick:n[0]||=e=>m.exportCSV(e)})]),_:1}),u(E,{ref:`dt`,selection:f.selectedProducts,"onUpdate:selection":n[2]||=e=>f.selectedProducts=e,value:f.products,dataKey:`id`,paginator:!0,rows:10,filters:f.filters,paginatorTemplate:`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown`,rowsPerPageOptions:[5,10,25],currentPageReportTemplate:`Showing {first} to {last} of {totalRecords} products`},{header:b(()=>[r(`div`,ti,[n[19]||=r(`h4`,{class:`m-0`},`Manage Products`,-1),u(L,null,{default:b(()=>[u(R,null,{default:b(()=>[...n[18]||=[r(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),u(z,{modelValue:f.filters.global.value,"onUpdate:modelValue":n[1]||=e=>f.filters.global.value=e,placeholder:`Search...`},null,8,[`modelValue`])]),_:1})])]),default:b(()=>[u(D,{selectionMode:`multiple`,style:{width:`3rem`},exportable:!1}),u(D,{field:`code`,header:`Code`,sortable:``,style:{"min-width":`12rem`}}),u(D,{field:`name`,header:`Name`,sortable:``,style:{"min-width":`16rem`}}),u(D,{header:`Image`},{body:b(e=>[r(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`rounded`,style:{width:`64px`}},null,8,ni)]),_:1}),u(D,{field:`price`,header:`Price`,sortable:``,style:{"min-width":`8rem`}},{body:b(e=>[i(a(m.formatCurrency(e.data.price)),1)]),_:1}),u(D,{field:`category`,header:`Category`,sortable:``,style:{"min-width":`10rem`}}),u(D,{field:`rating`,header:`Reviews`,sortable:``,style:{"min-width":`12rem`}},{body:b(e=>[u(N,{modelValue:e.data.rating,readonly:!0},null,8,[`modelValue`])]),_:1}),u(D,{field:`inventoryStatus`,header:`Status`,sortable:``,style:{"min-width":`12rem`}},{body:b(e=>[u(P,{value:e.data.inventoryStatus,severity:m.getStatusLabel(e.data.inventoryStatus)},null,8,[`value`,`severity`])]),_:1}),u(D,{exportable:!1,style:{"min-width":`12rem`}},{body:b(e=>[u(y,{icon:`pi pi-pencil`,variant:`outlined`,rounded:``,class:`mr-2`,onClick:t=>m.editProduct(e.data)},null,8,[`onClick`]),u(y,{icon:`pi pi-trash`,variant:`outlined`,rounded:``,severity:`danger`,onClick:t=>m.confirmDeleteProduct(e.data)},null,8,[`onClick`])]),_:1})]),_:1},8,[`selection`,`value`,`filters`])])]),_:1},8,[`onLoad`]),u(X,{visible:f.productDialog,"onUpdate:visible":n[12]||=e=>f.productDialog=e,style:{width:`450px`},header:`Product Details`,modal:!0},{footer:b(()=>[u(y,{label:`Cancel`,icon:`pi pi-times`,text:``,onClick:m.hideDialog},null,8,[`onClick`]),u(y,{label:`Save`,icon:`pi pi-check`,onClick:m.saveProduct},null,8,[`onClick`])]),default:b(()=>[r(`div`,ri,[f.product.image?(_(),t(`img`,{key:0,src:`https://primefaces.org/cdn/primevue/images/product/${f.product.image}`,alt:f.product.image,class:`block m-auto pb-4`},null,8,ii)):l(``,!0),r(`div`,null,[n[20]||=r(`label`,{for:`name`,class:`block font-bold mb-3`},`Name`,-1),u(z,{id:`name`,modelValue:f.product.name,"onUpdate:modelValue":n[3]||=e=>f.product.name=e,modelModifiers:{trim:!0},required:`true`,autofocus:``,invalid:f.submitted&&!f.product.name,fluid:``},null,8,[`modelValue`,`invalid`]),f.submitted&&!f.product.name?(_(),t(`small`,ai,`Name is required.`)):l(``,!0)]),r(`div`,null,[n[21]||=r(`label`,{for:`description`,class:`block font-bold mb-3`},`Description`,-1),u(ce,{id:`description`,modelValue:f.product.description,"onUpdate:modelValue":n[4]||=e=>f.product.description=e,required:`true`,rows:`3`,cols:`20`,fluid:``},null,8,[`modelValue`])]),r(`div`,null,[n[22]||=r(`label`,{for:`inventoryStatus`,class:`block font-bold mb-3`},`Inventory Status`,-1),u(B,{id:`inventoryStatus`,modelValue:f.product.inventoryStatus,"onUpdate:modelValue":n[5]||=e=>f.product.inventoryStatus=e,options:f.statuses,optionLabel:`label`,placeholder:`Select a Status`,fluid:``},null,8,[`modelValue`,`options`])]),r(`div`,null,[n[27]||=r(`span`,{class:`block font-bold mb-4`},`Category`,-1),r(`div`,oi,[r(`div`,si,[u(Z,{id:`category1`,modelValue:f.product.category,"onUpdate:modelValue":n[6]||=e=>f.product.category=e,name:`category`,value:`Accessories`},null,8,[`modelValue`]),n[23]||=r(`label`,{for:`category1`},`Accessories`,-1)]),r(`div`,ci,[u(Z,{id:`category2`,modelValue:f.product.category,"onUpdate:modelValue":n[7]||=e=>f.product.category=e,name:`category`,value:`Clothing`},null,8,[`modelValue`]),n[24]||=r(`label`,{for:`category2`},`Clothing`,-1)]),r(`div`,li,[u(Z,{id:`category3`,modelValue:f.product.category,"onUpdate:modelValue":n[8]||=e=>f.product.category=e,name:`category`,value:`Electronics`},null,8,[`modelValue`]),n[25]||=r(`label`,{for:`category3`},`Electronics`,-1)]),r(`div`,ui,[u(Z,{id:`category4`,modelValue:f.product.category,"onUpdate:modelValue":n[9]||=e=>f.product.category=e,name:`category`,value:`Fitness`},null,8,[`modelValue`]),n[26]||=r(`label`,{for:`category4`},`Fitness`,-1)])])]),r(`div`,di,[r(`div`,fi,[n[28]||=r(`label`,{for:`price`,class:`block font-bold mb-3`},`Price`,-1),u(V,{id:`price`,modelValue:f.product.price,"onUpdate:modelValue":n[10]||=e=>f.product.price=e,mode:`currency`,currency:`USD`,locale:`en-US`,fluid:``},null,8,[`modelValue`])]),r(`div`,pi,[n[29]||=r(`label`,{for:`quantity`,class:`block font-bold mb-3`},`Quantity`,-1),u(V,{id:`quantity`,modelValue:f.product.quantity,"onUpdate:modelValue":n[11]||=e=>f.product.quantity=e,integeronly:``,fluid:``},null,8,[`modelValue`])])])])]),_:1},8,[`visible`]),u(X,{visible:f.deleteProductDialog,"onUpdate:visible":n[14]||=e=>f.deleteProductDialog=e,style:{width:`450px`},header:`Confirm`,modal:!0},{footer:b(()=>[u(y,{label:`No`,icon:`pi pi-times`,text:``,onClick:n[13]||=e=>f.deleteProductDialog=!1,severity:`secondary`,variant:`text`}),u(y,{label:`Yes`,icon:`pi pi-check`,onClick:m.deleteProduct,severity:`danger`},null,8,[`onClick`])]),default:b(()=>[r(`div`,mi,[n[32]||=r(`i`,{class:`pi pi-exclamation-triangle !text-3xl`},null,-1),f.product?(_(),t(`span`,hi,[n[30]||=i(`Are you sure you want to delete `,-1),r(`b`,null,a(f.product.name),1),n[31]||=i(`?`,-1)])):l(``,!0)])]),_:1},8,[`visible`]),u(X,{visible:f.deleteProductsDialog,"onUpdate:visible":n[16]||=e=>f.deleteProductsDialog=e,style:{width:`450px`},header:`Confirm`,modal:!0},{footer:b(()=>[u(y,{label:`No`,icon:`pi pi-times`,text:``,onClick:n[15]||=e=>f.deleteProductsDialog=!1,severity:`secondary`,variant:`text`}),u(y,{label:`Yes`,icon:`pi pi-check`,text:``,onClick:m.deleteSelectedProducts,severity:`danger`},null,8,[`onClick`])]),default:b(()=>[r(`div`,gi,[n[33]||=r(`i`,{class:`pi pi-exclamation-triangle !text-3xl`},null,-1),f.product?(_(),t(`span`,_i,`Are you sure you want to delete the selected products?`)):l(``,!0)])]),_:1},8,[`visible`]),u(O,{code:f.code,service:[`ProductService`]},null,8,[`code`])],64)}var yi=d($r,[[`render`,vi]]),bi={data(){return{customers:null,dialogVisible:!1,code:{basic:`
<Button label="Show" icon="pi pi-external-link" @click="dialogVisible = true" />
<Dialog v-model:visible="dialogVisible" header="Flex Scroll" :style="{ width: '75vw' }" maximizable modal :contentStyle="{ height: '300px' }">
    <DataTable :value="customers" scrollable scrollHeight="flex" tableStyle="min-width: 50rem">
        <Column field="name" header="Name"></Column>
        <Column field="country.name" header="Country"></Column>
        <Column field="representative.name" header="Representative"></Column>
        <Column field="company" header="Company"></Column>
    </DataTable>
    <template #footer>
        <Button label="Ok" icon="pi pi-check" @click="dialogVisible = false" />
    </template>
</Dialog>
`,options:`
<template>
    <div class="card">
        <Button label="Show" icon="pi pi-external-link" @click="dialogVisible = true" />

        <Dialog v-model:visible="dialogVisible" header="Flex Scroll" :style="{ width: '75vw' }" maximizable modal :contentStyle="{ height: '300px' }">
            <DataTable :value="customers" scrollable scrollHeight="flex" tableStyle="min-width: 50rem">
                <Column field="name" header="Name"></Column>
                <Column field="country.name" header="Country"></Column>
                <Column field="representative.name" header="Representative"></Column>
                <Column field="company" header="Company"></Column>
            </DataTable>
            <template #footer>
                <Button label="Ok" icon="pi pi-check" @click="dialogVisible = false" />
            </template>
        </Dialog>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null,
            dialogVisible: false
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => {
            this.customers = data;
        });
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Button label="Show" icon="pi pi-external-link" @click="dialogVisible = true" />

        <Dialog v-model:visible="dialogVisible" header="Flex Scroll" :style="{ width: '75vw' }" maximizable modal :contentStyle="{ height: '300px' }">
            <DataTable :value="customers" scrollable scrollHeight="flex" tableStyle="min-width: 50rem">
                <Column field="name" header="Name"></Column>
                <Column field="country.name" header="Country"></Column>
                <Column field="representative.name" header="Representative"></Column>
                <Column field="company" header="Company"></Column>
            </DataTable>
            <template #footer>
                <Button label="Ok" icon="pi pi-check" @click="dialogVisible = false" />
            </template>
        </Dialog>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

const customers = ref();
const dialogVisible = ref(false);

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => {
        customers.value = data;
    });
});
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{onShow(){I.getCustomersMedium().then(e=>{this.customers=e})}}},xi={class:`card flex justify-center`};function Si(e,n,i,a,c,l){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[3]||=[r(`p`,null,` Flex scroll feature makes the scrollable viewport section dynamic instead of a fixed value so that it can grow or shrink relative to the parent size of the table. Click the button below to display a maximizable Dialog where data viewport adjusts itself according to the size changes. `,-1)]]),_:1},16),r(`div`,xi,[u(y,{label:`Show`,icon:`pi pi-external-link`,onClick:n[0]||=e=>c.dialogVisible=!0}),u(X,{visible:c.dialogVisible,"onUpdate:visible":n[2]||=e=>c.dialogVisible=e,header:`Flex Scroll`,style:{width:`75vw`},maximizable:``,modal:``,contentStyle:{height:`300px`},onShow:l.onShow},{footer:b(()=>[u(y,{label:`Ok`,icon:`pi pi-check`,onClick:n[1]||=e=>c.dialogVisible=!1})]),default:b(()=>[u(E,{value:c.customers,scrollable:``,scrollHeight:`flex`,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`name`,header:`Name`}),u(D,{field:`country.name`,header:`Country`}),u(D,{field:`representative.name`,header:`Representative`}),u(D,{field:`company`,header:`Company`})]),_:1},8,[`value`])]),_:1},8,[`visible`,`onShow`])]),u(O,{code:c.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Ci=d(bi,[[`render`,Si]]),wi={data(){return{customers:null,balanceFrozen:!1,code:{basic:`
<ToggleButton v-model="balanceFrozen" onIcon="pi pi-lock" offIcon="pi pi-lock-open" onLabel="Balance" offLabel="Balance" />
<DataTable :value="customers" scrollable scrollHeight="400px" class="mt-6">
    <Column field="name" header="Name" style="min-width: 200px" frozen class="font-bold"></Column>
    <Column field="id" header="Id" style="min-width: 100px"></Column>
    <Column field="name" header="Name" style="min-width: 200px"></Column>
    <Column field="country.name" header="Country" style="min-width: 200px"></Column>
    <Column field="date" header="Date" style="min-width: 200px"></Column>
    <Column field="company" header="Company" style="min-width: 200px"></Column>
    <Column field="status" header="Status" style="min-width: 200px"></Column>
    <Column field="activity" header="Activity" style="min-width: 200px"></Column>
    <Column field="representative.name" header="Representative" style="min-width: 200px"></Column>
    <Column field="balance" header="Balance" style="min-width: 200px" alignFrozen="right" :frozen="balanceFrozen">
        <template #body="{ data }">
            <span class="font-bold">{{ formatCurrency(data.balance) }}</span>
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <ToggleButton v-model="balanceFrozen" onIcon="pi pi-lock" offIcon="pi pi-lock-open" onLabel="Balance" offLabel="Balance" />

        <DataTable :value="customers" scrollable scrollHeight="400px" class="mt-6">
            <Column field="name" header="Name" style="min-width: 200px" frozen class="font-bold"></Column>
            <Column field="id" header="Id" style="min-width: 100px"></Column>
            <Column field="name" header="Name" style="min-width: 200px"></Column>
            <Column field="country.name" header="Country" style="min-width: 200px"></Column>
            <Column field="date" header="Date" style="min-width: 200px"></Column>
            <Column field="company" header="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" style="min-width: 200px"></Column>
            <Column field="activity" header="Activity" style="min-width: 200px"></Column>
            <Column field="representative.name" header="Representative" style="min-width: 200px"></Column>
            <Column field="balance" header="Balance" style="min-width: 200px" alignFrozen="right" :frozen="balanceFrozen">
                <template #body="{ data }">
                    <span class="font-bold">{{ formatCurrency(data.balance) }}</span>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null,
            balanceFrozen: false
        };
    },
    mounted() {
        CustomerService.getCustomersLarge().then((data) => {
            this.customers = data;
        });
    },
    methods: {
        formatCurrency(value) {
            return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <ToggleButton v-model="balanceFrozen" onIcon="pi pi-lock" offIcon="pi pi-lock-open" onLabel="Balance" offLabel="Balance" />

        <DataTable :value="customers" scrollable scrollHeight="400px" class="mt-6">
            <Column field="name" header="Name" style="min-width: 200px" frozen class="font-bold"></Column>
            <Column field="id" header="Id" style="min-width: 100px"></Column>
            <Column field="name" header="Name" style="min-width: 200px"></Column>
            <Column field="country.name" header="Country" style="min-width: 200px"></Column>
            <Column field="date" header="Date" style="min-width: 200px"></Column>
            <Column field="company" header="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" style="min-width: 200px"></Column>
            <Column field="activity" header="Activity" style="min-width: 200px"></Column>
            <Column field="representative.name" header="Representative" style="min-width: 200px"></Column>
            <Column field="balance" header="Balance" style="min-width: 200px" alignFrozen="right" :frozen="balanceFrozen">
                <template #body="{ data }">
                    <span class="font-bold">{{ formatCurrency(data.balance) }}</span>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

onMounted(() => {
    CustomerService.getCustomersLarge().then((data) => {
        customers.value = data;
    });
});

const customers = ref();
const balanceFrozen = ref(false);
const formatCurrency = (value) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
};
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{loadDemoData(){I.getCustomersLarge().then(e=>{this.customers=e})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},Ti={class:`card`},Ei={class:`font-bold`};function Di(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[1]||=[r(`p`,null,[i(`A column can be fixed during horizontal scrolling by enabling the `),r(`i`,null,`frozen`),i(` property. The location is defined with the `),r(`i`,null,`alignFrozen`),i(` that can be `),r(`i`,null,`left`),i(` or `),r(`i`,null,`right`),i(`.`)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,Ti,[u(le,{modelValue:d.balanceFrozen,"onUpdate:modelValue":n[0]||=e=>d.balanceFrozen=e,onIcon:`pi pi-lock`,offIcon:`pi pi-lock-open`,onLabel:`Balance`,offLabel:`Balance`},null,8,[`modelValue`]),u(E,{value:d.customers,scrollable:``,scrollHeight:`400px`,class:`mt-6`},{default:b(()=>[u(D,{field:`name`,header:`Name`,style:{"min-width":`200px`},frozen:``,class:`font-bold`}),u(D,{field:`id`,header:`Id`,style:{"min-width":`100px`}}),u(D,{field:`name`,header:`Name`,style:{"min-width":`200px`}}),u(D,{field:`country.name`,header:`Country`,style:{"min-width":`200px`}}),u(D,{field:`date`,header:`Date`,style:{"min-width":`200px`}}),u(D,{field:`company`,header:`Company`,style:{"min-width":`200px`}}),u(D,{field:`status`,header:`Status`,style:{"min-width":`200px`}}),u(D,{field:`activity`,header:`Activity`,style:{"min-width":`200px`}}),u(D,{field:`representative.name`,header:`Representative`,style:{"min-width":`200px`}}),u(D,{field:`balance`,header:`Balance`,style:{"min-width":`200px`},alignFrozen:`right`,frozen:d.balanceFrozen},{body:b(({data:e})=>[r(`span`,Ei,a(f.formatCurrency(e.balance)),1)]),_:1},8,[`frozen`])]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Oi=d(wi,[[`render`,Di]]),ki={data(){return{customers:null,lockedCustomers:[{id:5135,name:`Geraldine Bisset`,country:{name:`France`,code:`fr`},company:`Bisset Group`,status:`proposal`,date:`2019-05-05`,activity:0,representative:{name:`Amy Elsner`,image:`amyelsner.png`}}],code:{basic:`
<DataTable
    :value="customers"
    :frozenValue="lockedCustomers"
    scrollable
    scrollHeight="400px"
    :pt="{
        table: { style: 'min-width: 50rem' },
        bodyrow: ({ props }) => ({
            class: [{ 'font-bold': props.frozenRow }]
        })
    }"
>
    <Column field="name" header="Name"></Column>
    <Column field="country.name" header="Country"></Column>
    <Column field="representative.name" header="Representative"></Column>
    <Column field="status" header="Status"></Column>
    <Column style="flex: 0 0 4rem">
        <template #body="{ data, frozenRow, index }">
            <Button type="button" :icon="frozenRow ? 'pi pi-lock-open' : 'pi pi-lock'" :disabled="frozenRow ? false : lockedCustomers.length >= 2" text size="small" @click="toggleLock(data, frozenRow, index)" />
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable
            :value="customers"
            :frozenValue="lockedCustomers"
            scrollable
            scrollHeight="400px"
            :pt="{
                table: { style: 'min-width: 50rem' },
                bodyrow: ({ props }) => ({
                    class: [{ 'font-bold': props.frozenRow }]
                })
            }"
        >
            <Column field="name" header="Name"></Column>
            <Column field="country.name" header="Country"></Column>
            <Column field="representative.name" header="Representative"></Column>
            <Column field="status" header="Status"></Column>
            <Column style="flex: 0 0 4rem">
                <template #body="{ data, frozenRow, index }">
                    <Button type="button" :icon="frozenRow ? 'pi pi-lock-open' : 'pi pi-lock'" :disabled="frozenRow ? false : lockedCustomers.length >= 2" text size="small" @click="toggleLock(data, frozenRow, index)" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null,
            lockedCustomers: [
                {
                    id: 5135,
                    name: 'Geraldine Bisset',
                    country: {
                        name: 'France',
                        code: 'fr'
                    },
                    company: 'Bisset Group',
                    status: 'proposal',
                    date: '2019-05-05',
                    activity: 0,
                    representative: {
                        name: 'Amy Elsner',
                        image: 'amyelsner.png'
                    }
                }
            ]
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => {
            this.customers = data;
        });
    },
    methods: {
        toggleLock(data, frozen, index) {
            if (frozen) {
                this.lockedCustomers = this.lockedCustomers.filter((c, i) => i !== index);
                this.customers.push(data);
            } else {
                this.customers = this.customers.filter((c, i) => i !== index);
                this.lockedCustomers.push(data);
            }

            this.customers.sort((val1, val2) => {
                return val1.id < val2.id ? -1 : 1;
            });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable
            :value="customers"
            :frozenValue="lockedCustomers"
            scrollable
            scrollHeight="400px"
            :pt="{
                table: { style: 'min-width: 50rem' },
                bodyrow: ({ props }) => ({
                    class: [{ 'font-bold': props.frozenRow }]
                })
            }"
        >
            <Column field="name" header="Name"></Column>
            <Column field="country.name" header="Country"></Column>
            <Column field="representative.name" header="Representative"></Column>
            <Column field="status" header="Status"></Column>
            <Column style="flex: 0 0 4rem">
                <template #body="{ data, frozenRow, index }">
                    <Button type="button" :icon="frozenRow ? 'pi pi-lock-open' : 'pi pi-lock'" :disabled="frozenRow ? false : lockedCustomers.length >= 2" text size="small" @click="toggleLock(data, frozenRow, index)" />
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

const customers = ref();
const lockedCustomers = ref([
    {
        id: 5135,
        name: 'Geraldine Bisset',
        country: {
            name: 'France',
            code: 'fr'
        },
        company: 'Bisset Group',
        status: 'proposal',
        date: '2019-05-05',
        activity: 0,
        representative: {
            name: 'Amy Elsner',
            image: 'amyelsner.png'
        }
    }
]);
const toggleLock = (data, frozen, index) => {
    if (frozen) {
        lockedCustomers.value = lockedCustomers.value.filter((c, i) => i !== index);
        customers.value.push(data);
    }
    else {
        customers.value = customers.value.filter((c, i) => i !== index);
        lockedCustomers.value.push(data);
    }

    customers.value.sort((val1, val2) => {
        return val1.id < val2.id ? -1 : 1;
    });
};

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => {
        customers.value = data;
    });
});

<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>{this.customers=e})},toggleLock(e,t,n){t?(this.lockedCustomers=this.lockedCustomers.filter((e,t)=>t!==n),this.customers.push(e)):(this.customers=this.customers.filter((e,t)=>t!==n),this.lockedCustomers.push(e)),this.customers.sort((e,t)=>e.id<t.id?-1:1)}}},Ai={class:`card`};function ji(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Rows can be fixed during scrolling by enabling the `),r(`i`,null,`frozenValue`),i(` property.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Ai,[u(E,{value:l.customers,frozenValue:l.lockedCustomers,scrollable:``,scrollHeight:`400px`,pt:{table:{style:`min-width: 50rem`},bodyrow:({props:e})=>({class:[{"font-bold":e.frozenRow}]})}},{default:b(()=>[u(D,{field:`name`,header:`Name`}),u(D,{field:`country.name`,header:`Country`}),u(D,{field:`representative.name`,header:`Representative`}),u(D,{field:`status`,header:`Status`}),u(D,{style:{flex:`0 0 4rem`}},{body:b(({data:e,frozenRow:t,index:n})=>[u(y,{type:`button`,icon:t?`pi pi-lock-open`:`pi pi-lock`,disabled:!t&&l.lockedCustomers.length>=2,text:``,size:`small`,onClick:r=>d.toggleLock(e,t,n)},null,8,[`icon`,`disabled`,`onClick`])]),_:1})]),_:1},8,[`value`,`frozenValue`,`pt`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Mi=d(ki,[[`render`,ji]]),Ni={data(){return{customers:null,code:{basic:`
<DataTable :value="customers" scrollable scrollHeight="400px">
    <Column field="id" header="Id" footer="Id" style="min-width: 100px"></Column>
    <Column field="name" header="Name" footer="Name" style="min-width: 200px"></Column>
    <Column field="country.name" header="Country" footer="Country" style="min-width: 200px"></Column>
    <Column field="date" header="Date" footer="Date" style="min-width: 200px"></Column>
    <Column field="balance" header="Balance" footer="Balance" style="min-width: 200px">
        <template #body="{ data }">
            {{ formatCurrency(data.balance) }}
        </template>
    </Column>
    <Column field="company" header="Company" footer="Company" style="min-width: 200px"></Column>
    <Column field="status" header="Status" footer="Status" style="min-width: 200px"></Column>
    <Column field="activity" header="Activity" footer="Activity" style="min-width: 200px"></Column>
    <Column field="representative.name" header="Representative" footer="Representative" style="min-width: 200px"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="customers" scrollable scrollHeight="400px">
            <Column field="id" header="Id" footer="Id" style="min-width: 100px"></Column>
            <Column field="name" header="Name" footer="Name" style="min-width: 200px"></Column>
            <Column field="country.name" header="Country" footer="Country" style="min-width: 200px"></Column>
            <Column field="date" header="Date" footer="Date" style="min-width: 200px"></Column>
            <Column field="balance" header="Balance" footer="Balance" style="min-width: 200px">
                <template #body="{ data }">
                    {{ formatCurrency(data.balance) }}
                </template>
            </Column>
            <Column field="company" header="Company" footer="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" footer="Status" style="min-width: 200px"></Column>
            <Column field="activity" header="Activity" footer="Activity" style="min-width: 200px"></Column>
            <Column field="representative.name" header="Representative" footer="Representative" style="min-width: 200px"></Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => {
            this.customers = data;
        });
    },
    methods: {
        formatCurrency(value) {
            return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="customers" scrollable scrollHeight="400px">
            <Column field="id" header="Id" footer="Id" style="min-width: 100px"></Column>
            <Column field="name" header="Name" footer="Name" style="min-width: 200px"></Column>
            <Column field="country.name" header="Country" footer="Country" style="min-width: 200px"></Column>
            <Column field="date" header="Date" footer="Date" style="min-width: 200px"></Column>
            <Column field="balance" header="Balance" footer="Balance" style="min-width: 200px">
                <template #body="{ data }">
                    {{ formatCurrency(data.balance) }}
                </template>
            </Column>
            <Column field="company" header="Company" footer="Company" style="min-width: 200px"></Column>
            <Column field="status" header="Status" footer="Status" style="min-width: 200px"></Column>
            <Column field="activity" header="Activity" footer="Activity" style="min-width: 200px"></Column>
            <Column field="representative.name" header="Representative" footer="Representative" style="min-width: 200px"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

const customers = ref();

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => {
        customers.value = data;
    });
});

const formatCurrency = (value) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
};
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>{this.customers=e})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},Pi={class:`card`};function Fi(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,`Horizontal scrollbar is displayed when table width exceeds the parent width.`,-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,Pi,[u(E,{value:d.customers,scrollable:``,scrollHeight:`400px`},{default:b(()=>[u(D,{field:`id`,header:`Id`,footer:`Id`,style:{"min-width":`100px`}}),u(D,{field:`name`,header:`Name`,footer:`Name`,style:{"min-width":`200px`}}),u(D,{field:`country.name`,header:`Country`,footer:`Country`,style:{"min-width":`200px`}}),u(D,{field:`date`,header:`Date`,footer:`Date`,style:{"min-width":`200px`}}),u(D,{field:`balance`,header:`Balance`,footer:`Balance`,style:{"min-width":`200px`}},{body:b(({data:e})=>[i(a(f.formatCurrency(e.balance)),1)]),_:1}),u(D,{field:`company`,header:`Company`,footer:`Company`,style:{"min-width":`200px`}}),u(D,{field:`status`,header:`Status`,footer:`Status`,style:{"min-width":`200px`}}),u(D,{field:`activity`,header:`Activity`,footer:`Activity`,style:{"min-width":`200px`}}),u(D,{field:`representative.name`,header:`Representative`,footer:`Representative`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Ii=d(Ni,[[`render`,Fi]]),Li={data(){return{customers:null,code:{basic:`
<DataTable :value="customers" scrollable scrollHeight="400px" tableStyle="min-width: 50rem">
    <Column field="name" header="Name"></Column>
    <Column field="country.name" header="Country"></Column>
    <Column field="representative.name" header="Representative"></Column>
    <Column field="company" header="Company"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="customers" scrollable scrollHeight="400px" tableStyle="min-width: 50rem">
            <Column field="name" header="Name"></Column>
            <Column field="country.name" header="Country"></Column>
            <Column field="representative.name" header="Representative"></Column>
            <Column field="company" header="Company"></Column>
        </DataTable>
    </div>
</template>

<script>
import { CustomerService } from '@/service/CustomerService';

export default {
    data() {
        return {
            customers: null
        };
    },
    mounted() {
        CustomerService.getCustomersMedium().then((data) => {
            this.customers = data;
        });
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="customers" scrollable scrollHeight="400px" tableStyle="min-width: 50rem">
            <Column field="name" header="Name"></Column>
            <Column field="country.name" header="Country"></Column>
            <Column field="representative.name" header="Representative"></Column>
            <Column field="company" header="Company"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CustomerService } from '@/service/CustomerService';

const customers = ref();

onMounted(() => {
    CustomerService.getCustomersMedium().then((data) => {
        customers.value = data;
    });
});
<\/script>
`,data:`
{
    id: 1000,
    name: 'James Butt',
    country: {
        name: 'Algeria',
        code: 'dz'
    },
    company: 'Benton, John B Jr',
    date: '2015-09-13',
    status: 'unqualified',
    verified: true,
    activity: 17,
    representative: {
        name: 'Ioni Bowcher',
        image: 'ionibowcher.png'
    },
    balance: 70663
},
...
`}}},methods:{loadDemoData(){I.getCustomersMedium().then(e=>{this.customers=e})}}},Ri={class:`card`};function zi(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Adding `),r(`i`,null,`scrollable`),i(` property along with a `),r(`i`,null,`scrollHeight`),i(` for the data viewport enables vertical scrolling with fixed headers.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Ri,[u(E,{value:l.customers,scrollable:``,scrollHeight:`400px`,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`name`,header:`Name`}),u(D,{field:`country.name`,header:`Country`}),u(D,{field:`representative.name`,header:`Representative`}),u(D,{field:`company`,header:`Company`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Bi=d(Li,[[`render`,zi]]),Vi={data(){return{products:null,code:{basic:`
<DataTable :value="products" sortMode="multiple" tableStyle="min-width: 50rem">
    <Column field="code" header="Code" sortable style="width: 25%"></Column>
    <Column field="name" header="Name" sortable style="width: 25%"></Column>
    <Column field="category" header="Category" sortable style="width: 25%"></Column>
    <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" sortMode="multiple" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 25%"></Column>
            <Column field="name" header="Name" sortable style="width: 25%"></Column>
            <Column field="category" header="Category" sortable style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" sortMode="multiple" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 25%"></Column>
            <Column field="name" header="Name" sortable style="width: 25%"></Column>
            <Column field="category" header="Category" sortable style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Hi={class:`card`};function Ui(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Multiple columns can be sorted by defining `),r(`i`,null,`sortMode`),i(` as `),r(`i`,null,`multiple`),i(`. This mode requires metaKey (e.g. `),r(`i`,null,`⌘`),i(`) to be pressed when clicking a header.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Hi,[u(E,{value:l.products,sortMode:`multiple`,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`,sortable:``,style:{width:`25%`}}),u(D,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}}),u(D,{field:`category`,header:`Category`,sortable:``,style:{width:`25%`}}),u(D,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Wi=d(Vi,[[`render`,Ui]]),Gi={data(){return{products:null,code:{basic:`
<DataTable :value="products" sortField="price" :sortOrder="-1" tableStyle="min-width: 50rem">
    <Column field="code" header="Code" sortable style="width: 20%"></Column>
    <Column field="name" header="Name" sortable style="width: 20%"></Column>
    <Column field="price" header="Price" :sortable="true">
        <template #body="slotProps">
            {{ formatCurrency(slotProps.data.price) }}
        </template>
    </Column>
    <Column field="category" header="Category" sortable style="width: 20%"></Column>
    <Column field="quantity" header="Quantity" sortable style="width: 20%"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" sortField="price" :sortOrder="-1" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 20%"></Column>
            <Column field="name" header="Name" sortable style="width: 20%"></Column>
            <Column field="price" header="Price" :sortable="true">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.price) }}
                </template>
            </Column>
            <Column field="category" header="Category" sortable style="width: 20%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 20%"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    },
    methods: {
        formatCurrency(value) {
            return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" sortField="price" :sortOrder="-1" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 20%"></Column>
            <Column field="name" header="Name" sortable style="width: 20%"></Column>
            <Column field="price" header="Price" :sortable="true">
                <template #body="slotProps">
                    {{ formatCurrency(slotProps.data.price) }}
                </template>
            </Column>
            <Column field="category" header="Category" sortable style="width: 20%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 20%"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();
const formatCurrency = (value) => {
    return value.toLocaleString('en-US', {style: 'currency', currency: 'USD'});
}

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},Ki={class:`card`};function qi(e,n,c,l,d,f){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(` Defining a default `),r(`i`,null,`sortField`),i(` and `),r(`i`,null,`sortOrder`),i(` displays data as sorted initially in single column sorting. In `),r(`i`,null,`multiple`),i(` sort mode, `),r(`i`,null,`multiSortMeta`),i(` should be used instead by providing an array of `),r(`i`,null,`DataTableSortMeta`),i(` objects. `)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[r(`div`,Ki,[u(E,{value:d.products,sortField:`price`,sortOrder:-1,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`,sortable:``,style:{width:`20%`}}),u(D,{field:`name`,header:`Name`,sortable:``,style:{width:`20%`}}),u(D,{field:`price`,header:`Price`,sortable:!0},{body:b(e=>[i(a(f.formatCurrency(e.data.price)),1)]),_:1}),u(D,{field:`category`,header:`Category`,sortable:``,style:{width:`20%`}}),u(D,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`20%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:d.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ji=d(Gi,[[`render`,qi]]),Yi={data(){return{products:null,code:{basic:`
<DataTable :value="products" removableSort tableStyle="min-width: 50rem">
    <Column field="code" header="Code" sortable style="width: 25%"></Column>
    <Column field="name" header="Name" sortable style="width: 25%"></Column>
    <Column field="category" header="Category" sortable style="width: 25%"></Column>
    <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" removableSort tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 25%"></Column>
            <Column field="name" header="Name" sortable style="width: 25%"></Column>
            <Column field="category" header="Category" sortable style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" removableSort tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 25%"></Column>
            <Column field="name" header="Name" sortable style="width: 25%"></Column>
            <Column field="category" header="Category" sortable style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Xi={class:`card`};function Zi(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`When `),r(`i`,null,`removableSort`),i(` is present, the third click removes the sorting from the column.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Xi,[u(E,{value:l.products,removableSort:``,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`,sortable:``,style:{width:`25%`}}),u(D,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}}),u(D,{field:`category`,header:`Category`,sortable:``,style:{width:`25%`}}),u(D,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var Qi=d(Yi,[[`render`,Zi]]),$i={data(){return{products:null,code:{basic:`
<DataTable :value="products" tableStyle="min-width: 50rem">
    <Column field="code" header="Code" sortable style="width: 25%"></Column>
    <Column field="name" header="Name" sortable style="width: 25%"></Column>
    <Column field="category" header="Category" sortable style="width: 25%"></Column>
    <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 25%"></Column>
            <Column field="name" header="Name" sortable style="width: 25%"></Column>
            <Column field="category" header="Category" sortable style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
        </DataTable>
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
        ProductService.getProductsMini().then((data) => (this.products = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products" tableStyle="min-width: 50rem">
            <Column field="code" header="Code" sortable style="width: 25%"></Column>
            <Column field="name" header="Name" sortable style="width: 25%"></Column>
            <Column field="category" header="Category" sortable style="width: 25%"></Column>
            <Column field="quantity" header="Quantity" sortable style="width: 25%"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ProductService } from '@/service/ProductService';

onMounted(() => {
    ProductService.getProductsMini().then((data) => (products.value = data));
});

const products = ref();

<\/script>
`,data:`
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
        `}}},methods:{loadDemoData(){w.getProductsMini().then(e=>this.products=e)}}},Q={class:`card`};function ea(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`Sorting on a column is enabled by adding the `),r(`i`,null,`sortable`),i(` property.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,Q,[u(E,{value:l.products,tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`code`,header:`Code`,sortable:``,style:{width:`25%`}}),u(D,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}}),u(D,{field:`category`,header:`Category`,sortable:``,style:{width:`25%`}}),u(D,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`ProductService`]},null,8,[`code`])],64)}var ta=d($i,[[`render`,ea]]),na={};function ra(e,t){return _(),c(S,g(o(e.$attrs)),{default:b(()=>[...t[0]||=[r(`p`,null,[i(` Visit `),r(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),i(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ia=d(na,[[`render`,ra]]),aa={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:K,data:ie(`DataTable`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:K,data:ae(`DataTable`)},{id:`theming.preset`,label:`Built-in Presets`,component:ue,data:`datatable`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ia}]}]}}},oa={class:`doc-main`};function sa(e,n,i,a,o,c){return _(),t(s,null,[r(`div`,oa,[n[0]||=r(`div`,{class:`doc-intro`},[r(`h1`,null,`DataTable Theming`)],-1),u(x,{docs:o.docs},null,8,[`docs`])]),u(C,{docs:o.docs},null,8,[`docs`])],64)}var ca=d(aa,[[`render`,sa]]),$={brands:[`Vapid`,`Carson`,`Kitano`,`Dabver`,`Ibex`,`Morello`,`Akira`,`Titan`,`Dover`,`Norma`],colors:[`Black`,`White`,`Red`,`Blue`,`Silver`,`Green`,`Yellow`],generateCar(e){return{id:e,vin:this.generateVin(),brand:this.generateBrand(),color:this.generateColor(),year:this.generateYear()}},generateVin(){let e=``;for(let t=0;t<5;t++)e+=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(Math.floor(Math.random()*62));return e},generateBrand(){return this.brands[Math.floor(Math.random()*10)]},generateColor(){return this.colors[Math.floor(Math.random()*7)]},generateYear(){return 2e3+Math.floor(Math.random()*19)}},la={data(){return{cars:null,virtualCars:Array.from({length:1e5}),lazyLoading:!1,loadLazyTimeout:null,code:{basic:`
<DataTable :value="virtualCars" scrollable scrollHeight="400px" tableStyle="min-width: 50rem"
        :virtualScrollerOptions="{ lazy: true, onLazyLoad: loadCarsLazy, itemSize: 44, delay: 200, showLoader: true, loading: lazyLoading, numToleratedItems: 10 }">
    <Column field="id" header="Id" style="width: 20%; height: 44px">
        <template #loading>
            <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                <Skeleton width="60%" height="1rem" />
            </div>
        </template>
    </Column>
    <Column field="vin" header="Vin" style="width: 20%; height: 44px">
        <template #loading>
            <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                <Skeleton width="40%" height="1rem" />
            </div>
        </template>
    </Column>
    <Column field="year" header="Year" style="width: 20%; height: 44px">
        <template #loading>
            <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                <Skeleton width="30%" height="1rem" />
            </div>
        </template>
    </Column>
    <Column field="brand" header="Brand" style="width: 20%; height: 44px">
        <template #loading>
            <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                <Skeleton width="40%" height="1rem" />
            </div>
        </template>
    </Column>
    <Column field="color" header="Color" style="width: 20%; height: 44px">
        <template #loading>
            <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                <Skeleton width="60%" height="1rem" />
            </div>
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="virtualCars" scrollable scrollHeight="400px" tableStyle="min-width: 50rem"
                :virtualScrollerOptions="{ lazy: true, onLazyLoad: loadCarsLazy, itemSize: 44, delay: 200, showLoader: true, loading: lazyLoading, numToleratedItems: 10 }">
            <Column field="id" header="Id" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="60%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="vin" header="Vin" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="40%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="year" header="Year" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="30%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="brand" header="Brand" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="40%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="color" header="Color" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="60%" height="1rem" />
                    </div>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
import { CarService } from '@/service/CarService';

export default {
    data() {
        return {
            cars: null,
            virtualCars: Array.from({ length: 100000 }),
            lazyLoading: false,
            loadLazyTimeout: null
        };
    },
    mounted() {
        this.cars = Array.from({ length: 100000 }).map((_, i) => CarService.generateCar(i + 1));
    },
    methods: {
        loadCarsLazy(event) {
            !this.lazyLoading && (this.lazyLoading = true);

            if (this.loadLazyTimeout) {
                clearTimeout(this.loadLazyTimeout);
            }

            //simulate remote connection with a timeout
            this.loadLazyTimeout = setTimeout(() => {
                let _virtualCars = [...this.virtualCars];
                let { first, last } = event;

                //load data of required page
                const loadedCars = this.cars.slice(first, last);

                //populate page of virtual cars
                Array.prototype.splice.apply(_virtualCars, [...[first, last - first], ...loadedCars]);

                this.virtualCars = _virtualCars;
                this.lazyLoading = false;
            }, Math.random() * 1000 + 250);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="virtualCars" scrollable scrollHeight="400px" tableStyle="min-width: 50rem"
                :virtualScrollerOptions="{ lazy: true, onLazyLoad: loadCarsLazy, itemSize: 44, delay: 200, showLoader: true, loading: lazyLoading, numToleratedItems: 10 }">
            <Column field="id" header="Id" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="60%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="vin" header="Vin" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="40%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="year" header="Year" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="30%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="brand" header="Brand" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="40%" height="1rem" />
                    </div>
                </template>
            </Column>
            <Column field="color" header="Color" style="width: 20%; height: 44px">
                <template #loading>
                    <div class="flex items-center" :style="{ height: '17px', 'flex-grow': '1', overflow: 'hidden' }">
                        <Skeleton width="60%" height="1rem" />
                    </div>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CarService } from '@/service/CarService';

onMounted(() => {
    cars.value = Array.from({ length: 100000 }).map((_, i) => CarService.generateCar(i + 1));
});

const cars = ref();
const virtualCars = ref(Array.from({ length: 100000 }));
const lazyLoading = ref(false);
const loadLazyTimeout = ref();

const loadCarsLazy = (event) => {
    !lazyLoading.value && (lazyLoading.value = true);

    if (loadLazyTimeout.value) {
        clearTimeout(loadLazyTimeout.value);
    }

    //simulate remote connection with a timeout
    loadLazyTimeout.value = setTimeout(() => {
        let _virtualCars = [...virtualCars.value];
        let { first, last } = event;

        //load data of required page
        const loadedCars = cars.value.slice(first, last);

        //populate page of virtual cars
        Array.prototype.splice.apply(_virtualCars, [...[first, last - first], ...loadedCars]);

        virtualCars.value = _virtualCars;
        lazyLoading.value = false;
    }, Math.random() * 1000 + 250);
};
<\/script>
`,data:`
{
    id: 1
    vin: tvACo,
    brand: Norma,
    color: Black,
    year: 2002
}`}}},methods:{loadDemoData(){this.cars=Array.from({length:1e5}).map((e,t)=>$.generateCar(t+1))},loadCarsLazy(e){!this.lazyLoading&&(this.lazyLoading=!0),this.loadLazyTimeout&&clearTimeout(this.loadLazyTimeout),this.loadLazyTimeout=setTimeout(()=>{let t=[...this.virtualCars],{first:n,last:r}=e,i=this.cars.slice(n,r);Array.prototype.splice.apply(t,[n,r-n,...i]),this.virtualCars=t,this.lazyLoading=!1},Math.random()*1e3+250)}}},ua={class:`card`},da={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},fa={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},pa={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},ma={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},ha={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}};function ga(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[...n[0]||=[r(`p`,null,[i(`When lazy loading is enabled via the `),r(`i`,null,`virtualScrollerOptions`),i(`, data is fetched on demand during scrolling instead of preload.`)],-1),r(`p`,null,[i(`In sample below, an in-memory list and timeout is used to mimic fetching from a remote datasource. The `),r(`i`,null,`virtualCars`),i(` is an empty array that is populated on scroll.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,ua,[u(E,{value:l.virtualCars,scrollable:``,scrollHeight:`400px`,virtualScrollerOptions:{lazy:!0,onLazyLoad:d.loadCarsLazy,itemSize:44,delay:200,showLoader:!0,loading:l.lazyLoading,numToleratedItems:10},tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`id`,header:`Id`,style:{width:`20%`,height:`44px`}},{loading:b(()=>[r(`div`,da,[u(M,{width:`60%`,height:`1rem`})])]),_:1}),u(D,{field:`vin`,header:`Vin`,style:{width:`20%`,height:`44px`}},{loading:b(()=>[r(`div`,fa,[u(M,{width:`40%`,height:`1rem`})])]),_:1}),u(D,{field:`year`,header:`Year`,style:{width:`20%`,height:`44px`}},{loading:b(()=>[r(`div`,pa,[u(M,{width:`30%`,height:`1rem`})])]),_:1}),u(D,{field:`brand`,header:`Brand`,style:{width:`20%`,height:`44px`}},{loading:b(()=>[r(`div`,ma,[u(M,{width:`40%`,height:`1rem`})])]),_:1}),u(D,{field:`color`,header:`Color`,style:{width:`20%`,height:`44px`}},{loading:b(()=>[r(`div`,ha,[u(M,{width:`60%`,height:`1rem`})])]),_:1})]),_:1},8,[`value`,`virtualScrollerOptions`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`CarService`]},null,8,[`code`])],64)}var _a=d(la,[[`render`,ga]]),va={data(){return{cars:null,code:{basic:`
<DataTable :value="cars" scrollable scrollHeight="400px" :virtualScrollerOptions="{ itemSize: 44 }" tableStyle="min-width: 50rem">
    <Column field="id" header="Id" style="width: 20%; height: 44px"></Column>
    <Column field="vin" header="Vin" style="width: 20%; height: 44px"></Column>
    <Column field="year" header="Year" style="width: 20%; height: 44px"></Column>
    <Column field="brand" header="Brand" style="width: 20%; height: 44px"></Column>
    <Column field="color" header="Color" style="width: 20%; height: 44px"></Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="cars" scrollable scrollHeight="400px" :virtualScrollerOptions="{ itemSize: 44 }" tableStyle="min-width: 50rem">
            <Column field="id" header="Id" style="width: 20%; height: 44px"></Column>
            <Column field="vin" header="Vin" style="width: 20%; height: 44px"></Column>
            <Column field="year" header="Year" style="width: 20%; height: 44px"></Column>
            <Column field="brand" header="Brand" style="width: 20%; height: 44px"></Column>
            <Column field="color" header="Color" style="width: 20%; height: 44px"></Column>
        </DataTable>
    </div>
</template>

<script>
import { CarService } from '@/service/CarService';

export default {
    data() {
        return {
            cars: null
        };
    },
    mounted() {
        this.cars = Array.from({ length: 100000 }).map((_, i) => CarService.generateCar(i + 1));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="cars" scrollable scrollHeight="400px" :virtualScrollerOptions="{ itemSize: 44 }" tableStyle="min-width: 50rem">
            <Column field="id" header="Id" style="width: 20%; height: 44px"></Column>
            <Column field="vin" header="Vin" style="width: 20%; height: 44px"></Column>
            <Column field="year" header="Year" style="width: 20%; height: 44px"></Column>
            <Column field="brand" header="Brand" style="width: 20%; height: 44px"></Column>
            <Column field="color" header="Color" style="width: 20%; height: 44px"></Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { CarService } from '@/service/CarService';

const cars = ref();

onMounted(() => {
    cars.value = Array.from({ length: 100000 }).map((_, i) => CarService.generateCar(i + 1));
});
<\/script>
`,data:`
{
    id: 1
    vin: tvACo,
    brand: Norma,
    color: Black,
    year: 2002
}`}}},methods:{loadDemoData(){this.cars=Array.from({length:1e5}).map((e,t)=>$.generateCar(t+1))}}},ya={class:`card`};function ba(e,n,a,c,l,d){return _(),t(s,null,[u(S,g(o(e.$attrs)),{default:b(()=>[r(`p`,null,[n[1]||=i(` Virtual Scrolling is an efficient way to render large amount data. Usage is similar to regular scrolling with the addition of `,-1),n[2]||=r(`i`,null,`virtualScrollerOptions`,-1),n[3]||=i(` property to define a fixed `,-1),n[4]||=r(`i`,null,`itemSize`,-1),n[5]||=i(`. Internally, `,-1),u(m,{to:`/virtualscroller`},{default:b(()=>[...n[0]||=[i(`VirtualScroller`,-1)]]),_:1}),n[6]||=i(` component is utilized so refer to the API of VirtualScroller for more information about the available options. `,-1)]),n[7]||=r(`p`,null,[i(`In this example, `),r(`strong`,null,`100000`),i(` preloaded records are rendered by the Table.`)],-1)]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[r(`div`,ya,[u(E,{value:l.cars,scrollable:``,scrollHeight:`400px`,virtualScrollerOptions:{itemSize:44},tableStyle:`min-width: 50rem`},{default:b(()=>[u(D,{field:`id`,header:`Id`,style:{width:`20%`,height:`44px`}}),u(D,{field:`vin`,header:`Vin`,style:{width:`20%`,height:`44px`}}),u(D,{field:`year`,header:`Year`,style:{width:`20%`,height:`44px`}}),u(D,{field:`brand`,header:`Brand`,style:{width:`20%`,height:`44px`}}),u(D,{field:`color`,header:`Color`,style:{width:`20%`,height:`44px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(O,{code:l.code,service:[`CarService`]},null,8,[`code`])],64)}var xa=d(va,[[`render`,ba]]),Sa={data(){return{docs:[{id:`import`,label:`Import`,component:Xe},{id:`basic`,label:`Basic`,component:_e},{id:`dynamic_columns`,label:`Dynamic Columns`,component:Re},{id:`template`,label:`Template`,component:zt},{id:`size`,label:`Size`,component:bt},{id:`gridlines`,label:`Grid Lines`,component:qe},{id:`striped`,label:`Striped Rows`,component:Nt},{id:`conditional_style`,label:`Conditional Style`,component:Ae},{id:`loading`,label:`Loading`,children:[{id:`loading_mask`,label:`Mask`,component:et},{id:`loading_skeleton`,label:`Skeleton`,component:it}]},{id:`pagination`,label:`Pagination`,children:[{id:`paginator_basic`,label:`Basic`,component:Dn},{id:`paginator_template`,label:`Template`,component:zn},{id:`paginator_headless`,label:`Headless`,component:Fn}]},{id:`sort`,label:`Sort`,children:[{id:`single_sort`,label:`Single Column`,component:ta},{id:`multiple_sort`,label:`Multiple Columns`,component:Wi},{id:`pre_sort`,label:`Presort`,component:Ji},{id:`removable_sort`,label:`Removable`,component:Qi}]},{id:`filter`,label:`Filter`,children:[{id:`basic_filter`,label:`Basic`,component:Cn},{id:`advanced_filter`,label:`Advanced`,component:pn}]},{id:`row_selection`,label:`Row Selection`,children:[{id:`single_row_selection`,label:`Single`,component:Vr},{id:`multiple_rows_selection`,label:`Multiple`,component:Or},{id:`radiobutton_row_selection`,label:`RadioButton`,component:Mr},{id:`checkbox_row_selection`,label:`Checkbox`,component:yr},{id:`column_row_selection`,label:`Column`,component:Cr},{id:`row_selection_events`,label:`Events`,component:Ir}]},{id:`row_expansion`,label:`Row Expansion`,component:ht},{id:`edit`,label:`Edit`,children:[{id:`cell_edit`,label:`Cell`,component:Zt},{id:`row_edit`,label:`Row`,component:tn}]},{id:`scroll`,label:`Scroll`,children:[{id:`vertical_scroll`,label:`Vertical`,component:Bi},{id:`flex_scroll`,label:`Flexible`,component:Ci},{id:`horizontal_scroll`,label:`Horizontal`,component:Ii},{id:`frozen_rows`,label:`Frozen Rows`,component:Mi},{id:`frozen_columns`,label:`Frozen Columns`,component:Oi}]},{id:`virtualscroll`,label:`Virtual Scroll`,children:[{id:`preload_virtualscroll`,label:`Preload`,component:xa},{id:`lazy_virtualscroll`,label:`Lazy`,component:_a}]},{id:`column_group`,label:`Column Group`,component:xe},{id:`row_group`,label:`Row Group`,children:[{id:`rowgroup_subheader`,label:`Subheader`,component:hr},{id:`rowgroup_expandable`,label:`Expandable`,component:er},{id:`rowgroup_rowspan`,label:`RowSpan`,component:sr}]},{id:`column_resize`,label:`Column Resize`,children:[{id:`resize_fitmode`,label:`Fit Mode`,component:qt},{id:`resize_expandmode`,label:`Expand Mode`,component:Ut}]},{id:`reorder`,label:`Reorder`,component:ct},{id:`column_toggle`,label:`Column Toggle`,component:Ee},{id:`export`,label:`Export`,component:Ue},{id:`contextmenu`,label:`Context Menu`,component:Pe},{id:`stateful`,label:`Stateful`,component:kt},{id:`samples`,label:`Samples`,children:[{id:`customers`,label:`Customers`,component:Qr},{id:`dtproducts`,label:`Products`,component:yi}]},{id:`accessibility`,label:`Accessibility`,component:pe}],ptComponent:Kn,themingDoc:ca}}};function Ca(e,t,n,r,i,a){return _(),c(re,{title:`Vue Table Component`,header:`DataTable`,description:`DataTable displays data in tabular format.`,componentDocs:i.docs,apiDocs:[`DataTable`,`Column`,`ColumnGroup`,`Row`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var wa=d(Sa,[[`render`,Ca]]);export{wa as default};