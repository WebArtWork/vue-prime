//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,h as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./D1CkYBeX.js";import{t as C}from"./C3vrpcXY.js";import{a as w,c as T,f as ee,l as te,p as E,t as D}from"./ax-hKbzX.js";import{t as O}from"./BtpykZoH.js";import{t as k}from"./m0HD7MtZ.js";import{t as A}from"./7Xmd6W4m.js";import{r as j,t as M}from"./CX0eGGVu.js";import{n as N,r as P,t as F}from"./BVho7Rb6.js";import{t as I}from"./DPxNq1LU.js";import{t as L}from"./D16u7m1l.js";var R={data(){return{code:{basic:`
<label for="date1">Date</label>
<DatePicker inputId="date1" />

<span id="date2">Date</span>
<DatePicker aria-labelledby="date2" />

<DatePicker aria-label="Date" />
`}}}};function z(e,r,i,a,s,l){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[13]||=t(`h3`,null,`Screen Reader`,-1),r[14]||=t(`p`,null,[n(` Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`inputId`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. The input element has `),t(`i`,null,`combobox`),n(` role in addition to `),t(`i`,null,`aria-autocomplete`),n(` as "none", `),t(`i`,null,`aria-haspopup`),n(` as "dialog" and `),t(`i`,null,`aria-expanded`),n(` attributes. The relation between the input and the popup is created with `),t(`i`,null,`aria-controls`),n(` attribute that refers to the id of the popup. `)],-1),t(`p`,null,[r[1]||=n(` The optional datepicker button requires includes `,-1),r[2]||=t(`i`,null,`aria-haspopup`,-1),r[3]||=n(`, `,-1),r[4]||=t(`i`,null,`aria-expanded`,-1),r[5]||=n(` for states along with `,-1),r[6]||=t(`i`,null,`aria-controls`,-1),r[7]||=n(` to define the relation between the popup and the button. The value to read is retrieved from the `,-1),r[8]||=t(`i`,null,`chooseDate`,-1),r[9]||=n(` key of the aria property from the `,-1),d(h,{to:`/configuration/#locale`},{default:_(()=>[...r[0]||=[n(`locale`,-1)]]),_:1}),r[10]||=n(` API. This label is also used for the `,-1),r[11]||=t(`i`,null,`aria-label`,-1),r[12]||=n(` of the popup as well. When there is a value selected, it is formatted and appended to the label to be able to notify users about the current value. `,-1)]),r[15]||=t(`p`,null,[n(` Popup has a `),t(`i`,null,`dialog`),n(` role along with `),t(`i`,null,`aria-modal`),n(` and `),t(`i`,null,`aria-label`),n(`. The navigation buttons at the header has an `),t(`i`,null,`aria-label`),n(` retrieved from the `),t(`i`,null,`prevYear`),n(`, `),t(`i`,null,`nextYear`),n(`, `),t(`i`,null,`prevMonth`),n(`, `),t(`i`,null,`nextMonth`),n(`, `),t(`i`,null,`prevDecade`),n(` and `),t(`i`,null,`nextDecade`),n(` keys of the locale aria API. Similarly month picker button uses the `),t(`i`,null,`chooseMonth`),n(` and year picker button uses the `),t(`i`,null,`chooseYear`),n(` keys. `)],-1),r[16]||=t(`p`,null,[n(` Main date table uses `),t(`i`,null,`grid`),n(` role that contains th elements with `),t(`i`,null,`col`),n(` as the scope along with `),t(`i`,null,`abbr`),n(` tag resolving to the full name of the month. Each date cell has an `),t(`i`,null,`aria-label`),n(` referring to the full date value. Buttons at the footer utilize their readable labels as `),t(`i`,null,`aria-label`),n(` as well. Selected date also receives the `),t(`i`,null,`aria-selected`),n(` attribute. `)],-1),r[17]||=t(`p`,null,[n(` Timepicker spinner buttons get their labels for `),t(`i`,null,`aria-label`),n(` from the aria locale API using the `),t(`i`,null,`prevHour`),n(`, `),t(`i`,null,`nextHour`),n(`, `),t(`i`,null,`prevMinute`),n(`, `),t(`i`,null,`nextMinute`),n(`, `),t(`i`,null,`prevSecond`),n(`, `),t(`i`,null,`nextSecond`),n(`, `),t(`i`,null,`am`),n(` and `),t(`i`,null,`pm`),n(` keys. `)],-1),r[18]||=t(`p`,null,[n(`DatePicker also includes a hidden section that is only available to screen readers with `),t(`i`,null,`aria-live`),n(` as "polite". This element is updated when the selected date changes to instruct the user about the current date selected.`)],-1),c(x,m({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[19]||=t(`h3`,null,`Choose Date Button Keyboard Support`,-1),r[20]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Opens popup and moves focus to the selected date, if there is none focuses on today.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Opens popup and moves focus to the selected date, if there is none focuses on today.`)])])])],-1),r[21]||=t(`h3`,null,`Popup Keyboard Support`,-1),r[22]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`escape`)]),t(`td`,null,`Closes the popup and moves focus to the input element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the next focusable element within the popup.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the next focusable element within the popup.`)])])])],-1),r[23]||=t(`h3`,null,`Header Buttons Keyboard Support`,-1),r[24]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Triggers the button action.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Triggers the button action.`)])])])],-1),r[25]||=t(`h3`,null,`Date Grid Keyboard Support`,-1),r[26]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Selects the date, closes the popup and moves focus to the input element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Closes the popup and moves focus to the input element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Moves focus to the same day of the previous week.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`alt`),n(` + `),t(`i`,null,`up arrow`)]),t(`td`,null,`Closes the popup and moves focus to the input element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Moves focus to the same day of the next week.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`Moves focus to the next day.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`Moves focus to the previous day.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Moves focus to the first day of the current week.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Moves focus to the last day of the current week.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page up`)]),t(`td`,null,`Changes the date to previous month in date picker mode. Moves to previous year in month picker mode and previous decade in year picker.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`page up`)]),t(`td`,null,`Changes the date to previous year in date picker mode. Has no effect in month or year picker.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page down`)]),t(`td`,null,`Changes the date to next month in date picker mode. Moves to next year in month picker mode and next decade in year picker.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`shift`),n(` + `),t(`i`,null,`page down`)]),t(`td`,null,`Changes the date to next year in date picker mode. Has no effect in month or year picker.`)])])])],-1),r[27]||=t(`h3`,null,`Footer Buttons Keyboard Support`,-1),r[28]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Triggers the button action.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Triggers the button action.`)])])])],-1)]),_:1},16)}var B=l(R,[[`render`,z]]),V={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},H={class:`card flex justify-center`};function U(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`DatePicker is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,H,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var W=l(V,[[`render`,U]]),G={data(){return{date:null,dates:null,code:{basic:`
<DatePicker v-model="date" showButtonBar placeholder="Basic" />
<DatePicker v-model="dates" showButtonBar placeholder="Customized" selectionMode="range" :manualInput="false">
    <template #buttonbar="{ todayCallback, clearCallback }">
        <div class="flex justify-between w-full">
            <div class="flex gap-2">
                <Button size="small" label="Exact" severity="secondary" />
                <Button size="small" label="Flexible" severity="secondary" />
            </div>
            <div class="flex gap-2">
                <Button size="small" label="Today" @click="todayCallback" variant="outlined" />
                <Button size="small" icon="pi pi-times" severity="danger" variant="outlined" @click="clearCallback" />
            </div>
        </div>
    </template>
