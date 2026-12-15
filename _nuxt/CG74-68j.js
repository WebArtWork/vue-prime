//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,jr as u,lr as d,nr as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./BJwJ33W4.js";import{t as v}from"./DOkw7HVA.js";import{r as y,t as ee}from"./CX0eGGVu.js";import{n as b,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={};function E(e,t){return d(),s(h,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,` Component currently uses a table based implementation and does not provide high level of screen reader support, a nested list implementation replacement is planned with aria roles and attributes aligned to a tree widget for high level of reader support in the upcoming versions. `,-1),n(`h3`,null,`Keyboard Support`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus through the focusable elements within the chart.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Toggles the expanded state of a node.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the expanded state of a node.`)])])])],-1)]]),_:1},16)}var D=l(T,[[`render`,E]]),O={data(){return{data:{label:`Argentina`,children:[{label:`Argentina`,children:[{label:`Argentina`},{label:`Croatia`}]},{label:`France`,children:[{label:`France`},{label:`Morocco`}]}]},code:{basic:`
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
`}}}},k={class:`card overflow-x-auto`};function A(e,s,l,f,m,g){return d(),t(o,null,[c(h,u(a(e.$attrs)),{default:p(()=>[...s[0]||=[n(`p`,null,[r(`OrganizationChart requires a collection of `),n(`i`,null,`TreeNode`),r(` instances as a `),n(`i`,null,`value`),r(`.`)],-1)]]),_:1},16),n(`div`,k,[c(_,{value:m.data},{default:p(e=>[n(`span`,null,i(e.node.label),1)]),_:1},8,[`value`])]),c(v,{code:m.code},null,8,[`code`])],64)}var j=l(O,[[`render`,A]]),M={data(){return{data:{key:`0`,type:`person`,styleClass:`!bg-indigo-100 !text-indigo-900 rounded-xl`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,name:`Amy Elsner`,title:`CEO`},children:[{key:`0_0`,type:`person`,styleClass:`!bg-purple-100 !text-purple-900 rounded-xl`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/annafali.png`,name:`Anna Fali`,title:`CMO`},children:[{label:`Sales`,styleClass:`!bg-purple-100 !text-purple-900 rounded-xl`},{label:`Marketing`,styleClass:`!bg-purple-100 !text-purple-900 rounded-xl`}]},{key:`0_1`,type:`person`,styleClass:`!bg-teal-100 !text-teal-900 rounded-xl`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png`,name:`Stephen Shaw`,title:`CTO`},children:[{label:`Development`,styleClass:`!bg-teal-100 !text-teal-900 rounded-xl`},{label:`UI/UX Design`,styleClass:`!bg-teal-100 !text-teal-900 rounded-xl`}]}]},code:{basic:`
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
`}}}},N={class:`card overflow-x-auto`},P={class:`flex flex-col`},F={class:`flex flex-col items-center`},I=[`alt`,`src`],L={class:`font-bold mb-2`};function R(e,s,l,f,m,g){return d(),t(o,null,[c(h,u(a(e.$attrs)),{default:p(()=>[...s[0]||=[n(`p`,null,[r(`Styling a specific node is configured with `),n(`i`,null,`styleClass`),r(` and `),n(`i`,null,`style`),r(` options of a TreeNode.`)],-1)]]),_:1},16),n(`div`,N,[c(_,{value:m.data,collapsible:``},{person:p(e=>[n(`div`,P,[n(`div`,F,[n(`img`,{alt:e.node.data.name,src:e.node.data.image,class:`mb-4 w-12 h-12`},null,8,I),n(`span`,L,i(e.node.data.name),1),n(`span`,null,i(e.node.data.title),1)])])]),default:p(e=>[n(`span`,null,i(e.node.label),1)]),_:1},8,[`value`])]),c(v,{code:m.code},null,8,[`code`])],64)}var z=l(M,[[`render`,R]]),B={data(){return{code:{basic:`
import OrganizationChart from '@wawjs/vue-prime/organizationchart';
`}}}};function V(e,n,r,i,s,l){return d(),t(o,null,[c(h,u(a(e.$attrs)),null,16),c(v,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var H=l(B,[[`render`,V]]),U={data(){return{data:{key:`0`,type:`person`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,name:`Amy Elsner`,title:`CEO`},children:[{key:`0_0`,type:`person`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/annafali.png`,name:`Anna Fali`,title:`CMO`},children:[{key:`0_0_0`,label:`Sales`},{key:`0_0_"1`,label:`Marketing`}]},{key:`0_1`,type:`person`,data:{image:`https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png`,name:`Stephen Shaw`,title:`CTO`},children:[{key:`0_1_0`,label:`Development`},{key:`0_1_1`,label:`UI/UX Design`}]}]},selection:{},code:{basic:`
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
`}}}},te={class:`card overflow-x-auto`},W={class:`flex flex-col`},G={class:`flex flex-col items-center`},K=[`alt`,`src`],q={class:`font-bold mb-2`};function J(e,s,l,f,m,g){return d(),t(o,null,[c(h,u(a(e.$attrs)),{default:p(()=>[...s[1]||=[n(`p`,null,[r(` Selection is enabled by defining the `),n(`i`,null,`selectionMode`),r(` to either "single" or "multiple" and specifying the `),n(`i`,null,`selectionKeys`),r(` with the v-model directive. Note that selection on a particular node can be disabled if the `),n(`i`,null,`selectable`),r(` is false on the node instance. `)],-1)]]),_:1},16),n(`div`,te,[c(_,{selectionKeys:m.selection,"onUpdate:selectionKeys":s[0]||=e=>m.selection=e,value:m.data,collapsible:``,selectionMode:`multiple`},{person:p(e=>[n(`div`,W,[n(`div`,G,[n(`img`,{alt:e.node.data.name,src:e.node.data.image,class:`mb-4 w-12 h-12`},null,8,K),n(`span`,q,i(e.node.data.name),1),n(`span`,null,i(e.node.data.title),1)])])]),default:p(e=>[n(`span`,null,i(e.node.label),1)]),_:1},8,[`selectionKeys`,`value`])]),c(v,{code:m.code},null,8,[`code`])],64)}var Y=l(U,[[`render`,J]]),X={data(){return{data:{key:`0`,type:`country`,label:`Argentina`,data:`ar`,children:[{key:`0_0`,type:`country`,label:`Argentina`,data:`ar`,children:[{key:`0_0_0`,type:`country`,label:`Argentina`,data:`ar`},{key:`0_0_1`,type:`country`,label:`Croatia`,data:`hr`}]},{key:`0_1`,type:`country`,label:`France`,data:`fr`,children:[{key:`0_1_0`,type:`country`,label:`France`,data:`fr`},{key:`0_1_1`,type:`country`,label:`Morocco`,data:`ma`}]}]},selection:{},code:{basic:`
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
`}}}},Z={class:`card overflow-x-auto`},Q={class:`flex flex-col items-center`},ne=[`alt`],re={class:`mt-4 font-medium text-lg`};function ie(s,l,f,m,g,y){return d(),t(o,null,[c(h,u(a(s.$attrs)),{default:p(()=>[...l[1]||=[n(`p`,null,[r(`The `),n(`i`,null,`type`),r(` property of an OrganizationChartNode is used to map a template to a node. If it is undefined, the default template is used.`)],-1)]]),_:1},16),n(`div`,Z,[c(_,{selectionKeys:g.selection,"onUpdate:selectionKeys":l[0]||=e=>g.selection=e,value:g.data,collapsible:``,selectionMode:`single`},{country:p(t=>[n(`div`,Q,[n(`img`,{alt:t.node.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`w-2rem flag flag-${t.node.data}`)},null,10,ne),n(`div`,re,i(t.node.label),1)])]),default:p(e=>[n(`span`,null,i(e.node.data.label),1)]),_:1},8,[`selectionKeys`,`value`])]),c(v,{code:g.code},null,8,[`code`])],64)}var ae=l(X,[[`render`,ie]]),oe={data(){return{data:{label:`Argentina`,children:[{label:`Argentina`,children:[{label:`Argentina`},{label:`Croatia`}]},{label:`France`,children:[{label:`France`},{label:`Morocco`}]}]},docs:[{data:S(`OrganizationChart`),key:`OrganizationChart`}]}}};function se(e,t,r,a,o,l){return d(),s(C,{docs:o.docs},{default:p(()=>[c(_,{value:o.data,collapsible:``},{default:p(e=>[n(`span`,null,i(e.node.label),1)]),_:1},8,[`value`])]),_:1},8,[`docs`])}var ce=l(oe,[[`render`,se]]),le={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ce},{id:`pt.doc.organizationchart`,label:`OrganizationChart PT Options`,component:y,data:S(`OrganizationChart`)}]}}},ue={class:`doc-main`};function de(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,ue,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`OrganizationChart Pass Through`)],-1),c(m,{docs:s.docs},null,8,[`docs`])]),c(g,{docs:s.docs},null,8,[`docs`])],64)}var fe=l(le,[[`render`,de]]),pe={};function $(e,t){return d(),s(h,u(a(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var me=l(pe,[[`render`,$]]),he={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:b(`OrganizationChart`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:x(`OrganizationChart`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`organizationchart`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:me}]}]}}},ge={class:`doc-main`};function _e(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,ge,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`OrganizationChart Theming`)],-1),c(m,{docs:s.docs},null,8,[`docs`])]),c(g,{docs:s.docs},null,8,[`docs`])],64)}var ve=l(he,[[`render`,_e]]),ye={data(){return{docs:[{id:`import`,label:`Import`,component:H},{id:`basic`,label:`Basic`,component:j},{id:`selection`,label:`Selection`,component:Y},{id:`template`,label:`Template`,component:ae},{id:`colored`,label:`Colored`,component:z},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:fe,themingDoc:ve}}};function be(e,t,n,r,i,a){return d(),s(ee,{title:`Vue Organization Chart Component`,header:`OrganizationChart`,description:`OrganizationChart visualizes hierarchical organization data.`,componentDocs:i.docs,apiDocs:[`OrganizationChart`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var xe=l(ye,[[`render`,be]]);export{xe as default};