import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./CsbEXI8G.js";import{t as g}from"./aWtJLJ76.js";import{t as _}from"./3ov5PR6A.js";import{t as v}from"./DZuPBnNS.js";import{t as y}from"./BDNMzG2s.js";import{s as b,t as x}from"#entry";import{n as S,r as C,t as w}from"./YJ0vMrr-.js";import{n as T,t as E}from"./UnDkH7mC.js";import{t as D}from"./DL-XYGXz.js";import{n as O,r as k,t as A}from"./Dnb0vtka.js";import{t as j}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as te}from"./TVEjftwL.js";import{c as M,d as N,f as P,n as F,p as I}from"./BGOawyKp.js";var L={data(){return{code:{basic:`
<span id="dd1"></span>Options</span>
<CascadeSelect aria-labelledby="dd1" />

<CascadeSelect aria-label="Options" />
`}}}};function R(e,t,n,o,c,l){let f=D,m=C;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` Value to describe the component can either be provided with `),u(`i`,null,`aria-labelledby`),d(` or `),u(`i`,null,`aria-label`),d(` props. The cascadeselect element has a `),u(`i`,null,`combobox`),d(` role in addition to `),u(`i`,null,`aria-haspopup`),d(` and `),u(`i`,null,`aria-expanded`),d(` attributes. The relation between the combobox and the popup is created with `),u(`i`,null,`aria-controls`),d(` that refers to the id of the popup. `)],-1),t[2]||=u(`p`,null,[d(` The popup list has an id that refers to the `),u(`i`,null,`aria-controls`),d(` attribute of the `),u(`i`,null,`combobox`),d(` element and uses `),u(`i`,null,`tree`),d(` as the role. Each list item has a `),u(`i`,null,`treeitem`),d(` role along with `),u(`i`,null,`aria-label`),d(`, `),u(`i`,null,`aria-selected`),d(` and `),u(`i`,null,`aria-expanded`),d(` attributes. The container element of a treenode has the `),u(`i`,null,`group`),d(` role. The `),u(`i`,null,`aria-setsize`),d(`, `),u(`i`,null,`aria-posinset`),d(` and `),u(`i`,null,`aria-level`),d(` attributes are calculated implicitly and added to each treeitem. `)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[3]||=u(`h3`,null,`Closed State Keyboard Support`,-1),t[4]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the cascadeselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then last option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Opens the popup and moves focus to the option whose label starts with the characters being typed, if there is none then first option receives the focus.`)])])])],-1),t[5]||=u(`h3`,null,`Popup Keyboard Support`,-1),t[6]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Hides the popup and moves focus to the next tabbable element. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`tab`)]),u(`td`,null,`Hides the popup and moves focus to the previous tabbable element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Selects the focused option and closes the popup.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Selects the focused option and closes the popup.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup, moves focus to the cascadeselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`alt`),d(` + `),u(`i`,null,`up arrow`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the cascadeselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`If option is closed, opens the option otherwise moves focus to the first child option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`If option is open, closes the option otherwise moves focus to the parent option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Moves focus to the option whose label starts with the characters being typed.`)])])])],-1)]),_:1},16)}var z=y(L,[[`render`,R]]),B={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},V={class:`card flex justify-center`};function H(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` CascadeSelect is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding along with the `),u(`i`,null,`options`),d(` collection. To define the label of a group `),u(`i`,null,`optionGroupLabel`),d(` property is needed and also `),u(`i`,null,`optionGroupChildren`),d(` is required to define the property that refers to the children of a group. Note that order of the `),u(`i`,null,`optionGroupChildren`),d(` matters as it should correspond to the data hierarchy. `)],-1)]]),_:1},16),u(`div`,V,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var U=y(B,[[`render`,H]]),W={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},G={class:`card flex justify-center`};function K(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`showClear`),d(` is enabled, a clear icon is added to reset the CascadeSelect.`)],-1)]]),_:1},16),u(`div`,G,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,showClear:``,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var q=y(W,[[`render`,K]]),J={data(){return{code:{basic:`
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
`}}}},Y={class:`card flex justify-center`};function X(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,Y,[p(_,{disabled:``,placeholder:`Disabled`,class:`w-56`})]),p(v,{code:s.code},null,8,[`code`])],64)}var Z=y(J,[[`render`,X]]),Q={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},ne={class:`card flex justify-center`};function re(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,ne,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,variant:`filled`,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var ie=y(Q,[[`render`,re]]),ae={data(){return{value1:null,value2:null,value3:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},oe={class:`card flex flex-wrap justify-center items-end gap-4`};function se(e,t,a,o,s,m){let _=b,v=C,y=h,x=g,S=D;return i(),c(l,null,[p(v,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[4]||=d(`A floating label appears on top of the input field when focused. Visit `,-1),p(_,{to:`/floatlabel`},{default:r(()=>[...t[3]||=[d(`FloatLabel`,-1)]]),_:1}),t[5]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,oe,[p(x,{class:`w-full md:w-56`},{default:r(()=>[p(y,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,inputId:`over_label`,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`},null,8,[`modelValue`,`options`]),t[6]||=u(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),p(x,{class:`w-full md:w-56`,variant:`in`},{default:r(()=>[p(y,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,inputId:`in_label`,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),t[7]||=u(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),p(x,{class:`w-full md:w-56`,variant:`on`},{default:r(()=>[p(y,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,inputId:`on_label`,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`},null,8,[`modelValue`,`options`]),t[8]||=u(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var ce=y(ae,[[`render`,se]]),le={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},ue={class:`card`};function de(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`The `),u(`i`,null,`fluid`),d(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),u(`div`,ue,[p(_,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,fluid:``,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var fe=y(le,[[`render`,de]]),pe={data(){return{initialValues:{city:null},resolver:I(M({city:P([M({cname:N().min(1,`City is required.`)}),F().refine(e=>!1,{message:`City is required.`})])})),countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},me={class:`card flex justify-center`},he={class:`flex flex-col gap-1`};function ge(t,s,g,_,y,b){let S=m,w=C,T=h,E=v,O=x,k=te,A=D;return i(),c(l,null,[p(w,n(f(t.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`CascadeSelect integrates seamlessly with the `,-1),p(S,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,me,[p(k,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:b.onFormSubmit,class:`flex justify-center flex-col gap-4`},{default:r(t=>[u(`div`,he,[p(T,{name:`city`,options:y.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},null,8,[`options`]),t.city?.invalid?(i(),a(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.city.error?.message),1)]),_:2},1024)):o(``,!0)]),p(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(A,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var _e=y(pe,[[`render`,ge]]),ve={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},ye={class:`card flex justify-center`};function be(e,t,a,o,s,m){let g=b,v=C,y=h,x=_,S=D;return i(),c(l,null,[p(v,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(`IftaLabel is used to create infield top aligned labels. Visit `,-1),p(g,{to:`/iftalabel`},{default:r(()=>[...t[1]||=[d(`IftaLabel`,-1)]]),_:1}),t[3]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,ye,[p(x,{class:`w-full md:w-56`},{default:r(()=>[p(y,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,inputId:`cs_city`,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),t[4]||=u(`label`,{for:`cs_city`},`City`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var xe=y(ve,[[`render`,be]]),Se={data(){return{code:{basic:`
import CascadeSelect from '@wawjs/vue-prime/cascadeselect';
`}}}};function Ce(e,t,r,a,o,s){let u=C,d=D;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var we=y(Se,[[`render`,Ce]]),Te={data(){return{selectedCity1:null,selectedCity2:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},Ee={class:`card flex flex-wrap justify-center gap-4`};function De(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,Ee,[p(_,{modelValue:s.selectedCity1,"onUpdate:modelValue":t[0]||=e=>s.selectedCity1=e,invalid:!s.selectedCity1,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full sm:w-56`,placeholder:`Select a City`},null,8,[`modelValue`,`invalid`,`options`]),p(_,{modelValue:s.selectedCity2,"onUpdate:modelValue":t[1]||=e=>s.selectedCity2=e,invalid:!s.selectedCity2,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-full sm:w-56`,placeholder:`Select a City`,variant:`filled`},null,8,[`modelValue`,`invalid`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Oe=y(Te,[[`render`,De]]),ke={data(){return{code:{basic:`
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
`}}}},Ae={class:`card flex justify-center`};function je(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`Loading state can be used `),u(`i`,null,`loading`),d(` property.`)],-1)]]),_:1},16),u(`div`,Ae,[p(_,{loading:``,placeholder:`Loading...`,class:`w-56`})]),p(v,{code:s.code},null,8,[`code`])],64)}var Me=y(ke,[[`render`,je]]),Ne={data(){return{value1:null,value2:null,value3:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},Pe={class:`card flex flex-col items-center gap-4`};function Fe(e,t,a,o,s,m){let g=C,_=h,v=D;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`CascadeSelect provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,Pe,[p(_,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,size:`small`,placeholder:`Small`},null,8,[`modelValue`,`options`]),p(_,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Normal`},null,8,[`modelValue`,`options`]),p(_,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,size:`large`,placeholder:`Large`},null,8,[`modelValue`,`options`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Ie=y(Ne,[[`render`,Fe]]),Le={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],code:{basic:`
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
`}}}},Re={class:`card flex justify-center`},ze={class:`flex items-center`},Be=[`alt`],Ve={key:1,class:`pi pi-compass mr-2`},He={key:2,class:`pi pi-map-marker mr-2`},Ue={class:`px-3 py-1`};function We(a,s,d,m,g,_){let v=C,y=x,b=h,S=D;return i(),c(l,null,[p(v,n(f(a.$attrs)),{default:r(()=>[...s[1]||=[u(`p`,null,`CascadeSelect offers multiple slots for customization through templating.`,-1)]]),_:1},16),u(`div`,Re,[p(b,{modelValue:g.selectedCity,"onUpdate:modelValue":s[0]||=e=>g.selectedCity=e,options:g.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],class:`w-56`,placeholder:`Select a City`},{option:r(n=>[u(`div`,ze,[n.option.states?(i(),c(`img`,{key:0,alt:n.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Be)):o(``,!0),n.option.cities?(i(),c(`i`,Ve)):o(``,!0),n.option.cname?(i(),c(`i`,He)):o(``,!0),u(`span`,null,e(n.option.cname||n.option.name),1)])]),dropdownicon:r(()=>[...s[2]||=[u(`i`,{class:`pi pi-map`},null,-1)]]),header:r(()=>[...s[3]||=[u(`div`,{class:`font-medium px-3 py-2`},`Available Countries`,-1)]]),footer:r(()=>[u(`div`,Ue,[p(y,{label:`Add New`,fluid:``,severity:`secondary`,variant:`text`,size:`small`,icon:`pi pi-plus`})])]),_:1},8,[`modelValue`,`options`])]),p(S,{code:g.code},null,8,[`code`])],64)}var Ge=y(Le,[[`render`,We]]),Ke={data(){return{selectedCity:null,countries:[{name:`Australia`,code:`AU`,states:[{name:`New South Wales`,cities:[{cname:`Sydney`,code:`A-SY`},{cname:`Newcastle`,code:`A-NE`},{cname:`Wollongong`,code:`A-WO`}]},{name:`Queensland`,cities:[{cname:`Brisbane`,code:`A-BR`},{cname:`Townsville`,code:`A-TO`}]}]},{name:`Canada`,code:`CA`,states:[{name:`Quebec`,cities:[{cname:`Montreal`,code:`C-MO`},{cname:`Quebec City`,code:`C-QU`}]},{name:`Ontario`,cities:[{cname:`Ottawa`,code:`C-OT`},{cname:`Toronto`,code:`C-TO`}]}]},{name:`United States`,code:`US`,states:[{name:`California`,cities:[{cname:`Los Angeles`,code:`US-LA`},{cname:`San Diego`,code:`US-SD`},{cname:`San Francisco`,code:`US-SF`}]},{name:`Florida`,cities:[{cname:`Jacksonville`,code:`US-JA`},{cname:`Miami`,code:`US-MI`},{cname:`Tampa`,code:`US-TA`},{cname:`Orlando`,code:`US-OR`}]},{name:`Texas`,cities:[{cname:`Austin`,code:`US-AU`},{cname:`Dallas`,code:`US-DA`},{cname:`Houston`,code:`US-HO`}]}]}],docs:[{data:A(`CascadeSelect`),key:`CascadeSelect`}]}}};function qe(e,t,n,o,s,c){let l=h,u=j;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.countries,optionLabel:`cname`,optionGroupLabel:`name`,optionGroupChildren:[`states`,`cities`],showClear:``,style:{"min-width":`14rem`},placeholder:`Select a City`},null,8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var Je=y(Ke,[[`render`,qe]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Je},{id:`pt.doc.cascadeselect`,label:`CascadeSelect PT Options`,component:T,data:A(`CascadeSelect`)}]}}},Ye={class:`doc-main`};function Xe(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,Ye,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`CascadeSelect Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Ze=y($,[[`render`,Xe]]),Qe={};function $e(e,t){let o=C;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var et=y(Qe,[[`render`,$e]]),tt={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:T,data:O(`CascadeSelect`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:T,data:k(`CascadeSelect`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`cascadeselect`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:et}]}]}}},nt={class:`doc-main`};function rt(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,nt,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`CascadeSelect Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var it=y(tt,[[`render`,rt]]),at={data(){return{docs:[{id:`import`,label:`Import`,component:we},{id:`basic`,label:`Basic`,component:U},{id:`forms`,label:`Forms`,component:_e},{id:`template`,label:`Template`,component:Ge},{id:`loadingstate`,label:`Loading State`,component:Me},{id:`floatlabel`,label:`Float Label`,component:ce},{id:`iftalabel`,label:`Ifta Label`,component:xe},{id:`clearicon`,label:`Clear Icon`,component:q},{id:`sizes`,label:`Sizes`,component:Ie},{id:`fluid`,label:`Fluid`,component:fe},{id:`filled`,label:`Filled`,component:ie},{id:`disabled`,label:`Disabled`,component:Z},{id:`invalid`,label:`Invalid`,component:Oe},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:Ze,themingDoc:it}}};function ot(e,t,n,r,o,s){let c=E;return i(),a(c,{title:`Vue CascadeSelect Component`,header:`CascadeSelect`,description:`CascadeSelect is a form component to select a value from a nested structure of options.`,componentDocs:o.docs,apiDocs:[`CascadeSelect`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var st=y(at,[[`render`,ot]]);export{st as default};