</DatePicker>
`,options:`
<template>
    <div class="card flex justify-center gap-4 flex-wrap">
        <DatePicker v-model="date" showButtonBar placeholder="Basic" />
        <DatePicker v-model="dates" showButtonBar placeholder="Customized" selectionMode="range" :manualInput="false">
            <template #buttonbar="{ todayCallback, clearCallback }">
                <div class="flex justify-between w-full">
                    <div class="flex gap-2">
                        <Button size="small" label="Exact" severity="secondary" />
                        <Button size="small" label="Flexible" severity="secondary" />
                    </div>
                    <div class="flex gap-2">
                        <Button size="small" label="Today" @click="todayCallback" variant="outlined" />
                        <Button size="small" icon="pi pi-times" severity="danger" variant="outlined" @click="clearCallback" />
                    </div>
                </div>
            </template>
        </DatePicker>
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null,
            dates: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center gap-4 flex-wrap">
        <DatePicker v-model="date" showButtonBar placeholder="Basic" />
        <DatePicker v-model="dates" showButtonBar placeholder="Customized" selectionMode="range" :manualInput="false">
            <template #buttonbar="{ todayCallback, clearCallback }">
                <div class="flex justify-between w-full">
                    <div class="flex gap-2">
                        <Button size="small" label="Exact" severity="secondary" />
                        <Button size="small" label="Flexible" severity="secondary" />
                    </div>
                    <div class="flex gap-2">
                        <Button size="small" label="Today" @click="todayCallback" variant="outlined" />
                        <Button size="small" icon="pi pi-times" severity="danger" variant="outlined" @click="clearCallback" />
                    </div>
                </div>
            </template>
        </DatePicker>
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
const dates = ref();
<\/script>
`}}}},K={class:`card flex justify-center gap-4 flex-wrap`},q={class:`flex justify-between w-full`},J={class:`flex gap-2`},Y={class:`flex gap-2`};function X(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`When `),t(`i`,null,`showButtonBar`),n(` is present, today and clear buttons are displayed at the footer. The content can be fully customized with the `),t(`i`,null,`buttonbar`),n(` slot as well.`)],-1)]]),_:1},16),t(`div`,K,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,showButtonBar:``,placeholder:`Basic`},null,8,[`modelValue`]),c(S,{modelValue:u.dates,"onUpdate:modelValue":o[1]||=e=>u.dates=e,showButtonBar:``,placeholder:`Customized`,selectionMode:`range`,manualInput:!1},{buttonbar:_(({todayCallback:e,clearCallback:n})=>[t(`div`,q,[t(`div`,J,[c(g,{size:`small`,label:`Exact`,severity:`secondary`}),c(g,{size:`small`,label:`Flexible`,severity:`secondary`})]),t(`div`,Y,[c(g,{size:`small`,label:`Today`,onClick:e,variant:`outlined`},null,8,[`onClick`]),c(g,{size:`small`,icon:`pi pi-times`,severity:`danger`,variant:`text`,onClick:n},null,8,[`onClick`])])])]),_:1},8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Z=l(G,[[`render`,X]]),Q={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" showClear />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" showClear />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" showClear />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},ne={class:`card flex justify-center`};function re(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`showClear`),n(` is enabled, a clear icon is added to reset the DatePicker.`)],-1)]]),_:1},16),t(`div`,ne,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,showClear:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ie=l(Q,[[`render`,re]]),ae={data(){return{date:null,code:{basic:`
<DatePicker v-model="date">
    <template #date="slotProps">
        <strong v-if="slotProps.date.day > 10 && slotProps.date.day < 15" style="text-decoration: line-through">{{ slotProps.date.day }}</strong>
        <template v-else>{{ slotProps.date.day }}</template>
    </template>
