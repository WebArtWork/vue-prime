//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,h as d,hn as f,jr as p,lr as m,nr as h,pn as g,t as _,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./DOkw7HVA.js";import{t as C}from"./DsZkCx3y.js";import{t as w}from"./C3vrpcXY.js";import{c as T,d as E,f as ee,n as te,p as D}from"./ax-hKbzX.js";import{t as O}from"./BtpykZoH.js";import{t as k}from"./m0HD7MtZ.js";import{t as A}from"./7Xmd6W4m.js";import{r as j,t as M}from"./CX0eGGVu.js";import{n as N,r as P,t as F}from"./BVho7Rb6.js";import{t as I}from"./DPxNq1LU.js";import{t as L}from"./D16u7m1l.js";var R={data(){return{code:{basic:`
<span id="dd1"></span>Options</span>
<CascadeSelect aria-labelledby="dd1" />

<CascadeSelect aria-label="Options" />
`}}}};function z(e,t,i,a,o,c){return m(),s(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` Value to describe the component can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. The cascadeselect element has a `),n(`i`,null,`combobox`),r(` role in addition to `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-expanded`),r(` attributes. The relation between the combobox and the popup is created with `),n(`i`,null,`aria-controls`),r(` that refers to the id of the popup. `)],-1),t[2]||=n(`p`,null,[r(` The popup list has an id that refers to the `),n(`i`,null,`aria-controls`),r(` attribute of the `),n(`i`,null,`combobox`),r(` element and uses `),n(`i`,null,`tree`),r(` as the role. Each list item has a `),n(`i`,null,`treeitem`),r(` role along with `),n(`i`,null,`aria-label`),r(`, `),n(`i`,null,`aria-selected`),r(` and `),n(`i`,null,`aria-expanded`),r(` attributes. The container element of a treenode has the `),n(`i`,null,`group`),r(` role. The `),n(`i`,null,`aria-setsize`),r(`, `),n(`i`,null,`aria-posinset`),r(` and `),n(`i`,null,`aria-level`),r(` attributes are calculated implicitly and added to each treeitem. `)],-1),l(S,h({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=n(`h3`,null,`Closed State Keyboard Support`,-1),t[4]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the cascadeselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then last option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Opens the popup and moves focus to the option whose label starts with the characters being typed, if there is none then first option receives the focus.`)])])])],-1),t[5]||=n(`h3`,null,`Popup Keyboard Support`,-1),t[6]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Hides the popup and moves focus to the next tabbable element. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Hides the popup and moves focus to the previous tabbable element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Selects the focused option and closes the popup.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Selects the focused option and closes the popup.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup, moves focus to the cascadeselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`alt`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`Selects the focused option and closes the popup, then moves focus to the cascadeselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`If option is closed, opens the option otherwise moves focus to the first child option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`If option is open, closes the option otherwise moves focus to the parent option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the option whose label starts with the characters being typed.`)])])])],-1)]),_:1},16)}var B=u(R,[[`render`,z]]),V={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
    :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
`,options:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},H={class:`card flex justify-center`};function U(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(` CascadeSelect is used with the `),n(`i`,null,`v-model`),r(` property for two-way value binding along with the `),n(`i`,null,`options`),r(` collection. To define the label of a group `),n(`i`,null,`optionGroupLabel`),r(` property is needed and also `),n(`i`,null,`optionGroupChildren`),r(` is required to define the property that refers to the children of a group. Note that order of the `),n(`i`,null,`optionGroupChildren`),r(` matters as it should correspond to the data hierarchy. `)],-1)]]),_:1},16),n(`div`,H,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var W=u(V,[[`render`,U]]),G={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
    :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
`,options:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},K={class:`card flex justify-center`};function q(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`When `),n(`i`,null,`showClear`),r(` is enabled, a clear icon is added to reset the CascadeSelect.`)],-1)]]),_:1},16),n(`div`,K,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,showClear:``,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var J=u(G,[[`render`,q]]),Y={data(){return{code:{basic:`
<CascadeSelect disabled placeholder="Disabled" class="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect disabled placeholder="Disabled" class="w-56" />
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect disabled placeholder="Disabled" class="w-56" />
    </div>
</template>

<script setup>

<\/script>
`}}}},X={class:`card flex justify-center`};function Z(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`When `),n(`i`,null,`disabled`),r(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),n(`div`,X,[l(C,{disabled:``,placeholder:`Disabled`,class:`w-56`})]),l(S,{code:u.code},null,8,[`code`])],64)}var Q=u(Y,[[`render`,Z]]),ne={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<CascadeSelect v-model="selectedCity" variant="filled" :options="countries" optionLabel="cname" optionGroupLabel="name"
    :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
`,options:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" variant="filled" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" variant="filled" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},re={class:`card flex justify-center`};function ie(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`Specify the `),n(`i`,null,`variant`),r(` property as `),n(`i`,null,`filled`),r(` to display the component with a higher visual emphasis than the default `),n(`i`,null,`outlined`),r(` style.`)],-1)]]),_:1},16),n(`div`,re,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,variant:`filled`,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var ae=u(ne,[[`render`,ie]]),oe={data(){return{value1:null,value2:null,value3:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<FloatLabel class="w-full md:w-56">
    <CascadeSelect v-model="value1" inputId="over_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-56">
    <CascadeSelect v-model="value2" inputId="in_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-56">
    <CascadeSelect v-model="value3" inputId="on_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel class="w-full md:w-56">
            <CascadeSelect v-model="value1" inputId="over_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56">
            <CascadeSelect v-model="value2" inputId="in_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56">
            <CascadeSelect v-model="value3" inputId="on_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel class="w-full md:w-56">
            <CascadeSelect v-model="value1" inputId="over_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56">
            <CascadeSelect v-model="value2" inputId="in_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56">
            <CascadeSelect v-model="value3" inputId="on_label" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},se={class:`card flex flex-wrap justify-center items-end gap-4`};function ce(e,i,s,c,u,f){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[4]||=r(`A floating label appears on top of the input field when focused. Visit `,-1),l(d,{to:`/floatlabel`},{default:v(()=>[...i[3]||=[r(`FloatLabel`,-1)]]),_:1}),i[5]||=r(` documentation for more information.`,-1)])]),_:1},16),n(`div`,se,[l(w,{class:`w-full md:w-56`},{default:v(()=>[l(C,{modelValue:u.value1,"onUpdate:modelValue":i[0]||=e=>u.value1=e,inputId:`over_label`,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`},null,8,[`modelValue`,`options`]),i[6]||=n(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),l(w,{class:`w-full md:w-56`,variant:`in`},{default:v(()=>[l(C,{modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,inputId:`in_label`,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[7]||=n(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),l(w,{class:`w-full md:w-56`,variant:`on`},{default:v(()=>[l(C,{modelValue:u.value3,"onUpdate:modelValue":i[2]||=e=>u.value3=e,inputId:`on_label`,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`},null,8,[`modelValue`,`options`]),i[8]||=n(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),l(S,{code:u.code},null,8,[`code`])],64)}var le=u(oe,[[`render`,ce]]),ue={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<CascadeSelect v-model="selectedCity" fluid :options="countries" optionLabel="cname" optionGroupLabel="name"
    :optionGroupChildren="['states', 'cities']" placeholder="Select a City" />
`,options:`
<template>
    <div class="card">
        <CascadeSelect v-model="selectedCity" fluid :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" placeholder="Select a City" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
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
        <CascadeSelect v-model="selectedCity" fluid :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" placeholder="Select a City" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},de={class:`card`};function fe(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`The `),n(`i`,null,`fluid`),r(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),n(`div`,de,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,fluid:``,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var pe=u(ue,[[`render`,fe]]),me={data(){return{initialValues:{city:null},resolver:D(T({city:ee([T({cname:E().min(1,`City is required.`)}),te().refine(e=>!1,{message:`City is required.`})])})),countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
    <div class="flex flex-col gap-1">
        <CascadeSelect name="city" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
        <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
            <div class="flex flex-col gap-1">
                <CascadeSelect name="city" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
                <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
        <Toast />
    </div>
</template>

<script>
export default {
    data() {
        return {
            initialValues: {
                city: null
            },
            resolver: zodResolver(
                z.object({
                    city: z.union([
                        z.object({
                            cname: z.string().min(1, 'City is required.')
                        }),
                        z.any().refine((val) => false, { message: 'City is required.' })
                    ])
                })
            ),
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    },
    methods: {
        onFormSubmit({ valid }) {
            if (valid) {
                this.$toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
            }
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
            <div class="flex flex-col gap-1">
                <CascadeSelect name="city" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City" />
                <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
        <Toast />
    </div>
</template>

<script setup>
import { ref } from "vue";
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { useToast } from "@wawjs/vue-prime/usetoast";
import { z } from 'zod';

const toast = useToast();
const initialValues = ref({
    city: null
});

const resolver = ref(zodResolver(
    z.object({
        city: z.union([
            z.object({
                cname: z.string().min(1, 'City is required.')
            }),
            z.any().refine((val) => false, { message: 'City is required.' })
        ])
    })
));

const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
`}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},he={class:`card flex justify-center`},ge={class:`flex flex-col gap-1`};function _e(e,u,d,h,y,x){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[u[1]||=r(`CascadeSelect integrates seamlessly with the `,-1),f(g,{to:`/forms`},{default:v(()=>[...u[0]||=[r(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=r(` library.`,-1)])]),_:1},16),n(`div`,he,[l(O,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:x.onFormSubmit,class:`flex justify-center flex-col gap-4`},{default:v(e=>[n(`div`,ge,[l(C,{name:`city`,options:y.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`options`]),e.city?.invalid?(m(),s(k,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:v(()=>[r(i(e.city.error?.message),1)]),_:2},1024)):c(``,!0)]),l(_,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),l(S,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ve=u(me,[[`render`,_e]]),ye={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<IftaLabel class="w-full md:w-56">
    <CascadeSelect v-model="selectedCity" inputId="cs_city" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" variant="filled" />
    <label for="cs_city">City</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel class="w-full md:w-56">
            <CascadeSelect v-model="selectedCity" inputId="cs_city" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" variant="filled" />
            <label for="cs_city">City</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel class="w-full md:w-56">
            <CascadeSelect v-model="selectedCity" inputId="cs_city" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" class="w-full" variant="filled" />
            <label for="cs_city">City</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},be={class:`card flex justify-center`};function xe(e,i,s,c,u,f){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[2]||=r(`IftaLabel is used to create infield top aligned labels. Visit `,-1),l(d,{to:`/iftalabel`},{default:v(()=>[...i[1]||=[r(`IftaLabel`,-1)]]),_:1}),i[3]||=r(` documentation for more information.`,-1)])]),_:1},16),n(`div`,be,[l(A,{class:`w-full md:w-56`},{default:v(()=>[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,inputId:`cs_city`,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[4]||=n(`label`,{for:`cs_city`},`City`,-1)]),_:1})]),l(S,{code:u.code},null,8,[`code`])],64)}var Se=u(ye,[[`render`,xe]]),Ce={data(){return{code:{basic:`
import CascadeSelect from '@wawjs/vue-prime/cascadeselect';
`}}}};function we(e,n,r,i,s,c){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),l(S,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Te=u(Ce,[[`render`,we]]),Ee={data(){return{selectedCity1:null,selectedCity2:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<div class="card flex flex-wrap justify-center gap-4">
    <CascadeSelect v-model="selectedCity1" :invalid="!selectedCity1" :options="countries" optionLabel="cname" optionGroupLabel="name" 
        :optionGroupChildren="['states', 'cities']" class="w-full sm:w-56" placeholder="Select a City" />
    <CascadeSelect v-model="selectedCity2" :invalid="!selectedCity2" :options="countries" optionLabel="cname" optionGroupLabel="name" 
        :optionGroupChildren="['states', 'cities']" class="w-full sm:w-56" placeholder="Select a City" variant="filled" />
</div>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <CascadeSelect v-model="selectedCity1" :invalid="!selectedCity1" :options="countries" optionLabel="cname" optionGroupLabel="name" 
            :optionGroupChildren="['states', 'cities']" class="w-full sm:w-56" placeholder="Select a City" />
        <CascadeSelect v-model="selectedCity2" :invalid="!selectedCity2" :options="countries" optionLabel="cname" optionGroupLabel="name" 
            :optionGroupChildren="['states', 'cities']" class="w-full sm:w-56" placeholder="Select a City" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity1: null,
            selectedCity2: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <CascadeSelect v-model="selectedCity1" :invalid="!selectedCity1" :options="countries" optionLabel="cname" optionGroupLabel="name" 
            :optionGroupChildren="['states', 'cities']" class="w-full sm:w-56" placeholder="Select a City" />
        <CascadeSelect v-model="selectedCity2" :invalid="!selectedCity2" :options="countries" optionLabel="cname" optionGroupLabel="name" 
            :optionGroupChildren="['states', 'cities']" class="w-full sm:w-56" placeholder="Select a City" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity1 = ref(null);
const selectedCity2 = ref(null);
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},De={class:`card flex flex-wrap justify-center gap-4`};function Oe(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[2]||=[n(`p`,null,[r(`Invalid state is displayed using the `),n(`i`,null,`invalid`),r(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),n(`div`,De,[l(C,{modelValue:u.selectedCity1,"onUpdate:modelValue":i[0]||=e=>u.selectedCity1=e,invalid:!u.selectedCity1,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full sm:w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`invalid`,`options`]),l(C,{modelValue:u.selectedCity2,"onUpdate:modelValue":i[1]||=e=>u.selectedCity2=e,invalid:!u.selectedCity2,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full sm:w-56`,placeholder:`Select a City`,variant:`filled`},null,8,[`modelValue`,`invalid`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var ke=u(Ee,[[`render`,Oe]]),Ae={data(){return{code:{basic:`
<CascadeSelect loading placeholder="Loading..." class="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect loading placeholder="Loading..." class="w-56" />
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect loading placeholder="Loading..." class="w-56" />
    </div>
</template>

<script setup>

<\/script>
`}}}},je={class:`card flex justify-center`};function Me(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`Loading state can be used `),n(`i`,null,`loading`),r(` property.`)],-1)]]),_:1},16),n(`div`,je,[l(C,{loading:``,placeholder:`Loading...`,class:`w-56`})]),l(S,{code:u.code},null,8,[`code`])],64)}var Ne=u(Ae,[[`render`,Me]]),Pe={data(){return{value1:null,value2:null,value3:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<CascadeSelect v-model="value1" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
    class="w-56" size="small" placeholder="Small" />
<CascadeSelect v-model="value2" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
    class="w-56" placeholder="Normal" />
<CascadeSelect v-model="value3" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
    class="w-56" size="large" placeholder="Large" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <CascadeSelect v-model="value1" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
            class="w-56" size="small" placeholder="Small" />
        <CascadeSelect v-model="value2" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
            class="w-56" placeholder="Normal" />
        <CascadeSelect v-model="value3" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
            class="w-56" size="large" placeholder="Large" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <CascadeSelect v-model="value1" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
            class="w-56" size="small" placeholder="Small" />
        <CascadeSelect v-model="value2" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
            class="w-56" placeholder="Normal" />
        <CascadeSelect v-model="value3" :options="countries" optionLabel="cname" optionGroupLabel="name" :optionGroupChildren="['states', 'cities']" 
            class="w-56" size="large" placeholder="Large" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},Fe={class:`card flex flex-col items-center gap-4`};function Ie(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[3]||=[n(`p`,null,[r(`CascadeSelect provides `),n(`i`,null,`small`),r(` and `),n(`i`,null,`large`),r(` sizes as alternatives to the base.`)],-1)]]),_:1},16),n(`div`,Fe,[l(C,{modelValue:u.value1,"onUpdate:modelValue":i[0]||=e=>u.value1=e,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,size:`small`,placeholder:`Small`},null,8,[`modelValue`,`options`]),l(C,{modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Normal`},null,8,[`modelValue`,`options`]),l(C,{modelValue:u.value3,"onUpdate:modelValue":i[2]||=e=>u.value3=e,options:u.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,size:`large`,placeholder:`Large`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var Le=u(Pe,[[`render`,Ie]]),Re={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
<CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
    :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City">
    <template #option="slotProps">
        <div class="flex items-center">
            <img v-if="slotProps.option.states" :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px"  />
            <i v-if="slotProps.option.cities" class="pi pi-compass mr-2"></i>
            <i v-if="slotProps.option.cname" class="pi pi-map-marker mr-2"></i>
            <span>{{ slotProps.option.cname || slotProps.option.name }}</span>
        </div>
    </template>
    <template #dropdownicon>
        <i class="pi pi-map" />
    </template>
    <template #header>
        <div class="font-medium px-3 py-2">Available Countries</div>
    </template>
    <template #footer>
        <div class="px-3 py-1">
            <Button label="Add New" fluid severity="secondary" variant="text" size="small" icon="pi pi-plus" />
        </div>
    </template>
</CascadeSelect>
`,options:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img v-if="slotProps.option.states" :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px"  />
                    <i v-if="slotProps.option.cities" class="pi pi-compass mr-2"></i>
                    <i v-if="slotProps.option.cname" class="pi pi-map-marker mr-2"></i>
                    <span>{{ slotProps.option.cname || slotProps.option.name }}</span>
                </div>
            </template>
            <template #dropdownicon>
                <i class="pi pi-map" />
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Countries</div>
            </template>
            <template #footer>
                <div class="px-3 py-1">
                    <Button label="Add New" fluid severity="secondary" variant="text" size="small" icon="pi pi-plus" />
                </div>
            </template>
        </CascadeSelect>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            countries: [
                {
                    name: 'Australia',
                    code: 'AU',
                    states: [
                        {
                            name: 'New South Wales',
                            cities: [
                                { cname: 'Sydney', code: 'A-SY' },
                                { cname: 'Newcastle', code: 'A-NE' },
                                { cname: 'Wollongong', code: 'A-WO' }
                            ]
                        },
                        {
                            name: 'Queensland',
                            cities: [
                                { cname: 'Brisbane', code: 'A-BR' },
                                { cname: 'Townsville', code: 'A-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'Canada',
                    code: 'CA',
                    states: [
                        {
                            name: 'Quebec',
                            cities: [
                                { cname: 'Montreal', code: 'C-MO' },
                                { cname: 'Quebec City', code: 'C-QU' }
                            ]
                        },
                        {
                            name: 'Ontario',
                            cities: [
                                { cname: 'Ottawa', code: 'C-OT' },
                                { cname: 'Toronto', code: 'C-TO' }
                            ]
                        }
                    ]
                },
                {
                    name: 'United States',
                    code: 'US',
                    states: [
                        {
                            name: 'California',
                            cities: [
                                { cname: 'Los Angeles', code: 'US-LA' },
                                { cname: 'San Diego', code: 'US-SD' },
                                { cname: 'San Francisco', code: 'US-SF' }
                            ]
                        },
                        {
                            name: 'Florida',
                            cities: [
                                { cname: 'Jacksonville', code: 'US-JA' },
                                { cname: 'Miami', code: 'US-MI' },
                                { cname: 'Tampa', code: 'US-TA' },
                                { cname: 'Orlando', code: 'US-OR' }
                            ]
                        },
                        {
                            name: 'Texas',
                            cities: [
                                { cname: 'Austin', code: 'US-AU' },
                                { cname: 'Dallas', code: 'US-DA' },
                                { cname: 'Houston', code: 'US-HO' }
                            ]
                        }
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <CascadeSelect v-model="selectedCity" :options="countries" optionLabel="cname" optionGroupLabel="name"
            :optionGroupChildren="['states', 'cities']" class="w-56" placeholder="Select a City">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img v-if="slotProps.option.states" :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px"  />
                    <i v-if="slotProps.option.cities" class="pi pi-compass mr-2"></i>
                    <i v-if="slotProps.option.cname" class="pi pi-map-marker mr-2"></i>
                    <span>{{ slotProps.option.cname || slotProps.option.name }}</span>
                </div>
            </template>
            <template #dropdownicon>
                <i class="pi pi-map" />
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Countries</div>
            </template>
            <template #footer>
                <div class="px-3 py-1">
                    <Button label="Add New" fluid severity="secondary" variant="text" size="small" icon="pi pi-plus" />
                </div>
            </template>
        </CascadeSelect>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const countries = ref([
    {
        name: 'Australia',
        code: 'AU',
        states: [
            {
                name: 'New South Wales',
                cities: [
                    { cname: 'Sydney', code: 'A-SY' },
                    { cname: 'Newcastle', code: 'A-NE' },
                    { cname: 'Wollongong', code: 'A-WO' }
                ]
            },
            {
                name: 'Queensland',
                cities: [
                    { cname: 'Brisbane', code: 'A-BR' },
                    { cname: 'Townsville', code: 'A-TO' }
                ]
            }
        ]
    },
    {
        name: 'Canada',
        code: 'CA',
        states: [
            {
                name: 'Quebec',
                cities: [
                    { cname: 'Montreal', code: 'C-MO' },
                    { cname: 'Quebec City', code: 'C-QU' }
                ]
            },
            {
                name: 'Ontario',
                cities: [
                    { cname: 'Ottawa', code: 'C-OT' },
                    { cname: 'Toronto', code: 'C-TO' }
                ]
            }
        ]
    },
    {
        name: 'United States',
        code: 'US',
        states: [
            {
                name: 'California',
                cities: [
                    { cname: 'Los Angeles', code: 'US-LA' },
                    { cname: 'San Diego', code: 'US-SD' },
                    { cname: 'San Francisco', code: 'US-SF' }
                ]
            },
            {
                name: 'Florida',
                cities: [
                    { cname: 'Jacksonville', code: 'US-JA' },
                    { cname: 'Miami', code: 'US-MI' },
                    { cname: 'Tampa', code: 'US-TA' },
                    { cname: 'Orlando', code: 'US-OR' }
                ]
            },
            {
                name: 'Texas',
                cities: [
                    { cname: 'Austin', code: 'US-AU' },
                    { cname: 'Dallas', code: 'US-DA' },
                    { cname: 'Houston', code: 'US-HO' }
                ]
            }
        ]
    }
]);
<\/script>
`}}}},ze={class:`card flex justify-center`},Be={class:`flex items-center`},Ve=[`alt`],He={key:1,class:`pi pi-compass mr-2`},Ue={key:2,class:`pi pi-map-marker mr-2`},We={class:`px-3 py-1`};function Ge(r,s,u,d,f,h){return m(),t(o,null,[l(b,p(a(r.$attrs)),{default:v(()=>[...s[1]||=[n(`p`,null,`CascadeSelect offers multiple slots for customization through templating.`,-1)]]),_:1},16),n(`div`,ze,[l(C,{modelValue:f.selectedCity,"onUpdate:modelValue":s[0]||=e=>f.selectedCity=e,options:f.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},{option:v(r=>[n(`div`,Be,[r.option.states?(m(),t(`img`,{key:0,alt:r.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${r.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Ve)):c(``,!0),r.option.cities?(m(),t(`i`,He)):c(``,!0),r.option.cname?(m(),t(`i`,Ue)):c(``,!0),n(`span`,null,i(r.option.cname||r.option.name),1)])]),dropdownicon:v(()=>[...s[2]||=[n(`i`,{class:`pi pi-map`},null,-1)]]),header:v(()=>[...s[3]||=[n(`div`,{class:`font-medium px-3 py-2`},`Available Countries`,-1)]]),footer:v(()=>[n(`div`,We,[l(_,{label:`Add New`,fluid:``,severity:`secondary`,variant:`text`,size:`small`,icon:`pi pi-plus`})])]),_:1},8,[`modelValue`,`options`])]),l(S,{code:f.code},null,8,[`code`])],64)}var Ke=u(Re,[[`render`,Ge]]),qe={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],docs:[{data:F(`CascadeSelect`),key:`CascadeSelect`}]}}};function Je(e,t,n,r,i,a){return m(),s(I,{docs:i.docs},{default:v(()=>[l(C,{modelValue:i.selectedCity,"onUpdate:modelValue":t[0]||=e=>i.selectedCity=e,options:i.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],showClear:``,style:{"min-width":`14rem`},placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var $=u(qe,[[`render`,Je]]),Ye={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.cascadeselect`,label:`CascadeSelect PT Options`,component:j,data:F(`CascadeSelect`)}]}}},Xe={class:`doc-main`};function Ze(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,Xe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`CascadeSelect Pass Through`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var Qe=u(Ye,[[`render`,Ze]]),$e={};function et(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var tt=u($e,[[`render`,et]]),nt={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:j,data:N(`CascadeSelect`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:j,data:P(`CascadeSelect`)},{id:`theming.preset`,label:`Built-in Presets`,component:L,data:`cascadeselect`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:tt}]}]}}},rt={class:`doc-main`};function it(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,rt,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`CascadeSelect Theming`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var at=u(nt,[[`render`,it]]),ot={data(){return{docs:[{id:`import`,label:`Import`,component:Te},{id:`basic`,label:`Basic`,component:W},{id:`forms`,label:`Forms`,component:ve},{id:`template`,label:`Template`,component:Ke},{id:`loadingstate`,label:`Loading State`,component:Ne},{id:`floatlabel`,label:`Float Label`,component:le},{id:`iftalabel`,label:`Ifta Label`,component:Se},{id:`clearicon`,label:`Clear Icon`,component:J},{id:`sizes`,label:`Sizes`,component:Le},{id:`fluid`,label:`Fluid`,component:pe},{id:`filled`,label:`Filled`,component:ae},{id:`disabled`,label:`Disabled`,component:Q},{id:`invalid`,label:`Invalid`,component:ke},{id:`accessibility`,label:`Accessibility`,component:B}],ptComponent:Qe,themingDoc:at}}};function st(e,t,n,r,i,a){return m(),s(M,{title:`Vue CascadeSelect Component`,header:`CascadeSelect`,description:`CascadeSelect is a form component to select a value from a nested structure of options.`,componentDocs:i.docs,apiDocs:[`CascadeSelect`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ct=u(ot,[[`render`,st]]);export{ct as default};