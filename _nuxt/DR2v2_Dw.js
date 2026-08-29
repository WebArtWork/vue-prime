import{Ft as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./RdVSowL4.js";import{t as p}from"./CYjHw_An.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as T}from"./CUuYyoPH.js";var E={};function D(e,t){let o=_;return r(),i(o,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[...t[0]||=[c(`h3`,null,`Screen Reader`,-1),c(`p`,null,[l(` Value to describe the component can either be provided with `),c(`i`,null,`aria-labelledby`),l(` or `),c(`i`,null,`aria-label`),l(` props. The root list element has a `),c(`i`,null,`tree`),l(` role whereas each list item has a `),c(`i`,null,`treeitem`),l(` role along with `),c(`i`,null,`aria-label`),l(`, `),c(`i`,null,`aria-selected`),l(` and `),c(`i`,null,`aria-expanded`),l(` attributes. In checkbox selection, `),c(`i`,null,`aria-checked`),l(` is used instead of `),c(`i`,null,`aria-selected`),l(`. The container element of a treenode has the `),c(`i`,null,`group`),l(` role. Checkbox and toggle icons are hidden from screen readers as their parent element with `),c(`i`,null,`treeitem`),l(` role and attributes are used instead for readers and keyboard support. The `),c(`i`,null,`aria-setsize`),l(`, `),c(`i`,null,`aria-posinset`),l(` and `),c(`i`,null,`aria-level`),l(` attributes are calculated implicitly and added to each treeitem. `)],-1),c(`h3`,null,`Keyboard Support`,-1),c(`div`,{class:`doc-tablewrapper`},[c(`table`,{class:`doc-table`},[c(`thead`,null,[c(`tr`,null,[c(`th`,null,`Key`),c(`th`,null,`Function`)])]),c(`tbody`,null,[c(`tr`,null,[c(`td`,null,[c(`i`,null,`tab`)]),c(`td`,null,` Moves focus to the first selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the next focusable element in the page tab sequence. `)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`shift`),l(` + `),c(`i`,null,`tab`)]),c(`td`,null,` Moves focus to the last selected node when focus enters the component, if there is none then first element receives the focus. If focus is already inside the component, moves focus to the previous focusable element in the page tab sequence. `)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`enter`)]),c(`td`,null,`Selects the focused treenode.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`space`)]),c(`td`,null,`Selects the focused treenode.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`down arrow`)]),c(`td`,null,`Moves focus to the next treenode.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`up arrow`)]),c(`td`,null,`Moves focus to the previous treenode.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`right arrow`)]),c(`td`,null,`If node is closed, opens the node otherwise moves focus to the first child node.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`left arrow`)]),c(`td`,null,`If node is open, closes the node otherwise moves focus to the parent node.`)])])])],-1)]]),_:1},16)}var O=m(E,[[`render`,D]]),k={data(){return{nodes:null,code:{basic:`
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
...`}}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)}},A={class:`card`};function j(e,i,f,m,h,g){let v=_,y=p,b=x;return r(),o(s,null,[d(v,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Tree component requires an array of TreeNode objects as its `),c(`i`,null,`value`),l(`.`)],-1)]]),_:1},16),c(`div`,A,[d(y,{value:h.nodes,class:`w-full md:w-[30rem]`},null,8,[`value`])]),d(b,a({code:h.code},e.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var M=m(k,[[`render`,j]]),N={data(){return{nodes:null,expandedKeys:{},code:{basic:`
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
...`}}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)},methods:{expandAll(){for(let e of this.nodes)this.expandNode(e);this.expandedKeys={...this.expandedKeys}},collapseAll(){this.expandedKeys={}},expandNode(e){if(e.children&&e.children.length){this.expandedKeys[e.key]=!0;for(let t of e.children)this.expandNode(t)}}}},P={class:`card`},F={class:`flex flex-wrap gap-2 mb-6`};function I(e,i,f,m,g,v){let y=_,b=h,S=p,C=x;return r(),o(s,null,[d(y,t(u(e.$attrs)),{default:n(()=>[...i[1]||=[c(`p`,null,[l(` Tree state can be controlled programmatically with the `),c(`i`,null,`expandedKeys`),l(` property that defines the keys that are expanded. This property is a Map instance whose key is the key of a node and value is a boolean. Note that `),c(`i`,null,`expandedKeys`),l(` also supports two-way binding with the v-model directive. `)],-1)]]),_:1},16),c(`div`,P,[c(`div`,F,[d(b,{type:`button`,icon:`pi pi-plus`,label:`Expand All`,onClick:v.expandAll},null,8,[`onClick`]),d(b,{type:`button`,icon:`pi pi-minus`,label:`Collapse All`,onClick:v.collapseAll},null,8,[`onClick`])]),d(S,{expandedKeys:g.expandedKeys,"onUpdate:expandedKeys":i[0]||=e=>g.expandedKeys=e,value:g.nodes,class:`w-full md:w-[30rem]`},null,8,[`expandedKeys`,`value`])]),d(C,a({code:g.code},e.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var L=m(N,[[`render`,I]]),R={data(){return{value1:[{key:`0-0`,label:`.github`,data:`.github folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0-0`,label:`workflows`,data:`workflows folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0-0-0`,label:`node.js.yml`,data:`node.js.yml file`,icon:`pi pi-fw pi-file`}]}]},{key:`0-1`,label:`.vscode`,data:`.vscode folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-1-0`,label:`extensions.json`,data:`extensions.json file`,icon:`pi pi-fw pi-file`}]},{key:`0-2`,label:`public`,data:`public folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-2-0`,label:`vite.svg`,data:`vite.svg file`,icon:`pi pi-fw pi-file`}]},{key:`0-3`,label:`src`,data:`src folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-3-0`,label:`assets`,data:`assets folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-3-0-0`,label:`vue.svg`,data:`vue.svg file`,icon:`pi pi-fw pi-file`}]},{key:`0-3-1`,label:`components`,data:`components folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-3-1-0`,label:`HelloWorld.vue`,data:`HelloWorld.vue file`,icon:`pi pi-fw pi-file`}]},{key:`0-3-2`,label:`App.vue`,data:`App.vue file`,icon:`pi pi-fw pi-file`},{key:`0-3-3`,label:`main.js`,data:`main.js file`,icon:`pi pi-fw pi-file`},{key:`0-3-4`,label:`style.css`,data:`style.css file`,icon:`pi pi-fw pi-file`}]},{key:`0-4`,label:`index.html`,data:`index.html file`,icon:`pi pi-fw pi-file`},{key:`0-5`,label:`package.json`,data:`package.json file`,icon:`pi pi-fw pi-file`},{key:`0-6`,label:`vite.config.js`,data:`vite.config.js file`,icon:`pi pi-fw pi-file`}],value2:[{key:`1-0`,label:`/etc`,icon:`pi pi-fw pi-folder`}],value3:[],code:{basic:`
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
]`}}}},z={class:`card flex flex-col md:flex-row gap-4`};function B(e,i,f,m,h,g){let v=_,y=p,b=x;return r(),o(s,null,[d(v,t(u(e.$attrs)),{default:n(()=>[...i[3]||=[c(`p`,null,[l(` Nodes can be transferred between multiple trees as well. The `),c(`i`,null,`draggableScope`),l(` and `),c(`i`,null,`droppableScope`),l(` properties defines keys to restrict the actions between trees. In this example, nodes can only be transferred from start to the end. `)],-1)]]),_:1},16),c(`div`,z,[d(y,{value:h.value1,"onUpdate:value":i[0]||=e=>h.value1=e,class:`flex-1 border border-surface rounded-lg`,draggableNodes:``,droppableNodes:``,draggableScope:`first`,droppableScope:`none`},{empty:n(()=>[...i[4]||=[l(` No Items Left `,-1)]]),_:1},8,[`value`]),d(y,{value:h.value2,"onUpdate:value":i[1]||=e=>h.value2=e,class:`flex-1 border border-surface rounded-lg`,draggableNodes:``,droppableNodes:``,draggableScope:`second`,droppableScope:`first`},{empty:n(()=>[...i[5]||=[l(` Drag Nodes Here `,-1)]]),_:1},8,[`value`]),d(y,{value:h.value3,"onUpdate:value":i[2]||=e=>h.value3=e,class:`flex-1 border border-surface rounded-lg`,draggableNodes:``,droppableNodes:``,droppableScope:[`first`,`second`]},{empty:n(()=>[...i[6]||=[l(` Drag Nodes Here `,-1)]]),_:1},8,[`value`])]),d(b,a({code:h.code},e.$attrs),null,16,[`code`])],64)}var V=m(R,[[`render`,B],[`__scopeId`,`data-v-9ec81205`]]),H={data(){return{nodes:[{key:`0`,label:`.github`,data:`.github folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0`,label:`workflows`,data:`workflows folder`,icon:`pi pi-fw pi-folder`,children:[{key:`0-0-0`,label:`node.js.yml`,data:`node.js.yml file`,icon:`pi pi-fw pi-file`}]}]},{key:`1`,label:`.vscode`,data:`.vscode folder`,icon:`pi pi-fw pi-folder`,children:[{key:`1-0`,label:`extensions.json`,data:`extensions.json file`,icon:`pi pi-fw pi-file`}]},{key:`2`,label:`public`,data:`public folder`,icon:`pi pi-fw pi-folder`,children:[{key:`2-0`,label:`vite.svg`,data:`vite.svg file`,icon:`pi pi-fw pi-file`}]},{key:`3`,label:`src`,data:`src folder`,icon:`pi pi-fw pi-folder`,children:[{key:`3-0`,label:`assets`,data:`assets folder`,icon:`pi pi-fw pi-folder`,children:[{key:`3-0-0`,label:`vue.svg`,data:`vue.svg file`,icon:`pi pi-fw pi-file`}]},{key:`3-1`,label:`components`,data:`components folder`,icon:`pi pi-fw pi-folder`,children:[{key:`3-1-0`,label:`HelloWorld.vue`,data:`HelloWorld.vue file`,icon:`pi pi-fw pi-file`}]},{key:`3-2`,label:`App.vue`,data:`App.vue file`,icon:`pi pi-fw pi-file`},{key:`3-3`,label:`main.js`,data:`main.js file`,icon:`pi pi-fw pi-file`},{key:`3-4`,label:`style.css`,data:`style.css file`,icon:`pi pi-fw pi-file`}]},{key:`4`,label:`index.html`,data:`index.html file`,icon:`pi pi-fw pi-file`},{key:`5`,label:`package.json`,data:`package.json file`,icon:`pi pi-fw pi-file`},{key:`6`,label:`vite.config.js`,data:`vite.config.js file`,icon:`pi pi-fw pi-file`}],code:{basic:`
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
]`}}}},U={class:`card`};function W(e,i,f,m,h,g){let v=_,y=p,b=x;return r(),o(s,null,[d(v,t(u(e.$attrs)),{default:n(()=>[...i[1]||=[c(`p`,null,[l(` Drag&Drop based reordering is enabled by adding the `),c(`i`,null,`draggableNodes`),l(` and `),c(`i`,null,`droppableNodes`),l(` properties and definining a two-way model binding to the `),c(`i`,null,`value`),l(` option. The optional `),c(`i`,null,`@node-drop`),l(` event is available to get notified about the new tree state. `)],-1)]]),_:1},16),c(`div`,U,[d(y,{value:h.nodes,"onUpdate:value":i[0]||=e=>h.nodes=e,class:`w-full md:w-[30rem]`,draggableNodes:``,droppableNodes:``},null,8,[`value`])]),d(b,a({code:h.code},e.$attrs),null,16,[`code`])],64)}var G=m(H,[[`render`,W]]),K={data(){return{nodes:null,selectedKey:null,code:{basic:`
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
...`}}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)},methods:{onNodeSelect(e){this.$toast.add({severity:`success`,summary:`Node Selected`,detail:e.label,life:3e3})},onNodeUnselect(e){this.$toast.add({severity:`warn`,summary:`Node Unselected`,detail:e.label,life:3e3})},onNodeExpand(e){this.$toast.add({severity:`info`,summary:`Node Expanded`,detail:e.label,life:3e3})},onNodeCollapse(e){this.$toast.add({severity:`info`,summary:`Node Collapsed`,detail:e.label,life:3e3})}}},q={class:`card`};function J(e,i,l,f,m,h){let g=_,v=p,y=x;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[1]||=[c(`p`,null,`An event is provided for each type of user interaction such as expand, collapse and selection.`,-1)]]),_:1},16),c(`div`,q,[d(v,{selectionKeys:m.selectedKey,"onUpdate:selectionKeys":i[0]||=e=>m.selectedKey=e,value:m.nodes,selectionMode:`single`,metaKeySelection:!1,onNodeSelect:h.onNodeSelect,onNodeUnselect:h.onNodeUnselect,onNodeExpand:h.onNodeExpand,onNodeCollapse:h.onNodeCollapse,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`,`onNodeSelect`,`onNodeUnselect`,`onNodeExpand`,`onNodeCollapse`])]),d(y,a({code:m.code},e.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var Y=m(K,[[`render`,J]]),X={data(){return{nodes:null,code:{basic:`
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
...`}}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)}},Z={class:`card flex flex-wrap justify-center gap-8`};function Q(e,i,f,m,h,g){let v=_,y=p,b=x;return r(),o(s,null,[d(v,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(` Filtering is enabled by adding the `),c(`i`,null,`filter`),l(` property, by default label property of a node is used to compare against the value in the text field, in order to customize which field(s) should be used during search define `),c(`i`,null,`filterBy`),l(` property. In addition `),c(`i`,null,`filterMode`),l(` specifies the filtering strategy. In `),c(`i`,null,`lenient`),l(` mode when the query matches a node, children of the node are not searched further as all descendants of the node are included. On the other hand, in `),c(`i`,null,`strict`),l(` mode when the query matches a node, filtering continues on all descendants. `)],-1)]]),_:1},16),c(`div`,Z,[d(y,{value:h.nodes,filter:!0,filterMode:`lenient`,class:`w-full md:w-[30rem]`},null,8,[`value`]),d(y,{value:h.nodes,filter:!0,filterMode:`strict`,class:`w-full md:w-[30rem]`},null,8,[`value`])]),d(b,a({code:h.code},e.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var ne=m(X,[[`render`,Q]]),re={data(){return{code:{basic:`
import Tree from '@wawjs/vue-prime/tree';
`}}}};function ie(e,n,i,a,c,l){let f=_,p=x;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ae=m(re,[[`render`,ie]]),oe={data(){return{nodes:null,code:{basic:`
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
`}}},mounted(){this.nodes=this.initiateNodes(),setTimeout(()=>{this.nodes.map(e=>e.loading=!1)},2e3)},methods:{onNodeExpand(e){e.children||(e.loading=!0,setTimeout(()=>{let t={...e};t.children=[];for(let n=0;n<3;n++)t.children.push({key:e.key+`-`+n,label:`Lazy `+e.label+`-`+n});let n={...this.nodes};n[parseInt(e.key,10)]={...t,loading:!1},this.nodes=n},500))},initiateNodes(){return[{key:`0`,label:`Node 0`,leaf:!1,loading:!0},{key:`1`,label:`Node 1`,leaf:!1,loading:!0},{key:`2`,label:`Node 2`,leaf:!1,loading:!0}]}}},se={class:`card`};function ce(e,i,a,f,m,h){let g=_,v=p,y=x;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Lazy loading is useful when dealing with huge datasets, in this example nodes are dynamically loaded on demand using `),c(`i`,null,`loading`),l(` property and `),c(`i`,null,`node-expand`),l(` method.`)],-1)]]),_:1},16),c(`div`,se,[d(v,{value:m.nodes,onNodeExpand:h.onNodeExpand,loadingMode:`icon`,class:`w-full md:w-[30rem]`},null,8,[`value`,`onNodeExpand`])]),d(y,{code:m.code},null,8,[`code`])],64)}var le=m(oe,[[`render`,ce]]),ue={data(){return{nodes:null,selectedKey:null,docs:[{data:w(`Tree`),key:`Tree`}]}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)}};function de(e,t,a,o,s,c){let l=p,u=ee;return r(),i(u,{docs:s.docs},{default:n(()=>[d(l,{selectionKeys:s.selectedKey,"onUpdate:selectionKeys":t[0]||=e=>s.selectedKey=e,filter:``,value:s.nodes,selectionMode:`checkbox`,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`])]),_:1},8,[`docs`])}var fe=m(ue,[[`render`,de]]),pe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:fe},{id:`pt.doc.tree`,label:`Tree PT Options`,component:y,data:w(`Tree`)}]}}},me={class:`doc-main`};function he(e,t,n,i,a,l){let u=g,f=v;return r(),o(s,null,[c(`div`,me,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Tree Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var ge=m(pe,[[`render`,he]]),_e={data(){return{nodes:null,selectedKey:null,code:{basic:`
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
...`}}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)}},ve={class:`card`};function ye(e,i,f,m,h,g){let v=_,y=p,b=x;return r(),o(s,null,[d(v,t(u(e.$attrs)),{default:n(()=>[...i[1]||=[c(`p`,null,[l(`Selection of multiple nodes via checkboxes is enabled by configuring `),c(`i`,null,`selectionMode`),l(` as `),c(`i`,null,`checkbox`),l(`.`)],-1),c(`p`,null,[l(` In checkbox selection mode, value binding should be a key-value pair where key is the node key and value is an object that has `),c(`i`,null,`checked`),l(` and `),c(`i`,null,`partialChecked`),l(` properties to represent the checked state of a node object to indicate selection. `)],-1)]]),_:1},16),c(`div`,ve,[d(y,{selectionKeys:h.selectedKey,"onUpdate:selectionKeys":i[0]||=e=>h.selectedKey=e,value:h.nodes,selectionMode:`checkbox`,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`])]),d(b,a({code:h.code},e.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var be=m(_e,[[`render`,ye]]),xe={data(){return{checked:!1,nodes:null,selectedKeys:null,code:{basic:`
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
...`}}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)}},Se={class:`card`},Ce={class:`flex items-center mb-6 gap-2`};function we(e,i,m,h,g,v){let y=_,b=f,S=p,C=x;return r(),o(s,null,[d(y,t(u(e.$attrs)),{default:n(()=>[...i[2]||=[c(`p`,null,[l(` More than one node is selectable by setting `),c(`i`,null,`selectionMode`),l(` to `),c(`i`,null,`multiple`),l(`. By default in multiple selection mode, metaKey press (e.g. `),c(`i`,null,`⌘`),l(`) is not necessary to add to existing selections. When the optional `),c(`i`,null,`metaKeySelection`),l(` is present, behavior is changed in a way that selecting a new node requires meta key to be present. Note that in touch enabled devices, Tree always ignores metaKey. `)],-1),c(`p`,null,`In multiple selection mode, value binding should be a key-value pair where key is the node key and value is a boolean to indicate selection.`,-1)]]),_:1},16),c(`div`,Se,[c(`div`,Ce,[d(b,{modelValue:g.checked,"onUpdate:modelValue":i[0]||=e=>g.checked=e,inputId:`input-metakey`},null,8,[`modelValue`]),i[3]||=c(`label`,{for:`input-metakey`},`MetaKey`,-1)]),d(S,{selectionKeys:g.selectedKeys,"onUpdate:selectionKeys":i[1]||=e=>g.selectedKeys=e,value:g.nodes,selectionMode:`multiple`,metaKeySelection:g.checked,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`,`metaKeySelection`])]),d(C,a({code:g.code},e.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var Te=m(xe,[[`render`,we]]),Ee={data(){return{nodes:null,selectedKey:null,code:{basic:`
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
...`}}},mounted(){T.getTreeNodes().then(e=>this.nodes=e)}},De={class:`card`};function Oe(e,i,f,m,h,g){let v=_,y=p,b=x;return r(),o(s,null,[d(v,t(u(e.$attrs)),{default:n(()=>[...i[1]||=[c(`p`,null,[l(`Single node selection is configured by setting `),c(`i`,null,`selectionMode`),l(` as `),c(`i`,null,`single`),l(` along with `),c(`i`,null,`selectionKeys`),l(` property to manage the selection value binding.`)],-1)]]),_:1},16),c(`div`,De,[d(y,{selectionKeys:h.selectedKey,"onUpdate:selectionKeys":i[0]||=e=>h.selectedKey=e,value:h.nodes,selectionMode:`single`,class:`w-full md:w-[30rem]`},null,8,[`selectionKeys`,`value`])]),d(b,a({code:h.code},e.$attrs,{service:[`NodeService`]}),null,16,[`code`])],64)}var ke=m(Ee,[[`render`,Oe]]),Ae={data(){return{nodes:[{key:`0`,label:`Introduction`,children:[{key:`0-0`,label:`What is Vue.js?`,data:`https://vuejs.org/guide/introduction.html#what-is-vue`,type:`url`},{key:`0-1`,label:`Quick Start`,data:`https://vuejs.org/guide/quick-start.html#quick-start`,type:`url`},{key:`0-2`,label:`Creating a Vue Application`,data:`https://vuejs.org/guide/essentials/application.html#creating-a-vue-application`,type:`url`},{key:`0-3`,label:`Conditional Rendering`,data:`https://vuejs.org/guide/essentials/conditional.html#conditional-rendering`,type:`url`}]},{key:`1`,label:`Components In-Depth`,children:[{key:`1-0`,label:`Component Registration`,data:`https://vuejs.org/guide/components/registration.html#component-registration`,type:`url`},{key:`1-1`,label:`Props`,data:`https://vuejs.org/guide/components/props.html#props`,type:`url`},{key:`1-2`,label:`Components Events`,data:`https://vuejs.org/guide/components/events.html#component-events`,type:`url`},{key:`1-3`,label:`Slots`,data:`https://vuejs.org/guide/components/slots.html#slots`,type:`url`}]}],code:{basic:`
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
...`}}}},je={class:`card`},Me=[`href`];function Ne(i,a,f,m,h,g){let v=_,y=p,b=x;return r(),o(s,null,[d(v,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`Each node can have a distinct template by matching the `),c(`i`,null,`type`),l(` property to the slot name.`)],-1)]]),_:1},16),c(`div`,je,[d(y,{value:h.nodes,class:`w-full md:w-[30rem]`},{default:n(t=>[c(`b`,null,e(t.node.label),1)]),url:n(t=>[c(`a`,{href:t.node.data,target:`_blank`,rel:`noopener noreferrer`,class:`text-surface-700 dark:text-surface-0 hover:text-primary`},e(t.node.label),9,Me)]),_:1},8,[`value`])]),d(b,{code:h.code},null,8,[`code`])],64)}var Pe=m(Ae,[[`render`,Ne]]),$={};function Fe(e,a){let o=_;return r(),i(o,t(u(e.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ie=m($,[[`render`,Fe]]),Le={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`Tree`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`Tree`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`tree`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ie}]}]}}},Re={class:`doc-main`};function ze(e,t,n,i,a,l){let u=g,f=v;return r(),o(s,null,[c(`div`,Re,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Tree Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var Be=m(Le,[[`render`,ze]]),Ve={data(){return{docs:[{id:`import`,label:`Import`,component:ae},{id:`basic`,label:`Basic`,component:M},{id:`controlled`,label:`Controlled`,component:L},{id:`selection`,label:`Selection`,children:[{id:`single`,label:`Single`,component:ke},{id:`multiple`,label:`Multiple`,component:Te},{id:`checkbox`,label:`Checkbox`,component:be}]},{id:`events`,label:`Events`,component:Y},{id:`lazy`,label:`Lazy`,component:le},{id:`template`,label:`Template`,component:Pe},{id:`filter`,label:`Filter`,component:ne},{id:`dragdrop`,label:`DragDrop`,children:[{id:`dragdrop-single`,label:`Single`,component:G},{id:`dragdrop-multiple`,label:`Multiple`,component:V}]},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:ge,themingDoc:Be}}};function He(e,t,n,a,o,s){let c=b;return r(),i(c,{title:`Vue Tree Component`,header:`Tree`,description:`Tree is used to display hierarchical data.`,componentDocs:o.docs,apiDocs:[`Tree`,`TreeNode`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ue=m(Ve,[[`render`,He]]);export{Ue as default};