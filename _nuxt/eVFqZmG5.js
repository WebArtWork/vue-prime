//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,h as d,hn as f,jr as p,lr as m,nr as h,pn as g,t as _,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./DOkw7HVA.js";import{t as C}from"./Djgj69vt.js";import{t as w}from"./C3vrpcXY.js";import{c as T,d as E,f as D,n as ee,p as te}from"./ax-hKbzX.js";import{t as O}from"./BtpykZoH.js";import{t as k}from"./m0HD7MtZ.js";import{t as A}from"./7Xmd6W4m.js";import{r as j,t as M}from"./CX0eGGVu.js";import{n as N,r as P,t as F}from"./BVho7Rb6.js";import{t as I}from"./DPxNq1LU.js";import{t as L}from"./D16u7m1l.js";var R={data(){return{code:{basic:`
<span id="dd1"></span>Options</span>
<select aria-labelledby="dd1" />

<select aria-label="Options" />
`}}}};function z(e,t,i,a,o,c){return m(),s(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` Value to describe the component can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. The select element has a `),n(`i`,null,`combobox`),r(` role in addition to `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-expanded`),r(` attributes. If the editable option is enabled `),n(`i`,null,`aria-autocomplete`),r(` is also added. The relation between the combobox and the popup is created with `),n(`i`,null,`aria-controls`),r(` and `),n(`i`,null,`aria-activedescendant`),r(` attribute is used to instruct screen reader which option to read during keyboard navigation within the popup list. `)],-1),t[2]||=n(`p`,null,[r(` The popup list has an id that refers to the `),n(`i`,null,`aria-controls`),r(` attribute of the `),n(`i`,null,`combobox`),r(` element and uses `),n(`i`,null,`listbox`),r(` as the role. Each list item has an `),n(`i`,null,`option`),r(` role, an id to match the `),n(`i`,null,`aria-activedescendant`),r(` of the input element along with `),n(`i`,null,`aria-label`),r(`, `),n(`i`,null,`aria-selected`),r(` and `),n(`i`,null,`aria-disabled`),r(` attributes. `)],-1),t[3]||=n(`p`,null,[r(`If filtering is enabled, `),n(`i`,null,`filterInputProps`),r(` can be defined to give `),n(`i`,null,`aria-*`),r(` props to the filter input element.`)],-1),l(S,h({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[4]||=n(`h3`,null,`Closed State Keyboard Support`,-1),t[5]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the select element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then last option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Opens the popup and moves focus to the option whose label starts with the characters being typed, if there is none and select is not editable then first option receives the focus.`)])])])],-1),t[6]||=n(`h3`,null,`Popup Keyboard Support`,-1),t[7]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the previous focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Selects the focused option and closes the popup, then moves focus to the select element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Selects the focused option and closes the popup, then moves focus to the select element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup, then moves focus to the select element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`alt`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`Selects the focused option and closes the popup, then moves focus to the select element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`If the select is editable, removes the visual focus from the current option and moves input cursor to one character left.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`If the select is editable, removes the visual focus from the current option and moves input cursor to one character right.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`If the select is editable, moves input cursor at the end, if not then moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`If the select is editable, moves input cursor at the beginning, if not then moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`pageUp`)]),n(`td`,null,`Jumps visual focus to first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`pageDown`)]),n(`td`,null,`Jumps visual focus to last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the option whose label starts with the characters being typed if select is not editable.`)])])])],-1),t[8]||=n(`h3`,null,`Filter Input Keyboard Support`,-1),t[9]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character left.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character right.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Closes the popup and moves focus to the select element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup and moves focus to the select element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)])])])],-1)]),_:1},16)}var B=u(R,[[`render`,z]]),V={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},H={class:`card flex justify-center`};function U(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(` Select is used with the `),n(`i`,null,`v-model`),r(` property for two-way value binding along with the `),n(`i`,null,`options`),r(` collection. Label and value of an option are defined with the `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` would be necessary. `)],-1)]]),_:1},16),n(`div`,H,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.cities,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var W=u(V,[[`render`,U]]),G={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},K={class:`card flex justify-center`};function q(e,r,i,s,c,u){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...r[1]||=[n(`p`,null,`An alternative way to highlight the selected option is displaying a checkmark instead.`,-1)]]),_:1},16),n(`div`,K,[l(C,{modelValue:c.selectedCity,"onUpdate:modelValue":r[0]||=e=>c.selectedCity=e,options:c.cities,optionLabel:`name`,placeholder:`Select a City`,checkmark:``,highlightOnSelect:!1,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(S,{code:c.code},null,8,[`code`])],64)}var J=u(G,[[`render`,q]]),Y={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},X={class:`card flex justify-center`};function Z(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`When `),n(`i`,null,`showClear`),r(` is enabled, a clear icon is added to reset the Select.`)],-1)]]),_:1},16),n(`div`,X,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.cities,showClear:``,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var Q=u(Y,[[`render`,Z]]),ne={data(){return{code:{basic:`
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
`}}}},re={class:`card flex justify-center`};function ie(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`When `),n(`i`,null,`disabled`),r(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),n(`div`,re,[l(C,{disabled:``,placeholder:`Select a City`,class:`w-full md:w-56`})]),l(S,{code:u.code},null,8,[`code`])],64)}var ae=u(ne,[[`render`,ie]]),oe={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},se={class:`card flex justify-center`};function ce(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`When `),n(`i`,null,`editable`),r(` is present, the input can also be entered with typing.`)],-1)]]),_:1},16),n(`div`,se,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,editable:``,options:u.cities,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var le=u(oe,[[`render`,ce]]),ue={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},de={class:`card flex justify-center`};function fe(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`Specify the `),n(`i`,null,`variant`),r(` property as `),n(`i`,null,`filled`),r(` to display the component with a higher visual emphasis than the default `),n(`i`,null,`outlined`),r(` style.`)],-1)]]),_:1},16),n(`div`,de,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,variant:`filled`,options:u.cities,optionLabel:`name`,placeholder:`Select a City`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var pe=u(ue,[[`render`,fe]]),me={data(){return{selectedCountry:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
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
`}}}},he={class:`card flex justify-center`},ge={key:0,class:`flex items-center`},_e=[`alt`],ve={key:1},ye={class:`flex items-center`},be=[`alt`];function xe(s,c,u,d,f,h){return m(),t(o,null,[l(b,p(a(s.$attrs)),{default:v(()=>[...c[1]||=[n(`p`,null,[r(`Select provides built-in filtering that is enabled by adding the `),n(`i`,null,`filter`),r(` property.`)],-1)]]),_:1},16),n(`div`,he,[l(C,{modelValue:f.selectedCountry,"onUpdate:modelValue":c[0]||=e=>f.selectedCountry=e,options:f.countries,filter:``,optionLabel:`name`,placeholder:`Select a Country`,class:`w-full md:w-56`},{value:v(r=>[r.value?(m(),t(`div`,ge,[n(`img`,{alt:r.value.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`mr-2 flag flag-${r.value.code.toLowerCase()}`),style:{width:`18px`}},null,10,_e),n(`div`,null,i(r.value.name),1)])):(m(),t(`span`,ve,i(r.placeholder),1))]),option:v(t=>[n(`div`,ye,[n(`img`,{alt:t.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`mr-2 flag flag-${t.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,be),n(`div`,null,i(t.option.name),1)])]),_:1},8,[`modelValue`,`options`])]),l(S,{code:f.code},null,8,[`code`])],64)}var Se=u(me,[[`render`,xe]]),Ce={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},we={class:`card flex flex-wrap justify-center items-end gap-4`};function Te(e,i,s,c,u,f){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[4]||=r(`A floating label appears on top of the input field when focused. Visit `,-1),l(d,{to:`/floatlabel`},{default:v(()=>[...i[3]||=[r(`FloatLabel`,-1)]]),_:1}),i[5]||=r(` documentation for more information.`,-1)])]),_:1},16),n(`div`,we,[l(w,{class:`w-full md:w-56`},{default:v(()=>[l(C,{modelValue:u.value1,"onUpdate:modelValue":i[0]||=e=>u.value1=e,inputId:`over_label`,options:u.cities,optionLabel:`name`,class:`w-full`},null,8,[`modelValue`,`options`]),i[6]||=n(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),l(w,{class:`w-full md:w-56`,variant:`in`},{default:v(()=>[l(C,{modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,inputId:`in_label`,options:u.cities,optionLabel:`name`,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[7]||=n(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),l(w,{class:`w-full md:w-56`,variant:`on`},{default:v(()=>[l(C,{modelValue:u.value3,"onUpdate:modelValue":i[2]||=e=>u.value3=e,inputId:`on_label`,options:u.cities,optionLabel:`name`,class:`w-full`},null,8,[`modelValue`,`options`]),i[8]||=n(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),l(S,{code:u.code},null,8,[`code`])],64)}var Ee=u(Ce,[[`render`,Te]]),De={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Oe={class:`card`};function ke(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`The `),n(`i`,null,`fluid`),r(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),n(`div`,Oe,[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,options:u.cities,optionLabel:`name`,placeholder:`Select a City`,fluid:``},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var Ae=u(De,[[`render`,ke]]),je={data(){return{initialValues:{city:{name:``}},resolver:te(T({city:D([T({name:E().min(1,`City is required.`)}),ee().refine(e=>!1,{message:`City is required.`})])})),cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Me={class:`card flex justify-center`},Ne={class:`flex flex-col gap-1`};function Pe(e,u,d,f,h,g){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),n(`div`,Me,[l(O,{resolver:h.resolver,initialValues:h.initialValues,onSubmit:g.onFormSubmit,class:`flex flex-col gap-4 w-full md:w-56`},{default:v(e=>[n(`div`,Ne,[l(C,{name:`city.name`,options:h.cities,optionLabel:`name`,placeholder:`Select a City`,fluid:``},null,8,[`options`]),e.city?.name?.invalid?(m(),s(k,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:v(()=>[r(i(e.city.name.error?.message),1)]),_:2},1024)):c(``,!0)]),l(_,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),l(S,{code:h.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Fe=u(je,[[`render`,Pe]]),Ie={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],code:{basic:`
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
`}}}},Le={class:`card flex justify-center`},Re={class:`flex items-center`},ze=[`alt`];function Be(s,c,u,d,f,h){return m(),t(o,null,[l(b,p(a(s.$attrs)),{default:v(()=>[...c[1]||=[n(`p`,null,[r(` Options can be grouped when a nested data structures is provided. To define the label of a group `),n(`i`,null,`optionGroupLabel`),r(` property is needed and also `),n(`i`,null,`optionGroupChildren`),r(` is required to define the property that refers to the children of a group. `)],-1)]]),_:1},16),n(`div`,Le,[l(C,{modelValue:f.selectedCity,"onUpdate:modelValue":c[0]||=e=>f.selectedCity=e,options:f.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,placeholder:`Select a City`,class:`w-full md:w-56`},{optiongroup:v(t=>[n(`div`,Re,[n(`img`,{alt:t.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`mr-2 flag flag-${t.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,ze),n(`div`,null,i(t.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),l(S,{code:f.code},null,8,[`code`])],64)}var Ve=u(Ie,[[`render`,Be]]),He={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Ue={class:`card flex justify-center`};function We(e,i,s,c,u,f){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[2]||=r(`IftaLabel is used to create infield top aligned labels. Visit `,-1),l(d,{to:`/iftalabel`},{default:v(()=>[...i[1]||=[r(`IftaLabel`,-1)]]),_:1}),i[3]||=r(` documentation for more information.`,-1)])]),_:1},16),n(`div`,Ue,[l(A,{class:`w-full md:w-56`},{default:v(()=>[l(C,{modelValue:u.selectedCity,"onUpdate:modelValue":i[0]||=e=>u.selectedCity=e,inputId:`dd-city`,options:u.cities,optionLabel:`name`,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[4]||=n(`label`,{for:`dd-city`},`City`,-1)]),_:1})]),l(S,{code:u.code},null,8,[`code`])],64)}var Ge=u(He,[[`render`,We]]),Ke={data(){return{code:{basic:`
import Select from '@wawjs/vue-prime/select';
`}}}};function qe(e,n,r,i,s,c){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),l(S,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Je=u(Ke,[[`render`,qe]]),Ye={data(){return{selectedCity1:null,selectedCity2:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Xe={class:`card flex flex-wrap justify-center gap-4`};function Ze(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[2]||=[n(`p`,null,[r(`Invalid state is displayed using the `),n(`i`,null,`invalid`),r(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),n(`div`,Xe,[l(C,{modelValue:u.selectedCity1,"onUpdate:modelValue":i[0]||=e=>u.selectedCity1=e,options:u.cities,optionLabel:`name`,placeholder:`Select a City`,invalid:!u.selectedCity1,class:`w-full md:w-56`},null,8,[`modelValue`,`options`,`invalid`]),l(C,{modelValue:u.selectedCity2,"onUpdate:modelValue":i[1]||=e=>u.selectedCity2=e,options:u.cities,optionLabel:`name`,placeholder:`Select a City`,invalid:!u.selectedCity2,class:`w-full md:w-56`,variant:`filled`},null,8,[`modelValue`,`options`,`invalid`])]),l(S,{code:u.code},null,8,[`code`])],64)}var Qe=u(Ye,[[`render`,Ze]]),$e={data(){return{selectedItem:null,items:Array.from({length:1e5}),loading:!1,code:{basic:`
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
`}}},loadLazyTimeout:null,methods:{onLazyLoad(e){this.loading=!0,this.loadLazyTimeout&&clearTimeout(this.loadLazyTimeout),this.loadLazyTimeout=setTimeout(()=>{let{first:t,last:n}=e,r=[...this.items];for(let e=t;e<n;e++)r[e]={label:`Item #${e}`,value:e};this.items=r,this.loading=!1},Math.random()*1e3+250)}}},et={class:`card flex justify-center`};function tt(e,r,i,s,c,u){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...r[1]||=[n(`p`,null,`The virtual scrolling also supports dynamically loading items on demand.`,-1)]]),_:1},16),n(`div`,et,[l(C,{modelValue:c.selectedItem,"onUpdate:modelValue":r[0]||=e=>c.selectedItem=e,options:c.items,optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{lazy:!0,onLazyLoad:u.onLazyLoad,itemSize:38,showLoader:!0,loading:c.loading,delay:250},placeholder:`Select Item`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`,`virtualScrollerOptions`])]),l(S,{code:c.code},null,8,[`code`])],64)}var nt=u($e,[[`render`,tt]]),rt={data(){return{code:{basic:`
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
`}}}},it={class:`card flex justify-center`};function at(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`Loading state is enabled with the `),n(`i`,null,`loading`),r(` property.`)],-1)]]),_:1},16),n(`div`,it,[l(C,{placeholder:`Loading...`,loading:``,class:`w-full md:w-56`})]),l(S,{code:u.code},null,8,[`code`])],64)}var ot=u(rt,[[`render`,at]]),st={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},ct={class:`card flex flex-col items-center gap-4`};function lt(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[3]||=[n(`p`,null,[r(`Select provides `),n(`i`,null,`small`),r(` and `),n(`i`,null,`large`),r(` sizes as alternatives to the base.`)],-1)]]),_:1},16),n(`div`,ct,[l(C,{modelValue:u.value1,"onUpdate:modelValue":i[0]||=e=>u.value1=e,options:u.cities,optionLabel:`name`,size:`small`,placeholder:`Small`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`]),l(C,{modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,options:u.cities,optionLabel:`name`,placeholder:`Normal`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`]),l(C,{modelValue:u.value3,"onUpdate:modelValue":i[2]||=e=>u.value3=e,options:u.cities,optionLabel:`name`,size:`large`,placeholder:`Large`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var ut=u(st,[[`render`,lt]]),dt={data(){return{selectedCountry:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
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
`}}}},ft={class:`card flex justify-center`},pt={key:0,class:`flex items-center gap-2`},mt=[`alt`],ht={key:1},gt={class:`flex items-center gap-2`},_t=[`alt`],vt={class:`p-3`};function yt(r,s,c,u,d,f){return m(),t(o,null,[l(b,p(a(r.$attrs)),{default:v(()=>[...s[1]||=[n(`p`,null,`Select offers multiple slots for customization through templating.`,-1)]]),_:1},16),n(`div`,ft,[l(C,{modelValue:d.selectedCountry,"onUpdate:modelValue":s[0]||=e=>d.selectedCountry=e,options:d.countries,optionLabel:`name`,placeholder:`Select a Country`,class:`w-full md:w-56`},{value:v(r=>[r.value?(m(),t(`div`,pt,[n(`img`,{alt:r.value.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${r.value.code.toLowerCase()}`),style:{width:`18px`}},null,10,mt),n(`div`,null,i(r.value.name),1)])):(m(),t(`span`,ht,i(r.placeholder),1))]),option:v(t=>[n(`div`,gt,[n(`img`,{alt:t.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,_t),n(`div`,null,i(t.option.name),1)])]),dropdownicon:v(()=>[...s[2]||=[n(`i`,{class:`pi pi-map`},null,-1)]]),header:v(()=>[...s[3]||=[n(`div`,{class:`font-medium p-3`},`Available Countries`,-1)]]),footer:v(()=>[n(`div`,vt,[l(_,{label:`Add New`,fluid:``,severity:`secondary`,variant:`text`,size:`small`,icon:`pi pi-plus`})])]),_:1},8,[`modelValue`,`options`])]),l(S,{code:d.code},null,8,[`code`])],64)}var bt=u(dt,[[`render`,yt]]),xt={data(){return{selectedItem:null,items:Array.from({length:1e5},(e,t)=>({label:`Item #${t}`,value:t})),code:{basic:`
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
`}}}},St={class:`card flex justify-center`};function Ct(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[2]||=r(` VirtualScroller is used to render a long list of options efficiently like 100K records in this demo. The configuration is done with `,-1),i[3]||=n(`i`,null,`virtualScrollerOptions`,-1),i[4]||=r(` property, refer to the `,-1),f(g,{to:`/virtualscroller`},{default:v(()=>[...i[1]||=[r(`VirtualScroller`,-1)]]),_:1}),i[5]||=r(` for more information about the available options as it is used internally by Select. `,-1)])]),_:1},16),n(`div`,St,[l(C,{modelValue:u.selectedItem,"onUpdate:modelValue":i[0]||=e=>u.selectedItem=e,options:u.items,optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{itemSize:38},placeholder:`Select Item`,class:`w-full md:w-56`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var wt=u(xt,[[`render`,Ct]]),Tt={data(){return{selectedCity:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],docs:[{data:F(`Select`),key:`Select`}]}}},Et={class:`flex items-center`},$=[`alt`];function Dt(t,r,a,o,c,u){return m(),s(I,{docs:c.docs},{default:v(()=>[l(C,{modelValue:c.selectedCity,"onUpdate:modelValue":r[0]||=e=>c.selectedCity=e,filter:``,options:c.groupedCities,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,showClear:``,placeholder:`Select a City`,class:`w-full md:w-56`},{optiongroup:v(t=>[n(`div`,Et,[n(`img`,{alt:t.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`mr-2 flag flag-${t.option.code.toLowerCase()}`),style:{width:`18px`}},null,10,$),n(`div`,null,i(t.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var Ot=u(Tt,[[`render`,Dt]]),kt={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ot},{id:`pt.doc.select`,label:`Select PT Options`,component:j,data:F(`Select`)}]}}},At={class:`doc-main`};function jt(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,At,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Select Pass Through`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var Mt=u(kt,[[`render`,jt]]),Nt={};function Pt(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ft=u(Nt,[[`render`,Pt]]),It={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:j,data:N(`Select`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:j,data:P(`Select`)},{id:`theming.preset`,label:`Built-in Presets`,component:L,data:`select`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ft}]}]}}},Lt={class:`doc-main`};function Rt(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,Lt,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Select Theming`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var zt=u(It,[[`render`,Rt]]),Bt={data(){return{docs:[{id:`import`,label:`Import`,component:Je},{id:`basic`,label:`Basic`,component:W},{id:`forms`,label:`Forms`,component:Fe},{id:`checkmark`,label:`Checkmark`,component:J},{id:`editable`,label:`Editable`,component:le},{id:`group`,label:`Group`,component:Ve},{id:`template`,label:`Template`,component:bt},{id:`filter`,label:`Filter`,component:Se},{id:`loadingstate`,label:`Loading State`,component:ot},{id:`virtualscroll`,label:`Virtual Scroll`,component:wt},{id:`lazyvirtualscroll`,label:`Lazy Virtual Scroll`,component:nt},{id:`floatlabel`,label:`Float Label`,component:Ee},{id:`iftalabel`,label:`Ifta Label`,component:Ge},{id:`clearicon`,label:`Clear Icon`,component:Q},{id:`sizes`,label:`Sizes`,component:ut},{id:`fluid`,label:`Fluid`,component:Ae},{id:`filled`,label:`Filled`,component:pe},{id:`disabled`,label:`Disabled`,component:ae},{id:`invalid`,label:`Invalid`,component:Qe},{id:`accessibility`,label:`Accessibility`,component:B}],ptComponent:Mt,themingDoc:zt}}};function Vt(e,t,n,r,i,a){return m(),s(M,{title:`Vue Select Component`,header:`Select`,description:`Select is used to choose an item from a collection of options.`,componentDocs:i.docs,apiDocs:[`Select`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ht=u(Bt,[[`render`,Vt]]);export{Ht as default};