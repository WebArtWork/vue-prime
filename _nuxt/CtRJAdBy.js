import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./aWtJLJ76.js";import{t as g}from"./3ov5PR6A.js";import{t as _}from"./DZuPBnNS.js";import{t as v}from"./BESMw2Ru.js";import{t as y}from"./BDNMzG2s.js";import{s as b,t as x}from"#entry";import{n as S,r as C,t as w}from"./YJ0vMrr-.js";import{n as T,t as E}from"./UnDkH7mC.js";import{t as D}from"./DL-XYGXz.js";import{n as O,r as k,t as A}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as j}from"./TVEjftwL.js";import{c as M,d as N,f as P,n as F,p as I}from"./BGOawyKp.js";var L={data(){return{code:{basic:`
<span id="dd1"></span>Options</span>
<select aria-labelledby="dd1" />

<select aria-label="Options" />
`}}}};function R(e,t,n,o,c,l){let f=D,m=C;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` Value to describe the component can either be provided with `),u(`i`,null,`aria-labelledby`),d(` or `),u(`i`,null,`aria-label`),d(` props. The select element has a `),u(`i`,null,`combobox`),d(` role in addition to `),u(`i`,null,`aria-haspopup`),d(` and `),u(`i`,null,`aria-expanded`),d(` attributes. If the editable option is enabled `),u(`i`,null,`aria-autocomplete`),d(` is also added. The relation between the combobox and the popup is created with `),u(`i`,null,`aria-controls`),d(` and `),u(`i`,null,`aria-activedescendant`),d(` attribute is used to instruct screen reader which option to read during keyboard navigation within the popup list. `)],-1),t[2]||=u(`p`,null,[d(` The popup list has an id that refers to the `),u(`i`,null,`aria-controls`),d(` attribute of the `),u(`i`,null,`combobox`),d(` element and uses `),u(`i`,null,`listbox`),d(` as the role. Each list item has an `),u(`i`,null,`option`),d(` role, an id to match the `),u(`i`,null,`aria-activedescendant`),d(` of the input element along with `),u(`i`,null,`aria-label`),d(`, `),u(`i`,null,`aria-selected`),d(` and `),u(`i`,null,`aria-disabled`),d(` attributes. `)],-1),t[3]||=u(`p`,null,[d(`If filtering is enabled, `),u(`i`,null,`filterInputProps`),d(` can be defined to give `),u(`i`,null,`aria-*`),d(` props to the filter input element.`)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[4]||=u(`h3`,null,`Closed State Keyboard Support`,-1),t[5]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the select element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then last option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Opens the popup and moves focus to the option whose label starts with the characters being typed, if there is none and select is not editable then first option receives the focus.`)])])])],-1),t[6]||=u(`h3`,null,`Popup Keyboard Support`,-1),t[7]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the previous focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the select element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the select element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup, then moves focus to the select element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`alt`),d(` + `),u(`i`,null,`up arrow`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the select element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`If the select is editable, removes the visual focus from the current option and moves input cursor to one character left.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`If the select is editable, removes the visual focus from the current option and moves input cursor to one character right.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`If the select is editable, moves input cursor at the end, if not then moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`If the select is editable, moves input cursor at the beginning, if not then moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageUp`)]),u(`td`,null,`Jumps visual focus to first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageDown`)]),u(`td`,null,`Jumps visual focus to last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Moves focus to the option whose label starts with the characters being typed if select is not editable.`)])])])],-1),t[8]||=u(`h3`,null,`Filter Input Keyboard Support`,-1),t[9]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character left.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character right.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Closes the popup and moves focus to the select element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup and moves focus to the select element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)])])])],-1)]),_:1},16)}var z=y(L,[[`render`,R]]),B={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},V={class:`card flex justify-center`};function H(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` Select is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding along with the `),u(`i`,null,`options`),d(` collection. Label and value of an option are defined with the `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` would be necessary. `)],-1)]]),_:1},16),u(`div`,V,[p(g,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var U=y(B,[[`render`,H]]),W={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" checkmark :highlightOnSelect="false" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" checkmark :highlightOnSelect="false" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" checkmark :highlightOnSelect="false" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},G={class:`card flex justify-center`};function K(e,t,a,o,s,d){let m=C,h=v,g=D;return i(),c(l,null,[p(m,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,`An alternative way to highlight the selected option is displaying a checkmark instead.`,-1)]]),_:1},16),u(`div`,G,[p(h,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,optionLabel:`name`,placeholder:`Select a City`,checkmark:``,highlightOnSelect:!1,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(g,{code:s.code},null,8,[`code`])],64)}var q=y(W,[[`render`,K]]),J={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="selectedCity" :options="cities" showClear optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" :options="cities" showClear optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" :options="cities" showClear optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},Y={class:`card flex justify-center`};function X(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`showClear`),d(` is enabled, a clear icon is added to reset the Select.`)],-1)]]),_:1},16),u(`div`,Y,[p(g,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,showClear:``,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var Z=y(J,[[`render`,X]]),Q={data(){return{code:{basic:`
<Select disabled placeholder="Select a City" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select disabled placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select disabled placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script setup>

<\/script>
`}}}},ne={class:`card flex justify-center`};function re(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,ne,[p(g,{disabled:``,placeholder:`Select a City`,class:`w-full md:w-56`})]),p(_,{code:s.code},null,8,[`code`])],64)}var ie=y(Q,[[`render`,re]]),ae={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="selectedCity" editable :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" editable :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" editable :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},oe={class:`card flex justify-center`};function se(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`editable`),d(` is present, the input can also be entered with typing.`)],-1)]]),_:1},16),u(`div`,oe,[p(g,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,editable:``,options:s.cities,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var ce=y(ae,[[`render`,se]]),le={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="selectedCity" variant="filled" :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" variant="filled" :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" variant="filled" :options="cities" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},ue={class:`card flex justify-center`};function de(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,ue,[p(g,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,variant:`filled`,options:s.cities,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var fe=y(le,[[`render`,de]]),pe={data(){return{selectedCountry:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
<Select v-model="selectedCountry" :options="countries" filter optionLabel="name" placeholder="Select a Country" class="w-full md:w-56">
    <template #value="slotProps">
        <div v-if="slotProps.value" class="flex items-center">
            <img :alt="slotProps.value.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.value.code.toLowerCase()}\`" style="width: 18px" />
            <div>{{ slotProps.value.name }}</div>
        </div>
        <span v-else>
            {{ slotProps.placeholder }}
        </span>
    </template>
    <template #option="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
            <div>{{ slotProps.option.name }}</div>
        </div>
    </template>
</Select>
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCountry" :options="countries" filter optionLabel="name" placeholder="Select a Country" class="w-full md:w-56">
            <template #value="slotProps">
                <div v-if="slotProps.value" class="flex items-center">
                    <img :alt="slotProps.value.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.value.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.value.name }}</div>
                </div>
                <span v-else>
                    {{ slotProps.placeholder }}
                </span>
            </template>
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
        </Select>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCountry: null,
            countries: [
                { name: 'Australia', code: 'AU' },
                { name: 'Brazil', code: 'BR' },
                { name: 'China', code: 'CN' },
                { name: 'Egypt', code: 'EG' },
                { name: 'France', code: 'FR' },
                { name: 'Germany', code: 'DE' },
                { name: 'India', code: 'IN' },
                { name: 'Japan', code: 'JP' },
                { name: 'Spain', code: 'ES' },
                { name: 'United States', code: 'US' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCountry" :options="countries" filter optionLabel="name" placeholder="Select a Country" class="w-full md:w-56">
            <template #value="slotProps">
                <div v-if="slotProps.value" class="flex items-center">
                    <img :alt="slotProps.value.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.value.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.value.name }}</div>
                </div>
                <span v-else>
                    {{ slotProps.placeholder }}
                </span>
            </template>
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
        </Select>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCountry = ref();
const countries = ref([
    { name: 'Australia', code: 'AU' },
    { name: 'Brazil', code: 'BR' },
    { name: 'China', code: 'CN' },
    { name: 'Egypt', code: 'EG' },
    { name: 'France', code: 'FR' },
    { name: 'Germany', code: 'DE' },
    { name: 'India', code: 'IN' },
    { name: 'Japan', code: 'JP' },
    { name: 'Spain', code: 'ES' },
    { name: 'United States', code: 'US' }
]);
<\/script>
`}}}},me={class:`card flex justify-center`},he={key:0,class:`flex items-center`},ge=[`alt`],_e={key:1},ve={class:`flex items-center`},ye=[`alt`];function be(a,o,s,m,h,g){let _=C,y=v,b=D;return i(),c(l,null,[p(_,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,[d(`Select provides built-in filtering that is enabled by adding the `),u(`i`,null,`filter`),d(` property.`)],-1)]]),_:1},16),u(`div`,me,[p(y,{modelValue:h.selectedCountry,"onUpdate:modelValue":o[0]||=e=>h.selectedCountry=e,options:h.countries,filter:``,optionLabel:`name`,placeholder:`Select a Country`,class:`w-full md:w-56`},{value:r(n=>[n.value?(i(),c(`div`,he,[u(`img`,{alt:n.value.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`mr-2 flag flag-${n.value.code.toLowerCase()}`),style:{width:`18px`}},null,10,ge),u(`div`,null,e(n.value.name),1)])):(i(),c(`span`,_e,e(n.placeholder),1))]),option:r(n=>[u(`div`,ve,[u(`img`,{alt:n.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`mr-2 flag flag-${n.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,ye),u(`div`,null,e(n.option.name),1)])]),_:1},8,[`modelValue`,`options`])]),p(b,{code:h.code},null,8,[`code`])],64)}var xe=y(pe,[[`render`,be]]),Se={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<FloatLabel class="w-full md:w-56">
    <Select v-model="value1" inputId="over_label" :options="cities" optionLabel="name" class="w-full" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-56" variant="in">
    <Select v-model="value2" inputId="in_label" :options="cities" optionLabel="name" class="w-full" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-56" variant="on">
    <Select v-model="value3" inputId="on_label" :options="cities" optionLabel="name" class="w-full" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-stretch gap-4">
        <FloatLabel class="w-full md:w-56">
            <Select v-model="value1" inputId="over_label" :options="cities" optionLabel="name" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56" variant="in">
            <Select v-model="value2" inputId="in_label" :options="cities" optionLabel="name" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56" variant="on">
            <Select v-model="value3" inputId="on_label" :options="cities" optionLabel="name" class="w-full" />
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
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-stretch gap-4">
        <FloatLabel class="w-full md:w-56">
            <Select v-model="value1" inputId="over_label" :options="cities" optionLabel="name" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56" variant="in">
            <Select v-model="value2" inputId="in_label" :options="cities" optionLabel="name" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-56" variant="on">
            <Select v-model="value3" inputId="on_label" :options="cities" optionLabel="name" class="w-full" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},Ce={class:`card flex flex-wrap justify-center items-end gap-4`};function we(e,t,a,o,s,m){let g=b,_=C,y=v,x=h,S=D;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[4]||=d(`A floating label appears on top of the input field when focused. Visit `,-1),p(g,{to:`/floatlabel`},{default:r(()=>[...t[3]||=[d(`FloatLabel`,-1)]]),_:1}),t[5]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,Ce,[p(x,{class:`w-full md:w-56`},{default:r(()=>[p(y,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,inputId:`over_label`,options:s.cities,optionLabel:`name`,class:`w-full`},null,8,[`modelValue`,`options`]),t[6]||=u(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),p(x,{class:`w-full md:w-56`,variant:`in`},{default:r(()=>[p(y,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,inputId:`in_label`,options:s.cities,optionLabel:`name`,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),t[7]||=u(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),p(x,{class:`w-full md:w-56`,variant:`on`},{default:r(()=>[p(y,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,inputId:`on_label`,options:s.cities,optionLabel:`name`,class:`w-full`},null,8,[`modelValue`,`options`]),t[8]||=u(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var Te=y(Se,[[`render`,we]]),Ee={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" fluid />
`,options:`
<template>
    <div class="card">
        <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Select v-model="selectedCity" :options="cities" optionLabel="name" placeholder="Select a City" fluid />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},De={class:`card`};function Oe(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`The `),u(`i`,null,`fluid`),d(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),u(`div`,De,[p(g,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,options:s.cities,optionLabel:`name`,placeholder:`Select a City`,fluid:``},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var ke=y(Ee,[[`render`,Oe]]),Ae={data(){return{initialValues:{city:{name:``}},resolver:I(M({city:P([M({name:N().min(1,`City is required.`)}),F().refine(e=>!1,{message:`City is required.`})])})),cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full md:w-56">
    <div class="flex flex-col gap-1">
        <Select name="city.name" :options="cities" optionLabel="name" placeholder="Select a City" fluid />
        <Message v-if="$form.city?.name?.invalid" severity="error" size="small" variant="simple">{{ $form.city.name.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full md:w-56">
            <div class="flex flex-col gap-1">
                <Select name="city.name" :options="cities" optionLabel="name" placeholder="Select a City" fluid />
                <Message v-if="$form.city?.name?.invalid" severity="error" size="small" variant="simple">{{ $form.city.name.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
</template>

<script>
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { z } from 'zod';

export default {
    data() {
        return {
            initialValues: {
                city: { name: '' }
            },
            resolver: zodResolver(
                z.object({
                    city: z.union([
                        z.object({
                            name: z.string().min(1, 'City is required.')
                        }),
                        z.any().refine((val) => false, { message: 'City is required.' })
                    ])
                })
            ),
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ],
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full md:w-56">
            <div class="flex flex-col gap-1">
                <Select name="city.name" :options="cities" optionLabel="name" placeholder="Select a City" fluid />
                <Message v-if="$form.city?.name?.invalid" severity="error" size="small" variant="simple">{{ $form.city.name.error?.message }}</Message>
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

const toast = useToast();
const initialValues = ref({
    city: { name: '' }
});
const resolver = ref(zodResolver(
    z.object({
        city: z.union([
            z.object({
                name: z.string().min(1, 'City is required.')
            }),
            z.any().refine((val) => false, { message: 'City is required.' })
        ])
    })
));
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},je={class:`card flex justify-center`},Me={class:`flex flex-col gap-1`};function Ne(t,s,m,h,g,y){let b=C,S=v,w=_,T=x,E=j,O=D;return i(),c(l,null,[p(b,n(f(t.$attrs)),null,16),u(`div`,je,[p(E,{resolver:g.resolver,initialValues:g.initialValues,onSubmit:y.onFormSubmit,class:`flex flex-col gap-4 w-full md:w-56`},{default:r(t=>[u(`div`,Me,[p(S,{name:`city.name`,options:g.cities,optionLabel:`name`,placeholder:`Select a City`,fluid:``},null,8,[`options`]),t.city?.name?.invalid?(i(),a(w,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.city.name.error?.message),1)]),_:2},1024)):o(``,!0)]),p(T,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(O,{code:g.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Pe=y(Ae,[[`render`,Ne]]),Fe={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],code:{basic:`
<Select v-model="selectedCity" :options="groupedCities" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" placeholder="Select a City" class="w-full md:w-56">
    <template #optiongroup="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
            <div>{{ slotProps.option.label }}</div>
        </div>
    </template>
</Select>
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCity" :options="groupedCities" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" placeholder="Select a City" class="w-full md:w-56">
            <template #optiongroup="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </Select>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            groupedCities: [
                {
                    label: 'Germany',
                    code: 'DE',
                    items: [
                        { label: 'Berlin', value: 'Berlin' },
                        { label: 'Frankfurt', value: 'Frankfurt' },
                        { label: 'Hamburg', value: 'Hamburg' },
                        { label: 'Munich', value: 'Munich' }
                    ]
                },
                {
                    label: 'USA',
                    code: 'US',
                    items: [
                        { label: 'Chicago', value: 'Chicago' },
                        { label: 'Los Angeles', value: 'Los Angeles' },
                        { label: 'New York', value: 'New York' },
                        { label: 'San Francisco', value: 'San Francisco' }
                    ]
                },
                {
                    label: 'Japan',
                    code: 'JP',
                    items: [
                        { label: 'Kyoto', value: 'Kyoto' },
                        { label: 'Osaka', value: 'Osaka' },
                        { label: 'Tokyo', value: 'Tokyo' },
                        { label: 'Yokohama', value: 'Yokohama' }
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
        <Select v-model="selectedCity" :options="groupedCities" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" placeholder="Select a City" class="w-full md:w-56">
            <template #optiongroup="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </Select>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const groupedCities = ref([
    {
        label: 'Germany',
        code: 'DE',
        items: [
            { label: 'Berlin', value: 'Berlin' },
            { label: 'Frankfurt', value: 'Frankfurt' },
            { label: 'Hamburg', value: 'Hamburg' },
            { label: 'Munich', value: 'Munich' }
        ]
    },
    {
        label: 'USA',
        code: 'US',
        items: [
            { label: 'Chicago', value: 'Chicago' },
            { label: 'Los Angeles', value: 'Los Angeles' },
            { label: 'New York', value: 'New York' },
            { label: 'San Francisco', value: 'San Francisco' }
        ]
    },
    {
        label: 'Japan',
        code: 'JP',
        items: [
            { label: 'Kyoto', value: 'Kyoto' },
            { label: 'Osaka', value: 'Osaka' },
            { label: 'Tokyo', value: 'Tokyo' },
            { label: 'Yokohama', value: 'Yokohama' }
        ]
    }
]);
<\/script>
`}}}},Ie={class:`card flex justify-center`},Le={class:`flex items-center`},Re=[`alt`];function ze(a,o,s,m,h,g){let _=C,y=v,b=D;return i(),c(l,null,[p(_,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,[d(` Options can be grouped when a nested data structures is provided. To define the label of a group `),u(`i`,null,`optionGroupLabel`),d(` property is needed and also `),u(`i`,null,`optionGroupChildren`),d(` is required to define the property that refers to the children of a group. `)],-1)]]),_:1},16),u(`div`,Ie,[p(y,{modelValue:h.selectedCity,"onUpdate:modelValue":o[0]||=e=>h.selectedCity=e,options:h.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,placeholder:`Select a City`,class:`w-full md:w-56`},{optiongroup:r(n=>[u(`div`,Le,[u(`img`,{alt:n.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`mr-2 flag flag-${n.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,Re),u(`div`,null,e(n.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),p(b,{code:h.code},null,8,[`code`])],64)}var Be=y(Fe,[[`render`,ze]]),Ve={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<IftaLabel>
    <Select v-model="selectedCity" inputId="dd-city" :options="cities" optionLabel="name" class="w-full" variant="filled" />
    <label for="dd-city">City</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel class="w-full md:w-56">
            <Select v-model="selectedCity" inputId="dd-city" :options="cities" optionLabel="name" class="w-full" variant="filled" />
            <label for="dd-city">City</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel class="w-full md:w-56">
            <Select v-model="selectedCity" inputId="dd-city" :options="cities" optionLabel="name" class="w-full" variant="filled" />
            <label for="dd-city">City</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},He={class:`card flex justify-center`};function Ue(e,t,a,o,s,m){let h=b,_=C,y=v,x=g,S=D;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(`IftaLabel is used to create infield top aligned labels. Visit `,-1),p(h,{to:`/iftalabel`},{default:r(()=>[...t[1]||=[d(`IftaLabel`,-1)]]),_:1}),t[3]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,He,[p(x,{class:`w-full md:w-56`},{default:r(()=>[p(y,{modelValue:s.selectedCity,"onUpdate:modelValue":t[0]||=e=>s.selectedCity=e,inputId:`dd-city`,options:s.cities,optionLabel:`name`,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),t[4]||=u(`label`,{for:`dd-city`},`City`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var We=y(Ve,[[`render`,Ue]]),Ge={data(){return{code:{basic:`
import Select from '@wawjs/vue-prime/select';
`}}}};function Ke(e,t,r,a,o,s){let u=C,d=D;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var qe=y(Ge,[[`render`,Ke]]),Je={data(){return{selectedCity1:null,selectedCity2:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="selectedCity1" :options="cities" optionLabel="name" placeholder="Select a City" :invalid="!selectedCity1" class="w-full md:w-56" />
<Select v-model="selectedCity2" :options="cities" optionLabel="name" placeholder="Select a City" :invalid="!selectedCity2" class="w-full md:w-56" variant="filled" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <Select v-model="selectedCity1" :options="cities" optionLabel="name" placeholder="Select a City" :invalid="!selectedCity1" class="w-full md:w-56" />
        <Select v-model="selectedCity2" :options="cities" optionLabel="name" placeholder="Select a City" :invalid="!selectedCity2" class="w-full md:w-56" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCity1: null,
            selectedCity2: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <Select v-model="selectedCity1" :options="cities" optionLabel="name" placeholder="Select a City" :invalid="!selectedCity1" class="w-full md:w-56" />
        <Select v-model="selectedCity2" :options="cities" optionLabel="name" placeholder="Select a City" :invalid="!selectedCity2" class="w-full md:w-56" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCity1 = ref(null);
const selectedCity2 = ref(null);
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},Ye={class:`card flex flex-wrap justify-center gap-4`};function Xe(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,Ye,[p(g,{modelValue:s.selectedCity1,"onUpdate:modelValue":t[0]||=e=>s.selectedCity1=e,options:s.cities,optionLabel:`name`,placeholder:`Select a City`,invalid:!s.selectedCity1,class:`w-full md:w-56`},null,8,[`modelValue`,`options`,`invalid`]),p(g,{modelValue:s.selectedCity2,"onUpdate:modelValue":t[1]||=e=>s.selectedCity2=e,options:s.cities,optionLabel:`name`,placeholder:`Select a City`,invalid:!s.selectedCity2,class:`w-full md:w-56`,variant:`filled`},null,8,[`modelValue`,`options`,`invalid`])]),p(_,{code:s.code},null,8,[`code`])],64)}var Ze=y(Je,[[`render`,Xe]]),Qe={data(){return{selectedItem:null,items:Array.from({length:1e5}),loading:!1,code:{basic:`
<Select v-model="selectedItem" :options="items" optionLabel="label" optionValue="value" class="w-full md:w-56"
    :virtualScrollerOptions="{ lazy: true, onLazyLoad: onLazyLoad, itemSize: 38, showLoader: true, loading: loading, delay: 250 }" placeholder="Select Item" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedItem" :options="items" optionLabel="label" optionValue="value" class="w-full md:w-56"
            :virtualScrollerOptions="{ lazy: true, onLazyLoad: onLazyLoad, itemSize: 38, showLoader: true, loading: loading, delay: 250 }" placeholder="Select Item" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedItem: null,
            items: Array.from({ length: 100000 }),
            loading: false
        };
    },
    loadLazyTimeout: null,
    methods: {
        onLazyLoad(event) {
            this.loading = true;

            if (this.loadLazyTimeout) {
                clearTimeout(this.loadLazyTimeout);
            }

            //imitate delay of a backend call
            this.loadLazyTimeout = setTimeout(() => {
                const { first, last } = event;
                const _items = [...this.items];

                for (let i = first; i < last; i++) {
                    _items[i] = { label: \`Item #\${i}\`, value: i };
                }

                this.items = _items;
                this.loading = false;
            }, Math.random() * 1000 + 250);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedItem" :options="items" optionLabel="label" optionValue="value" class="w-full md:w-56"
            :virtualScrollerOptions="{ lazy: true, onLazyLoad: onLazyLoad, itemSize: 38, showLoader: true, loading: loading, delay: 250 }" placeholder="Select Item" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedItem = ref();
const items = ref(Array.from({ length: 100000 }));
const loading = ref(false);
const loadLazyTimeout = ref();
const onLazyLoad = (event) => {
    loading.value = true;

    if (loadLazyTimeout.value) {
        clearTimeout(loadLazyTimeout.value);
    }

    //imitate delay of a backend call
    loadLazyTimeout.value = setTimeout(() => {
        const { first, last } = event;
        const _items = [...items.value];

        for (let i = first; i < last; i++) {
            _items[i] = { label: \`Item #\${i}\`, value: i };
        }

        items.value = _items;
        loading.value = false;
    }, Math.random() * 1000 + 250);
}
<\/script>
`}}},loadLazyTimeout:null,methods:{onLazyLoad(e){this.loading=!0,this.loadLazyTimeout&&clearTimeout(this.loadLazyTimeout),this.loadLazyTimeout=setTimeout(()=>{let{first:t,last:n}=e,r=[...this.items];for(let e=t;e<n;e++)r[e]={label:`Item #${e}`,value:e};this.items=r,this.loading=!1},Math.random()*1e3+250)}}},$e={class:`card flex justify-center`};function et(e,t,a,o,s,d){let m=C,h=v,g=D;return i(),c(l,null,[p(m,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,`The virtual scrolling also supports dynamically loading items on demand.`,-1)]]),_:1},16),u(`div`,$e,[p(h,{modelValue:s.selectedItem,"onUpdate:modelValue":t[0]||=e=>s.selectedItem=e,options:s.items,optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{lazy:!0,onLazyLoad:d.onLazyLoad,itemSize:38,showLoader:!0,loading:s.loading,delay:250},placeholder:`Select Item`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`,`virtualScrollerOptions`])]),p(g,{code:s.code},null,8,[`code`])],64)}var tt=y(Qe,[[`render`,et]]),nt={data(){return{code:{basic:`
<Select placeholder="Loading..." loading class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select placeholder="Loading..." loading class="w-full md:w-56" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select placeholder="Loading..." loading class="w-full md:w-56" />
    </div>
</template>

<script setup>
<\/script>
`}}}},rt={class:`card flex justify-center`};function it(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`Loading state is enabled with the `),u(`i`,null,`loading`),d(` property.`)],-1)]]),_:1},16),u(`div`,rt,[p(g,{placeholder:`Loading...`,loading:``,class:`w-full md:w-56`})]),p(_,{code:s.code},null,8,[`code`])],64)}var at=y(nt,[[`render`,it]]),ot={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Select v-model="value1" :options="cities" optionLabel="name" size="small" placeholder="Small" class="w-full md:w-56" />
<Select v-model="value2" :options="cities" optionLabel="name" placeholder="Normal" class="w-full md:w-56" />
<Select v-model="value3" :options="cities" optionLabel="name" size="large" placeholder="Large" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Select v-model="value1" :options="cities" optionLabel="name" size="small" placeholder="Small" class="w-full md:w-56" />
        <Select v-model="value2" :options="cities" optionLabel="name" placeholder="Normal" class="w-full md:w-56" />
        <Select v-model="value3" :options="cities" optionLabel="name" size="large" placeholder="Large" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null,
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Select v-model="value1" :options="cities" optionLabel="name" size="small" placeholder="Small" class="w-full md:w-56" />
        <Select v-model="value2" :options="cities" optionLabel="name" placeholder="Normal" class="w-full md:w-56" />
        <Select v-model="value3" :options="cities" optionLabel="name" size="large" placeholder="Large" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},st={class:`card flex flex-col items-center gap-4`};function ct(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`Select provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,st,[p(g,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,options:s.cities,optionLabel:`name`,size:`small`,placeholder:`Small`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`]),p(g,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,options:s.cities,optionLabel:`name`,placeholder:`Normal`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`]),p(g,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,options:s.cities,optionLabel:`name`,size:`large`,placeholder:`Large`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var lt=y(ot,[[`render`,ct]]),ut={data(){return{selectedCountry:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
<Select v-model="selectedCountry" :options="countries" optionLabel="name" placeholder="Select a Country" class="w-full md:w-56">
    <template #value="slotProps">
        <div v-if="slotProps.value" class="flex items-center">
            <img :alt="slotProps.value.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.value.code.toLowerCase()}\`" style="width: 18px" />
            <div>{{ slotProps.value.name }}</div>
        </div>
        <span v-else>
            {{ slotProps.placeholder }}
        </span>
    </template>
    <template #option="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
            <div>{{ slotProps.option.name }}</div>
        </div>
    </template>
    <template #dropdownicon>
        <i class="pi pi-map" />
    </template>
    <template #header>
        <div class="font-medium p-3">Available Countries</div>
    </template>
    <template #footer>
        <div class="p-3">
            <Button label="Add New" fluid severity="secondary" variant="text" size="small" icon="pi pi-plus" />
        </div>
    </template>
</Select>
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCountry" :options="countries" optionLabel="name" placeholder="Select a Country" class="w-full md:w-56">
            <template #value="slotProps">
                <div v-if="slotProps.value" class="flex items-center">
                    <img :alt="slotProps.value.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.value.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.value.name }}</div>
                </div>
                <span v-else>
                    {{ slotProps.placeholder }}
                </span>
            </template>
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
            <template #dropdownicon>
                <i class="pi pi-map" />
            </template>
            <template #header>
                <div class="font-medium p-3">Available Countries</div>
            </template>
            <template #footer>
                <div class="p-3">
                    <Button label="Add New" fluid severity="secondary" variant="text" size="small" icon="pi pi-plus" />
                </div>
            </template>
        </Select>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCountry: null,
            countries: [
                { name: 'Australia', code: 'AU' },
                { name: 'Brazil', code: 'BR' },
                { name: 'China', code: 'CN' },
                { name: 'Egypt', code: 'EG' },
                { name: 'France', code: 'FR' },
                { name: 'Germany', code: 'DE' },
                { name: 'India', code: 'IN' },
                { name: 'Japan', code: 'JP' },
                { name: 'Spain', code: 'ES' },
                { name: 'United States', code: 'US' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedCountry" :options="countries" optionLabel="name" placeholder="Select a Country" class="w-full md:w-56">
            <template #value="slotProps">
                <div v-if="slotProps.value" class="flex items-center">
                    <img :alt="slotProps.value.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.value.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.value.name }}</div>
                </div>
                <span v-else>
                    {{ slotProps.placeholder }}
                </span>
            </template>
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`mr-2 flag flag-\${slotProps.option.code.toLowerCase()}\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
            <template #dropdownicon>
                <i class="pi pi-map" />
            </template>
            <template #header>
                <div class="font-medium p-3">Available Countries</div>
            </template>
            <template #footer>
                <div class="p-3">
                    <Button label="Add New" fluid severity="secondary" variant="text" size="small" icon="pi pi-plus" />
                </div>
            </template>
        </Select>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCountry = ref();
const countries = ref([
    { name: 'Australia', code: 'AU' },
    { name: 'Brazil', code: 'BR' },
    { name: 'China', code: 'CN' },
    { name: 'Egypt', code: 'EG' },
    { name: 'France', code: 'FR' },
    { name: 'Germany', code: 'DE' },
    { name: 'India', code: 'IN' },
    { name: 'Japan', code: 'JP' },
    { name: 'Spain', code: 'ES' },
    { name: 'United States', code: 'US' }
]);
<\/script>
`}}}},dt={class:`card flex justify-center`},ft={key:0,class:`flex items-center gap-2`},pt=[`alt`],mt={key:1},ht={class:`flex items-center gap-2`},gt=[`alt`],_t={class:`p-3`};function vt(a,o,s,d,m,h){let g=C,_=x,y=v,b=D;return i(),c(l,null,[p(g,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,`Select offers multiple slots for customization through templating.`,-1)]]),_:1},16),u(`div`,dt,[p(y,{modelValue:m.selectedCountry,"onUpdate:modelValue":o[0]||=e=>m.selectedCountry=e,options:m.countries,optionLabel:`name`,placeholder:`Select a Country`,class:`w-full md:w-56`},{value:r(n=>[n.value?(i(),c(`div`,ft,[u(`img`,{alt:n.value.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.value.code.toLowerCase()}`),style:{width:`18px`}},null,10,pt),u(`div`,null,e(n.value.name),1)])):(i(),c(`span`,mt,e(n.placeholder),1))]),option:r(n=>[u(`div`,ht,[u(`img`,{alt:n.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,gt),u(`div`,null,e(n.option.name),1)])]),dropdownicon:r(()=>[...o[2]||=[u(`i`,{class:`pi pi-map`},null,-1)]]),header:r(()=>[...o[3]||=[u(`div`,{class:`font-medium p-3`},`Available Countries`,-1)]]),footer:r(()=>[u(`div`,_t,[p(_,{label:`Add New`,fluid:``,severity:`secondary`,variant:`text`,size:`small`,icon:`pi pi-plus`})])]),_:1},8,[`modelValue`,`options`])]),p(b,{code:m.code},null,8,[`code`])],64)}var yt=y(ut,[[`render`,vt]]),bt={data(){return{selectedItem:null,items:Array.from({length:1e5},(e,t)=>({label:`Item #${t}`,value:t})),code:{basic:`
<Select v-model="selectedItem" :options="items" optionLabel="label" optionValue="value"
    :virtualScrollerOptions="{ itemSize: 38 }" placeholder="Select Item" class="w-full md:w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedItem" :options="items" optionLabel="label" optionValue="value"
            :virtualScrollerOptions="{ itemSize: 38 }" placeholder="Select Item" class="w-full md:w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedItem: null,
            items: Array.from({ length: 100000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i }))
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Select v-model="selectedItem" :options="items" optionLabel="label" optionValue="value"
            :virtualScrollerOptions="{ itemSize: 38 }" placeholder="Select Item" class="w-full md:w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedItem = ref();
const items = ref(Array.from({ length: 100000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i })));
<\/script>
`}}}},xt={class:`card flex justify-center`};function St(e,t,a,o,s,h){let g=m,_=C,y=v,b=D;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(` VirtualScroller is used to render a long list of options efficiently like 100K records in this demo. The configuration is done with `,-1),t[3]||=u(`i`,null,`virtualScrollerOptions`,-1),t[4]||=d(` property, refer to the `,-1),p(g,{to:`/virtualscroller`},{default:r(()=>[...t[1]||=[d(`VirtualScroller`,-1)]]),_:1}),t[5]||=d(` for more information about the available options as it is used internally by Select. `,-1)])]),_:1},16),u(`div`,xt,[p(y,{modelValue:s.selectedItem,"onUpdate:modelValue":t[0]||=e=>s.selectedItem=e,options:s.items,optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{itemSize:38},placeholder:`Select Item`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),p(b,{code:s.code},null,8,[`code`])],64)}var Ct=y(bt,[[`render`,St]]),wt={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],docs:[{data:A(`Select`),key:`Select`}]}}},Tt={class:`flex items-center`},Et=[`alt`];function $(n,o,s,c,l,d){let f=v,m=ee;return i(),a(m,{docs:l.docs},{default:r(()=>[p(f,{modelValue:l.selectedCity,"onUpdate:modelValue":o[0]||=e=>l.selectedCity=e,filter:``,options:l.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,showClear:``,placeholder:`Select a City`,class:`w-full md:w-56`},{optiongroup:r(n=>[u(`div`,Tt,[u(`img`,{alt:n.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`mr-2 flag flag-${n.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,Et),u(`div`,null,e(n.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var Dt=y(wt,[[`render`,$]]),Ot={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Dt},{id:`pt.doc.select`,label:`Select PT Options`,component:T,data:A(`Select`)}]}}},kt={class:`doc-main`};function At(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,kt,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Select Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var jt=y(Ot,[[`render`,At]]),Mt={};function Nt(e,t){let o=C;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Pt=y(Mt,[[`render`,Nt]]),Ft={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:T,data:O(`Select`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:T,data:k(`Select`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`select`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Pt}]}]}}},It={class:`doc-main`};function Lt(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,It,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Select Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Rt=y(Ft,[[`render`,Lt]]),zt={data(){return{docs:[{id:`import`,label:`Import`,component:qe},{id:`basic`,label:`Basic`,component:U},{id:`forms`,label:`Forms`,component:Pe},{id:`checkmark`,label:`Checkmark`,component:q},{id:`editable`,label:`Editable`,component:ce},{id:`group`,label:`Group`,component:Be},{id:`template`,label:`Template`,component:yt},{id:`filter`,label:`Filter`,component:xe},{id:`loadingstate`,label:`Loading State`,component:at},{id:`virtualscroll`,label:`Virtual Scroll`,component:Ct},{id:`lazyvirtualscroll`,label:`Lazy Virtual Scroll`,component:tt},{id:`floatlabel`,label:`Float Label`,component:Te},{id:`iftalabel`,label:`Ifta Label`,component:We},{id:`clearicon`,label:`Clear Icon`,component:Z},{id:`sizes`,label:`Sizes`,component:lt},{id:`fluid`,label:`Fluid`,component:ke},{id:`filled`,label:`Filled`,component:fe},{id:`disabled`,label:`Disabled`,component:ie},{id:`invalid`,label:`Invalid`,component:Ze},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:jt,themingDoc:Rt}}};function Bt(e,t,n,r,o,s){let c=E;return i(),a(c,{title:`Vue Select Component`,header:`Select`,description:`Select is used to choose an item from a collection of options.`,componentDocs:o.docs,apiDocs:[`Select`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Vt=y(zt,[[`render`,Bt]]);export{Vt as default};