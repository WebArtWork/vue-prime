import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./aWtJLJ76.js";import{t as g}from"./3ov5PR6A.js";import{t as _}from"./DZuPBnNS.js";import{t as v}from"./bR3Q6nm6.js";import{t as y}from"./BDNMzG2s.js";import{s as b,t as x}from"#entry";import{n as S,r as C,t as w}from"./YJ0vMrr-.js";import{n as T,t as E}from"./UnDkH7mC.js";import{t as D}from"./DL-XYGXz.js";import{n as O,r as k,t as A}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as j}from"./TVEjftwL.js";import{c as M,d as N,p as P,r as F}from"./BGOawyKp.js";var I={data(){return{code:{basic:`
<span id="dd1"></span>Options</span>
<MultiSelect aria-labelledby="dd1" />

<MultiSelect aria-label="Options" />
`}}}};function L(e,t,n,o,c,l){let f=m,h=D,g=C;return i(),a(g,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[20]||=u(`h3`,null,`Screen Reader`,-1),t[21]||=u(`p`,null,[d(` Value to describe the component can either be provided with `),u(`i`,null,`aria-labelledby`),d(` or `),u(`i`,null,`aria-label`),d(` props. The multiselect component has a `),u(`i`,null,`combobox`),d(` role in addition to `),u(`i`,null,`aria-haspopup`),d(` and `),u(`i`,null,`aria-expanded`),d(` attributes. The relation between the combobox and the popup is created with `),u(`i`,null,`aria-controls`),d(` attribute that refers to the id of the popup listbox. `)],-1),t[22]||=u(`p`,null,[d(`The popup listbox uses `),u(`i`,null,`listbox`),d(` as the role with `),u(`i`,null,`aria-multiselectable`),d(` enabled. Each list item has an `),u(`i`,null,`option`),d(` role along with `),u(`i`,null,`aria-label`),d(`, `),u(`i`,null,`aria-selected`),d(` and `),u(`i`,null,`aria-disabled`),d(` attributes.`)],-1),u(`p`,null,[t[1]||=d(` Checkbox component at the header uses a hidden native checkbox element internally that is only visible to screen readers. Value to read is defined with the `,-1),t[2]||=u(`i`,null,`selectAll`,-1),t[3]||=d(` and `,-1),t[4]||=u(`i`,null,`unselectAll`,-1),t[5]||=d(` keys of the `,-1),t[6]||=u(`i`,null,`aria`,-1),t[7]||=d(` property from the `,-1),p(f,{to:`/configuration/#locale`},{default:r(()=>[...t[0]||=[d(`locale`,-1)]]),_:1}),t[8]||=d(` API. `,-1)]),t[23]||=u(`p`,null,[d(`If filtering is enabled, `),u(`i`,null,`filterInputProps`),d(` can be defined to give `),u(`i`,null,`aria-*`),d(` props to the input element.`)],-1),u(`p`,null,[t[10]||=d(`Close button uses `,-1),t[11]||=u(`i`,null,`close`,-1),t[12]||=d(` key of the `,-1),t[13]||=u(`i`,null,`aria`,-1),t[14]||=d(` property from the `,-1),p(f,{to:`/configuration/#locale`},{default:r(()=>[...t[9]||=[d(`locale`,-1)]]),_:1}),t[15]||=d(` API as the `,-1),t[16]||=u(`i`,null,`aria-label`,-1),t[17]||=d(` by default, this can be overridden with the `,-1),t[18]||=u(`i`,null,`closeButtonProps`,-1),t[19]||=d(`.`,-1)]),p(h,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[24]||=u(`h3`,null,`Closed State Keyboard Support`,-1),t[25]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Opens the popup and moves focus to the option whose label starts with the characters being typed, if there is none then first option receives the focus.`)])])])],-1),t[26]||=u(`h3`,null,`Popup Keyboard Support`,-1),t[27]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next focusable element in the popup, if there is none then first focusable element receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the previous focusable element in the popup, if there is none then last focusable element receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Toggles the selection state of the focused option, then moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Toggles the selection state of the focused option, then moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup, moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`alt`),d(` + `),u(`i`,null,`up arrow`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option and toggles the selection state.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option and toggles the selection state.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`space`)]),u(`td`,null,`Selects the items between the most recently selected option and the focused option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`shift`),d(` + `),u(`i`,null,`home`)]),u(`td`,null,`Selects the focused options and all the options up to the first one.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`shift`),d(` + `),u(`i`,null,`end`)]),u(`td`,null,`Selects the focused options and all the options down to the last one.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`a`)]),u(`td`,null,`Selects all options.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageUp`)]),u(`td`,null,`Jumps visual focus to first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageDown`)]),u(`td`,null,`Jumps visual focus to last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Moves focus to the option whose label starts with the characters being typed.`)])])])],-1),t[28]||=u(`h3`,null,`Toggle All Checkbox Keyboard Support`,-1),t[29]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Toggles the checked state.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup and moves focus to the multiselect element.`)])])])],-1),t[30]||=u(`h3`,null,`Filter Input Keyboard Support`,-1),t[31]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character left.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character right.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)])])])],-1)]),_:1},16)}var R=y(I,[[`render`,L]]),z={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<MultiSelect v-model="selectedCities" :options="cities" optionLabel="name" filter placeholder="Select Cities"
    :maxSelectedLabels="3" class="w-full md:w-80" />
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedCities" :options="cities" optionLabel="name" filter placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities: null,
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
        <MultiSelect v-model="selectedCities" :options="cities" optionLabel="name" filter placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},B={class:`card flex justify-center`};function V(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` MultiSelect is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding along with the `),u(`i`,null,`options`),d(` collection. Label and value of an option are defined with the `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),u(`i`,null,`optionLabel`),d(` and `),u(`i`,null,`optionValue`),d(` would be necessary. `)],-1)]]),_:1},16),u(`div`,B,[p(g,{modelValue:s.selectedCities,"onUpdate:modelValue":t[0]||=e=>s.selectedCities=e,options:s.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var H=y(z,[[`render`,V]]),U={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<MultiSelect v-model="selectedCities" showClear :options="cities" optionLabel="name" filter placeholder="Select Cities" :maxSelectedLabels="3" class="w-full md:w-80" />
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedCities" showClear :options="cities" optionLabel="name" filter placeholder="Select Cities" :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities: null,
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
        <MultiSelect v-model="selectedCities" showClear :options="cities" optionLabel="name" filter placeholder="Select Cities" :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},W={class:`card flex justify-center`};function G(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`showClear`),d(` is enabled, a clear icon is added to reset the MultiSelect.`)],-1)]]),_:1},16),u(`div`,W,[p(g,{modelValue:s.selectedCities,"onUpdate:modelValue":t[0]||=e=>s.selectedCities=e,showClear:``,options:s.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var K=y(U,[[`render`,G]]),q={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<MultiSelect v-model="selectedCities" display="chip" :options="cities" optionLabel="name" filter placeholder="Select Cities"
    :maxSelectedLabels="3" class="w-full md:w-80" />
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedCities" display="chip" :options="cities" optionLabel="name" filter placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities: null,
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
        <MultiSelect v-model="selectedCities" display="chip" :options="cities" optionLabel="name" filter placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},J={class:`card flex justify-center`};function Y(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Selected values are displayed as a comma separated list by default, setting `),u(`i`,null,`display`),d(` as `),u(`i`,null,`chip`),d(` displays them as chips.`)],-1)]]),_:1},16),u(`div`,J,[p(g,{modelValue:s.selectedCities,"onUpdate:modelValue":t[0]||=e=>s.selectedCities=e,display:`chip`,options:s.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var X=y(q,[[`render`,Y]]),Z={data(){return{code:{basic:`
<MultiSelect disabled placeholder="Select Cities" class="w-full md:w-80" />
`,options:`
<template>
    <div class="flex justify-center">
        <MultiSelect disabled placeholder="Select Cities" class="w-full md:w-80" />
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="flex justify-center">
        <MultiSelect disabled placeholder="Select Cities" class="w-full md:w-80" />
    </div>
</template>

<script setup>

<\/script>
`}}}},Q={class:`card flex justify-center`};function ne(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,Q,[p(g,{disabled:``,placeholder:`Select Cities`,class:`w-full md:w-80`})]),p(_,{code:s.code},null,8,[`code`])],64)}var re=y(Z,[[`render`,ne]]),ie={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<MultiSelect v-model="selectedCities" variant="filled" :options="cities" optionLabel="name" filter placeholder="Select Cities"
    :maxSelectedLabels="3" class="w-full md:w-80" />
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedCities" variant="filled" :options="cities" optionLabel="name" filter placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities: null,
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
        <MultiSelect v-model="selectedCities" variant="filled" :options="cities" optionLabel="name" filter placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},ae={class:`card flex justify-center`};function oe(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,ae,[p(g,{modelValue:s.selectedCities,"onUpdate:modelValue":t[0]||=e=>s.selectedCities=e,variant:`filled`,options:s.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var se=y(ie,[[`render`,oe]]),ce={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<MultiSelect v-model="selectedCities" :options="cities" filter optionLabel="name" placeholder="Select Cities"
    :maxSelectedLabels="3" class="w-full md:w-80" />
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedCities" :options="cities" filter optionLabel="name" placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities: null,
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
        <MultiSelect v-model="selectedCities" :options="cities" filter optionLabel="name" placeholder="Select Cities"
            :maxSelectedLabels="3" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities = ref();
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},le={class:`card flex justify-center`};function ue(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` Filtering allows searching items in the list using an input field at the header. In order to use filtering, enable `),u(`i`,null,`filter`),d(` property. By default, optionLabel is used when searching and `),u(`i`,null,`filterFields`),d(` can be used to customize the fields being utilized. Furthermore, `),u(`i`,null,`filterMatchMode`),d(` is available to define the search algorithm. Valid values are "contains" (default), "startsWith" and "endsWith". `)],-1)]]),_:1},16),u(`div`,le,[p(g,{modelValue:s.selectedCities,"onUpdate:modelValue":t[0]||=e=>s.selectedCities=e,options:s.cities,filter:``,optionLabel:`name`,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var de=y(ce,[[`render`,ue]]),fe={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<FloatLabel class="w-full md:w-80">
    <MultiSelect id="over_label" v-model="value1" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-80" variant="in">
    <MultiSelect id="in_label" v-model="value2" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel class="w-full md:w-80" variant="on">
    <MultiSelect id="on_label" v-model="value3" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel class="w-full md:w-80">
            <MultiSelect id="over_label" v-model="value1" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="in">
            <MultiSelect id="in_label" v-model="value2" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="on">
            <MultiSelect id="on_label" v-model="value3" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" />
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
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel class="w-full md:w-80">
            <MultiSelect id="over_label" v-model="value1" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="in">
            <MultiSelect id="in_label" v-model="value2" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel class="w-full md:w-80" variant="on">
            <MultiSelect id="on_label" v-model="value3" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" />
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
`}}}},pe={class:`card flex flex-wrap justify-center items-end gap-4`};function me(e,t,a,o,s,m){let g=b,_=C,y=v,x=h,S=D;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[4]||=d(`A floating label appears on top of the input field when focused. Visit `,-1),p(g,{to:`/floatlabel`},{default:r(()=>[...t[3]||=[d(`FloatLabel`,-1)]]),_:1}),t[5]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,pe,[p(x,{class:`w-full md:w-80`},{default:r(()=>[p(y,{id:`over_label`,modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,options:s.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`},null,8,[`modelValue`,`options`]),t[6]||=u(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),p(x,{class:`w-full md:w-80`,variant:`in`},{default:r(()=>[p(y,{id:`in_label`,modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,options:s.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),t[7]||=u(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),p(x,{class:`w-full md:w-80`,variant:`on`},{default:r(()=>[p(y,{id:`on_label`,modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,options:s.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`},null,8,[`modelValue`,`options`]),t[8]||=u(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var he=y(fe,[[`render`,me]]),ge={data(){return{initialValues:{city:[]},resolver:P(M({city:F(M({name:N().min(1,`City is required.`)})).min(1,`City is required.`)})),cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
    <div class="flex flex-col gap-1">
        <MultiSelect name="city" :options="cities" optionLabel="name" filter placeholder="Select Cities" :maxSelectedLabels="3" class="w-full md:w-80" />
        <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
            <div class="flex flex-col gap-1">
                <MultiSelect name="city" :options="cities" optionLabel="name" filter placeholder="Select Cities" :maxSelectedLabels="3" class="w-full md:w-80" />
                <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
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
                city: []
            },
            resolver: zodResolver(
                z.object({
                    city: z
                    .array(
                        z.object({
                            name: z.string().min(1, 'City is required.')
                        })
                    )
                    .min(1, 'City is required.')
                })
            ),
            cities: [
                { name: 'New York', code: 'NY' },
                { name: 'Rome', code: 'RM' },
                { name: 'London', code: 'LDN' },
                { name: 'Istanbul', code: 'IST' },
                { name: 'Paris', code: 'PRS' }
            ]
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
            <div class="flex flex-col gap-1">
                <MultiSelect name="city" :options="cities" optionLabel="name" filter placeholder="Select Cities" :maxSelectedLabels="3" class="w-full md:w-80" />
                <Message v-if="$form.city?.invalid" severity="error" size="small" variant="simple">{{ $form.city.error?.message }}</Message>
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
    city: []
});
const resolver = ref(zodResolver(
    z.object({
        city: z
            .array(
                z.object({
                    name: z.string().min(1, 'City is required.')
                })
            )
            .min(1, 'City is required.')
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},_e={class:`card flex justify-center`},ve={class:`flex flex-col gap-1`};function ye(t,s,m,h,g,y){let b=C,S=v,w=_,T=x,E=j,O=D;return i(),c(l,null,[p(b,n(f(t.$attrs)),null,16),u(`div`,_e,[p(E,{resolver:g.resolver,initialValues:g.initialValues,onSubmit:y.onFormSubmit,class:`flex justify-center flex-col gap-4 w-full md:w-80`},{default:r(t=>[u(`div`,ve,[p(S,{name:`city`,options:g.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,fluid:``},null,8,[`options`]),t.city?.invalid?(i(),a(w,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.city.error?.message),1)]),_:2},1024)):o(``,!0)]),p(T,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(O,{code:g.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var be=y(ge,[[`render`,ye]]),xe={data(){return{selectedCities:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],code:{basic:`
<MultiSelect v-model="selectedCities" :options="groupedCities" optionLabel="label" filter optionGroupLabel="label" optionGroupChildren="items" display="chip" placeholder="Select Cities" class="w-full md:w-80">
    <template #optiongroup="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
            <div>{{ slotProps.option.label }}</div>
        </div>
    </template>
</MultiSelect>
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedCities" :options="groupedCities" optionLabel="label" filter optionGroupLabel="label" optionGroupChildren="items" display="chip" placeholder="Select Cities" class="w-full md:w-80">
            <template #optiongroup="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </MultiSelect>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities: null,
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
        <MultiSelect v-model="selectedCities" :options="groupedCities" optionLabel="label" filter optionGroupLabel="label" optionGroupChildren="items" display="chip" placeholder="Select Cities" class="w-full md:w-80">
            <template #optiongroup="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </MultiSelect>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities = ref();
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
`}}}},Se={class:`card flex justify-center`},Ce={class:`flex items-center`},we=[`alt`];function Te(a,o,s,m,h,g){let _=C,y=v,b=D;return i(),c(l,null,[p(_,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,[d(` Options can be grouped when a nested data structures is provided. To define the label of a group `),u(`i`,null,`optionGroupLabel`),d(` property is needed and also `),u(`i`,null,`optionGroupChildren`),d(` is required to define the property that refers to the children of a group. `)],-1)]]),_:1},16),u(`div`,Se,[p(y,{modelValue:h.selectedCities,"onUpdate:modelValue":o[0]||=e=>h.selectedCities=e,options:h.groupedCities,optionLabel:`label`,filter:``,optionGroupLabel:`label`,optionGroupChildren:`items`,display:`chip`,placeholder:`Select Cities`,class:`w-full md:w-80`},{optiongroup:r(n=>[u(`div`,Ce,[u(`img`,{alt:n.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,we),u(`div`,null,e(n.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),p(b,{code:h.code},null,8,[`code`])],64)}var Ee=y(xe,[[`render`,Te]]),De={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<IftaLabel>
    <MultiSelect v-model="selectedCities" inputId="ms_cities" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" variant="filled" />
    <label for="ms_cities">Cities</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel class="w-full md:w-80">
            <MultiSelect v-model="selectedCities" inputId="ms_cities" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full" variant="filled" />
            <label for="ms_cities">Cities</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities: null,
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
        <IftaLabel class="w-full md:w-80">
            <MultiSelect v-model="selectedCities" inputId="ms_cities" :options="cities" optionLabel="name" filter :maxSelectedLabels="3" class="w-full"variant="filled" />
            <label for="ms_cities">Cities</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities = ref(null);
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},Oe={class:`card flex justify-center`};function ke(e,t,a,o,s,m){let h=b,_=C,y=v,x=g,S=D;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(`IftaLabel is used to create infield top aligned labels. Visit `,-1),p(h,{to:`/iftalabel`},{default:r(()=>[...t[1]||=[d(`IftaLabel`,-1)]]),_:1}),t[3]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,Oe,[p(x,{class:`w-full md:w-80`},{default:r(()=>[p(y,{modelValue:s.selectedCities,"onUpdate:modelValue":t[0]||=e=>s.selectedCities=e,inputId:`ms_cities`,options:s.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),t[4]||=u(`label`,{for:`ms_cities`},`Cities`,-1)]),_:1})]),p(S,{code:s.code},null,8,[`code`])],64)}var Ae=y(De,[[`render`,ke]]),je={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<MultiSelect v-model="value1" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" size="small" placeholder="Small" />
<MultiSelect v-model="value2" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" placeholder="Normal" />
<MultiSelect v-model="value3" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" size="large" placeholder="Large" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <MultiSelect v-model="value1" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" size="small" placeholder="Small" />
        <MultiSelect v-model="value2" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" placeholder="Normal" />
        <MultiSelect v-model="value3" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" size="large" placeholder="Large" />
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
        <MultiSelect v-model="value1" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" size="small" placeholder="Small" />
        <MultiSelect v-model="value2" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" placeholder="Normal" />
        <MultiSelect v-model="value3" :options="cities" optionLabel="name" :maxSelectedLabels="3" class="w-full md:w-80" size="large" placeholder="Large" />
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
`}}}},Me={class:`card flex flex-col items-center gap-4`};function Ne(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`MultiSelect provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,Me,[p(g,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,options:s.cities,optionLabel:`name`,maxSelectedLabels:3,class:`w-full md:w-80`,size:`small`,placeholder:`Small`},null,8,[`modelValue`,`options`]),p(g,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,options:s.cities,optionLabel:`name`,maxSelectedLabels:3,class:`w-full md:w-80`,placeholder:`Normal`},null,8,[`modelValue`,`options`]),p(g,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,options:s.cities,optionLabel:`name`,maxSelectedLabels:3,class:`w-full md:w-80`,size:`large`,placeholder:`Large`},null,8,[`modelValue`,`options`])]),p(_,{code:s.code},null,8,[`code`])],64)}var Pe=y(je,[[`render`,Ne]]),Fe={data(){return{code:{basic:`
import MultiSelect from '@wawjs/vue-prime/multiselect';
`}}}};function Ie(e,t,r,a,o,s){let u=C,d=D;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Le=y(Fe,[[`render`,Ie]]),Re={data(){return{selectedCities1:[],selectedCities2:[],cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
<MultiSelect v-model="selectedCities1" :options="cities" optionLabel="name" filter placeholder="Select Cities" 
        :maxSelectedLabels="3" :invalid="selectedCities1?.length === 0" class="w-full md:w-80" />
<MultiSelect v-model="selectedCities2" :options="cities" optionLabel="name" filter placeholder="Select Cities" 
        :maxSelectedLabels="3" :invalid="selectedCities2?.length === 0" class="w-full md:w-80" variant="filled" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <MultiSelect v-model="selectedCities1" :options="cities" optionLabel="name" filter placeholder="Select Cities" 
                :maxSelectedLabels="3" :invalid="selectedCities1?.length === 0" class="w-full md:w-80" />
        <MultiSelect v-model="selectedCities2" :options="cities" optionLabel="name" filter placeholder="Select Cities" 
                :maxSelectedLabels="3" :invalid="selectedCities2?.length === 0" class="w-full md:w-80" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCities1: [],
            selectedCities2: [],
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
        <MultiSelect v-model="selectedCities1" :options="cities" optionLabel="name" filter placeholder="Select Cities" 
                :maxSelectedLabels="3" :invalid="selectedCities1?.length === 0" class="w-full md:w-80" />
        <MultiSelect v-model="selectedCities2" :options="cities" optionLabel="name" filter placeholder="Select Cities" 
                :maxSelectedLabels="3" :invalid="selectedCities2?.length === 0" class="w-full md:w-80" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCities1 = ref([]);
const selectedCities2 = ref([]);
const cities = ref([
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' }
]);
<\/script>
`}}}},ze={class:`card flex flex-wrap justify-center gap-4`};function Be(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,ze,[p(g,{modelValue:s.selectedCities1,"onUpdate:modelValue":t[0]||=e=>s.selectedCities1=e,options:s.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,invalid:s.selectedCities1?.length===0,class:`w-full md:w-80`},null,8,[`modelValue`,`options`,`invalid`]),p(g,{modelValue:s.selectedCities2,"onUpdate:modelValue":t[1]||=e=>s.selectedCities2=e,options:s.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,invalid:s.selectedCities2?.length===0,class:`w-full md:w-80`,variant:`filled`},null,8,[`modelValue`,`options`,`invalid`])]),p(_,{code:s.code},null,8,[`code`])],64)}var Ve=y(Re,[[`render`,Be]]),He={data(){return{code:{basic:`
<MultiSelect placeholder="Loading..." loading class="w-full md:w-80"></MultiSelect>
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect placeholder="Loading..." loading class="w-full md:w-80"></MultiSelect>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <MultiSelect placeholder="Loading..." loading class="w-full md:w-80"></MultiSelect>
    </div>
</template>

<script setup>
<\/script>
`}}}},Ue={class:`card flex justify-center`};function We(e,t,a,o,s,m){let h=C,g=v,_=D;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`Loading state can be used `),u(`i`,null,`loading`),d(` property.`)],-1)]]),_:1},16),u(`div`,Ue,[p(g,{placeholder:`Loading...`,loading:``,class:`w-full md:w-80`})]),p(_,{code:s.code},null,8,[`code`])],64)}var Ge=y(He,[[`render`,We]]),Ke={data(){return{selectedCountries:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
<MultiSelect v-model="selectedCountries" :options="countries" optionLabel="name" filter placeholder="Select Countries" display="chip" class="w-full md:w-80">
    <template #option="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
            <div>{{ slotProps.option.name }}</div>
        </div>
    </template>
    <template #dropdownicon>
        <i class="pi pi-map" />
    </template>
    <template #filtericon>
        <i class="pi pi-map-marker" />
    </template>
    <template #header>
        <div class="font-medium px-3 py-2">Available Countries</div>
    </template>
    <template #footer>
        <div class="p-3 flex justify-between">
            <Button label="Add New" severity="secondary" variant="text" size="small" icon="pi pi-plus" />
            <Button label="Remove All" severity="danger" variant="text" size="small" icon="pi pi-times" />
        </div>
    </template>
</MultiSelect>
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedCountries" :options="countries" optionLabel="name" filter placeholder="Select Countries" display="chip" class="w-full md:w-80">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
            <template #dropdownicon>
                <i class="pi pi-map" />
            </template>
            <template #filtericon>
                <i class="pi pi-map-marker" />
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Countries</div>
            </template>
            <template #footer>
                <div class="p-3 flex justify-between">
                    <Button label="Add New" severity="secondary" variant="text" size="small" icon="pi pi-plus" />
                    <Button label="Remove All" severity="danger" variant="text" size="small" icon="pi pi-times" />
                </div>
            </template>
        </MultiSelect>
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedCountries: null,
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
        <MultiSelect v-model="selectedCountries" :options="countries" optionLabel="name" filter placeholder="Select Countries" display="chip" class="w-full md:w-80">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
            <template #dropdownicon>
                <i class="pi pi-map" />
            </template>
            <template #filtericon>
                <i class="pi pi-map-marker" />
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Countries</div>
            </template>
            <template #footer>
                <div class="p-3 flex justify-between">
                    <Button label="Add New" severity="secondary" variant="text" size="small" icon="pi pi-plus" />
                    <Button label="Remove All" severity="danger" variant="text" size="small" icon="pi pi-times" />
                </div>
            </template>
        </MultiSelect>
    </div>
</template>

<script setup>
import { ref } from "vue";

const selectedCountries = ref();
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
`}}}},qe={class:`card flex justify-center`},Je={class:`flex items-center`},Ye=[`alt`],Xe={class:`p-3 flex justify-between`};function Ze(a,o,s,d,m,h){let g=C,_=x,y=v,b=D;return i(),c(l,null,[p(g,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,`MultiSelect offers multiple slots for customization through templating.`,-1)]]),_:1},16),u(`div`,qe,[p(y,{modelValue:m.selectedCountries,"onUpdate:modelValue":o[0]||=e=>m.selectedCountries=e,options:m.countries,optionLabel:`name`,filter:``,placeholder:`Select Countries`,display:`chip`,class:`w-full md:w-80`},{option:r(n=>[u(`div`,Je,[u(`img`,{alt:n.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Ye),u(`div`,null,e(n.option.name),1)])]),dropdownicon:r(()=>[...o[2]||=[u(`i`,{class:`pi pi-map`},null,-1)]]),filtericon:r(()=>[...o[3]||=[u(`i`,{class:`pi pi-map-marker`},null,-1)]]),header:r(()=>[...o[4]||=[u(`div`,{class:`font-medium px-3 py-2`},`Available Countries`,-1)]]),footer:r(()=>[u(`div`,Xe,[p(_,{label:`Add New`,severity:`secondary`,variant:`text`,size:`small`,icon:`pi pi-plus`}),p(_,{label:`Remove All`,severity:`danger`,variant:`text`,size:`small`,icon:`pi pi-times`})])]),_:1},8,[`modelValue`,`options`])]),p(b,{code:m.code},null,8,[`code`])],64)}var Qe=y(Ke,[[`render`,Ze]]),$e={data(){return{selectedItems:null,selectAll:!1,items:Array.from({length:1e5},(e,t)=>({label:`Item #${t}`,value:t})),code:{basic:`
<MultiSelect v-model="selectedItems" :options="items" :maxSelectedLabels="3" :selectAll="selectAll" optionLabel="label" optionValue="value"
    @selectall-change="onSelectAllChange($event)" @change="onChange($event)" :virtualScrollerOptions="{ itemSize: 44 }" filter placeholder="Select Item" class="w-full md:w-80" />
`,options:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedItems" :options="items" :maxSelectedLabels="3" :selectAll="selectAll" optionLabel="label" optionValue="value"
            @selectall-change="onSelectAllChange($event)" @change="onChange($event)" :virtualScrollerOptions="{ itemSize: 44 }" filter placeholder="Select Item" class="w-full md:w-80" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            selectedItems: null,
            selectAll: false,
            items: Array.from({ length: 100000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i }))
        };
    },
    methods: {
        onSelectAllChange(event) {
            this.selectedItems = event.checked ? this.items.map((item) => item.value) : [];
            this.selectAll = event.checked;
        },
        onChange(event) {
            this.selectAll = event.value.length === this.items.length;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <MultiSelect v-model="selectedItems" :options="items" :maxSelectedLabels="3" :selectAll="selectAll" optionLabel="label" optionValue="value"
            @selectall-change="onSelectAllChange($event)" @change="onChange($event)" :virtualScrollerOptions="{ itemSize: 44 }" filter placeholder="Select Item" class="w-full md:w-80" />
    </div>
</template>

<script setup>
import { ref } from 'vue';


const selectedItems = ref();
const selectAll = ref(false);
const items = ref(Array.from({ length: 100000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i })));

const onSelectAllChange = (event) => {
    selectedItems.value = event.checked ? items.value.map((item) => item.value) : [];
    selectAll.value = event.checked;
};
const onChange = (event) => {
    selectAll.value = event.value.length === items.value.length;
}

<\/script>
`}}},methods:{onSelectAllChange(e){this.selectedItems=e.checked?this.items.map(e=>e.value):[],this.selectAll=e.checked},onChange(e){this.selectAll=e.value.length===this.items.length}}},et={class:`card flex justify-center`};function tt(e,t,a,o,s,h){let g=m,_=C,y=v,b=D;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[4]||=d(` VirtualScroller is used to render a long list of options efficiently like 100K records in this demo. The configuration is done with `,-1),t[5]||=u(`i`,null,`virtualScrollerOptions`,-1),t[6]||=d(` property, refer to the `,-1),p(g,{to:`/virtualscroller`},{default:r(()=>[...t[3]||=[d(`VirtualScroller`,-1)]]),_:1}),t[7]||=d(` for more information about the available options as it is used internally by MultiSelect. `,-1)])]),_:1},16),u(`div`,et,[p(y,{modelValue:s.selectedItems,"onUpdate:modelValue":t[0]||=e=>s.selectedItems=e,options:s.items,maxSelectedLabels:3,selectAll:s.selectAll,onSelectallChange:t[1]||=e=>h.onSelectAllChange(e),onChange:t[2]||=e=>h.onChange(e),optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{itemSize:44},filter:``,placeholder:`Select Item`,class:`w-full md:w-80`},null,8,[`modelValue`,`options`,`selectAll`])]),p(b,{code:s.code},null,8,[`code`])],64)}var nt=y($e,[[`render`,tt]]),rt={data(){return{selectedCities:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],docs:[{data:A(`MultiSelect`),key:`MultiSelect`}]}}},it={class:`flex items-center`},at=[`alt`];function ot(n,o,s,c,l,d){let f=v,m=ee;return i(),a(m,{docs:l.docs},{default:r(()=>[p(f,{modelValue:l.selectedCities,"onUpdate:modelValue":o[0]||=e=>l.selectedCities=e,options:l.groupedCities,optionLabel:`label`,filter:``,optionGroupLabel:`label`,optionGroupChildren:`items`,display:`chip`,showClear:``,placeholder:`Select Cities`,class:`w-full md:w-80`},{optiongroup:r(n=>[u(`div`,it,[u(`img`,{alt:n.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,at),u(`div`,null,e(n.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var st=y(rt,[[`render`,ot]]),ct={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:st},{id:`pt.doc.multiselect`,label:`MultiSelect PT Options`,component:T,data:A(`MultiSelect`)}]}}},lt={class:`doc-main`};function ut(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,lt,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`MultiSelect Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var dt=y(ct,[[`render`,ut]]),ft={};function $(e,t){let o=C;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var pt=y(ft,[[`render`,$]]),mt={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:T,data:O(`MultiSelect`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:T,data:k(`MultiSelect`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`multiselect`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:pt}]}]}}},ht={class:`doc-main`};function gt(e,t,n,r,a,o){let s=S,d=w;return i(),c(l,null,[u(`div`,ht,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`MultiSelect Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var _t=y(mt,[[`render`,gt]]),vt={data(){return{docs:[{id:`import`,label:`Import`,component:Le},{id:`basic`,label:`Basic`,component:H},{id:`forms`,label:`Forms`,component:be},{id:`chips`,label:`Chips`,component:X},{id:`group`,label:`Group`,component:Ee},{id:`template`,label:`Template`,component:Qe},{id:`filter`,label:`Filter`,component:de},{id:`clearicon`,label:`Clear Icon`,component:K},{id:`loadingstate`,label:`Loading State`,component:Ge},{id:`virtualscroll`,label:`VirtualScroll`,component:nt},{id:`filled`,label:`Filled`,component:se},{id:`floatlabel`,label:`Float Label`,component:he},{id:`iftalabel`,label:`Ifta Label`,component:Ae},{id:`sizes`,label:`Sizes`,component:Pe},{id:`invalid`,label:`Invalid`,component:Ve},{id:`disabled`,label:`Disabled`,component:re},{id:`accessibility`,label:`Accessibility`,component:R}],ptComponent:dt,themingDoc:_t}}};function yt(e,t,n,r,o,s){let c=E;return i(),a(c,{title:`Vue MultiSelect Component`,header:`MultiSelect`,description:`MultiSelect is used to select multiple items from a collection.`,componentDocs:o.docs,apiDocs:[`MultiSelect`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var bt=y(vt,[[`render`,yt]]);export{bt as default};