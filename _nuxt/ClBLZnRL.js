import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./aWtJLJ76.js";import{t as m}from"./3ov5PR6A.js";import{t as h}from"./DZuPBnNS.js";import{t as g}from"./aGyU06rA.js";import{t as _}from"./BDNMzG2s.js";import{s as v,t as y}from"#entry";import{n as b,r as x,t as S}from"./YJ0vMrr-.js";import{n as C,t as w}from"./UnDkH7mC.js";import{t as T}from"./DL-XYGXz.js";import{n as E,r as D,t as O}from"./Dnb0vtka.js";import{t as k}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as te}from"./TVEjftwL.js";import{c as A,f as j,i as M,o as N,p as P,u as F}from"./BGOawyKp.js";import{t as I}from"./CUuYyoPH.js";var L={data(){return{code:{basic:`
<span id="dd1">Options</span>
<TreeSelect aria-labelledby="dd1" />

<TreeSelect aria-label="Options" />
`}}}};function R(e,t,a,s,c,d){let p=T,m=x;return r(),i(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` Value to describe the component can either be provided with `),l(`i`,null,`aria-labelledby`),u(` or `),l(`i`,null,`aria-label`),u(` props. The treeselect element has a `),l(`i`,null,`combobox`),u(` role in addition to `),l(`i`,null,`aria-haspopup`),u(` and `),l(`i`,null,`aria-expanded`),u(` attributes. The relation between the combobox and the popup is created with `),l(`i`,null,`aria-controls`),u(` that refers to the id of the popup. `)],-1),t[2]||=l(`p`,null,[u(` The popup list has an id that refers to the `),l(`i`,null,`aria-controls`),u(` attribute of the `),l(`i`,null,`combobox`),u(` element and uses `),l(`i`,null,`tree`),u(` as the role. Each list item has a `),l(`i`,null,`treeitem`),u(` role along with `),l(`i`,null,`aria-label`),u(`, `),l(`i`,null,`aria-selected`),u(` and `),l(`i`,null,`aria-expanded`),u(` attributes. In checkbox selection, `),l(`i`,null,`aria-checked`),u(` is used instead of `),l(`i`,null,`aria-selected`),u(`. Checkbox and toggle icons are hidden from screen readers as their parent element with `),l(`i`,null,`treeitem`),u(` role and attributes are used instead for readers and keyboard support. The container element of a treenode has the `),l(`i`,null,`group`),u(` role. The `),l(`i`,null,`aria-setsize`),u(`, `),l(`i`,null,`aria-posinset`),u(` and `),l(`i`,null,`aria-level`),u(` attributes are calculated implicitly and added to each treeitem. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=l(`h3`,null,`Closed State Keyboard Support`,-1),t[4]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the treeselect element.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Opens the popup and moves visual focus to the selected treenode, if there is none then first treenode receives the focus.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)])])])],-1),t[5]||=l(`h3`,null,`Popup Keyboard Support`,-1),t[6]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the next focusable element in the page tab sequence.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the previous focusable element in the page tab sequence.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Selects the focused option, closes the popup if selection mode is single.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Selects the focused option, closes the popup if selection mode is single.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`Closes the popup, moves focus to the treeselect element.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`Moves focus to the next treenode.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`up arrow`)]),l(`td`,null,`Moves focus to the previous treenode.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`right arrow`)]),l(`td`,null,`If node is closed, opens the node otherwise moves focus to the first child node.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`left arrow`)]),l(`td`,null,`If node is open, closes the node otherwise moves focus to the parent node.`)])])])],-1)]),_:1},16)}var z=_(L,[[`render`,R]]),B={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},V={class:`card flex justify-center`};function H(e,i,a,p,m,h){let _=v,y=x,b=g,S=T;return r(),s(c,null,[f(y,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(` TreeSelect is used with the `,-1),i[3]||=l(`i`,null,`v-model`,-1),i[4]||=u(` property for two-way value binding along with the `,-1),i[5]||=l(`i`,null,`options`,-1),i[6]||=u(` collection. Internally `,-1),f(_,{to:`/tree`},{default:n(()=>[...i[1]||=[u(`Tree`,-1)]]),_:1}),i[7]||=u(` component is used so the options model is based on TreeNode API. `,-1)]),i[8]||=l(`p`,null,[u(`In single selection mode, value binding should be the `),l(`i`,null,`key`),u(` value of a node.`)],-1)]),_:1},16),l(`div`,V,[f(b,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,options:m.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),f(S,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var U=_(B,[[`render`,H]]),W={data(){return{nodes:null,selectedValue:null,activeNodes:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},G={class:`card flex justify-center`};function K(e,i,a,p,m,h){let _=x,v=T,y=g;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Selection of multiple nodes via checkboxes is enabled by configuring `),l(`i`,null,`selectionMode`),u(` as `),l(`i`,null,`checkbox`),u(`.`)],-1),l(`p`,null,[u(` In checkbox selection mode, value binding should be a key-value pair where key is the node key and value is an object that has `),l(`i`,null,`checked`),u(` and `),l(`i`,null,`partialChecked`),u(` properties to represent the checked state of a node object to indicate selection. `)],-1)]]),_:1},16),f(v,o({code:m.activeNodes,hideToggleCode:``,importCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),l(`div`,G,[f(y,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,options:m.nodes,selectionMode:`checkbox`,placeholder:`Select Items`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),f(v,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var q=_(W,[[`render`,K]]),J={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},Y={class:`card flex justify-center`};function X(e,i,a,p,m,h){let _=x,v=g,y=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`showClear`),u(` is enabled, a clear icon is added to reset the TreeSelect.`)],-1)]]),_:1},16),l(`div`,Y,[f(v,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,showClear:``,options:m.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),f(y,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var Z=_(J,[[`render`,X]]),Q={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},ne={class:`card flex justify-center`};function re(e,i,a,p,m,h){let _=x,v=g,y=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),l(`div`,ne,[f(v,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,disabled:``,class:`md:w-80 w-full`,options:m.nodes,placeholder:`TreeSelect`},null,8,[`modelValue`,`options`])]),f(y,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var ie=_(Q,[[`render`,re]]),ae={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},oe={class:`card flex justify-center`};function se(e,i,a,p,m,h){let _=x,v=g,y=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Specify the `),l(`i`,null,`variant`),u(` property as `),l(`i`,null,`filled`),u(` to display the component with a higher visual emphasis than the default `),l(`i`,null,`outlined`),u(` style.`)],-1)]]),_:1},16),l(`div`,oe,[f(v,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,variant:`filled`,options:m.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),f(y,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var ce=_(ae,[[`render`,se]]),le={data(){return{nodes:null,selectedValue:null,selectedValue2:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},ue={class:`card flex flex-wrap justify-center items-end gap-4`};function de(e,i,a,p,m,h){let _=x,v=g,y=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(` Filtering is enabled by adding the `),l(`i`,null,`filter`),u(` property, by default label property of a node is used to compare against the value in the text field, in order to customize which field(s) should be used during search define `),l(`i`,null,`filterBy`),u(` property. In addition `),l(`i`,null,`filterMode`),u(` specifies the filtering strategy. In `),l(`i`,null,`lenient`),u(` mode when the query matches a node, children of the node are not searched further as all descendants of the node are included. On the other hand, in `),l(`i`,null,`strict`),u(` mode when the query matches a node, filtering continues on all descendants. `)],-1)]]),_:1},16),l(`div`,ue,[f(v,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,filter:``,filterMode:`lenient`,options:m.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`]),f(v,{modelValue:m.selectedValue2,"onUpdate:modelValue":i[1]||=e=>m.selectedValue2=e,filter:``,filterMode:`strict`,options:m.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),f(y,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var fe=_(le,[[`render`,de]]),pe={data(){return{nodes:null,value1:null,value2:null,value3:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},me={class:`card flex flex-wrap justify-center items-end gap-4`};function he(e,i,a,m,h,_){let y=v,b=x,S=g,C=p,w=T;return r(),s(c,null,[f(b,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[4]||=u(`A floating label appears on top of the input field when focused. Visit `,-1),f(y,{to:`/floatlabel`},{default:n(()=>[...i[3]||=[u(`FloatLabel`,-1)]]),_:1}),i[5]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,me,[f(C,{class:`w-full md:w-80`},{default:n(()=>[f(S,{modelValue:h.value1,"onUpdate:modelValue":i[0]||=e=>h.value1=e,inputId:`over_label`,options:h.nodes,class:`w-full`},null,8,[`modelValue`,`options`]),i[6]||=l(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),f(C,{class:`w-full md:w-80`,variant:`in`},{default:n(()=>[f(S,{modelValue:h.value2,"onUpdate:modelValue":i[1]||=e=>h.value2=e,inputId:`in_label`,options:h.nodes,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[7]||=l(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),f(C,{class:`w-full md:w-80`,variant:`on`},{default:n(()=>[f(S,{modelValue:h.value3,"onUpdate:modelValue":i[2]||=e=>h.value3=e,inputId:`on_label`,options:h.nodes,class:`w-full`},null,8,[`modelValue`,`options`]),i[8]||=l(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),f(w,o({code:h.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var ge=_(pe,[[`render`,he]]),_e={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},ve={class:`card`};function ye(e,i,a,p,m,h){let _=x,v=g,y=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`fluid`),u(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),l(`div`,ve,[f(v,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,options:m.nodes,placeholder:`Select Item`,fluid:``},null,8,[`modelValue`,`options`])]),f(y,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var be=_(_e,[[`render`,ye]]),xe={data(){return{initialValues:{node:null},resolver:P(A({node:j([F(M()),N(null)]).refine(e=>e!==null&&Object.keys(e).length>0,{message:`Selection is required.`})})),nodes:null,code:{basic:`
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
        `}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Se={class:`card flex justify-center`},Ce={class:`flex flex-col gap-1`};function we(o,p,m,_,v,b){let S=x,C=g,w=h,E=y,D=te,O=T;return r(),s(c,null,[f(S,t(d(o.$attrs)),{default:n(()=>[...p[0]||=[l(`p`,null,[u(`TreeSelect is used with the `),l(`i`,null,`v-model`),u(` property.`)],-1)]]),_:1},16),l(`div`,Se,[f(D,{resolver:v.resolver,initialValues:v.initialValues,onSubmit:b.onFormSubmit,class:`flex flex-col gap-4 w-full md:w-80`},{default:n(t=>[l(`div`,Ce,[f(C,{name:`node`,options:v.nodes,placeholder:`Select Item`,fluid:``},null,8,[`options`]),t.node?.invalid?(r(),i(w,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.node.error?.message),1)]),_:2},1024)):a(``,!0)]),f(E,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(O,{code:v.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Te=_(xe,[[`render`,we]]),Ee={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},De={class:`card flex justify-center`};function Oe(e,i,a,o,p,h){let _=v,y=x,b=g,S=m,C=T;return r(),s(c,null,[f(y,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(`IftaLabel is used to create infield top aligned labels. Visit `,-1),f(_,{to:`/iftalabel`},{default:n(()=>[...i[1]||=[u(`IftaLabel`,-1)]]),_:1}),i[3]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,De,[f(S,{class:`w-full md:w-80`},{default:n(()=>[f(b,{modelValue:p.selectedValue,"onUpdate:modelValue":i[0]||=e=>p.selectedValue=e,inputId:`t_file`,options:p.nodes,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[4]||=l(`label`,{for:`t_file`},`File`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var ke=_(Ee,[[`render`,Oe]]),Ae={data(){return{code:{basic:`
import TreeSelect from '@wawjs/vue-prime/treeselect';
`}}}};function je(e,n,i,a,o,l){let u=x,p=T;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Me=_(Ae,[[`render`,je]]),Ne={data(){return{nodes:null,selectedValue1:{},selectedValue2:{},code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},Pe={class:`card flex flex-wrap justify-center gap-4`};function Fe(e,i,a,p,m,h){let _=x,v=g,y=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(`Invalid state is displayed using the `),l(`i`,null,`invalid`),u(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),l(`div`,Pe,[f(v,{modelValue:m.selectedValue1,"onUpdate:modelValue":i[0]||=e=>m.selectedValue1=e,invalid:Object.keys(m.selectedValue1).length===0,class:`md:w-80 w-full`,options:m.nodes,placeholder:`TreeSelect`},null,8,[`modelValue`,`invalid`,`options`]),f(v,{modelValue:m.selectedValue2,"onUpdate:modelValue":i[1]||=e=>m.selectedValue2=e,invalid:Object.keys(m.selectedValue2).length===0,class:`md:w-80 w-full`,options:m.nodes,placeholder:`TreeSelect`,variant:`filled`},null,8,[`modelValue`,`invalid`,`options`])]),f(y,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var Ie=_(Ne,[[`render`,Fe]]),Le={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
`}}},mounted(){this.nodes=this.initiateNodes(),setTimeout(()=>{this.nodes.map(e=>e.loading=!1)},2e3)},methods:{onNodeExpand(e){e.children||(e.loading=!0,setTimeout(()=>{let t={...e};t.children=[];for(let n=0;n<3;n++)t.children.push({key:e.key+`-`+n,label:`Lazy `+e.label+`-`+n});this.nodes[parseInt(e.key,10)]={...t,loading:!1}},500))},initiateNodes(){return[{key:`0`,label:`Node 0`,leaf:!1,loading:!0},{key:`1`,label:`Node 1`,leaf:!1,loading:!0},{key:`2`,label:`Node 2`,leaf:!1,loading:!0}]}}},Re={class:`card flex justify-center`};function ze(e,i,a,p,m,h){let _=x,v=g,y=T;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Lazy loading is useful when dealing with huge datasets, in this example nodes are dynamically loaded on demand using `),l(`i`,null,`loading`),u(` property and `),l(`i`,null,`node-expand`),u(` method.`)],-1)]]),_:1},16),l(`div`,Re,[f(v,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,loadingMode:`icon`,options:m.nodes,onNodeExpand:h.onNodeExpand,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`,`onNodeExpand`])]),f(y,o({code:m.code},e.$attrs),null,16,[`code`])],64)}var Be=_(Le,[[`render`,ze]]),Ve={data(){return{nodes:null,selectedValue:null,activeNodes:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},He={class:`card flex justify-center`};function Ue(e,i,a,p,m,h){let _=x,v=T,y=g;return r(),s(c,null,[f(_,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(` More than one node is selectable by setting `),l(`i`,null,`selectionMode`),u(` to `),l(`i`,null,`multiple`),u(`. By default in multiple selection mode, metaKey press (e.g. `),l(`i`,null,`⌘`),u(`) is not necessary to add to existing selections. When the optional `),l(`i`,null,`metaKeySelection`),u(` is present, behavior is changed in a way that selecting a new node requires meta key to be present. Note that in touch enabled devices, TreeSelect always ignores metaKey. `)],-1),l(`p`,null,`In multiple selection mode, value binding should be a key-value pair where key is the node key and value is a boolean to indicate selection.`,-1)]]),_:1},16),f(v,o({code:m.activeNodes,hideToggleCode:``,importCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),l(`div`,He,[f(y,{modelValue:m.selectedValue,"onUpdate:modelValue":i[0]||=e=>m.selectedValue=e,options:m.nodes,selectionMode:`multiple`,display:`chip`,maxSelectedLabels:3,placeholder:`Select Items`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),f(v,o({code:m.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var We=_(Ve,[[`render`,Ue]]),Ge={data(){return{nodes:null,selectedValue:null,docs:[{data:O(`TreeSelect`),key:`TreeSelect`}]}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}};function Ke(e,t,a,o,s,c){let l=g,u=k;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.selectedValue,"onUpdate:modelValue":t[0]||=e=>s.selectedValue=e,options:s.nodes,selectionMode:`checkbox`,showClear:``,placeholder:`Select Item`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var qe=_(Ge,[[`render`,Ke]]),Je={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:qe},{id:`pt.doc.treeselect`,label:`TreeSelect PT Options`,component:C,data:O(`TreeSelect`)}]}}},Ye={class:`doc-main`};function Xe(e,t,n,i,a,o){let u=b,d=S;return r(),s(c,null,[l(`div`,Ye,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`TreeSelect Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Ze=_(Je,[[`render`,Xe]]),Qe={data(){return{value1:null,value2:null,value3:null,nodes:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},$e={class:`card flex flex-col items-center gap-4`};function et(e,i,a,o,p,m){let h=x,_=g,v=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`TreeSelect provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,$e,[f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,options:p.nodes,size:`small`,placeholder:`Small`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`]),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,options:p.nodes,placeholder:`Normal`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`]),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,options:p.nodes,size:`large`,placeholder:`Large`,class:`md:w-80 w-full`},null,8,[`modelValue`,`options`])]),f(v,{code:p.code},null,8,[`code`])],64)}var tt=_(Qe,[[`render`,et]]),$={data(){return{nodes:null,selectedValue:null,code:{basic:`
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
...`}}},mounted(){I.getTreeNodes().then(e=>this.nodes=e)}},nt={class:`card flex justify-center`},rt={class:`px-3 pt-1 pb-2 flex justify-between`};function it(e,i,a,u,p,m){let h=x,_=y,v=g,b=T;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,`TreeSelect offers multiple slots for customization through templating.`,-1)]]),_:1},16),l(`div`,nt,[f(v,{modelValue:p.selectedValue,"onUpdate:modelValue":i[0]||=e=>p.selectedValue=e,options:p.nodes,placeholder:`Select Item`,class:`md:w-80 w-full`},{dropdownicon:n(()=>[...i[2]||=[l(`i`,{class:`pi pi-search`},null,-1)]]),header:n(()=>[...i[3]||=[l(`div`,{class:`font-medium px-3 py-2`},`Available Files`,-1)]]),footer:n(()=>[l(`div`,rt,[f(_,{label:`Add New`,severity:`secondary`,text:``,size:`small`,icon:`pi pi-plus`}),f(_,{label:`Remove All`,severity:`danger`,text:``,size:`small`,icon:`pi pi-plus`})])]),_:1},8,[`modelValue`,`options`])]),f(b,o({code:p.code,service:[`NodeService`]},e.$attrs),null,16,[`code`])],64)}var at=_($,[[`render`,it]]),ot={};function st(e,a){let o=x;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ct=_(ot,[[`render`,st]]),lt={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:C,data:E(`TreeSelect`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:C,data:D(`TreeSelect`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`treeselect`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ct}]}]}}},ut={class:`doc-main`};function dt(e,t,n,i,a,o){let u=b,d=S;return r(),s(c,null,[l(`div`,ut,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`TreeSelect Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ft=_(lt,[[`render`,dt]]),pt={data(){return{docs:[{id:`import`,label:`Import`,component:Me},{id:`basic`,label:`Basic`,component:U},{id:`forms`,label:`Forms`,component:Te},{id:`multiple`,label:`Multiple`,component:We},{id:`checkbox`,label:`Checkbox`,component:q},{id:`lazy`,label:`Lazy`,component:Be},{id:`filter`,label:`Filter`,component:fe},{id:`template`,label:`Template`,component:at},{id:`floatlabel`,label:`Float Label`,component:ge},{id:`iftalabel`,label:`Ifta Label`,component:ke},{id:`clearicon`,label:`Clear Icon`,component:Z},{id:`sizes`,label:`Sizes`,component:tt},{id:`fluid`,label:`Fluid`,component:be},{id:`filled`,label:`Filled`,component:ce},{id:`disabled`,label:`Disabled`,component:ie},{id:`invalid`,label:`Invalid`,component:Ie},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:Ze,themingDoc:ft}}};function mt(e,t,n,a,o,s){let c=w;return r(),i(c,{title:`Vue TreeSelect Component`,header:`TreeSelect`,description:`TreeSelect is a form component to choose from hierarchical data.`,componentDocs:o.docs,apiDocs:[`TreeSelect`,`TreeNode`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ht=_(pt,[[`render`,mt]]);export{ht as default};