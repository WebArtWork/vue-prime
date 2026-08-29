import{B as e,Ft as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BcBuM-rB.js";import{t as m}from"./D_LZfyC-.js";import{t as h}from"./5-WTSFJy.js";import{t as g}from"./Bu2I9Izl.js";import{t as _}from"./bR3Q6nm6.js";import{t as v}from"./NsQ0n4af.js";import{t as y}from"./DeVE6QBJ.js";import{t as b}from"./RdVSowL4.js";import{t as x}from"./B3_Q5PCu.js";import{t as S}from"./BDNMzG2s.js";import{c as C,s as w,t as T}from"#entry";import{n as E,r as D,t as O}from"./YJ0vMrr-.js";import{n as k,t as ee}from"./UnDkH7mC.js";import{t as A}from"./DL-XYGXz.js";import{n as j,r as M,t as N}from"./Dnb0vtka.js";import{t as te}from"./CIbnC4CV.js";import{t as P}from"./CiMBWsLk.js";import{t as F}from"./B8sfRYd1.js";import{n as I}from"./tYVVEY5M.js";import{t as L}from"./CUuYyoPH.js";var R={};function z(e,t){let n=w,s=D;return i(),a(s,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[3]||=l(`h3`,null,`Screen Reader`,-1),t[4]||=l(`p`,null,[u(` DataTable uses a `),l(`i`,null,`treegrid`),u(` element whose attributes can be extended with the `),l(`i`,null,`tableProps`),u(` option. This property allows passing aria roles and attributes like `),l(`i`,null,`aria-label`),u(` and `),l(`i`,null,`aria-describedby`),u(` to define the table for readers. Default role of the table is `),l(`i`,null,`table`),u(`. Header, body and footer elements use `),l(`i`,null,`rowgroup`),u(`, rows use `),l(`i`,null,`row`),u(` role, header cells have `),l(`i`,null,`columnheader`),u(` and body cells use `),l(`i`,null,`cell`),u(` roles. Sortable headers utilizer `),l(`i`,null,`aria-sort`),u(` attribute either set to "ascending" or "descending". `)],-1),t[5]||=l(`p`,null,[u(`Row elements manage `),l(`i`,null,`aria-expanded`),u(` for state along with `),l(`i`,null,`aria-posinset`),u(`, `),l(`i`,null,`aria-setsize`),u(` and `),l(`i`,null,`aria-level`),u(` attribute to define the hierachy.`)],-1),t[6]||=l(`p`,null,[u(`When selection is enabled, `),l(`i`,null,`aria-selected`),u(` is set to true on a row. In checkbox mode, TreeTable component uses a hidden native checkbox element.`)],-1),t[7]||=l(`p`,null,`Editable cells use custom templating so you need to manage aria roles and attributes manually if required.`,-1),l(`p`,null,[t[1]||=u(`Paginator is a standalone component used inside the DataTable, refer to the `,-1),f(n,{to:`/paginator`},{default:r(()=>[...t[0]||=[u(`paginator`,-1)]]),_:1}),t[2]||=u(` for more information about the accessibility features.`,-1)]),t[8]||=l(`h3`,null,`Sortable Headers Keyboard Support`,-1),t[9]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves through the headers.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Sorts the column.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Sorts the column.`)])])])],-1),t[10]||=l(`h3`,null,`Keyboard Support`,-1),t[11]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,` Moves focus to the first selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the next focusable element in the page tab sequence. `)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`tab`)]),l(`td`,null,` Moves focus to the last selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the previous focusable element in the page tab sequence. `)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Selects the focused treenode.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Selects the focused treenode.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`Moves focus to the next treenode.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`up arrow`)]),l(`td`,null,`Moves focus to the previous treenode.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`right arrow`)]),l(`td`,null,`If node is closed, opens the node otherwise moves focus to the first child node.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`left arrow`)]),l(`td`,null,`If node is open, closes the node otherwise moves focus to the parent node.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`home`)]),l(`td`,null,`Moves focus to the first same-level node.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`end`)]),l(`td`,null,`Moves focus to the last same-level node.`)])])])],-1)]),_:1},16)}var B=S(R,[[`render`,z]]),V={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},H={class:`card`};function U(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`TreeTable requires a collection of `),l(`i`,null,`TreeNode`),u(` instances as a `),l(`i`,null,`value`),u(` and `),l(`i`,null,`Column`),u(` components as children for the representation. The column with the element to toggle a node should have `),l(`i`,null,`expander`),u(` enabled.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,H,[f(_,{value:p.nodes,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var W=S(V,[[`render`,U]]),G={data(){return{nodes:null,selectedColumns:null,columns:null,code:{basic:`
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
`}}},created(){this.columns=[{field:`size`,header:`Size`},{field:`type`,header:`Type`}],this.selectedColumns=this.columns},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)},onToggle(e){this.selectedColumns=this.columns.filter(t=>e.includes(t))}}},K={class:`card`},q={style:{"text-align":`left`}};function J(t,o,u,p,m,h){let g=D,v=_,y=I,b=x,S=C,w=A;return i(),s(c,null,[f(g,n(d(t.$attrs)),{default:r(()=>[...o[0]||=[l(`p`,null,`Column visibility based on a condition can be implemented with dynamic columns, in this sample a MultiSelect is used to manage the visible columns.`,-1)]]),_:1},16),f(S,{onLoad:h.loadDemoData},{default:r(()=>[l(`div`,K,[f(b,{value:m.nodes,tableStyle:`min-width: 50rem`},{header:r(()=>[l(`div`,q,[f(v,{modelValue:m.selectedColumns,"onUpdate:modelValue":h.onToggle,options:m.columns,optionLabel:`header`,class:`w-full sm:w-64`,display:`chip`},null,8,[`modelValue`,`onUpdate:modelValue`,`options`])])]),default:r(()=>[f(y,{field:`name`,header:`Name`,expander:!0}),(i(!0),s(c,null,e(m.selectedColumns,e=>(i(),a(y,{key:e.field,field:e.field,header:e.header},null,8,[`field`,`header`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(w,{code:m.code,service:[`NodeService`]},null,8,[`code`])],64)}var Y=S(G,[[`render`,J]]),X={data(){return{nodes:null,selectedNode:null,menuModel:[{label:`View`,icon:`pi pi-fw pi-search`,command:()=>this.viewNode(this.selectedNode)},{label:`Delete`,icon:`pi pi-fw pi-times`,command:()=>this.deleteNode(this.selectedNode)}],code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)},onRowContextMenu(e){this.$refs.cm.show(e.originalEvent)},viewNode(e){this.$toast.add({severity:`info`,summary:`Node Selected`,detail:e.data.name,life:3e3})},deleteNode(e){this.nodes=this.filterNodes(this.nodes,e.key),this.$toast.add({severity:`error`,summary:`Node Deleted`,detail:e.data.name,life:3e3}),this.selectedNode=null},filterNodes(e,t){return e.map(e=>{if(e.key===t)return null;if(e.children){let n=this.filterNodes(e.children,t);return{...e,children:n}}return e}).filter(e=>e!==null)}}},Z={class:`card`};function Q(e,t,a,o,m,h){let g=D,_=p,v=I,y=x,b=C,S=A;return i(),s(c,null,[f(g,n(d(e.$attrs)),{default:r(()=>[...t[2]||=[l(`p`,null,[u(` TreeTable has exclusive integration with ContextMenu using the `),l(`i`,null,`contextMenu`),u(` event to open a menu on right click along with `),l(`i`,null,`contextMenuSelection`),u(` property and `),l(`i`,null,`row-contextmenu`),u(` event to control the selection via the menu. `)],-1)]]),_:1},16),f(b,{onLoad:h.loadDemoData},{default:r(()=>[l(`div`,Z,[f(_,{ref:`cm`,model:m.menuModel,onHide:t[0]||=e=>m.selectedNode=null},null,8,[`model`]),f(y,{contextMenuSelection:m.selectedNode,"onUpdate:contextMenuSelection":t[1]||=e=>m.selectedNode=e,value:m.nodes,contextMenu:``,onRowContextmenu:h.onRowContextMenu,tableStyle:`min-width: 50rem`},{default:r(()=>[f(v,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(v,{field:`size`,header:`Size`,style:{width:`33%`}}),f(v,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`contextMenuSelection`,`value`,`onRowContextmenu`])])]),_:1},8,[`onLoad`]),f(S,{code:m.code,service:[`NodeService`]},null,8,[`code`])],64)}var ne=S(X,[[`render`,Q]]),re={data(){return{nodes:null,expandedKeys:{},code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)},toggleApplications(){let e={...this.expandedKeys};e[0]?delete e[0]:e[0]=!0,this.expandedKeys=e}}},ie={class:`card`};function ae(e,t,a,o,p,m){let h=D,g=T,_=I,v=x,y=C,b=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[1]||=[l(`p`,null,[u(`Expansion state is controlled with `),l(`i`,null,`expandedKeys`),u(` property. The `),l(`i`,null,`expandedKeys`),u(` should be an object whose keys refer to the node key and values represent the expanded state e.g. `),l(`i`,null,`{'0-0': true}`),u(`.`)],-1)]]),_:1},16),f(y,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,ie,[f(g,{onClick:m.toggleApplications,label:`Toggle Applications`},null,8,[`onClick`]),f(v,{expandedKeys:p.expandedKeys,"onUpdate:expandedKeys":t[0]||=e=>p.expandedKeys=e,value:p.nodes,class:`mt-6`,tableStyle:`min-width: 50rem`},{default:r(()=>[f(_,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(_,{field:`size`,header:`Size`,style:{width:`33%`}}),f(_,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`expandedKeys`,`value`])])]),_:1},8,[`onLoad`]),f(b,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var oe=S(re,[[`render`,ae]]),se={data(){return{nodes:null,columns:null,code:{basic:`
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
`}}},created(){this.columns=[{field:`name`,header:`Name`,expander:!0},{field:`size`,header:`Size`},{field:`type`,header:`Type`}]},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},ce={class:`card`};function le(t,o,u,p,m,h){let g=D,_=I,v=x,y=C,b=A;return i(),s(c,null,[f(g,n(d(t.$attrs)),{default:r(()=>[...o[0]||=[l(`p`,null,`Columns can be created programmatically.`,-1)]]),_:1},16),f(y,{onLoad:h.loadDemoData},{default:r(()=>[l(`div`,ce,[f(v,{value:m.nodes,tableStyle:`min-width: 50rem`},{default:r(()=>[(i(!0),s(c,null,e(m.columns,e=>(i(),a(_,{key:e.field,field:e.field,header:e.header,expander:e.expander},null,8,[`field`,`header`,`expander`]))),128))]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(b,{code:m.code,service:[`NodeService`]},null,8,[`code`])],64)}var ue=S(se,[[`render`,le]]),de={data(){return{nodes:null,filters:{},filterMode:{label:`Lenient`,value:`lenient`},filterOptions:[{label:`Lenient`,value:`lenient`},{label:`Strict`,value:`strict`}],code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},fe={class:`card`},pe={class:`flex justify-center mb-6`},me={class:`flex justify-end`};function he(e,t,a,o,p,m){let _=D,y=v,b=F,S=g,w=h,T=I,E=x,O=C,k=A;return i(),s(c,null,[f(_,n(d(e.$attrs)),{default:r(()=>[...t[5]||=[l(`p`,null,[u(` Filtering is enabled by adding the `),l(`i`,null,`filter`),u(` property to a Column. The `),l(`i`,null,`filterMode`),u(` specifies the filtering strategy, in `),l(`i`,null,`lenient`),u(` mode when the query matches a node, children of the node are not searched further as all descendants of the node are included. On the other hand, in `),l(`i`,null,`strict`),u(` mode when the query matches a node, filtering continues on all descendants. A general filled called `),l(`i`,null,`globalFilter`),u(` is also provided to search all columns that support filtering. `)],-1)]]),_:1},16),f(O,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,fe,[l(`div`,pe,[f(y,{modelValue:p.filterMode,"onUpdate:modelValue":t[0]||=e=>p.filterMode=e,optionLabel:`label`,dataKey:`label`,options:p.filterOptions},null,8,[`modelValue`,`options`])]),f(E,{value:p.nodes,filters:p.filters,filterMode:p.filterMode.value},{header:r(()=>[l(`div`,me,[f(w,null,{default:r(()=>[f(b,{class:`pi pi-search`}),f(S,{modelValue:p.filters.global,"onUpdate:modelValue":t[1]||=e=>p.filters.global=e,placeholder:`Global Search`},null,8,[`modelValue`])]),_:1})])]),empty:r(()=>[...t[6]||=[u(` No customers found.`,-1)]]),default:r(()=>[f(T,{field:`name`,header:`Name`,expander:``,style:{"min-width":`12rem`}},{filter:r(()=>[f(S,{modelValue:p.filters.name,"onUpdate:modelValue":t[2]||=e=>p.filters.name=e,type:`text`,placeholder:`Filter by name`},null,8,[`modelValue`])]),_:1}),f(T,{field:`size`,header:`Size`,style:{"min-width":`12rem`}},{filter:r(()=>[f(S,{modelValue:p.filters.size,"onUpdate:modelValue":t[3]||=e=>p.filters.size=e,type:`text`,placeholder:`Filter by size`},null,8,[`modelValue`])]),_:1}),f(T,{field:`type`,header:`Type`,style:{"min-width":`12rem`}},{filter:r(()=>[f(S,{modelValue:p.filters.type,"onUpdate:modelValue":t[4]||=e=>p.filters.type=e,type:`text`,placeholder:`Filter by type`},null,8,[`modelValue`])]),_:1})]),_:1},8,[`value`,`filters`,`filterMode`])])]),_:1},8,[`onLoad`]),f(k,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var ge=S(de,[[`render`,he]]),_e={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},ve={class:`card`};function ye(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Enabling `),l(`i`,null,`showGridlines`),u(` displays grid lines.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,ve,[f(_,{value:p.nodes,showGridlines:``,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var be=S(_e,[[`render`,ye]]),xe={data(){return{code:{basic:`
import TreeTable from '@wawjs/vue-prime/treetable';
import Column from '@wawjs/vue-prime/column';
`}}}};function Se(e,t,r,a,o,l){let u=D,p=A;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ce=S(xe,[[`render`,Se]]),we={data(){return{nodes:null,rows:10,loading:!1,totalRecords:0,code:{basic:`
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
`}}},methods:{loadDemoData(){this.loading=!0,setTimeout(()=>{this.loading=!1,this.nodes=this.loadNodes(0,this.rows),this.totalRecords=1e3},1e3)},onExpand(e){e.children||(this.loading=!0,setTimeout(()=>{let t={...e};t.children=[{data:{name:t.data.name+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`File`}},{data:{name:t.data.name+` - 1`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`File`}}];let n=this.nodes.map(n=>(n.key===e.key&&(n=t),n));this.loading=!1,this.nodes=n},250))},onPage(e){this.loading=!0,setTimeout(()=>{this.loading=!1,this.nodes=this.loadNodes(e.first,this.rows)},1e3)},loadNodes(e,t){let n=[];for(let r=0;r<t;r++){let t={key:e+r,data:{name:`Item `+(e+r),size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+(e+r)},leaf:!1};n.push(t)}return n}}},Te={class:`card`};function Ee(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Lazy mode is handy to deal with large datasets, instead of loading the entire data, small chunks of data is loaded by invoking corresponding callbacks everytime `),l(`i`,null,`paging`),u(`, `),l(`i`,null,`sorting`),u(` and `),l(`i`,null,`filtering`),u(` occurs. Sample below imitates lazy loading data from a remote datasource using an in-memory list and timeouts to mimic network connection. `)],-1),l(`p`,null,[u(` Enabling the `),l(`i`,null,`lazy`),u(` property and assigning the logical number of rows to `),l(`i`,null,`totalRecords`),u(` by doing a projection query are the key elements of the implementation so that paginator displays the UI assuming there are actually records of totalRecords size although in reality they are not present on page, only the records that are displayed on the current page exist. `)],-1),l(`p`,null,[u(`In addition, only the root elements should be loaded, children can be loaded on demand using `),l(`i`,null,`nodeExpand`),u(` callback.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Te,[f(_,{value:p.nodes,lazy:!0,paginator:!0,rows:p.rows,loading:p.loading,onNodeExpand:m.onExpand,onPage:m.onPage,totalRecords:p.totalRecords,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``}),f(g,{field:`size`,header:`Size`}),f(g,{field:`type`,header:`Type`})]),_:1},8,[`value`,`rows`,`loading`,`onNodeExpand`,`onPage`,`totalRecords`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code},null,8,[`code`])],64)}var De=S(we,[[`render`,Ee]]),Oe={data(){return{nodes:null,size:{label:`Normal`,value:`normal`},sizeOptions:[{label:`Small`,value:`small`},{label:`Normal`,value:`normal`},{label:`Large`,value:`large`}],code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},ke={class:`card`},Ae={class:`flex justify-center mb-6`};function je(e,t,a,o,u,p){let m=D,h=v,g=I,_=x,y=C,b=A;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[1]||=[l(`p`,null,`In addition to a regular table, alternatives with alternative sizes are available.`,-1)]]),_:1},16),f(y,{onLoad:p.loadDemoData},{default:r(()=>[l(`div`,ke,[l(`div`,Ae,[f(h,{modelValue:u.size,"onUpdate:modelValue":t[0]||=e=>u.size=e,options:u.sizeOptions,optionLabel:`label`,dataKey:`label`},null,8,[`modelValue`,`options`])]),f(_,{value:u.nodes,size:u.size.value,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`,`size`])])]),_:1},8,[`onLoad`]),f(b,{code:u.code,service:[`NodeService`]},null,8,[`code`])],64)}var Me=S(Oe,[[`render`,je]]),Ne={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},Pe={class:`card`},Fe={class:`flex flex-wrap gap-2`},Ie={class:`flex justify-start`};function Le(e,t,a,o,p,m){let h=D,g=I,_=T,v=x,y=C,b=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Custom content at `),l(`i`,null,`header`),u(` and `),l(`i`,null,`footer`),u(` slots are supported via templating.`)],-1)]]),_:1},16),f(y,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Pe,[f(v,{value:p.nodes,tableStyle:`min-width: 50rem`},{header:r(()=>[...t[1]||=[l(`div`,{class:`text-xl font-bold`},`File Viewer`,-1)]]),footer:r(()=>[l(`div`,Ie,[f(_,{icon:`pi pi-refresh`,label:`Reload`,severity:`warn`})])]),default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`250px`}}),f(g,{field:`size`,header:`Size`,style:{width:`150px`}}),f(g,{field:`type`,header:`Type`,style:{width:`150px`}}),f(g,{style:{width:`10rem`}},{body:r(()=>[l(`div`,Fe,[f(_,{type:`button`,icon:`pi pi-search`,rounded:``}),f(_,{type:`button`,icon:`pi pi-pencil`,rounded:``,severity:`success`})])]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(b,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var Re=S(Ne,[[`render`,Le]]),ze={data(){return{nodes:null,loading:!1,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},Be={class:`card`};function Ve(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`The `),l(`i`,null,`loading`),u(` property enables a loading mask overlay on the TreeTable to indicate data is being processed.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Be,[f(_,{value:p.nodes,loading:!0,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var He=S(ze,[[`render`,Ve]]),Ue={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){this.nodes=Array.from({length:10}).map((e,t)=>({id:t.toString()}))}}},We={class:`card`};function Ge(e,t,a,o,u,p){let m=D,h=y,g=I,_=x,v=C,b=A;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Skeleton component can be used as a placeholder during the loading process.`,-1)]]),_:1},16),f(v,{onLoad:p.loadDemoData},{default:r(()=>[l(`div`,We,[f(_,{value:u.nodes,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,style:{width:`34%`}},{body:r(()=>[f(h)]),_:1}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}},{body:r(()=>[f(h)]),_:1}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}},{body:r(()=>[f(h)]),_:1})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(b,{code:u.code},null,8,[`code`])],64)}var Ke=S(Ue,[[`render`,Ge]]),qe={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){let e=[];for(let t=0;t<50;t++){let n={key:t,data:{name:`Item `+t,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t},children:[{key:t+` - 0`,data:{name:`Item `+t+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t}}]};e.push(n)}this.nodes=e}}},Je={class:`card`};function Ye(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Pagination is enabled by adding `),l(`i`,null,`paginator`),u(` property and defining `),l(`i`,null,`rows`),u(` per page.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Je,[f(_,{value:p.nodes,paginator:!0,rows:5,rowsPerPageOptions:[5,10,25],tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code},null,8,[`code`])],64)}var Xe=S(qe,[[`render`,Ye]]),Ze={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){let e=[];for(let t=0;t<50;t++){let n={key:t,data:{name:`Item `+t,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t},children:[{key:t+` - 0`,data:{name:`Item `+t+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t}}]};e.push(n)}this.nodes=e}}},Qe={class:`card`},$e={class:`flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between`},et={class:`text-color font-medium`},tt={class:`hidden sm:block`},nt={class:`block sm:hidden`};function rt(e,a,o,p,m,h){let g=D,_=I,v=T,y=x,b=C,S=A;return i(),s(c,null,[f(g,n(d(e.$attrs)),{default:r(()=>[...a[0]||=[l(`p`,null,[u(`Pagination is enabled by adding `),l(`i`,null,`paginator`),u(` property and defining `),l(`i`,null,`rows`),u(` per page.`)],-1)]]),_:1},16),f(b,{onLoad:h.loadDemoData},{default:r(()=>[l(`div`,Qe,[f(y,{value:m.nodes,paginator:!0,rows:5,rowsPerPageOptions:[5,10,25],tableStyle:`min-width: 50rem`},{paginatorcontainer:r(({first:e,last:n,page:r,pageCount:i,prevPageCallback:a,nextPageCallback:o,totalRecords:s})=>[l(`div`,$e,[f(v,{icon:`pi pi-chevron-left`,rounded:``,text:``,onClick:a,disabled:r===0},null,8,[`onClick`,`disabled`]),l(`div`,et,[l(`span`,tt,`Showing `+t(e)+` to `+t(n)+` of `+t(s),1),l(`span`,nt,`Page `+t(r+1)+` of `+t(i),1)]),f(v,{icon:`pi pi-chevron-right`,rounded:``,text:``,onClick:o,disabled:r===i-1},null,8,[`onClick`,`disabled`])])]),default:r(()=>[f(_,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(_,{field:`size`,header:`Size`,style:{width:`33%`}}),f(_,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(S,{code:m.code},null,8,[`code`])],64)}var it=S(Ze,[[`render`,rt]]),at={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){let e=[];for(let t=0;t<50;t++){let n={key:t,data:{name:`Item `+t,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t},children:[{key:t+` - 0`,data:{name:`Item `+t+` - 0`,size:Math.floor(Math.random()*1e3)+1+`kb`,type:`Type `+t}}]};e.push(n)}this.nodes=e}}},ot={class:`card`};function st(e,t,a,o,p,m){let h=w,g=D,_=T,v=I,y=x,b=C,S=A;return i(),s(c,null,[f(g,n(d(e.$attrs)),{default:r(()=>[l(`p`,null,[t[1]||=u(` Paginator UI is customized using the `,-1),t[2]||=l(`i`,null,`paginatorTemplate`,-1),t[3]||=u(` property. Each element can also be customized further with your own UI to replace the default one, refer to the `,-1),f(h,{to:`/paginator`},{default:r(()=>[...t[0]||=[u(`Paginator`,-1)]]),_:1}),t[4]||=u(` component for more information about the advanced customization options. `,-1)])]),_:1},16),f(b,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,ot,[f(y,{value:p.nodes,paginator:!0,rows:5,rowsPerPageOptions:[5,10,25,50],paginatorTemplate:`RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,currentPageReportTemplate:`{first} to {last} of {totalRecords}`,tableStyle:`min-width: 50rem`},{paginatorstart:r(()=>[f(_,{type:`button`,icon:`pi pi-refresh`,text:``})]),paginatorend:r(()=>[f(_,{type:`button`,icon:`pi pi-download`,text:``})]),default:r(()=>[f(v,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(v,{field:`size`,header:`Size`,style:{width:`33%`}}),f(v,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(S,{code:p.code},null,8,[`code`])],64)}var ct=S(at,[[`render`,st]]),lt={data(){return{nodes:null,docs:[{data:N(`TreeTable`),key:`TreeTable`},{data:N(`Column`),key:`Column`}]}},mounted(){L.getTreeTableNodes().then(e=>this.nodes=e)}};function ut(e,t,n,o,s,c){let l=I,u=x,d=te;return i(),a(d,{docs:s.docs},{default:r(()=>[f(u,{value:s.nodes,tableStyle:`min-width: 30rem`},{default:r(()=>[f(l,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(l,{field:`size`,header:`Size`,style:{width:`33%`}}),f(l,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])]),_:1},8,[`docs`])}var dt=S(lt,[[`render`,ut]]),ft={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:dt},{id:`pt.doc.treetable`,label:`TreeTable PT Options`,component:k,data:N(`TreeTable`)},{id:`pt.doc.column`,label:`Column PT Options`,component:k,data:N(`Column`)}]}}},pt={class:`doc-main`};function mt(e,t,n,r,a,o){let u=E,d=O;return i(),s(c,null,[l(`div`,pt,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`TreeTable Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ht=S(ft,[[`render`,mt]]),gt={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},_t={class:`card`};function vt(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Setting `),l(`i`,null,`columnResizeMode`),u(` as `),l(`i`,null,`expand`),u(` changes the table width as well.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,_t,[f(_,{value:p.nodes,resizableColumns:!0,columnResizeMode:`expand`,showGridlines:``,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``}),f(g,{field:`size`,header:`Size`}),f(g,{field:`type`,header:`Type`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var yt=S(gt,[[`render`,vt]]),bt={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},xt={class:`card`};function St(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Columns can be resized with drag and drop when `),l(`i`,null,`resizableColumns`),u(` is enabled. Default resize mode is `),l(`i`,null,`fit`),u(` that does not change the overall table width. `)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,xt,[f(_,{value:p.nodes,resizableColumns:!0,showGridlines:``,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``}),f(g,{field:`size`,header:`Size`}),f(g,{field:`type`,header:`Type`})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var Ct=S(bt,[[`render`,St]]),wt={data(){return{nodes:null,dialogVisible:!1,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},Tt={class:`card flex justify-center`};function Et(e,t,a,o,u,p){let h=D,g=T,_=I,v=x,y=m,b=C,S=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[3]||=[l(`p`,null,` Flex scroll feature makes the scrollable viewport section dynamic instead of a fixed value so that it can grow or shrink relative to the parent size of the table. Click the button below to display a maximizable Dialog where data viewport adjusts itself according to the size changes. `,-1)]]),_:1},16),f(b,{onLoad:p.loadDemoData},{default:r(()=>[l(`div`,Tt,[f(g,{label:`Show`,icon:`pi pi-external-link`,onClick:t[0]||=e=>u.dialogVisible=!0}),f(y,{visible:u.dialogVisible,"onUpdate:visible":t[2]||=e=>u.dialogVisible=e,header:`Flex Scroll`,style:{width:`75vw`},maximizable:``,modal:``,contentStyle:{height:`300px`}},{footer:r(()=>[f(g,{label:`Ok`,icon:`pi pi-check`,onClick:t[1]||=e=>u.dialogVisible=!1})]),default:r(()=>[f(v,{value:u.nodes,scrollable:!0,scrollHeight:`flex`,tableStyle:`min-width: 50rem`},{default:r(()=>[f(_,{field:`name`,header:`Name`,expander:!0,style:{"min-width":`200px`}}),f(_,{field:`size`,header:`Size`,style:{"min-width":`200px`}}),f(_,{field:`type`,header:`Type`,style:{"min-width":`200px`}})]),_:1},8,[`value`])]),_:1},8,[`visible`])])]),_:1},8,[`onLoad`]),f(S,{code:u.code,service:[`NodeService`]},null,8,[`code`])],64)}var Dt=S(wt,[[`render`,Et]]),Ot={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},kt={class:`card`};function At(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`A column can be fixed during horizontal scrolling by enabling the `),l(`i`,null,`frozen`),u(` property on a Column. The location is defined with the `),l(`i`,null,`alignFrozen`),u(` that can be `),l(`i`,null,`left`),u(` or `),l(`i`,null,`right`),u(`.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,kt,[f(_,{value:p.nodes,scrollable:``,scrollHeight:`300px`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,frozen:``,style:{"min-width":`250px`},class:`font-bold`}),f(g,{field:`size`,header:`Size`,style:{"min-width":`200px`}}),f(g,{field:`type`,header:`Type 2`,style:{"min-width":`200px`}}),f(g,{field:`size`,header:`Size 2`,style:{"min-width":`200px`}}),f(g,{field:`type`,header:`Type 3`,style:{"min-width":`200px`}}),f(g,{field:`size`,header:`Size 3`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var jt=S(Ot,[[`render`,At]]),Mt={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},Nt={class:`card`};function Pt(e,t,a,o,u,p){let m=D,h=I,g=x,_=C,v=A;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Horizontal scrollbar is displayed when table width exceeds the parent width.`,-1)]]),_:1},16),f(_,{onLoad:p.loadDemoData},{default:r(()=>[l(`div`,Nt,[f(g,{value:u.nodes,scrollable:``,scrollHeight:`300px`},{default:r(()=>[f(h,{field:`name`,header:`Name`,expander:``,style:{"min-width":`250px`}}),f(h,{field:`size`,header:`Size`,style:{"min-width":`200px`}}),f(h,{field:`type`,header:`Type 2`,style:{"min-width":`200px`}}),f(h,{field:`size`,header:`Size 2`,style:{"min-width":`200px`}}),f(h,{field:`type`,header:`Type 3`,style:{"min-width":`200px`}}),f(h,{field:`size`,header:`Size 3`,style:{"min-width":`200px`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(v,{code:u.code,service:[`NodeService`]},null,8,[`code`])],64)}var Ft=S(Mt,[[`render`,Pt]]),It={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},Lt={class:`card`};function Rt(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Adding `),l(`i`,null,`scrollable`),u(` property along with a `),l(`i`,null,`scrollHeight`),u(` for the data viewport enables vertical scrolling with fixed headers.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Lt,[f(_,{value:p.nodes,scrollable:``,scrollHeight:`270px`,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var zt=S(It,[[`render`,Rt]]),Bt={data(){return{nodes:null,selectedKey:null,introCode:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},Vt={class:`card`};function Ht(e,t,a,o,p,m){let h=D,g=A,_=I,v=x,y=C;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[1]||=[l(`p`,null,[u(`Selection of multiple nodes via checkboxes is enabled by configuring `),l(`i`,null,`selectionMode`),u(` as `),l(`i`,null,`checkbox`),u(`.`)],-1),l(`p`,null,[u(` In checkbox selection mode, value binding should be a key-value pair where key (or the dataKey) is the node key and value is an object that has `),l(`i`,null,`checked`),u(` and `),l(`i`,null,`partialChecked`),u(` properties to represent the checked state of a node. `)],-1)]]),_:1},16),f(g,{code:p.introCode,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),f(y,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Vt,[f(v,{selectionKeys:p.selectedKey,"onUpdate:selectionKeys":t[0]||=e=>p.selectedKey=e,value:p.nodes,selectionMode:`checkbox`,tableStyle:`min-width: 50rem`},{default:r(()=>[f(_,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(_,{field:`size`,header:`Size`,style:{width:`33%`}}),f(_,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`])])]),_:1},8,[`onLoad`]),f(g,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var Ut=S(Bt,[[`render`,Ht]]),Wt={data(){return{nodes:null,selectedKey:null,metaKey:!0,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},Gt={class:`card`},Kt={class:`flex justify-center items-center mb-6 gap-2`};function qt(e,t,a,o,p,m){let h=D,g=b,_=I,v=x,y=C,S=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[2]||=[l(`p`,null,[u(` More than one node is selectable by setting `),l(`i`,null,`selectionMode`),u(` to `),l(`i`,null,`multiple`),u(`. By default in multiple selection mode, metaKey press (e.g. `),l(`i`,null,`⌘`),u(`) is not necessary to add to existing selections. When the optional `),l(`i`,null,`metaKeySelection`),u(` is present, behavior is changed in a way that selecting a new node requires meta key to be present. Note that in touch enabled devices, TreeTable always ignores metaKey. `)],-1),l(`p`,null,`In multiple selection mode, value binding should be a key-value pair where key is the node key and value is a boolean to indicate selection.`,-1)]]),_:1},16),f(y,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Gt,[l(`div`,Kt,[f(g,{modelValue:p.metaKey,"onUpdate:modelValue":t[0]||=e=>p.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),t[3]||=l(`label`,{for:`input-metakey`},`MetaKey`,-1)]),f(v,{selectionKeys:p.selectedKey,"onUpdate:selectionKeys":t[1]||=e=>p.selectedKey=e,value:p.nodes,selectionMode:`multiple`,metaKeySelection:p.metaKey,tableStyle:`min-width: 50rem`},{default:r(()=>[f(_,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(_,{field:`size`,header:`Size`,style:{width:`33%`}}),f(_,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),f(S,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var Jt=S(Wt,[[`render`,qt]]),Yt={data(){return{nodes:null,selectedKey:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)},onNodeSelect(e){this.$toast.add({severity:`success`,summary:`Node Selected`,detail:e.data.name,life:3e3})},onNodeUnselect(e){this.$toast.add({severity:`warn`,summary:`Node Unselected`,detail:e.data.name,life:3e3})}}},Xt={class:`card`};function Zt(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[1]||=[l(`p`,null,[u(`TreeTable provides `),l(`i`,null,`nodeSelect`),u(` and `),l(`i`,null,`nodeUnselect`),u(` events to listen selection events.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,Xt,[f(_,{selectionKeys:p.selectedKey,"onUpdate:selectionKeys":t[0]||=e=>p.selectedKey=e,value:p.nodes,selectionMode:`single`,onNodeSelect:m.onNodeSelect,onNodeUnselect:m.onNodeUnselect,metaKeySelection:!1,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`,`onNodeSelect`,`onNodeUnselect`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var Qt=S(Yt,[[`render`,Zt]]),$t={data(){return{nodes:null,selectedKey:null,metaKey:!0,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},en={class:`card`},tn={class:`flex justify-center items-center mb-6 gap-2`};function nn(e,t,a,o,p,m){let h=D,g=b,_=I,v=x,y=C,S=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[2]||=[l(`p`,null,[u(`Single node selection is configured by setting `),l(`i`,null,`selectionMode`),u(` as `),l(`i`,null,`single`),u(` along with `),l(`i`,null,`selectionKeys`),u(` property to manage the selection value binding.`)],-1),l(`p`,null,[u(` By default, metaKey press (e.g. `),l(`i`,null,`⌘`),u(`) is necessary to unselect a node however this can be configured with disabling the `),l(`i`,null,`metaKeySelection`),u(` property. In touch enabled devices this option has no effect and behavior is same as setting it to false. `)],-1)]]),_:1},16),f(y,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,en,[l(`div`,tn,[f(g,{modelValue:p.metaKey,"onUpdate:modelValue":t[0]||=e=>p.metaKey=e,inputId:`input-metakey`},null,8,[`modelValue`]),t[3]||=l(`label`,{for:`input-metakey`},`MetaKey`,-1)]),f(v,{selectionKeys:p.selectedKey,"onUpdate:selectionKeys":t[1]||=e=>p.selectedKey=e,value:p.nodes,selectionMode:`single`,metaKeySelection:p.metaKey,tableStyle:`min-width: 50rem`},{default:r(()=>[f(_,{field:`name`,header:`Name`,expander:``,style:{width:`34%`}}),f(_,{field:`size`,header:`Size`,style:{width:`33%`}}),f(_,{field:`type`,header:`Type`,style:{width:`33%`}})]),_:1},8,[`selectionKeys`,`value`,`metaKeySelection`])])]),_:1},8,[`onLoad`]),f(S,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var rn=S($t,[[`render`,nn]]),an={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},on={class:`card`};function sn(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Multiple columns can be sorted by defining `),l(`i`,null,`sortMode`),u(` as `),l(`i`,null,`multiple`),u(`. This mode requires metaKey (e.g. `),l(`i`,null,`⌘`),u(`) to be pressed when clicking a header.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,on,[f(_,{value:p.nodes,sortMode:`multiple`,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,sortable:``,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,sortable:``,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,sortable:``,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var cn=S(an,[[`render`,sn]]),$={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},ln={class:`card`};function un(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`When `),l(`i`,null,`removableSort`),u(` is present, the third click removes the sorting from the column.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,ln,[f(_,{value:p.nodes,sortMode:`multiple`,removableSort:``,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,sortable:``,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,sortable:``,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,sortable:``,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var dn=S($,[[`render`,un]]),fn={data(){return{nodes:null,code:{basic:`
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
`}}},methods:{loadDemoData(){L.getTreeTableNodes().then(e=>this.nodes=e)}}},pn={class:`card`};function mn(e,t,a,o,p,m){let h=D,g=I,_=x,v=C,y=A;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Sorting on a column is enabled by adding the `),l(`i`,null,`sortable`),u(` property.`)],-1)]]),_:1},16),f(v,{onLoad:m.loadDemoData},{default:r(()=>[l(`div`,pn,[f(_,{value:p.nodes,tableStyle:`min-width: 50rem`},{default:r(()=>[f(g,{field:`name`,header:`Name`,sortable:``,expander:``,style:{width:`34%`}}),f(g,{field:`size`,header:`Size`,sortable:``,style:{width:`33%`}}),f(g,{field:`type`,header:`Type`,sortable:``,style:{width:`33%`}})]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),f(y,{code:p.code,service:[`NodeService`]},null,8,[`code`])],64)}var hn=S(fn,[[`render`,mn]]),gn={};function _n(e,t){let o=D;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var vn=S(gn,[[`render`,_n]]),yn={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:k,data:j(`TreeTable`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:k,data:M(`TreeTable`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`treetable`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:vn}]}]}}},bn={class:`doc-main`};function xn(e,t,n,r,a,o){let u=E,d=O;return i(),s(c,null,[l(`div`,bn,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`TreeTable Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Sn=S(yn,[[`render`,xn]]),Cn={data(){return{docs:[{id:`import`,label:`Import`,component:Ce},{id:`basic`,label:`Basic`,component:W},{id:`dynamic_columns`,label:`Dynamic Columns`,component:ue},{id:`controlled`,label:`Controlled`,component:oe},{id:`template`,label:`Template`,component:Re},{id:`size`,label:`Size`,component:Me},{id:`grid_lines`,label:`Grid Lines`,component:be},{id:`loading`,label:`Loading`,children:[{id:`loading_mask`,label:`Mask`,component:He},{id:`loading_skeleton`,label:`Skeleton`,component:Ke}]},{id:`pagination`,label:`Pagination`,children:[{id:`paginator_basic`,label:`Basic`,component:Xe},{id:`paginator_template`,label:`Template`,component:ct},{id:`paginator_headless`,label:`Headless`,component:it}]},{id:`sort`,label:`Sort`,children:[{id:`single_sort`,label:`Single Column`,component:hn},{id:`multiple_sort`,label:`Multiple Columns`,component:cn},{id:`removable_sort`,label:`Removable Sort`,component:dn}]},{id:`filter`,label:`Filter`,component:ge},{id:`selection`,label:`Selection`,children:[{id:`single_row_selection`,label:`Single`,component:rn},{id:`multiple_rows_selection`,label:`Multiple`,component:Jt},{id:`checkbox_row_selection`,label:`Checkbox`,component:Ut},{id:`row_selection_events`,label:`Events`,component:Qt}]},{id:`lazy_load`,label:`Lazy Load`,component:De},{id:`scroll`,label:`Scroll`,children:[{id:`vertical_scroll`,label:`Vertical`,component:zt},{id:`flex_scroll`,label:`Flexible`,component:Dt},{id:`horizontal_scroll`,label:`Horizontal`,component:Ft},{id:`frozen_columns`,label:`Frozen Columns`,component:jt}]},{id:`column_resize`,label:`Column Resize`,children:[{id:`resize_fitmode`,label:`Fit Mode`,component:Ct},{id:`resize_expandmode`,label:`Expand Mode`,component:yt}]},{id:`column_toggle`,label:`Column Toggle`,component:Y},{id:`contextmenu`,label:`ContextMenu`,component:ne},{id:`accessibility`,label:`Accessibility`,component:B}],ptComponent:ht,themingDoc:Sn}}};function wn(e,t,n,r,o,s){let c=ee;return i(),a(c,{title:`Vue TreeTable Component`,header:`TreeTable`,description:`TreeTable is used to display hierarchical data in tabular format.`,componentDocs:o.docs,apiDocs:[`TreeTable`,`Column`,`TreeNode`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Tn=S(Cn,[[`render`,wn]]);export{Tn as default};