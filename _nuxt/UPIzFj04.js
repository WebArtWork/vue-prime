import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./CkXDgl9C.js";import{t as g}from"./DwgFFX--.js";import{t as _}from"./DLrsjsQm.js";import{t as v}from"./aWtJLJ76.js";import{t as y}from"./3ov5PR6A.js";import{t as b}from"./DZuPBnNS.js";import{t as x}from"./BDNMzG2s.js";import{s as S,t as C}from"#entry";import{n as w,r as T,t as E}from"./YJ0vMrr-.js";import{n as D,t as O}from"./UnDkH7mC.js";import{t as k}from"./DL-XYGXz.js";import{n as A,r as j,t as M}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as ne}from"./TVEjftwL.js";import{c as N,d as P,f as F,n as I,p as L}from"./BGOawyKp.js";var R={data(){return{code:{basic:`
<label for="ac1">;Username</label>
<AutoComplete inputId="ac1" />

<span id="ac2">Email</span>
<AutoComplete aria-labelledby="ac2" />

<AutoComplete aria-label="City" />
`}}}};function z(e,t,n,o,c,l){let f=k,m=T;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` Value to describe the component can either be provided via `),u(`i`,null,`label`),d(` tag combined with `),u(`i`,null,`inputId`),d(` prop or using `),u(`i`,null,`aria-labelledby`),d(`, `),u(`i`,null,`aria-label`),d(` props. The input element has `),u(`i`,null,`combobox`),d(` role in addition to `),u(`i`,null,`aria-autocomplete`),d(`, `),u(`i`,null,`aria-haspopup`),d(` and `),u(`i`,null,`aria-expanded`),d(` attributes. The relation between the input and the popup is created with `),u(`i`,null,`aria-controls`),d(` and `),u(`i`,null,`aria-activedescendant`),d(` attribute is used to instruct screen reader which option to read during keyboard navigation within the popup list. `)],-1),t[2]||=u(`p`,null,[d(`In multiple mode, chip list uses `),u(`i`,null,`listbox`),d(` role with `),u(`i`,null,`aria-orientation`),d(` set to horizontal whereas each chip has the `),u(`i`,null,`option`),d(` role with `),u(`i`,null,`aria-label`),d(` set to the label of the chip.`)],-1),t[3]||=u(`p`,null,[d(` The popup list has an id that refers to the `),u(`i`,null,`aria-controls`),d(` attribute of the input element and uses `),u(`i`,null,`listbox`),d(` as the role. Each list item has `),u(`i`,null,`option`),d(` role and an id to match the `),u(`i`,null,`aria-activedescendant`),d(` of the input element. `)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[4]||=u(`h3`,null,`Closed State Keyboard Support`,-1),t[5]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the autocomplete element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`any printable character`)]),u(`td`,null,`Opens the popup and moves focus to the first option.`)])])])],-1),t[6]||=u(`h3`,null,`Popup Keyboard Support`,-1),t[7]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the next focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the previous focusable element in the popup. If there is none, the focusable option is selected and the overlay is closed then moves focus to next element in page.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the autocomplete element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the autocomplete element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`escape`)]),u(`td`,null,`Closes the popup, then moves focus to the autocomplete element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option, if there is none then visual focus does not change.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`alt`),d(` + `),u(`i`,null,`up arrow`)]),u(`td`,null,`Selects the focused option and closes the popup, then moves focus to the autocomplete element.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character left.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`Removes the visual focus from the current option and moves input cursor to one character right.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves input cursor at the end, if not then moves focus to the first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves input cursor at the beginning, if not then moves focus to the last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageUp`)]),u(`td`,null,`Jumps visual focus to first option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`pageDown`)]),u(`td`,null,`Jumps visual focus to last option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next option and toggles the selection state.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous option and toggles the selection state.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`shift`),d(` + `),u(`i`,null,`space`)]),u(`td`,null,`Selects the items between the most recently selected option and the focused option.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`shift`),d(` + `),u(`i`,null,`home`)]),u(`td`,null,`Selects the focused options and all the options up to the first one.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`control`),d(` + `),u(`i`,null,`shift`),d(` + `),u(`i`,null,`end`)]),u(`td`,null,`Selects the focused options and all the options down to the last one.`)])])])],-1),t[8]||=u(`h3`,null,`Chips Input Keyboard Support`,-1),t[9]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`backspace`)]),u(`td`,null,`Deletes the previous chip if the input field is empty.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Moves focus to the previous chip if available and input field is empty.`)])])])],-1),t[10]||=u(`h3`,null,`Chip Keyboard Support`,-1),t[11]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Moves focus to the previous chip if available.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`Moves focus to the next chip, if there is none then input field receives the focus.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`backspace`)]),u(`td`,null,`Deletes the chips and adds focus to the input field.`)])])])],-1)]),_:1},16)}var B=x(R,[[`render`,z]]),V={data(){return{value:``,items:[],code:{basic:`
<AutoComplete v-model="value" :suggestions="items" @complete="search" />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" :suggestions="items" @complete="search" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: '',
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" :suggestions="items" @complete="search" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},H={class:`card flex justify-center`};function U(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`AutoComplete is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding. In addition, `),u(`i`,null,`suggestions`),d(` property and a `),u(`i`,null,`complete`),d(` method are required to query the results.`)],-1)]]),_:1},16),u(`div`,H,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,suggestions:s.items,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code},null,8,[`code`])],64)}var W=x(V,[[`render`,U]]),G={data(){return{value:``,items:[],code:{basic:`
<AutoComplete v-model="value" showClear :suggestions="items" @complete="search" inputClass="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" showClear :suggestions="items" @complete="search" inputClass="w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: '',
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" showClear :suggestions="items" @complete="search" inputClass="w-56" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},K={class:`card flex justify-center`};function q(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`showClear`),d(` is enabled, a clear icon is added to reset the AutoComplete.`)],-1)]]),_:1},16),u(`div`,K,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,showClear:``,suggestions:s.items,onComplete:m.search,inputClass:`w-56`},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code},null,8,[`code`])],64)}var J=x(G,[[`render`,q]]),Y={data(){return{code:{basic:`
<AutoComplete disabled placeholder="Disabled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete disabled placeholder="Disabled" />
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete disabled placeholder="Disabled" />
    </div>
</template>

<script setup>

<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},X={class:`card flex justify-center`};function Z(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,X,[p(g,{disabled:``,placeholder:`Disabled`})]),p(v,{code:s.code},null,8,[`code`])],64)}var re=x(Y,[[`render`,Z]]),ie={data(){return{value:``,items:[],code:{basic:`
<AutoComplete v-model="value" dropdown :suggestions="items" @complete="search" />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" dropdown :suggestions="items" @complete="search" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: '',
            items: []
        };
    },
    methods: {
        search(event) {
            let _items = [...Array(10).keys()];

            this.items = event.query ? [...Array(10).keys()].map((item) => event.query + '-' + item) : _items;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" dropdown :suggestions="items" @complete="search" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
const items = ref([]);

const search = (event) => {
    let _items = [...Array(10).keys()];

    items.value = event.query ? [...Array(10).keys()].map((item) => event.query + '-' + item) : _items;
}
<\/script>
`}}},methods:{search(e){let t=[...Array(10).keys()];this.items=e.query?[...Array(10).keys()].map(t=>e.query+`-`+t):t}}},ae={class:`card flex justify-center`};function oe(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` Enabling `),u(`i`,null,`dropdown`),d(` property displays a button next to the input field where click behavior of the button is defined using `),u(`i`,null,`dropdownMode`),d(` property that takes `),u(`strong`,null,`blank`),d(` or `),u(`strong`,null,`current`),d(` as possible values. `),u(`i`,null,`blank`),d(` is the default mode to send a query with an empty string whereas `),u(`i`,null,`current`),d(` setting sends a query with the current value of the input. `)],-1)]]),_:1},16),u(`div`,ae,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,dropdown:``,suggestions:s.items,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code},null,8,[`code`])],64)}var se=x(ie,[[`render`,oe]]),ce={data(){return{value:``,items:[],code:{basic:`
<AutoComplete v-model="value" :suggestions="items" @complete="search" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" :suggestions="items" @complete="search" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: '',
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="value" :suggestions="items" @complete="search" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},le={class:`card flex justify-center`};function ue(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Specify the `),u(`i`,null,`variant`),d(` property as `),u(`i`,null,`filled`),d(` to display the component with a higher visual emphasis than the default `),u(`i`,null,`outlined`),d(` style.`)],-1)]]),_:1},16),u(`div`,le,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,suggestions:s.items,onComplete:m.search,variant:`filled`},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code},null,8,[`code`])],64)}var de=x(ce,[[`render`,ue]]),fe={data(){return{value1:``,value2:``,value3:``,items:[],code:{basic:`
<FloatLabel>
    <AutoComplete v-model="value1" inputId="over_label" :suggestions="items" @complete="search" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <AutoComplete v-model="value2" inputId="in_label" :suggestions="items" @complete="search" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <AutoComplete v-model="value3" inputId="on_label" :suggestions="items" @complete="search" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <AutoComplete v-model="value1" inputId="over_label" :suggestions="items" @complete="search" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <AutoComplete v-model="value2" inputId="in_label" :suggestions="items" @complete="search" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <AutoComplete v-model="value3" inputId="on_label" :suggestions="items" @complete="search" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: '',
            value2: '',
            value3: '',
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <AutoComplete v-model="value1" inputId="over_label" :suggestions="items" @complete="search" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <AutoComplete v-model="value2" inputId="in_label" :suggestions="items" @complete="search" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <AutoComplete v-model="value3" inputId="on_label" :suggestions="items" @complete="search" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref('');
const value2 = ref('');
const value3 = ref('');
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},pe={class:`card flex flex-wrap justify-center items-end gap-4`};function me(e,t,a,o,s,m){let h=S,g=T,y=_,b=v,x=k;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[4]||=d(`A floating label appears on top of the input field when focused. Visit `,-1),p(h,{to:`/floatlabel`},{default:r(()=>[...t[3]||=[d(`FloatLabel`,-1)]]),_:1}),t[5]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,pe,[p(b,null,{default:r(()=>[p(y,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,inputId:`over_label`,suggestions:s.items,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`]),t[6]||=u(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),p(b,{variant:`in`},{default:r(()=>[p(y,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,inputId:`in_label`,suggestions:s.items,onComplete:m.search,variant:`filled`},null,8,[`modelValue`,`suggestions`,`onComplete`]),t[7]||=u(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),p(b,{variant:`on`},{default:r(()=>[p(y,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,inputId:`on_label`,suggestions:s.items,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`]),t[8]||=u(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),p(x,{code:s.code},null,8,[`code`])],64)}var he=x(fe,[[`render`,me]]),ge={data(){return{value:``,items:[],code:{basic:`
<AutoComplete v-model="value" :suggestions="items" fluid @complete="search" />
`,options:`
<template>
    <div class="card">
        <AutoComplete v-model="value" :suggestions="items" fluid @complete="search" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: '',
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <AutoComplete v-model="value" :suggestions="items" fluid @complete="search" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},_e={class:`card`};function ve(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`The `),u(`i`,null,`fluid`),d(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),u(`div`,_e,[p(g,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,suggestions:s.items,fluid:``,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code},null,8,[`code`])],64)}var ye=x(ge,[[`render`,ve]]),Q={getData(){return[{name:`Afghanistan`,code:`AF`},{name:`Albania`,code:`AL`},{name:`Algeria`,code:`DZ`},{name:`American Samoa`,code:`AS`},{name:`Andorra`,code:`AD`},{name:`Angola`,code:`AO`},{name:`Anguilla`,code:`AI`},{name:`Antarctica`,code:`AQ`},{name:`Antigua and Barbuda`,code:`AG`},{name:`Argentina`,code:`AR`},{name:`Armenia`,code:`AM`},{name:`Aruba`,code:`AW`},{name:`Australia`,code:`AU`},{name:`Austria`,code:`AT`},{name:`Azerbaijan`,code:`AZ`},{name:`Bahamas`,code:`BS`},{name:`Bahrain`,code:`BH`},{name:`Bangladesh`,code:`BD`},{name:`Barbados`,code:`BB`},{name:`Belarus`,code:`BY`},{name:`Belgium`,code:`BE`},{name:`Belize`,code:`BZ`},{name:`Benin`,code:`BJ`},{name:`Bermuda`,code:`BM`},{name:`Bhutan`,code:`BT`},{name:`Bolivia`,code:`BO`},{name:`Bosnia and Herzegovina`,code:`BA`},{name:`Botswana`,code:`BW`},{name:`Bouvet Island`,code:`BV`},{name:`Brazil`,code:`BR`},{name:`British Indian Ocean Territory`,code:`IO`},{name:`Brunei Darussalam`,code:`BN`},{name:`Bulgaria`,code:`BG`},{name:`Burkina Faso`,code:`BF`},{name:`Burundi`,code:`BI`},{name:`Cambodia`,code:`KH`},{name:`Cameroon`,code:`CM`},{name:`Canada`,code:`CA`},{name:`Cape Verde`,code:`CV`},{name:`Cayman Islands`,code:`KY`},{name:`Central African Republic`,code:`CF`},{name:`Chad`,code:`TD`},{name:`Chile`,code:`CL`},{name:`China`,code:`CN`},{name:`Christmas Island`,code:`CX`},{name:`Cocos (Keeling) Islands`,code:`CC`},{name:`Colombia`,code:`CO`},{name:`Comoros`,code:`KM`},{name:`Congo`,code:`CG`},{name:`Congo, The Democratic Republic of the`,code:`CD`},{name:`Cook Islands`,code:`CK`},{name:`Costa Rica`,code:`CR`},{name:`Cote D"Ivoire`,code:`CI`},{name:`Croatia`,code:`HR`},{name:`Cuba`,code:`CU`},{name:`Cyprus`,code:`CY`},{name:`Czech Republic`,code:`CZ`},{name:`Denmark`,code:`DK`},{name:`Djibouti`,code:`DJ`},{name:`Dominica`,code:`DM`},{name:`Dominican Republic`,code:`DO`},{name:`Ecuador`,code:`EC`},{name:`Egypt`,code:`EG`},{name:`El Salvador`,code:`SV`},{name:`Equatorial Guinea`,code:`GQ`},{name:`Eritrea`,code:`ER`},{name:`Estonia`,code:`EE`},{name:`Ethiopia`,code:`ET`},{name:`Falkland Islands (Malvinas)`,code:`FK`},{name:`Faroe Islands`,code:`FO`},{name:`Fiji`,code:`FJ`},{name:`Finland`,code:`FI`},{name:`France`,code:`FR`},{name:`French Guiana`,code:`GF`},{name:`French Polynesia`,code:`PF`},{name:`French Southern Territories`,code:`TF`},{name:`Gabon`,code:`GA`},{name:`Gambia`,code:`GM`},{name:`Georgia`,code:`GE`},{name:`Germany`,code:`DE`},{name:`Ghana`,code:`GH`},{name:`Gibraltar`,code:`GI`},{name:`Greece`,code:`GR`},{name:`Greenland`,code:`GL`},{name:`Grenada`,code:`GD`},{name:`Guadeloupe`,code:`GP`},{name:`Guam`,code:`GU`},{name:`Guatemala`,code:`GT`},{name:`Guernsey`,code:`GG`},{name:`Guinea`,code:`GN`},{name:`Guinea-Bissau`,code:`GW`},{name:`Guyana`,code:`GY`},{name:`Haiti`,code:`HT`},{name:`Heard Island and Mcdonald Islands`,code:`HM`},{name:`Holy See (Vatican City State)`,code:`VA`},{name:`Honduras`,code:`HN`},{name:`Hong Kong`,code:`HK`},{name:`Hungary`,code:`HU`},{name:`Iceland`,code:`IS`},{name:`India`,code:`IN`},{name:`Indonesia`,code:`ID`},{name:`Iran, Islamic Republic Of`,code:`IR`},{name:`Iraq`,code:`IQ`},{name:`Ireland`,code:`IE`},{name:`Isle of Man`,code:`IM`},{name:`Israel`,code:`IL`},{name:`Italy`,code:`IT`},{name:`Jamaica`,code:`JM`},{name:`Japan`,code:`JP`},{name:`Jersey`,code:`JE`},{name:`Jordan`,code:`JO`},{name:`Kazakhstan`,code:`KZ`},{name:`Kenya`,code:`KE`},{name:`Kiribati`,code:`KI`},{name:`Korea, Democratic People"S Republic of`,code:`KP`},{name:`Korea, Republic of`,code:`KR`},{name:`Kuwait`,code:`KW`},{name:`Kyrgyzstan`,code:`KG`},{name:`Lao People"S Democratic Republic`,code:`LA`},{name:`Latvia`,code:`LV`},{name:`Lebanon`,code:`LB`},{name:`Lesotho`,code:`LS`},{name:`Liberia`,code:`LR`},{name:`Libyan Arab Jamahiriya`,code:`LY`},{name:`Liechtenstein`,code:`LI`},{name:`Lithuania`,code:`LT`},{name:`Luxembourg`,code:`LU`},{name:`Macao`,code:`MO`},{name:`Macedonia, The Former Yugoslav Republic of`,code:`MK`},{name:`Madagascar`,code:`MG`},{name:`Malawi`,code:`MW`},{name:`Malaysia`,code:`MY`},{name:`Maldives`,code:`MV`},{name:`Mali`,code:`ML`},{name:`Malta`,code:`MT`},{name:`Marshall Islands`,code:`MH`},{name:`Martinique`,code:`MQ`},{name:`Mauritania`,code:`MR`},{name:`Mauritius`,code:`MU`},{name:`Mayotte`,code:`YT`},{name:`Mexico`,code:`MX`},{name:`Micronesia, Federated States of`,code:`FM`},{name:`Moldova, Republic of`,code:`MD`},{name:`Monaco`,code:`MC`},{name:`Mongolia`,code:`MN`},{name:`Montserrat`,code:`MS`},{name:`Morocco`,code:`MA`},{name:`Mozambique`,code:`MZ`},{name:`Myanmar`,code:`MM`},{name:`Namibia`,code:`NA`},{name:`Nauru`,code:`NR`},{name:`Nepal`,code:`NP`},{name:`Netherlands`,code:`NL`},{name:`Netherlands Antilles`,code:`AN`},{name:`New Caledonia`,code:`NC`},{name:`New Zealand`,code:`NZ`},{name:`Nicaragua`,code:`NI`},{name:`Niger`,code:`NE`},{name:`Nigeria`,code:`NG`},{name:`Niue`,code:`NU`},{name:`Norfolk Island`,code:`NF`},{name:`Northern Mariana Islands`,code:`MP`},{name:`Norway`,code:`NO`},{name:`Oman`,code:`OM`},{name:`Pakistan`,code:`PK`},{name:`Palau`,code:`PW`},{name:`Palestinian Territory, Occupied`,code:`PS`},{name:`Panama`,code:`PA`},{name:`Papua New Guinea`,code:`PG`},{name:`Paraguay`,code:`PY`},{name:`Peru`,code:`PE`},{name:`Philippines`,code:`PH`},{name:`Pitcairn`,code:`PN`},{name:`Poland`,code:`PL`},{name:`Portugal`,code:`PT`},{name:`Puerto Rico`,code:`PR`},{name:`Qatar`,code:`QA`},{name:`Reunion`,code:`RE`},{name:`Romania`,code:`RO`},{name:`Russian Federation`,code:`RU`},{name:`RWANDA`,code:`RW`},{name:`Saint Helena`,code:`SH`},{name:`Saint Kitts and Nevis`,code:`KN`},{name:`Saint Lucia`,code:`LC`},{name:`Saint Pierre and Miquelon`,code:`PM`},{name:`Saint Vincent and the Grenadines`,code:`VC`},{name:`Samoa`,code:`WS`},{name:`San Marino`,code:`SM`},{name:`Sao Tome and Principe`,code:`ST`},{name:`Saudi Arabia`,code:`SA`},{name:`Senegal`,code:`SN`},{name:`Serbia and Montenegro`,code:`CS`},{name:`Seychelles`,code:`SC`},{name:`Sierra Leone`,code:`SL`},{name:`Singapore`,code:`SG`},{name:`Slovakia`,code:`SK`},{name:`Slovenia`,code:`SI`},{name:`Solomon Islands`,code:`SB`},{name:`Somalia`,code:`SO`},{name:`South Africa`,code:`ZA`},{name:`South Georgia and the South Sandwich Islands`,code:`GS`},{name:`Spain`,code:`ES`},{name:`Sri Lanka`,code:`LK`},{name:`Sudan`,code:`SD`},{name:`Suriname`,code:`SR`},{name:`Svalbard and Jan Mayen`,code:`SJ`},{name:`Swaziland`,code:`SZ`},{name:`Sweden`,code:`SE`},{name:`Switzerland`,code:`CH`},{name:`Syrian Arab Republic`,code:`SY`},{name:`Taiwan, Province of China`,code:`TW`},{name:`Tajikistan`,code:`TJ`},{name:`Tanzania, United Republic of`,code:`TZ`},{name:`Thailand`,code:`TH`},{name:`Timor-Leste`,code:`TL`},{name:`Togo`,code:`TG`},{name:`Tokelau`,code:`TK`},{name:`Tonga`,code:`TO`},{name:`Trinidad and Tobago`,code:`TT`},{name:`Tunisia`,code:`TN`},{name:`Turkey`,code:`TR`},{name:`Turkmenistan`,code:`TM`},{name:`Turks and Caicos Islands`,code:`TC`},{name:`Tuvalu`,code:`TV`},{name:`Uganda`,code:`UG`},{name:`Ukraine`,code:`UA`},{name:`United Arab Emirates`,code:`AE`},{name:`United Kingdom`,code:`GB`},{name:`United States`,code:`US`},{name:`United States Minor Outlying Islands`,code:`UM`},{name:`Uruguay`,code:`UY`},{name:`Uzbekistan`,code:`UZ`},{name:`Vanuatu`,code:`VU`},{name:`Venezuela`,code:`VE`},{name:`Viet Nam`,code:`VN`},{name:`Virgin Islands, British`,code:`VG`},{name:`Virgin Islands, U.S.`,code:`VI`},{name:`Wallis and Futuna`,code:`WF`},{name:`Western Sahara`,code:`EH`},{name:`Yemen`,code:`YE`},{name:`Zambia`,code:`ZM`},{name:`Zimbabwe`,code:`ZW`}]},getCountries(){return Promise.resolve(this.getData())}},be={data(){return{countries:null,selectedCountry:null,filteredCountries:null,code:{basic:`
<AutoComplete v-model="selectedCountry" forceSelection optionLabel="name" :suggestions="filteredCountries" @complete="search" />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCountry" forceSelection optionLabel="name" :suggestions="filteredCountries" @complete="search" />
    </div>
</template>

<script>
import { CountryService } from '@/service/CountryService';

export default {
    data() {
        return {
            countries: null,
            selectedCountry: null,
            filteredCountries: null
        };
    },
    mounted() {
        CountryService.getCountries().then((data) => (this.countries = data));
    },
    methods: {
        search(event) {
            setTimeout(() => {
                if (!event.query.trim().length) {
                    this.filteredCountries = [...this.countries];
                } else {
                    this.filteredCountries = this.countries.filter((country) => {
                        return country.name.toLowerCase().startsWith(event.query.toLowerCase());
                    });
                }
            }, 250);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCountry" forceSelection optionLabel="name" :suggestions="filteredCountries" @complete="search" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { CountryService } from "@/service/CountryService";

onMounted(() => {
    CountryService.getCountries().then((data) => (countries.value = data));
});

const countries = ref();
const selectedCountry = ref();
const filteredCountries = ref();


const search = (event) => {
    setTimeout(() => {
        if (!event.query.trim().length) {
            filteredCountries.value = [...countries.value];
        } else {
            filteredCountries.value = countries.value.filter((country) => {
                return country.name.toLowerCase().startsWith(event.query.toLowerCase());
            });
        }
    }, 250);
}
<\/script>
`}}},mounted(){Q.getCountries().then(e=>this.countries=e)},methods:{search(e){setTimeout(()=>{this.filteredCountries=e.query.trim().length?this.countries.filter(t=>t.name.toLowerCase().startsWith(e.query.toLowerCase())):[...this.countries]},250)}}},xe={class:`card flex justify-center`};function Se(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` ForceSelection mode validates the manual input to check whether it also exists in the suggestions list, if not the input value is cleared to make sure the value passed to the model is always one of the suggestions. Simply enable `),u(`i`,null,`forceSelection`),d(` to enforce that input is always from the suggestion list. `)],-1)]]),_:1},16),u(`div`,xe,[p(g,{modelValue:s.selectedCountry,"onUpdate:modelValue":t[0]||=e=>s.selectedCountry=e,forceSelection:``,optionLabel:`name`,suggestions:s.filteredCountries,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code,service:[`CountryService`]},null,8,[`code`])],64)}var Ce=x(be,[[`render`,Se]]),we={data(){return{initialValues:{country:{name:``}},countries:null,filteredCountries:null,resolver:L(N({country:F([N({name:P().min(1,`Country is required.`)}),I().refine(e=>!1,{message:`Country is required.`})])})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4 w-full md:w-56">
    <div class="flex flex-col gap-1">
        <AutoComplete name="country.name" optionLabel="name" :suggestions="filteredCountries" @complete="search" fluid />
        <Message v-if="$form.country?.name?.invalid" severity="error" size="small" variant="simple">{{ $form.country.name.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4 w-full md:w-56">
            <div class="flex flex-col gap-1">
                <AutoComplete name="country.name" optionLabel="name" :suggestions="filteredCountries" @complete="search" fluid />
                <Message v-if="$form.country?.name?.invalid" severity="error" size="small" variant="simple">{{ $form.country.name.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
        <Toast />
    </div>
</template>

<script>
import { CountryService } from '@/service/CountryService';
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { z } from 'zod';

export default {
    data() {
        return {
            initialValues: {
                country: { name: '' }
            },
            countries: null,
            filteredCountries: null,
            resolver: zodResolver(
                z.object({
                    country: z.union([
                        z.object({
                            name: z.string().min(1, 'Country is required.')
                        }),
                        z.any().refine((val) => false, { message: 'Country is required.' })
                    ])
                })
            )
        }
    },
    mounted() {
        CountryService.getCountries().then((data) => (this.countries = data));
    },
    methods: {
        search(event) {
            setTimeout(() => {
                if (!event.query.trim().length) {
                    this.filteredCountries = [...this.countries];
                } else {
                    this.filteredCountries = this.countries.filter((country) => {
                        return country.name.toLowerCase().startsWith(event.query.toLowerCase());
                    });
                }
            }, 250);
        },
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4 w-full md:w-56">
            <div class="flex flex-col gap-1">
                <AutoComplete name="country.name" optionLabel="name" :suggestions="filteredCountries" @complete="search" fluid />
                <Message v-if="$form.country?.name?.invalid" severity="error" size="small" variant="simple">{{ $form.country.name.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
        <Toast />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { useToast } from "@wawjs/vue-prime/usetoast";
import { z } from 'zod';
import { CountryService } from "@/service/CountryService";

onMounted(() => {
    CountryService.getCountries().then((data) => (countries.value = data));
});

const initialValues = ref({
    country: { name: '' }
});
const resolver = ref(zodResolver(
    z.object({
        country: z.union([
            z.object({
                name: z.string().min(1, 'Country is required.')
            }),
            z.any().refine((val) => false, { message: 'Country is required.' })
        ])
    })
));
const countries = ref();
const selectedCountry = ref();
const filteredCountries = ref();
const toast = useToast();

const search = (event) => {
    setTimeout(() => {
        if (!event.query.trim().length) {
            filteredCountries.value = [...countries.value];
        } else {
            filteredCountries.value = countries.value.filter((country) => {
                return country.name.toLowerCase().startsWith(event.query.toLowerCase());
            });
        }
    }, 250);
};

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},mounted(){Q.getCountries().then(e=>this.countries=e)},methods:{search(e){setTimeout(()=>{this.filteredCountries=e.query.trim().length?this.countries.filter(t=>t.name.toLowerCase().startsWith(e.query.toLowerCase())):[...this.countries]},250)},onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Te={class:`card flex justify-center`},Ee={class:`flex flex-col gap-1`};function De(t,s,h,g,v,y){let x=m,S=T,w=_,E=b,D=C,O=ne,A=k;return i(),c(l,null,[p(S,n(f(t.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`AutoComplete integrates seamlessly with the `,-1),p(x,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,Te,[p(O,{resolver:v.resolver,initialValues:v.initialValues,onSubmit:y.onFormSubmit,class:`flex justify-center flex-col gap-4 w-full md:w-56`},{default:r(t=>[u(`div`,Ee,[p(w,{name:`country.name`,optionLabel:`name`,suggestions:v.filteredCountries,onComplete:y.search,fluid:``},null,8,[`suggestions`,`onComplete`]),t.country?.name?.invalid?(i(),a(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.country.name.error?.message),1)]),_:2},1024)):o(``,!0)]),p(D,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(A,{code:v.code,service:[`CountryService`],dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Oe=x(we,[[`render`,De]]),ke={data(){return{selectedCity:null,filteredCities:null,groupedCities:[{label:`Germany`,code:`DE`,items:[{label:`Berlin`,value:`Berlin`},{label:`Frankfurt`,value:`Frankfurt`},{label:`Hamburg`,value:`Hamburg`},{label:`Munich`,value:`Munich`}]},{label:`USA`,code:`US`,items:[{label:`Chicago`,value:`Chicago`},{label:`Los Angeles`,value:`Los Angeles`},{label:`New York`,value:`New York`},{label:`San Francisco`,value:`San Francisco`}]},{label:`Japan`,code:`JP`,items:[{label:`Kyoto`,value:`Kyoto`},{label:`Osaka`,value:`Osaka`},{label:`Tokyo`,value:`Tokyo`},{label:`Yokohama`,value:`Yokohama`}]}],code:{basic:`
<AutoComplete v-model="selectedCity" :suggestions="filteredCities" @complete="search" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" placeholder="Hint: type 'a'">
    <template #optiongroup="slotProps">
        <div class="flex items-center country-item">
            <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
            <div>{{ slotProps.option.label }}</div>
        </div>
    </template>
</AutoComplete>
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCity" :suggestions="filteredCities" @complete="search" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" placeholder="Hint: type 'a'">
            <template #optiongroup="slotProps">
                <div class="flex items-center country-item">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </AutoComplete>
    </div>
</template>

<script>
import { FilterMatchMode, FilterService } from '@wawjs/vue-prime-core/api';

export default {
    data() {
        return {
            selectedCity: null,
            filteredCities: null,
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
    },
    methods: {
        search(event) {
            let query = event.query;
            let filteredCities = [];

            for (let country of this.groupedCities) {
                let filteredItems = FilterService.filter(country.items, ['label'], query, FilterMatchMode.CONTAINS);

                if (filteredItems && filteredItems.length) {
                    filteredCities.push({ ...country, ...{ items: filteredItems } });
                }
            }

            this.filteredCities = filteredCities;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCity" :suggestions="filteredCities" @complete="search" optionLabel="label" optionGroupLabel="label" optionGroupChildren="items" placeholder="Hint: type 'a'">
            <template #optiongroup="slotProps">
                <div class="flex items-center country-item">
                    <img :alt="slotProps.option.label" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.label }}</div>
                </div>
            </template>
        </AutoComplete>
    </div>
</template>

<script setup>
import { ref } from "vue";
import { FilterMatchMode, FilterService } from '@wawjs/vue-prime-core/api';

const selectedCity = ref();
const filteredCities = ref();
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

const search = (event) => {
    let query = event.query;
    let newFilteredCities = [];

    for (let country of groupedCities.value) {
        let filteredItems = FilterService.filter(country.items, ['label'], query, FilterMatchMode.CONTAINS);
        if (filteredItems && filteredItems.length) {
            newFilteredCities.push({...country, ...{items: filteredItems}});
        }
    }

    filteredCities.value = newFilteredCities;

}
<\/script>
`}}},methods:{search(e){let t=e.query,n=[];for(let e of this.groupedCities){let r=g.filter(e.items,[`label`],t,h.CONTAINS);r&&r.length&&n.push({...e,items:r})}this.filteredCities=n}}},Ae={class:`card flex justify-center`},je={class:`flex items-center country-item`},Me=[`alt`];function Ne(a,o,s,m,h,g){let v=T,y=_,b=k;return i(),c(l,null,[p(v,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,[d(`Option groups are specified with the `),u(`i`,null,`optionGroupLabel`),d(` and `),u(`i`,null,`optionGroupChildren`),d(` properties.`)],-1)]]),_:1},16),u(`div`,Ae,[p(y,{modelValue:h.selectedCity,"onUpdate:modelValue":o[0]||=e=>h.selectedCity=e,suggestions:h.filteredCities,onComplete:g.search,optionLabel:`label`,optionGroupLabel:`label`,optionGroupChildren:`items`,placeholder:`Hint: type 'a'`},{optiongroup:r(n=>[u(`div`,je,[u(`img`,{alt:n.option.label,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,Me),u(`div`,null,e(n.option.label),1)])]),_:1},8,[`modelValue`,`suggestions`,`onComplete`])]),p(b,{code:h.code},null,8,[`code`])],64)}var Pe=x(ke,[[`render`,Ne]]),Fe={data(){return{value:``,items:[],code:{basic:`
<IftaLabel>
    <AutoComplete v-model="value" inputId="ac" :suggestions="items" @complete="search" variant="filled" />
    <label for="ac">Identifier</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <AutoComplete v-model="value" inputId="ac" :suggestions="items" @complete="search" variant="filled" />
            <label for="ac">Identifier</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: '',
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <AutoComplete v-model="value" inputId="ac" :suggestions="items" @complete="search" variant="filled" />
            <label for="ac">Identifier</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref(null);
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},Ie={class:`card flex justify-center`};function Le(e,t,a,o,s,m){let h=S,g=T,v=_,b=y,x=k;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(`IftaLabel is used to create infield top aligned labels. Visit `,-1),p(h,{to:`/iftalabel`},{default:r(()=>[...t[1]||=[d(`IftaLabel`,-1)]]),_:1}),t[3]||=d(` documentation for more information.`,-1)])]),_:1},16),u(`div`,Ie,[p(b,null,{default:r(()=>[p(v,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,inputId:`ac`,suggestions:s.items,onComplete:m.search,variant:`filled`},null,8,[`modelValue`,`suggestions`,`onComplete`]),t[4]||=u(`label`,{for:`ac`},`Identifier`,-1)]),_:1})]),p(x,{code:s.code},null,8,[`code`])],64)}var Re=x(Fe,[[`render`,Le]]),ze={data(){return{code:{basic:`
import AutoComplete from '@wawjs/vue-prime/autocomplete';
`}}}};function Be(e,t,r,a,o,s){let u=T,d=k;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ve=x(ze,[[`render`,Be]]),He={data(){return{value1:``,value2:``,items:[],code:{basic:`
<AutoComplete v-model="value1" :suggestions="items" @complete="search" :invalid="!value1" placeholder="Code" />
<AutoComplete v-model="value2" :suggestions="items" @complete="search" :invalid="!value2" variant="filled" placeholder="Code" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <AutoComplete v-model="value1" :suggestions="items" @complete="search" :invalid="!value1" placeholder="Code" />
        <AutoComplete v-model="value2" :suggestions="items" @complete="search" :invalid="!value2" variant="filled" placeholder="Code" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: '',
                value2: '',
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <AutoComplete v-model="value1" :suggestions="items" @complete="search" :invalid="!value1" placeholder="Code" />
        <AutoComplete v-model="value2" :suggestions="items" @complete="search" :invalid="!value2" variant="filled" placeholder="Code" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref('');
const value2 = ref('');
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},Ue={class:`card flex flex-wrap justify-center gap-4`};function We(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,Ue,[p(g,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,suggestions:s.items,onComplete:m.search,invalid:!s.value1,placeholder:`Code`},null,8,[`modelValue`,`suggestions`,`onComplete`,`invalid`]),p(g,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,suggestions:s.items,onComplete:m.search,invalid:!s.value2,variant:`filled`,placeholder:`Code`},null,8,[`modelValue`,`suggestions`,`onComplete`,`invalid`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Ge=x(He,[[`render`,We]]),Ke={data(){return{value1:null,value2:null,items:[],code:{basic:`
<label for="multiple-ac-1" class="font-bold mb-2 block">With Typeahead</label>
<AutoComplete v-model="value1" inputId="multiple-ac-1" multiple fluid :suggestions="items" @complete="search" />

<label for="multiple-ac-2" class="font-bold mt-8 mb-2 block">Without Typeahead</label>
<AutoComplete v-model="value2" inputId="multiple-ac-2" multiple fluid @complete="search" :typeahead="false" />
`,options:`
<template>
    <div class="card">
        <label for="multiple-ac-1" class="font-bold mb-2 block">With Typeahead</label>
        <AutoComplete v-model="value1" inputId="multiple-ac-1" multiple fluid :suggestions="items" @complete="search" />

        <label for="multiple-ac-2" class="font-bold mt-8 mb-2 block">Without Typeahead</label>
        <AutoComplete v-model="value2" inputId="multiple-ac-2" mulmultiple fluidtiple @complete="search" :typeahead="false" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            items: []
        };
    },
    methods: {
        search(event) {
            this.items = [...Array(10).keys()].map((item) => event.query + '-' + item);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <label for="multiple-ac-1" class="font-bold mb-2 block">With Typeahead</label>
        <AutoComplete v-model="value1" inputId="multiple-ac-1" multiple fluid :suggestions="items" @complete="search" />

        <label for="multiple-ac-2" class="font-bold mt-8 mb-2 block">Without Typeahead</label>
        <AutoComplete v-model="value2" inputId="multiple-ac-2" multiple fluid @complete="search" :typeahead="false" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(null);
const value2 = ref(null);
const items = ref([]);

const search = (event) => {
    items.value = [...Array(10).keys()].map((item) => event.query + '-' + item);
}
<\/script>
`}}},methods:{search(e){this.items=[...Array(10).keys()].map(t=>e.query+`-`+t)}}},qe={class:`card`};function Je(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[2]||=[u(`p`,null,[d(`Multiple mode is enabled using `),u(`i`,null,`multiple`),d(` property used to select more than one value from the autocomplete. In this case, value reference should be an array.`)],-1)]]),_:1},16),u(`div`,qe,[t[3]||=u(`label`,{for:`multiple-ac-1`,class:`font-bold mb-2 block`},`With Typeahead`,-1),p(g,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,inputId:`multiple-ac-1`,multiple:``,fluid:``,suggestions:s.items,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`]),t[4]||=u(`label`,{for:`multiple-ac-2`,class:`font-bold mt-8 mb-2 block`},`Without Typeahead`,-1),p(g,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,inputId:`multiple-ac-2`,multiple:``,fluid:``,onComplete:m.search,typeahead:!1},null,8,[`modelValue`,`onComplete`])]),p(v,{code:s.code},null,8,[`code`])],64)}var Ye=x(Ke,[[`render`,Je]]),Xe={data(){return{countries:null,selectedCountry:null,filteredCountries:null,code:{basic:`
<AutoComplete v-model="selectedCountry" optionLabel="name" :suggestions="filteredCountries" @complete="search" />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCountry" optionLabel="name" :suggestions="filteredCountries" @complete="search" />
    </div>
</template>

<script>
import { CountryService } from '@/service/CountryService';

export default {
    data() {
        return {
            countries: null,
            selectedCountry: null,
            filteredCountries: null
        };
    },
    mounted() {
        CountryService.getCountries().then((data) => (this.countries = data));
    },
    methods: {
        search(event) {
            setTimeout(() => {
                if (!event.query.trim().length) {
                    this.filteredCountries = [...this.countries];
                } else {
                    this.filteredCountries = this.countries.filter((country) => {
                        return country.name.toLowerCase().startsWith(event.query.toLowerCase());
                    });
                }
            }, 250);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCountry" optionLabel="name" :suggestions="filteredCountries" @complete="search" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { CountryService } from "@/service/CountryService";

onMounted(() => {
    CountryService.getCountries().then((data) => (countries.value = data));
});

const countries = ref();
const selectedCountry = ref();
const filteredCountries = ref();


const search = (event) => {
    setTimeout(() => {
        if (!event.query.trim().length) {
            filteredCountries.value = [...countries.value];
        } else {
            filteredCountries.value = countries.value.filter((country) => {
                return country.name.toLowerCase().startsWith(event.query.toLowerCase());
            });
        }
    }, 250);
}
<\/script>
`}}},mounted(){Q.getCountries().then(e=>this.countries=e)},methods:{search(e){setTimeout(()=>{this.filteredCountries=e.query.trim().length?this.countries.filter(t=>t.name.toLowerCase().startsWith(e.query.toLowerCase())):[...this.countries]},250)}}},Ze={class:`card flex justify-center`};function Qe(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(` AutoComplete can work with objects using the `),u(`i`,null,`optionLabel`),d(` property that defines the label to display as a suggestion. The value passed to the model would still be the object instance of a suggestion. Here is an example with a Country object that has name and code fields such as `),u(`i`,null,`{name: "United States", code:"USA"}`),d(`. `)],-1)]]),_:1},16),u(`div`,Ze,[p(g,{modelValue:s.selectedCountry,"onUpdate:modelValue":t[0]||=e=>s.selectedCountry=e,optionLabel:`name`,suggestions:s.filteredCountries,onComplete:m.search},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code,service:[`CountryService`]},null,8,[`code`])],64)}var $e=x(Xe,[[`render`,Qe]]),et={data(){return{value1:null,value2:null,value3:null,items:[],code:{basic:`
<AutoComplete v-model="value1" :suggestions="items" @complete="search" size="small" placeholder="Small" dropdown />
<AutoComplete v-model="value2" :suggestions="items" @complete="search" placeholder="Normal" dropdown />
<AutoComplete v-model="value3" :suggestions="items" @complete="search" size="large" placeholder="Large" dropdown />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <AutoComplete v-model="value1" :suggestions="items" @complete="search" size="small" placeholder="Small" dropdown />
        <AutoComplete v-model="value2" :suggestions="items" @complete="search" placeholder="Normal" dropdown />
        <AutoComplete v-model="value3" :suggestions="items" @complete="search" size="large" placeholder="Large" dropdown />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null,
            items: [],
        };
    },
    methods: {
        search() {
            this.items = [];
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <AutoComplete v-model="value1" :suggestions="items" @complete="search" size="small" placeholder="Small" dropdown />
        <AutoComplete v-model="value2" :suggestions="items" @complete="search" placeholder="Normal" dropdown />
        <AutoComplete v-model="value3" :suggestions="items" @complete="search" size="large" placeholder="Large" dropdown />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
const items = ref([]);

const search = () => {
    items.value = [];
}
<\/script>
`}}},methods:{search(){this.items=[]}}},tt={class:`card flex flex-col items-center gap-4`};function nt(e,t,a,o,s,m){let h=T,g=_,v=k;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[3]||=[u(`p`,null,[d(`AutoComplete provides `),u(`i`,null,`small`),d(` and `),u(`i`,null,`large`),d(` sizes as alternatives to the base.`)],-1)]]),_:1},16),u(`div`,tt,[p(g,{modelValue:s.value1,"onUpdate:modelValue":t[0]||=e=>s.value1=e,suggestions:s.items,onComplete:m.search,size:`small`,placeholder:`Small`,dropdown:``},null,8,[`modelValue`,`suggestions`,`onComplete`]),p(g,{modelValue:s.value2,"onUpdate:modelValue":t[1]||=e=>s.value2=e,suggestions:s.items,onComplete:m.search,placeholder:`Normal`,dropdown:``},null,8,[`modelValue`,`suggestions`,`onComplete`]),p(g,{modelValue:s.value3,"onUpdate:modelValue":t[2]||=e=>s.value3=e,suggestions:s.items,onComplete:m.search,size:`large`,placeholder:`Large`,dropdown:``},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(v,{code:s.code},null,8,[`code`])],64)}var rt=x(et,[[`render`,nt]]),it={data(){return{selectedCountry:null,countries:null,filteredCountries:null,code:{basic:`
<AutoComplete v-model="selectedCountry" optionLabel="name" :suggestions="filteredCountries" @complete="search">
    <template #option="slotProps">
        <div class="flex items-center">
            <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
            <div>{{ slotProps.option.name }}</div>
        </div>
    </template>
    <template #header>
        <div class="font-medium px-3 py-2">Available Countries</div>
    </template>
    <template #footer>
        <div class="px-3 py-3">
            <Button label="Add New" fluid severity="secondary" text size="small" icon="pi pi-plus" />
        </div>
    </template>
</AutoComplete>
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCountry" optionLabel="name" :suggestions="filteredCountries" @complete="search">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Countries</div>
            </template>
            <template #footer>
                <div class="px-3 py-3">
                    <Button label="Add New" fluid severity="secondary" text size="small" icon="pi pi-plus" />
                </div>
            </template>
        </AutoComplete>
    </div>
</template>

<script>
import { CountryService } from '@/service/CountryService';

export default {
    data() {
        return {
            countries: null,
            selectedCountry: null,
            filteredCountries: null
        };
    },
    mounted() {
        CountryService.getCountries().then((data) => (this.countries = data));
    },
    methods: {
        search(event) {
            setTimeout(() => {
                if (!event.query.trim().length) {
                    this.filteredCountries = [...this.countries];
                } else {
                    this.filteredCountries = this.countries.filter((country) => {
                        return country.name.toLowerCase().startsWith(event.query.toLowerCase());
                    });
                }
            }, 250);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedCountry" optionLabel="name" :suggestions="filteredCountries" @complete="search">
            <template #option="slotProps">
                <div class="flex items-center">
                    <img :alt="slotProps.option.name" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" :class="\`flag flag-\${slotProps.option.code.toLowerCase()} mr-2\`" style="width: 18px" />
                    <div>{{ slotProps.option.name }}</div>
                </div>
            </template>
            <template #header>
                <div class="font-medium px-3 py-2">Available Countries</div>
            </template>
            <template #footer>
                <div class="px-3 py-3">
                    <Button label="Add New" fluid severity="secondary" text size="small" icon="pi pi-plus" />
                </div>
            </template>
        </AutoComplete>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { CountryService } from "@/service/CountryService";

onMounted(() => {
    CountryService.getCountries().then((data) => (countries.value = data));
});

const countries = ref();
const selectedCountry = ref();
const filteredCountries = ref();


const search = (event) => {
    setTimeout(() => {
        if (!event.query.trim().length) {
            filteredCountries.value = [...countries.value];
        } else {
            filteredCountries.value = countries.value.filter((country) => {
                return country.name.toLowerCase().startsWith(event.query.toLowerCase());
            });
        }
    }, 250);
}
<\/script>
`}}},mounted(){Q.getCountries().then(e=>this.countries=e)},methods:{search(e){setTimeout(()=>{this.filteredCountries=e.query.trim().length?this.countries.filter(t=>t.name.toLowerCase().startsWith(e.query.toLowerCase())):[...this.countries]},250)}}},at={class:`card flex justify-center`},ot={class:`flex items-center`},st=[`alt`],ct={class:`px-3 py-2`};function lt(a,o,s,d,m,h){let g=T,v=C,y=_,b=k;return i(),c(l,null,[p(g,n(f(a.$attrs)),{default:r(()=>[...o[1]||=[u(`p`,null,`AutoComplete offers multiple slots for customization through templating.`,-1)]]),_:1},16),u(`div`,at,[p(y,{modelValue:m.selectedCountry,"onUpdate:modelValue":o[0]||=e=>m.selectedCountry=e,optionLabel:`name`,suggestions:m.filteredCountries,onComplete:h.search},{option:r(n=>[u(`div`,ot,[u(`img`,{alt:n.option.name,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:t(`flag flag-${n.option.code.toLowerCase()} mr-2`),style:{width:`18px`}},null,10,st),u(`div`,null,e(n.option.name),1)])]),header:r(()=>[...o[2]||=[u(`div`,{class:`font-medium px-3 py-2`},`Available Countries`,-1)]]),footer:r(()=>[u(`div`,ct,[p(v,{label:`Add New`,fluid:``,severity:`secondary`,text:``,size:`small`,icon:`pi pi-plus`})])]),_:1},8,[`modelValue`,`suggestions`,`onComplete`])]),p(b,{code:m.code,service:[`CountryService`]},null,8,[`code`])],64)}var ut=x(it,[[`render`,lt]]),dt={data(){return{items:Array.from({length:1e3},(e,t)=>({label:`Item #${t}`,value:t})),selectedItem:null,filteredItems:null,code:{basic:`
<AutoComplete v-model="selectedItem" :suggestions="filteredItems" @complete="searchItems"
    :virtualScrollerOptions="{ itemSize: 38 }" optionLabel="label" dropdown />
`,options:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedItem" :suggestions="filteredItems" @complete="searchItems" :virtualScrollerOptions="{ itemSize: 38 }" optionLabel="label" dropdown />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: Array.from({ length: 1000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i })),
            selectedItem: null,
            filteredItems: null,
        };
    },
    methods: {
        searchItems(event) {
            //in a real application, make a request to a remote url with the query and return filtered results, for demo we filter at client side
            let query = event.query;
            let _filteredItems = [];

            for (let i = 0; i < this.items.length; i++) {
                let item = this.items[i];

                if (item.label.toLowerCase().indexOf(query.toLowerCase()) === 0) {
                    _filteredItems.push(item);
                }
            }

            this.filteredItems = _filteredItems;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AutoComplete v-model="selectedItem" :suggestions="filteredItems" @complete="searchItems" :virtualScrollerOptions="{ itemSize: 38 }" optionLabel="label" dropdown />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref(Array.from({ length: 1000 }, (_, i) => ({ label: \`Item #\${i}\`, value: i })));
const selectedItem = ref();
const filteredItems = ref();
const searchItems = (event) => {
    //in a real application, make a request to a remote url with the query and return filtered results, for demo we filter at client side
    let query = event.query;
    let _filteredItems = [];

    for (let i = 0; i < items.value.length; i++) {
        let item = items.value[i];

        if (item.label.toLowerCase().indexOf(query.toLowerCase()) === 0) {
            _filteredItems.push(item);
        }
    }

    filteredItems.value = _filteredItems;
};
<\/script>
`}}},methods:{searchItems(e){let t=e.query,n=[];for(let e=0;e<this.items.length;e++){let r=this.items[e];r.label.toLowerCase().indexOf(t.toLowerCase())===0&&n.push(r)}this.filteredItems=n}}},ft={class:`card flex justify-center`};function pt(e,t,a,o,s,m){let h=S,g=T,v=_,y=k;return i(),c(l,null,[p(g,n(f(e.$attrs)),{default:r(()=>[u(`p`,null,[t[2]||=d(` Virtual Scrolling is a performant way to render large lists. Configuration of the scroll behavior is defined with `,-1),t[3]||=u(`i`,null,`virtualScrollerOptions`,-1),t[4]||=d(` that requires `,-1),t[5]||=u(`i`,null,`itemSize`,-1),t[6]||=d(` as the mandatory value to set the height of an item. Visit `,-1),p(h,{to:`/virtualscroller`},{default:r(()=>[...t[1]||=[d(`VirtualScroller`,-1)]]),_:1}),t[7]||=d(` documentation for more information about the configuration API. `,-1)])]),_:1},16),u(`div`,ft,[p(v,{modelValue:s.selectedItem,"onUpdate:modelValue":t[0]||=e=>s.selectedItem=e,suggestions:s.filteredItems,onComplete:m.searchItems,virtualScrollerOptions:{itemSize:38},optionLabel:`label`,dropdown:``},null,8,[`modelValue`,`suggestions`,`onComplete`])]),p(y,{code:s.code},null,8,[`code`])],64)}var mt=x(dt,[[`render`,pt]]),ht={data(){return{value:``,items:[],docs:[{data:M(`AutoComplete`),key:`AutoComplete`}]}},methods:{search(e){let t=[...Array(10).keys()];this.items=e.query?[...Array(10).keys()].map(t=>e.query+`-`+t):t}}};function gt(e,t,n,o,s,c){let l=_,u=ee;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e,dropdown:``,suggestions:s.items,onComplete:c.search,appendTo:`self`},null,8,[`modelValue`,`suggestions`,`onComplete`])]),_:1},8,[`docs`])}var _t=x(ht,[[`render`,gt]]),vt={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:_t},{id:`pt.doc.autocomplete`,label:`AutoComplete PT Options`,component:D,data:M(`AutoComplete`)}]}}},yt={class:`doc-main`};function $(e,t,n,r,a,o){let s=w,d=E;return i(),c(l,null,[u(`div`,yt,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`AutoComplete Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var bt=x(vt,[[`render`,$]]),xt={};function St(e,t){let o=T;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ct=x(xt,[[`render`,St]]),wt={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:A(`AutoComplete`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:j(`AutoComplete`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`autocomplete`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ct}]}]}}},Tt={class:`doc-main`};function Et(e,t,n,r,a,o){let s=w,d=E;return i(),c(l,null,[u(`div`,Tt,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`AutoComplete Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var Dt=x(wt,[[`render`,Et]]),Ot={data(){return{docs:[{id:`import`,label:`Import`,component:Ve},{id:`basic`,label:`Basic`,component:W},{id:`dropdown`,label:`Dropdown`,component:se},{id:`objects`,label:`Objects`,component:$e},{id:`forms`,label:`Forms`,component:Oe},{id:`template`,label:`Template`,component:ut},{id:`group`,label:`Group`,component:Pe},{id:`forceselection`,label:`Force Selection`,component:Ce},{id:`virtualscroll`,label:`Virtual Scroll`,component:mt},{id:`multiple`,label:`Multiple`,component:Ye},{id:`floatlabel`,label:`Float Label`,component:he},{id:`iftalabel`,label:`Ifta Label`,component:Re},{id:`clearicon`,label:`Clear Icon`,component:J},{id:`sizes`,label:`Sizes`,component:rt},{id:`fluid`,label:`Fluid`,component:ye},{id:`filled`,label:`Filled`,component:de},{id:`disabled`,label:`Disabled`,component:re},{id:`invalid`,label:`Invalid`,component:Ge},{id:`accessibility`,label:`Accessibility`,component:B}],ptComponent:bt,themingDoc:Dt}}};function kt(e,t,n,r,o,s){let c=O;return i(),a(c,{title:`Vue AutoComplete Component`,header:`AutoComplete`,description:`AutoComplete is an input component that provides real-time suggestions when being typed.`,componentDocs:o.docs,apiDocs:[`AutoComplete`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var At=x(Ot,[[`render`,kt]]);export{At as default};