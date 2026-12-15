//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,nr as d,t as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./Cp0h2QEr.js";import{t as v}from"./bitDXH-o.js";import{t as y}from"./DOkw7HVA.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as ee,r as te,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./Bbl6VKL8.js";import{t as T}from"./D16u7m1l.js";var E={};function D(e,r){return u(),o(h,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Value to describe the component can either be provided with `),t(`i`,null,`aria-labelledby`),n(` or `),t(`i`,null,`aria-label`),n(` props. The root list element has a `),t(`i`,null,`tree`),n(` role whereas each list item has a `),t(`i`,null,`treeitem`),n(` role along with `),t(`i`,null,`aria-label`),n(`, `),t(`i`,null,`aria-selected`),n(` and `),t(`i`,null,`aria-expanded`),n(` attributes. In checkbox selection, `),t(`i`,null,`aria-checked`),n(` is used instead of `),t(`i`,null,`aria-selected`),n(`. The container element of a treenode has the `),t(`i`,null,`group`),n(` role. Checkbox and toggle icons are hidden from screen readers as their parent element with `),t(`i`,null,`treeitem`),n(` role and attributes are used instead for readers and keyboard support. The `),t(`i`,null,`aria-setsize`),n(`, `),t(`i`,null,`aria-posinset`),n(` and `),t(`i`,null,`aria-level`),n(` attributes are calculated implicitly and added to each treeitem. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,` Moves focus to the first selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the next focusable element in the page tab sequence. `)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`tab`)]),t(`td`,null,` Moves focus to the last selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the previous focusable element in the page tab sequence. `)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Selects the focused treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Selects the focused treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Moves focus to the next treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Moves focus to the previous treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`If node is closed, opens the node otherwise moves focus to the first child node.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`If node is open, closes the node otherwise moves focus to the parent node.`)])])])],-1)]]),_:1},16)}var O=c(E,[[`render`,D]]),k={data(){return{nodes:null,code:{basic:`
<Tree :value="nodes" class="w-full md:w-[30rem]"></Tree>
`,options:`
<template>
    <div class="card">
        <Tree :value="nodes" class="w-full md:w-[30rem]"></Tree>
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
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tree :value="nodes" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

const nodes = ref(null);

onMounted(() => {
    NodeService.getTreeNodes().then((data) => (nodes.value = data));
});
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
...`}}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)}},A={class:`card`};function j(r,o,c,f,m,g){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[0]||=[t(`p`,null,[n(`Tree component requires an array of TreeNode objects as its `),t(`i`,null,`value`),n(`.`)],-1)]]),_:1},16),t(`div`,A,[s(v,{value:m.nodes,class:`w-full md:w-[30rem]`},null,8,[`value`])]),s(y,d({code:m.code},r.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var M=c(k,[[`render`,j]]),N={data(){return{nodes:null,expandedKeys:{},code:{basic:`
<div class="flex flex-wrap gap-2 mb-6">
    <Button type="button" icon="pi pi-plus" label="Expand All" @click="expandAll" />
    <Button type="button" icon="pi pi-minus" label="Collapse All" @click="collapseAll" />
