import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./B1RdBbqO.js";import{t as h}from"./aWtJLJ76.js";import{t as g}from"./3ov5PR6A.js";import{t as _}from"./DZuPBnNS.js";import{t as v}from"./BDNMzG2s.js";import{s as y,t as b}from"#entry";import{n as x,r as S,t as C}from"./YJ0vMrr-.js";import{n as w,t as T}from"./UnDkH7mC.js";import{t as E}from"./DL-XYGXz.js";import{n as D,r as O,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as te}from"./TVEjftwL.js";import{a as j,c as M,f as N,l as P,p as F,t as I}from"./BGOawyKp.js";var L={data(){return{code:{basic:`
<label for="date1">Date</label>
<DatePicker inputId="date1" />

<span id="date2">Date</span>
<DatePicker aria-labelledby="date2" />

<DatePicker aria-label="Date" />
`}}}};function R(e,t,a,s,c,d){let m=p,h=E,g=S;return r(),i(g,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[13]||=l(`h3`,null,`Screen Reader`,-1),t[14]||=l(`p`,null,[u(` Value to describe the component can either be provided via `),l(`i`,null,`label`),u(` tag combined with `),l(`i`,null,`inputId`),u(` prop or using `),l(`i`,null,`aria-labelledby`),u(`, `),l(`i`,null,`aria-label`),u(` props. The input element has `),l(`i`,null,`combobox`),u(` role in addition to `),l(`i`,null,`aria-autocomplete`),u(` as "none", `),l(`i`,null,`aria-haspopup`),u(` as "dialog" and `),l(`i`,null,`aria-expanded`),u(` attributes. The relation between the input and the popup is created with `),l(`i`,null,`aria-controls`),u(` attribute that refers to the id of the popup. `)],-1),l(`p`,null,[t[1]||=u(` The optional datepicker button requires includes `,-1),t[2]||=l(`i`,null,`aria-haspopup`,-1),t[3]||=u(`, `,-1),t[4]||=l(`i`,null,`aria-expanded`,-1),t[5]||=u(` for states along with `,-1),t[6]||=l(`i`,null,`aria-controls`,-1),t[7]||=u(` to define the relation between the popup and the button. The value to read is retrieved from the `,-1),t[8]||=l(`i`,null,`chooseDate`,-1),t[9]||=u(` key of the aria property from the `,-1),f(m,{to:`/configuration/#locale`},{default:n(()=>[...t[0]||=[u(`locale`,-1)]]),_:1}),t[10]||=u(` API. This label is also used for the `,-1),t[11]||=l(`i`,null,`aria-label`,-1),t[12]||=u(` of the popup as well. When there is a value selected, it is formatted and appended to the label to be able to notify users about the current value. `,-1)]),t[15]||=l(`p`,null,[u(` Popup has a `),l(`i`,null,`dialog`),u(` role along with `),l(`i`,null,`aria-modal`),u(` and `),l(`i`,null,`aria-label`),u(`. The navigation buttons at the header has an `),l(`i`,null,`aria-label`),u(` retrieved from the `),l(`i`,null,`prevYear`),u(`, `),l(`i`,null,`nextYear`),u(`, `),l(`i`,null,`prevMonth`),u(`, `),l(`i`,null,`nextMonth`),u(`, `),l(`i`,null,`prevDecade`),u(` and `),l(`i`,null,`nextDecade`),u(` keys of the locale aria API. Similarly month picker button uses the `),l(`i`,null,`chooseMonth`),u(` and year picker button uses the `),l(`i`,null,`chooseYear`),u(` keys. `)],-1),t[16]||=l(`p`,null,[u(` Main date table uses `),l(`i`,null,`grid`),u(` role that contains th elements with `),l(`i`,null,`col`),u(` as the scope along with `),l(`i`,null,`abbr`),u(` tag resolving to the full name of the month. Each date cell has an `),l(`i`,null,`aria-label`),u(` referring to the full date value. Buttons at the footer utilize their readable labels as `),l(`i`,null,`aria-label`),u(` as well. Selected date also receives the `),l(`i`,null,`aria-selected`),u(` attribute. `)],-1),t[17]||=l(`p`,null,[u(` Timepicker spinner buttons get their labels for `),l(`i`,null,`aria-label`),u(` from the aria locale API using the `),l(`i`,null,`prevHour`),u(`, `),l(`i`,null,`nextHour`),u(`, `),l(`i`,null,`prevMinute`),u(`, `),l(`i`,null,`nextMinute`),u(`, `),l(`i`,null,`prevSecond`),u(`, `),l(`i`,null,`nextSecond`),u(`, `),l(`i`,null,`am`),u(` and `),l(`i`,null,`pm`),u(` keys. `)],-1),t[18]||=l(`p`,null,[u(`DatePicker also includes a hidden section that is only available to screen readers with `),l(`i`,null,`aria-live`),u(` as "polite". This element is updated when the selected date changes to instruct the user about the current date selected.`)],-1),f(h,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[19]||=l(`h3`,null,`Choose Date Button Keyboard Support`,-1),t[20]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Opens popup and moves focus to the selected date, if there is none focuses on today.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Opens popup and moves focus to the selected date, if there is none focuses on today.`)])])])],-1),t[21]||=l(`h3`,null,`Popup Keyboard Support`,-1),t[22]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`Closes the popup and moves focus to the input element.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the next focusable element within the popup.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the next focusable element within the popup.`)])])])],-1),t[23]||=l(`h3`,null,`Header Buttons Keyboard Support`,-1),t[24]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Triggers the button action.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Triggers the button action.`)])])])],-1),t[25]||=l(`h3`,null,`Date Grid Keyboard Support`,-1),t[26]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Selects the date, closes the popup and moves focus to the input element.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Closes the popup and moves focus to the input element.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`up arrow`)]),l(`td`,null,`Moves focus to the same day of the previous week.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`alt`),u(` + `),l(`i`,null,`up arrow`)]),l(`td`,null,`Closes the popup and moves focus to the input element.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`Moves focus to the same day of the next week.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`right arrow`)]),l(`td`,null,`Moves focus to the next day.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`left arrow`)]),l(`td`,null,`Moves focus to the previous day.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`home`)]),l(`td`,null,`Moves focus to the first day of the current week.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`end`)]),l(`td`,null,`Moves focus to the last day of the current week.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`page up`)]),l(`td`,null,`Changes the date to previous month in date picker mode. Moves to previous year in month picker mode and previous decade in year picker.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`page up`)]),l(`td`,null,`Changes the date to previous year in date picker mode. Has no effect in month or year picker.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`page down`)]),l(`td`,null,`Changes the date to next month in date picker mode. Moves to next year in month picker mode and next decade in year picker.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`page down`)]),l(`td`,null,`Changes the date to next year in date picker mode. Has no effect in month or year picker.`)])])])],-1),t[27]||=l(`h3`,null,`Footer Buttons Keyboard Support`,-1),t[28]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Triggers the button action.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Triggers the button action.`)])])])],-1)]),_:1},16)}var z=v(L,[[`render`,R]]),B={data(){return{date:null,code:{basic:`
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
`}}}},V={class:`card flex justify-center`};function H(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`DatePicker is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,V,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var U=v(B,[[`render`,H]]),W={data(){return{date:null,dates:null,code:{basic:`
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
`}}}},G={class:`card flex justify-center gap-4 flex-wrap`},K={class:`flex justify-between w-full`},q={class:`flex gap-2`},J={class:`flex gap-2`};function Y(e,i,a,o,p,h){let g=S,_=m,v=b,y=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(`When `),l(`i`,null,`showButtonBar`),u(` is present, today and clear buttons are displayed at the footer. The content can be fully customized with the `),l(`i`,null,`buttonbar`),u(` slot as well.`)],-1)]]),_:1},16),l(`div`,G,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,showButtonBar:``,placeholder:`Basic`},null,8,[`modelValue`]),f(_,{modelValue:p.dates,"onUpdate:modelValue":i[1]||=e=>p.dates=e,showButtonBar:``,placeholder:`Customized`,selectionMode:`range`,manualInput:!1},{buttonbar:n(({todayCallback:e,clearCallback:t})=>[l(`div`,K,[l(`div`,q,[f(v,{size:`small`,label:`Exact`,severity:`secondary`}),f(v,{size:`small`,label:`Flexible`,severity:`secondary`})]),l(`div`,J,[f(v,{size:`small`,label:`Today`,onClick:e,variant:`outlined`},null,8,[`onClick`]),f(v,{size:`small`,icon:`pi pi-times`,severity:`danger`,variant:`text`,onClick:t},null,8,[`onClick`])])])]),_:1},8,[`modelValue`])]),f(y,{code:p.code},null,8,[`code`])],64)}var X=v(W,[[`render`,Y]]),Z={data(){return{date:null,code:{basic:`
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
`}}}},Q={class:`card flex justify-center`};function ne(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`showClear`),u(` is enabled, a clear icon is added to reset the DatePicker.`)],-1)]]),_:1},16),l(`div`,Q,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,showClear:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var re=v(Z,[[`render`,ne]]),ie={data(){return{date:null,code:{basic:`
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
`}}}},ae={class:`card flex justify-center`},oe={key:0,style:{"text-decoration":`line-through`}};function se(i,a,o,p,h,g){let _=S,v=m,y=E;return r(),s(c,null,[f(_,t(d(i.$attrs)),{default:n(()=>[...a[1]||=[l(`p`,null,[u(`Custom content can be placed inside date cells with the `),l(`i`,null,`date`),u(` slot that takes a Date as a parameter.`)],-1)]]),_:1},16),l(`div`,ae,[f(v,{modelValue:h.date,"onUpdate:modelValue":a[0]||=e=>h.date=e},{date:n(t=>[t.date.day>10&&t.date.day<15?(r(),s(`strong`,oe,e(t.date.day),1)):(r(),s(c,{key:1},[u(e(t.date.day),1)],64))]),_:1},8,[`modelValue`])]),f(y,{code:h.code},null,8,[`code`])],64)}var ce=v(ie,[[`render`,se]]),le={data(){return{date:null,code:{basic:`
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
`}}}},ue={class:`card flex justify-center`};function de(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`DatePicker is used a controlled input component with `),l(`i`,null,`v-model`),u(` property.`)],-1)]]),_:1},16),l(`div`,ue,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,disabled:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var fe=v(le,[[`render`,de]]),pe={data(){return{date:null,code:{basic:`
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
`}}}},me={class:`card flex justify-center`};function he(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Specify the `),l(`i`,null,`variant`),u(` property as `),l(`i`,null,`filled`),u(` to display the component with a higher visual emphasis than the default `),l(`i`,null,`outlined`),u(` style.`)],-1)]]),_:1},16),l(`div`,me,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,variant:`filled`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var ge=v(pe,[[`render`,he]]),_e={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},ve={class:`card flex flex-wrap justify-center items-end gap-4`};function ye(e,i,a,o,p,g){let _=y,v=S,b=m,x=h,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[4]||=u(`A floating label appears on top of the input field when focused. Visit `,-1),f(_,{to:`/floatlabel`},{default:n(()=>[...i[3]||=[u(`FloatLabel`,-1)]]),_:1}),i[5]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,ve,[f(x,null,{default:n(()=>[f(b,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,inputId:`over_label`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),i[6]||=l(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),f(x,{variant:`in`},{default:n(()=>[f(b,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,inputId:`in_label`,showIcon:``,iconDisplay:`input`,variant:`filled`},null,8,[`modelValue`]),i[7]||=l(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),f(x,{variant:`on`},{default:n(()=>[f(b,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,inputId:`on_label`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),i[8]||=l(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var be=v(_e,[[`render`,ye]]),xe={data(){return{date:null,code:{basic:`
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
`}}}},Se={class:`card`};function Ce(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`fluid`),u(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),l(`div`,Se,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,fluid:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var we=v(xe,[[`render`,Ce]]),Te={data(){return{date:null,code:{basic:`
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
`}}}},Ee={class:`card flex justify-center`};function De(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Default date format is `),l(`i`,null,`mm/dd/yy`),u(` which can be customized using the `),l(`i`,null,`dateFormat`),u(` property. Following options can be a part of the format.`)],-1),l(`ul`,{class:`mb-6 leading-loose`},[l(`li`,null,[l(`i`,null,`d`),u(` - day of month (no leading zero)`)]),l(`li`,null,[l(`i`,null,`dd`),u(` - day of month (two digit)`)]),l(`li`,null,[l(`i`,null,`o`),u(` - day of the year (no leading zeros)`)]),l(`li`,null,[l(`i`,null,`oo`),u(` - day of the year (three digit)`)]),l(`li`,null,[l(`i`,null,`D`),u(` - day name short`)]),l(`li`,null,[l(`i`,null,`DD`),u(` - day name long`)]),l(`li`,null,[l(`i`,null,`m`),u(` - month of year (no leading zero)`)]),l(`li`,null,[l(`i`,null,`mm`),u(` - month of year (two digit)`)]),l(`li`,null,[l(`i`,null,`M`),u(` - month name short`)]),l(`li`,null,[l(`i`,null,`MM`),u(` - month name long`)]),l(`li`,null,[l(`i`,null,`y`),u(` - year (two digit)`)]),l(`li`,null,[l(`i`,null,`yy`),u(` - year (four digit)`)]),l(`li`,null,[l(`i`,null,`@`),u(` - Unix timestamp (ms since 01/01/1970)`)]),l(`li`,null,[l(`i`,null,`!`),u(` - Windows ticks (100ns since 01/01/0001)`)]),l(`li`,null,[l(`i`,null,`'...'`),u(` - literal text`)]),l(`li`,null,[l(`i`,null,`''`),u(` - single quote`)]),l(`li`,null,[l(`i`,null,`anything else`),u(` - literal text`)])],-1)]]),_:1},16),l(`div`,Ee,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,dateFormat:`dd/mm/yy`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Oe=v(Te,[[`render`,De]]),ke={data(){return{initialValues:{date:``},resolver:F(M({date:P(e=>e===``||e===null?null:new Date(e),N([j(),I().refine(e=>e!==null,{message:`Date is required.`})]))})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Ae={class:`card flex justify-center`},je={class:`flex flex-col gap-1`};function Me(o,h,g,v,y,x){let C=p,w=S,T=m,D=_,O=b,k=te,A=E;return r(),s(c,null,[f(w,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[h[1]||=u(`DatePicker integrates seamlessly with the `,-1),f(C,{to:`/forms`},{default:n(()=>[...h[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),h[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,Ae,[f(k,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:x.onFormSubmit,class:`flex flex-col gap-4`},{default:n(t=>[l(`div`,je,[f(T,{name:`date`,fluid:``}),t.date?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.date.error?.message),1)]),_:2},1024)):a(``,!0)]),f(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Ne=v(ke,[[`render`,Me]]),Pe={data(){return{buttondisplay:null,icondisplay:null,templatedisplay:null,code:{basic:`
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
`}}}},Fe={class:`card flex flex-wrap gap-4`},Ie={class:`flex-auto`},Le={class:`flex-auto`},Re={class:`flex-auto`},ze=[`onClick`];function Be(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`An additional icon is displayed next to the input field when `),l(`i`,null,`showIcon`),u(` is present.`)],-1)]]),_:1},16),l(`div`,Fe,[l(`div`,Ie,[i[4]||=l(`label`,{for:`buttondisplay`,class:`font-bold block mb-2`},` Button `,-1),f(_,{modelValue:p.buttondisplay,"onUpdate:modelValue":i[0]||=e=>p.buttondisplay=e,showIcon:``,fluid:``,showOnFocus:!1,inputId:`buttondisplay`},null,8,[`modelValue`])]),l(`div`,Le,[i[5]||=l(`label`,{for:`icondisplay`,class:`font-bold block mb-2`},` Default Icon `,-1),f(_,{modelValue:p.icondisplay,"onUpdate:modelValue":i[1]||=e=>p.icondisplay=e,showIcon:``,fluid:``,iconDisplay:`input`,inputId:`icondisplay`},null,8,[`modelValue`])]),l(`div`,Re,[i[6]||=l(`label`,{for:`templatedisplay`,class:`font-bold block mb-2`},` Custom Icon `,-1),f(_,{modelValue:p.templatedisplay,"onUpdate:modelValue":i[2]||=e=>p.templatedisplay=e,showIcon:``,fluid:``,iconDisplay:`input`,timeOnly:``,inputId:`templatedisplay`},{inputicon:n(e=>[l(`i`,{class:`pi pi-clock`,onClick:e.clickCallback},null,8,ze)]),_:1},8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var Ve=v(Pe,[[`render`,Be]]),He={data(){return{value:null,code:{basic:`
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
`}}}},Ue={class:`card flex justify-center`};function We(e,i,a,o,p,h){let _=y,v=S,b=m,x=g,C=E;return r(),s(c,null,[f(v,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[i[2]||=u(`IftaLabel is used to create infield top aligned labels. Visit `,-1),f(_,{to:`/iftalabel`},{default:n(()=>[...i[1]||=[u(`IftaLabel`,-1)]]),_:1}),i[3]||=u(` documentation for more information.`,-1)])]),_:1},16),l(`div`,Ue,[f(x,null,{default:n(()=>[f(b,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,inputId:`date`,showIcon:``,iconDisplay:`input`,variant:`filled`},null,8,[`modelValue`]),i[4]||=l(`label`,{for:`date`},`Date`,-1)]),_:1})]),f(C,{code:p.code},null,8,[`code`])],64)}var Ge=v(He,[[`render`,We]]),Ke={data(){return{code:{basic:`
import DatePicker from '@wawjs/vue-prime/datepicker';
`}}}};function qe(e,n,i,a,o,l){let u=S,p=E;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Je=v(Ke,[[`render`,qe]]),Ye={data(){return{date:null,code:{basic:`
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
`}}}},Xe={class:`card flex justify-center`};function Ze(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`DatePicker is displayed as a popup by default, add `),l(`i`,null,`inline`),u(` property to customize this behavior.`)],-1)]]),_:1},16),l(`div`,Xe,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,inline:``,showWeek:``,class:`w-full sm:w-[30rem]`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Qe=v(Ye,[[`render`,Ze]]),$e={data(){return{date1:null,date2:null,code:{basic:`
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
`}}}},et={class:`card flex flex-wrap justify-center gap-4`};function tt(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(`Invalid state is displayed using the `),l(`i`,null,`invalid`),u(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),l(`div`,et,[f(_,{modelValue:p.date1,"onUpdate:modelValue":i[0]||=e=>p.date1=e,invalid:!p.date1,placeholder:`Date`},null,8,[`modelValue`,`invalid`]),f(_,{modelValue:p.date2,"onUpdate:modelValue":i[1]||=e=>p.date2=e,invalid:!p.date2,variant:`filled`,placeholder:`Date`},null,8,[`modelValue`,`invalid`])]),f(v,{code:p.code},null,8,[`code`])],64)}var nt=v($e,[[`render`,tt]]),rt={};function it(e,a){let o=p,s=S;return r(),i(s,t(d(e.$attrs)),{default:n(()=>[l(`p`,null,[a[1]||=u(`Locale for different languages and formats is defined globally, refer to the `,-1),f(o,{to:`/configuration/#locale`},{default:n(()=>[...a[0]||=[u(`PrimeVue Locale`,-1)]]),_:1}),a[2]||=u(` configuration for more information.`,-1)])]),_:1},16)}var at=v(rt,[[`render`,it]]),ot={data(){return{date:null,minDate:null,maxDate:null,code:{basic:`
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
`}}},created(){let e=new Date,t=e.getMonth(),n=e.getFullYear(),r=t===0?11:t-1,i=r===11?n-1:n,a=t===11?0:t+1,o=a===0?n+1:n;this.minDate=new Date,this.minDate.setMonth(r),this.minDate.setFullYear(i),this.maxDate=new Date,this.maxDate.setMonth(a),this.maxDate.setFullYear(o)}},st={class:`card flex justify-center`};function ct(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Boundaries for the permitted dates that can be entered are defined with `),l(`i`,null,`minDate`),u(` and `),l(`i`,null,`maxDate`),u(` properties.`)],-1)]]),_:1},16),l(`div`,st,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,minDate:p.minDate,maxDate:p.maxDate,manualInput:!1},null,8,[`modelValue`,`minDate`,`maxDate`])]),f(v,{code:p.code},null,8,[`code`])],64)}var lt=v(ot,[[`render`,ct]]),ut={data(){return{dateTypeModel:null,stringTypeModel:null,code:{basic:`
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
`}}}},dt={class:`card flex flex-wrap gap-4`},ft={class:`flex-auto`},pt={class:`flex-auto`};function mt(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[2]||=[l(`p`,null,[u(`The `),l(`i`,null,`updateModelType`),u(` property controls the data type of the value. When set to `),l(`i`,null,`string`),u(` it returns a string representation of the date, when set to `),l(`i`,null,`date`),u(` (default) it returns a Date object.`)],-1)]]),_:1},16),l(`div`,dt,[l(`div`,ft,[i[3]||=l(`label`,{for:`datetype`,class:`font-bold block mb-2`},` Date Type Model `,-1),f(_,{modelValue:p.dateTypeModel,"onUpdate:modelValue":i[0]||=e=>p.dateTypeModel=e,fluid:``},null,8,[`modelValue`])]),l(`div`,pt,[i[4]||=l(`label`,{for:`stringtype`,class:`font-bold block mb-2`},` String Type Model `,-1),f(_,{modelValue:p.stringTypeModel,"onUpdate:modelValue":i[1]||=e=>p.stringTypeModel=e,updateModelType:`string`,fluid:``},null,8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var ht=v(ut,[[`render`,mt]]),gt={data(){return{date:null,code:{basic:`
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
`}}}},_t={class:`card flex justify-center`};function vt(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Month only picker is enabled by specifying `),l(`i`,null,`view`),u(` as `),l(`i`,null,`month`),u(` in addition to a suitable `),l(`i`,null,`dateFormat`),u(`.`)],-1)]]),_:1},16),l(`div`,_t,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,view:`month`,dateFormat:`mm/yy`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var yt=v(gt,[[`render`,vt]]),bt={data(){return{dates:null,code:{basic:`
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
`}}}},xt={class:`card flex justify-center`};function St(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`In order to choose multiple dates, set `),l(`i`,null,`selectionMode`),u(` as `),l(`i`,null,`multiple`),u(`. In this mode, the value binding should be an array.`)],-1)]]),_:1},16),l(`div`,xt,[f(_,{modelValue:p.dates,"onUpdate:modelValue":i[0]||=e=>p.dates=e,selectionMode:`multiple`,manualInput:!1},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Ct=v(bt,[[`render`,St]]),wt={data(){return{date:null,code:{basic:`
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
`}}}},Tt={class:`card flex justify-center`};function Et(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Number of months to display is configured with the `),l(`i`,null,`numberOfMonths`),u(` property.`)],-1)]]),_:1},16),l(`div`,Tt,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,numberOfMonths:2},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Dt=v(wt,[[`render`,Et]]),Ot={data(){return{dates:null,code:{basic:`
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
`}}}},kt={class:`card flex justify-center`};function At(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`A range of dates can be selected by defining `),l(`i`,null,`selectionMode`),u(` as `),l(`i`,null,`range`),u(`, in this case the bound value would be an array with two values where first date is the start of the range and second date is the end.`)],-1)]]),_:1},16),l(`div`,kt,[f(_,{modelValue:p.dates,"onUpdate:modelValue":i[0]||=e=>p.dates=e,selectionMode:`range`,manualInput:!1},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var jt=v(Ot,[[`render`,At]]),Mt={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},Nt={class:`card flex flex-col items-center gap-4`};function Pt(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`DatePicker provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,Nt,[f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,size:`small`,placeholder:`Small`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,placeholder:`Normal`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`]),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,size:`large`,placeholder:`Large`,showIcon:``,iconDisplay:`input`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Ft=v(Mt,[[`render`,Pt]]),It={data(){return{datetime12h:null,datetime24h:null,time:null,code:{basic:`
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
`}}}},Lt={class:`card flex flex-wrap gap-4`},Rt={class:`flex-auto`},zt={class:`flex-auto`},Bt={class:`flex-auto`};function Vt(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`A time picker is displayed when `),l(`i`,null,`showTime`),u(` is enabled where 12/24 hour format is configured with `),l(`i`,null,`hourFormat`),u(` property. In case, only time needs to be selected, add `),l(`i`,null,`timeOnly`),u(` to hide the date section.`)],-1)]]),_:1},16),l(`div`,Lt,[l(`div`,Rt,[i[4]||=l(`label`,{for:`datepicker-12h`,class:`font-bold block mb-2`},` 12h Format `,-1),f(_,{id:`datepicker-12h`,modelValue:p.datetime12h,"onUpdate:modelValue":i[0]||=e=>p.datetime12h=e,showTime:``,hourFormat:`12`,fluid:``},null,8,[`modelValue`])]),l(`div`,zt,[i[5]||=l(`label`,{for:`datepicker-24h`,class:`font-bold block mb-2`},` 24h Format `,-1),f(_,{id:`datepicker-24h`,modelValue:p.datetime24h,"onUpdate:modelValue":i[1]||=e=>p.datetime24h=e,showTime:``,hourFormat:`24`,fluid:``},null,8,[`modelValue`])]),l(`div`,Bt,[i[6]||=l(`label`,{for:`datepicker-timeonly`,class:`font-bold block mb-2`},` Time Only `,-1),f(_,{id:`datepicker-timeonly`,modelValue:p.time,"onUpdate:modelValue":i[2]||=e=>p.time=e,timeOnly:``,fluid:``},null,8,[`modelValue`])])]),f(v,{code:p.code},null,8,[`code`])],64)}var Ht=v(It,[[`render`,Vt]]),Ut={data(){return{date:null,code:{basic:`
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
`}}}},Wt={class:`card flex justify-center`};function Gt(e,i,a,o,p,h){let g=S,_=m,v=E;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Specifying `),l(`i`,null,`view`),u(` as `),l(`i`,null,`year`),u(` in addition to a suitable `),l(`i`,null,`dateFormat`),u(` enables the year picker.`)],-1)]]),_:1},16),l(`div`,Wt,[f(_,{modelValue:p.date,"onUpdate:modelValue":i[0]||=e=>p.date=e,view:`year`,dateFormat:`yy`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Kt=v(Ut,[[`render`,Gt]]),qt={data(){return{date:null,docs:[{data:k(`DatePicker`),key:`DatePicker`}]}}};function $(e,t,a,o,s,c){let l=m,u=A;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.date,"onUpdate:modelValue":t[0]||=e=>s.date=e,showIcon:``,fluid:``,iconDisplay:`input`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Jt=v(qt,[[`render`,$]]),Yt={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Jt},{id:`pt.doc.datepicker`,label:`DatePicker PT Options`,component:w,data:k(`DatePicker`)}]}}},Xt={class:`doc-main`};function Zt(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,Xt,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`DatePicker Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Qt=v(Yt,[[`render`,Zt]]),$t={};function en(e,a){let o=S;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var tn=v($t,[[`render`,en]]),nn={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:w,data:D(`DatePicker`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:w,data:O(`DatePicker`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`datepicker`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:tn}]}]}}},rn={class:`doc-main`};function an(e,t,n,i,a,o){let u=x,d=C;return r(),s(c,null,[l(`div`,rn,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`DatePicker Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var on=v(nn,[[`render`,an]]),sn={data(){return{docs:[{id:`import`,label:`Import`,component:Je},{id:`basic`,label:`Basic`,component:U},{id:`forms`,label:`Forms`,component:Ne},{id:`format`,label:`Format`,component:Oe},{id:`locale`,label:`Locale`,component:at},{id:`icon`,label:`Icon`,component:Ve},{id:`minmax`,label:`Min / Max`,component:lt},{id:`multiple`,label:`Multiple`,component:Ct},{id:`range`,label:`Range`,component:jt},{id:`button`,label:`Button Bar`,component:X},{id:`time`,label:`Time`,component:Ht},{id:`monthpicker`,label:`Month Picker`,component:yt},{id:`yearpicker`,label:`Year Picker`,component:Kt},{id:`multiplemonths`,label:`Multiple Months`,component:Dt},{id:`modeltype`,label:`Model Type`,component:ht},{id:`datetemplate`,label:`Date Template`,component:ce},{id:`inline`,label:`Inline`,component:Qe},{id:`floatlabel`,label:`Float Label`,component:be},{id:`iftalabel`,label:`Ifta Label`,component:Ge},{id:`clearicon`,label:`Clear Icon`,component:re},{id:`sizes`,label:`Sizes`,component:Ft},{id:`fluid`,label:`Fluid`,component:we},{id:`filled`,label:`Filled`,component:ge},{id:`disabled`,label:`Disabled`,component:fe},{id:`invalid`,label:`Invalid`,component:nt},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:Qt,themingDoc:on}}};function cn(e,t,n,a,o,s){let c=T;return r(),i(c,{title:`Vue DatePicker Component`,header:`DatePicker`,description:`DatePicker is a form component for date inputs.`,componentDocs:o.docs,apiDocs:[`DatePicker`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ln=v(sn,[[`render`,cn]]);export{ln as default};