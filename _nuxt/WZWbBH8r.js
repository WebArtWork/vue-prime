import{B as e,Ft as t,Mt as n,Nt as r,Q as i,R as a,d as o,f as s,k as c,p as l,r as u,u as d,v as f,w as p,y as m}from"./C0jfPRRZ.js";import{t as h}from"./BJe5RCUZ.js";import{t as g}from"./CkXDgl9C.js";import{i as _,t as v}from"./UcwnQ40W.js";import{t as y}from"./BhBxdMxe.js";import{t as b}from"./SddbLFyR.js";import{t as x}from"./BcBuM-rB.js";import{t as S}from"./B1RdBbqO.js";import{t as C}from"./D_LZfyC-.js";import{t as w}from"./Pp6mkxUz.js";import{t as T}from"./5-WTSFJy.js";import{t as E}from"./Ml85u6AS.js";import{t as D}from"./Bu2I9Izl.js";import{t as O}from"./bR3Q6nm6.js";import{t as k}from"./DwiQ6qc-.js";import{t as A}from"./BoFPNNSA.js";import{t as j}from"./D0NLot3z.js";import{t as M}from"./BESMw2Ru.js";import{t as N}from"./NsQ0n4af.js";import{t as P}from"./DeVE6QBJ.js";import{t as ee}from"./KTRo5KmS.js";import{t as F}from"./Dt72uK-f.js";import{t as I}from"./mWkNxwjv.js";import{t as L}from"./XAFs8w6_.js";import{t as R}from"./RdVSowL4.js";import{t as z}from"./DmRFSoMT.js";import{t as B}from"./BDNMzG2s.js";import{c as V,s as H,t as U}from"#entry";import{n as W,r as G,t as K}from"./YJ0vMrr-.js";import{n as q,t as te}from"./UnDkH7mC.js";import{t as J}from"./DL-XYGXz.js";import{n as ne,r as re,t as Y}from"./Dnb0vtka.js";import{t as ie}from"./CIbnC4CV.js";import{t as ae}from"./CiMBWsLk.js";import{t as X}from"./jygND3Lx.js";import{t as Z}from"./B8sfRYd1.js";import{n as Q}from"./tYVVEY5M.js";import{n as oe}from"./B8uePobL.js";import{n as se}from"./DpeDW1lM.js";import{t as $}from"./DroB1INK.js";var ce={};function le(e,t){let n=h,r=H,s=G;return a(),o(s,c({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[t[33]||=d(`h3`,null,`Screen Reader`,-1),t[34]||=d(`p`,null,[f(` DataTable uses a `),d(`i`,null,`table`),f(` element whose attributes can be extended with the `),d(`i`,null,`tableProps`),f(` option. This property allows passing aria roles and attributes like `),d(`i`,null,`aria-label`),f(` and `),d(`i`,null,`aria-describedby`),f(` to define the table for readers. Default role of the table is `),d(`i`,null,`table`),f(`. Header, body and footer elements use `),d(`i`,null,`rowgroup`),f(`, rows use `),d(`i`,null,`row`),f(` role, header cells have `),d(`i`,null,`columnheader`),f(` and body cells use `),d(`i`,null,`cell`),f(` roles. Sortable headers utilizer `),d(`i`,null,`aria-sort`),f(` attribute either set to "ascending" or "descending". `)],-1),d(`p`,null,[t[1]||=f(` Built-in checkbox and radiobutton components for row selection use `,-1),t[2]||=d(`i`,null,`checkbox`,-1),t[3]||=f(` and `,-1),t[4]||=d(`i`,null,`radiobutton`,-1),t[5]||=f(`. The label to describe them is retrieved from the `,-1),t[6]||=d(`i`,null,`aria.selectRow`,-1),t[7]||=f(` and `,-1),t[8]||=d(`i`,null,`aria.unselectRow`,-1),t[9]||=f(` properties of the `,-1),m(n,{to:`/configuration/#locale`},{default:i(()=>[...t[0]||=[f(`locale`,-1)]]),_:1}),t[10]||=f(` API. Similarly header checkbox uses `,-1),t[11]||=d(`i`,null,`selectAll`,-1),t[12]||=f(` and `,-1),t[13]||=d(`i`,null,`unselectAll`,-1),t[14]||=f(` keys. When a row is selected, `,-1),t[15]||=d(`i`,null,`aria-selected`,-1),t[16]||=f(` is set to true on a row. `,-1)]),d(`p`,null,[t[18]||=f(` The element to expand or collapse a row is a `,-1),t[19]||=d(`i`,null,`button`,-1),t[20]||=f(` with `,-1),t[21]||=d(`i`,null,`aria-expanded`,-1),t[22]||=f(` and `,-1),t[23]||=d(`i`,null,`aria-controls`,-1),t[24]||=f(` properties. Value to describe the buttons is derived from `,-1),t[25]||=d(`i`,null,`aria.expandRow`,-1),t[26]||=f(` and `,-1),t[27]||=d(`i`,null,`aria.collapseRow`,-1),t[28]||=f(` properties of the `,-1),m(n,{to:`/configuration/#locale`},{default:i(()=>[...t[17]||=[f(`locale`,-1)]]),_:1}),t[29]||=f(` API. `,-1)]),t[35]||=d(`p`,null,[f(` The filter menu button use `),d(`i`,null,`aria.showFilterMenu`),f(` and `),d(`i`,null,`aria.hideFilterMenu`),f(` properties as `),d(`i`,null,`aria-label`),f(` in addition to the `),d(`i`,null,`aria-haspopup`),f(`, `),d(`i`,null,`aria-expanded`),f(` and `),d(`i`,null,`aria-controls`),f(` to define the relation between the button and the overlay. Popop menu has `),d(`i`,null,`dialog`),f(` role with `),d(`i`,null,`aria-modal`),f(` as focus is kept within the overlay. The operator dropdown use `),d(`i`,null,`aria.filterOperator`),f(` and filter constraints dropdown use `),d(`i`,null,`aria.filterConstraint`),f(` properties. Buttons to add rules on the other hand utilize `),d(`i`,null,`aria.addRule`),f(` and `),d(`i`,null,`aria.removeRule`),f(` properties. The footer buttons similarly use `),d(`i`,null,`aria.clear`),f(` and `),d(`i`,null,`aria.apply`),f(` properties. `),d(`i`,null,`filterInputProps`),f(` of the Column component can be used to define aria labels for the built-in filter components, if a custom component is used with templating you also may define your own aria labels as well. `)],-1),t[36]||=d(`p`,null,[f(` Editable cells use custom templating so you need to manage aria roles and attributes manually if required. The row editor controls are button elements with `),d(`i`,null,`aria.editRow`),f(`, `),d(`i`,null,`aria.cancelEdit`),f(` and `),d(`i`,null,`aria.saveEdit`),f(` used for the `),d(`i`,null,`aria-label`),f(`. `)],-1),d(`p`,null,[t[31]||=f(`Paginator is a standalone component used inside the DataTable, refer to the `,-1),m(r,{to:`/paginator`},{default:i(()=>[...t[30]||=[f(`paginator`,-1)]]),_:1}),t[32]||=f(` for more information about the accessibility features.`,-1)]),t[37]||=d(`h3`,null,`Keyboard Support`,-1),t[38]||=d(`p`,null,[f(`Any button element inside the DataTable used for cases like filter, row expansion, edit are tabbable and can be used with `),d(`i`,null,`space`),f(` and `),d(`i`,null,`enter`),f(` keys.`)],-1),t[39]||=d(`h3`,null,`Sortable Headers Keyboard Support`,-1),t[40]||=d(`div`,{class:`doc-tablewrapper`},[d(`table`,{class:`doc-table`},[d(`thead`,null,[d(`tr`,null,[d(`th`,null,`Key`),d(`th`,null,`Function`)])]),d(`tbody`,null,[d(`tr`,null,[d(`td`,null,[d(`i`,null,`tab`)]),d(`td`,null,`Moves through the headers.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`enter`)]),d(`td`,null,`Sorts the column.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`space`)]),d(`td`,null,`Sorts the column.`)])])])],-1),t[41]||=d(`h3`,null,`Filter Menu Keyboard Support`,-1),t[42]||=d(`div`,{class:`doc-tablewrapper`},[d(`table`,{class:`doc-table`},[d(`thead`,null,[d(`tr`,null,[d(`th`,null,`Key`),d(`th`,null,`Function`)])]),d(`tbody`,null,[d(`tr`,null,[d(`td`,null,[d(`i`,null,`tab`)]),d(`td`,null,`Moves through the elements inside the popup.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`escape`)]),d(`td`,null,`Hides the popup.`)])])])],-1),t[43]||=d(`h3`,null,`Selection Keyboard Support`,-1),t[44]||=d(`div`,{class:`doc-tablewrapper`},[d(`table`,{class:`doc-table`},[d(`thead`,null,[d(`tr`,null,[d(`th`,null,`Key`),d(`th`,null,`Function`)])]),d(`tbody`,null,[d(`tr`,null,[d(`td`,null,[d(`i`,null,`tab`)]),d(`td`,null,`Moves focus to the first selected row, if there is none then first row receives the focus.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`up arrow`)]),d(`td`,null,`Moves focus to the previous row.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`down arrow`)]),d(`td`,null,`Moves focus to the next row.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`enter`)]),d(`td`,null,`Toggles the selected state of the focused row depending on the metaKeySelection setting.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`space`)]),d(`td`,null,`Toggles the selected state of the focused row depending on the metaKeySelection setting.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`home`)]),d(`td`,null,`Moves focus to the first row.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`end`)]),d(`td`,null,`Moves focus to the last row.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`shift`),f(` + `),d(`i`,null,`down arrow`)]),d(`td`,null,`Moves focus to the next row and toggles the selection state.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`shift`),f(` + `),d(`i`,null,`up arrow`)]),d(`td`,null,`Moves focus to the previous row and toggles the selection state.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`shift`),f(` + `),d(`i`,null,`space`)]),d(`td`,null,`Selects the rows between the most recently selected row and the focused row.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`control`),f(` + `),d(`i`,null,`shift`),f(` + `),d(`i`,null,`home`)]),d(`td`,null,`Selects the focused rows and all the options up to the first one.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`control`),f(` + `),d(`i`,null,`shift`),f(` + `),d(`i`,null,`end`)]),d(`td`,null,`Selects the focused rows and all the options down to the last one.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`control`),f(` + `),d(`i`,null,`a`)]),d(`td`,null,`Selects all rows.`)])])])],-1)]),_:1},16)}var ue=B(ce,[[`render`,le]]),de={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},fe={class:`card`};function pe(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`DataTable requires a `),d(`i`,null,`value`),f(` as data to display and `),d(`i`,null,`Column`),f(` components as children for the representation.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,fe,[m(_,{value:s.products,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var me=B(de,[[`render`,pe]]),he={data(){return{sales:null,code:{basic:`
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
`}}},methods:{loadDemoData(){this.sales=[{product:`Bamboo Watch`,lastYearSale:51,thisYearSale:40,lastYearProfit:54406,thisYearProfit:43342},{product:`Black Watch`,lastYearSale:83,thisYearSale:9,lastYearProfit:423132,thisYearProfit:312122},{product:`Blue Band`,lastYearSale:38,thisYearSale:5,lastYearProfit:12321,thisYearProfit:8500},{product:`Blue T-Shirt`,lastYearSale:49,thisYearSale:22,lastYearProfit:745232,thisYearProfit:65323},{product:`Brown Purse`,lastYearSale:17,thisYearSale:79,lastYearProfit:643242,thisYearProfit:500332},{product:`Chakra Bracelet`,lastYearSale:52,thisYearSale:65,lastYearProfit:421132,thisYearProfit:150005},{product:`Galaxy Earrings`,lastYearSale:82,thisYearSale:12,lastYearProfit:131211,thisYearProfit:100214},{product:`Game Controller`,lastYearSale:44,thisYearSale:45,lastYearProfit:66442,thisYearProfit:53322},{product:`Gaming Set`,lastYearSale:90,thisYearSale:56,lastYearProfit:765442,thisYearProfit:296232},{product:`Gold Phone Case`,lastYearSale:75,thisYearSale:54,lastYearProfit:21212,thisYearProfit:12533}]},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}},computed:{lastYearTotal(){let e=0;for(let t of this.sales)e+=t.lastYearProfit;return this.formatCurrency(e)},thisYearTotal(){let e=0;for(let t of this.sales)e+=t.thisYearProfit;return this.formatCurrency(e)}}},ge={class:`card`};function _e(e,n,o,s,c,h){let g=G,_=Q,y=se,b=oe,x=v,S=V,C=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,[f(` Columns can be grouped within a `),d(`i`,null,`Row`),f(` component and groups can be displayed within a ColumnGroup component. These groups can be displayed using `),d(`i`,null,`type`),f(` property that can be `),d(`i`,null,`header`),f(` or `),d(`i`,null,`footer`),f(`. Number of cells and rows to span are defined with the `),d(`i`,null,`colspan`),f(` and `),d(`i`,null,`rowspan`),f(` properties of a Column. `)],-1)]]),_:1},16),m(S,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,ge,[m(x,{value:c.sales,tableStyle:`min-width: 50rem`},{default:i(()=>[m(b,{type:`header`},{default:i(()=>[m(y,null,{default:i(()=>[m(_,{header:`Product`,rowspan:3}),m(_,{header:`Sale Rate`,colspan:4})]),_:1}),m(y,null,{default:i(()=>[m(_,{header:`Sales`,colspan:2}),m(_,{header:`Profits`,colspan:2})]),_:1}),m(y,null,{default:i(()=>[m(_,{header:`Last Year`,sortable:``,field:`lastYearSale`}),m(_,{header:`This Year`,sortable:``,field:`thisYearSale`}),m(_,{header:`Last Year`,sortable:``,field:`lastYearProfit`}),m(_,{header:`This Year`,sortable:``,field:`thisYearProfit`})]),_:1})]),_:1}),m(_,{field:`product`}),m(_,{field:`lastYearSale`},{body:i(e=>[f(t(e.data.lastYearSale)+`% `,1)]),_:1}),m(_,{field:`thisYearSale`},{body:i(e=>[f(t(e.data.thisYearSale)+`% `,1)]),_:1}),m(_,{field:`lastYearProfit`},{body:i(e=>[f(t(h.formatCurrency(e.data.lastYearProfit)),1)]),_:1}),m(_,{field:`thisYearProfit`},{body:i(e=>[f(t(h.formatCurrency(e.data.thisYearProfit)),1)]),_:1}),m(b,{type:`footer`},{default:i(()=>[m(y,null,{default:i(()=>[m(_,{footer:`Totals:`,colspan:3,footerStyle:`text-align:right`}),m(_,{footer:h.lastYearTotal},null,8,[`footer`]),m(_,{footer:h.thisYearTotal},null,8,[`footer`])]),_:1})]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(C,{code:c.code},null,8,[`code`])],64)}var ve=B(he,[[`render`,_e]]),ye={data(){return{selectedColumns:null,columns:null,products:null,code:{basic:`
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
...`}}},created(){this.columns=[{field:`name`,header:`Name`},{field:`category`,header:`Category`},{field:`quantity`,header:`Quantity`}],this.selectedColumns=this.columns},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},onToggle(e){this.selectedColumns=this.columns.filter(t=>e.includes(t))}}},be={class:`card`},xe={style:{"text-align":`left`}};function Se(t,n,s,c,f,h){let g=G,_=O,y=Q,b=v,x=V,S=J;return a(),l(u,null,[m(g,r(p(t.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,`Column visibility based on a condition can be implemented with dynamic columns, in this sample a MultiSelect is used to manage the visible columns.`,-1)]]),_:1},16),m(x,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,be,[m(b,{value:f.products,tableStyle:`min-width: 50rem`},{header:i(()=>[d(`div`,xe,[m(_,{modelValue:f.selectedColumns,options:f.columns,optionLabel:`header`,"onUpdate:modelValue":h.onToggle,display:`chip`,placeholder:`Select Columns`},null,8,[`modelValue`,`options`,`onUpdate:modelValue`])])]),default:i(()=>[m(y,{field:`code`,header:`Code`}),(a(!0),l(u,null,e(f.selectedColumns,(e,t)=>(a(),o(y,{key:e.field+`_`+t,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(S,{code:f.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ce=B(ye,[[`render`,Se]]),we={data(){return{products:null,code:{basic:`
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
...`}}},methods:{loadDemoData(){X.getProductsSmall().then(e=>this.products=e)},rowClass(e){return[{"!bg-primary !text-primary-contrast":e.category===`Fitness`}]},rowStyle(e){if(e.quantity===0)return{fontWeight:`bold`,fontStyle:`italic`}},stockSeverity(e){return e.quantity===0?`danger`:e.quantity>0&&e.quantity<10?`warn`:`success`}}},Te={class:`card`};function Ee(e,t,n,o,s,c){let h=G,g=Q,_=y,b=v,x=V,S=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Particular rows and cells can be styled based on conditions. The `),d(`i`,null,`rowClass`),f(` receives a row data as a parameter to return a style class for a row whereas cells are customized using the `),d(`i`,null,`body`),f(` template.`)],-1)]]),_:1},16),m(x,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Te,[m(b,{value:s.products,rowClass:c.rowClass,rowStyle:c.rowStyle,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`},{body:i(e=>[m(_,{value:e.data.quantity,severity:c.stockSeverity(e.data)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`value`,`rowClass`,`rowStyle`])])]),_:1},8,[`onLoad`]),m(S,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var De=B(we,[[`render`,Ee]]),Oe={data(){return{products:null,selectedProduct:null,menuModel:[{label:`View`,icon:`pi pi-fw pi-search`,command:()=>this.viewProduct(this.selectedProduct)},{label:`Delete`,icon:`pi pi-fw pi-times`,command:()=>this.deleteProduct(this.selectedProduct)}],code:{basic:`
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
...`}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},onRowContextMenu(e){this.$refs.cm.show(e.originalEvent)},viewProduct(e){this.$toast.add({severity:`info`,summary:`Product Selected`,detail:e.name,life:3e3})},deleteProduct(e){this.products=this.products.filter(t=>t.id!==e.id),this.$toast.add({severity:`error`,summary:`Product Deleted`,detail:e.name,life:3e3}),this.selectedProduct=null},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},ke={class:`card`};function Ae(e,n,o,s,c,h){let g=G,_=x,y=Q,b=v,S=V,C=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[2]||=[d(`p`,null,[f(` DataTable has exclusive integration with ContextMenu using the `),d(`i`,null,`contextMenu`),f(` event to open a menu on right click along with `),d(`i`,null,`contextMenuSelection`),f(` property and `),d(`i`,null,`row-contextmenu`),f(` event to control the selection via the menu. `)],-1)]]),_:1},16),m(S,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,ke,[m(_,{ref:`cm`,model:c.menuModel,onHide:n[0]||=e=>c.selectedProduct=null},null,8,[`model`]),m(b,{contextMenuSelection:c.selectedProduct,"onUpdate:contextMenuSelection":n[1]||=e=>c.selectedProduct=e,value:c.products,contextMenu:``,onRowContextmenu:h.onRowContextMenu,tableStyle:`min-width: 50rem`},{default:i(()=>[m(y,{field:`code`,header:`Code`}),m(y,{field:`name`,header:`Name`}),m(y,{field:`category`,header:`Category`}),m(y,{field:`price`,header:`Price`},{body:i(e=>[f(t(h.formatCurrency(e.data.price)),1)]),_:1})]),_:1},8,[`contextMenuSelection`,`value`,`onRowContextmenu`])])]),_:1},8,[`onLoad`]),m(C,{code:c.code,service:[`ProductService`]},null,8,[`code`])],64)}var je=B(Oe,[[`render`,Ae]]),Me={data(){return{products:null,columns:null,code:{basic:`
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
        `}}},created(){this.columns=[{field:`code`,header:`Code`},{field:`name`,header:`Name`},{field:`category`,header:`Category`},{field:`quantity`,header:`Quantity`}]},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Ne={class:`card`};function Pe(t,n,s,c,f,h){let g=G,_=Q,y=v,b=V,x=J;return a(),l(u,null,[m(g,r(p(t.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,`Columns can be created programmatically.`,-1)]]),_:1},16),m(b,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,Ne,[m(y,{value:f.products,tableStyle:`min-width: 50rem`},{default:i(()=>[(a(!0),l(u,null,e(f.columns,e=>(a(),o(_,{key:e.field,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(x,{code:f.code,service:[`ProductService`]},null,8,[`code`])],64)}var Fe=B(Me,[[`render`,Pe]]),Ie={data(){return{products:null,code:{basic:`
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
...`}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},exportCSV(){this.$refs.dt.exportCSV()}}},Le={class:`card`},Re={class:`text-end pb-4`};function ze(e,t,n,o,s,c){let f=G,h=U,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(f,r(p(e.$attrs)),{default:i(()=>[...t[1]||=[d(`p`,null,`DataTable can export its data to CSV format.`,-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Le,[m(_,{ref:`dt`,value:s.products,tableStyle:`min-width: 50rem`},{header:i(()=>[d(`div`,Re,[m(h,{icon:`pi pi-external-link`,label:`Export`,onClick:t[0]||=e=>c.exportCSV(e)})])]),default:i(()=>[m(g,{field:`code`,header:`Code`,exportHeader:`Product Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Be=B(Ie,[[`render`,ze]]),Ve={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},He={class:`card`};function Ue(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Enabling `),d(`i`,null,`showGridlines`),f(` displays borders between cells.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,He,[m(_,{value:s.products,showGridlines:``,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var We=B(Ve,[[`render`,Ue]]),Ge={data(){return{code:{basic:`
import DataTable from '@wawjs/vue-prime/datatable';
import Column from '@wawjs/vue-prime/column';
import ColumnGroup from '@wawjs/vue-prime/columngroup';   // optional
import Row from '@wawjs/vue-prime/row';                   // optional
`}}}};function Ke(e,t,n,i,o,s){let c=G,d=J;return a(),l(u,null,[m(c,r(p(e.$attrs)),null,16),m(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var qe=B(Ge,[[`render`,Ke]]),Je={data(){return{products:null,loading:!1,code:{basic:`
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
`}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Ye={class:`card`};function Xe(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`The `),d(`i`,null,`loading`),f(` property enables a loading mask overlay on the DataTable to indicate data is being processed.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Ye,[m(_,{value:s.products,loading:!0,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`,style:{width:`25%`}}),m(g,{field:`name`,header:`Name`,style:{width:`25%`}}),m(g,{field:`category`,header:`Category`,style:{width:`25%`}}),m(g,{field:`quantity`,header:`Quantity`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Ze=B(Je,[[`render`,Xe]]),Qe={data(){return{products:null,code:{basic:`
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
`}}},methods:{loadDemoData(){this.products=Array.from({length:10}).map((e,t)=>({id:t.toString()}))}}},$e={class:`card`};function et(e,t,n,o,s,c){let f=G,h=P,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(f,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,`Skeleton component can be used as a placeholder during the loading process.`,-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,$e,[m(_,{value:s.products,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`},{body:i(()=>[m(h)]),_:1}),m(g,{field:`name`,header:`Name`},{body:i(()=>[m(h)]),_:1}),m(g,{field:`category`,header:`Category`},{body:i(()=>[m(h)]),_:1}),m(g,{field:`quantity`,header:`Quantity`},{body:i(()=>[m(h)]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code},null,8,[`code`])],64)}var tt=B(Qe,[[`render`,et]]),nt={data(){return{columns:null,products:null,code:{basic:`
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
...`}}},created(){this.columns=[{field:`code`,header:`Code`},{field:`name`,header:`Name`},{field:`category`,header:`Category`},{field:`quantity`,header:`Quantity`}]},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},onColReorder(){this.$toast.add({severity:`success`,summary:`Column Reordered`,life:3e3})},onRowReorder(e){this.products=e.value,this.$toast.add({severity:`success`,summary:`Rows Reordered`,life:3e3})}}},rt={class:`card`};function it(t,n,s,c,h,g){let _=G,y=Q,b=v,x=V,S=J;return a(),l(u,null,[m(_,r(p(t.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,[f(`Order of the columns and rows can be changed using drag and drop. Column reordering is configured by adding `),d(`i`,null,`reorderableColumns`),f(` property.`)],-1),d(`p`,null,[f(` Similarly, adding `),d(`i`,null,`rowReorder`),f(` property to a column enables draggable rows. For the drag handle a column needs to have `),d(`i`,null,`rowReorder`),f(` property and table needs to have `),d(`i`,null,`row-reorder`),f(` event is required to control the state of the rows after reorder completes. `)],-1)]]),_:1},16),m(x,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,rt,[m(b,{value:h.products,reorderableColumns:``,onColumnReorder:g.onColReorder,onRowReorder:g.onRowReorder,tableStyle:`min-width: 50rem`},{default:i(()=>[m(y,{rowReorder:``,headerStyle:`width: 3rem`,reorderableColumn:!1}),(a(!0),l(u,null,e(h.columns,e=>(a(),o(y,{key:e.field,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`,`onColumnReorder`,`onRowReorder`])])]),_:1},8,[`onLoad`]),m(S,{code:h.code,service:[`ProductService`]},null,8,[`code`])],64)}var at=B(nt,[[`render`,it]]),ot={data(){return{products:null,expandedRows:{},code:{basic:`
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
`}}},methods:{loadDemoData(){X.getProductsWithOrdersSmall().then(e=>this.products=e)},onRowExpand(e){this.$toast.add({severity:`info`,summary:`Product Expanded`,detail:e.data.name,life:3e3})},onRowCollapse(e){this.$toast.add({severity:`success`,summary:`Product Collapsed`,detail:e.data.name,life:3e3})},expandAll(){this.expandedRows=this.products.reduce((e,t)=>(e[t.id]=!0)&&e,{})},collapseAll(){this.expandedRows=null},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}},getOrderSeverity(e){switch(e.status){case`DELIVERED`:return`success`;case`CANCELLED`:return`danger`;case`PENDING`:return`warn`;case`RETURNED`:return`info`;default:return null}}}},st={class:`card`},ct={class:`flex flex-wrap justify-end gap-2`},lt=[`src`,`alt`],ut={class:`p-4`};function dt(e,n,o,s,c,h){let g=G,_=U,y=Q,b=j,x=F,S=v,C=V,w=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[1]||=[d(`p`,null,[f(` Row expansion is controlled with `),d(`i`,null,`expandedRows`),f(` property. The column that has the expander element requires `),d(`i`,null,`expander`),f(` property to be enabled. Optional `),d(`i`,null,`rowExpand`),f(` and `),d(`i`,null,`rowCollapse`),f(` events are available as callbacks. `)],-1),d(`p`,null,[f(` Expanded rows can either be an array of row data or when `),d(`i`,null,`dataKey`),f(` is present, an object whose keys are strings referring to the identifier of the row data and values are booleans to represent the expansion state e.g. `),d(`i`,null,`{'1004': true}`),f(`. The `),d(`i`,null,`dataKey`),f(` alternative is more performant for large amounts of data. `)],-1)]]),_:1},16),m(C,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,st,[m(S,{expandedRows:c.expandedRows,"onUpdate:expandedRows":n[0]||=e=>c.expandedRows=e,value:c.products,dataKey:`id`,onRowExpand:h.onRowExpand,onRowCollapse:h.onRowCollapse,tableStyle:`min-width: 60rem`},{header:i(()=>[d(`div`,ct,[m(_,{variant:`text`,icon:`pi pi-plus`,label:`Expand All`,onClick:h.expandAll},null,8,[`onClick`]),m(_,{variant:`text`,icon:`pi pi-minus`,label:`Collapse All`,onClick:h.collapseAll},null,8,[`onClick`])])]),expansion:i(e=>[d(`div`,ut,[d(`h5`,null,`Orders for `+t(e.data.name),1),m(S,{value:e.data.orders},{default:i(()=>[m(y,{field:`id`,header:`Id`,sortable:``}),m(y,{field:`customer`,header:`Customer`,sortable:``}),m(y,{field:`date`,header:`Date`,sortable:``}),m(y,{field:`amount`,header:`Amount`,sortable:``},{body:i(e=>[f(t(h.formatCurrency(e.data.amount)),1)]),_:2},1024),m(y,{field:`status`,header:`Status`,sortable:``},{body:i(e=>[m(x,{value:e.data.status.toLowerCase(),severity:h.getOrderSeverity(e.data)},null,8,[`value`,`severity`])]),_:2},1024),m(y,{headerStyle:`width:4rem`},{body:i(()=>[m(_,{icon:`pi pi-search`})]),_:1})]),_:2},1032,[`value`])])]),default:i(()=>[m(y,{expander:``,style:{width:`5rem`}}),m(y,{field:`name`,header:`Name`}),m(y,{header:`Image`},{body:i(e=>[d(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`shadow-lg`,width:`64`},null,8,lt)]),_:1}),m(y,{field:`price`,header:`Price`},{body:i(e=>[f(t(h.formatCurrency(e.data.price)),1)]),_:1}),m(y,{field:`category`,header:`Category`}),m(y,{field:`rating`,header:`Reviews`},{body:i(e=>[m(b,{modelValue:e.data.rating,readonly:``},null,8,[`modelValue`])]),_:1}),m(y,{header:`Status`},{body:i(e=>[m(x,{value:e.data.inventoryStatus,severity:h.getSeverity(e.data)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`expandedRows`,`value`,`onRowExpand`,`onRowCollapse`])])]),_:1},8,[`onLoad`]),m(w,{code:c.code,service:[`ProductService`]},null,8,[`code`])],64)}var ft=B(ot,[[`render`,dt]]),pt={data(){return{products:null,size:{label:`Normal`,value:`null`},sizeOptions:[{label:`Small`,value:`small`},{label:`Normal`,value:`null`},{label:`Large`,value:`large`}],code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},mt={class:`card`},ht={class:`flex justify-center mb-6`};function gt(e,t,n,o,s,c){let f=G,h=N,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(f,r(p(e.$attrs)),{default:i(()=>[...t[1]||=[d(`p`,null,`In addition to a regular table, alternatives with alternative sizes are available.`,-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,mt,[d(`div`,ht,[m(h,{modelValue:s.size,"onUpdate:modelValue":t[0]||=e=>s.size=e,options:s.sizeOptions,optionLabel:`label`,dataKey:`label`},null,8,[`modelValue`,`options`])]),m(_,{value:s.products,size:s.size.value,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`,`size`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var _t=B(pt,[[`render`,gt]]),vt={data(){return{customers:null,selectedCustomer:null,filters:null,representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],code:{basic:`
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
...`}}},created(){this.initFilters()},methods:{loadDemoData(){$.getCustomersSmall().then(e=>this.customers=e)},initFilters(){this.filters={global:{value:null,matchMode:g.CONTAINS},name:{operator:_.AND,constraints:[{value:null,matchMode:g.STARTS_WITH}]},"country.name":{operator:_.AND,constraints:[{value:null,matchMode:g.STARTS_WITH}]},representative:{value:null,matchMode:g.IN},status:{operator:_.OR,constraints:[{value:null,matchMode:g.EQUALS}]}}},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},yt={class:`card`},bt={class:`flex items-center gap-2`},xt={class:`flex items-center gap-2`},St=[`alt`,`src`],Ct={class:`flex items-center gap-2`},wt=[`alt`,`src`];function Tt(e,o,s,c,h,g){let _=G,y=Z,b=D,x=T,S=Q,C=O,w=F,E=M,k=v,A=V,j=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...o[3]||=[d(`p`,null,`Stateful table allows keeping the state such as page, sort and filtering either at local storage or session storage so that when the page is visited again, table would render the data using the last settings.`,-1),d(`p`,null,[f(` Change the state of the table e.g paginate, navigate away and then return to this table again to test this feature, the setting is set as `),d(`i`,null,`session`),f(` with the `),d(`i`,null,`stateStorage`),f(` property so that Table retains the state until the browser is closed. Other alternative is `),d(`i`,null,`local`),f(` referring to `),d(`i`,null,`localStorage`),f(` for an extended lifetime. `)],-1)]]),_:1},16),m(A,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,yt,[m(k,{filters:h.filters,"onUpdate:filters":o[1]||=e=>h.filters=e,selection:h.selectedCustomer,"onUpdate:selection":o[2]||=e=>h.selectedCustomer=e,value:h.customers,stateStorage:`session`,stateKey:`dt-state-demo-session`,paginator:``,rows:5,filterDisplay:`menu`,selectionMode:`single`,dataKey:`id`,globalFilterFields:[`name`,`country.name`,`representative.name`,`status`],tableStyle:`min-width: 50rem`},{header:i(()=>[m(x,null,{default:i(()=>[m(y,null,{default:i(()=>[...o[4]||=[d(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),m(b,{modelValue:h.filters.global.value,"onUpdate:modelValue":o[0]||=e=>h.filters.global.value=e,placeholder:`Global Search`},null,8,[`modelValue`])]),_:1})]),empty:i(()=>[...o[5]||=[f(` No customers found. `,-1)]]),default:i(()=>[m(S,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}},{filter:i(({filterModel:e})=>[m(b,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(S,{header:`Country`,sortable:``,sortField:`country.name`,filterField:`country.name`,filterMatchMode:`contains`,style:{width:`25%`}},{body:i(({data:e})=>[d(`div`,bt,[d(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:n(`flag flag-${e.country.code}`),style:{width:`24px`}},null,2),d(`span`,null,t(e.country.name),1)])]),filter:i(({filterModel:e})=>[m(b,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(S,{header:`Representative`,sortable:``,sortField:`representative.name`,filterField:`representative`,showFilterMatchModes:!1,filterMenuStyle:{width:`14rem`},style:{width:`25%`}},{body:i(({data:e})=>[d(`div`,xt,[d(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,St),d(`span`,null,t(e.representative.name),1)])]),filter:i(({filterModel:e})=>[m(C,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:h.representatives,optionLabel:`name`,placeholder:`Any`},{option:i(e=>[d(`div`,Ct,[d(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,wt),d(`span`,null,t(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),m(S,{field:`status`,header:`Status`,sortable:``,filterMatchMode:`equals`,style:{width:`25%`}},{body:i(({data:e})=>[m(w,{value:e.status,severity:g.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:i(({filterModel:e})=>[m(E,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:h.statuses,placeholder:`Select One`,showClear:``},{option:i(e=>[m(w,{value:e.option,severity:g.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1})]),_:1},8,[`filters`,`selection`,`value`])])]),_:1},8,[`onLoad`]),m(j,{code:h.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Et=B(vt,[[`render`,Tt]]),Dt={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Ot={class:`card`};function kt(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Alternating rows are displayed when `),d(`i`,null,`stripedRows`),f(` property is present.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Ot,[m(_,{value:s.products,stripedRows:``,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var At=B(Dt,[[`render`,kt]]),jt={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},getSeverity(e){switch(e.inventoryStatus){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},Mt={class:`card`},Nt={class:`flex flex-wrap items-center justify-between gap-2`},Pt=[`src`,`alt`];function Ft(e,n,o,s,c,h){let g=G,_=U,y=Q,b=j,x=F,S=v,C=V,w=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,[f(`Custom content at `),d(`i`,null,`header`),f(` and `),d(`i`,null,`footer`),f(` sections are supported via templating.`)],-1)]]),_:1},16),m(C,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,Mt,[m(S,{value:c.products,tableStyle:`min-width: 50rem`},{header:i(()=>[d(`div`,Nt,[n[1]||=d(`span`,{class:`text-xl font-bold`},`Products`,-1),m(_,{icon:`pi pi-refresh`,rounded:``,raised:``})])]),footer:i(()=>[f(` In total there are `+t(c.products?c.products.length:0)+` products. `,1)]),default:i(()=>[m(y,{field:`name`,header:`Name`}),m(y,{header:`Image`},{body:i(e=>[d(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`w-24 rounded`},null,8,Pt)]),_:1}),m(y,{field:`price`,header:`Price`},{body:i(e=>[f(t(h.formatCurrency(e.data.price)),1)]),_:1}),m(y,{field:`category`,header:`Category`}),m(y,{field:`rating`,header:`Reviews`},{body:i(e=>[m(b,{modelValue:e.data.rating,readonly:``},null,8,[`modelValue`])]),_:1}),m(y,{header:`Status`},{body:i(e=>[m(x,{value:e.data.inventoryStatus,severity:h.getSeverity(e.data)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(w,{code:c.code,service:[`ProductService`]},null,8,[`code`])],64)}var It=B(jt,[[`render`,Ft]]),Lt={data(){return{products:null,code:{basic:`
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
...`}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Rt={class:`card`};function zt(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Setting `),d(`i`,null,`columnResizeMode`),f(` as `),d(`i`,null,`expand`),f(` changes the table width as well.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Rt,[m(_,{value:s.products,resizableColumns:``,columnResizeMode:`expand`,showGridlines:``,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Bt=B(Lt,[[`render`,zt]]),Vt={data(){return{products:null,code:{basic:`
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
...`}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Ht={class:`card`};function Ut(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(` Columns can be resized with drag and drop when `),d(`i`,null,`resizableColumns`),f(` is enabled. Default resize mode is `),d(`i`,null,`fit`),f(` that does not change the overall table width. `)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Ht,[m(_,{value:s.products,resizableColumns:``,columnResizeMode:`fit`,showGridlines:``,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Wt=B(Vt,[[`render`,Ut]]),Gt={data(){return{products:null,columns:[{field:`code`,header:`Code`},{field:`name`,header:`Name`},{field:`quantity`,header:`Quantity`},{field:`price`,header:`Price`}],code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},onCellEditComplete(e){let{data:t,newValue:n,field:r}=e;switch(r){case`quantity`:case`price`:this.isPositiveInteger(n)?t[r]=n:e.preventDefault();break;default:n.trim().length>0?t[r]=n:e.preventDefault()}},isPositiveInteger(e){let t=String(e);if(t=t.trim(),!t)return!1;t=t.replace(/^0+/,``)||`0`;var n=Math.floor(Number(t));return n!==1/0&&String(n)===t&&n>=0},formatCurrency(e){return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e)}}},Kt={class:`card`};function qt(n,s,c,h,g,_){let y=G,b=D,x=E,S=Q,C=v,w=V,T=J;return a(),l(u,null,[m(y,r(p(n.$attrs)),{default:i(()=>[...s[0]||=[d(`p`,null,[f(`Cell editing is enabled by setting `),d(`i`,null,`editMode`),f(` as `),d(`i`,null,`cell`),f(`, defining input elements with `),d(`i`,null,`editor`),f(` templating of a Column and implementing `),d(`i`,null,`cell-edit-complete`),f(` to update the state.`)],-1)]]),_:1},16),m(w,{onLoad:_.loadDemoData},{default:i(()=>[d(`div`,Kt,[m(C,{value:g.products,editMode:`cell`,onCellEditComplete:_.onCellEditComplete,pt:{table:{style:`min-width: 50rem`},column:{bodycell:({state:e})=>({class:[{"!py-0":e.d_editing}]})}}},{default:i(()=>[(a(!0),l(u,null,e(g.columns,e=>(a(),o(S,{key:e.field,field:e.field,header:e.header,style:{width:`25%`}},{body:i(({data:e,field:n})=>[f(t(n===`price`?_.formatCurrency(e[n]):e[n]),1)]),editor:i(({data:e,field:t})=>[t===`price`?(a(),o(x,{key:1,modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,mode:`currency`,currency:`USD`,locale:`en-US`,autofocus:``,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])):(a(),o(b,{key:0,modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,autofocus:``,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`]))]),_:1},8,[`field`,`header`]))),128))]),_:1},8,[`value`,`onCellEditComplete`,`pt`])])]),_:1},8,[`onLoad`]),m(T,{code:g.code,service:[`ProductService`],dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var Jt=B(Gt,[[`render`,qt]]),Yt={data(){return{products:null,editingRows:[],statuses:[{label:`In Stock`,value:`INSTOCK`},{label:`Low Stock`,value:`LOWSTOCK`},{label:`Out of Stock`,value:`OUTOFSTOCK`}],code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},onRowEditSave(e){let{newData:t,index:n}=e;this.products[n]=t},getStatusLabel(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}},formatCurrency(e){return new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(e)}}},Xt={class:`card`};function Zt(e,n,o,s,c,h){let g=G,_=D,y=Q,b=F,x=M,S=E,C=v,w=V,T=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[1]||=[d(`p`,null,[f(` Row editing is configured with setting `),d(`i`,null,`editMode`),f(` as `),d(`i`,null,`row`),f(` and defining `),d(`i`,null,`editingRows`),f(` with the v-model directive to hold the reference of the editing rows. Similarly with cell edit mode, defining input elements with `),d(`i`,null,`editor`),f(` slot of a Column and implementing `),d(`i`,null,`row-edit-save`),f(` are necessary to update the state. The column to control the editing state should have `),d(`i`,null,`editor`),f(` templating applied. `)],-1)]]),_:1},16),m(w,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,Xt,[m(C,{editingRows:c.editingRows,"onUpdate:editingRows":n[0]||=e=>c.editingRows=e,value:c.products,editMode:`row`,dataKey:`id`,onRowEditSave:h.onRowEditSave,pt:{table:{style:`min-width: 50rem`},column:{bodycell:({state:e})=>({style:e.d_editing&&`padding-top: 0.75rem; padding-bottom: 0.75rem`})}}},{default:i(()=>[m(y,{field:`code`,header:`Code`,style:{width:`20%`}},{editor:i(({data:e,field:t})=>[m(_,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(y,{field:`name`,header:`Name`,style:{width:`20%`}},{editor:i(({data:e,field:t})=>[m(_,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(y,{field:`inventoryStatus`,header:`Status`,style:{width:`20%`}},{editor:i(({data:e,field:t})=>[m(x,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,options:c.statuses,optionLabel:`label`,optionValue:`value`,placeholder:`Select a Status`,fluid:``},{option:i(e=>[m(b,{value:e.option.value,severity:h.getStatusLabel(e.option.value)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),body:i(e=>[m(b,{value:e.data.inventoryStatus,severity:h.getStatusLabel(e.data.inventoryStatus)},null,8,[`value`,`severity`])]),_:1}),m(y,{field:`price`,header:`Price`,style:{width:`20%`}},{body:i(({data:e,field:n})=>[f(t(h.formatCurrency(e[n])),1)]),editor:i(({data:e,field:t})=>[m(S,{modelValue:e[t],"onUpdate:modelValue":n=>e[t]=n,mode:`currency`,currency:`USD`,locale:`en-US`,fluid:``},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(y,{rowEditor:!0,style:{width:`10%`,"min-width":`8rem`},bodyStyle:`text-align:center`})]),_:1},8,[`editingRows`,`value`,`onRowEditSave`,`pt`])])]),_:1},8,[`onLoad`]),m(T,{code:c.code,service:[`ProductService`],dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var Qt=B(Yt,[[`render`,Zt]]),$t={data(){return{customers:null,filters:null,representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],loading:!0,code:{basic:`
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
...`}}},created(){this.initFilters()},methods:{loadDemoData(){$.getCustomersMedium().then(e=>{this.customers=this.getCustomers(e),this.loading=!1})},formatDate(e){return e.toLocaleDateString(`en-US`,{day:`2-digit`,month:`2-digit`,year:`numeric`})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},clearFilter(){this.initFilters()},initFilters(){this.filters={global:{value:null,matchMode:g.CONTAINS},name:{operator:_.AND,constraints:[{value:null,matchMode:g.STARTS_WITH}]},"country.name":{operator:_.AND,constraints:[{value:null,matchMode:g.STARTS_WITH}]},representative:{value:null,matchMode:g.IN},date:{operator:_.AND,constraints:[{value:null,matchMode:g.DATE_IS}]},balance:{operator:_.AND,constraints:[{value:null,matchMode:g.EQUALS}]},status:{operator:_.OR,constraints:[{value:null,matchMode:g.EQUALS}]},activity:{value:[0,100],matchMode:g.BETWEEN},verified:{value:null,matchMode:g.EQUALS}}},getCustomers(e){return[...e||[]].map(e=>(e.date=new Date(e.date),e))},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},en={class:`card`},tn={class:`flex justify-between`},nn={class:`flex items-center gap-2`},rn={class:`flex items-center gap-2`},an=[`alt`,`src`],on={class:`flex items-center gap-2`},sn=[`alt`,`src`],cn={class:`flex items-center justify-between px-2`};function ln(e,o,s,c,h,g){let _=G,y=U,x=Z,C=D,w=T,A=Q,j=O,N=S,P=E,I=F,L=M,R=k,z=ee,B=b,H=v,W=V,K=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...o[3]||=[d(`p`,null,[f(`When `),d(`i`,null,`filterDisplay`),f(` is set as `),d(`i`,null,`menu`),f(`, filtering UI is placed inside a popover with support for multiple constraints and advanced templating.`)],-1)]]),_:1},16),m(W,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,en,[m(H,{filters:h.filters,"onUpdate:filters":o[2]||=e=>h.filters=e,value:h.customers,paginator:``,showGridlines:``,rows:10,dataKey:`id`,filterDisplay:`menu`,loading:h.loading,globalFilterFields:[`name`,`country.name`,`representative.name`,`balance`,`status`]},{header:i(()=>[d(`div`,tn,[m(y,{type:`button`,icon:`pi pi-filter-slash`,label:`Clear`,variant:`outlined`,onClick:o[0]||=e=>g.clearFilter()}),m(w,null,{default:i(()=>[m(x,null,{default:i(()=>[...o[4]||=[d(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),m(C,{modelValue:h.filters.global.value,"onUpdate:modelValue":o[1]||=e=>h.filters.global.value=e,placeholder:`Keyword Search`},null,8,[`modelValue`])]),_:1})])]),empty:i(()=>[...o[5]||=[f(` No customers found. `,-1)]]),loading:i(()=>[...o[6]||=[f(` Loading customers data. Please wait. `,-1)]]),default:i(()=>[m(A,{field:`name`,header:`Name`,style:{"min-width":`12rem`}},{body:i(({data:e})=>[f(t(e.name),1)]),filter:i(({filterModel:e})=>[m(C,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(A,{header:`Country`,filterField:`country.name`,style:{"min-width":`12rem`}},{body:i(({data:e})=>[d(`div`,nn,[d(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:n(`flag flag-${e.country.code}`),style:{width:`24px`}},null,2),d(`span`,null,t(e.country.name),1)])]),filter:i(({filterModel:e})=>[m(C,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`])]),filterclear:i(({filterCallback:e})=>[m(y,{type:`button`,icon:`pi pi-times`,onClick:t=>e(),severity:`secondary`},null,8,[`onClick`])]),filterapply:i(({filterCallback:e})=>[m(y,{type:`button`,icon:`pi pi-check`,onClick:t=>e(),severity:`success`},null,8,[`onClick`])]),filterfooter:i(()=>[...o[7]||=[d(`div`,{class:`px-4 pt-0 pb-4 text-center`},`Customized Buttons`,-1)]]),_:1}),m(A,{header:`Agent`,filterField:`representative`,showFilterMatchModes:!1,filterMenuStyle:{width:`14rem`},style:{"min-width":`14rem`}},{body:i(({data:e})=>[d(`div`,rn,[d(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,an),d(`span`,null,t(e.representative.name),1)])]),filter:i(({filterModel:e})=>[m(j,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:h.representatives,optionLabel:`name`,placeholder:`Any`},{option:i(e=>[d(`div`,on,[d(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,sn),d(`span`,null,t(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),m(A,{header:`Date`,filterField:`date`,dataType:`date`,style:{"min-width":`10rem`}},{body:i(({data:e})=>[f(t(g.formatDate(e.date)),1)]),filter:i(({filterModel:e})=>[m(N,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,dateFormat:`mm/dd/yy`,placeholder:`mm/dd/yyyy`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(A,{header:`Balance`,filterField:`balance`,dataType:`numeric`,style:{"min-width":`10rem`}},{body:i(({data:e})=>[f(t(g.formatCurrency(e.balance)),1)]),filter:i(({filterModel:e})=>[m(P,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(A,{header:`Status`,field:`status`,filterMenuStyle:{width:`14rem`},style:{"min-width":`12rem`}},{body:i(({data:e})=>[m(I,{value:e.status,severity:g.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:i(({filterModel:e})=>[m(L,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:h.statuses,placeholder:`Select One`,showClear:``},{option:i(e=>[m(I,{value:e.option,severity:g.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),m(A,{field:`activity`,header:`Activity`,showFilterMatchModes:!1,style:{"min-width":`12rem`}},{body:i(({data:e})=>[m(R,{value:e.activity,showValue:!1,style:{height:`6px`}},null,8,[`value`])]),filter:i(({filterModel:e})=>[m(z,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,range:``,class:`m-4`},null,8,[`modelValue`,`onUpdate:modelValue`]),d(`div`,cn,[d(`span`,null,t(e.value?e.value[0]:0),1),d(`span`,null,t(e.value?e.value[1]:100),1)])]),_:1}),m(A,{field:`verified`,header:`Verified`,dataType:`boolean`,bodyClass:`text-center`,style:{"min-width":`8rem`}},{body:i(({data:e})=>[d(`i`,{class:n([`pi`,{"pi-check-circle text-green-500 ":e.verified,"pi-times-circle text-red-500":!e.verified}])},null,2)]),filter:i(({filterModel:e})=>[o[8]||=d(`label`,{for:`verified-filter`,class:`font-bold`},` Verified `,-1),m(B,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,indeterminate:e.value===null,binary:``,inputId:`verified-filter`},null,8,[`modelValue`,`onUpdate:modelValue`,`indeterminate`])]),_:1})]),_:1},8,[`filters`,`value`,`loading`])])]),_:1},8,[`onLoad`]),m(K,{code:h.code,service:[`CustomerService`]},null,8,[`code`])],64)}var un=B($t,[[`render`,ln]]),dn={data(){return{customers:null,filters:{global:{value:null,matchMode:g.CONTAINS},name:{value:null,matchMode:g.STARTS_WITH},"country.name":{value:null,matchMode:g.STARTS_WITH},representative:{value:null,matchMode:g.IN},status:{value:null,matchMode:g.EQUALS},verified:{value:null,matchMode:g.EQUALS}},representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],loading:!0,code:{basic:`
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
...`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>{this.customers=this.getCustomers(e),this.loading=!1})},getCustomers(e){return[...e||[]].map(e=>(e.date=new Date(e.date),e))},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},fn={class:`card`},pn={class:`flex justify-end`},mn={class:`flex items-center gap-2`},hn={class:`flex items-center gap-2`},gn=[`alt`,`src`],_n={class:`flex items-center gap-2`},vn=[`alt`,`src`];function yn(e,o,s,c,h,g){let _=G,y=Z,x=D,S=T,C=Q,w=O,E=F,k=M,A=b,j=v,N=V,P=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...o[2]||=[d(`p`,null,[f(` Data filtering is enabled by defining the `),d(`i`,null,`filters`),f(` model referring to a `),d(`i`,null,`DataTableFilterMeta`),f(` instance and specifying a filter element for a column using the `),d(`i`,null,`filter`),f(` template. This template receives a `),d(`i`,null,`filterModel`),f(` and `),d(`i`,null,`filterCallback`),f(` to build your own UI. `)],-1),d(`p`,null,[f(`The optional global filtering searches the data against a single value that is bound to the `),d(`i`,null,`global`),f(` key of the `),d(`i`,null,`filters`),f(` object. The fields to search against are defined with the `),d(`i`,null,`globalFilterFields`),f(`.`)],-1)]]),_:1},16),m(N,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,fn,[m(j,{filters:h.filters,"onUpdate:filters":o[1]||=e=>h.filters=e,value:h.customers,paginator:``,rows:10,dataKey:`id`,filterDisplay:`row`,loading:h.loading,globalFilterFields:[`name`,`country.name`,`representative.name`,`status`]},{header:i(()=>[d(`div`,pn,[m(S,null,{default:i(()=>[m(y,null,{default:i(()=>[...o[3]||=[d(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),m(x,{modelValue:h.filters.global.value,"onUpdate:modelValue":o[0]||=e=>h.filters.global.value=e,placeholder:`Keyword Search`},null,8,[`modelValue`])]),_:1})])]),empty:i(()=>[...o[4]||=[f(` No customers found. `,-1)]]),loading:i(()=>[...o[5]||=[f(` Loading customers data. Please wait. `,-1)]]),default:i(()=>[m(C,{field:`name`,header:`Name`,style:{"min-width":`12rem`}},{body:i(({data:e})=>[f(t(e.name),1)]),filter:i(({filterModel:e,filterCallback:t})=>[m(x,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,onInput:e=>t(),placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`,`onInput`])]),_:1}),m(C,{header:`Country`,filterField:`country.name`,style:{"min-width":`12rem`}},{body:i(({data:e})=>[d(`div`,mn,[d(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:n(`flag flag-${e.country.code}`),style:{width:`24px`}},null,2),d(`span`,null,t(e.country.name),1)])]),filter:i(({filterModel:e,filterCallback:t})=>[m(x,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,onInput:e=>t(),placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`,`onInput`])]),_:1}),m(C,{header:`Agent`,filterField:`representative`,showFilterMenu:!1,style:{"min-width":`14rem`}},{body:i(({data:e})=>[d(`div`,hn,[d(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,gn),d(`span`,null,t(e.representative.name),1)])]),filter:i(({filterModel:e,filterCallback:n})=>[m(w,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,onChange:e=>n(),options:h.representatives,optionLabel:`name`,placeholder:`Any`,style:{"min-width":`14rem`},maxSelectedLabels:1},{option:i(e=>[d(`div`,_n,[d(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,vn),d(`span`,null,t(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`onChange`,`options`])]),_:1}),m(C,{field:`status`,header:`Status`,showFilterMenu:!1,style:{"min-width":`12rem`}},{body:i(({data:e})=>[m(E,{value:e.status,severity:g.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:i(({filterModel:e,filterCallback:t})=>[m(k,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,onChange:e=>t(),options:h.statuses,placeholder:`Select One`,style:{"min-width":`12rem`},showClear:!0},{option:i(e=>[m(E,{value:e.option,severity:g.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`onChange`,`options`])]),_:1}),m(C,{field:`verified`,header:`Verified`,dataType:`boolean`,style:{"min-width":`6rem`}},{body:i(({data:e})=>[d(`i`,{class:n([`pi`,{"pi-check-circle text-green-500":e.verified,"pi-times-circle text-red-400":!e.verified}])},null,2)]),filter:i(({filterModel:e,filterCallback:t})=>[m(A,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,indeterminate:e.value===null,binary:``,onChange:e=>t()},null,8,[`modelValue`,`onUpdate:modelValue`,`indeterminate`,`onChange`])]),_:1})]),_:1},8,[`filters`,`value`,`loading`])])]),_:1},8,[`onLoad`]),m(P,{code:h.code,service:[`CustomerService`]},null,8,[`code`])],64)}var bn=B(dn,[[`render`,yn]]),xn={data(){return{customers:null,code:{basic:`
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
`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>this.customers=e)}}},Sn={class:`card`};function Cn(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Pagination is enabled by adding `),d(`i`,null,`paginator`),f(` property and defining `),d(`i`,null,`rows`),f(` per page.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Sn,[m(_,{value:s.customers,paginator:``,rows:5,rowsPerPageOptions:[5,10,20,50],tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`name`,header:`Name`,style:{width:`25%`}}),m(g,{field:`country.name`,header:`Country`,style:{width:`25%`}}),m(g,{field:`company`,header:`Company`,style:{width:`25%`}}),m(g,{field:`representative.name`,header:`Representative`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`CustomerService`]},null,8,[`code`])],64)}var wn=B(xn,[[`render`,Cn]]),Tn={data(){return{customers:null,code:{basic:`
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
`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>this.customers=e)}}},En={class:`card`},Dn={class:`flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between`},On={class:`text-color font-medium`},kn={class:`hidden sm:block`},An={class:`block sm:hidden`};function jn(e,n,o,s,c,h){let g=G,_=Q,y=U,b=v,x=V,S=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,[f(`Headless mode on Pagination is enabled by adding using `),d(`i`,null,`paginatorcontainer`),f(`.`)],-1)]]),_:1},16),m(x,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,En,[m(b,{value:c.customers,paginator:``,rows:5,tableStyle:`min-width: 50rem`},{paginatorcontainer:i(({first:e,last:n,page:r,pageCount:i,prevPageCallback:a,nextPageCallback:o,totalRecords:s})=>[d(`div`,Dn,[m(y,{icon:`pi pi-chevron-left`,rounded:``,text:``,onClick:a,disabled:r===0},null,8,[`onClick`,`disabled`]),d(`div`,On,[d(`span`,kn,`Showing `+t(e)+` to `+t(n)+` of `+t(s),1),d(`span`,An,`Page `+t(r+1)+` of `+t(i),1)]),m(y,{icon:`pi pi-chevron-right`,rounded:``,text:``,onClick:o,disabled:r===i-1},null,8,[`onClick`,`disabled`])])]),default:i(()=>[m(_,{field:`name`,header:`Name`,style:{width:`25%`}}),m(_,{field:`country.name`,header:`Country`,style:{width:`25%`}}),m(_,{field:`company`,header:`Company`,style:{width:`25%`}}),m(_,{field:`representative.name`,header:`Representative`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(S,{code:c.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Mn=B(Tn,[[`render`,jn]]),Nn={data(){return{customers:null,code:{basic:`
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
`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>this.customers=e)}}},Pn={class:`card`};function Fn(e,t,n,o,s,c){let h=H,g=G,_=U,y=Q,b=v,x=V,S=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[d(`p`,null,[t[1]||=f(` Paginator UI is customized using the `,-1),t[2]||=d(`i`,null,`paginatorTemplate`,-1),t[3]||=f(` property. Each element can also be customized further with your own UI to replace the default one, refer to the `,-1),m(h,{to:`/paginator`},{default:i(()=>[...t[0]||=[f(`Paginator`,-1)]]),_:1}),t[4]||=f(` component for more information about the advanced customization options. `,-1)])]),_:1},16),m(x,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Pn,[m(b,{value:s.customers,paginator:``,rows:5,rowsPerPageOptions:[5,10,20,50],paginatorTemplate:`RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,currentPageReportTemplate:`{first} to {last} of {totalRecords}`,tableStyle:`min-width: 50rem`},{paginatorstart:i(()=>[m(_,{type:`button`,icon:`pi pi-refresh`,text:``})]),paginatorend:i(()=>[m(_,{type:`button`,icon:`pi pi-download`,text:``})]),default:i(()=>[m(y,{field:`name`,header:`Name`,style:{width:`25%`}}),m(y,{field:`country.name`,header:`Country`,style:{width:`25%`}}),m(y,{field:`company`,header:`Company`,style:{width:`25%`}}),m(y,{field:`representative.name`,header:`Representative`,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(S,{code:s.code,service:[`CustomerService`]},null,8,[`code`])],64)}var In=B(Nn,[[`render`,Fn]]),Ln={data(){return{products:null,docs:[{data:Y(`DataTable`),key:`DataTable`},{data:Y(`Column`),key:`Column`}]}},mounted(){X.getProductsMini().then(e=>this.products=e)}};function Rn(e,t,n,r,s,c){let l=Q,u=v,d=ie;return a(),o(d,{docs:s.docs},{default:i(()=>[m(u,{value:s.products,tableStyle:`min-width: 50rem`},{default:i(()=>[m(l,{field:`code`,header:`Code`}),m(l,{field:`name`,header:`Name`}),m(l,{field:`category`,header:`Category`}),m(l,{field:`quantity`,header:`Quantity`})]),_:1},8,[`value`])]),_:1},8,[`docs`])}var zn=B(Ln,[[`render`,Rn]]),Bn={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:zn},{id:`pt.doc.datatable`,label:`DataTable PT Options`,component:q,data:Y(`DataTable`)},{id:`pt.doc.column`,label:`Column PT Options`,component:q,data:Y(`Column`)},{id:`pt.doc.columngroup`,label:`ColumnGroup PT Options`,component:q,data:Y(`ColumnGroup`)},{id:`pt.doc.row`,label:`Row PT Options`,component:q,data:Y(`Row`)}]}}},Vn={class:`doc-main`};function Hn(e,t,n,r,i,o){let s=W,c=K;return a(),l(u,null,[d(`div`,Vn,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`DataTable Pass Through`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var Un=B(Bn,[[`render`,Hn]]),Wn={data(){return{customers:null,expandedRowGroups:null,code:{basic:`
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
...`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>this.customers=e)},onRowGroupExpand(e){this.$toast.add({severity:`info`,summary:`Row Group Expanded`,detail:`Value: `+e.data,life:3e3})},onRowGroupCollapse(e){this.$toast.add({severity:`success`,summary:`Row Group Collapsed`,detail:`Value: `+e.data,life:3e3})},calculateCustomerTotal(e){let t=0;if(this.customers)for(let n of this.customers)n.representative.name===e&&t++;return t},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},Gn={class:`card`},Kn=[`alt`,`src`],qn={class:`align-middle ml-2 font-bold leading-normal`},Jn={class:`flex items-center gap-2`},Yn={class:`flex justify-end font-bold w-full`};function Xn(e,o,s,c,h,g){let _=G,y=Q,b=F,x=v,S=V,C=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...o[1]||=[d(`p`,null,[f(` When `),d(`i`,null,`expandableRowGroups`),f(` is present in subheader based row grouping, groups can be expanded and collapsed. State of the expansions are controlled using the `),d(`i`,null,`expandedRows`),f(` property and `),d(`i`,null,`rowgroup-expand`),f(` and `),d(`i`,null,`rowgroup-collapse`),f(` events. `)],-1)]]),_:1},16),m(S,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,Gn,[m(x,{expandedRowGroups:h.expandedRowGroups,"onUpdate:expandedRowGroups":o[0]||=e=>h.expandedRowGroups=e,value:h.customers,expandableRowGroups:``,rowGroupMode:`subheader`,groupRowsBy:`representative.name`,sortMode:`single`,sortField:`representative.name`,sortOrder:1,onRowgroupExpand:g.onRowGroupExpand,onRowgroupCollapse:g.onRowGroupCollapse,tableStyle:`min-width: 50rem`},{groupheader:i(e=>[d(`img`,{alt:e.data.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.data.representative.image}`,width:`32`,style:{"vertical-align":`middle`,display:`inline-block`},class:`ml-2`},null,8,Kn),d(`span`,qn,t(e.data.representative.name),1)]),groupfooter:i(e=>[d(`div`,Yn,`Total Customers: `+t(g.calculateCustomerTotal(e.data.representative.name)),1)]),default:i(()=>[m(y,{field:`representative.name`,header:`Representative`}),m(y,{field:`name`,header:`Name`,style:{width:`20%`}}),m(y,{field:`country`,header:`Country`,style:{width:`20%`}},{body:i(e=>[d(`div`,Jn,[d(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:n(`flag flag-${e.data.country.code}`),style:{width:`24px`}},null,2),d(`span`,null,t(e.data.country.name),1)])]),_:1}),m(y,{field:`company`,header:`Company`,style:{width:`20%`}}),m(y,{field:`status`,header:`Status`,style:{width:`20%`}},{body:i(e=>[m(b,{value:e.data.status,severity:g.getSeverity(e.data.status)},null,8,[`value`,`severity`])]),_:1}),m(y,{field:`date`,header:`Date`,style:{width:`20%`}})]),_:1},8,[`expandedRowGroups`,`value`,`onRowgroupExpand`,`onRowgroupCollapse`])])]),_:1},8,[`onLoad`]),m(C,{code:h.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Zn=B(Wn,[[`render`,Xn]]),Qn={data(){return{customers:null,expandedRowGroups:null,code:{basic:`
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
...`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>this.customers=e)},onRowGroupExpand(e){this.$toast.add({severity:`info`,summary:`Row Group Expanded`,detail:`Value: `+e.data,life:3e3})},onRowGroupCollapse(e){this.$toast.add({severity:`success`,summary:`Row Group Collapsed`,detail:`Value: `+e.data,life:3e3})},calculateCustomerTotal(e){let t=0;if(this.customers)for(let n of this.customers)n.representative.name===e&&t++;return t},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},$n={class:`card`},er={class:`flex items-center gap-2`},tr=[`alt`,`src`],nr={class:`flex items-center gap-2`};function rr(e,o,s,c,h,g){let _=G,y=Q,b=F,x=v,S=V,C=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...o[0]||=[d(`p`,null,[f(`When `),d(`i`,null,`rowGroupMode`),f(` is configured to be `),d(`i`,null,`rowspan`),f(`, the grouping column spans multiple rows.`)],-1)]]),_:1},16),m(S,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,$n,[m(x,{value:h.customers,rowGroupMode:`rowspan`,groupRowsBy:`representative.name`,sortMode:`single`,sortField:`representative.name`,sortOrder:1,tableStyle:`min-width: 50rem`},{default:i(()=>[m(y,{header:`#`,headerStyle:`width:3rem`},{body:i(e=>[f(t(e.index+1),1)]),_:1}),m(y,{field:`representative.name`,header:`Representative`,style:{"min-width":`200px`}},{body:i(e=>[d(`div`,er,[d(`img`,{alt:e.data.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.data.representative.image}`,width:`32`,style:{"vertical-align":`middle`}},null,8,tr),d(`span`,null,t(e.data.representative.name),1)])]),_:1}),m(y,{field:`name`,header:`Name`,style:{"min-width":`200px`}}),m(y,{field:`country`,header:`Country`,style:{"min-width":`150px`}},{body:i(e=>[d(`div`,nr,[d(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:n(`flag flag-${e.data.country.code}`),style:{width:`24px`}},null,2),d(`span`,null,t(e.data.country.name),1)])]),_:1}),m(y,{field:`company`,header:`Company`,style:{"min-width":`200px`}}),m(y,{field:`status`,header:`Status`,style:{"min-width":`100px`}},{body:i(e=>[m(b,{value:e.data.status,severity:g.getSeverity(e.data.status)},null,8,[`value`,`severity`])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(C,{code:h.code,service:[`CustomerService`]},null,8,[`code`])],64)}var ir=B(Qn,[[`render`,rr]]),ar={data(){return{customers:null,code:{basic:`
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
...`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>this.customers=e)},calculateCustomerTotal(e){let t=0;if(this.customers)for(let n of this.customers)n.representative.name===e&&t++;return t},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},or={class:`card`},sr={class:`flex items-center gap-2`},cr=[`alt`,`src`],lr={class:`flex items-center gap-2`},ur={class:`flex justify-end font-bold w-full`};function dr(e,o,s,c,h,g){let _=G,y=Q,b=F,x=v,S=V,C=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...o[0]||=[d(`p`,null,[f(` Rows are grouped with the `),d(`i`,null,`groupRowsBy`),f(` property. When `),d(`i`,null,`rowGroupMode`),f(` is set as `),d(`i`,null,`subheader`),f(`, a header and footer can be displayed for each group. The content of a group header is provided with `),d(`i`,null,`groupheader`),f(` and footer with `),d(`i`,null,`groupfooter`),f(` slots. `)],-1)]]),_:1},16),m(S,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,or,[m(x,{value:h.customers,rowGroupMode:`subheader`,groupRowsBy:`representative.name`,sortMode:`single`,sortField:`representative.name`,sortOrder:1,scrollable:``,scrollHeight:`400px`,tableStyle:`min-width: 50rem`},{groupheader:i(e=>[d(`div`,sr,[d(`img`,{alt:e.data.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.data.representative.image}`,width:`32`,style:{"vertical-align":`middle`}},null,8,cr),d(`span`,null,t(e.data.representative.name),1)])]),groupfooter:i(e=>[d(`div`,ur,`Total Customers: `+t(g.calculateCustomerTotal(e.data.representative.name)),1)]),default:i(()=>[m(y,{field:`representative.name`,header:`Representative`}),m(y,{field:`name`,header:`Name`,style:{"min-width":`200px`}}),m(y,{field:`country`,header:`Country`,style:{"min-width":`200px`}},{body:i(e=>[d(`div`,lr,[d(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:n(`flag flag-${e.data.country.code}`),style:{width:`24px`}},null,2),d(`span`,null,t(e.data.country.name),1)])]),_:1}),m(y,{field:`company`,header:`Company`,style:{"min-width":`200px`}}),m(y,{field:`status`,header:`Status`,style:{"min-width":`200px`}},{body:i(e=>[m(b,{value:e.data.status,severity:g.getSeverity(e.data.status)},null,8,[`value`,`severity`])]),_:1}),m(y,{field:`date`,header:`Date`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(C,{code:h.code,service:[`CustomerService`]},null,8,[`code`])],64)}var fr=B(ar,[[`render`,dr]]),pr={data(){return{products:null,selectedProducts:null,metaKey:!0,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},mr={class:`card`};function hr(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[1]||=[d(`p`,null,[f(`Specifying `),d(`i`,null,`selectionMode`),f(` as `),d(`i`,null,`multiple`),f(` on a Column, displays a checkbox inside that column for selection.`)],-1),d(`p`,null,[f(`The header checkbox toggles the selection state of the whole dataset by default, when paginator is enabled you may add `),d(`i`,null,`selectAll`),f(` property and `),d(`i`,null,`select-all-change`),f(` event to only control the selection of visible rows.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,mr,[m(_,{selection:s.selectedProducts,"onUpdate:selection":t[0]||=e=>s.selectedProducts=e,value:s.products,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{selectionMode:`multiple`,headerStyle:`width: 3rem`}),m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var gr=B(pr,[[`render`,hr]]),_r={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},selectRow(e){this.$toast.add({severity:`info`,summary:e.name,detail:e.inventoryStatus+` | $`+e.price,life:3e3})}}},vr={class:`card`};function yr(e,t,n,o,s,c){let f=G,h=Q,g=U,_=v,y=V,b=J;return a(),l(u,null,[m(f,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,`Row selection with an element inside a column is implemented with templating.`,-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,vr,[m(_,{value:s.products,tableStyle:`min-width: 50rem`},{default:i(()=>[m(h,{field:`code`,header:`Code`}),m(h,{field:`name`,header:`Name`}),m(h,{field:`category`,header:`Category`}),m(h,{field:`quantity`,header:`Quantity`}),m(h,{class:`w-24 !text-end`},{body:i(({data:e})=>[m(g,{icon:`pi pi-search`,onClick:t=>c.selectRow(e),severity:`secondary`,rounded:``},null,8,[`onClick`])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var br=B(_r,[[`render`,yr]]),xr={data(){return{products:null,selectedProducts:null,metaKey:!0,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Sr={class:`card`},Cr={class:`flex justify-center items-center mb-6 gap-2`};function wr(e,t,n,o,s,c){let h=G,g=R,_=Q,y=v,b=V,x=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[2]||=[d(`p`,null,[f(` More than one row is selectable by setting `),d(`i`,null,`selectionMode`),f(` to `),d(`i`,null,`multiple`),f(`. By default in multiple selection mode, metaKey press (e.g. `),d(`i`,null,`⌘`),f(`) is not necessary to add to existing selections. When the optional `),d(`i`,null,`metaKeySelection`),f(` is present, behavior is changed in a way that selecting a new row requires meta key to be present. Note that in touch enabled devices, DataTable always ignores metaKey. `)],-1)]]),_:1},16),m(b,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Sr,[d(`div`,Cr,[m(g,{modelValue:s.metaKey,"onUpdate:modelValue":t[0]||=e=>s.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),t[3]||=d(`label`,{for:`input-metakey`},`MetaKey`,-1)]),m(y,{selection:s.selectedProducts,"onUpdate:selection":t[1]||=e=>s.selectedProducts=e,value:s.products,selectionMode:`multiple`,metaKeySelection:s.metaKey,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:i(()=>[m(_,{field:`code`,header:`Code`}),m(_,{field:`name`,header:`Name`}),m(_,{field:`category`,header:`Category`}),m(_,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),m(x,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Tr=B(xr,[[`render`,wr]]),Er={data(){return{products:null,selectedProduct:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Dr={class:`card`};function Or(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[1]||=[d(`p`,null,[f(` Specifying `),d(`i`,null,`selectionMode`),f(` as `),d(`i`,null,`single`),f(` on a Column, displays a radio button inside that column for selection. By default, row clicks also trigger selection, set `),d(`i`,null,`selectionMode`),f(` of DataTable to `),d(`i`,null,`radiobutton`),f(` to only trigger selection using the radio buttons. `)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Dr,[m(_,{selection:s.selectedProduct,"onUpdate:selection":t[0]||=e=>s.selectedProduct=e,value:s.products,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{selectionMode:`single`,headerStyle:`width: 3rem`}),m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var kr=B(Er,[[`render`,Or]]),Ar={data(){return{products:null,selectedProduct:null,metaKey:!0,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},onRowSelect(e){this.$toast.add({severity:`info`,summary:`Product Selected`,detail:`Name: `+e.data.name,life:3e3})},onRowUnselect(e){this.$toast.add({severity:`warn`,summary:`Product Unselected`,detail:`Name: `+e.data.name,life:3e3})}}},jr={class:`card`};function Mr(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[1]||=[d(`p`,null,[f(`DataTable provides `),d(`i`,null,`row-select`),f(` and `),d(`i`,null,`row-unselect`),f(` events to listen selection events.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,jr,[m(_,{selection:s.selectedProduct,"onUpdate:selection":t[0]||=e=>s.selectedProduct=e,value:s.products,selectionMode:`single`,dataKey:`id`,metaKeySelection:!1,onRowSelect:c.onRowSelect,onRowUnselect:c.onRowUnselect,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`}),m(g,{field:`name`,header:`Name`}),m(g,{field:`category`,header:`Category`}),m(g,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`,`onRowSelect`,`onRowUnselect`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Nr=B(Ar,[[`render`,Mr]]),Pr={data(){return{products:null,selectedProduct:null,metaKey:!0,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Fr={class:`card`},Ir={class:`flex justify-center items-center mb-6 gap-2`};function Lr(e,t,n,o,s,c){let h=G,g=R,_=Q,y=v,b=V,x=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[2]||=[d(`p`,null,[f(` Single row selection is enabled by defining `),d(`i`,null,`selectionMode`),f(` as `),d(`i`,null,`single`),f(` along with a value binding using `),d(`i`,null,`selection`),f(` property. When available, it is suggested to provide a unique identifier of a row with `),d(`i`,null,`dataKey`),f(` to optimize performance. `)],-1),d(`p`,null,[f(` By default, metaKey press (e.g. `),d(`i`,null,`⌘`),f(`) is necessary to unselect a row however this can be configured with disabling the `),d(`i`,null,`metaKeySelection`),f(` property. In touch enabled devices this option has no effect and behavior is same as setting it to false. `)],-1)]]),_:1},16),m(b,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Fr,[d(`div`,Ir,[m(g,{modelValue:s.metaKey,"onUpdate:modelValue":t[0]||=e=>s.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),t[3]||=d(`label`,{for:`input-metakey`},`MetaKey`,-1)]),m(y,{selection:s.selectedProduct,"onUpdate:selection":t[1]||=e=>s.selectedProduct=e,value:s.products,selectionMode:`single`,metaKeySelection:s.metaKey,dataKey:`id`,tableStyle:`min-width: 50rem`},{default:i(()=>[m(_,{field:`code`,header:`Code`}),m(_,{field:`name`,header:`Name`}),m(_,{field:`category`,header:`Category`}),m(_,{field:`quantity`,header:`Quantity`})]),_:1},8,[`selection`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),m(x,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Rr=B(Pr,[[`render`,Lr]]),zr={data(){return{customers:null,selectedCustomers:null,filters:null,representatives:[{name:`Amy Elsner`,image:`amyelsner.png`},{name:`Anna Fali`,image:`annafali.png`},{name:`Asiya Javayant`,image:`asiyajavayant.png`},{name:`Bernardo Dominic`,image:`bernardodominic.png`},{name:`Elwin Sharvill`,image:`elwinsharvill.png`},{name:`Ioni Bowcher`,image:`ionibowcher.png`},{name:`Ivan Magalhaes`,image:`ivanmagalhaes.png`},{name:`Onyama Limba`,image:`onyamalimba.png`},{name:`Stephen Shaw`,image:`stephenshaw.png`},{name:`XuXue Feng`,image:`xuxuefeng.png`}],statuses:[`unqualified`,`qualified`,`new`,`negotiation`,`renewal`,`proposal`],code:{basic:`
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
...`}}},created(){this.initFilters()},methods:{loadDemoData(){$.getCustomersLarge().then(e=>{this.customers=this.getCustomers(e)})},formatDate(e){return e.toLocaleDateString(`en-US`,{day:`2-digit`,month:`2-digit`,year:`numeric`})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},clearFilter(){this.initFilters()},initFilters(){this.filters={global:{value:null,matchMode:g.CONTAINS},name:{operator:_.AND,constraints:[{value:null,matchMode:g.STARTS_WITH}]},"country.name":{operator:_.AND,constraints:[{value:null,matchMode:g.STARTS_WITH}]},representative:{value:null,matchMode:g.IN},date:{operator:_.AND,constraints:[{value:null,matchMode:g.DATE_IS}]},balance:{operator:_.AND,constraints:[{value:null,matchMode:g.EQUALS}]},status:{operator:_.OR,constraints:[{value:null,matchMode:g.EQUALS}]},activity:{value:[0,100],matchMode:g.BETWEEN},verified:{value:null,matchMode:g.EQUALS}}},getCustomers(e){return[...e||[]].map(e=>(e.date=new Date(e.date),e))},getSeverity(e){switch(e){case`unqualified`:return`danger`;case`qualified`:return`success`;case`new`:return`info`;case`negotiation`:return`warn`;case`renewal`:return null}}}},Br={class:`card`},Vr={class:`flex justify-between`},Hr={class:`flex items-center gap-2`},Ur={class:`flex items-center gap-2`},Wr=[`alt`,`src`],Gr={class:`flex items-center gap-2`},Kr=[`alt`,`src`],qr={class:`flex items-center justify-between px-2`};function Jr(e,o,s,c,h,g){let _=G,y=U,b=Z,x=D,C=T,w=Q,A=O,j=S,N=E,P=F,I=M,L=k,R=ee,z=v,B=V,H=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...o[4]||=[d(`p`,null,`DataTable with selection, pagination, filtering, sorting and templating.`,-1)]]),_:1},16),m(B,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,Br,[m(z,{filters:h.filters,"onUpdate:filters":o[2]||=e=>h.filters=e,selection:h.selectedCustomers,"onUpdate:selection":o[3]||=e=>h.selectedCustomers=e,value:h.customers,paginator:``,rows:10,dataKey:`id`,filterDisplay:`menu`,globalFilterFields:[`name`,`country.name`,`representative.name`,`balance`,`status`]},{header:i(()=>[d(`div`,Vr,[m(y,{type:`button`,icon:`pi pi-filter-slash`,label:`Clear`,variant:`outlined`,onClick:o[0]||=e=>g.clearFilter()}),m(C,null,{default:i(()=>[m(b,null,{default:i(()=>[...o[5]||=[d(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),m(x,{modelValue:h.filters.global.value,"onUpdate:modelValue":o[1]||=e=>h.filters.global.value=e,placeholder:`Keyword Search`},null,8,[`modelValue`])]),_:1})])]),empty:i(()=>[...o[6]||=[f(` No customers found. `,-1)]]),default:i(()=>[m(w,{selectionMode:`multiple`,headerStyle:`width: 3rem`}),m(w,{field:`name`,header:`Name`,sortable:``,style:{"min-width":`14rem`}},{body:i(({data:e})=>[f(t(e.name),1)]),filter:i(({filterModel:e})=>[m(x,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by name`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(w,{header:`Country`,sortable:``,sortField:`country.name`,filterField:`country.name`,style:{"min-width":`14rem`}},{body:i(({data:e})=>[d(`div`,Hr,[d(`img`,{alt:`flag`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:n(`flag flag-${e.country.code}`),style:{width:`24px`}},null,2),d(`span`,null,t(e.country.name),1)])]),filter:i(({filterModel:e})=>[m(x,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,type:`text`,placeholder:`Search by country`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(w,{header:`Agent`,sortable:``,sortField:`representative.name`,filterField:`representative`,showFilterMatchModes:!1,filterMenuStyle:{width:`14rem`},style:{"min-width":`14rem`}},{body:i(({data:e})=>[d(`div`,Ur,[d(`img`,{alt:e.representative.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.representative.image}`,style:{width:`32px`}},null,8,Wr),d(`span`,null,t(e.representative.name),1)])]),filter:i(({filterModel:e})=>[m(A,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:h.representatives,optionLabel:`name`,placeholder:`Any`},{option:i(e=>[d(`div`,Gr,[d(`img`,{alt:e.option.name,src:`https://primefaces.org/cdn/primevue/images/avatar/${e.option.image}`,style:{width:`32px`}},null,8,Kr),d(`span`,null,t(e.option.name),1)])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),m(w,{field:`date`,header:`Date`,sortable:``,filterField:`date`,dataType:`date`,style:{"min-width":`10rem`}},{body:i(({data:e})=>[f(t(g.formatDate(e.date)),1)]),filter:i(({filterModel:e})=>[m(j,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,dateFormat:`mm/dd/yy`,placeholder:`mm/dd/yyyy`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(w,{field:`balance`,header:`Balance`,sortable:``,filterField:`balance`,dataType:`numeric`,style:{"min-width":`10rem`}},{body:i(({data:e})=>[f(t(g.formatCurrency(e.balance)),1)]),filter:i(({filterModel:e})=>[m(N,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,mode:`currency`,currency:`USD`,locale:`en-US`},null,8,[`modelValue`,`onUpdate:modelValue`])]),_:1}),m(w,{header:`Status`,sortable:``,field:`status`,filterMenuStyle:{width:`14rem`},style:{"min-width":`12rem`}},{body:i(({data:e})=>[m(P,{value:e.status,severity:g.getSeverity(e.status)},null,8,[`value`,`severity`])]),filter:i(({filterModel:e})=>[m(I,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,options:h.statuses,placeholder:`Select One`,showClear:``},{option:i(e=>[m(P,{value:e.option,severity:g.getSeverity(e.option)},null,8,[`value`,`severity`])]),_:1},8,[`modelValue`,`onUpdate:modelValue`,`options`])]),_:1}),m(w,{field:`activity`,header:`Activity`,sortable:``,showFilterMatchModes:!1,style:{"min-width":`12rem`}},{body:i(({data:e})=>[m(L,{value:e.activity,showValue:!1,style:{height:`6px`}},null,8,[`value`])]),filter:i(({filterModel:e})=>[m(R,{modelValue:e.value,"onUpdate:modelValue":t=>e.value=t,range:``,class:`m-4`},null,8,[`modelValue`,`onUpdate:modelValue`]),d(`div`,qr,[d(`span`,null,t(e.value?e.value[0]:0),1),d(`span`,null,t(e.value?e.value[1]:100),1)])]),_:1}),m(w,{headerStyle:`width: 5rem; text-align: center`,bodyStyle:`text-align: center; overflow: visible`},{body:i(()=>[m(y,{type:`button`,icon:`pi pi-cog`,rounded:``})]),_:1})]),_:1},8,[`filters`,`selection`,`value`])])]),_:1},8,[`onLoad`]),m(H,{code:h.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Yr=B(zr,[[`render`,Jr]]),Xr={data(){return{products:null,productDialog:!1,deleteProductDialog:!1,deleteProductsDialog:!1,product:{},selectedProducts:null,filters:{},submitted:!1,statuses:[{label:`INSTOCK`,value:`instock`},{label:`LOWSTOCK`,value:`lowstock`},{label:`OUTOFSTOCK`,value:`outofstock`}],code:{basic:`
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
...`}}},created(){this.initFilters()},methods:{loadDemoData(){X.getProducts().then(e=>this.products=e)},formatCurrency(e){if(e)return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})},openNew(){this.product={},this.submitted=!1,this.productDialog=!0},hideDialog(){this.productDialog=!1,this.submitted=!1},saveProduct(){this.submitted=!0,this.product?.name?.trim()&&(this.product.id?(this.product.inventoryStatus=this.product.inventoryStatus.value?this.product.inventoryStatus.value:this.product.inventoryStatus,this.products[this.findIndexById(this.product.id)]=this.product,this.$toast.add({severity:`success`,summary:`Successful`,detail:`Product Updated`,life:3e3})):(this.product.id=this.createId(),this.product.code=this.createId(),this.product.image=`product-placeholder.svg`,this.product.inventoryStatus=this.product.inventoryStatus?this.product.inventoryStatus.value:`INSTOCK`,this.products.push(this.product),this.$toast.add({severity:`success`,summary:`Successful`,detail:`Product Created`,life:3e3})),this.productDialog=!1,this.product={})},editProduct(e){this.product={...e},this.productDialog=!0},confirmDeleteProduct(e){this.product=e,this.deleteProductDialog=!0},deleteProduct(){this.products=this.products.filter(e=>e.id!==this.product.id),this.deleteProductDialog=!1,this.product={},this.$toast.add({severity:`success`,summary:`Successful`,detail:`Product Deleted`,life:3e3})},findIndexById(e){let t=-1;for(let n=0;n<this.products.length;n++)if(this.products[n].id===e){t=n;break}return t},createId(){let e=``;for(var t=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`,n=0;n<5;n++)e+=t.charAt(Math.floor(Math.random()*t.length));return e},exportCSV(){this.$refs.dt.exportCSV()},confirmDeleteSelected(){this.deleteProductsDialog=!0},deleteSelectedProducts(){this.products=this.products.filter(e=>!this.selectedProducts.includes(e)),this.deleteProductsDialog=!1,this.selectedProducts=null,this.$toast.add({severity:`success`,summary:`Successful`,detail:`Products Deleted`,life:3e3})},initFilters(){this.filters={global:{value:null,matchMode:g.CONTAINS}}},getStatusLabel(e){switch(e){case`INSTOCK`:return`success`;case`LOWSTOCK`:return`warn`;case`OUTOFSTOCK`:return`danger`;default:return null}}}},Zr={class:`card`},Qr={class:`flex flex-wrap gap-2 items-center justify-between`},$r=[`src`,`alt`],ei={class:`flex flex-col gap-6`},ti=[`src`,`alt`],ni={key:0,class:`text-red-500`},ri={class:`grid grid-cols-12 gap-4`},ii={class:`flex items-center gap-2 col-span-6`},ai={class:`flex items-center gap-2 col-span-6`},oi={class:`flex items-center gap-2 col-span-6`},si={class:`flex items-center gap-2 col-span-6`},ci={class:`grid grid-cols-12 gap-4`},li={class:`col-span-6`},ui={class:`col-span-6`},di={class:`flex items-center gap-4`},fi={key:0},pi={class:`flex items-center gap-4`},mi={key:0};function hi(e,n,o,c,h,g){let _=G,y=U,b=w,x=z,S=Z,O=D,k=T,N=Q,P=j,ee=F,L=v,R=V,B=I,H=M,W=A,K=E,q=C,te=J;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...n[17]||=[d(`p`,null,`CRUD implementation example with a Dialog.`,-1)]]),_:1},16),m(R,{onLoad:g.loadDemoData},{default:i(()=>[d(`div`,Zr,[m(x,{class:`mb-6`},{start:i(()=>[m(y,{label:`New`,icon:`pi pi-plus`,class:`mr-2`,onClick:g.openNew},null,8,[`onClick`]),m(y,{label:`Delete`,icon:`pi pi-trash`,severity:`danger`,variant:`outlined`,onClick:g.confirmDeleteSelected,disabled:!h.selectedProducts||!h.selectedProducts.length},null,8,[`onClick`,`disabled`])]),end:i(()=>[m(b,{mode:`basic`,accept:`image/*`,maxFileSize:1e6,label:`Import`,customUpload:``,chooseLabel:`Import`,class:`mr-2`,auto:``,chooseButtonProps:{severity:`secondary`}}),m(y,{label:`Export`,icon:`pi pi-upload`,severity:`secondary`,onClick:n[0]||=e=>g.exportCSV(e)})]),_:1}),m(L,{ref:`dt`,selection:h.selectedProducts,"onUpdate:selection":n[2]||=e=>h.selectedProducts=e,value:h.products,dataKey:`id`,paginator:!0,rows:10,filters:h.filters,paginatorTemplate:`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown`,rowsPerPageOptions:[5,10,25],currentPageReportTemplate:`Showing {first} to {last} of {totalRecords} products`},{header:i(()=>[d(`div`,Qr,[n[19]||=d(`h4`,{class:`m-0`},`Manage Products`,-1),m(k,null,{default:i(()=>[m(S,null,{default:i(()=>[...n[18]||=[d(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),m(O,{modelValue:h.filters.global.value,"onUpdate:modelValue":n[1]||=e=>h.filters.global.value=e,placeholder:`Search...`},null,8,[`modelValue`])]),_:1})])]),default:i(()=>[m(N,{selectionMode:`multiple`,style:{width:`3rem`},exportable:!1}),m(N,{field:`code`,header:`Code`,sortable:``,style:{"min-width":`12rem`}}),m(N,{field:`name`,header:`Name`,sortable:``,style:{"min-width":`16rem`}}),m(N,{header:`Image`},{body:i(e=>[d(`img`,{src:`https://primefaces.org/cdn/primevue/images/product/${e.data.image}`,alt:e.data.image,class:`rounded`,style:{width:`64px`}},null,8,$r)]),_:1}),m(N,{field:`price`,header:`Price`,sortable:``,style:{"min-width":`8rem`}},{body:i(e=>[f(t(g.formatCurrency(e.data.price)),1)]),_:1}),m(N,{field:`category`,header:`Category`,sortable:``,style:{"min-width":`10rem`}}),m(N,{field:`rating`,header:`Reviews`,sortable:``,style:{"min-width":`12rem`}},{body:i(e=>[m(P,{modelValue:e.data.rating,readonly:!0},null,8,[`modelValue`])]),_:1}),m(N,{field:`inventoryStatus`,header:`Status`,sortable:``,style:{"min-width":`12rem`}},{body:i(e=>[m(ee,{value:e.data.inventoryStatus,severity:g.getStatusLabel(e.data.inventoryStatus)},null,8,[`value`,`severity`])]),_:1}),m(N,{exportable:!1,style:{"min-width":`12rem`}},{body:i(e=>[m(y,{icon:`pi pi-pencil`,variant:`outlined`,rounded:``,class:`mr-2`,onClick:t=>g.editProduct(e.data)},null,8,[`onClick`]),m(y,{icon:`pi pi-trash`,variant:`outlined`,rounded:``,severity:`danger`,onClick:t=>g.confirmDeleteProduct(e.data)},null,8,[`onClick`])]),_:1})]),_:1},8,[`selection`,`value`,`filters`])])]),_:1},8,[`onLoad`]),m(q,{visible:h.productDialog,"onUpdate:visible":n[12]||=e=>h.productDialog=e,style:{width:`450px`},header:`Product Details`,modal:!0},{footer:i(()=>[m(y,{label:`Cancel`,icon:`pi pi-times`,text:``,onClick:g.hideDialog},null,8,[`onClick`]),m(y,{label:`Save`,icon:`pi pi-check`,onClick:g.saveProduct},null,8,[`onClick`])]),default:i(()=>[d(`div`,ei,[h.product.image?(a(),l(`img`,{key:0,src:`https://primefaces.org/cdn/primevue/images/product/${h.product.image}`,alt:h.product.image,class:`block m-auto pb-4`},null,8,ti)):s(``,!0),d(`div`,null,[n[20]||=d(`label`,{for:`name`,class:`block font-bold mb-3`},`Name`,-1),m(O,{id:`name`,modelValue:h.product.name,"onUpdate:modelValue":n[3]||=e=>h.product.name=e,modelModifiers:{trim:!0},required:`true`,autofocus:``,invalid:h.submitted&&!h.product.name,fluid:``},null,8,[`modelValue`,`invalid`]),h.submitted&&!h.product.name?(a(),l(`small`,ni,`Name is required.`)):s(``,!0)]),d(`div`,null,[n[21]||=d(`label`,{for:`description`,class:`block font-bold mb-3`},`Description`,-1),m(B,{id:`description`,modelValue:h.product.description,"onUpdate:modelValue":n[4]||=e=>h.product.description=e,required:`true`,rows:`3`,cols:`20`,fluid:``},null,8,[`modelValue`])]),d(`div`,null,[n[22]||=d(`label`,{for:`inventoryStatus`,class:`block font-bold mb-3`},`Inventory Status`,-1),m(H,{id:`inventoryStatus`,modelValue:h.product.inventoryStatus,"onUpdate:modelValue":n[5]||=e=>h.product.inventoryStatus=e,options:h.statuses,optionLabel:`label`,placeholder:`Select a Status`,fluid:``},null,8,[`modelValue`,`options`])]),d(`div`,null,[n[27]||=d(`span`,{class:`block font-bold mb-4`},`Category`,-1),d(`div`,ri,[d(`div`,ii,[m(W,{id:`category1`,modelValue:h.product.category,"onUpdate:modelValue":n[6]||=e=>h.product.category=e,name:`category`,value:`Accessories`},null,8,[`modelValue`]),n[23]||=d(`label`,{for:`category1`},`Accessories`,-1)]),d(`div`,ai,[m(W,{id:`category2`,modelValue:h.product.category,"onUpdate:modelValue":n[7]||=e=>h.product.category=e,name:`category`,value:`Clothing`},null,8,[`modelValue`]),n[24]||=d(`label`,{for:`category2`},`Clothing`,-1)]),d(`div`,oi,[m(W,{id:`category3`,modelValue:h.product.category,"onUpdate:modelValue":n[8]||=e=>h.product.category=e,name:`category`,value:`Electronics`},null,8,[`modelValue`]),n[25]||=d(`label`,{for:`category3`},`Electronics`,-1)]),d(`div`,si,[m(W,{id:`category4`,modelValue:h.product.category,"onUpdate:modelValue":n[9]||=e=>h.product.category=e,name:`category`,value:`Fitness`},null,8,[`modelValue`]),n[26]||=d(`label`,{for:`category4`},`Fitness`,-1)])])]),d(`div`,ci,[d(`div`,li,[n[28]||=d(`label`,{for:`price`,class:`block font-bold mb-3`},`Price`,-1),m(K,{id:`price`,modelValue:h.product.price,"onUpdate:modelValue":n[10]||=e=>h.product.price=e,mode:`currency`,currency:`USD`,locale:`en-US`,fluid:``},null,8,[`modelValue`])]),d(`div`,ui,[n[29]||=d(`label`,{for:`quantity`,class:`block font-bold mb-3`},`Quantity`,-1),m(K,{id:`quantity`,modelValue:h.product.quantity,"onUpdate:modelValue":n[11]||=e=>h.product.quantity=e,integeronly:``,fluid:``},null,8,[`modelValue`])])])])]),_:1},8,[`visible`]),m(q,{visible:h.deleteProductDialog,"onUpdate:visible":n[14]||=e=>h.deleteProductDialog=e,style:{width:`450px`},header:`Confirm`,modal:!0},{footer:i(()=>[m(y,{label:`No`,icon:`pi pi-times`,text:``,onClick:n[13]||=e=>h.deleteProductDialog=!1,severity:`secondary`,variant:`text`}),m(y,{label:`Yes`,icon:`pi pi-check`,onClick:g.deleteProduct,severity:`danger`},null,8,[`onClick`])]),default:i(()=>[d(`div`,di,[n[32]||=d(`i`,{class:`pi pi-exclamation-triangle !text-3xl`},null,-1),h.product?(a(),l(`span`,fi,[n[30]||=f(`Are you sure you want to delete `,-1),d(`b`,null,t(h.product.name),1),n[31]||=f(`?`,-1)])):s(``,!0)])]),_:1},8,[`visible`]),m(q,{visible:h.deleteProductsDialog,"onUpdate:visible":n[16]||=e=>h.deleteProductsDialog=e,style:{width:`450px`},header:`Confirm`,modal:!0},{footer:i(()=>[m(y,{label:`No`,icon:`pi pi-times`,text:``,onClick:n[15]||=e=>h.deleteProductsDialog=!1,severity:`secondary`,variant:`text`}),m(y,{label:`Yes`,icon:`pi pi-check`,text:``,onClick:g.deleteSelectedProducts,severity:`danger`},null,8,[`onClick`])]),default:i(()=>[d(`div`,pi,[n[33]||=d(`i`,{class:`pi pi-exclamation-triangle !text-3xl`},null,-1),h.product?(a(),l(`span`,mi,`Are you sure you want to delete the selected products?`)):s(``,!0)])]),_:1},8,[`visible`]),m(te,{code:h.code,service:[`ProductService`]},null,8,[`code`])],64)}var gi=B(Xr,[[`render`,hi]]),_i={data(){return{customers:null,dialogVisible:!1,code:{basic:`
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
`}}},methods:{onShow(){$.getCustomersMedium().then(e=>{this.customers=e})}}},vi={class:`card flex justify-center`};function yi(e,t,n,o,s,c){let f=G,h=U,g=Q,_=v,y=C,b=J;return a(),l(u,null,[m(f,r(p(e.$attrs)),{default:i(()=>[...t[3]||=[d(`p`,null,` Flex scroll feature makes the scrollable viewport section dynamic instead of a fixed value so that it can grow or shrink relative to the parent size of the table. Click the button below to display a maximizable Dialog where data viewport adjusts itself according to the size changes. `,-1)]]),_:1},16),d(`div`,vi,[m(h,{label:`Show`,icon:`pi pi-external-link`,onClick:t[0]||=e=>s.dialogVisible=!0}),m(y,{visible:s.dialogVisible,"onUpdate:visible":t[2]||=e=>s.dialogVisible=e,header:`Flex Scroll`,style:{width:`75vw`},maximizable:``,modal:``,contentStyle:{height:`300px`},onShow:c.onShow},{footer:i(()=>[m(h,{label:`Ok`,icon:`pi pi-check`,onClick:t[1]||=e=>s.dialogVisible=!1})]),default:i(()=>[m(_,{value:s.customers,scrollable:``,scrollHeight:`flex`,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`name`,header:`Name`}),m(g,{field:`country.name`,header:`Country`}),m(g,{field:`representative.name`,header:`Representative`}),m(g,{field:`company`,header:`Company`})]),_:1},8,[`value`])]),_:1},8,[`visible`,`onShow`])]),m(b,{code:s.code,service:[`CustomerService`]},null,8,[`code`])],64)}var bi=B(_i,[[`render`,yi]]),xi={data(){return{customers:null,balanceFrozen:!1,code:{basic:`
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
`}}},methods:{loadDemoData(){$.getCustomersLarge().then(e=>{this.customers=e})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},Si={class:`card`},Ci={class:`font-bold`};function wi(e,n,o,s,c,h){let g=G,_=L,y=Q,b=v,x=V,S=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[1]||=[d(`p`,null,[f(`A column can be fixed during horizontal scrolling by enabling the `),d(`i`,null,`frozen`),f(` property. The location is defined with the `),d(`i`,null,`alignFrozen`),f(` that can be `),d(`i`,null,`left`),f(` or `),d(`i`,null,`right`),f(`.`)],-1)]]),_:1},16),m(x,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,Si,[m(_,{modelValue:c.balanceFrozen,"onUpdate:modelValue":n[0]||=e=>c.balanceFrozen=e,onIcon:`pi pi-lock`,offIcon:`pi pi-lock-open`,onLabel:`Balance`,offLabel:`Balance`},null,8,[`modelValue`]),m(b,{value:c.customers,scrollable:``,scrollHeight:`400px`,class:`mt-6`},{default:i(()=>[m(y,{field:`name`,header:`Name`,style:{"min-width":`200px`},frozen:``,class:`font-bold`}),m(y,{field:`id`,header:`Id`,style:{"min-width":`100px`}}),m(y,{field:`name`,header:`Name`,style:{"min-width":`200px`}}),m(y,{field:`country.name`,header:`Country`,style:{"min-width":`200px`}}),m(y,{field:`date`,header:`Date`,style:{"min-width":`200px`}}),m(y,{field:`company`,header:`Company`,style:{"min-width":`200px`}}),m(y,{field:`status`,header:`Status`,style:{"min-width":`200px`}}),m(y,{field:`activity`,header:`Activity`,style:{"min-width":`200px`}}),m(y,{field:`representative.name`,header:`Representative`,style:{"min-width":`200px`}}),m(y,{field:`balance`,header:`Balance`,style:{"min-width":`200px`},alignFrozen:`right`,frozen:c.balanceFrozen},{body:i(({data:e})=>[d(`span`,Ci,t(h.formatCurrency(e.balance)),1)]),_:1},8,[`frozen`])]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(S,{code:c.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Ti=B(xi,[[`render`,wi]]),Ei={data(){return{customers:null,lockedCustomers:[{id:5135,name:`Geraldine Bisset`,country:{name:`France`,code:`fr`},company:`Bisset Group`,status:`proposal`,date:`2019-05-05`,activity:0,representative:{name:`Amy Elsner`,image:`amyelsner.png`}}],code:{basic:`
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
`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>{this.customers=e})},toggleLock(e,t,n){t?(this.lockedCustomers=this.lockedCustomers.filter((e,t)=>t!==n),this.customers.push(e)):(this.customers=this.customers.filter((e,t)=>t!==n),this.lockedCustomers.push(e)),this.customers.sort((e,t)=>e.id<t.id?-1:1)}}},Di={class:`card`};function Oi(e,t,n,o,s,c){let h=G,g=Q,_=U,y=v,b=V,x=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Rows can be fixed during scrolling by enabling the `),d(`i`,null,`frozenValue`),f(` property.`)],-1)]]),_:1},16),m(b,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Di,[m(y,{value:s.customers,frozenValue:s.lockedCustomers,scrollable:``,scrollHeight:`400px`,pt:{table:{style:`min-width: 50rem`},bodyrow:({props:e})=>({class:[{"font-bold":e.frozenRow}]})}},{default:i(()=>[m(g,{field:`name`,header:`Name`}),m(g,{field:`country.name`,header:`Country`}),m(g,{field:`representative.name`,header:`Representative`}),m(g,{field:`status`,header:`Status`}),m(g,{style:{flex:`0 0 4rem`}},{body:i(({data:e,frozenRow:t,index:n})=>[m(_,{type:`button`,icon:t?`pi pi-lock-open`:`pi pi-lock`,disabled:!t&&s.lockedCustomers.length>=2,text:``,size:`small`,onClick:r=>c.toggleLock(e,t,n)},null,8,[`icon`,`disabled`,`onClick`])]),_:1})]),_:1},8,[`value`,`frozenValue`,`pt`])])]),_:1},8,[`onLoad`]),m(x,{code:s.code,service:[`CustomerService`]},null,8,[`code`])],64)}var ki=B(Ei,[[`render`,Oi]]),Ai={data(){return{customers:null,code:{basic:`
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
`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>{this.customers=e})},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},ji={class:`card`};function Mi(e,n,o,s,c,h){let g=G,_=Q,y=v,b=V,x=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,`Horizontal scrollbar is displayed when table width exceeds the parent width.`,-1)]]),_:1},16),m(b,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,ji,[m(y,{value:c.customers,scrollable:``,scrollHeight:`400px`},{default:i(()=>[m(_,{field:`id`,header:`Id`,footer:`Id`,style:{"min-width":`100px`}}),m(_,{field:`name`,header:`Name`,footer:`Name`,style:{"min-width":`200px`}}),m(_,{field:`country.name`,header:`Country`,footer:`Country`,style:{"min-width":`200px`}}),m(_,{field:`date`,header:`Date`,footer:`Date`,style:{"min-width":`200px`}}),m(_,{field:`balance`,header:`Balance`,footer:`Balance`,style:{"min-width":`200px`}},{body:i(({data:e})=>[f(t(h.formatCurrency(e.balance)),1)]),_:1}),m(_,{field:`company`,header:`Company`,footer:`Company`,style:{"min-width":`200px`}}),m(_,{field:`status`,header:`Status`,footer:`Status`,style:{"min-width":`200px`}}),m(_,{field:`activity`,header:`Activity`,footer:`Activity`,style:{"min-width":`200px`}}),m(_,{field:`representative.name`,header:`Representative`,footer:`Representative`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(x,{code:c.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Ni=B(Ai,[[`render`,Mi]]),Pi={data(){return{customers:null,code:{basic:`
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
`}}},methods:{loadDemoData(){$.getCustomersMedium().then(e=>{this.customers=e})}}},Fi={class:`card`};function Ii(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Adding `),d(`i`,null,`scrollable`),f(` property along with a `),d(`i`,null,`scrollHeight`),f(` for the data viewport enables vertical scrolling with fixed headers.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Fi,[m(_,{value:s.customers,scrollable:``,scrollHeight:`400px`,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`name`,header:`Name`}),m(g,{field:`country.name`,header:`Country`}),m(g,{field:`representative.name`,header:`Representative`}),m(g,{field:`company`,header:`Company`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`CustomerService`]},null,8,[`code`])],64)}var Li=B(Pi,[[`render`,Ii]]),Ri={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},zi={class:`card`};function Bi(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Multiple columns can be sorted by defining `),d(`i`,null,`sortMode`),f(` as `),d(`i`,null,`multiple`),f(`. This mode requires metaKey (e.g. `),d(`i`,null,`⌘`),f(`) to be pressed when clicking a header.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,zi,[m(_,{value:s.products,sortMode:`multiple`,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`,sortable:``,style:{width:`25%`}}),m(g,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}}),m(g,{field:`category`,header:`Category`,sortable:``,style:{width:`25%`}}),m(g,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Vi=B(Ri,[[`render`,Bi]]),Hi={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)},formatCurrency(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})}}},Ui={class:`card`};function Wi(e,n,o,s,c,h){let g=G,_=Q,y=v,b=V,x=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...n[0]||=[d(`p`,null,[f(` Defining a default `),d(`i`,null,`sortField`),f(` and `),d(`i`,null,`sortOrder`),f(` displays data as sorted initially in single column sorting. In `),d(`i`,null,`multiple`),f(` sort mode, `),d(`i`,null,`multiSortMeta`),f(` should be used instead by providing an array of `),d(`i`,null,`DataTableSortMeta`),f(` objects. `)],-1)]]),_:1},16),m(b,{onLoad:h.loadDemoData},{default:i(()=>[d(`div`,Ui,[m(y,{value:c.products,sortField:`price`,sortOrder:-1,tableStyle:`min-width: 50rem`},{default:i(()=>[m(_,{field:`code`,header:`Code`,sortable:``,style:{width:`20%`}}),m(_,{field:`name`,header:`Name`,sortable:``,style:{width:`20%`}}),m(_,{field:`price`,header:`Price`,sortable:!0},{body:i(e=>[f(t(h.formatCurrency(e.data.price)),1)]),_:1}),m(_,{field:`category`,header:`Category`,sortable:``,style:{width:`20%`}}),m(_,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`20%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(x,{code:c.code,service:[`ProductService`]},null,8,[`code`])],64)}var Gi=B(Hi,[[`render`,Wi]]),Ki={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},qi={class:`card`};function Ji(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`When `),d(`i`,null,`removableSort`),f(` is present, the third click removes the sorting from the column.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,qi,[m(_,{value:s.products,removableSort:``,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`,sortable:``,style:{width:`25%`}}),m(g,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}}),m(g,{field:`category`,header:`Category`,sortable:``,style:{width:`25%`}}),m(g,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var Yi=B(Ki,[[`render`,Ji]]),Xi={data(){return{products:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){X.getProductsMini().then(e=>this.products=e)}}},Zi={class:`card`};function Qi(e,t,n,o,s,c){let h=G,g=Q,_=v,y=V,b=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Sorting on a column is enabled by adding the `),d(`i`,null,`sortable`),f(` property.`)],-1)]]),_:1},16),m(y,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,Zi,[m(_,{value:s.products,tableStyle:`min-width: 50rem`},{default:i(()=>[m(g,{field:`code`,header:`Code`,sortable:``,style:{width:`25%`}}),m(g,{field:`name`,header:`Name`,sortable:``,style:{width:`25%`}}),m(g,{field:`category`,header:`Category`,sortable:``,style:{width:`25%`}}),m(g,{field:`quantity`,header:`Quantity`,sortable:``,style:{width:`25%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(b,{code:s.code,service:[`ProductService`]},null,8,[`code`])],64)}var $i=B(Xi,[[`render`,Qi]]),ea={};function ta(e,t){let n=G;return a(),o(n,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(` Visit `),d(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),f(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var na=B(ea,[[`render`,ta]]),ra={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:q,data:ne(`DataTable`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:q,data:re(`DataTable`)},{id:`theming.preset`,label:`Built-in Presets`,component:ae,data:`datatable`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:na}]}]}}},ia={class:`doc-main`};function aa(e,t,n,r,i,o){let s=W,c=K;return a(),l(u,null,[d(`div`,ia,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`DataTable Theming`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var oa=B(ra,[[`render`,aa]]),sa={brands:[`Vapid`,`Carson`,`Kitano`,`Dabver`,`Ibex`,`Morello`,`Akira`,`Titan`,`Dover`,`Norma`],colors:[`Black`,`White`,`Red`,`Blue`,`Silver`,`Green`,`Yellow`],generateCar(e){return{id:e,vin:this.generateVin(),brand:this.generateBrand(),color:this.generateColor(),year:this.generateYear()}},generateVin(){let e=``;for(let t=0;t<5;t++)e+=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(Math.floor(Math.random()*62));return e},generateBrand(){return this.brands[Math.floor(Math.random()*10)]},generateColor(){return this.colors[Math.floor(Math.random()*7)]},generateYear(){return 2e3+Math.floor(Math.random()*19)}},ca={data(){return{cars:null,virtualCars:Array.from({length:1e5}),lazyLoading:!1,loadLazyTimeout:null,code:{basic:`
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
}`}}},methods:{loadDemoData(){this.cars=Array.from({length:1e5}).map((e,t)=>sa.generateCar(t+1))},loadCarsLazy(e){!this.lazyLoading&&(this.lazyLoading=!0),this.loadLazyTimeout&&clearTimeout(this.loadLazyTimeout),this.loadLazyTimeout=setTimeout(()=>{let t=[...this.virtualCars],{first:n,last:r}=e,i=this.cars.slice(n,r);Array.prototype.splice.apply(t,[n,r-n,...i]),this.virtualCars=t,this.lazyLoading=!1},Math.random()*1e3+250)}}},la={class:`card`},ua={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},da={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},fa={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},pa={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}},ma={class:`flex items-center`,style:{height:`17px`,"flex-grow":`1`,overflow:`hidden`}};function ha(e,t,n,o,s,c){let h=G,g=P,_=Q,y=v,b=V,x=J;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`When lazy loading is enabled via the `),d(`i`,null,`virtualScrollerOptions`),f(`, data is fetched on demand during scrolling instead of preload.`)],-1),d(`p`,null,[f(`In sample below, an in-memory list and timeout is used to mimic fetching from a remote datasource. The `),d(`i`,null,`virtualCars`),f(` is an empty array that is populated on scroll.`)],-1)]]),_:1},16),m(b,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,la,[m(y,{value:s.virtualCars,scrollable:``,scrollHeight:`400px`,virtualScrollerOptions:{lazy:!0,onLazyLoad:c.loadCarsLazy,itemSize:44,delay:200,showLoader:!0,loading:s.lazyLoading,numToleratedItems:10},tableStyle:`min-width: 50rem`},{default:i(()=>[m(_,{field:`id`,header:`Id`,style:{width:`20%`,height:`44px`}},{loading:i(()=>[d(`div`,ua,[m(g,{width:`60%`,height:`1rem`})])]),_:1}),m(_,{field:`vin`,header:`Vin`,style:{width:`20%`,height:`44px`}},{loading:i(()=>[d(`div`,da,[m(g,{width:`40%`,height:`1rem`})])]),_:1}),m(_,{field:`year`,header:`Year`,style:{width:`20%`,height:`44px`}},{loading:i(()=>[d(`div`,fa,[m(g,{width:`30%`,height:`1rem`})])]),_:1}),m(_,{field:`brand`,header:`Brand`,style:{width:`20%`,height:`44px`}},{loading:i(()=>[d(`div`,pa,[m(g,{width:`40%`,height:`1rem`})])]),_:1}),m(_,{field:`color`,header:`Color`,style:{width:`20%`,height:`44px`}},{loading:i(()=>[d(`div`,ma,[m(g,{width:`60%`,height:`1rem`})])]),_:1})]),_:1},8,[`value`,`virtualScrollerOptions`])])]),_:1},8,[`onLoad`]),m(x,{code:s.code,service:[`CarService`]},null,8,[`code`])],64)}var ga=B(ca,[[`render`,ha]]),_a={data(){return{cars:null,code:{basic:`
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
}`}}},methods:{loadDemoData(){this.cars=Array.from({length:1e5}).map((e,t)=>sa.generateCar(t+1))}}},va={class:`card`};function ya(e,t,n,o,s,c){let h=H,g=G,_=Q,y=v,b=V,x=J;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[d(`p`,null,[t[1]||=f(` Virtual Scrolling is an efficient way to render large amount data. Usage is similar to regular scrolling with the addition of `,-1),t[2]||=d(`i`,null,`virtualScrollerOptions`,-1),t[3]||=f(` property to define a fixed `,-1),t[4]||=d(`i`,null,`itemSize`,-1),t[5]||=f(`. Internally, `,-1),m(h,{to:`/virtualscroller`},{default:i(()=>[...t[0]||=[f(`VirtualScroller`,-1)]]),_:1}),t[6]||=f(` component is utilized so refer to the API of VirtualScroller for more information about the available options. `,-1)]),t[7]||=d(`p`,null,[f(`In this example, `),d(`strong`,null,`100000`),f(` preloaded records are rendered by the Table.`)],-1)]),_:1},16),m(b,{onLoad:c.loadDemoData},{default:i(()=>[d(`div`,va,[m(y,{value:s.cars,scrollable:``,scrollHeight:`400px`,virtualScrollerOptions:{itemSize:44},tableStyle:`min-width: 50rem`},{default:i(()=>[m(_,{field:`id`,header:`Id`,style:{width:`20%`,height:`44px`}}),m(_,{field:`vin`,header:`Vin`,style:{width:`20%`,height:`44px`}}),m(_,{field:`year`,header:`Year`,style:{width:`20%`,height:`44px`}}),m(_,{field:`brand`,header:`Brand`,style:{width:`20%`,height:`44px`}}),m(_,{field:`color`,header:`Color`,style:{width:`20%`,height:`44px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),m(x,{code:s.code,service:[`CarService`]},null,8,[`code`])],64)}var ba=B(_a,[[`render`,ya]]),xa={data(){return{docs:[{id:`import`,label:`Import`,component:qe},{id:`basic`,label:`Basic`,component:me},{id:`dynamic_columns`,label:`Dynamic Columns`,component:Fe},{id:`template`,label:`Template`,component:It},{id:`size`,label:`Size`,component:_t},{id:`gridlines`,label:`Grid Lines`,component:We},{id:`striped`,label:`Striped Rows`,component:At},{id:`conditional_style`,label:`Conditional Style`,component:De},{id:`loading`,label:`Loading`,children:[{id:`loading_mask`,label:`Mask`,component:Ze},{id:`loading_skeleton`,label:`Skeleton`,component:tt}]},{id:`pagination`,label:`Pagination`,children:[{id:`paginator_basic`,label:`Basic`,component:wn},{id:`paginator_template`,label:`Template`,component:In},{id:`paginator_headless`,label:`Headless`,component:Mn}]},{id:`sort`,label:`Sort`,children:[{id:`single_sort`,label:`Single Column`,component:$i},{id:`multiple_sort`,label:`Multiple Columns`,component:Vi},{id:`pre_sort`,label:`Presort`,component:Gi},{id:`removable_sort`,label:`Removable`,component:Yi}]},{id:`filter`,label:`Filter`,children:[{id:`basic_filter`,label:`Basic`,component:bn},{id:`advanced_filter`,label:`Advanced`,component:un}]},{id:`row_selection`,label:`Row Selection`,children:[{id:`single_row_selection`,label:`Single`,component:Rr},{id:`multiple_rows_selection`,label:`Multiple`,component:Tr},{id:`radiobutton_row_selection`,label:`RadioButton`,component:kr},{id:`checkbox_row_selection`,label:`Checkbox`,component:gr},{id:`column_row_selection`,label:`Column`,component:br},{id:`row_selection_events`,label:`Events`,component:Nr}]},{id:`row_expansion`,label:`Row Expansion`,component:ft},{id:`edit`,label:`Edit`,children:[{id:`cell_edit`,label:`Cell`,component:Jt},{id:`row_edit`,label:`Row`,component:Qt}]},{id:`scroll`,label:`Scroll`,children:[{id:`vertical_scroll`,label:`Vertical`,component:Li},{id:`flex_scroll`,label:`Flexible`,component:bi},{id:`horizontal_scroll`,label:`Horizontal`,component:Ni},{id:`frozen_rows`,label:`Frozen Rows`,component:ki},{id:`frozen_columns`,label:`Frozen Columns`,component:Ti}]},{id:`virtualscroll`,label:`Virtual Scroll`,children:[{id:`preload_virtualscroll`,label:`Preload`,component:ba},{id:`lazy_virtualscroll`,label:`Lazy`,component:ga}]},{id:`column_group`,label:`Column Group`,component:ve},{id:`row_group`,label:`Row Group`,children:[{id:`rowgroup_subheader`,label:`Subheader`,component:fr},{id:`rowgroup_expandable`,label:`Expandable`,component:Zn},{id:`rowgroup_rowspan`,label:`RowSpan`,component:ir}]},{id:`column_resize`,label:`Column Resize`,children:[{id:`resize_fitmode`,label:`Fit Mode`,component:Wt},{id:`resize_expandmode`,label:`Expand Mode`,component:Bt}]},{id:`reorder`,label:`Reorder`,component:at},{id:`column_toggle`,label:`Column Toggle`,component:Ce},{id:`export`,label:`Export`,component:Be},{id:`contextmenu`,label:`Context Menu`,component:je},{id:`stateful`,label:`Stateful`,component:Et},{id:`samples`,label:`Samples`,children:[{id:`customers`,label:`Customers`,component:Yr},{id:`dtproducts`,label:`Products`,component:gi}]},{id:`accessibility`,label:`Accessibility`,component:ue}],ptComponent:Un,themingDoc:oa}}};function Sa(e,t,n,r,i,s){let c=te;return a(),o(c,{title:`Vue Table Component`,header:`DataTable`,description:`DataTable displays data in tabular format.`,componentDocs:i.docs,apiDocs:[`DataTable`,`Column`,`ColumnGroup`,`Row`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ca=B(xa,[[`render`,Sa]]);export{Ca as default};