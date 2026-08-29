import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./DijjL3Lm.js";import{t as m}from"./BDNMzG2s.js";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{n as v,t as y}from"./UnDkH7mC.js";import{t as b}from"./DL-XYGXz.js";import{n as x,r as S,t as C}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as w}from"./CiMBWsLk.js";var T={};function E(e,t){let n=g;return i(),a(n,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[...t[0]||=[l(`h3`,null,`Screen Reader`,-1),l(`p`,null,` Component currently uses a table based implementation and does not provide high level of screen reader support, a nested list implementation replacement is planned with aria roles and attributes aligned to a tree widget for high level of reader support in the upcoming versions. `,-1),l(`h3`,null,`Keyboard Support`,-1),l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus through the focusable elements within the chart.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Toggles the expanded state of a node.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Toggles the expanded state of a node.`)])])])],-1)]]),_:1},16)}var D=m(T,[[`render`,E]]),O={data(){return{data:{label:`Argentina`,children:[{label:`Argentina`,children:[{label:`Argentina`},{label:`Croatia`}]},{label:`France`,children:[{label:`France`},{label:`Morocco`}]}]},code:{basic:`
<OrganizationChart :value="data">
    <template #default="slotProps">
        <span>{{ slotProps.node.label }}</span>
    </template>
</OrganizationChart>
`,options:`
<template>
    <div class="card overflow-x-auto">
        <OrganizationChart :value="data">
            <template #default="slotProps">
                <span>{{ slotProps.node.label }}</span>
            </template>
        </OrganizationChart>
    </div>
</template>

