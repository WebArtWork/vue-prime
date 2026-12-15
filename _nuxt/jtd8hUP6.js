//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,h as d,hn as f,jr as p,lr as m,nr as h,pn as g,t as _,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./DOkw7HVA.js";import{t as C}from"./CJ-74ANM.js";import{t as w}from"./C3vrpcXY.js";import{c as T,d as E,p as D,r as ee}from"./ax-hKbzX.js";import{t as te}from"./BtpykZoH.js";import{t as O}from"./m0HD7MtZ.js";import{t as k}from"./7Xmd6W4m.js";import{r as A,t as j}from"./CX0eGGVu.js";import{n as M,r as N,t as P}from"./BVho7Rb6.js";import{t as F}from"./DPxNq1LU.js";import{t as I}from"./D16u7m1l.js";var L={data(){return{code:{basic:`
<span id="dd1"></span>Options</span>
<MultiSelect aria-labelledby="dd1" />

<MultiSelect aria-label="Options" />
`}}}};function R(e,t,i,a,o,c){return m(),s(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[t[20]||=n(`h3`,null,`Screen Reader`,-1),t[21]||=n(`p`,null,[r(` Value to describe the component can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. The multiselect component has a `),n(`i`,null,`combobox`),r(` role in addition to `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-expanded`),r(` attributes. The relation between the combobox and the popup is created with `),n(`i`,null,`aria-controls`),r(` attribute that refers to the id of the popup listbox. `)],-1),t[22]||=n(`p`,null,[r(`The popup listbox uses `),n(`i`,null,`listbox`),r(` as the role with `),n(`i`,null,`aria-multiselectable`),r(` enabled. Each list item has an `),n(`i`,null,`option`),r(` role along with `),n(`i`,null,`aria-label`),r(`, `),n(`i`,null,`aria-selected`),r(` and `),n(`i`,null,`aria-disabled`),r(` attributes.`)],-1),n(`p`,null,[t[1]||=r(` Checkbox component at the header uses a hidden native checkbox element internally that is only visible to screen readers. Value to read is defined with the `,-1),t[2]||=n(`i`,null,`selectAll`,-1),t[3]||=r(` and `,-1),t[4]||=n(`i`,null,`unselectAll`,-1),t[5]||=r(` keys of the `,-1),t[6]||=n(`i`,null,`aria`,-1),t[7]||=r(` property from the `,-1),f(g,{to:`/configuration/#locale`},{default:v(()=>[...t[0]||=[r(`locale`,-1)]]),_:1}),t[8]||=r(` API. `,-1)]),t[23]||=n(`p`,null,[r(`If filtering is enabled, `),n(`i`,null,`filterInputProps`),r(` can be defined to give `),n(`i`,null,`aria-*`),r(` props to the input element.`)],-1),n(`p`,null,[t[10]||=r(`Close button uses `,-1),t[11]||=n(`i`,null,`close`,-1),t[12]||=r(` key of the `,-1),t[13]||=n(`i`,null,`aria`,-1),t[14]||=r(` property from the `,-1),f(g,{to:`/configuration/#locale`},{default:v(()=>[...t[9]||=[r(`locale`,-1)]]),_:1}),t[15]||=r(` API as the `,-1),t[16]||=n(`i`,null,`aria-label`,-1),t[17]||=r(` by default, this can be overridden with the `,-1),t[18]||=n(`i`,null,`closeButtonProps`,-1),t[19]||=r(`.`,-1)]),l(S,h({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[24]||=n(`h3`,null,`Closed State Keyboard Support`,-1),t[25]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Opens the popup and moves visual focus to the selected option, if there is none then first option receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Opens the popup and moves focus to the option whose label starts with the characters being typed, if there is none then first option receives the focus.`)])])])],-1),t[26]||=n(`h3`,null,`Popup Keyboard Support`,-1),t[27]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next focusable element in the popup, if there is none then first focusable element receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the previous focusable element in the popup, if there is none then last focusable element receives the focus.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Toggles the selection state of the focused option, then moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the selection state of the focused option, then moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup, moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`alt`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`Selects the focused option and closes the popup, then moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option and toggles the selection state.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option and toggles the selection state.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`space`)]),n(`td`,null,`Selects the items between the most recently selected option and the focused option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`shift`),r(` + `),n(`i`,null,`home`)]),n(`td`,null,`Selects the focused options and all the options up to the first one.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`shift`),r(` + `),n(`i`,null,`end`)]),n(`td`,null,`Selects the focused options and all the options down to the last one.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`control`),r(` + `),n(`i`,null,`a`)]),n(`td`,null,`Selects all options.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`pageUp`)]),n(`td`,null,`Jumps visual focus to first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`pageDown`)]),n(`td`,null,`Jumps visual focus to last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the option whose label starts with the characters being typed.`)])])])],-1),t[28]||=n(`h3`,null,`Toggle All Checkbox Keyboard Support`,-1),t[29]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the checked state.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup and moves focus to the multiselect element.`)])])])],-1),t[30]||=n(`h3`,null,`Filter Input Keyboard Support`,-1),t[31]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character left.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character right.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`Closes the popup and moves focus to the multiselect element.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the next focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)])])])],-1)]),_:1},16)}var z=u(L,[[`render`,R]]),B={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},V={class:`card flex justify-center`};function H(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(` MultiSelect is used with the `),n(`i`,null,`v-model`),r(` property for two-way value binding along with the `),n(`i`,null,`options`),r(` collection. Label and value of an option are defined with the `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` properties respectively. Note that, when options are simple primitive values such as a string array, no `),n(`i`,null,`optionLabel`),r(` and `),n(`i`,null,`optionValue`),r(` would be necessary. `)],-1)]]),_:1},16),n(`div`,V,[l(C,{modelValue:u.selectedCities,"onUpdate:modelValue":i[0]||=e=>u.selectedCities=e,options:u.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var U=u(B,[[`render`,H]]),W={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},G={class:`card flex justify-center`};function K(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`When `),n(`i`,null,`showClear`),r(` is enabled, a clear icon is added to reset the MultiSelect.`)],-1)]]),_:1},16),n(`div`,G,[l(C,{modelValue:u.selectedCities,"onUpdate:modelValue":i[0]||=e=>u.selectedCities=e,showClear:``,options:u.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var q=u(W,[[`render`,K]]),J={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Y={class:`card flex justify-center`};function X(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`Selected values are displayed as a comma separated list by default, setting `),n(`i`,null,`display`),r(` as `),n(`i`,null,`chip`),r(` displays them as chips.`)],-1)]]),_:1},16),n(`div`,Y,[l(C,{modelValue:u.selectedCities,"onUpdate:modelValue":i[0]||=e=>u.selectedCities=e,display:`chip`,options:u.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var Z=u(J,[[`render`,X]]),Q={data(){return{code:{basic:`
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
`}}}},ne={class:`card flex justify-center`};function re(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`When `),n(`i`,null,`disabled`),r(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),n(`div`,ne,[l(C,{disabled:``,placeholder:`Select Cities`,class:`w-full md:w-80`})]),l(S,{code:u.code},null,8,[`code`])],64)}var ie=u(Q,[[`render`,re]]),ae={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},oe={class:`card flex justify-center`};function se(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(`Specify the `),n(`i`,null,`variant`),r(` property as `),n(`i`,null,`filled`),r(` to display the component with a higher visual emphasis than the default `),n(`i`,null,`outlined`),r(` style.`)],-1)]]),_:1},16),n(`div`,oe,[l(C,{modelValue:u.selectedCities,"onUpdate:modelValue":i[0]||=e=>u.selectedCities=e,variant:`filled`,options:u.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var ce=u(ae,[[`render`,se]]),le={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},ue={class:`card flex justify-center`};function de(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[1]||=[n(`p`,null,[r(` Filtering allows searching items in the list using an input field at the header. In order to use filtering, enable `),n(`i`,null,`filter`),r(` property. By default, optionLabel is used when searching and `),n(`i`,null,`filterFields`),r(` can be used to customize the fields being utilized. Furthermore, `),n(`i`,null,`filterMatchMode`),r(` is available to define the search algorithm. Valid values are "contains" (default), "startsWith" and "endsWith". `)],-1)]]),_:1},16),n(`div`,ue,[l(C,{modelValue:u.selectedCities,"onUpdate:modelValue":i[0]||=e=>u.selectedCities=e,options:u.cities,filter:``,optionLabel:`name`,placeholder:`Select Cities`,maxSelectedLabels:3,class:`w-full md:w-80`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var fe=u(le,[[`render`,de]]),pe={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},me={class:`card flex flex-wrap justify-center items-end gap-4`};function he(e,i,s,c,u,f){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[4]||=r(`A floating label appears on top of the input field when focused. Visit `,-1),l(d,{to:`/floatlabel`},{default:v(()=>[...i[3]||=[r(`FloatLabel`,-1)]]),_:1}),i[5]||=r(` documentation for more information.`,-1)])]),_:1},16),n(`div`,me,[l(w,{class:`w-full md:w-80`},{default:v(()=>[l(C,{id:`over_label`,modelValue:u.value1,"onUpdate:modelValue":i[0]||=e=>u.value1=e,options:u.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`},null,8,[`modelValue`,`options`]),i[6]||=n(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),l(w,{class:`w-full md:w-80`,variant:`in`},{default:v(()=>[l(C,{id:`in_label`,modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,options:u.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[7]||=n(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),l(w,{class:`w-full md:w-80`,variant:`on`},{default:v(()=>[l(C,{id:`on_label`,modelValue:u.value3,"onUpdate:modelValue":i[2]||=e=>u.value3=e,options:u.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`},null,8,[`modelValue`,`options`]),i[8]||=n(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),l(S,{code:u.code},null,8,[`code`])],64)}var ge=u(pe,[[`render`,he]]),_e={data(){return{initialValues:{city:[]},resolver:D(T({city:ee(T({name:E().min(1,`City is required.`)})).min(1,`City is required.`)})),cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},ve={class:`card flex justify-center`},ye={class:`flex flex-col gap-1`};function be(e,u,d,f,h,g){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),n(`div`,ve,[l(te,{resolver:h.resolver,initialValues:h.initialValues,onSubmit:g.onFormSubmit,class:`flex justify-center flex-col gap-4 w-full md:w-80`},{default:v(e=>[n(`div`,ye,[l(C,{name:`city`,options:h.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,fluid:``},null,8,[`options`]),e.city?.invalid?(m(),s(O,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:v(()=>[r(i(e.city.error?.message),1)]),_:2},1024)):c(``,!0)]),l(_,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),l(S,{code:h.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var xe=u(_e,[[`render`,be]]),Se={data(){return{selectedCities:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],code:{basic:`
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
`}}}},Ce={class:`card flex justify-center`},we={class:`flex items-center`},Te=[`alt`];function Ee(s,c,u,d,f,h){return m(),t(o,null,[l(b,p(a(s.$attrs)),{default:v(()=>[...c[1]||=[n(`p`,null,[r(` Options can be grouped when a nested data structures is provided. To define the label of a group `),n(`i`,null,`optionGroupLabel`),r(` property is needed and also `),n(`i`,null,`optionGroupChildren`),r(` is required to define the property that refers to the children of a group. `)],-1)]]),_:1},16),n(`div`,Ce,[l(C,{modelValue:f.selectedCities,"onUpdate:modelValue":c[0]||=e=>f.selectedCities=e,options:f.groupedCities,optionLabel:`label`,filter:``,optionGroupLabel:`label`,optionGroupChildren:`items`,display:`chip`,placeholder:`Select Cities`,class:`w-full md:w-80`},{optiongroup:v(t=>[n(`div`,we,[n(`img`,{alt:t.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Te),n(`div`,null,i(t.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),l(S,{code:f.code},null,8,[`code`])],64)}var De=u(Se,[[`render`,Ee]]),Oe={data(){return{selectedCities:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},ke={class:`card flex justify-center`};function Ae(e,i,s,c,u,f){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[2]||=r(`IftaLabel is used to create infield top aligned labels. Visit `,-1),l(d,{to:`/iftalabel`},{default:v(()=>[...i[1]||=[r(`IftaLabel`,-1)]]),_:1}),i[3]||=r(` documentation for more information.`,-1)])]),_:1},16),n(`div`,ke,[l(k,{class:`w-full md:w-80`},{default:v(()=>[l(C,{modelValue:u.selectedCities,"onUpdate:modelValue":i[0]||=e=>u.selectedCities=e,inputId:`ms_cities`,options:u.cities,optionLabel:`name`,filter:``,maxSelectedLabels:3,class:`w-full`,variant:`filled`},null,8,[`modelValue`,`options`]),i[4]||=n(`label`,{for:`ms_cities`},`Cities`,-1)]),_:1})]),l(S,{code:u.code},null,8,[`code`])],64)}var je=u(Oe,[[`render`,Ae]]),Me={data(){return{value1:null,value2:null,value3:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Ne={class:`card flex flex-col items-center gap-4`};function Pe(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[3]||=[n(`p`,null,[r(`MultiSelect provides `),n(`i`,null,`small`),r(` and `),n(`i`,null,`large`),r(` sizes as alternatives to the base.`)],-1)]]),_:1},16),n(`div`,Ne,[l(C,{modelValue:u.value1,"onUpdate:modelValue":i[0]||=e=>u.value1=e,options:u.cities,optionLabel:`name`,maxSelectedLabels:3,class:`w-full md:w-80`,size:`small`,placeholder:`Small`},null,8,[`modelValue`,`options`]),l(C,{modelValue:u.value2,"onUpdate:modelValue":i[1]||=e=>u.value2=e,options:u.cities,optionLabel:`name`,maxSelectedLabels:3,class:`w-full md:w-80`,placeholder:`Normal`},null,8,[`modelValue`,`options`]),l(C,{modelValue:u.value3,"onUpdate:modelValue":i[2]||=e=>u.value3=e,options:u.cities,optionLabel:`name`,maxSelectedLabels:3,class:`w-full md:w-80`,size:`large`,placeholder:`Large`},null,8,[`modelValue`,`options`])]),l(S,{code:u.code},null,8,[`code`])],64)}var Fe=u(Me,[[`render`,Pe]]),Ie={data(){return{code:{basic:`
import MultiSelect from '@wawjs/vue-prime/multiselect';
`}}}};function Le(e,n,r,i,s,c){return m(),t(o,null,[l(b,p(a(e.$attrs)),null,16),l(S,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Re=u(Ie,[[`render`,Le]]),ze={data(){return{selectedCities1:[],selectedCities2:[],cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},Be={class:`card flex flex-wrap justify-center gap-4`};function Ve(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[2]||=[n(`p`,null,[r(`Invalid state is displayed using the `),n(`i`,null,`invalid`),r(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),n(`div`,Be,[l(C,{modelValue:u.selectedCities1,"onUpdate:modelValue":i[0]||=e=>u.selectedCities1=e,options:u.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,invalid:u.selectedCities1?.length===0,class:`w-full md:w-80`},null,8,[`modelValue`,`options`,`invalid`]),l(C,{modelValue:u.selectedCities2,"onUpdate:modelValue":i[1]||=e=>u.selectedCities2=e,options:u.cities,optionLabel:`name`,filter:``,placeholder:`Select Cities`,maxSelectedLabels:3,invalid:u.selectedCities2?.length===0,class:`w-full md:w-80`,variant:`filled`},null,8,[`modelValue`,`options`,`invalid`])]),l(S,{code:u.code},null,8,[`code`])],64)}var He=u(ze,[[`render`,Ve]]),Ue={data(){return{code:{basic:`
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
`}}}},We={class:`card flex justify-center`};function Ge(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[...i[0]||=[n(`p`,null,[r(`Loading state can be used `),n(`i`,null,`loading`),r(` property.`)],-1)]]),_:1},16),n(`div`,We,[l(C,{placeholder:`Loading...`,loading:``,class:`w-full md:w-80`})]),l(S,{code:u.code},null,8,[`code`])],64)}var Ke=u(Ue,[[`render`,Ge]]),qe={data(){return{selectedCountries:null,countries:[{name:`Australia`,code:`AU`},{name:`Brazil`,code:`BR`},{name:`China`,code:`CN`},{name:`Egypt`,code:`EG`},{name:`France`,code:`FR`},{name:`Germany`,code:`DE`},{name:`India`,code:`IN`},{name:`Japan`,code:`JP`},{name:`Spain`,code:`ES`},{name:`United States`,code:`US`}],code:{basic:`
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
`}}}},Je={class:`card flex justify-center`},Ye={class:`flex items-center`},Xe=[`alt`],Ze={class:`p-3 flex justify-between`};function Qe(r,s,c,u,d,f){return m(),t(o,null,[l(b,p(a(r.$attrs)),{default:v(()=>[...s[1]||=[n(`p`,null,`MultiSelect offers multiple slots for customization through templating.`,-1)]]),_:1},16),n(`div`,Je,[l(C,{modelValue:d.selectedCountries,"onUpdate:modelValue":s[0]||=e=>d.selectedCountries=e,options:d.countries,optionLabel:`name`,filter:``,placeholder:`Select Countries`,display:`chip`,class:`w-full md:w-80`},{option:v(t=>[n(`div`,Ye,[n(`img`,{alt:t.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Xe),n(`div`,null,i(t.option.name),1)])]),dropdownicon:v(()=>[...s[2]||=[n(`i`,{class:`pi pi-map`},null,-1)]]),filtericon:v(()=>[...s[3]||=[n(`i`,{class:`pi pi-map-marker`},null,-1)]]),header:v(()=>[...s[4]||=[n(`div`,{class:`font-medium px-3 py-2`},`Available Countries`,-1)]]),footer:v(()=>[n(`div`,Ze,[l(_,{label:`Add New`,severity:`secondary`,variant:`text`,size:`small`,icon:`pi pi-plus`}),l(_,{label:`Remove All`,severity:`danger`,variant:`text`,size:`small`,icon:`pi pi-times`})])]),_:1},8,[`modelValue`,`options`])]),l(S,{code:d.code},null,8,[`code`])],64)}var $e=u(qe,[[`render`,Qe]]),et={data(){return{selectedItems:null,selectAll:!1,items:Array.from({length:1e5},(e,t)=>({label:`Item #${t}`,value:t})),code:{basic:`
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
`}}},methods:{onSelectAllChange(e){this.selectedItems=e.checked?this.items.map(e=>e.value):[],this.selectAll=e.checked},onChange(e){this.selectAll=e.value.length===this.items.length}}},tt={class:`card flex justify-center`};function nt(e,i,s,c,u,d){return m(),t(o,null,[l(b,p(a(e.$attrs)),{default:v(()=>[n(`p`,null,[i[4]||=r(` VirtualScroller is used to render a long list of options efficiently like 100K records in this demo. The configuration is done with `,-1),i[5]||=n(`i`,null,`virtualScrollerOptions`,-1),i[6]||=r(` property, refer to the `,-1),f(g,{to:`/virtualscroller`},{default:v(()=>[...i[3]||=[r(`VirtualScroller`,-1)]]),_:1}),i[7]||=r(` for more information about the available options as it is used internally by MultiSelect. `,-1)])]),_:1},16),n(`div`,tt,[l(C,{modelValue:u.selectedItems,"onUpdate:modelValue":i[0]||=e=>u.selectedItems=e,options:u.items,maxSelectedLabels:3,selectAll:u.selectAll,onSelectallChange:i[1]||=e=>d.onSelectAllChange(e),onChange:i[2]||=e=>d.onChange(e),optionLabel:`label`,optionValue:`value`,virtualScrollerOptions:{itemSize:44},filter:``,placeholder:`Select Item`,class:`w-full md:w-80`},null,8,[`modelValue`,`options`,`selectAll`])]),l(S,{code:u.code},null,8,[`code`])],64)}var rt=u(et,[[`render`,nt]]),it={data(){return{selectedCities:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],docs:[{data:P(`MultiSelect`),key:`MultiSelect`}]}}},at={class:`flex items-center`},ot=[`alt`];function st(t,r,a,o,c,u){return m(),s(F,{docs:c.docs},{default:v(()=>[l(C,{modelValue:c.selectedCities,"onUpdate:modelValue":r[0]||=e=>c.selectedCities=e,options:c.groupedCities,optionLabel:`label`,filter:``,optionGroupLabel:`label`,optionGroupChildren:`items`,display:`chip`,showClear:``,placeholder:`Select Cities`,class:`w-full md:w-80`},{optiongroup:v(t=>[n(`div`,at,[n(`img`,{alt:t.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:e(`flag flag-${t.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,ot),n(`div`,null,i(t.option.label),1)])]),_:1},8,[`modelValue`,`options`])]),_:1},8,[`docs`])}var ct=u(it,[[`render`,st]]),lt={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ct},{id:`pt.doc.multiselect`,label:`MultiSelect PT Options`,component:A,data:P(`MultiSelect`)}]}}},ut={class:`doc-main`};function dt(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,ut,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`MultiSelect Pass Through`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var ft=u(lt,[[`render`,dt]]),$={};function pt(e,t){return m(),s(b,p(a(e.$attrs)),{default:v(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var mt=u($,[[`render`,pt]]),ht={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:A,data:M(`MultiSelect`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:A,data:N(`MultiSelect`)},{id:`theming.preset`,label:`Built-in Presets`,component:I,data:`multiselect`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:mt}]}]}}},gt={class:`doc-main`};function _t(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,gt,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`MultiSelect Theming`)],-1),l(y,{docs:s.docs},null,8,[`docs`])]),l(x,{docs:s.docs},null,8,[`docs`])],64)}var vt=u(ht,[[`render`,_t]]),yt={data(){return{docs:[{id:`import`,label:`Import`,component:Re},{id:`basic`,label:`Basic`,component:U},{id:`forms`,label:`Forms`,component:xe},{id:`chips`,label:`Chips`,component:Z},{id:`group`,label:`Group`,component:De},{id:`template`,label:`Template`,component:$e},{id:`filter`,label:`Filter`,component:fe},{id:`clearicon`,label:`Clear Icon`,component:q},{id:`loadingstate`,label:`Loading State`,component:Ke},{id:`virtualscroll`,label:`VirtualScroll`,component:rt},{id:`filled`,label:`Filled`,component:ce},{id:`floatlabel`,label:`Float Label`,component:ge},{id:`iftalabel`,label:`Ifta Label`,component:je},{id:`sizes`,label:`Sizes`,component:Fe},{id:`invalid`,label:`Invalid`,component:He},{id:`disabled`,label:`Disabled`,component:ie},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:ft,themingDoc:vt}}};function bt(e,t,n,r,i,a){return m(),s(j,{title:`Vue MultiSelect Component`,header:`MultiSelect`,description:`MultiSelect is used to select multiple items from a collection.`,componentDocs:i.docs,apiDocs:[`MultiSelect`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var xt=u(yt,[[`render`,bt]]);export{xt as default};