</div>
<Tree v-model:expandedKeys="expandedKeys" :value="nodes" class="w-full md:w-[30rem]"></Tree>
`,options:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-2 mb-6">
            <Button type="button" icon="pi pi-plus" label="Expand All" @click="expandAll" />
            <Button type="button" icon="pi pi-minus" label="Collapse All" @click="collapseAll" />
        </div>
        <Tree v-model:expandedKeys="expandedKeys" :value="nodes" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            expandedKeys: {}
        };
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    },
    methods: {
        expandAll() {
            for (let node of this.nodes) {
                this.expandNode(node);
            }

            this.expandedKeys = { ...this.expandedKeys };
        },
        collapseAll() {
            this.expandedKeys = {};
        },
        expandNode(node) {
            if (node.children && node.children.length) {
                this.expandedKeys[node.key] = true;

                for (let child of node.children) {
                    this.expandNode(child);
                }
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-2 mb-6">
            <Button type="button" icon="pi pi-plus" label="Expand All" @click="expandAll" />
            <Button type="button" icon="pi pi-minus" label="Collapse All" @click="collapseAll" />
        </div>
        <Tree v-model:expandedKeys="expandedKeys" :value="nodes" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

const nodes = ref(null);
const expandedKeys = ref({});

onMounted(() => {
    NodeService.getTreeNodes().then((data) => (nodes.value = data));
});

const expandAll = () => {
    for (let node of nodes.value) {
        expandNode(node);
    }

    expandedKeys.value = { ...expandedKeys.value };
};

const collapseAll = () => {
    expandedKeys.value = {};
};

const expandNode = (node) => {
    if (node.children && node.children.length) {
        expandedKeys.value[node.key] = true;

        for (let child of node.children) {
            expandNode(child);
        }
    }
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
...`}}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)},methods:{expandAll(){for(let e of this.nodes)this.expandNode(e);this.expandedKeys={...this.expandedKeys}},collapseAll(){this.expandedKeys={}},expandNode(e){if(e.children&&e.children.length){this.expandedKeys[e.key]=!0;for(let t of e.children)this.expandNode(t)}}}},P={class:`card`},F={class:`flex flex-wrap gap-2 mb-6`};function I(r,o,c,m,g,_){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[1]||=[t(`p`,null,[n(` Tree state can be controlled programmatically with the `),t(`i`,null,`expandedKeys`),n(` property that defines the keys that are expanded. This property is a Map instance whose key is the key of a node and value is a boolean. Note that `),t(`i`,null,`expandedKeys`),n(` also supports two-way binding with the v-model directive. `)],-1)]]),_:1},16),t(`div`,P,[t(`div`,F,[s(f,{type:`button`,icon:`pi pi-plus`,label:`Expand All`,onClick:_.expandAll},null,8,[`onClick`]),s(f,{type:`button`,icon:`pi pi-minus`,label:`Collapse All`,onClick:_.collapseAll},null,8,[`onClick`])]),s(v,{expandedKeys:g.expandedKeys,"onUpdate:expandedKeys":o[0]||=e=>g.expandedKeys=e,value:g.nodes,class:`w-full md:w-[30rem]`},null,8,[`expandedKeys`,`value`])]),s(y,d({code:g.code},r.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var L=c(N,[[`render`,I]]),R={data(){return{value1:[{key:`0-0`,label:`.github`,data:`.github folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0-0`,label:`workflows`,data:`workflows folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0-0-0`,label:`node.js.yml`,data:`node.js.yml file`,icon:`pi pi-fw pi-file`}]}]},{key:`0-1`,label:`.vscode`,data:`.vscode folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-1-0`,label:`extensions.json`,data:`extensions.json file`,icon:`pi pi-fw pi-file`}]},{key:`0-2`,label:`public`,data:`public folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-2-0`,label:`vite.svg`,data:`vite.svg file`,icon:`pi pi-fw pi-file`}]},{key:`0-3`,label:`src`,data:`src folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-3-0`,label:`assets`,data:`assets folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-3-0-0`,label:`vue.svg`,data:`vue.svg file`,icon:`pi pi-fw pi-file`}]},{key:`0-3-1`,label:`components`,data:`components folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-3-1-0`,label:`HelloWorld.vue`,data:`HelloWorld.vue file`,icon:`pi pi-fw pi-file`}]},{key:`0-3-2`,label:`App.vue`,data:`App.vue file`,icon:`pi pi-fw pi-file`},{key:`0-3-3`,label:`main.js`,data:`main.js file`,icon:`pi pi-fw pi-file`},{key:`0-3-4`,label:`style.css`,data:`style.css file`,icon:`pi pi-fw pi-file`}]},{key:`0-4`,label:`index.html`,data:`index.html file`,icon:`pi pi-fw pi-file`},{key:`0-5`,label:`package.json`,data:`package.json file`,icon:`pi pi-fw pi-file`},{key:`0-6`,label:`vite.config.js`,data:`vite.config.js file`,icon:`pi pi-fw pi-file`}],value2:[{key:`1-0`,label:`/etc`,icon:`pi pi-fw pi-folder`}],value3:[],code:{basic:`
<Tree v-model:value="value1" draggableNodes droppableNodes draggableScope="first" droppableScope="none" />
<Tree v-model:value="value2" draggableNodes droppableNodes draggableScope="second" droppableScope="first" />
<Tree v-model:value="value3" draggableNodes droppableNodes :droppableScope="['first', 'second']" />
`,options:`
<template>
    <div class="card flex flex-col md:flex-row gap-4">
        <Tree v-model:value="value1" class="flex-1 border border-surface rounded-lg" draggableNodes droppableNodes draggableScope="first" droppableScope="none">
            <template #empty> No Items Left </template>
        </Tree>
        <Tree v-model:value="value2" class="flex-1 border border-surface rounded-lg" draggableNodes droppableNodes draggableScope="second" droppableScope="first">
            <template #empty> Drag Nodes Here </template>
        </Tree>
        <Tree v-model:value="value3" class="flex-1 border border-surface rounded-lg" draggableNodes droppableNodes :droppableScope="['first', 'second']">
            <template #empty> Drag Nodes Here </template>
        </Tree>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: [
                {
                    key: '0-0',
                    label: '.github',
                    data: '.github folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '0-0-0',
                            label: 'workflows',
                            data: 'workflows folder',
                            icon: 'pi pi-fw pi-folder',
                            children: [
                                {
                                    key: '0-0-0-0',
                                    label: 'node.js.yml',
                                    data: 'node.js.yml file',
                                    icon: 'pi pi-fw pi-file'
                                }
                            ]
                        }
                    ]
                },
                {
                    key: '0-1',
                    label: '.vscode',
                    data: '.vscode folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '0-1-0',
                            label: 'extensions.json',
                            data: 'extensions.json file',
                            icon: 'pi pi-fw pi-file'
                        }
                    ]
                },
                {
                    key: '0-2',
                    label: 'public',
                    data: 'public folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '0-2-0',
                            label: 'vite.svg',
                            data: 'vite.svg file',
                            icon: 'pi pi-fw pi-file'
                        }
                    ]
                },
                {
                    key: '0-3',
                    label: 'src',
                    data: 'src folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '0-3-0',
                            label: 'assets',
                            data: 'assets folder',
                            icon: 'pi pi-fw pi-folder',
                            children: [
                                {
                                    key: '0-3-0-0',
                                    label: 'vue.svg',
                                    data: 'vue.svg file',
                                    icon: 'pi pi-fw pi-file'
                                }
                            ]
                        },
                        {
                            key: '0-3-1',
                            label: 'components',
                            data: 'components folder',
                            icon: 'pi pi-fw pi-folder',
                            children: [
                                {
                                    key: '0-3-1-0',
                                    label: 'HelloWorld.vue',
                                    data: 'HelloWorld.vue file',
                                    icon: 'pi pi-fw pi-file'
                                }
                            ]
                        },
                        {
                            key: '0-3-2',
                            label: 'App.vue',
                            data: 'App.vue file',
                            icon: 'pi pi-fw pi-file'
                        },
                        {
                            key: '0-3-3',
                            label: 'main.js',
                            data: 'main.js file',
                            icon: 'pi pi-fw pi-file'
                        },
                        {
                            key: '0-3-4',
                            label: 'style.css',
                            data: 'style.css file',
                            icon: 'pi pi-fw pi-file'
                        }
                    ]
                },
                {
                    key: '0-4',
                    label: 'index.html',
                    data: 'index.html file',
                    icon: 'pi pi-fw pi-file'
                },
                {
                    key: '0-5',
                    label: 'package.json',
                    data: 'package.json file',
                    icon: 'pi pi-fw pi-file'
                },
                {
                    key: '0-6',
                    label: 'vite.config.js',
                    data: 'vite.config.js file',
                    icon: 'pi pi-fw pi-file'
                }
            ],
            value2: [
                {
                    key: '1-0',
                    label: '/etc',
                    icon: 'pi pi-fw pi-folder'
                }
            ],
            value3: []
        };
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col md:flex-row gap-4">
        <Tree v-model:value="value1" class="flex-1 border border-surface rounded-lg" draggableNodes droppableNodes draggableScope="first" droppableScope="none">
            <template #empty> No Items Left </template>
        </Tree>
        <Tree v-model:value="value2" class="flex-1 border border-surface rounded-lg" draggableNodes droppableNodes draggableScope="second" droppableScope="first">
            <template #empty> Drag Nodes Here </template>
        </Tree>
        <Tree v-model:value="value3" class="flex-1 border border-surface rounded-lg" draggableNodes droppableNodes :droppableScope="['first', 'second']">
            <template #empty> Drag Nodes Here </template>
        </Tree>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref([
    {
        key: '0-0',
        label: '.github',
        data: '.github folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '0-0-0',
                label: 'workflows',
                data: 'workflows folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '0-0-0-0',
                        label: 'node.js.yml',
                        data: 'node.js.yml file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            }
        ]
    },
    {
        key: '0-1',
        label: '.vscode',
        data: '.vscode folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '0-1-0',
                label: 'extensions.json',
                data: 'extensions.json file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '0-2',
        label: 'public',
        data: 'public folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '0-2-0',
                label: 'vite.svg',
                data: 'vite.svg file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '0-3',
        label: 'src',
        data: 'src folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '0-3-0',
                label: 'assets',
                data: 'assets folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '0-3-0-0',
                        label: 'vue.svg',
                        data: 'vue.svg file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '0-3-1',
                label: 'components',
                data: 'components folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '0-3-1-0',
                        label: 'HelloWorld.vue',
                        data: 'HelloWorld.vue file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '0-3-2',
                label: 'App.vue',
                data: 'App.vue file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '0-3-3',
                label: 'main.js',
                data: 'main.js file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '0-3-4',
                label: 'style.css',
                data: 'style.css file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '0-4',
        label: 'index.html',
        data: 'index.html file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '0-5',
        label: 'package.json',
        data: 'package.json file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '0-6',
        label: 'vite.config.js',
        data: 'vite.config.js file',
        icon: 'pi pi-fw pi-file'
    }
]);

const value2 = ref([
    {
        key: '1-0',
        label: '/etc',
        icon: 'pi pi-fw pi-folder'
    }
]);

const value3 = ref([]);

<\/script>
`,data:`
[
    {
        key: '0',
        label: '.github',
        data: '.github folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '0-0',
                label: 'workflows',
                data: 'workflows folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '0-0-0',
                        label: 'node.js.yml',
                        data: 'node.js.yml file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            }
        ]
    },
    {
        key: '1',
        label: '.vscode',
        data: '.vscode folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '1-0',
                label: 'extensions.json',
                data: 'extensions.json file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '2',
        label: 'public',
        data: 'public folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '2-0',
                label: 'vite.svg',
                data: 'vite.svg file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '3',
        label: 'src',
        data: 'src folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '3-0',
                label: 'assets',
                data: 'assets folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '3-0-0',
                        label: 'vue.svg',
                        data: 'vue.svg file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '3-1',
                label: 'components',
                data: 'components folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '3-1-0',
                        label: 'HelloWorld.vue',
                        data: 'HelloWorld.vue file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '3-2',
                label: 'App.vue',
                data: 'App.vue file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '3-3',
                label: 'main.js',
                data: 'main.js file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '3-4',
                label: 'style.css',
                data: 'style.css file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '4',
        label: 'index.html',
        data: 'index.html file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '5',
        label: 'package.json',
        data: 'package.json file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '6',
        label: 'vite.config.js',
        data: 'vite.config.js file',
        icon: 'pi pi-fw pi-file'
    }
]`}}}},z={class:`card flex flex-col md:flex-row gap-4`};function B(r,o,c,f,m,g){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[3]||=[t(`p`,null,[n(` Nodes can be transferred between multiple trees as well. The `),t(`i`,null,`draggableScope`),n(` and `),t(`i`,null,`droppableScope`),n(` properties defines keys to restrict the actions between trees. In this example, nodes can only be transferred from start to the end. `)],-1)]]),_:1},16),t(`div`,z,[s(v,{value:m.value1,"onUpdate:value":o[0]||=e=>m.value1=e,class:`flex-1 border border-surface rounded-lg`,draggableNodes:``,droppableNodes:``,draggableScope:`first`,droppableScope:`none`},{empty:p(()=>[...o[4]||=[n(` No Items Left `,-1)]]),_:1},8,[`value`]),s(v,{value:m.value2,"onUpdate:value":o[1]||=e=>m.value2=e,class:`flex-1 border border-surface rounded-lg`,draggableNodes:``,droppableNodes:``,draggableScope:`second`,droppableScope:`first`},{empty:p(()=>[...o[5]||=[n(` Drag Nodes Here `,-1)]]),_:1},8,[`value`]),s(v,{value:m.value3,"onUpdate:value":o[2]||=e=>m.value3=e,class:`flex-1 border border-surface rounded-lg`,draggableNodes:``,droppableNodes:``,droppableScope:[`first`,`second`]},{empty:p(()=>[...o[6]||=[n(` Drag Nodes Here `,-1)]]),_:1},8,[`value`])]),s(y,d({code:m.code},r.$attrs),null,16,[`code`])],64)}var V=c(R,[[`render`,B],[`__scopeId`,`data-v-9ec81205`]]),H={data(){return{nodes:[{key:`0`,label:`.github`,data:`.github folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0`,label:`workflows`,data:`workflows folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0-0`,label:`node.js.yml`,data:`node.js.yml file`,icon:`pi pi-fw pi-file`}]}]},{key:`1`,label:`.vscode`,data:`.vscode folder`,icon:`pi pi-fw pi-folder`,children:[{key:`1-0`,label:`extensions.json`,data:`extensions.json file`,icon:`pi pi-fw pi-file`}]},{key:`2`,label:`public`,data:`public folder`,icon:`pi pi-fw pi-folder`,children:[{key:`2-0`,label:`vite.svg`,data:`vite.svg file`,icon:`pi pi-fw pi-file`}]},{key:`3`,label:`src`,data:`src folder`,icon:`pi pi-fw pi-folder`,children:[{key:`3-0`,label:`assets`,data:`assets folder`,icon:`pi pi-fw pi-folder`,children:[{key:`3-0-0`,label:`vue.svg`,data:`vue.svg file`,icon:`pi pi-fw pi-file`}]},{key:`3-1`,label:`components`,data:`components folder`,icon:`pi pi-fw pi-folder`,children:[{key:`3-1-0`,label:`HelloWorld.vue`,data:`HelloWorld.vue file`,icon:`pi pi-fw pi-file`}]},{key:`3-2`,label:`App.vue`,data:`App.vue file`,icon:`pi pi-fw pi-file`},{key:`3-3`,label:`main.js`,data:`main.js file`,icon:`pi pi-fw pi-file`},{key:`3-4`,label:`style.css`,data:`style.css file`,icon:`pi pi-fw pi-file`}]},{key:`4`,label:`index.html`,data:`index.html file`,icon:`pi pi-fw pi-file`},{key:`5`,label:`package.json`,data:`package.json file`,icon:`pi pi-fw pi-file`},{key:`6`,label:`vite.config.js`,data:`vite.config.js file`,icon:`pi pi-fw pi-file`}],code:{basic:`
<Tree v-model:value="nodes" draggableNodes droppableNodes></Tree>
`,options:`
<template>
    <div class="card">
        <Tree v-model:value="nodes" class="w-full md:w-[30rem]" draggableNodes droppableNodes></Tree>
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: [
                {
                    key: '0',
                    label: '.github',
                    data: '.github folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '0-0',
                            label: 'workflows',
                            data: 'workflows folder',
                            icon: 'pi pi-fw pi-folder',
                            children: [
                                {
                                    key: '0-0-0',
                                    label: 'node.js.yml',
                                    data: 'node.js.yml file',
                                    icon: 'pi pi-fw pi-file'
                                }
                            ]
                        }
                    ]
                },
                {
                    key: '1',
                    label: '.vscode',
                    data: '.vscode folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '1-0',
                            label: 'extensions.json',
                            data: 'extensions.json file',
                            icon: 'pi pi-fw pi-file'
                        }
                    ]
                },
                {
                    key: '2',
                    label: 'public',
                    data: 'public folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '2-0',
                            label: 'vite.svg',
                            data: 'vite.svg file',
                            icon: 'pi pi-fw pi-file'
                        }
                    ]
                },
                {
                    key: '3',
                    label: 'src',
                    data: 'src folder',
                    icon: 'pi pi-fw pi-folder',
                    children: [
                        {
                            key: '3-0',
                            label: 'assets',
                            data: 'assets folder',
                            icon: 'pi pi-fw pi-folder',
                            children: [
                                {
                                    key: '3-0-0',
                                    label: 'vue.svg',
                                    data: 'vue.svg file',
                                    icon: 'pi pi-fw pi-file'
                                }
                            ]
                        },
                        {
                            key: '3-1',
                            label: 'components',
                            data: 'components folder',
                            icon: 'pi pi-fw pi-folder',
                            children: [
                                {
                                    key: '3-1-0',
                                    label: 'HelloWorld.vue',
                                    data: 'HelloWorld.vue file',
                                    icon: 'pi pi-fw pi-file'
                                }
                            ]
                        },
                        {
                            key: '3-2',
                            label: 'App.vue',
                            data: 'App.vue file',
                            icon: 'pi pi-fw pi-file'
                        },
                        {
                            key: '3-3',
                            label: 'main.js',
                            data: 'main.js file',
                            icon: 'pi pi-fw pi-file'
                        },
                        {
                            key: '3-4',
                            label: 'style.css',
                            data: 'style.css file',
                            icon: 'pi pi-fw pi-file'
                        }
                    ]
                },
                {
                    key: '4',
                    label: 'index.html',
                    data: 'index.html file',
                    icon: 'pi pi-fw pi-file'
                },
                {
                    key: '5',
                    label: 'package.json',
                    data: 'package.json file',
                    icon: 'pi pi-fw pi-file'
                },
                {
                    key: '6',
                    label: 'vite.config.js',
                    data: 'vite.config.js file',
                    icon: 'pi pi-fw pi-file'
                }
            ]
        };
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tree v-model:value="nodes" class="w-full md:w-[30rem]" draggableNodes droppableNodes></Tree>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const nodes = ref([
    {
        key: '0',
        label: '.github',
        data: '.github folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '0-0',
                label: 'workflows',
                data: 'workflows folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '0-0-0',
                        label: 'node.js.yml',
                        data: 'node.js.yml file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            }
        ]
    },
    {
        key: '1',
        label: '.vscode',
        data: '.vscode folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '1-0',
                label: 'extensions.json',
                data: 'extensions.json file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '2',
        label: 'public',
        data: 'public folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '2-0',
                label: 'vite.svg',
                data: 'vite.svg file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '3',
        label: 'src',
        data: 'src folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '3-0',
                label: 'assets',
                data: 'assets folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '3-0-0',
                        label: 'vue.svg',
                        data: 'vue.svg file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '3-1',
                label: 'components',
                data: 'components folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '3-1-0',
                        label: 'HelloWorld.vue',
                        data: 'HelloWorld.vue file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '3-2',
                label: 'App.vue',
                data: 'App.vue file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '3-3',
                label: 'main.js',
                data: 'main.js file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '3-4',
                label: 'style.css',
                data: 'style.css file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '4',
        label: 'index.html',
        data: 'index.html file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '5',
        label: 'package.json',
        data: 'package.json file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '6',
        label: 'vite.config.js',
        data: 'vite.config.js file',
        icon: 'pi pi-fw pi-file'
    }
]);
<\/script>
`,data:`
[
    {
        key: '0',
        label: '.github',
        data: '.github folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '0-0',
                label: 'workflows',
                data: 'workflows folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '0-0-0',
                        label: 'node.js.yml',
                        data: 'node.js.yml file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            }
        ]
    },
    {
        key: '1',
        label: '.vscode',
        data: '.vscode folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '1-0',
                label: 'extensions.json',
                data: 'extensions.json file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '2',
        label: 'public',
        data: 'public folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '2-0',
                label: 'vite.svg',
                data: 'vite.svg file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '3',
        label: 'src',
        data: 'src folder',
        icon: 'pi pi-fw pi-folder',
        children: [
            {
                key: '3-0',
                label: 'assets',
                data: 'assets folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '3-0-0',
                        label: 'vue.svg',
                        data: 'vue.svg file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '3-1',
                label: 'components',
                data: 'components folder',
                icon: 'pi pi-fw pi-folder',
                children: [
                    {
                        key: '3-1-0',
                        label: 'HelloWorld.vue',
                        data: 'HelloWorld.vue file',
                        icon: 'pi pi-fw pi-file'
                    }
                ]
            },
            {
                key: '3-2',
                label: 'App.vue',
                data: 'App.vue file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '3-3',
                label: 'main.js',
                data: 'main.js file',
                icon: 'pi pi-fw pi-file'
            },
            {
                key: '3-4',
                label: 'style.css',
                data: 'style.css file',
                icon: 'pi pi-fw pi-file'
            }
        ]
    },
    {
        key: '4',
        label: 'index.html',
        data: 'index.html file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '5',
        label: 'package.json',
        data: 'package.json file',
        icon: 'pi pi-fw pi-file'
    },
    {
        key: '6',
        label: 'vite.config.js',
        data: 'vite.config.js file',
        icon: 'pi pi-fw pi-file'
    }
]`}}}},U={class:`card`};function W(r,o,c,f,m,g){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[1]||=[t(`p`,null,[n(` Drag&Drop based reordering is enabled by adding the `),t(`i`,null,`draggableNodes`),n(` and `),t(`i`,null,`droppableNodes`),n(` properties and definining a two-way model binding to the `),t(`i`,null,`value`),n(` option. The optional `),t(`i`,null,`@node-drop`),n(` event is available to get notified about the new tree state. `)],-1)]]),_:1},16),t(`div`,U,[s(v,{value:m.nodes,"onUpdate:value":o[0]||=e=>m.nodes=e,class:`w-full md:w-[30rem]`,draggableNodes:``,droppableNodes:``},null,8,[`value`])]),s(y,d({code:m.code},r.$attrs),null,16,[`code`])],64)}var G=c(H,[[`render`,W]]),K={data(){return{nodes:null,selectedKey:null,code:{basic:`
<Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" :metaKeySelection="false"
    @nodeSelect="onNodeSelect" @nodeUnselect="onNodeUnselect" @nodeExpand="onNodeExpand" @nodeCollapse="onNodeCollapse" class="w-full md:w-[30rem]"></Tree>
`,options:`
<template>
    <div class="card">
        <Toast />
        <Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" :metaKeySelection="false"
            @nodeSelect="onNodeSelect" @nodeUnselect="onNodeUnselect" @nodeExpand="onNodeExpand" @nodeCollapse="onNodeCollapse" class="w-full md:w-[30rem]"></Tree>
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
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    },
    methods: {
        onNodeSelect(node) {
            this.$toast.add({ severity: 'success', summary: 'Node Selected', detail: node.label, life: 3000 });
        },
        onNodeUnselect(node) {
            this.$toast.add({ severity: 'warn', summary: 'Node Unselected', detail: node.label, life: 3000 });
        },
        onNodeExpand(node) {
            this.$toast.add({ severity: 'info', summary: 'Node Expanded', detail: node.label, life: 3000 });
        },
        onNodeCollapse(node) {
            this.$toast.add({ severity: 'info', summary: 'Node Collapsed', detail: node.label, life: 3000 });
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast />
        <Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" :metaKeySelection="false"
            @nodeSelect="onNodeSelect" @nodeUnselect="onNodeUnselect" @nodeExpand="onNodeExpand" @nodeCollapse="onNodeCollapse" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';
import { useToast } from "@wawjs/vue-prime/usetoast";

const nodes = ref(null);
const selectedKey = ref(null);
const toast = useToast();

onMounted(() => {
    NodeService.getTreeNodes().then((data) => (nodes.value = data));
});

const onNodeSelect = (node) => {
    toast.add({ severity: 'success', summary: 'Node Selected', detail: node.label, life: 3000 });
};

const onNodeUnselect = (node) => {
    toast.add({ severity: 'warn', summary: 'Node Unselected', detail: node.label, life: 3000 });
};

const onNodeExpand = (node) => {
    toast.add({ severity: 'info', summary: 'Node Expanded', detail: node.label, life: 3000 });
};

const onNodeCollapse = (node) => {
    toast.add({ severity: 'info', summary: 'Node Collapsed', detail: node.label, life: 3000 });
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
...`}}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)},methods:{onNodeSelect(e){this.$toast.add({severity:`success`,summary:`Node Selected`,detail:e.label,life:3e3})},onNodeUnselect(e){this.$toast.add({severity:`warn`,summary:`Node Unselected`,detail:e.label,life:3e3})},onNodeExpand(e){this.$toast.add({severity:`info`,summary:`Node Expanded`,detail:e.label,life:3e3})},onNodeCollapse(e){this.$toast.add({severity:`info`,summary:`Node Collapsed`,detail:e.label,life:3e3})}}},q={class:`card`};function J(n,r,o,c,f,m){return u(),e(a,null,[s(h,l(i(n.$attrs)),{default:p(()=>[...r[1]||=[t(`p`,null,`An event is provided for each type of user interaction such as expand, collapse and selection.`,-1)]]),_:1},16),t(`div`,q,[s(v,{selectionKeys:f.selectedKey,"onUpdate:selectionKeys":r[0]||=e=>f.selectedKey=e,value:f.nodes,selectionMode:`single`,metaKeySelection:!1,onNodeSelect:m.onNodeSelect,onNodeUnselect:m.onNodeUnselect,onNodeExpand:m.onNodeExpand,onNodeCollapse:m.onNodeCollapse,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`,`onNodeSelect`,`onNodeUnselect`,`onNodeExpand`,`onNodeCollapse`])]),s(y,d({code:f.code},n.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var Y=c(K,[[`render`,J]]),X={data(){return{nodes:null,code:{basic:`
<Tree :value="nodes" :filter="true" filterMode="lenient" class="w-full md:w-[30rem]"></Tree>
<Tree :value="nodes" :filter="true" filterMode="strict" class="w-full md:w-[30rem]"></Tree>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-8">
        <Tree :value="nodes" :filter="true" filterMode="lenient" class="w-full md:w-[30rem]"></Tree>
        <Tree :value="nodes" :filter="true" filterMode="strict" class="w-full md:w-[30rem]"></Tree>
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
        NodeService.getTreeNodes().then(data => this.nodes = data);
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-8">
        <Tree :value="nodes" :filter="true" filterMode="lenient" class="w-full md:w-[30rem]"></Tree>
        <Tree :value="nodes" :filter="true" filterMode="strict" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

const nodes = ref(null);

onMounted(() => {
    NodeService.getTreeNodes().then(data => nodes.value = data);
});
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
...`}}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)}},Z={class:`card flex flex-wrap justify-center gap-8`};function Q(r,o,c,f,m,g){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[0]||=[t(`p`,null,[n(` Filtering is enabled by adding the `),t(`i`,null,`filter`),n(` property, by default label property of a node is used to compare against the value in the text field, in order to customize which field(s) should be used during search define `),t(`i`,null,`filterBy`),n(` property. In addition `),t(`i`,null,`filterMode`),n(` specifies the filtering strategy. In `),t(`i`,null,`lenient`),n(` mode when the query matches a node, children of the node are not searched further as all descendants of the node are included. On the other hand, in `),t(`i`,null,`strict`),n(` mode when the query matches a node, filtering continues on all descendants. `)],-1)]]),_:1},16),t(`div`,Z,[s(v,{value:m.nodes,filter:!0,filterMode:`lenient`,class:`w-full md:w-[30rem]`},null,8,[`value`]),s(v,{value:m.nodes,filter:!0,filterMode:`strict`,class:`w-full md:w-[30rem]`},null,8,[`value`])]),s(y,d({code:m.code},r.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var ne=c(X,[[`render`,Q]]),re={data(){return{code:{basic:`
import Tree from '@wawjs/vue-prime/tree';
`}}}};function ie(t,n,r,o,c,d){return u(),e(a,null,[s(h,l(i(t.$attrs)),null,16),s(y,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ae=c(re,[[`render`,ie]]),oe={data(){return{nodes:null,code:{basic:`
<Tree :value="nodes" @node-expand="onNodeExpand" loadingMode="icon" class="w-full md:w-[30rem]"></Tree>
`,options:`
<template>
    <div class="card">
        <Tree :value="nodes" @node-expand="onNodeExpand" loadingMode="icon" class="w-full md:w-[30rem]"></Tree>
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
        this.nodes = this.initiateNodes();

        setTimeout(() => {
            this.nodes.map((node) => (node.loading = false));
        }, 2000);
    },
    methods: {
        onNodeExpand(node) {
            if (!node.children) {
                node.loading = true;

                setTimeout(() => {
                    let _node = { ...node };

                    _node.children = [];

                    for (let i = 0; i < 3; i++) {
                        _node.children.push({
                            key: node.key + '-' + i,
                            label: 'Lazy ' + node.label + '-' + i
                        });
                    }

                    let _nodes = { ...this.nodes };

                    _nodes[parseInt(node.key, 10)] = { ..._node, loading: false };

                    this.nodes = _nodes;
                }, 500);
            }
        },
        initiateNodes() {
            return [
                {
                    key: '0',
                    label: 'Node 0',
                    leaf: false,
                    loading: true
                },
                {
                    key: '1',
                    label: 'Node 1',
                    leaf: false,
                    loading: true
                },
                {
                    key: '2',
                    label: 'Node 2',
                    leaf: false,
                    loading: true
                }
            ];
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tree :value="nodes" @node-expand="onNodeExpand" loadingMode="icon" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const nodes = ref(null);

onMounted(() => {
    nodes.value = initiateNodes();

    setTimeout(() => {
        nodes.value.map((node) => (node.loading = false));
    }, 2000);
});


const onNodeExpand = (node) => {
    if (!node.children) {
        node.loading = true;

        setTimeout(() => {
            let _node = { ...node };

            _node.children = [];

            for (let i = 0; i < 3; i++) {
                _node.children.push({
                    key: node.key + '-' + i,
                    label: 'Lazy ' + node.label + '-' + i
                });
            }

            let _nodes = { ...nodes.value };

            _nodes[parseInt(node.key, 10)] = { ..._node, loading: false };

            nodes.value = _nodes;
        }, 500);
    }
};

const initiateNodes = () => {
    return [
        {
            key: '0',
            label: 'Node 0',
            leaf: false,
            loading: true
        },
        {
            key: '1',
            label: 'Node 1',
            leaf: false,
            loading: true
        },
        {
            key: '2',
            label: 'Node 2',
            leaf: false,
            loading: true
        }
    ];
};
<\/script>
`}}},mounted(){this.nodes=this.initiateNodes(),setTimeout(()=>{this.nodes.map(e=>e.loading=!1)},2e3)},methods:{onNodeExpand(e){e.children||(e.loading=!0,setTimeout(()=>{let t={...e};t.children=[];for(let n=0;n<3;n++)t.children.push({key:e.key+`-`+n,label:`Lazy `+e.label+`-`+n});let n={...this.nodes};n[parseInt(e.key,10)]={...t,loading:!1},this.nodes=n},500))},initiateNodes(){return[{key:`0`,label:`Node 0`,leaf:!1,loading:!0},{key:`1`,label:`Node 1`,leaf:!1,loading:!0},{key:`2`,label:`Node 2`,leaf:!1,loading:!0}]}}},se={class:`card`};function ce(r,o,c,d,f,m){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[0]||=[t(`p`,null,[n(`Lazy loading is useful when dealing with huge datasets, in this example nodes are dynamically loaded on demand using `),t(`i`,null,`loading`),n(` property and `),t(`i`,null,`node-expand`),n(` method.`)],-1)]]),_:1},16),t(`div`,se,[s(v,{value:f.nodes,onNodeExpand:m.onNodeExpand,loadingMode:`icon`,class:`w-full md:w-[30rem]`},null,8,[`value`,`onNodeExpand`])]),s(y,{code:f.code},null,8,[`code`])],64)}var le=c(oe,[[`render`,ce]]),ue={data(){return{nodes:null,selectedKey:null,docs:[{data:S(`Tree`),key:`Tree`}]}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)}};function de(e,t,n,r,i,a){return u(),o(C,{docs:i.docs},{default:p(()=>[s(v,{selectionKeys:i.selectedKey,"onUpdate:selectionKeys":t[0]||=e=>i.selectedKey=e,filter:``,value:i.nodes,selectionMode:`checkbox`,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`])]),_:1},8,[`docs`])}var fe=c(ue,[[`render`,de]]),pe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:fe},{id:`pt.doc.tree`,label:`Tree PT Options`,component:b,data:S(`Tree`)}]}}},me={class:`doc-main`};function he(n,r,i,o,c,l){return u(),e(a,null,[t(`div`,me,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Tree Pass Through`)],-1),s(m,{docs:c.docs},null,8,[`docs`])]),s(g,{docs:c.docs},null,8,[`docs`])],64)}var ge=c(pe,[[`render`,he]]),_e={data(){return{nodes:null,selectedKey:null,code:{basic:`
<Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="checkbox" class="w-full md:w-[30rem]"></Tree>
`,options:`
<template>
    <div class="card">
        <Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="checkbox" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedKey: null,
        };
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="checkbox" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

const nodes = ref(null);
const selectedKey = ref(null);

onMounted(() => {
    NodeService.getTreeNodes().then((data) => (nodes.value = data));
});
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
...`}}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)}},ve={class:`card`};function ye(r,o,c,f,m,g){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[1]||=[t(`p`,null,[n(`Selection of multiple nodes via checkboxes is enabled by configuring `),t(`i`,null,`selectionMode`),n(` as `),t(`i`,null,`checkbox`),n(`.`)],-1),t(`p`,null,[n(` In checkbox selection mode, value binding should be a key-value pair where key is the node key and value is an object that has `),t(`i`,null,`checked`),n(` and `),t(`i`,null,`partialChecked`),n(` properties to represent the checked state of a node object to indicate selection. `)],-1)]]),_:1},16),t(`div`,ve,[s(v,{selectionKeys:m.selectedKey,"onUpdate:selectionKeys":o[0]||=e=>m.selectedKey=e,value:m.nodes,selectionMode:`checkbox`,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`])]),s(y,d({code:m.code},r.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var be=c(_e,[[`render`,ye]]),xe={data(){return{checked:!1,nodes:null,selectedKeys:null,code:{basic:`
<Tree v-model:selectionKeys="selectedKeys" :value="nodes"
    selectionMode="multiple" :metaKeySelection="checked"></Tree>
`,options:`
<template>
    <div class="card">
        <div class="flex items-center mb-6 gap-2">
            <ToggleSwitch v-model="checked" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <Tree v-model:selectionKeys="selectedKeys" :value="nodes" selectionMode="multiple" :metaKeySelection="checked" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            checked: false,
            nodes: null,
            selectedKeys: null
        };
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex items-center mb-6 gap-2">
            <ToggleSwitch v-model="checked" inputId="input-metakey" />
            <label for="input-metakey">MetaKey</label>
        </div>
        <Tree v-model:selectionKeys="selectedKeys" :value="nodes" selectionMode="multiple" :metaKeySelection="checked" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

const nodes = ref(null);
const selectedKeys = ref(null);
const checked = ref(false);

onMounted(() => {
    NodeService.getTreeNodes().then((data) => (nodes.value = data));
});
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
...`}}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)}},Se={class:`card`},Ce={class:`flex items-center mb-6 gap-2`};function we(r,o,c,f,m,g){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[2]||=[t(`p`,null,[n(` More than one node is selectable by setting `),t(`i`,null,`selectionMode`),n(` to `),t(`i`,null,`multiple`),n(`. By default in multiple selection mode, metaKey press (e.g. `),t(`i`,null,`⌘`),n(`) is not necessary to add to existing selections. When the optional `),t(`i`,null,`metaKeySelection`),n(` is present, behavior is changed in a way that selecting a new node requires meta key to be present. Note that in touch enabled devices, Tree always ignores metaKey. `)],-1),t(`p`,null,`In multiple selection mode, value binding should be a key-value pair where key is the node key and value is a boolean to indicate selection.`,-1)]]),_:1},16),t(`div`,Se,[t(`div`,Ce,[s(w,{modelValue:m.checked,"onUpdate:modelValue":o[0]||=e=>m.checked=e,inputId:`input-metakey`},null,8,[`modelValue`]),o[3]||=t(`label`,{for:`input-metakey`},`MetaKey`,-1)]),s(v,{selectionKeys:m.selectedKeys,"onUpdate:selectionKeys":o[1]||=e=>m.selectedKeys=e,value:m.nodes,selectionMode:`multiple`,metaKeySelection:m.checked,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`,`metaKeySelection`])]),s(y,d({code:m.code},r.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var Te=c(xe,[[`render`,we]]),Ee={data(){return{nodes:null,selectedKey:null,code:{basic:`
<Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" class="w-full md:w-[30rem]"></Tree>
`,options:`
<template>
    <div class="card">
        <Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script>
import { NodeService } from '@/service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedKey: null,
        };
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast />
        <Tree v-model:selectionKeys="selectedKey" :value="nodes" selectionMode="single" class="w-full md:w-[30rem]"></Tree>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from '@/service/NodeService';

const nodes = ref(null);
const selectedKey = ref(null);

onMounted(() => {
    NodeService.getTreeNodes().then((data) => (nodes.value = data));
});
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
...`}}},mounted(){_.getTreeNodes().then(e=>this.nodes=e)}},De={class:`card`};function Oe(r,o,c,f,m,g){return u(),e(a,null,[s(h,l(i(r.$attrs)),{default:p(()=>[...o[1]||=[t(`p`,null,[n(`Single node selection is configured by setting `),t(`i`,null,`selectionMode`),n(` as `),t(`i`,null,`single`),n(` along with `),t(`i`,null,`selectionKeys`),n(` property to manage the selection value binding.`)],-1)]]),_:1},16),t(`div`,De,[s(v,{selectionKeys:m.selectedKey,"onUpdate:selectionKeys":o[0]||=e=>m.selectedKey=e,value:m.nodes,selectionMode:`single`,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`])]),s(y,d({code:m.code},r.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var ke=c(Ee,[[`render`,Oe]]),Ae={data(){return{nodes:[{key:`0`,label:`Introduction`,children:[{key:`0-0`,label:`What is Vue.js?`,data:`https://vuejs.org/guide/introduction.html#what-is-vue`,type:`url`},{key:`0-1`,label:`Quick Start`,data:`https://vuejs.org/guide/quick-start.html#quick-start`,type:`url`},{key:`0-2`,label:`Creating a Vue Application`,data:`https://vuejs.org/guide/essentials/application.html#creating-a-vue-application`,type:`url`},{key:`0-3`,label:`Conditional Rendering`,data:`https://vuejs.org/guide/essentials/conditional.html#conditional-rendering`,type:`url`}]},{key:`1`,label:`Components In-Depth`,children:[{key:`1-0`,label:`Component Registration`,data:`https://vuejs.org/guide/components/registration.html#component-registration`,type:`url`},{key:`1-1`,label:`Props`,data:`https://vuejs.org/guide/components/props.html#props`,type:`url`},{key:`1-2`,label:`Components Events`,data:`https://vuejs.org/guide/components/events.html#component-events`,type:`url`},{key:`1-3`,label:`Slots`,data:`https://vuejs.org/guide/components/slots.html#slots`,type:`url`}]}],code:{basic:`
<Tree :value="nodes" class="w-full md:w-[30rem]">
    <template #default="slotProps">
        <b>{{ slotProps.node.label }}</b>
    </template>
    <template #url="slotProps">
        <a :href="slotProps.node.data">{{ slotProps.node.label }}</a>
    </template>
</Tree>
`,options:`
<template>
    <div class="card">
        <Tree :value="nodes" class="w-full md:w-[30rem]">
            <template #default="slotProps">
                <b>{{ slotProps.node.label }}</b>
            </template>
            <template #url="slotProps">
                <a :href="slotProps.node.data" target="_blank" rel="noopener noreferrer" class="text-surface-700 dark:text-surface-0 hover:text-primary">{{ slotProps.node.label }}</a>
            </template>
        </Tree>
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: [
                {
                    key: '0',
                    label: 'Introduction',
                    children: [
                        { key: '0-0', label: 'What is Vue.js?', data: 'https://vuejs.org/guide/introduction.html#what-is-vue', type: 'url' },
                        { key: '0-1', label: 'Quick Start', data: 'https://vuejs.org/guide/quick-start.html#quick-start', type: 'url' },
                        { key: '0-2', label: 'Creating a Vue Application', data: 'https://vuejs.org/guide/essentials/application.html#creating-a-vue-application', type: 'url' },
                        { key: '0-3', label: 'Conditional Rendering', data: 'https://vuejs.org/guide/essentials/conditional.html#conditional-rendering', type: 'url' }
                    ]
                },
                {
                    key: '1',
                    label: 'Components In-Depth',
                    children: [
                        { key: '1-0', label: 'Component Registration', data: 'https://vuejs.org/guide/components/registration.html#component-registration', type: 'url' },
                        { key: '1-1', label: 'Props', data: 'https://vuejs.org/guide/components/props.html#props', type: 'url' },
                        { key: '1-2', label: 'Components Events', data: 'https://vuejs.org/guide/components/events.html#component-events', type: 'url' },
                        { key: '1-3', label: 'Slots', data: 'https://vuejs.org/guide/components/slots.html#slots', type: 'url' }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tree :value="nodes" class="w-full md:w-[30rem]">
            <template #default="slotProps">
                <b>{{ slotProps.node.label }}</b>
            </template>
            <template #url="slotProps">
                <a :href="slotProps.node.data" target="_blank" rel="noopener noreferrer" class="text-surface-700 dark:text-surface-0 hover:text-primary">{{ slotProps.node.label }}</a>
            </template>
        </Tree>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const nodes = ref([
    {
        key: '0',
        label: 'Introduction',
        children: [
            { key: '0-0', label: 'What is Vue.js?', data: 'https://vuejs.org/guide/introduction.html#what-is-vue', type: 'url' },
            { key: '0-1', label: 'Quick Start', data: 'https://vuejs.org/guide/quick-start.html#quick-start', type: 'url' },
            { key: '0-2', label: 'Creating a Vue Application', data: 'https://vuejs.org/guide/essentials/application.html#creating-a-vue-application', type: 'url' },
                { key: '0-3', label: 'Conditional Rendering', data: 'https://vuejs.org/guide/essentials/conditional.html#conditional-rendering', type: 'url' }
        ]
    },
    {
        key: '1',
        label: 'Components In-Depth',
        children: [
            { key: '1-0', label: 'Component Registration', data: 'https://vuejs.org/guide/components/registration.html#component-registration', type: 'url' },
            { key: '1-1', label: 'Props', data: 'https://vuejs.org/guide/components/props.html#props', type: 'url' },
            { key: '1-2', label: 'Components Events', data: 'https://vuejs.org/guide/components/events.html#component-events', type: 'url' },
            { key: '1-3', label: 'Slots', data: 'https://vuejs.org/guide/components/slots.html#slots', type: 'url' }
        ]
    }
]);
<\/script>
`,data:`
{
    key: '0',
    label: 'Introduction',
    children: [
        { key: '0-0', label: 'What is Vue.js?', data: 'https://vuejs.org/guide/introduction.html#what-is-vue', type: 'url' },
        { key: '0-1', label: 'Quick Start', data: 'https://vuejs.org/guide/quick-start.html#quick-start', type: 'url' },
        { key: '0-2', label: 'Creating a Vue Application', data: 'https://vuejs.org/guide/essentials/application.html#creating-a-vue-application', type: 'url' },
        { key: '0-3', label: 'Conditional Rendering', data: 'https://vuejs.org/guide/essentials/conditional.html#conditional-rendering', type: 'url' }
    ]
},
{
    key: '1',
    label: 'Components In-Depth',
    children: [
        { key: '1-0', label: 'Component Registration', data: 'https://vuejs.org/guide/components/registration.html#component-registration', type: 'url' },
        { key: '1-1', label: 'Props', data: 'https://vuejs.org/guide/components/props.html#props', type: 'url' },
        { key: '1-2', label: 'Components Events', data: 'https://vuejs.org/guide/components/events.html#component-events', type: 'url' },
        { key: '1-3', label: 'Slots', data: 'https://vuejs.org/guide/components/slots.html#slots', type: 'url' }
    ]
},
...`}}}},je={class:`card`},Me=[`href`];function Ne(o,c,d,f,m,g){return u(),e(a,null,[s(h,l(i(o.$attrs)),{default:p(()=>[...c[0]||=[t(`p`,null,[n(`Each node can have a distinct template by matching the `),t(`i`,null,`type`),n(` property to the slot name.`)],-1)]]),_:1},16),t(`div`,je,[s(v,{value:m.nodes,class:`w-full md:w-[30rem]`},{default:p(e=>[t(`b`,null,r(e.node.label),1)]),url:p(e=>[t(`a`,{href:e.node.data,target:`_blank`,rel:`noopener noreferrer`,class:`text-surface-700 dark:text-surface-0 hover:text-primary`},r(e.node.label),9,Me)]),_:1},8,[`value`])]),s(y,{code:m.code},null,8,[`code`])],64)}var Pe=c(Ae,[[`render`,Ne]]),$={};function Fe(e,r){return u(),o(h,l(i(e.$attrs)),{default:p(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ie=c($,[[`render`,Fe]]),Le={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:ee(`Tree`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:te(`Tree`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`tree`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ie}]}]}}},Re={class:`doc-main`};function ze(n,r,i,o,c,l){return u(),e(a,null,[t(`div`,Re,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Tree Theming`)],-1),s(m,{docs:c.docs},null,8,[`docs`])]),s(g,{docs:c.docs},null,8,[`docs`])],64)}var Be=c(Le,[[`render`,ze]]),Ve={data(){return{docs:[{id:`import`,label:`Import`,component:ae},{id:`basic`,label:`Basic`,component:M},{id:`controlled`,label:`Controlled`,component:L},{id:`selection`,label:`Selection`,children:[{id:`single`,label:`Single`,component:ke},{id:`multiple`,label:`Multiple`,component:Te},{id:`checkbox`,label:`Checkbox`,component:be}]},{id:`events`,label:`Events`,component:Y},{id:`lazy`,label:`Lazy`,component:le},{id:`template`,label:`Template`,component:Pe},{id:`filter`,label:`Filter`,component:ne},{id:`dragdrop`,label:`DragDrop`,children:[{id:`dragdrop-single`,label:`Single`,component:G},{id:`dragdrop-multiple`,label:`Multiple`,component:V}]},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:ge,themingDoc:Be}}};function He(e,t,n,r,i,a){return u(),o(x,{title:`Vue Tree Component`,header:`Tree`,description:`Tree is used to display hierarchical data.`,componentDocs:i.docs,apiDocs:[`Tree`,`TreeNode`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ue=c(Ve,[[`render`,He]]);export{Ue as default};