<script>
export default {
    data() {
        return {
            data: {
                label: 'Argentina',
                children: [
                    {
                        label: 'Argentina',
                        children: [
                            {
                                label: 'Argentina'
                            },
                            {
                                label: 'Croatia'
                            }
                        ]
                    },
                    {
                        label: 'France',
                        children: [
                            {
                                label: 'France'
                            },
                            {
                                label: 'Morocco'
                            }
                        ]
                    }
                ]
            }
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card overflow-x-auto">
        <OrganizationChart :value="data">
            <template #default="slotProps">
                <span>{{ slotProps.node.label }}</span>
            </template>
        </OrganizationChart>
    </div>
</template>

<script setup>
import { ref } from "vue";

const data = ref({
    label: 'Argentina',
    children: [
        {
            label: 'Argentina',
            children: [
                {
                    label: 'Argentina'
                },
                {
                    label: 'Croatia'
                }
            ]
        },
        {
            label: 'France',
            children: [
                {
                    label: 'France'
                },
                {
                    label: 'Morocco'
                }
            ]
        }
    ]
});
<\/script>
`}}}},k={class:`card overflow-x-auto`};function A(t,a,o,m,h,_){let v=g,y=p,x=b;return i(),s(c,null,[f(v,n(d(t.$attrs)),{default:r(()=>[...a[0]||=[l(`p`,null,[u(`OrganizationChart requires a collection of `),l(`i`,null,`TreeNode`),u(` instances as a `),l(`i`,null,`value`),u(`.`)],-1)]]),_:1},16),l(`div`,k,[f(y,{value:h.data},{default:r(t=>[l(`span`,null,e(t.node.label),1)]),_:1},8,[`value`])]),f(x,{code:h.code},null,8,[`code`])],64)}var j=m(O,[[`render`,A]]),M={data(){return{data:{key:`0`,type:`person`,styleClass:`!bg-indigo-100 !text-indigo-900 rounded-xl`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,name:`Amy Elsner`,title:`CEO`},children:[{key:`0_0`,type:`person`,styleClass:`!bg-purple-100 !text-purple-900 rounded-xl`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/annafali.png`,name:`Anna Fali`,title:`CMO`},children:[{label:`Sales`,styleClass:`!bg-purple-100 !text-purple-900 rounded-xl`},{label:`Marketing`,styleClass:`!bg-purple-100 !text-purple-900 rounded-xl`}]},{key:`0_1`,type:`person`,styleClass:`!bg-teal-100 !text-teal-900 rounded-xl`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png`,name:`Stephen Shaw`,title:`CTO`},children:[{label:`Development`,styleClass:`!bg-teal-100 !text-teal-900 rounded-xl`},{label:`UI/UX Design`,styleClass:`!bg-teal-100 !text-teal-900 rounded-xl`}]}]},code:{basic:`
<OrganizationChart :value="data" collapsible>
    <template #person="slotProps">
        <div class="flex flex-col">
            <div class="flex flex-col items-center">
                <img :alt="slotProps.node.data.name" :src="slotProps.node.data.image" class="mb-4 w-12 h-12" />
                <span class="font-bold mb-2">{{ slotProps.node.data.name }}</span>
                <span>{{ slotProps.node.data.title }}</span>
            </div>
        </div>
    </template>
    <template #default="slotProps">
        <span>{{ slotProps.node.label }}</span>
    </template>
</OrganizationChart>
`,options:`
<template>
    <div class="card overflow-x-auto">
        <OrganizationChart :value="data" collapsible>
            <template #person="slotProps">
                <div class="flex flex-col">
                    <div class="flex flex-col items-center">
                        <img :alt="slotProps.node.data.name" :src="slotProps.node.data.image" class="mb-4 w-12 h-12" />
                        <span class="font-bold mb-2">{{ slotProps.node.data.name }}</span>
                        <span>{{ slotProps.node.data.title }}</span>
                    </div>
                </div>
            </template>
            <template #default="slotProps">
                <span>{{ slotProps.node.label }}</span>
            </template>
        </OrganizationChart>
    </div>
</template>

<script>
export default {
    data() {
        return {
            data: {
                key: '0',
                type: 'person',
                styleClass: '!bg-indigo-100 text-white rounded-xl',
                data: {
                    image: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
                    name: 'Amy Elsner',
                    title: 'CEO'
                },
                children: [
                    {
                        key: '0_0',
                        type: 'person',
                        styleClass: '!bg-purple-100 text-white rounded-xl',
                        data: {
                            image: 'https://primefaces.org/cdn/primevue/images/avatar/annafali.png',
                            name: 'Anna Fali',
                            title: 'CMO'
                        },
                        children: [
                            {
                                label: 'Sales',
                                styleClass: '!bg-purple-100 text-white rounded-xl'
                            },
                            {
                                label: 'Marketing',
                                styleClass: '!bg-purple-100 text-white rounded-xl'
                            }
                        ]
                    },
                    {
                        key: '0_1',
                        type: 'person',
                        styleClass: '!bg-teal-100 text-white rounded-xl',
                        data: {
                            image: 'https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png',
                            name: 'Stephen Shaw',
                            title: 'CTO'
                        },
                        children: [
                            {
                                label: 'Development',
                                styleClass: '!bg-teal-100 text-white rounded-xl'
                            },
                            {
                                label: 'UI/UX Design',
                                styleClass: '!bg-teal-100 text-white rounded-xl'
                            }
                        ]
                    }
                ]
            }
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card overflow-x-auto">
        <OrganizationChart :value="data" collapsible>
            <template #person="slotProps">
                <div class="flex flex-col">
                    <div class="flex flex-col items-center">
                        <img :alt="slotProps.node.data.name" :src="slotProps.node.data.image" class="mb-4 w-12 h-12" />
                        <span class="font-bold mb-2">{{ slotProps.node.data.name }}</span>
                        <span>{{ slotProps.node.data.title }}</span>
                    </div>
                </div>
            </template>
            <template #default="slotProps">
                <span>{{ slotProps.node.label }}</span>
            </template>
        </OrganizationChart>
    </div>
</template>

<script setup>
import { ref } from "vue";

const data = ref({
    key: '0',
    type: 'person',
    styleClass: '!bg-indigo-100 text-white rounded-xl',
    data: {
        image: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
        name: 'Amy Elsner',
        title: 'CEO'
    },
    children: [
        {
            key: '0_0',
            type: 'person',
            styleClass: '!bg-purple-100 text-white rounded-xl',
            data: {
                image: 'https://primefaces.org/cdn/primevue/images/avatar/annafali.png',
                name: 'Anna Fali',
                title: 'CMO'
            },
            children: [
                {
                    label: 'Sales',
                    styleClass: '!bg-purple-100 text-white rounded-xl'
                },
                {
                    label: 'Marketing',
                    styleClass: '!bg-purple-100 text-white rounded-xl'
                }
            ]
        },
        {
            key: '0_1',
            type: 'person',
            styleClass: '!bg-teal-100 text-white rounded-xl',
            data: {
                image: 'https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png',
                name: 'Stephen Shaw',
                title: 'CTO'
            },
            children: [
                {
                    label: 'Development',
                    styleClass: '!bg-teal-100 text-white rounded-xl'
                },
                {
                    label: 'UI/UX Design',
                    styleClass: '!bg-teal-100 text-white rounded-xl'
                }
            ]
        }
    ]
});
<\/script>
`}}}},N={class:`card overflow-x-auto`},P={class:`flex flex-col`},F={class:`flex flex-col items-center`},I=[`alt`,`src`],L={class:`font-bold mb-2`};function R(t,a,o,m,h,_){let v=g,y=p,x=b;return i(),s(c,null,[f(v,n(d(t.$attrs)),{default:r(()=>[...a[0]||=[l(`p`,null,[u(`Styling a specific node is configured with `),l(`i`,null,`styleClass`),u(` and `),l(`i`,null,`style`),u(` options of a TreeNode.`)],-1)]]),_:1},16),l(`div`,N,[f(y,{value:h.data,collapsible:``},{person:r(t=>[l(`div`,P,[l(`div`,F,[l(`img`,{alt:t.node.data.name,src:t.node.data.image,class:`mb-4 w-12 h-12`},null,8,I),l(`span`,L,e(t.node.data.name),1),l(`span`,null,e(t.node.data.title),1)])])]),default:r(t=>[l(`span`,null,e(t.node.label),1)]),_:1},8,[`value`])]),f(x,{code:h.code},null,8,[`code`])],64)}var z=m(M,[[`render`,R]]),B={data(){return{code:{basic:`
import OrganizationChart from '@wawjs/vue-prime/organizationchart';
`}}}};function V(e,t,r,a,o,l){let u=g,p=b;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var H=m(B,[[`render`,V]]),U={data(){return{data:{key:`0`,type:`person`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,name:`Amy Elsner`,title:`CEO`},children:[{key:`0_0`,type:`person`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/annafali.png`,name:`Anna Fali`,title:`CMO`},children:[{key:`0_0_0`,label:`Sales`},{key:`0_0_"1`,label:`Marketing`}]},{key:`0_1`,type:`person`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png`,name:`Stephen Shaw`,title:`CTO`},children:[{key:`0_1_0`,label:`Development`},{key:`0_1_1`,label:`UI/UX Design`}]}]},selection:{},code:{basic:`
<OrganizationChart v-model:selectionKeys="selection" :value="data" collapsible selectionMode="multiple">
    <template #person="slotProps">
        <div class="flex flex-col">
            <div class="flex flex-col items-center">
                <img :alt="slotProps.node.data.name" :src="slotProps.node.data.image" class="mb-4 w-12 h-12" />
                <span class="font-bold mb-2">{{ slotProps.node.data.name }}</span>
                <span>{{ slotProps.node.data.title }}</span>
            </div>
        </div>
    </template>
    <template #default="slotProps">
        <span>{{ slotProps.node.label }}</span>
    </template>
</OrganizationChart>
`,options:`
<template>
    <OrganizationChart v-model:selectionKeys="selection" :value="data" collapsible selectionMode="multiple">
        <template #person="slotProps">
            <div class="flex flex-col">
                <div class="flex flex-col items-center">
                    <img :alt="slotProps.node.data.name" :src="slotProps.node.data.image" class="mb-4 w-12 h-12" />
                    <span class="font-bold mb-2">{{ slotProps.node.data.name }}</span>
                    <span>{{ slotProps.node.data.title }}</span>
                </div>
            </div>
        </template>
        <template #default="slotProps">
            <span>{{ slotProps.node.label }}</span>
        </template>
    </OrganizationChart>
</template>

<script>
export default {
    data() {
        return {
            data: {
                key: '0',
                type: 'person',
                data: {
                    image: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
                    name: 'Amy Elsner',
                    title: 'CEO'
                },
                children: [
                    {
                        key: '0_0',
                        type: 'person',
                        data: {
                            image: 'https://primefaces.org/cdn/primevue/images/avatar/annafali.png',
                            name: 'Anna Fali',
                            title: 'CMO'
                        },
                        children: [
                            {
                                key: '0_0_0',
                                label: 'Sales'
                            },
                            {
                                key: '0_0_"1',
                                label: 'Marketing'
                            }
                        ]
                    },
                    {
                        key: '0_1',
                        type: 'person',
                        data: {
                            image: 'https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png',
                            name: 'Stephen Shaw',
                            title: 'CTO'
                        },
                        children: [
                            {
                                key: '0_1_0',
                                label: 'Development'
                            },
                            {
                                key: '0_1_1',
                                label: 'UI/UX Design'
                            }
                        ]
                    }
                ]
            },
            selection: {}
        };
    },
};
<\/script>
`,composition:`
<template>
    <OrganizationChart v-model:selectionKeys="selection" :value="data" collapsible selectionMode="multiple">
        <template #person="slotProps">
            <div class="flex flex-col">
                <div class="flex flex-col items-center">
                    <img :alt="slotProps.node.data.name" :src="slotProps.node.data.image" class="mb-4 w-12 h-12" />
                    <span class="font-bold mb-2">{{ slotProps.node.data.name }}</span>
                    <span>{{ slotProps.node.data.title }}</span>
                </div>
            </div>
        </template>
        <template #default="slotProps">
            <span>{{ slotProps.node.label }}</span>
        </template>
    </OrganizationChart>
</template>

<script setup>
import { ref } from "vue";

const data = ref({
    key: '0',
    type: 'person',
    data: {
        image: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
        name: 'Amy Elsner',
        title: 'CEO'
    },
    children: [
        {
            key: '0_0',
            type: 'person',
            data: {
                image: 'https://primefaces.org/cdn/primevue/images/avatar/annafali.png',
                name: 'Anna Fali',
                title: 'CMO'
            },
            children: [
                {
                    key: '0_0_0',
                    label: 'Sales'
                },
                {
                    key: '0_0_"1',
                    label: 'Marketing'
                }
            ]
        },
        {
            key: '0_1',
            type: 'person',
            data: {
                image: 'https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png',
                name: 'Stephen Shaw',
                title: 'CTO'
            },
            children: [
                {
                    key: '0_1_0',
                    label: 'Development'
                },
                {
                    key: '0_1_1',
                    label: 'UI/UX Design'
                }
            ]
        }
    ]
});
const selection = ref({});
<\/script>
`}}}},W={class:`card overflow-x-auto`},G={class:`flex flex-col`},K={class:`flex flex-col items-center`},q=[`alt`,`src`],te={class:`font-bold mb-2`};function J(t,a,o,m,h,_){let v=g,y=p,x=b;return i(),s(c,null,[f(v,n(d(t.$attrs)),{default:r(()=>[...a[1]||=[l(`p`,null,[u(` Selection is enabled by defining the `),l(`i`,null,`selectionMode`),u(` to either "single" or "multiple" and specifying the `),l(`i`,null,`selectionKeys`),u(` with the v-model directive. Note that selection on a particular node can be disabled if the `),l(`i`,null,`selectable`),u(` is false on the node instance. `)],-1)]]),_:1},16),l(`div`,W,[f(y,{selectionKeys:h.selection,"onUpdate:selectionKeys":a[0]||=e=>h.selection=e,value:h.data,collapsible:``,selectionMode:`multiple`},{person:r(t=>[l(`div`,G,[l(`div`,K,[l(`img`,{alt:t.node.data.name,src:t.node.data.image,class:`mb-4 w-12 h-12`},null,8,q),l(`span`,te,e(t.node.data.name),1),l(`span`,null,e(t.node.data.title),1)])])]),default:r(t=>[l(`span`,null,e(t.node.label),1)]),_:1},8,[`selectionKeys`,`value`])]),f(x,{code:h.code},null,8,[`code`])],64)}var Y=m(U,[[`render`,J]]),X={data(){return{data:{key:`0`,type:`country`,label:`Argentina`,data:`ar`,children:[{key:`0_0`,type:`country`,label:`Argentina`,data:`ar`,children:[{key:`0_0_0`,type:`country`,label:`Argentina`,data:`ar`},{key:`0_0_1`,type:`country`,label:`Croatia`,data:`hr`}]},{key:`0_1`,type:`country`,label:`France`,data:`fr`,children:[{key:`0_1_0`,type:`country`,label:`France`,data:`fr`},{key:`0_1_1`,type:`country`,label:`Morocco`,data:`ma`}]}]},selection:{},code:{basic:`
<OrganizationChart v-model:selectionKeys="selection" :value="data" collapsible selectionMode="single">
    <template #country="slotProps">
        <div class="flex flex-col items-center">
            <img :alt="slotProps.node.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`w-2rem flag flag-\${slotProps.node.data}\`" />
            <div class="mt-4 font-medium text-lg">{{ slotProps.node.label }}</div>
        </div>
    </template>
    <template #default="slotProps">
        <span>{{slotProps.node.label}}</span>
    </template>
</OrganizationChart>
`,options:`
<template>
    <div class="card overflow-x-auto">
        <OrganizationChart v-model:selectionKeys="selection" :value="data" collapsible selectionMode="single">
            <template #country="slotProps">
                <div class="flex flex-col items-center">
                    <img :alt="slotProps.node.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`w-2rem flag flag-\${slotProps.node.data}\`" />
                    <div class="mt-4 font-medium text-lg">{{ slotProps.node.label }}</div>
                </div>
            </template>
            <template #default="slotProps">
                <span>{{slotProps.node.data.label}}</span>
            </template>
        </OrganizationChart>
    </div>
</template>

<script>
export default {
    data() {
        return {
            data: {
                key: '0',
                type: 'country',
                label: 'Argentina',
                data: 'ar',
                children: [
                    {
                        key: '0_0',
                        type: 'country',
                        label: 'Argentina',
                        data: 'ar',
                        children: [
                            {
                                key: '0_0_0',
                                type: 'country',
                                label: 'Argentina',
                                data: 'ar'
                            },
                            {
                                key: '0_0_1',
                                type: 'country',
                                label: 'Croatia',
                                data: 'hr'
                            }
                        ]
                    },
                    {
                        key: '0_1',
                        type: 'country',
                        label: 'France',
                        data: 'fr',
                        children: [
                            {
                                key: '0_1_0',
                                type: 'country',
                                label: 'France',
                                data: 'fr'
                            },
                            {
                                key: '0_1_1',
                                type: 'country',
                                label: 'Morocco',
                                data: 'ma'
                            }
                        ]
                    }
                ]
            },
            selection: {},
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card overflow-x-auto">
        <OrganizationChart v-model:selectionKeys="selection" :value="data" collapsible selectionMode="single">
            <template #country="slotProps">
                <div class="flex flex-col items-center">
                    <img :alt="slotProps.node.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`w-2rem flag flag-\${slotProps.node.data}\`" />
                    <div class="mt-4 font-medium text-lg">{{ slotProps.node.label }}</div>
                </div>
            </template>
            <template #default="slotProps">
                <span>{{slotProps.node.data.label}}</span>
            </template>
        </OrganizationChart>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selection = ref({});
const data = ref({
    key: '0',
    type: 'country',
    label: 'Argentina',
    data: 'ar',
    children: [
        {
            key: '0_0',
            type: 'country',
            label: 'Argentina',
            data: 'ar',
            children: [
                {
                    key: '0_0_0',
                    type: 'country',
                    label: 'Argentina',
                    data: 'ar'
                },
                {
                    key: '0_0_1',
                    type: 'country',
                    label: 'Croatia',
                    data: 'hr'
                }
            ]
        },
        {
            key: '0_1',
            type: 'country',
            label: 'France',
            data: 'fr',
            children: [
                {
                    key: '0_1_0',
                    type: 'country',
                    label: 'France',
                    data: 'fr'
                },
                {
                    key: '0_1_1',
                    type: 'country',
                    label: 'Morocco',
                    data: 'ma'
                }
            ]
        }
    ]
});
<\/script>
`}}}},Z={class:`card overflow-x-auto`},Q={class:`flex flex-col items-center`},ne=[`alt`],re={class:`mt-4 font-medium text-lg`};function ie(a,o,m,h,_,v){let y=g,x=p,S=b;return i(),s(c,null,[f(y,n(d(a.$attrs)),{default:r(()=>[...o[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`type`),u(` property of an OrganizationChartNode is used to map a template to a node. If it is undefined, the default template is used.`)],-1)]]),_:1},16),l(`div`,Z,[f(x,{selectionKeys:_.selection,"onUpdate:selectionKeys":o[0]||=e=>_.selection=e,value:_.data,collapsible:``,selectionMode:`single`},{country:r(n=>[l(`div`,Q,[l(`img`,{alt:n.node.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`w-2rem flag flag-${n.node.data}`)},null,10,ne),l(`div`,re,e(n.node.label),1)])]),default:r(t=>[l(`span`,null,e(t.node.data.label),1)]),_:1},8,[`selectionKeys`,`value`])]),f(S,{code:_.code},null,8,[`code`])],64)}var ae=m(X,[[`render`,ie]]),oe={data(){return{data:{label:`Argentina`,children:[{label:`Argentina`,children:[{label:`Argentina`},{label:`Croatia`}]},{label:`France`,children:[{label:`France`},{label:`Morocco`}]}]},docs:[{data:C(`OrganizationChart`),key:`OrganizationChart`}]}}};function se(t,n,o,s,c,u){let d=p,m=ee;return i(),a(m,{docs:c.docs},{default:r(()=>[f(d,{value:c.data,collapsible:``},{default:r(t=>[l(`span`,null,e(t.node.label),1)]),_:1},8,[`value`])]),_:1},8,[`docs`])}var ce=m(oe,[[`render`,se]]),le={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ce},{id:`pt.doc.organizationchart`,label:`OrganizationChart PT Options`,component:v,data:C(`OrganizationChart`)}]}}},ue={class:`doc-main`};function de(e,t,n,r,a,o){let u=h,d=_;return i(),s(c,null,[l(`div`,ue,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`OrganizationChart Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var fe=m(le,[[`render`,de]]),pe={};function $(e,t){let o=g;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var me=m(pe,[[`render`,$]]),he={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`OrganizationChart`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:S(`OrganizationChart`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`organizationchart`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:me}]}]}}},ge={class:`doc-main`};function _e(e,t,n,r,a,o){let u=h,d=_;return i(),s(c,null,[l(`div`,ge,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`OrganizationChart Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ve=m(he,[[`render`,_e]]),ye={data(){return{docs:[{id:`import`,label:`Import`,component:H},{id:`basic`,label:`Basic`,component:j},{id:`selection`,label:`Selection`,component:Y},{id:`template`,label:`Template`,component:ae},{id:`colored`,label:`Colored`,component:z},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:fe,themingDoc:ve}}};function be(e,t,n,r,o,s){let c=y;return i(),a(c,{title:`Vue Organization Chart Component`,header:`OrganizationChart`,description:`OrganizationChart visualizes hierarchical organization data.`,componentDocs:o.docs,apiDocs:[`OrganizationChart`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var xe=m(ye,[[`render`,be]]);export{xe as default};