</DatePicker>
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date">
            <template #date="slotProps">
                <strong v-if="slotProps.date.day > 10 && slotProps.date.day < 15" style="text-decoration: line-through">{{ slotProps.date.day }}</strong>
                <template v-else>{{ slotProps.date.day }}</template>
            </template>
        </DatePicker>
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date">
            <template #date="slotProps">
                <strong v-if="slotProps.date.day > 10 && slotProps.date.day < 15" style="text-decoration: line-through">{{ slotProps.date.day }}</strong>
                <template v-else>{{ slotProps.date.day }}</template>
            </template>
        </DatePicker>
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},oe={class:`card flex justify-center`},se={key:0,style:{"text-decoration":`line-through`}};function ce(o,s,l,u,d,m){return p(),e(a,null,[c(y,f(i(o.$attrs)),{default:_(()=>[...s[1]||=[t(`p`,null,[n(`Custom content can be placed inside date cells with the `),t(`i`,null,`date`),n(` slot that takes a Date as a parameter.`)],-1)]]),_:1},16),t(`div`,oe,[c(S,{modelValue:d.date,"onUpdate:modelValue":s[0]||=e=>d.date=e},{date:_(t=>[t.date.day>10&&t.date.day<15?(p(),e(`strong`,se,r(t.date.day),1)):(p(),e(a,{key:1},[n(r(t.date.day),1)],64))]),_:1},8,[`modelValue`])]),c(x,{code:d.code},null,8,[`code`])],64)}var le=l(ae,[[`render`,ce]]),ue={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" disabled />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},de={class:`card flex justify-center`};function fe(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`DatePicker is used a controlled input component with `),t(`i`,null,`v-model`),n(` property.`)],-1)]]),_:1},16),t(`div`,de,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,disabled:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var pe=l(ue,[[`render`,fe]]),me={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},he={class:`card flex justify-center`};function ge(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,he,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,variant:`filled`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var _e=l(me,[[`render`,ge]]),ve={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel>
    <DatePicker v-model="value1" inputId="over_label" showIcon iconDisplay="input" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <DatePicker v-model="value2" inputId="in_label" showIcon iconDisplay="input" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <DatePicker v-model="value3" inputId="on_label" showIcon iconDisplay="input" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <DatePicker v-model="value1" inputId="over_label" showIcon iconDisplay="input" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <DatePicker v-model="value2" inputId="in_label" showIcon iconDisplay="input" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <DatePicker v-model="value3" inputId="on_label" showIcon iconDisplay="input" />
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
            value3: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <DatePicker v-model="value1" inputId="over_label" showIcon iconDisplay="input" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <DatePicker v-model="value2" inputId="in_label" showIcon iconDisplay="input" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <DatePicker v-model="value3" inputId="on_label" showIcon iconDisplay="input" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},ye={class:`card flex flex-wrap justify-center items-end gap-4`};function be(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[4]||=n(`A floating label appears on top of the input field when focused. Visit `,-1),c(u,{to:`/floatlabel`},{default:_(()=>[...o[3]||=[n(`FloatLabel`,-1)]]),_:1}),o[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,ye,[c(C,null,{default:_(()=>[c(S,{modelValue:d.value1,"onUpdate:modelValue":o[0]||=e=>d.value1=e,inputId:`over_label`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),c(C,{variant:`in`},{default:_(()=>[c(S,{modelValue:d.value2,"onUpdate:modelValue":o[1]||=e=>d.value2=e,inputId:`in_label`,showIcon:``,iconDisplay:`input`,variant:`filled`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),c(C,{variant:`on`},{default:_(()=>[c(S,{modelValue:d.value3,"onUpdate:modelValue":o[2]||=e=>d.value3=e,inputId:`on_label`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var xe=l(ve,[[`render`,be]]),Se={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" fluid />
`,options:`
<template>
    <div class="card">
        <DatePicker v-model="date" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <DatePicker v-model="date" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`}}}},Ce={class:`card`};function we(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,Ce,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,fluid:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Te=l(Se,[[`render`,we]]),Ee={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" dateFormat="dd/mm/yy" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" dateFormat="dd/mm/yy" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" dateFormat="dd/mm/yy" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},De={class:`card flex justify-center`};function Oe(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Default date format is `),t(`i`,null,`mm/dd/yy`),n(` which can be customized using the `),t(`i`,null,`dateFormat`),n(` property. Following options can be a part of the format.`)],-1),t(`ul`,{class:`mb-6 leading-loose`},[t(`li`,null,[t(`i`,null,`d`),n(` - day of month (no leading zero)`)]),t(`li`,null,[t(`i`,null,`dd`),n(` - day of month (two digit)`)]),t(`li`,null,[t(`i`,null,`o`),n(` - day of the year (no leading zeros)`)]),t(`li`,null,[t(`i`,null,`oo`),n(` - day of the year (three digit)`)]),t(`li`,null,[t(`i`,null,`D`),n(` - day name short`)]),t(`li`,null,[t(`i`,null,`DD`),n(` - day name long`)]),t(`li`,null,[t(`i`,null,`m`),n(` - month of year (no leading zero)`)]),t(`li`,null,[t(`i`,null,`mm`),n(` - month of year (two digit)`)]),t(`li`,null,[t(`i`,null,`M`),n(` - month name short`)]),t(`li`,null,[t(`i`,null,`MM`),n(` - month name long`)]),t(`li`,null,[t(`i`,null,`y`),n(` - year (two digit)`)]),t(`li`,null,[t(`i`,null,`yy`),n(` - year (four digit)`)]),t(`li`,null,[t(`i`,null,`@`),n(` - Unix timestamp (ms since 01/01/1970)`)]),t(`li`,null,[t(`i`,null,`!`),n(` - Windows ticks (100ns since 01/01/0001)`)]),t(`li`,null,[t(`i`,null,`'...'`),n(` - literal text`)]),t(`li`,null,[t(`i`,null,`''`),n(` - single quote`)]),t(`li`,null,[t(`i`,null,`anything else`),n(` - literal text`)])],-1)]]),_:1},16),t(`div`,De,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,dateFormat:`dd/mm/yy`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ke=l(Ee,[[`render`,Oe]]),Ae={data(){return{initialValues:{date:``},resolver:E(T({date:te(e=>e===``||e===null?null:new Date(e),ee([w(),D().refine(e=>e!==null,{message:`Date is required.`})]))})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
        <DatePicker name="date" fluid />
        <Message v-if="$form.date?.invalid" severity="error" size="small" variant="simple">{{ $form.date.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <DatePicker name="date" fluid />
                <Message v-if="$form.date?.invalid" severity="error" size="small" variant="simple">{{ $form.date.error?.message }}</Message>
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
                date: ''
            },
            resolver: zodResolver(
                z.object({
                    date: z.preprocess((val) => {
                        if (val === '' || val === null) {
                            return null;
                        }

                        return new Date(val);
                    }, z.union([z.date(), z.null().refine((val) => val !== null, { message: 'Date is required.' })]))
                })
            )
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <DatePicker name="date" fluid />
                <Message v-if="$form.date?.invalid" severity="error" size="small" variant="simple">{{ $form.date.error?.message }}</Message>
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
    date: ''
});
const resolver = ref(zodResolver(
    z.object({
        date: z.preprocess((val) => {
            if (val === '' || val === null) {
                return null;
            }

            return new Date(val);
        }, z.union([z.date(), z.null().refine((val) => val !== null, { message: 'Date is required.' })]))
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},je={class:`card flex justify-center`},Me={class:`flex flex-col gap-1`};function Ne(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`DatePicker integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,je,[c(O,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:_(e=>[t(`div`,Me,[c(S,{name:`date`,fluid:``}),e.date?.invalid?(p(),o(k,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.date.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Pe=l(Ae,[[`render`,Ne]]),Fe={data(){return{buttondisplay:null,icondisplay:null,templatedisplay:null,code:{basic:`
<DatePicker v-model="buttondisplay" showIcon fluid :showOnFocus="false" />
<DatePicker v-model="icondisplay" showIcon fluid iconDisplay="input" />
<DatePicker v-model="templatedisplay" showIcon fluid iconDisplay="input" timeOnly>
    <template #inputicon="slotProps">
        <i class="pi pi-clock" @click="slotProps.clickCallback" />
    </template>
</DatePicker>
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="buttondisplay" class="font-bold block mb-2"> Button </label>
            <DatePicker v-model="buttondisplay" showIcon fluid :showOnFocus="false" inputId="buttondisplay" />
        </div>
        <div class="flex-auto">
            <label for="icondisplay" class="font-bold block mb-2"> Default Icon </label>
            <DatePicker v-model="icondisplay" showIcon fluid iconDisplay="input" inputId="icondisplay" />
        </div>
        <div class="flex-auto">
            <label for="templatedisplay" class="font-bold block mb-2"> Custom Icon </label>
            <DatePicker v-model="templatedisplay" showIcon fluid iconDisplay="input" timeOnly inputId="templatedisplay">
                <template #inputicon="slotProps">
                    <i class="pi pi-clock" @click="slotProps.clickCallback" />
                </template>
            </DatePicker>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            buttondisplay: null,
            icondisplay: null,
            templatedisplay: null,
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="buttondisplay" class="font-bold block mb-2"> Button </label>
            <DatePicker v-model="buttondisplay" showIcon fluid :showOnFocus="false" inputId="buttondisplay" />
        </div>
        <div class="flex-auto">
            <label for="icondisplay" class="font-bold block mb-2"> Default Icon </label>
            <DatePicker v-model="icondisplay" showIcon fluid iconDisplay="input" inputId="icondisplay" />
        </div>
        <div class="flex-auto">
            <label for="templatedisplay" class="font-bold block mb-2"> Custom Icon </label>
            <DatePicker v-model="templatedisplay" showIcon fluid iconDisplay="input" timeOnly inputId="templatedisplay">
                <template #inputicon="slotProps">
                    <i class="pi pi-clock" @click="slotProps.clickCallback" />
                </template>
            </DatePicker>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const buttondisplay = ref();
const icondisplay = ref();
const templatedisplay = ref();
<\/script>
`}}}},Ie={class:`card flex flex-wrap gap-4`},Le={class:`flex-auto`},Re={class:`flex-auto`},ze={class:`flex-auto`},Be=[`onClick`];function Ve(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`An additional icon is displayed next to the input field when `),t(`i`,null,`showIcon`),n(` is present.`)],-1)]]),_:1},16),t(`div`,Ie,[t(`div`,Le,[o[4]||=t(`label`,{for:`buttondisplay`,class:`font-bold block mb-2`},` Button `,-1),c(S,{modelValue:u.buttondisplay,"onUpdate:modelValue":o[0]||=e=>u.buttondisplay=e,showIcon:``,fluid:``,showOnFocus:!1,inputId:`buttondisplay`},null,8,[`modelValue`])]),t(`div`,Re,[o[5]||=t(`label`,{for:`icondisplay`,class:`font-bold block mb-2`},` Default Icon `,-1),c(S,{modelValue:u.icondisplay,"onUpdate:modelValue":o[1]||=e=>u.icondisplay=e,showIcon:``,fluid:``,iconDisplay:`input`,inputId:`icondisplay`},null,8,[`modelValue`])]),t(`div`,ze,[o[6]||=t(`label`,{for:`templatedisplay`,class:`font-bold block mb-2`},` Custom Icon `,-1),c(S,{modelValue:u.templatedisplay,"onUpdate:modelValue":o[2]||=e=>u.templatedisplay=e,showIcon:``,fluid:``,iconDisplay:`input`,timeOnly:``,inputId:`templatedisplay`},{inputicon:_(e=>[t(`i`,{class:`pi pi-clock`,onClick:e.clickCallback},null,8,Be)]),_:1},8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var He=l(Fe,[[`render`,Ve]]),Ue={data(){return{value:null,code:{basic:`
<IftaLabel>
    <DatePicker v-model="value" inputId="date" showIcon iconDisplay="input" variant="filled" />
    <label for="date">Date</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <DatePicker v-model="value" inputId="date" showIcon iconDisplay="input" variant="filled" />
            <label for="date">Date</label>
        </IftaLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <DatePicker v-model="value" inputId="date" showIcon iconDisplay="input" variant="filled" />
            <label for="date">Date</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},We={class:`card flex justify-center`};function Ge(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),c(u,{to:`/iftalabel`},{default:_(()=>[...o[1]||=[n(`IftaLabel`,-1)]]),_:1}),o[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,We,[c(A,null,{default:_(()=>[c(S,{modelValue:d.value,"onUpdate:modelValue":o[0]||=e=>d.value=e,inputId:`date`,showIcon:``,iconDisplay:`input`,variant:`filled`},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`date`},`Date`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var Ke=l(Ue,[[`render`,Ge]]),qe={data(){return{code:{basic:`
import DatePicker from '@wawjs/vue-prime/datepicker';
`}}}};function Je(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ye=l(qe,[[`render`,Je]]),Xe={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" inline showWeek class="w-full sm:w-[30rem]" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" inline showWeek class="w-full sm:w-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" inline showWeek class="w-full sm:w-[30rem]" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},Ze={class:`card flex justify-center`};function Qe(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`DatePicker is displayed as a popup by default, add `),t(`i`,null,`inline`),n(` property to customize this behavior.`)],-1)]]),_:1},16),t(`div`,Ze,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,inline:``,showWeek:``,class:`w-full sm:w-[30rem]`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var $e=l(Xe,[[`render`,Qe]]),et={data(){return{date1:null,date2:null,code:{basic:`
<DatePicker v-model="date1" :invalid="!date1" placeholder="Date" />
<DatePicker v-model="date2" :invalid="!date2" variant="filled" placeholder="Date" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <DatePicker v-model="date1" :invalid="!date1" placeholder="Date" />
        <DatePicker v-model="date2" :invalid="!date2" variant="filled" placeholder="Date" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date1: null,
            date2: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <DatePicker v-model="date1" :invalid="!date1" placeholder="Date" />
        <DatePicker v-model="date2" :invalid="!date2" variant="filled" placeholder="Date" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date1 = ref(null);
const date2 = ref(null);
<\/script>
`}}}},tt={class:`card flex flex-wrap justify-center gap-4`};function nt(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,tt,[c(S,{modelValue:u.date1,"onUpdate:modelValue":o[0]||=e=>u.date1=e,invalid:!u.date1,placeholder:`Date`},null,8,[`modelValue`,`invalid`]),c(S,{modelValue:u.date2,"onUpdate:modelValue":o[1]||=e=>u.date2=e,invalid:!u.date2,variant:`filled`,placeholder:`Date`},null,8,[`modelValue`,`invalid`])]),c(x,{code:u.code},null,8,[`code`])],64)}var rt=l(et,[[`render`,nt]]),it={};function at(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[t(`p`,null,[r[1]||=n(`Locale for different languages and formats is defined globally, refer to the `,-1),d(h,{to:`/configuration/#locale`},{default:_(()=>[...r[0]||=[n(`PrimeVue Locale`,-1)]]),_:1}),r[2]||=n(` configuration for more information.`,-1)])]),_:1},16)}var ot=l(it,[[`render`,at]]),st={data(){return{date:null,minDate:null,maxDate:null,code:{basic:`
<DatePicker v-model="date" :minDate="minDate" :maxDate="maxDate" :manualInput="false" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" :minDate="minDate" :maxDate="maxDate" :manualInput="false" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null,
            minDate: null,
            maxDate: null
        };
    },
    created() {
        let today = new Date();
        let month = today.getMonth();
        let year = today.getFullYear();
        let prevMonth = month === 0 ? 11 : month - 1;
        let prevYear = prevMonth === 11 ? year - 1 : year;
        let nextMonth = month === 11 ? 0 : month + 1;
        let nextYear = nextMonth === 0 ? year + 1 : year;

        this.minDate = new Date();
        this.minDate.setMonth(prevMonth);
        this.minDate.setFullYear(prevYear);
        this.maxDate = new Date();
        this.maxDate.setMonth(nextMonth);
        this.maxDate.setFullYear(nextYear);
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" :minDate="minDate" :maxDate="maxDate" :manualInput="false" />
    </div>
</template>

<script setup>
import { ref } from "vue";

let today = new Date();
let month = today.getMonth();
let year = today.getFullYear();
let prevMonth = (month === 0) ? 11 : month -1;
let prevYear = (prevMonth === 11) ? year - 1 : year;
let nextMonth = (month === 11) ? 0 : month + 1;
let nextYear = (nextMonth === 0) ? year + 1 : year;

const date = ref();
const minDate = ref(new Date());
const maxDate = ref(new Date());

minDate.value.setMonth(prevMonth);
minDate.value.setFullYear(prevYear);
maxDate.value.setMonth(nextMonth);
maxDate.value.setFullYear(nextYear);
<\/script>
`}}},created(){let e=new Date,t=e.getMonth(),n=e.getFullYear(),r=t===0?11:t-1,i=r===11?n-1:n,a=t===11?0:t+1,o=a===0?n+1:n;this.minDate=new Date,this.minDate.setMonth(r),this.minDate.setFullYear(i),this.maxDate=new Date,this.maxDate.setMonth(a),this.maxDate.setFullYear(o)}},ct={class:`card flex justify-center`};function lt(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Boundaries for the permitted dates that can be entered are defined with `),t(`i`,null,`minDate`),n(` and `),t(`i`,null,`maxDate`),n(` properties.`)],-1)]]),_:1},16),t(`div`,ct,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,minDate:u.minDate,maxDate:u.maxDate,manualInput:!1},null,8,[`modelValue`,`minDate`,`maxDate`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ut=l(st,[[`render`,lt]]),dt={data(){return{dateTypeModel:null,stringTypeModel:null,code:{basic:`
<DatePicker v-model="dateTypeModel" />
<DatePicker v-model="stringTypeModel" updateModelType="string" />
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="datetype" class="font-bold block mb-2"> Date Type Model </label>
            <DatePicker v-model="dateTypeModel" fluid />
        </div>
        <div class="flex-auto">
            <label for="stringtype" class="font-bold block mb-2"> String Type Model </label>
            <DatePicker v-model="stringTypeModel" updateModelType="string" fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            dateTypeModel: null,
            stringTypeModel: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="datetype" class="font-bold block mb-2"> Date Type Model </label>
            <DatePicker v-model="dateTypeModel" fluid />
        </div>
        <div class="flex-auto">
            <label for="stringtype" class="font-bold block mb-2"> String Type Model </label>
            <DatePicker v-model="stringTypeModel" updateModelType="string" fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const dateTypeModel = ref();
const stringTypeModel = ref();
<\/script>
`}}}},ft={class:`card flex flex-wrap gap-4`},pt={class:`flex-auto`},mt={class:`flex-auto`};function ht(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`The `),t(`i`,null,`updateModelType`),n(` property controls the data type of the value. When set to `),t(`i`,null,`string`),n(` it returns a string representation of the date, when set to `),t(`i`,null,`date`),n(` (default) it returns a Date object.`)],-1)]]),_:1},16),t(`div`,ft,[t(`div`,pt,[o[3]||=t(`label`,{for:`datetype`,class:`font-bold block mb-2`},` Date Type Model `,-1),c(S,{modelValue:u.dateTypeModel,"onUpdate:modelValue":o[0]||=e=>u.dateTypeModel=e,fluid:``},null,8,[`modelValue`])]),t(`div`,mt,[o[4]||=t(`label`,{for:`stringtype`,class:`font-bold block mb-2`},` String Type Model `,-1),c(S,{modelValue:u.stringTypeModel,"onUpdate:modelValue":o[1]||=e=>u.stringTypeModel=e,updateModelType:`string`,fluid:``},null,8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var gt=l(dt,[[`render`,ht]]),_t={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" view="month" dateFormat="mm/yy" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" view="month" dateFormat="mm/yy" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" view="month" dateFormat="mm/yy" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},vt={class:`card flex justify-center`};function yt(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Month only picker is enabled by specifying `),t(`i`,null,`view`),n(` as `),t(`i`,null,`month`),n(` in addition to a suitable `),t(`i`,null,`dateFormat`),n(`.`)],-1)]]),_:1},16),t(`div`,vt,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,view:`month`,dateFormat:`mm/yy`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var bt=l(_t,[[`render`,yt]]),xt={data(){return{dates:null,code:{basic:`
<DatePicker v-model="dates" selectionMode="multiple" :manualInput="false" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="dates" selectionMode="multiple" :manualInput="false" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            dates: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="dates" selectionMode="multiple" :manualInput="false" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const dates = ref();
<\/script>
`}}}},St={class:`card flex justify-center`};function Ct(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`In order to choose multiple dates, set `),t(`i`,null,`selectionMode`),n(` as `),t(`i`,null,`multiple`),n(`. In this mode, the value binding should be an array.`)],-1)]]),_:1},16),t(`div`,St,[c(S,{modelValue:u.dates,"onUpdate:modelValue":o[0]||=e=>u.dates=e,selectionMode:`multiple`,manualInput:!1},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var wt=l(xt,[[`render`,Ct]]),Tt={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" :numberOfMonths="2" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" :numberOfMonths="2" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" :numberOfMonths="2" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},Et={class:`card flex justify-center`};function Dt(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Number of months to display is configured with the `),t(`i`,null,`numberOfMonths`),n(` property.`)],-1)]]),_:1},16),t(`div`,Et,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,numberOfMonths:2},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Ot=l(Tt,[[`render`,Dt]]),kt={data(){return{dates:null,code:{basic:`
<DatePicker v-model="dates" selectionMode="range" :manualInput="false" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="dates" selectionMode="range" :manualInput="false" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            dates: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="dates" selectionMode="range" :manualInput="false" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const dates = ref();
<\/script>
`}}}},At={class:`card flex justify-center`};function jt(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`A range of dates can be selected by defining `),t(`i`,null,`selectionMode`),n(` as `),t(`i`,null,`range`),n(`, in this case the bound value would be an array with two values where first date is the start of the range and second date is the end.`)],-1)]]),_:1},16),t(`div`,At,[c(S,{modelValue:u.dates,"onUpdate:modelValue":o[0]||=e=>u.dates=e,selectionMode:`range`,manualInput:!1},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Mt=l(kt,[[`render`,jt]]),Nt={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<DatePicker v-model="value1" size="small" placeholder="Small" showIcon iconDisplay="input" />
<DatePicker v-model="value2" placeholder="Normal" showIcon iconDisplay="input" />
<DatePicker v-model="value3" size="large" placeholder="Large" showIcon iconDisplay="input" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <DatePicker v-model="value1" size="small" placeholder="Small" showIcon iconDisplay="input" />
        <DatePicker v-model="value2" placeholder="Normal" showIcon iconDisplay="input" />
        <DatePicker v-model="value3" size="large" placeholder="Large" showIcon iconDisplay="input" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <DatePicker v-model="value1" size="small" placeholder="Small" showIcon iconDisplay="input" />
        <DatePicker v-model="value2" placeholder="Normal" showIcon iconDisplay="input" />
        <DatePicker v-model="value3" size="large" placeholder="Large" showIcon iconDisplay="input" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},Pt={class:`card flex flex-col items-center gap-4`};function Ft(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`DatePicker provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,Pt,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,size:`small`,placeholder:`Small`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,placeholder:`Normal`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,size:`large`,placeholder:`Large`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var It=l(Nt,[[`render`,Ft]]),Lt={data(){return{datetime12h:null,datetime24h:null,time:null,code:{basic:`
<DatePicker id="datepicker-12h" v-model="datetime12h" showTime hourFormat="12" fluid />
<DatePicker id="datepicker-24h" v-model="datetime24h" showTime hourFormat="24" fluid />
<DatePicker id="datepicker-timeonly" v-model="time" timeOnly fluid />
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="datepicker-12h" class="font-bold block mb-2"> 12h Format </label>
            <DatePicker id="datepicker-12h" v-model="datetime12h" showTime hourFormat="12" fluid />
        </div>
        <div class="flex-auto">
            <label for="datepicker-24h" class="font-bold block mb-2"> 24h Format </label>
            <DatePicker id="datepicker-24h" v-model="datetime24h" showTime hourFormat="24" fluid />
        </div>
        <div class="flex-auto">
            <label for="datepicker-timeonly" class="font-bold block mb-2"> Time Only </label>
            <DatePicker id="datepicker-timeonly" v-model="time" timeOnly fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            datetime12h: null,
            datetime24h: null,
            time: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-auto">
            <label for="datepicker-12h" class="font-bold block mb-2"> 12h Format </label>
            <DatePicker id="datepicker-12h" v-model="datetime12h" showTime hourFormat="12" fluid />
        </div>
        <div class="flex-auto">
            <label for="datepicker-24h" class="font-bold block mb-2"> 24h Format </label>
            <DatePicker id="datepicker-24h" v-model="datetime24h" showTime hourFormat="24" fluid />
        </div>
        <div class="flex-auto">
            <label for="datepicker-timeonly" class="font-bold block mb-2"> Time Only </label>
            <DatePicker id="datepicker-timeonly" v-model="time" timeOnly fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const datetime12h = ref();
const datetime24h = ref();
const time = ref();
<\/script>
`}}}},Rt={class:`card flex flex-wrap gap-4`},zt={class:`flex-auto`},Bt={class:`flex-auto`},Vt={class:`flex-auto`};function Ht(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`A time picker is displayed when `),t(`i`,null,`showTime`),n(` is enabled where 12/24 hour format is configured with `),t(`i`,null,`hourFormat`),n(` property. In case, only time needs to be selected, add `),t(`i`,null,`timeOnly`),n(` to hide the date section.`)],-1)]]),_:1},16),t(`div`,Rt,[t(`div`,zt,[o[4]||=t(`label`,{for:`datepicker-12h`,class:`font-bold block mb-2`},` 12h Format `,-1),c(S,{id:`datepicker-12h`,modelValue:u.datetime12h,"onUpdate:modelValue":o[0]||=e=>u.datetime12h=e,showTime:``,hourFormat:`12`,fluid:``},null,8,[`modelValue`])]),t(`div`,Bt,[o[5]||=t(`label`,{for:`datepicker-24h`,class:`font-bold block mb-2`},` 24h Format `,-1),c(S,{id:`datepicker-24h`,modelValue:u.datetime24h,"onUpdate:modelValue":o[1]||=e=>u.datetime24h=e,showTime:``,hourFormat:`24`,fluid:``},null,8,[`modelValue`])]),t(`div`,Vt,[o[6]||=t(`label`,{for:`datepicker-timeonly`,class:`font-bold block mb-2`},` Time Only `,-1),c(S,{id:`datepicker-timeonly`,modelValue:u.time,"onUpdate:modelValue":o[2]||=e=>u.time=e,timeOnly:``,fluid:``},null,8,[`modelValue`])])]),c(x,{code:u.code},null,8,[`code`])],64)}var Ut=l(Lt,[[`render`,Ht]]),Wt={data(){return{date:null,code:{basic:`
<DatePicker v-model="date" view="year" dateFormat="yy" />
`,options:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" view="year" dateFormat="yy" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            date: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <DatePicker v-model="date" view="year" dateFormat="yy" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const date = ref();
<\/script>
`}}}},Gt={class:`card flex justify-center`};function Kt(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specifying `),t(`i`,null,`view`),n(` as `),t(`i`,null,`year`),n(` in addition to a suitable `),t(`i`,null,`dateFormat`),n(` enables the year picker.`)],-1)]]),_:1},16),t(`div`,Gt,[c(S,{modelValue:u.date,"onUpdate:modelValue":o[0]||=e=>u.date=e,view:`year`,dateFormat:`yy`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var qt=l(Wt,[[`render`,Kt]]),$={data(){return{date:null,docs:[{data:F(`DatePicker`),key:`DatePicker`}]}}};function Jt(e,t,n,r,i,a){return p(),o(I,{docs:i.docs},{default:_(()=>[c(S,{modelValue:i.date,"onUpdate:modelValue":t[0]||=e=>i.date=e,showIcon:``,fluid:``,iconDisplay:`input`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Yt=l($,[[`render`,Jt]]),Xt={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Yt},{id:`pt.doc.datepicker`,label:`DatePicker PT Options`,component:j,data:F(`DatePicker`)}]}}},Zt={class:`doc-main`};function Qt(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Zt,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`DatePicker Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var $t=l(Xt,[[`render`,Qt]]),en={};function tn(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var nn=l(en,[[`render`,tn]]),rn={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:j,data:N(`DatePicker`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:j,data:P(`DatePicker`)},{id:`theming.preset`,label:`Built-in Presets`,component:L,data:`datepicker`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:nn}]}]}}},an={class:`doc-main`};function on(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,an,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`DatePicker Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var sn=l(rn,[[`render`,on]]),cn={data(){return{docs:[{id:`import`,label:`Import`,component:Ye},{id:`basic`,label:`Basic`,component:W},{id:`forms`,label:`Forms`,component:Pe},{id:`format`,label:`Format`,component:ke},{id:`locale`,label:`Locale`,component:ot},{id:`icon`,label:`Icon`,component:He},{id:`minmax`,label:`Min / Max`,component:ut},{id:`multiple`,label:`Multiple`,component:wt},{id:`range`,label:`Range`,component:Mt},{id:`button`,label:`Button Bar`,component:Z},{id:`time`,label:`Time`,component:Ut},{id:`monthpicker`,label:`Month Picker`,component:bt},{id:`yearpicker`,label:`Year Picker`,component:qt},{id:`multiplemonths`,label:`Multiple Months`,component:Ot},{id:`modeltype`,label:`Model Type`,component:gt},{id:`datetemplate`,label:`Date Template`,component:le},{id:`inline`,label:`Inline`,component:$e},{id:`floatlabel`,label:`Float Label`,component:xe},{id:`iftalabel`,label:`Ifta Label`,component:Ke},{id:`clearicon`,label:`Clear Icon`,component:ie},{id:`sizes`,label:`Sizes`,component:It},{id:`fluid`,label:`Fluid`,component:Te},{id:`filled`,label:`Filled`,component:_e},{id:`disabled`,label:`Disabled`,component:pe},{id:`invalid`,label:`Invalid`,component:rt},{id:`accessibility`,label:`Accessibility`,component:B}],ptComponent:$t,themingDoc:sn}}};function ln(e,t,n,r,i,a){return p(),o(M,{title:`Vue DatePicker Component`,header:`DatePicker`,description:`DatePicker is a form component for date inputs.`,componentDocs:i.docs,apiDocs:[`DatePicker`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var un=l(cn,[[`render`,ln]]);export{un as default};