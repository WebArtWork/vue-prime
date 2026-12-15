//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,h as u,jr as d,lr as f,nr as p,t as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./DOkw7HVA.js";import{t as b}from"./Cp0h2QEr.js";import{t as x}from"./CyWKI0Jx.js";import{t as S}from"./C3vrpcXY.js";import{c as C,f as w,i as ee,o as te,p as T,u as E}from"./ax-hKbzX.js";import{t as D}from"./BtpykZoH.js";import{t as O}from"./m0HD7MtZ.js";import{t as k}from"./7Xmd6W4m.js";import{r as A,t as j}from"./CX0eGGVu.js";import{n as M,r as N,t as P}from"./BVho7Rb6.js";import{t as F}from"./DPxNq1LU.js";import{t as I}from"./D16u7m1l.js";var L={data(){return{code:{basic:`
<span id="dd1">Options</span>
<TreeSelect aria-labelledby="dd1" />

<TreeSelect aria-label="Options" />
`}}}};function R(e,r,i,a,s,l){return f(),o(_,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Value to describe the component can either be provided with `),t(`i`,null,`aria-labelledby`),n(` or `),t(`i`,null,`aria-label`),n(` props. The treeselect element has a `),t(`i`,null,`combobox`),n(` role in addition to `),t(`i`,null,`aria-haspopup`),n(` and `),t(`i`,null,`aria-expanded`),n(` attributes. The relation between the combobox and the popup is created with `),t(`i`,null,`aria-controls`),n(` that refers to the id of the popup. `)],-1),r[2]||=t(`p`,null,[n(` The popup list has an id that refers to the `),t(`i`,null,`aria-controls`),n(` attribute of the `),t(`i`,null,`combobox`),n(` element and uses `),t(`i`,null,`tree`),n(` as the role. Each list item has a `),t(`i`,null,`treeitem`),n(` role along with `),t(`i`,null,`aria-label`),n(`, `),t(`i`,null,`aria-selected`),n(` and `),t(`i`,null,`aria-expanded`),n(` attributes. In checkbox selection, `),t(`i`,null,`aria-checked`),n(` is used instead of `),t(`i`,null,`aria-selected`),n(`. Checkbox and toggle icons are hidden from screen readers as their parent element with `),t(`i`,null,`treeitem`),n(` role and attributes are used instead for readers and keyboard support. The container element of a treenode has the `),t(`i`,null,`group`),n(` role. The `),t(`i`,null,`aria-setsize`),n(`, `),t(`i`,null,`aria-posinset`),n(` and `),t(`i`,null,`aria-level`),n(` attributes are calculated implicitly and added to each treeitem. `)],-1),c(y,p({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[3]||=t(`h3`,null,`Closed State Keyboard Support`,-1),r[4]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the treeselect element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Opens the popup and moves visual focus to the selected treenode, if there is none then first treenode receives the focus.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)])])])],-1),r[5]||=t(`h3`,null,`Popup Keyboard Support`,-1),r[6]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the next focusable element in the page tab sequence.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the previous focusable element in the page tab sequence.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Selects the focused option, closes the popup if selection mode is single.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Selects the focused option, closes the popup if selection mode is single.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`escape`)]),t(`td`,null,`Closes the popup, moves focus to the treeselect element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Moves focus to the next treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Moves focus to the previous treenode.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`If node is closed, opens the node otherwise moves focus to the first child node.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`If node is open, closes the node otherwise moves focus to the parent node.`)])])])],-1)]),_:1},16)}var z=l(L,[[`render`,R]]),B={data(){return{nodes:null,selectedValue:null,code:{basic:`
<TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},V={class:`card flex justify-center`};function H(r,o,s,l,m,g){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[t(`p`,null,[o[2]||=n(` TreeSelect is used with the `,-1),o[3]||=t(`i`,null,`v-model`,-1),o[4]||=n(` property for two-way value binding along with the `,-1),o[5]||=t(`i`,null,`options`,-1),o[6]||=n(` collection. Internally `,-1),c(u,{to:`/tree`},{default:h(()=>[...o[1]||=[n(`Tree`,-1)]]),_:1}),o[7]||=n(` component is used so the options model is based on TreeNode API. `,-1)]),o[8]||=t(`p`,null,[n(`In single selection mode, value binding should be the `),t(`i`,null,`key`),n(` value of a node.`)],-1)]),_:1},16),t(`div`,V,[c(x,{modelValue:m.selectedValue,"onUpdate:modelValue":o[0]||=e=>m.selectedValue=e,options:m.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),c(y,p({code:m.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var U=l(B,[[`render`,H]]),W={data(){return{nodes:null,selectedValue:null,activeNodes:{basic:`
{
    '0-0': {
        partialChecked: false,
        checked: true
    }
}
`},code:{basic:`
<TreeSelect v-model="selectedValue" :options="nodes" selectionMode="checkbox" placeholder="Select Item" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" selectionMode="checkbox" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" selectionMode="checkbox" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},G={class:`card flex justify-center`};function K(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(`Selection of multiple nodes via checkboxes is enabled by configuring `),t(`i`,null,`selectionMode`),n(` as `),t(`i`,null,`checkbox`),n(`.`)],-1),t(`p`,null,[n(` In checkbox selection mode, value binding should be a key-value pair where key is the node key and value is an object that has `),t(`i`,null,`checked`),n(` and `),t(`i`,null,`partialChecked`),n(` properties to represent the checked state of a node object to indicate selection. `)],-1)]]),_:1},16),c(y,p({code:u.activeNodes,hideToggleCode:``,importCode:``,hideStackBlitz:``},r.$attrs),null,16,[`code`]),t(`div`,G,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,options:u.nodes,selectionMode:`checkbox`,placeholder:`Select Items`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var q=l(W,[[`render`,K]]),J={data(){return{nodes:null,selectedValue:null,code:{basic:`
<TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},Y={class:`card flex justify-center`};function X(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`showClear`),n(` is enabled, a clear icon is added to reset the TreeSelect.`)],-1)]]),_:1},16),t(`div`,Y,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,showClear:``,options:u.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var Z=l(J,[[`render`,X]]),Q={data(){return{nodes:null,selectedValue:null,code:{basic:`
<TreeSelect v-model="selectedValue" disabled class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" />
`,options:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" disabled class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" disabled class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},ne={class:`card flex justify-center`};function re(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,ne,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,disabled:``,class:`md:w-80 w-full`,options:u.nodes,placeholder:`TreeSelect`},null,8,[`modelValue`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var ie=l(Q,[[`render`,re]]),ae={data(){return{nodes:null,selectedValue:null,code:{basic:`
<TreeSelect v-model="selectedValue" variant="filled" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" variant="filled" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" variant="filled" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},oe={class:`card flex justify-center`};function se(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,oe,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,variant:`filled`,options:u.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var ce=l(ae,[[`render`,se]]),le={data(){return{nodes:null,selectedValue:null,selectedValue2:null,code:{basic:`
<TreeSelect v-model="selectedValue" filter filterMode="lenient" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
<TreeSelect v-model="selectedValue" filter filterMode="strict" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <TreeSelect v-model="selectedValue" filter filterMode="lenient" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
        <TreeSelect v-model="selectedValue" filter filterMode="strict" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
            selectedValue2: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <TreeSelect v-model="selectedValue" filter filterMode="lenient" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
        <TreeSelect v-model="selectedValue" filter filterMode="strict" :options="nodes" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);
const selectedValue2 = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},ue={class:`card flex flex-wrap justify-center items-end gap-4`};function de(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[2]||=[t(`p`,null,[n(` Filtering is enabled by adding the `),t(`i`,null,`filter`),n(` property, by default label property of a node is used to compare against the value in the text field, in order to customize which field(s) should be used during search define `),t(`i`,null,`filterBy`),n(` property. In addition `),t(`i`,null,`filterMode`),n(` specifies the filtering strategy. In `),t(`i`,null,`lenient`),n(` mode when the query matches a node, children of the node are not searched further as all descendants of the node are included. On the other hand, in `),t(`i`,null,`strict`),n(` mode when the query matches a node, filtering continues on all descendants. `)],-1)]]),_:1},16),t(`div`,ue,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,filter:``,filterMode:`lenient`,options:u.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`]),c(x,{modelValue:u.selectedValue2,"onUpdate:modelValue":o[1]||=e=>u.selectedValue2=e,filter:``,filterMode:`strict`,options:u.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var fe=l(le,[[`render`,de]]),pe={data(){return{nodes:null,value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel class="w-full md:w-80">
    <TreeSelect v-model="value1" inputId="over_label" :options="nodes" class="w-full" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-80" variant="in">
    <TreeSelect v-model="value2" inputId="in_label" :options="nodes" class="w-full" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-80" variant="on">
    <TreeSelect v-model="value3" inputId="on_label" :options="nodes" class="w-full" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel class="w-full md:w-80">
            <TreeSelect v-model="value1" inputId="over_label" :options="nodes" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="in">
            <TreeSelect v-model="value2" inputId="in_label" :options="nodes" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="on">
            <TreeSelect v-model="value3" inputId="on_label" :options="nodes" class="w-full" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            value1: null,
            value2: null,
            value3: null
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel class="w-full md:w-80">
            <TreeSelect v-model="value1" inputId="over_label" :options="nodes" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="in">
            <TreeSelect v-model="value2" inputId="in_label" :options="nodes" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="on">
            <TreeSelect v-model="value3" inputId="on_label" :options="nodes" class="w-full" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},me={class:`card flex flex-wrap justify-center items-end gap-4`};function he(r,o,s,l,m,g){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[t(`p`,null,[o[4]||=n(`A floating label appears on top of the input field when focused. Visit `,-1),c(u,{to:`/floatlabel`},{default:h(()=>[...o[3]||=[n(`FloatLabel`,-1)]]),_:1}),o[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,me,[c(S,{class:`w-full md:w-80`},{default:h(()=>[c(x,{modelValue:m.value1,"onUpdate:modelValue":o[0]||=e=>m.value1=e,inputId:`over_label`,options:m.nodes,class:`w-full`},null,8,[`modelValue`,`options`]),o[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),c(S,{class:`w-full md:w-80`,variant:`in`},{default:h(()=>[c(x,{modelValue:m.value2,"onUpdate:modelValue":o[1]||=e=>m.value2=e,inputId:`in_label`,options:m.nodes,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),o[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),c(S,{class:`w-full md:w-80`,variant:`on`},{default:h(()=>[c(x,{modelValue:m.value3,"onUpdate:modelValue":o[2]||=e=>m.value3=e,inputId:`on_label`,options:m.nodes,class:`w-full`},null,8,[`modelValue`,`options`]),o[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),c(y,p({code:m.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var ge=l(pe,[[`render`,he]]),_e={data(){return{nodes:null,selectedValue:null,code:{basic:`
<TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" fluid />
`,options:`
<template>
    <div class="card">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" fluid />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" fluid />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},ve={class:`card`};function ye(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,ve,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,options:u.nodes,placeholder:`Select Item`,fluid:``},null,8,[`modelValue`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var be=l(_e,[[`render`,ye]]),xe={data(){return{initialValues:{node:null},resolver:T(C({node:w([E(ee()),te(null)]).refine(e=>e!==null&&Object.keys(e).length>0,{message:`Selection is required.`})})),nodes:null,code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full md:w-80">
    <div class="flex flex-col gap-1">
        <TreeSelect name="node" :options="nodes" placeholder="Select Item" fluid />
        <Message v-if="$form.node?.invalid" severity="error" size="small" variant="simple">{{ $form.node.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full md:w-80">
            <div class="flex flex-col gap-1">
                <TreeSelect name="node" :options="nodes" placeholder="Select Item" fluid />
                <Message v-if="$form.node?.invalid" severity="error" size="small" variant="simple">{{ $form.node.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
</template>

<script>
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { z } from 'zod';
import { NodeService } from '/service/NodeService';

export default {
    data() {
        return {
            initialValues: {
                node: null
            },
            resolver: zodResolver(
                z.object({
                    node: z.union([z.record(z.boolean()), z.literal(null)]).refine((obj) => obj !== null && Object.keys(obj).length > 0, { message: 'Selection is required.' })
                })
            ),
            nodes: null,
        }
    },
    methods: {
        onFormSubmit({ valid }) {
            if (valid) {
                this.$toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
            }
        }
    }
}
<\/script>

`,composition:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full md:w-80">
            <div class="flex flex-col gap-1">
                <TreeSelect name="node" :options="nodes" placeholder="Select Item" fluid />
                <Message v-if="$form.node?.invalid" severity="error" size="small" variant="simple">{{ $form.node.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { useToast } from "@wawjs/vue-prime/usetoast";
import { z } from 'zod';
import { NodeService } from '/service/NodeService';

const toast = useToast();
const initialValues = ref({
    node: null
});
const resolver = ref(zodResolver(
    z.object({
        node: z.union([z.record(z.boolean()), z.literal(null)]).refine((obj) => obj !== null && Object.keys(obj).length > 0, { message: 'Selection is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Se={class:`card flex justify-center`},Ce={class:`flex flex-col gap-1`};function we(l,u,p,g,v,b){return f(),e(a,null,[c(_,d(i(l.$attrs)),{default:h(()=>[...u[0]||=[t(`p`,null,[n(`TreeSelect is used with the `),t(`i`,null,`v-model`),n(` property.`)],-1)]]),_:1},16),t(`div`,Se,[c(D,{resolver:v.resolver,initialValues:v.initialValues,onSubmit:b.onFormSubmit,class:`flex flex-col gap-4 w-full md:w-80`},{default:h(e=>[t(`div`,Ce,[c(x,{name:`node`,options:v.nodes,placeholder:`Select Item`,fluid:``},null,8,[`options`]),e.node?.invalid?(f(),o(O,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:h(()=>[n(r(e.node.error?.message),1)]),_:2},1024)):s(``,!0)]),c(m,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(y,{code:v.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Te=l(xe,[[`render`,we]]),Ee={data(){return{nodes:null,selectedValue:null,code:{basic:`
<IftaLabel class="w-full md:w-80">
    <TreeSelect v-model="selectedValue" inputId="t_file" :options="nodes" class="w-full" variant="filled" />
    <label for="t_file">File</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel class="w-full md:w-80">
            <TreeSelect v-model="selectedValue" inputId="t_file" :options="nodes" class="w-full" variant="filled" />
            <label for="t_file">File</label>
        </IftaLabel>
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel class="w-full md:w-80">
            <TreeSelect v-model="selectedValue" inputId="t_file" :options="nodes" class="w-full" variant="filled" />
            <label for="t_file">File</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},De={class:`card flex justify-center`};function Oe(r,o,s,l,p,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[t(`p`,null,[o[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),c(u,{to:`/iftalabel`},{default:h(()=>[...o[1]||=[n(`IftaLabel`,-1)]]),_:1}),o[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,De,[c(k,{class:`w-full md:w-80`},{default:h(()=>[c(x,{modelValue:p.selectedValue,"onUpdate:modelValue":o[0]||=e=>p.selectedValue=e,inputId:`t_file`,options:p.nodes,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),o[4]||=t(`label`,{for:`t_file`},`File`,-1)]),_:1})]),c(y,{code:p.code},null,8,[`code`])],64)}var ke=l(Ee,[[`render`,Oe]]),Ae={data(){return{code:{basic:`
import TreeSelect from '@wawjs/vue-prime/treeselect';
`}}}};function je(t,n,r,o,s,l){return f(),e(a,null,[c(_,d(i(t.$attrs)),null,16),c(y,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Me=l(Ae,[[`render`,je]]),Ne={data(){return{nodes:null,selectedValue1:{},selectedValue2:{},code:{basic:`
<TreeSelect v-model="selectedValue1" :invalid="Object.keys(selectedValue1).length === 0" class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" />
<TreeSelect v-model="selectedValue2" :invalid="Object.keys(selectedValue2).length === 0" class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" variant="filled" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <TreeSelect v-model="selectedValue1" :invalid="Object.keys(selectedValue1).length === 0" class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" />
        <TreeSelect v-model="selectedValue2" :invalid="Object.keys(selectedValue2).length === 0" class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" variant="filled" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue1: {},
            selectedValue2: {},
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <TreeSelect v-model="selectedValue1" :invalid="Object.keys(selectedValue1).length === 0" class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" />
        <TreeSelect v-model="selectedValue2" :invalid="Object.keys(selectedValue2).length === 0" class="md:w-80 w-full" :options="nodes" placeholder="TreeSelect" variant="filled" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue1 = ref({});
const selectedValue2 = ref({});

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},Pe={class:`card flex flex-wrap justify-center gap-4`};function Fe(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[2]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,Pe,[c(x,{modelValue:u.selectedValue1,"onUpdate:modelValue":o[0]||=e=>u.selectedValue1=e,invalid:Object.keys(u.selectedValue1).length===0,class:`md:w-80 w-full`,options:u.nodes,placeholder:`TreeSelect`},null,8,[`modelValue`,`invalid`,`options`]),c(x,{modelValue:u.selectedValue2,"onUpdate:modelValue":o[1]||=e=>u.selectedValue2=e,invalid:Object.keys(u.selectedValue2).length===0,class:`md:w-80 w-full`,options:u.nodes,placeholder:`TreeSelect`,variant:`filled`},null,8,[`modelValue`,`invalid`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var Ie=l(Ne,[[`render`,Fe]]),Le={data(){return{nodes:null,selectedValue:null,code:{basic:`
<TreeSelect v-model="selectedValue" loadingMode="icon" :options="nodes" @node-expand="onNodeExpand" placeholder="Select Item" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card">
        <TreeSelect v-model="selectedValue" loadingMode="icon" :options="nodes" @node-expand="onNodeExpand" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            nodes: null,
            selectedValue: null
        }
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

                    this.nodes[parseInt(node.key, 10)] = { ..._node, loading: false };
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
        <TreeSelect v-model="selectedValue" loadingMode="icon" :options="nodes" @node-expand="onNodeExpand" placeholder="Select Item" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const nodes = ref(null);
const selectedValue = ref(null);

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

            nodes.value[parseInt(node.key, 10)] = { ..._node, loading: false };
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
`}}},mounted(){this.nodes=this.initiateNodes(),setTimeout(()=>{this.nodes.map(e=>e.loading=!1)},2e3)},methods:{onNodeExpand(e){e.children||(e.loading=!0,setTimeout(()=>{let t={...e};t.children=[];for(let n=0;n<3;n++)t.children.push({key:e.key+`-`+n,label:`Lazy `+e.label+`-`+n});this.nodes[parseInt(e.key,10)]={...t,loading:!1}},500))},initiateNodes(){return[{key:`0`,label:`Node 0`,leaf:!1,loading:!0},{key:`1`,label:`Node 1`,leaf:!1,loading:!0},{key:`2`,label:`Node 2`,leaf:!1,loading:!0}]}}},Re={class:`card flex justify-center`};function ze(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(`Lazy loading is useful when dealing with huge datasets, in this example nodes are dynamically loaded on demand using `),t(`i`,null,`loading`),n(` property and `),t(`i`,null,`node-expand`),n(` method.`)],-1)]]),_:1},16),t(`div`,Re,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,loadingMode:`icon`,options:u.nodes,onNodeExpand:m.onNodeExpand,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`,`onNodeExpand`])]),c(y,p({code:u.code},r.$attrs),null,16,[`code`])],64)}var Be=l(Le,[[`render`,ze]]),Ve={data(){return{nodes:null,selectedValue:null,activeNodes:{basic:`
{
    '0-0': true,
    '0-1-0': true
}
`},code:{basic:`
<TreeSelect v-model="selectedValue" :options="nodes" selectionMode="multiple" display="chip" :maxSelectedLabels="3" placeholder="Select Items" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" selectionMode="multiple" display="chip" :maxSelectedLabels="3" placeholder="Select Items" class="md:w-80 w-full" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" selectionMode="multiple" display="chip" :maxSelectedLabels="3" placeholder="Select Items" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},He={class:`card flex justify-center`};function Ue(r,o,s,l,u,m){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(` More than one node is selectable by setting `),t(`i`,null,`selectionMode`),n(` to `),t(`i`,null,`multiple`),n(`. By default in multiple selection mode, metaKey press (e.g. `),t(`i`,null,`⌘`),n(`) is not necessary to add to existing selections. When the optional `),t(`i`,null,`metaKeySelection`),n(` is present, behavior is changed in a way that selecting a new node requires meta key to be present. Note that in touch enabled devices, TreeSelect always ignores metaKey. `)],-1),t(`p`,null,`In multiple selection mode, value binding should be a key-value pair where key is the node key and value is a boolean to indicate selection.`,-1)]]),_:1},16),c(y,p({code:u.activeNodes,hideToggleCode:``,importCode:``,hideStackBlitz:``},r.$attrs),null,16,[`code`]),t(`div`,He,[c(x,{modelValue:u.selectedValue,"onUpdate:modelValue":o[0]||=e=>u.selectedValue=e,options:u.nodes,selectionMode:`multiple`,display:`chip`,maxSelectedLabels:3,placeholder:`Select Items`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),c(y,p({code:u.code,service:[`NodeService`]},r.$attrs),null,16,[`code`])],64)}var We=l(Ve,[[`render`,Ue]]),Ge={data(){return{nodes:null,selectedValue:null,docs:[{data:P(`TreeSelect`),key:`TreeSelect`}]}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}};function Ke(e,t,n,r,i,a){return f(),o(F,{docs:i.docs},{default:h(()=>[c(x,{modelValue:i.selectedValue,"onUpdate:modelValue":t[0]||=e=>i.selectedValue=e,options:i.nodes,selectionMode:`checkbox`,showClear:``,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var qe=l(Ge,[[`render`,Ke]]),Je={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:qe},{id:`pt.doc.treeselect`,label:`TreeSelect PT Options`,component:A,data:P(`TreeSelect`)}]}}},Ye={class:`doc-main`};function Xe(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Ye,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`TreeSelect Pass Through`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var Ze=l(Je,[[`render`,Xe]]),Qe={data(){return{value1:null,value2:null,value3:null,nodes:null,code:{basic:`
<TreeSelect v-model="value1" :options="nodes" size="small" placeholder="Small" class="md:w-80 w-full" />
<TreeSelect v-model="value2" :options="nodes" placeholder="Normal" class="md:w-80 w-full" />
<TreeSelect v-model="value3" :options="nodes" size="large" placeholder="Large" class="md:w-80 w-full" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <TreeSelect v-model="value1" :options="nodes" size="small" placeholder="Small" class="md:w-80 w-full" />
        <TreeSelect v-model="value2" :options="nodes" placeholder="Normal" class="md:w-80 w-full" />
        <TreeSelect v-model="value3" :options="nodes" size="large" placeholder="Large" class="md:w-80 w-full" />
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null,
            nodes: null
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <TreeSelect v-model="value1" :options="nodes" size="small" placeholder="Small" class="md:w-80 w-full" />
        <TreeSelect v-model="value2" :options="nodes" placeholder="Normal" class="md:w-80 w-full" />
        <TreeSelect v-model="value3" :options="nodes" size="large" placeholder="Large" class="md:w-80 w-full" />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},$e={class:`card flex flex-col items-center gap-4`};function et(r,o,s,l,u,p){return f(),e(a,null,[c(_,d(i(r.$attrs)),{default:h(()=>[...o[3]||=[t(`p`,null,[n(`TreeSelect provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,$e,[c(x,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,options:u.nodes,size:`small`,placeholder:`Small`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`]),c(x,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,options:u.nodes,placeholder:`Normal`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`]),c(x,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,options:u.nodes,size:`large`,placeholder:`Large`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),c(y,{code:u.code},null,8,[`code`])],64)}var tt=l(Qe,[[`render`,et]]),$={data(){return{nodes:null,selectedValue:null,code:{basic:`
<TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full">
    <template #dropdownicon>
        <i class="pi pi-search" />
    </template>
    <template #header>
        <div class="font-medium px-3 py-2">Available Files</div>
    </template>
    <template #footer>
        <div class="px-3 pt-1 pb-2 flex justify-between">
            <Button label="Add New" severity="secondary" text size="small" icon="pi pi-plus" />
            <Button label="Remove All" severity="danger" text size="small" icon="pi pi-plus" />
        </div>
    </template>
</TreeSelect>
`,options:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full">
            <template #dropdownicon>
                <i class="pi pi-search" />
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Files</div>
            </template>
            <template #footer>
                <div class="px-3 pt-1 pb-2 flex justify-between">
                    <Button label="Add New" severity="secondary" text size="small" icon="pi pi-plus" />
                    <Button label="Remove All" severity="danger" text size="small" icon="pi pi-plus" />
                </div>
            </template>
        </TreeSelect>
    </div>
</template>

<script>
import { NodeService } from './service/NodeService';

export default {
    data() {
        return {
            nodes: null,
            selectedValue: null,
        }
    },
    mounted() {
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <TreeSelect v-model="selectedValue" :options="nodes" placeholder="Select Item" class="md:w-80 w-full">
            <template #dropdownicon>
                <i class="pi pi-search" />
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Files</div>
            </template>
            <template #footer>
                <div class="px-3 pt-1 pb-2 flex justify-between">
                    <Button label="Add New" severity="secondary" text size="small" icon="pi pi-plus" />
                    <Button label="Remove All" severity="danger" text size="small" icon="pi pi-plus" />
                </div>
            </template>
        </TreeSelect>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { NodeService } from './service/NodeService';

const nodes = ref(null);
const selectedValue = ref(null);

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
...`}}},mounted(){b.getTreeNodes().then(e=>this.nodes=e)}},nt={class:`card flex justify-center`},rt={class:`px-3 pt-1 pb-2 flex justify-between`};function it(n,r,o,s,l,u){return f(),e(a,null,[c(_,d(i(n.$attrs)),{default:h(()=>[...r[1]||=[t(`p`,null,`TreeSelect offers multiple slots for customization through templating.`,-1)]]),_:1},16),t(`div`,nt,[c(x,{modelValue:l.selectedValue,"onUpdate:modelValue":r[0]||=e=>l.selectedValue=e,options:l.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},{dropdownicon:h(()=>[...r[2]||=[t(`i`,{class:`pi pi-search`},null,-1)]]),header:h(()=>[...r[3]||=[t(`div`,{class:`font-medium px-3 py-2`},`Available Files`,-1)]]),footer:h(()=>[t(`div`,rt,[c(m,{label:`Add New`,severity:`secondary`,text:``,size:`small`,icon:`pi pi-plus`}),c(m,{label:`Remove All`,severity:`danger`,text:``,size:`small`,icon:`pi pi-plus`})])]),_:1},8,[`modelValue`,`options`])]),c(y,p({code:l.code,service:[`NodeService`]},n.$attrs),null,16,[`code`])],64)}var at=l($,[[`render`,it]]),ot={};function st(e,r){return f(),o(_,d(i(e.$attrs)),{default:h(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ct=l(ot,[[`render`,st]]),lt={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:A,data:M(`TreeSelect`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:A,data:N(`TreeSelect`)},{id:`theming.preset`,label:`Built-in Presets`,component:I,data:`treeselect`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ct}]}]}}},ut={class:`doc-main`};function dt(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,ut,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`TreeSelect Theming`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var ft=l(lt,[[`render`,dt]]),pt={data(){return{docs:[{id:`import`,label:`Import`,component:Me},{id:`basic`,label:`Basic`,component:U},{id:`forms`,label:`Forms`,component:Te},{id:`multiple`,label:`Multiple`,component:We},{id:`checkbox`,label:`Checkbox`,component:q},{id:`lazy`,label:`Lazy`,component:Be},{id:`filter`,label:`Filter`,component:fe},{id:`template`,label:`Template`,component:at},{id:`floatlabel`,label:`Float Label`,component:ge},{id:`iftalabel`,label:`Ifta Label`,component:ke},{id:`clearicon`,label:`Clear Icon`,component:Z},{id:`sizes`,label:`Sizes`,component:tt},{id:`fluid`,label:`Fluid`,component:be},{id:`filled`,label:`Filled`,component:ce},{id:`disabled`,label:`Disabled`,component:ie},{id:`invalid`,label:`Invalid`,component:Ie},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:Ze,themingDoc:ft}}};function mt(e,t,n,r,i,a){return f(),o(j,{title:`Vue TreeSelect Component`,header:`TreeSelect`,description:`TreeSelect is a form component to choose from hierarchical data.`,componentDocs:i.docs,apiDocs:[`TreeSelect`,`TreeNode`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ht=l(pt,[[`render`,mt]]);export{ht as default};