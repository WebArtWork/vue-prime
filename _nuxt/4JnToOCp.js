//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,dr as l,g as u,h as d,jr as f,lr as p,nr as m,t as h,yr as g}from"#entry";import{n as _,r as v,t as y}from"./B8afjFUy.js";import{t as b}from"./Cp0h2QEr.js";import{t as x}from"./D36CC0Dy.js";import{n as S}from"./BcI9fDTK.js";import{t as C}from"./DOkw7HVA.js";import{t as ee}from"./CJ-74ANM.js";import{t as w}from"./DFwN1CZT.js";import{t as T}from"./D8n9uTMG.js";import{t as te}from"./DNhZyKK3.js";import{t as E}from"./CXb2Ka0N.js";import{t as D}from"./CedwN2Mo.js";import{t as O}from"./Czugk6LB.js";import{r as k,t as A}from"./CX0eGGVu.js";import{n as j,r as M,t as N}from"./BVho7Rb6.js";import{t as P}from"./DPxNq1LU.js";import{t as F}from"./B8NSOK2_.js";import{t as I}from"./Bbl6VKL8.js";import{t as L}from"./D16u7m1l.js";var R={};function z(e,r){return p(),o(v,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:g(()=>[r[3]||=t(`h3`,null,`Screen Reader`,-1),r[4]||=t(`p`,null,[n(` DataTable uses a `),t(`i`,null,`treegrid`),n(` element whose attributes can be extended with the `),t(`i`,null,`tableProps`),n(` option. This property allows passing aria roles and attributes like `),t(`i`,null,`aria-label`),n(` and `),t(`i`,null,`aria-describedby`),n(` to define the table for readers. Default role of the table is `),t(`i`,null,`table`),n(`. Header, body and footer elements use `),t(`i`,null,`rowgroup`),n(`, rows use `),t(`i`,null,`row`),n(` role, header cells have `),t(`i`,null,`columnheader`),n(` and body cells use `),t(`i`,null,`cell`),n(` roles. Sortable headers utilizer `),t(`i`,null,`aria-sort`),n(` attribute either set to "ascending" or "descending". `)],-1),r[5]||=t(`p`,null,[n(`Row elements manage `),t(`i`,null,`aria-expanded`),n(` for state along with `),t(`i`,null,`aria-posinset`),n(`, `),t(`i`,null,`aria-setsize`),n(` and `),t(`i`,null,`aria-level`),n(` attribute to define the hierachy.`)],-1),r[6]||=t(`p`,null,[n(`When selection is enabled, `),t(`i`,null,`aria-selected`),n(` is set to true on a row. In checkbox mode, TreeTable component uses a hidden native checkbox element.`)],-1),r[7]||=t(`p`,null,`Editable cells use custom templating so you need to manage aria roles and attributes manually if required.`,-1),t(`p`,null,[r[1]||=n(`Paginator is a standalone component used inside the DataTable, refer to the `,-1),s(d,{to:`/paginator`},{default:g(()=>[...r[0]||=[n(`paginator`,-1)]]),_:1}),r[2]||=n(` for more information about the accessibility features.`,-1)]),r[8]||=t(`h3`,null,`Sortable Headers Keyboard Support`,-1),r[9]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves through the headers.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Sorts the column.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Sorts the column.`)])])])],-1),r[10]||=t(`h3`,null,`Keyboard Support`,-1),r[11]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,` Moves focus to the first selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the next focusable element in the page tab sequence. `)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`tab`)]),t(`td`,null,` Moves focus to the last selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the previous focusable element in the page tab sequence. `)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Selects the focused treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Selects the focused treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Moves focus to the next treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Moves focus to the previous treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`If node is closed, opens the node otherwise moves focus to the first child node.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`If node is open, closes the node otherwise moves focus to the parent node.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Moves focus to the first same-level node.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Moves focus to the last same-level node.`)])])])],-1)]),_:1},16)}var B=c(R,[[`render`,z]]),V={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},H={class:`card`};function U(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`TreeTable requires a collection of `),t(`i`,null,`TreeNode`),n(` instances as a `),t(`i`,null,`value`),n(` and `),t(`i`,null,`Column`),n(` components as children for the representation. The column with the element to toggle a node should have `),t(`i`,null,`expander`),n(` enabled.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,H,[s(x,{value:d.nodes,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var W=c(V,[[`render`,U]]),G={data(){return{nodes:null,selectedColumns:null,columns:null,code:{basic:`
<TreeTable :value="nodes" tableStyle="min-width: 50rem">
    <template #header>
        <div style="text-align:left">
            <MultiSelect :modelValue="selectedColumns" @update:modelValue="onToggle" :options="columns" optionLabel="header" class="w-full sm:w-64" display="chip"/>
        </div>
    </template>
    <Column field="name" header="Name" :expander="true"></Column>
    <Column v-for="col of selectedColumns" :field="col.field" :header="col.header" :key="col.field"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <template #header>
                <div style="text-align:left">
                    <MultiSelect :modelValue="selectedColumns" @update:modelValue="onToggle" :options="columns" optionLabel="header" class="w-full sm:w-64" display="chip"/>
                </div>
            </template>
            <Column field="name" header="Name" :expander="true"></Column>
            <Column v-for="col of selectedColumns" :field="col.field" :header="col.header" :key="col.field"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedColumns: null,
            columns: null,
        }
    },
    created() {
        this.columns = [
            { field: 'size', header: 'Size' },
            { field: 'type', header: 'Type' }
        ];

        this.selectedColumns = this.columns;
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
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
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <template #header>
                <div style="text-align:left">
                    <MultiSelect :modelValue="selectedColumns" @update:modelValue="onToggle" :options="columns" optionLabel="header" class="w-full sm:w-64" display="chip"/>
                </div>
            </template>
            <Column field="name" header="Name" :expander="true"></Column>
            <Column v-for="col of selectedColumns" :field="col.field" :header="col.header" :key="col.field"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const columns = ref([
    {field: 'size', header: 'Size'},
    {field: 'type', header: 'Type'}
]);
const nodes = ref();
const selectedColumns = ref(columns.value);
const onToggle = (val) => {
    selectedColumns.value = columns.value.filter(col => val.includes(col));
};
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},created(){this.columns=[{field:`size`,header:`Size`},{field:`type`,header:`Type`}],this.selectedColumns=this.columns},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)},onToggle(e){this.selectedColumns=this.columns.filter(t=>e.includes(t))}}},K={class:`card`},q={style:{"text-align":`left`}};function J(n,r,c,d,m,h){return p(),e(a,null,[s(v,f(i(n.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,`Column visibility based on a condition can be implemented with dynamic columns, in this sample a MultiSelect is used to manage the visible columns.`,-1)]]),_:1},16),s(u,{onLoad:h.loadDemoData},{default:g(()=>[t(`div`,K,[s(x,{value:m.nodes,tableStyle:`min-width: 50rem`},{header:g(()=>[t(`div`,q,[s(ee,{modelValue:m.selectedColumns,"onUpdate:modelValue":h.onToggle,options:m.columns,optionLabel:`header`,class:`w-full sm:w-64`,display:`chip`},null,8,[`modelValue`,`onUpdate:modelValue`,`options`])])]),default:g(()=>[s(S,{field:`name`,header:`Name`,expander:!0}),(p(!0),e(a,null,l(m.selectedColumns,e=>(p(),o(S,{key:e.field,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:m.code,service:[`NodeService`]},null,8,[`code`])],64)}var Y=c(G,[[`render`,J]]),X={data(){return{nodes:null,selectedNode:null,menuModel:[{label:`View`,icon:`pi pi-fw pi-search`,command:()=>this.viewNode(this.selectedNode)},{label:`Delete`,icon:`pi pi-fw pi-times`,command:()=>this.deleteNode(this.selectedNode)}],code:{basic:`
<ContextMenu ref="cm" :model="menuModel" @hide="selectedNode = null" />
<TreeTable v-model:contextMenuSelection="selectedNode" :value="nodes" contextMenu @row-contextmenu="onRowContextMenu" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <ContextMenu ref="cm" :model="menuModel" @hide="selectedNode = null" />
        <TreeTable v-model:contextMenuSelection="selectedNode" :value="nodes" contextMenu @row-contextmenu="onRowContextMenu" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
        <Toast />
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedNode: null,
            menuModel: [
                { label: 'View', icon: 'pi pi-fw pi-search', command: () => this.viewNode(this.selectedNode) },
                { label: 'Delete', icon: 'pi pi-fw pi-times', command: () => this.deleteNode(this.selectedNode) }
            ]
        }
    },
    methods: {
        onRowContextMenu(event) {
            this.$refs.cm.show(event.originalEvent);
        },
        viewNode(node) {
            this.$toast.add({ severity: 'info', summary: 'Node Selected', detail: node.data.name, life: 3000 });
        },
        deleteNode(node) {
            this.nodes = this.filterNodes(this.nodes, node.key);
            this.$toast.add({ severity: 'error', summary: 'Node Deleted', detail: node.data.name, life: 3000 });
            this.selectedNode = null;
        },
        filterNodes(nodes, keyToRemove) {
            return nodes
                .map((node) => {
                    if (node.key === keyToRemove) {
                        return null;
                    }

                    if (node.children) {
                        const filteredChildren = this.filterNodes(node.children, keyToRemove);

                        return { ...node, children: filteredChildren };
                    }

                    return node;
                })
                .filter((node) => node !== null);
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <ContextMenu ref="cm" :model="menuModel" @hide="selectedNode = null" />
        <TreeTable v-model:contextMenuSelection="selectedNode" :value="nodes" contextMenu @row-contextmenu="onRowContextMenu" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
        <Toast />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const cm = ref();
const toast = useToast();
const nodes = ref();
const selectedNode = ref();
const menuModel = ref(
    [
        { label: 'View', icon: 'pi pi-fw pi-search', command: () => this.viewNode(this.selectedNode) },
        { label: 'Delete', icon: 'pi pi-fw pi-times', command: () => this.deleteNode(this.selectedNode) }
    ]
);

const onRowContextMenu = (event) => {
    cm.value.show(event.originalEvent);
};

const viewNode = (product) => {
    toast.add({severity: 'info', summary: 'Node Selected', detail: node.data.name, life: 3000});
};

const deleteProduct = (node) => {
    nodes.value = filterNodes(nodes.value, node.key);
    toast.add({severity: 'error', summary: 'Node Deleted', detail: node.data.name, life: 3000});
    selectedProduct.value = null;
};

const filterNodes = (nodeList, keyToRemove) => {
    return nodes
        .map((node) => {
            if (node.key === keyToRemove) {
                return null;
            }

            if (node.children) {
                const filteredChildren = filterNodes(node.children, keyToRemove);

                return { ...node, children: filteredChildren };
            }

            return node;
        })
        .filter((node) => node !== null);
}
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)},onRowContextMenu(e){this.$refs.cm.show(e.originalEvent)},viewNode(e){this.$toast.add({severity:`info`,summary:`Node Selected`,detail:e.data.name,life:3e3})},deleteNode(e){this.nodes=this.filterNodes(this.nodes,e.key),this.$toast.add({severity:`error`,summary:`Node Deleted`,detail:e.data.name,life:3e3}),this.selectedNode=null},filterNodes(e,t){return e.map(e=>{if(e.key===t)return null;if(e.children){let n=this.filterNodes(e.children,t);return{...e,children:n}}return e}).filter(e=>e!==null)}}},Z={class:`card`};function Q(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[2]||=[t(`p`,null,[n(` TreeTable has exclusive integration with ContextMenu using the `),t(`i`,null,`contextMenu`),n(` event to open a menu on right click along with `),t(`i`,null,`contextMenuSelection`),n(` property and `),t(`i`,null,`row-contextmenu`),n(` event to control the selection via the menu. `)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Z,[s(w,{ref:`cm`,model:d.menuModel,onHide:o[0]||=e=>d.selectedNode=null},null,8,[`model`]),s(x,{contextMenuSelection:d.selectedNode,"onUpdate:contextMenuSelection":o[1]||=e=>d.selectedNode=e,value:d.nodes,contextMenu:``,onRowContextmenu:m.onRowContextMenu,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`contextMenuSelection`,`value`,`onRowContextmenu`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var ne=c(X,[[`render`,Q]]),re={data(){return{nodes:null,expandedKeys:{},code:{basic:`
<Button @click="toggleApplications" label="Toggle Applications" />
<TreeTable v-model:expandedKeys="expandedKeys" :value="nodes" class="mt-6" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <Button @click="toggleApplications" label="Toggle Applications" />
        <TreeTable v-model:expandedKeys="expandedKeys" :value="nodes" class="mt-6" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            expandedKeys: {}
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    },
    methods: {
        toggleApplications() {
            let _expandedKeys = { ...this.expandedKeys };

            if (_expandedKeys['0']) delete _expandedKeys['0'];
            else _expandedKeys['0'] = true;

            this.expandedKeys = _expandedKeys;
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Button @click="toggleApplications" label="Toggle Applications" />
        <TreeTable v-model:expandedKeys="expandedKeys" :value="nodes" class="mt-6" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const expandedKeys = ref({});
const toggleApplications = () => {
    let _expandedKeys = { ...expandedKeys.value };

    if (_expandedKeys['0']) delete _expandedKeys['0'];
    else _expandedKeys['0'] = true;

    expandedKeys.value = _expandedKeys;
}
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)},toggleApplications(){let e={...this.expandedKeys};e[0]?delete e[0]:e[0]=!0,this.expandedKeys=e}}},ie={class:`card`};function ae(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Expansion state is controlled with `),t(`i`,null,`expandedKeys`),n(` property. The `),t(`i`,null,`expandedKeys`),n(` should be an object whose keys refer to the node key and values represent the expanded state e.g. `),t(`i`,null,`{'0-0': true}`),n(`.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,ie,[s(h,{onClick:m.toggleApplications,label:`Toggle Applications`},null,8,[`onClick`]),s(x,{expandedKeys:d.expandedKeys,"onUpdate:expandedKeys":o[0]||=e=>d.expandedKeys=e,value:d.nodes,class:`mt-6`,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`expandedKeys`,`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var oe=c(re,[[`render`,ae]]),se={data(){return{nodes:null,columns:null,code:{basic:`
<TreeTable :value="nodes" tableStyle="min-width: 50rem">
    <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header" :expander="col.expander"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header" :expander="col.expander"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            columns: null
        }
    },
    created() {
        this.columns = [
            { field: 'name', header: 'Name', expander: true },
            { field: 'size', header: 'Size' },
            { field: 'type', header: 'Type' }
        ];
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column v-for="col of columns" :key="col.field" :field="col.field" :header="col.header" :expander="col.expander"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const columns = ref([
    { field: 'name', header: 'Name', expander: true },
    { field: 'size', header: 'Size' },
    { field: 'type', header: 'Type' }
]);
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},created(){this.columns=[{field:`name`,header:`Name`,expander:!0},{field:`size`,header:`Size`},{field:`type`,header:`Type`}]},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},ce={class:`card`};function le(n,r,c,d,m,h){return p(),e(a,null,[s(v,f(i(n.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,`Columns can be created programmatically.`,-1)]]),_:1},16),s(u,{onLoad:h.loadDemoData},{default:g(()=>[t(`div`,ce,[s(x,{value:m.nodes,tableStyle:`min-width: 50rem`},{default:g(()=>[(p(!0),e(a,null,l(m.columns,e=>(p(),o(S,{key:e.field,field:e.field,header:e.header,expander:e.expander},null,8,[`field`,`header`,`expander`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:m.code,service:[`NodeService`]},null,8,[`code`])],64)}var ue=c(se,[[`render`,le]]),de={data(){return{nodes:null,filters:{},filterMode:{label:`Lenient`,value:`lenient`},filterOptions:[{label:`Lenient`,value:`lenient`},{label:`Strict`,value:`strict`}],code:{basic:`
<SelectButton v-model="filterMode" optionLabel="label" dataKey="label" :options="filterOptions" />
<TreeTable :value="nodes" :filters="filters" :filterMode="filterMode.value">
    <template #header>
        <div class="flex justify-end">
            <IconField>
                <InputIcon class="pi pi-search" />
                <InputText v-model="filters['global']" placeholder="Global Search" />
            </IconField>
        </div>
    </template>
    <template #empty> No customers found.</template>
    <Column field="name" header="Name" expander style="min-width: 12rem">
        <template #filter>
            <InputText v-model="filters['name']" type="text" placeholder="Filter by name" />
        </template>
    </Column>
    <Column field="size" header="Size" style="min-width: 12rem">
        <template #filter>
            <InputText v-model="filters['size']" type="text" placeholder="Filter by size" />
        </template>
    </Column>
    <Column field="type" header="Type" style="min-width: 12rem">
        <template #filter>
            <InputText v-model="filters['type']" type="text" placeholder="Filter by type" />
        </template>
    </Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center mb-6">
            <SelectButton v-model="filterMode" optionLabel="label" dataKey="label" :options="filterOptions" />
        </div>
        <TreeTable :value="nodes" :filters="filters" :filterMode="filterMode.value">
            <template #header>
                <div class="flex justify-end">
                    <IconField>
                        <InputIcon class="pi pi-search" />
                        <InputText v-model="filters['global']" placeholder="Global Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found.</template>
            <Column field="name" header="Name" expander style="min-width: 12rem">
                <template #filter>
                    <InputText v-model="filters['name']" type="text" placeholder="Filter by name" />
                </template>
            </Column>
            <Column field="size" header="Size" style="min-width: 12rem">
                <template #filter>
                    <InputText v-model="filters['size']" type="text" placeholder="Filter by size" />
                </template>
            </Column>
            <Column field="type" header="Type" style="min-width: 12rem">
                <template #filter>
                    <InputText v-model="filters['type']" type="text" placeholder="Filter by type" />
                </template>
            </Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            filters: {},
            filterMode: { label: 'Lenient', value: 'lenient' },
            filterOptions: [
                { label: 'Lenient', value: 'lenient' },
                { label: 'Strict', value: 'strict' }
            ]
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center mb-6">
            <SelectButton v-model="filterMode" optionLabel="label" dataKey="label" :options="filterOptions" />
        </div>
        <TreeTable :value="nodes" :filters="filters" :filterMode="filterMode.value">
            <template #header>
                <div class="flex justify-end">
                    <IconField>
                        <InputIcon class="pi pi-search" />
                        <InputText v-model="filters['global']" placeholder="Global Search" />
                    </IconField>
                </div>
            </template>
            <template #empty> No customers found.</template>
            <Column field="name" header="Name" expander style="min-width: 12rem">
                <template #filter>
                    <InputText v-model="filters['name']" type="text" placeholder="Filter by name" />
                </template>
            </Column>
            <Column field="size" header="Size" style="min-width: 12rem">
                <template #filter>
                    <InputText v-model="filters['size']" type="text" placeholder="Filter by size" />
                </template>
            </Column>
            <Column field="type" header="Type" style="min-width: 12rem">
                <template #filter>
                    <InputText v-model="filters['type']" type="text" placeholder="Filter by type" />
                </template>
            </Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const filters = ref({});
const filterMode = ref({ label: 'Lenient', value: 'lenient' });
const filterOptions = ref([
    { label: 'Lenient', value: 'lenient' },
    { label: 'Strict', value: 'strict' }
]);
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},fe={class:`card`},pe={class:`flex justify-center mb-6`},me={class:`flex justify-end`};function he(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[5]||=[t(`p`,null,[n(` Filtering is enabled by adding the `),t(`i`,null,`filter`),n(` property to a Column. The `),t(`i`,null,`filterMode`),n(` specifies the filtering strategy, in `),t(`i`,null,`lenient`),n(` mode when the query matches a node, children of the node are not searched further as all descendants of the node are included. On the other hand, in `),t(`i`,null,`strict`),n(` mode when the query matches a node, filtering continues on all descendants. A general filled called `),t(`i`,null,`globalFilter`),n(` is also provided to search all columns that support filtering. `)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,fe,[t(`div`,pe,[s(T,{modelValue:d.filterMode,"onUpdate:modelValue":o[0]||=e=>d.filterMode=e,optionLabel:`label`,dataKey:`label`,options:d.filterOptions},null,8,[`modelValue`,`options`])]),s(x,{value:d.nodes,filters:d.filters,filterMode:d.filterMode.value},{header:g(()=>[t(`div`,me,[s(te,null,{default:g(()=>[s(E,{class:`pi pi-search`}),s(D,{modelValue:d.filters.global,"onUpdate:modelValue":o[1]||=e=>d.filters.global=e,placeholder:`Global Search`},null,8,[`modelValue`])]),_:1})])]),empty:g(()=>[...o[6]||=[n(` No customers found.`,-1)]]),default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{"min-width":`12rem`}},{filter:g(()=>[s(D,{modelValue:d.filters.name,"onUpdate:modelValue":o[2]||=e=>d.filters.name=e,type:`text`,placeholder:`Filter by name`},null,8,[`modelValue`])]),_:1}),s(S,{field:`size`,header:`Size`,style:{"min-width":`12rem`}},{filter:g(()=>[s(D,{modelValue:d.filters.size,"onUpdate:modelValue":o[3]||=e=>d.filters.size=e,type:`text`,placeholder:`Filter by size`},null,8,[`modelValue`])]),_:1}),s(S,{field:`type`,header:`Type`,style:{"min-width":`12rem`}},{filter:g(()=>[s(D,{modelValue:d.filters.type,"onUpdate:modelValue":o[4]||=e=>d.filters.type=e,type:`text`,placeholder:`Filter by type`},null,8,[`modelValue`])]),_:1})]),_:1},8,[`value`,`filters`,`filterMode`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var ge=c(de,[[`render`,he]]),_e={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},ve={class:`card`};function ye(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`Enabling `),t(`i`,null,`showGridlines`),n(` displays grid lines.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,ve,[s(x,{value:d.nodes,showGridlines:``,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var be=c(_e,[[`render`,ye]]),xe={data(){return{code:{basic:`
import TreeTable from '@wawjs/vue-prime/treetable';
import Column from '@wawjs/vue-prime/column';
`}}}};function Se(t,n,r,o,c,l){return p(),e(a,null,[s(v,f(i(t.$attrs)),null,16),s(C,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ce=c(xe,[[`render`,Se]]),we={data(){return{nodes:null,rows:10,loading:!1,totalRecords:0,code:{basic:`
<TreeTable :value="nodes" :lazy="true" :paginator="true" :rows="rows" :loading="loading"
    @nodeExpand="onExpand" @page="onPage" :totalRecords="totalRecords" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander></Column>
    <Column field="size" header="Size"></Column>
    <Column field="type" header="Type"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :lazy="true" :paginator="true" :rows="rows" :loading="loading"
            @nodeExpand="onExpand" @page="onPage" :totalRecords="totalRecords" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander></Column>
            <Column field="size" header="Size"></Column>
            <Column field="type" header="Type"></Column>
        </TreeTable>
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: null,
            rows: 10,
            loading: false,
            totalRecords: 0
        };
    },
    mounted() {
        this.loading = true;

        setTimeout(() => {
            this.loading = false;
            this.nodes = this.loadNodes(0, this.rows);
            this.totalRecords = 1000;
        }, 1000);
    },
    methods: {
        onExpand(node) {
            if (!node.children) {
                this.loading = true;

                setTimeout(() => {
                    let lazyNode = { ...node };

                    lazyNode.children = [
                        {
                            data: {
                                name: lazyNode.data.name + ' - 0',
                                size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                                type: 'File'
                            }
                        },
                        {
                            data: {
                                name: lazyNode.data.name + ' - 1',
                                size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                                type: 'File'
                            }
                        }
                    ];

                    let nodes = this.nodes.map((n) => {
                        if (n.key === node.key) {
                            n = lazyNode;
                        }

                        return n;
                    });

                    this.loading = false;
                    this.nodes = nodes;
                }, 250);
            }
        },
        onPage(event) {
            this.loading = true;

            //imitate delay of a backend call
            setTimeout(() => {
                this.loading = false;
                this.nodes = this.loadNodes(event.first, this.rows);
            }, 1000);
        },
        loadNodes(first, rows) {
            let nodes = [];

            for (let i = 0; i < rows; i++) {
                let node = {
                    key: first + i,
                    data: {
                        name: 'Item ' + (first + i),
                        size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                        type: 'Type ' + (first + i)
                    },
                    leaf: false
                };

                nodes.push(node);
            }

            return nodes;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div>
        <TreeTable :value="nodes" :lazy="true" :paginator="true" :rows="rows" :loading="loading"
            @nodeExpand="onExpand" @page="onPage" :totalRecords="totalRecords" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" :expander="true"></Column>
            <Column field="size" header="Size"></Column>
            <Column field="type" header="Type"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

onMounted(() => {
    loading.value = true;

    setTimeout(() => {
        loading.value = false;
        nodes.value = loadNodes(0, rows.value);
        totalRecords.value = 1000;
    }, 1000);
});

const nodes = ref();
const rows = ref(10);
const loading = ref(false);
const totalRecords = ref(0);
const onExpand = (node) => {
    if (!node.children) {
        loading.value = true;

        setTimeout(() => {
            let lazyNode = {...node};

            lazyNode.children = [
                {
                    data: {
                        name: lazyNode.data.name + ' - 0',
                        size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                        type: 'File'
                    },
                },
                {
                    data: {
                        name: lazyNode.data.name + ' - 1',
                        size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                        type: 'File'
                    }
                }
            ];

            let newNodes = nodes.value.map(n => {
                if (n.key === node.key) {
                    n = lazyNode;
                }

                return n;
            });

            loading.value = false;
            nodes.value = newNodes;
        }, 250);
    }
};
const onPage = (event) => {
    loading.value = true;

    //imitate delay of a backend call
    setTimeout(() => {
        loading.value = false;
        nodes.value = loadNodes(event.first, rows.value);
    }, 1000);
};
const loadNodes = (first, rows) => {
    let nodes = [];

    for(let i = 0; i < rows; i++) {
        let node = {
            key: (first + i),
            data: {
                name: 'Item ' + (first + i),
                size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                type: 'Type ' + (first + i)
            },
            leaf: false
        };

        nodes.push(node);
    }

    return nodes;
};
<\/script>
`}}},methods:{loadDemoData(){this.loading=!0,setTimeout(()=>{this.loading=!1,this.nodes=this.loadNodes(0,this.rows),this.totalRecords=1e3},1e3)},onExpand(e){e.children||(this.loading=!0,setTimeout(()=>{let t={...e};t.children=[{data:{name:t.data.name+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`File`}},{data:{name:t.data.name+` - 1`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`File`}}];let n=this.nodes.map(n=>(n.key===e.key&&(n=t),n));this.loading=!1,this.nodes=n},250))},onPage(e){this.loading=!0,setTimeout(()=>{this.loading=!1,this.nodes=this.loadNodes(e.first,this.rows)},1e3)},loadNodes(e,t){let n=[];for(let r=0;r<t;r++){let t={key:e+r,data:{name:`Item `+(e+r),size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+(e+r)},leaf:!1};n.push(t)}return n}}},Te={class:`card`};function Ee(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(` Lazy mode is handy to deal with large datasets, instead of loading the entire data, small chunks of data is loaded by invoking corresponding callbacks everytime `),t(`i`,null,`paging`),n(`, `),t(`i`,null,`sorting`),n(` and `),t(`i`,null,`filtering`),n(` occurs. Sample below imitates lazy loading data from a remote datasource using an in-memory list and timeouts to mimic network connection. `)],-1),t(`p`,null,[n(` Enabling the `),t(`i`,null,`lazy`),n(` property and assigning the logical number of rows to `),t(`i`,null,`totalRecords`),n(` by doing a projection query are the key elements of the implementation so that paginator displays the UI assuming there are actually records of totalRecords size although in reality they are not present on page, only the records that are displayed on the current page exist. `)],-1),t(`p`,null,[n(`In addition, only the root elements should be loaded, children can be loaded on demand using `),t(`i`,null,`nodeExpand`),n(` callback.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Te,[s(x,{value:d.nodes,lazy:!0,paginator:!0,rows:d.rows,loading:d.loading,onNodeExpand:m.onExpand,onPage:m.onPage,totalRecords:d.totalRecords,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``}),s(S,{field:`size`,header:`Size`}),s(S,{field:`type`,header:`Type`})]),_:1},8,[`value`,`rows`,`loading`,`onNodeExpand`,`onPage`,`totalRecords`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code},null,8,[`code`])],64)}var De=c(we,[[`render`,Ee]]),Oe={data(){return{nodes:null,size:{label:`Normal`,value:`normal`},sizeOptions:[{label:`Small`,value:`small`},{label:`Normal`,value:`normal`},{label:`Large`,value:`large`}],code:{basic:`
<TreeTable :value="nodes" :size="size.value" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :size="size.value" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            size: { label: 'Normal', value: 'normal' },
            sizeOptions: [
                { label: 'Small', value: 'small', class: 'sm' },
                { label: 'Normal', value: 'normal' },
                { label: 'Large', value: 'large', class: 'lg' }
            ]
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :size="size.value" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const size = ref({ label: 'Normal', value: 'normal' });
const sizeOptions = ref([
    { label: 'Small', value: 'small', class: 'sm' },
    { label: 'Normal', value: 'normal' },
    { label: 'Large', value: 'large', class: 'lg' }
]);
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},ke={class:`card`},Ae={class:`flex justify-center mb-6`};function je(n,r,o,c,l,d){return p(),e(a,null,[s(v,f(i(n.$attrs)),{default:g(()=>[...r[1]||=[t(`p`,null,`In addition to a regular table, alternatives with alternative sizes are available.`,-1)]]),_:1},16),s(u,{onLoad:d.loadDemoData},{default:g(()=>[t(`div`,ke,[t(`div`,Ae,[s(T,{modelValue:l.size,"onUpdate:modelValue":r[0]||=e=>l.size=e,options:l.sizeOptions,optionLabel:`label`,dataKey:`label`},null,8,[`modelValue`,`options`])]),s(x,{value:l.nodes,size:l.size.value,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`,`size`])])]),_:1},8,[`onLoad`]),s(C,{code:l.code,service:[`NodeService`]},null,8,[`code`])],64)}var Me=c(Oe,[[`render`,je]]),Ne={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" tableStyle="min-width: 50rem">
    <template #header>
        <div class="text-xl font-bold">File Viewer</div>
    </template>
    <Column field="name" header="Name" expander style="width: 250px"></Column>
    <Column field="size" header="Size" style="width: 150px"></Column>
    <Column field="type" header="Type" style="width: 150px"></Column>
    <Column style="width: 10rem">
        <template #body>
            <div class="flex flex-wrap gap-2">
                <Button type="button" icon="pi pi-search" rounded />
                <Button type="button" icon="pi pi-pencil" rounded severity="success" />
            </div>
        </template>
    </Column>
    <template #footer>
        <div class="flex justify-start">
            <Button icon="pi pi-refresh" label="Reload" severity="warn" />
        </div>
    </template>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <template #header>
                <div class="text-xl font-bold">File Viewer</div>
            </template>
            <Column field="name" header="Name" expander style="width: 250px"></Column>
            <Column field="size" header="Size" style="width: 150px"></Column>
            <Column field="type" header="Type" style="width: 150px"></Column>
            <Column style="width: 10rem">
                <template #body>
                    <div class="flex flex-wrap gap-2">
                        <Button type="button" icon="pi pi-search" rounded/>
                        <Button type="button" icon="pi pi-pencil" rounded severity="success" />
                    </div>
                </template>
            </Column>
            <template #footer>
                <div class="flex justify-start">
                    <Button icon="pi pi-refresh" label="Reload" severity="warn" />
                </div>
            </template>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <template #header>
                <div class="text-xl font-bold">File Viewer</div>
            </template>
            <Column field="name" header="Name" expander style="width: 250px"></Column>
            <Column field="size" header="Size" style="width: 150px"></Column>
            <Column field="type" header="Type" style="width: 150px"></Column>
            <Column style="width: 10rem">
                <template #body>
                    <div class="flex flex-wrap gap-2">
                        <Button type="button" icon="pi pi-search" rounded/>
                        <Button type="button" icon="pi pi-pencil" rounded severity="success" />
                    </div>
                </template>
            </Column>
            <template #footer>
                <div class="flex justify-start">
                    <Button icon="pi pi-refresh" label="Reload" severity="warn" />
                </div>
            </template>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},Pe={class:`card`},Fe={class:`flex flex-wrap gap-2`},Ie={class:`flex justify-start`};function Le(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`Custom content at `),t(`i`,null,`header`),n(` and `),t(`i`,null,`footer`),n(` slots are supported via templating.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Pe,[s(x,{value:d.nodes,tableStyle:`min-width: 50rem`},{header:g(()=>[...o[1]||=[t(`div`,{class:`text-xl font-bold`},`File Viewer`,-1)]]),footer:g(()=>[t(`div`,Ie,[s(h,{icon:`pi pi-refresh`,label:`Reload`,severity:`warn`})])]),default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`250px`}}),s(S,{field:`size`,header:`Size`,style:{width:`150px`}}),s(S,{field:`type`,header:`Type`,style:{width:`150px`}}),s(S,{style:{width:`10rem`}},{body:g(()=>[t(`div`,Fe,[s(h,{type:`button`,icon:`pi pi-search`,rounded:``}),s(h,{type:`button`,icon:`pi pi-pencil`,rounded:``,severity:`success`})])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var Re=c(Ne,[[`render`,Le]]),ze={data(){return{nodes:null,loading:!1,code:{basic:`
<TreeTable :value="nodes" :loading="true" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :loading="true" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null
        };
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :loading="true" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();

<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},Be={class:`card`};function Ve(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`The `),t(`i`,null,`loading`),n(` property enables a loading mask overlay on the TreeTable to indicate data is being processed.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Be,[s(x,{value:d.nodes,loading:!0,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var He=c(ze,[[`render`,Ve]]),Ue={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" style="width: 34%">
        <template #body>
            <Skeleton />
        </template>
    </Column>
    <Column field="size" header="Size" style="width: 33%">
        <template #body>
            <Skeleton />
        </template>
    </Column>
    <Column field="type" header="Type" style="width: 33%">
        <template #body>
            <Skeleton />
        </template>
    </Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" style="width: 34%">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="size" header="Size" style="width: 33%">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="type" header="Type" style="width: 33%">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
        </TreeTable>
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: null
        };
    },
    mounted() {
        this.nodes = Array.from({ length: 10 }).map((_, i) => ({id: i.toString()}));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" style="width: 34%">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="size" header="Size" style="width: 33%">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
            <Column field="type" header="Type" style="width: 33%">
                <template #body>
                    <Skeleton />
                </template>
            </Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

onMounted(() => {
    nodes.value = Array.from({ length: 10 }).map((_, i) => ({id: i.toString()}));
});

const nodes = ref();

<\/script>
`}}},methods:{loadDemoData(){this.nodes=Array.from({length:10}).map((e,t)=>({id:t.toString()}))}}},We={class:`card`};function Ge(n,r,o,c,l,d){return p(),e(a,null,[s(v,f(i(n.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,`Skeleton component can be used as a placeholder during the loading process.`,-1)]]),_:1},16),s(u,{onLoad:d.loadDemoData},{default:g(()=>[t(`div`,We,[s(x,{value:l.nodes,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,style:{width:`34%`}},{body:g(()=>[s(O)]),_:1}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}},{body:g(()=>[s(O)]),_:1}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}},{body:g(()=>[s(O)]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:l.code},null,8,[`code`])],64)}var Ke=c(Ue,[[`render`,Ge]]),qe={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" :paginator="true" :rows="5" :rowsPerPageOptions="[5, 10, 25]" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :paginator="true" :rows="5" :rowsPerPageOptions="[5, 10, 25]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: null,
        }
    },
    created() {
        let files = [];

        for (let i = 0; i < 50; i++) {
            let node = {
                key: i,
                data: {
                    name: 'Item ' + i,
                    size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                    type: 'Type ' + i
                },
                children: [
                    {
                        key: i + ' - 0',
                        data: {
                            name: 'Item ' + i + ' - 0',
                            size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                            type: 'Type ' + i
                        }
                    }
                ]
            };

            files.push(node);
        }

        this.nodes = files;
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :paginator="true" :rows="5" :rowsPerPageOptions="[5, 10, 25]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const nodes = ref();

let files = [];
for (let i = 0; i < 50; i++) {
    let node = {
        key: i,
        data: {
            name: 'Item ' + i,
            size: Math.floor(Math.random() * 1000) + 1 + 'kb',
            type: 'Type ' + i
        },
        children: [
            {
                key: i + ' - 0',
                data: {
                    name: 'Item ' + i + ' - 0',
                    size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                    type: 'Type ' + i
                }
            }
        ]
    };

    files.push(node);
}

nodes.value = files;

<\/script>
`}}},methods:{loadDemoData(){let e=[];for(let t=0;t<50;t++){let n={key:t,data:{name:`Item `+t,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t},children:[{key:t+` - 0`,data:{name:`Item `+t+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t}}]};e.push(n)}this.nodes=e}}},Je={class:`card`};function Ye(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`Pagination is enabled by adding `),t(`i`,null,`paginator`),n(` property and defining `),t(`i`,null,`rows`),n(` per page.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Je,[s(x,{value:d.nodes,paginator:!0,rows:5,rowsPerPageOptions:[5,10,25],tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code},null,8,[`code`])],64)}var Xe=c(qe,[[`render`,Ye]]),Ze={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" :paginator="true" :rows="5" :rowsPerPageOptions="[5, 10, 25]" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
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
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :paginator="true" :rows="5" :rowsPerPageOptions="[5, 10, 25]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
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
        </TreeTable>
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: null,
        }
    },
    created() {
        let files = [];

        for (let i = 0; i < 50; i++) {
            let node = {
                key: i,
                data: {
                    name: 'Item ' + i,
                    size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                    type: 'Type ' + i
                },
                children: [
                    {
                        key: i + ' - 0',
                        data: {
                            name: 'Item ' + i + ' - 0',
                            size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                            type: 'Type ' + i
                        }
                    }
                ]
            };

            files.push(node);
        }

        this.nodes = files;
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :paginator="true" :rows="5" :rowsPerPageOptions="[5, 10, 25]" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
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
        </TreeTable>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const nodes = ref();

let files = [];
for (let i = 0; i < 50; i++) {
    let node = {
        key: i,
        data: {
            name: 'Item ' + i,
            size: Math.floor(Math.random() * 1000) + 1 + 'kb',
            type: 'Type ' + i
        },
        children: [
            {
                key: i + ' - 0',
                data: {
                    name: 'Item ' + i + ' - 0',
                    size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                    type: 'Type ' + i
                }
            }
        ]
    };

    files.push(node);
}

nodes.value = files;

<\/script>
`}}},methods:{loadDemoData(){let e=[];for(let t=0;t<50;t++){let n={key:t,data:{name:`Item `+t,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t},children:[{key:t+` - 0`,data:{name:`Item `+t+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t}}]};e.push(n)}this.nodes=e}}},Qe={class:`card`},$e={class:`flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between`},et={class:`text-color font-medium`},tt={class:`hidden sm:block`},nt={class:`block sm:hidden`};function rt(o,c,l,d,m,_){return p(),e(a,null,[s(v,f(i(o.$attrs)),{default:g(()=>[...c[0]||=[t(`p`,null,[n(`Pagination is enabled by adding `),t(`i`,null,`paginator`),n(` property and defining `),t(`i`,null,`rows`),n(` per page.`)],-1)]]),_:1},16),s(u,{onLoad:_.loadDemoData},{default:g(()=>[t(`div`,Qe,[s(x,{value:m.nodes,paginator:!0,rows:5,rowsPerPageOptions:[5,10,25],tableStyle:`min-width: 50rem`},{paginatorcontainer:g(({first:e,last:n,page:i,pageCount:a,prevPageCallback:o,nextPageCallback:c,totalRecords:l})=>[t(`div`,$e,[s(h,{icon:`pi pi-chevron-left`,rounded:``,text:``,onClick:o,disabled:i===0},null,8,[`onClick`,`disabled`]),t(`div`,et,[t(`span`,tt,`Showing `+r(e)+` to `+r(n)+` of `+r(l),1),t(`span`,nt,`Page `+r(i+1)+` of `+r(a),1)]),s(h,{icon:`pi pi-chevron-right`,rounded:``,text:``,onClick:c,disabled:i===a-1},null,8,[`onClick`,`disabled`])])]),default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:m.code},null,8,[`code`])],64)}var it=c(Ze,[[`render`,rt]]),at={data(){return{nodes:null,code:{basic:`
<TreeTable
    :value="nodes"
    :paginator="true"
    :rows="5"
    :rowsPerPageOptions="[5, 10, 25, 50]"
    paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
    currentPageReportTemplate="{first} to {last} of {totalRecords}"
    tableStyle="min-width: 50rem"
>
    <template #paginatorstart>
        <Button type="button" icon="pi pi-refresh" text />
    </template>
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
    <template #paginatorend>
        <Button type="button" icon="pi pi-download" text />
    </template>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable
            :value="nodes"
            :paginator="true"
            :rows="5"
            :rowsPerPageOptions="[5, 10, 25, 50]"
            paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
            currentPageReportTemplate="{first} to {last} of {totalRecords}"
            tableStyle="min-width: 50rem"
        >
            <template #paginatorstart>
                <Button type="button" icon="pi pi-refresh" text />
            </template>
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
            <template #paginatorend>
                <Button type="button" icon="pi pi-download" text />
            </template>
        </TreeTable>
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: null,
        }
    },
    created() {
        let files = [];

        for (let i = 0; i < 50; i++) {
            let node = {
                key: i,
                data: {
                    name: 'Item ' + i,
                    size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                    type: 'Type ' + i
                },
                children: [
                    {
                        key: i + ' - 0',
                        data: {
                            name: 'Item ' + i + ' - 0',
                            size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                            type: 'Type ' + i
                        }
                    }
                ]
            };

            files.push(node);
        }

        this.nodes = files;
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable
            :value="nodes"
            :paginator="true"
            :rows="5"
            :rowsPerPageOptions="[5, 10, 25, 50]"
            paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
            currentPageReportTemplate="{first} to {last} of {totalRecords}"
            tableStyle="min-width: 50rem"
        >
            <template #paginatorstart>
                <Button type="button" icon="pi pi-refresh" text />
            </template>
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
            <template #paginatorend>
                <Button type="button" icon="pi pi-download" text />
            </template>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const nodes = ref();

let files = [];
for (let i = 0; i < 50; i++) {
    let node = {
        key: i,
        data: {
            name: 'Item ' + i,
            size: Math.floor(Math.random() * 1000) + 1 + 'kb',
            type: 'Type ' + i
        },
        children: [
            {
                key: i + ' - 0',
                data: {
                    name: 'Item ' + i + ' - 0',
                    size: Math.floor(Math.random() * 1000) + 1 + 'kb',
                    type: 'Type ' + i
                }
            }
        ]
    };

    files.push(node);
}

nodes.value = files;

<\/script>
`}}},methods:{loadDemoData(){let e=[];for(let t=0;t<50;t++){let n={key:t,data:{name:`Item `+t,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t},children:[{key:t+` - 0`,data:{name:`Item `+t+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t}}]};e.push(n)}this.nodes=e}}},ot={class:`card`};function st(r,o,c,l,m,_){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[t(`p`,null,[o[1]||=n(` Paginator UI is customized using the `,-1),o[2]||=t(`i`,null,`paginatorTemplate`,-1),o[3]||=n(` property. Each element can also be customized further with your own UI to replace the default one, refer to the `,-1),s(d,{to:`/paginator`},{default:g(()=>[...o[0]||=[n(`Paginator`,-1)]]),_:1}),o[4]||=n(` component for more information about the advanced customization options. `,-1)])]),_:1},16),s(u,{onLoad:_.loadDemoData},{default:g(()=>[t(`div`,ot,[s(x,{value:m.nodes,paginator:!0,rows:5,rowsPerPageOptions:[5,10,25,50],paginatorTemplate:`RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,currentPageReportTemplate:`{first} to {last} of {totalRecords}`,tableStyle:`min-width: 50rem`},{paginatorstart:g(()=>[s(h,{type:`button`,icon:`pi pi-refresh`,text:``})]),paginatorend:g(()=>[s(h,{type:`button`,icon:`pi pi-download`,text:``})]),default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:m.code},null,8,[`code`])],64)}var ct=c(at,[[`render`,st]]),lt={data(){return{nodes:null,docs:[{data:N(`TreeTable`),key:`TreeTable`},{data:N(`Column`),key:`Column`}]}},mounted(){b.getTreeTableNodes().then(e=>this.nodes=e)}};function ut(e,t,n,r,i,a){return p(),o(P,{docs:i.docs},{default:g(()=>[s(x,{value:i.nodes,tableStyle:`min-width: 30rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])]),_:1},8,[`docs`])}var dt=c(lt,[[`render`,ut]]),ft={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:dt},{id:`pt.doc.treetable`,label:`TreeTable PT Options`,component:k,data:N(`TreeTable`)},{id:`pt.doc.column`,label:`Column PT Options`,component:k,data:N(`Column`)}]}}},pt={class:`doc-main`};function mt(n,r,i,o,c,l){return p(),e(a,null,[t(`div`,pt,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`TreeTable Pass Through`)],-1),s(_,{docs:c.docs},null,8,[`docs`])]),s(y,{docs:c.docs},null,8,[`docs`])],64)}var ht=c(ft,[[`render`,mt]]),gt={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" :resizableColumns="true" columnResizeMode="expand" showGridlines tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander></Column>
    <Column field="size" header="Size"></Column>
    <Column field="type" header="Type"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :resizableColumns="true" columnResizeMode="expand" showGridlines tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander></Column>
            <Column field="size" header="Size"></Column>
            <Column field="type" header="Type"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :resizableColumns="true" columnResizeMode="expand" showGridlines tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander></Column>
            <Column field="size" header="Size"></Column>
            <Column field="type" header="Type"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},_t={class:`card`};function vt(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`Setting `),t(`i`,null,`columnResizeMode`),n(` as `),t(`i`,null,`expand`),n(` changes the table width as well.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,_t,[s(x,{value:d.nodes,resizableColumns:!0,columnResizeMode:`expand`,showGridlines:``,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``}),s(S,{field:`size`,header:`Size`}),s(S,{field:`type`,header:`Type`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var yt=c(gt,[[`render`,vt]]),bt={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" :resizableColumns="true" showGridlines tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander></Column>
    <Column field="size" header="Size"></Column>
    <Column field="type" header="Type"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :resizableColumns="true" showGridlines tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander></Column>
            <Column field="size" header="Size"></Column>
            <Column field="type" header="Type"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" :resizableColumns="true" showGridlines tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander></Column>
            <Column field="size" header="Size"></Column>
            <Column field="type" header="Type"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},xt={class:`card`};function St(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(` Columns can be resized with drag and drop when `),t(`i`,null,`resizableColumns`),n(` is enabled. Default resize mode is `),t(`i`,null,`fit`),n(` that does not change the overall table width. `)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,xt,[s(x,{value:d.nodes,resizableColumns:!0,showGridlines:``,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``}),s(S,{field:`size`,header:`Size`}),s(S,{field:`type`,header:`Type`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var Ct=c(bt,[[`render`,St]]),wt={data(){return{nodes:null,dialogVisible:!1,code:{basic:`
<Button label="Show" icon="pi pi-external-link" @click="dialogVisible = true" />
<Dialog v-model:visible="dialogVisible" header="Flex Scroll" :style="{ width: '75vw' }" maximizable modal :contentStyle="{ height: '300px' }">
    <TreeTable :value="nodes" :scrollable="true" scrollHeight="flex" tableStyle="min-width: 50rem">
        <Column field="name" header="Name" :expander="true" style="min-width: 200px"></Column>
        <Column field="size" header="Size" style="min-width: 200px"></Column>
        <Column field="type" header="Type" style="min-width: 200px"></Column>
    </TreeTable>
    <template #footer>
        <Button label="Ok" icon="pi pi-check" @click="dialogVisible = false" />
    </template>
</Dialog>
`,options:`
<template>
    <div class="card flex justify-center">
        <Button label="Show" icon="pi pi-external-link" @click="dialogVisible = true" />
        <Dialog v-model:visible="dialogVisible" header="Flex Scroll" :style="{ width: '75vw' }" maximizable modal :contentStyle="{ height: '300px' }">
            <TreeTable :value="nodes" :scrollable="true" scrollHeight="flex" tableStyle="min-width: 50rem">
                <Column field="name" header="Name" :expander="true" style="min-width: 200px"></Column>
                <Column field="size" header="Size" style="min-width: 200px"></Column>
                <Column field="type" header="Type" style="min-width: 200px"></Column>
            </TreeTable>
            <template #footer>
                <Button label="Ok" icon="pi pi-check" @click="dialogVisible = false" />
            </template>
        </Dialog>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            dialogVisible: false
        };
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button label="Show" icon="pi pi-external-link" @click="dialogVisible = true" />
        <Dialog v-model:visible="dialogVisible" header="Flex Scroll" :style="{ width: '75vw' }" maximizable modal :contentStyle="{ height: '300px' }">
            <TreeTable :value="nodes" :scrollable="true" scrollHeight="flex" tableStyle="min-width: 50rem">
                <Column field="name" header="Name" :expander="true" style="min-width: 200px"></Column>
                <Column field="size" header="Size" style="min-width: 200px"></Column>
                <Column field="type" header="Type" style="min-width: 200px"></Column>
            </TreeTable>
            <template #footer>
                <Button label="Ok" icon="pi pi-check" @click="dialogVisible = false" />
            </template>
        </Dialog>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
});

const nodes = ref();
const dialogVisible = ref(false);

<\/script>
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},Tt={class:`card flex justify-center`};function Et(n,r,o,c,l,d){return p(),e(a,null,[s(v,f(i(n.$attrs)),{default:g(()=>[...r[3]||=[t(`p`,null,` Flex scroll feature makes the scrollable viewport section dynamic instead of a fixed value so that it can grow or shrink relative to the parent size of the table. Click the button below to display a maximizable Dialog where data viewport adjusts itself according to the size changes. `,-1)]]),_:1},16),s(u,{onLoad:d.loadDemoData},{default:g(()=>[t(`div`,Tt,[s(h,{label:`Show`,icon:`pi pi-external-link`,onClick:r[0]||=e=>l.dialogVisible=!0}),s(F,{visible:l.dialogVisible,"onUpdate:visible":r[2]||=e=>l.dialogVisible=e,header:`Flex Scroll`,style:{width:`75vw`},maximizable:``,modal:``,contentStyle:{height:`300px`}},{footer:g(()=>[s(h,{label:`Ok`,icon:`pi pi-check`,onClick:r[1]||=e=>l.dialogVisible=!1})]),default:g(()=>[s(x,{value:l.nodes,scrollable:!0,scrollHeight:`flex`,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:!0,style:{"min-width":`200px`}}),s(S,{field:`size`,header:`Size`,style:{"min-width":`200px`}}),s(S,{field:`type`,header:`Type`,style:{"min-width":`200px`}})]),_:1},8,[`value`])]),_:1},8,[`visible`])])]),_:1},8,[`onLoad`]),s(C,{code:l.code,service:[`NodeService`]},null,8,[`code`])],64)}var Dt=c(wt,[[`render`,Et]]),Ot={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" scrollable scrollHeight="300px">
    <Column field="name" header="Name" expander frozen style="min-width: 250px" class="font-bold"></Column>
    <Column field="size" header="Size" style="min-width: 200px"></Column>
    <Column field="type" header="Type 2" style="min-width: 200px"></Column>
    <Column field="size" header="Size 2" style="min-width: 200px"></Column>
    <Column field="type" header="Type 3" style="min-width: 200px"></Column>
    <Column field="size" header="Size 3" style="min-width: 200px"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" scrollable scrollHeight="300px">
            <Column field="name" header="Name" expander frozen style="min-width: 250px" class="font-bold"></Column>
            <Column field="size" header="Size" style="min-width: 200px"></Column>
            <Column field="type" header="Type 2" style="min-width: 200px"></Column>
            <Column field="size" header="Size 2" style="min-width: 200px"></Column>
            <Column field="type" header="Type 3" style="min-width: 200px"></Column>
            <Column field="size" header="Size 3" style="min-width: 200px"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" scrollable scrollHeight="300px">
            <Column field="name" header="Name" expander frozen style="min-width: 250px" class="font-bold"></Column>
            <Column field="size" header="Size" style="min-width: 200px"></Column>
            <Column field="type" header="Type 2" style="min-width: 200px"></Column>
            <Column field="size" header="Size 2" style="min-width: 200px"></Column>
            <Column field="type" header="Type 3" style="min-width: 200px"></Column>
            <Column field="size" header="Size 3" style="min-width: 200px"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},kt={class:`card`};function At(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`A column can be fixed during horizontal scrolling by enabling the `),t(`i`,null,`frozen`),n(` property on a Column. The location is defined with the `),t(`i`,null,`alignFrozen`),n(` that can be `),t(`i`,null,`left`),n(` or `),t(`i`,null,`right`),n(`.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,kt,[s(x,{value:d.nodes,scrollable:``,scrollHeight:`300px`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,frozen:``,style:{"min-width":`250px`},class:`font-bold`}),s(S,{field:`size`,header:`Size`,style:{"min-width":`200px`}}),s(S,{field:`type`,header:`Type 2`,style:{"min-width":`200px`}}),s(S,{field:`size`,header:`Size 2`,style:{"min-width":`200px`}}),s(S,{field:`type`,header:`Type 3`,style:{"min-width":`200px`}}),s(S,{field:`size`,header:`Size 3`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var jt=c(Ot,[[`render`,At]]),Mt={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" scrollable scrollHeight="300px">
    <Column field="name" header="Name" expander style="min-width: 250px"></Column>
    <Column field="size" header="Size" style="min-width: 200px"></Column>
    <Column field="type" header="Type 2" style="min-width: 200px"></Column>
    <Column field="size" header="Size 2" style="min-width: 200px"></Column>
    <Column field="type" header="Type 3" style="min-width: 200px"></Column>
    <Column field="size" header="Size 3" style="min-width: 200px"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" scrollable scrollHeight="300px">
            <Column field="name" header="Name" expander style="min-width: 250px"></Column>
            <Column field="size" header="Size" style="min-width: 200px"></Column>
            <Column field="type" header="Type 2" style="min-width: 200px"></Column>
            <Column field="size" header="Size 2" style="min-width: 200px"></Column>
            <Column field="type" header="Type 3" style="min-width: 200px"></Column>
            <Column field="size" header="Size 3" style="min-width: 200px"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" scrollable scrollHeight="300px">
            <Column field="name" header="Name" expander style="min-width: 250px"></Column>
            <Column field="size" header="Size" style="min-width: 200px"></Column>
            <Column field="type" header="Type 2" style="min-width: 200px"></Column>
            <Column field="size" header="Size 2" style="min-width: 200px"></Column>
            <Column field="type" header="Type 3" style="min-width: 200px"></Column>
            <Column field="size" header="Size 3" style="min-width: 200px"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},Nt={class:`card`};function Pt(n,r,o,c,l,d){return p(),e(a,null,[s(v,f(i(n.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,`Horizontal scrollbar is displayed when table width exceeds the parent width.`,-1)]]),_:1},16),s(u,{onLoad:d.loadDemoData},{default:g(()=>[t(`div`,Nt,[s(x,{value:l.nodes,scrollable:``,scrollHeight:`300px`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{"min-width":`250px`}}),s(S,{field:`size`,header:`Size`,style:{"min-width":`200px`}}),s(S,{field:`type`,header:`Type 2`,style:{"min-width":`200px`}}),s(S,{field:`size`,header:`Size 2`,style:{"min-width":`200px`}}),s(S,{field:`type`,header:`Type 3`,style:{"min-width":`200px`}}),s(S,{field:`size`,header:`Size 3`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:l.code,service:[`NodeService`]},null,8,[`code`])],64)}var Ft=c(Mt,[[`render`,Pt]]),It={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" scrollable scrollHeight="270px" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" scrollable scrollHeight="270px" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" scrollable scrollHeight="270px" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},Lt={class:`card`};function Rt(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`Adding `),t(`i`,null,`scrollable`),n(` property along with a `),t(`i`,null,`scrollHeight`),n(` for the data viewport enables vertical scrolling with fixed headers.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Lt,[s(x,{value:d.nodes,scrollable:``,scrollHeight:`270px`,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var zt=c(It,[[`render`,Rt]]),Bt={data(){return{nodes:null,selectedKey:null,introCode:{basic:`
{
    '0-0': {
        partialChecked: false,
        checked: true
    }
}
`},code:{basic:`
<TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="checkbox" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="checkbox" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedKey: null
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="checkbox" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const selectedKey = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},Vt={class:`card`};function Ht(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Selection of multiple nodes via checkboxes is enabled by configuring `),t(`i`,null,`selectionMode`),n(` as `),t(`i`,null,`checkbox`),n(`.`)],-1),t(`p`,null,[n(` In checkbox selection mode, value binding should be a key-value pair where key (or the dataKey) is the node key and value is an object that has `),t(`i`,null,`checked`),n(` and `),t(`i`,null,`partialChecked`),n(` properties to represent the checked state of a node. `)],-1)]]),_:1},16),s(C,{code:d.introCode,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Vt,[s(x,{selectionKeys:d.selectedKey,"onUpdate:selectionKeys":o[0]||=e=>d.selectedKey=e,value:d.nodes,selectionMode:`checkbox`,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var Ut=c(Bt,[[`render`,Ht]]),Wt={data(){return{nodes:null,selectedKey:null,metaKey:!0,code:{basic:`
<ToggleSwitch v-model="metaKey" inputId="input-metakey" />

<TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="multiple" :metaKeySelection="metaKey" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="multiple" :metaKeySelection="metaKey" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedKey: null,
            metaKey: true
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="multiple" :metaKeySelection="metaKey" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const selectedKey = ref();
const metaKey = ref(true);
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},Gt={class:`card`},Kt={class:`flex justify-center items-center mb-6 gap-2`};function qt(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[2]||=[t(`p`,null,[n(` More than one node is selectable by setting `),t(`i`,null,`selectionMode`),n(` to `),t(`i`,null,`multiple`),n(`. By default in multiple selection mode, metaKey press (e.g. `),t(`i`,null,`⌘`),n(`) is not necessary to add to existing selections. When the optional `),t(`i`,null,`metaKeySelection`),n(` is present, behavior is changed in a way that selecting a new node requires meta key to be present. Note that in touch enabled devices, TreeTable always ignores metaKey. `)],-1),t(`p`,null,`In multiple selection mode, value binding should be a key-value pair where key is the node key and value is a boolean to indicate selection.`,-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Gt,[t(`div`,Kt,[s(I,{modelValue:d.metaKey,"onUpdate:modelValue":o[0]||=e=>d.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),o[3]||=t(`label`,{for:`input-metakey`},`MetaKey`,-1)]),s(x,{selectionKeys:d.selectedKey,"onUpdate:selectionKeys":o[1]||=e=>d.selectedKey=e,value:d.nodes,selectionMode:`multiple`,metaKeySelection:d.metaKey,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var Jt=c(Wt,[[`render`,qt]]),Yt={data(){return{nodes:null,selectedKey:null,code:{basic:`
<TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" @nodeSelect="onNodeSelect" @nodeUnselect="onNodeUnselect" :metaKeySelection="false" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" @nodeSelect="onNodeSelect" @nodeUnselect="onNodeUnselect" :metaKeySelection="false" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
        <Toast />
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedKey: null
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    },
    methods: {
        onNodeSelect(node) {
            this.$toast.add({ severity: 'success', summary: 'Node Selected', detail: node.data.name, life: 3000 });
        },
        onNodeUnselect(node) {
            this.$toast.add({ severity: 'warn', summary: 'Node Unselected', detail: node.data.name, life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" @nodeSelect="onNodeSelect" @nodeUnselect="onNodeUnselect" :metaKeySelection="false" tableStyle="min-width: 50rem">
                <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
        <Toast />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast'
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const selectedKey = ref();
const toast = useToast();
const onNodeSelect = (node) => {
    toast.add({ severity: 'success', summary: 'Node Selected', detail: node.data.name, life: 3000 });
};
const onNodeUnselect = (node) => {
    toast.add({ severity: 'warn', summary: 'Node Unselected', detail: node.data.name, life: 3000 });
};
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)},onNodeSelect(e){this.$toast.add({severity:`success`,summary:`Node Selected`,detail:e.data.name,life:3e3})},onNodeUnselect(e){this.$toast.add({severity:`warn`,summary:`Node Unselected`,detail:e.data.name,life:3e3})}}},Xt={class:`card`};function Zt(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`TreeTable provides `),t(`i`,null,`nodeSelect`),n(` and `),t(`i`,null,`nodeUnselect`),n(` events to listen selection events.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,Xt,[s(x,{selectionKeys:d.selectedKey,"onUpdate:selectionKeys":o[0]||=e=>d.selectedKey=e,value:d.nodes,selectionMode:`single`,onNodeSelect:m.onNodeSelect,onNodeUnselect:m.onNodeUnselect,metaKeySelection:!1,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`,`onNodeSelect`,`onNodeUnselect`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var Qt=c(Yt,[[`render`,Zt]]),$t={data(){return{nodes:null,selectedKey:null,metaKey:!0,code:{basic:`
<ToggleSwitch v-model="metaKey" inputId="input-metakey" />

<TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" :metaKeySelection="metaKey" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" expander style="width: 34%"></Column>
    <Column field="size" header="Size" style="width: 33%"></Column>
    <Column field="type" header="Type" style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" :metaKeySelection="metaKey" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedKey: null,
            metaKey: true
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center items-center mb-6 gap-2">
            <ToggleSwitch v-model="metaKey" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <TreeTable v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" :metaKeySelection="metaKey" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" expander style="width: 34%"></Column>
            <Column field="size" header="Size" style="width: 33%"></Column>
            <Column field="type" header="Type" style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
const selectedKey = ref();
const metaKey = ref(true);
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},en={class:`card`},tn={class:`flex justify-center items-center mb-6 gap-2`};function nn(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[2]||=[t(`p`,null,[n(`Single node selection is configured by setting `),t(`i`,null,`selectionMode`),n(` as `),t(`i`,null,`single`),n(` along with `),t(`i`,null,`selectionKeys`),n(` property to manage the selection value binding.`)],-1),t(`p`,null,[n(` By default, metaKey press (e.g. `),t(`i`,null,`⌘`),n(`) is necessary to unselect a node however this can be configured with disabling the `),t(`i`,null,`metaKeySelection`),n(` property. In touch enabled devices this option has no effect and behavior is same as setting it to false. `)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,en,[t(`div`,tn,[s(I,{modelValue:d.metaKey,"onUpdate:modelValue":o[0]||=e=>d.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),o[3]||=t(`label`,{for:`input-metakey`},`MetaKey`,-1)]),s(x,{selectionKeys:d.selectedKey,"onUpdate:selectionKeys":o[1]||=e=>d.selectedKey=e,value:d.nodes,selectionMode:`single`,metaKeySelection:d.metaKey,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var rn=c($t,[[`render`,nn]]),an={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" sortMode="multiple" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
    <Column field="size" header="Size" sortable style="width: 33%"></Column>
    <Column field="type" header="Type" sortable style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" sortMode="multiple" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
            <Column field="size" header="Size" sortable style="width: 33%"></Column>
            <Column field="type" header="Type" sortable style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" sortMode="multiple" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
            <Column field="size" header="Size" sortable style="width: 33%"></Column>
            <Column field="type" header="Type" sortable style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},on={class:`card`};function sn(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`Multiple columns can be sorted by defining `),t(`i`,null,`sortMode`),n(` as `),t(`i`,null,`multiple`),n(`. This mode requires metaKey (e.g. `),t(`i`,null,`⌘`),n(`) to be pressed when clicking a header.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,on,[s(x,{value:d.nodes,sortMode:`multiple`,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,sortable:``,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,sortable:``,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,sortable:``,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var cn=c(an,[[`render`,sn]]),$={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" sortMode="multiple" removableSort tableStyle="min-width: 50rem">
    <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
    <Column field="size" header="Size" sortable style="width: 33%"></Column>
    <Column field="type" header="Type" sortable style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" sortMode="multiple" removableSort tableStyle="min-width: 50rem">
            <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
            <Column field="size" header="Size" sortable style="width: 33%"></Column>
            <Column field="type" header="Type" sortable style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" sortMode="multiple" removableSort tableStyle="min-width: 50rem">
            <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
            <Column field="size" header="Size" sortable style="width: 33%"></Column>
            <Column field="type" header="Type" sortable style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},ln={class:`card`};function un(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`When `),t(`i`,null,`removableSort`),n(` is present, the third click removes the sorting from the column.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,ln,[s(x,{value:d.nodes,sortMode:`multiple`,removableSort:``,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,sortable:``,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,sortable:``,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,sortable:``,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var dn=c($,[[`render`,un]]),fn={data(){return{nodes:null,code:{basic:`
<TreeTable :value="nodes" tableStyle="min-width: 50rem">
    <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
    <Column field="size" header="Size" sortable style="width: 33%"></Column>
    <Column field="type" header="Type" sortable style="width: 33%"></Column>
</TreeTable>
`,options:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
            <Column field="size" header="Size" sortable style="width: 33%"></Column>
            <Column field="type" header="Type" sortable style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
        }
    },
    mounted() {
        NodeService.getTreeTableNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeTable :value="nodes" tableStyle="min-width: 50rem">
            <Column field="name" header="Name" sortable expander style="width: 34%"></Column>
            <Column field="size" header="Size" sortable style="width: 33%"></Column>
            <Column field="type" header="Type" sortable style="width: 33%"></Column>
        </TreeTable>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

onMounted(() => {
    NodeService.getTreeTableNodes().then((data) => (nodes.value = data));
});

const nodes = ref();
<\/script>
`,data:`
{
    key: '0',
    label: 'Documents',
    data: 'Documents Folder',
    icon: 'pi pi-fw pi-inbox',
    children: [
        {
            key: '0-0',
            label: 'Work',
            data: 'Work Folder',
            icon: 'pi pi-fw pi-cog',
            children: [
                { key: '0-0-0', label: 'Expenses.doc', icon: 'pi pi-fw pi-file', data: 'Expenses Document' },
                { key: '0-0-1', label: 'Resume.doc', icon: 'pi pi-fw pi-file', data: 'Resume Document' }
            ]
        },
        {
            key: '0-1',
            label: 'Home',
            data: 'Home Folder',
            icon: 'pi pi-fw pi-home',
            children: [{ key: '0-1-0', label: 'Invoices.txt', icon: 'pi pi-fw pi-file', data: 'Invoices for this month' }]
        }
    ]
},
...
`}}},methods:{loadDemoData(){b.getTreeTableNodes().then(e=>this.nodes=e)}}},pn={class:`card`};function mn(r,o,c,l,d,m){return p(),e(a,null,[s(v,f(i(r.$attrs)),{default:g(()=>[...o[0]||=[t(`p`,null,[n(`Sorting on a column is enabled by adding the `),t(`i`,null,`sortable`),n(` property.`)],-1)]]),_:1},16),s(u,{onLoad:m.loadDemoData},{default:g(()=>[t(`div`,pn,[s(x,{value:d.nodes,tableStyle:`min-width: 50rem`},{default:g(()=>[s(S,{field:`name`,header:`Name`,sortable:``,expander:``,style:{width:`34%`}}),s(S,{field:`size`,header:`Size`,sortable:``,style:{width:`33%`}}),s(S,{field:`type`,header:`Type`,sortable:``,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),s(C,{code:d.code,service:[`NodeService`]},null,8,[`code`])],64)}var hn=c(fn,[[`render`,mn]]),gn={};function _n(e,r){return p(),o(v,f(i(e.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var vn=c(gn,[[`render`,_n]]),yn={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:k,data:j(`TreeTable`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:k,data:M(`TreeTable`)},{id:`theming.preset`,label:`Built-in Presets`,component:L,data:`treetable`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:vn}]}]}}},bn={class:`doc-main`};function xn(n,r,i,o,c,l){return p(),e(a,null,[t(`div`,bn,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`TreeTable Theming`)],-1),s(_,{docs:c.docs},null,8,[`docs`])]),s(y,{docs:c.docs},null,8,[`docs`])],64)}var Sn=c(yn,[[`render`,xn]]),Cn={data(){return{docs:[{id:`import`,label:`Import`,component:Ce},{id:`basic`,label:`Basic`,component:W},{id:`dynamic_columns`,label:`Dynamic Columns`,component:ue},{id:`controlled`,label:`Controlled`,component:oe},{id:`template`,label:`Template`,component:Re},{id:`size`,label:`Size`,component:Me},{id:`grid_lines`,label:`Grid Lines`,component:be},{id:`loading`,label:`Loading`,children:[{id:`loading_mask`,label:`Mask`,component:He},{id:`loading_skeleton`,label:`Skeleton`,component:Ke}]},{id:`pagination`,label:`Pagination`,children:[{id:`paginator_basic`,label:`Basic`,component:Xe},{id:`paginator_template`,label:`Template`,component:ct},{id:`paginator_headless`,label:`Headless`,component:it}]},{id:`sort`,label:`Sort`,children:[{id:`single_sort`,label:`Single Column`,component:hn},{id:`multiple_sort`,label:`Multiple Columns`,component:cn},{id:`removable_sort`,label:`Removable Sort`,component:dn}]},{id:`filter`,label:`Filter`,component:ge},{id:`selection`,label:`Selection`,children:[{id:`single_row_selection`,label:`Single`,component:rn},{id:`multiple_rows_selection`,label:`Multiple`,component:Jt},{id:`checkbox_row_selection`,label:`Checkbox`,component:Ut},{id:`row_selection_events`,label:`Events`,component:Qt}]},{id:`lazy_load`,label:`Lazy Load`,component:De},{id:`scroll`,label:`Scroll`,children:[{id:`vertical_scroll`,label:`Vertical`,component:zt},{id:`flex_scroll`,label:`Flexible`,component:Dt},{id:`horizontal_scroll`,label:`Horizontal`,component:Ft},{id:`frozen_columns`,label:`Frozen Columns`,component:jt}]},{id:`column_resize`,label:`Column Resize`,children:[{id:`resize_fitmode`,label:`Fit Mode`,component:Ct},{id:`resize_expandmode`,label:`Expand Mode`,component:yt}]},{id:`column_toggle`,label:`Column Toggle`,component:Y},{id:`contextmenu`,label:`ContextMenu`,component:ne},{id:`accessibility`,label:`Accessibility`,component:B}],ptComponent:ht,themingDoc:Sn}}};function wn(e,t,n,r,i,a){return p(),o(A,{title:`Vue TreeTable Component`,header:`TreeTable`,description:`TreeTable is used to display hierarchical data in tabular format.`,componentDocs:i.docs,apiDocs:[`TreeTable`,`Column`,`TreeNode`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Tn=c(Cn,[[`render`,wn]]);export{Tn as default};