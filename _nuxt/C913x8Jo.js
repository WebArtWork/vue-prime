//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,h as c,jr as l,lr as u,nr as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./DNhZyKK3.js";import{t as _}from"./CXb2Ka0N.js";import{t as v}from"./CedwN2Mo.js";import{t as y}from"./DOkw7HVA.js";import{t as b}from"./C3vrpcXY.js";import{t as ee}from"./7Xmd6W4m.js";import{r as x,t as S}from"./CX0eGGVu.js";import{n as C,r as w,t as T}from"./BVho7Rb6.js";import{t as E}from"./DPxNq1LU.js";import{t as D}from"./D16u7m1l.js";var O={};function k(e,n){return u(),a(m,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[...n[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,`IconField and InputIcon do not require any roles and attributes.`,-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Components does not include any interactive elements.`,-1)]]),_:1},16)}var A=s(O,[[`render`,k]]),j={data(){return{value1:null,value2:null,code:{basic:`
<IconField>
    <InputIcon class="pi pi-search" />
    <InputText v-model="value1" placeholder="Search" />
</IconField>

<IconField>
    <InputText v-model="value2" variant="filled" />
    <InputIcon class="pi pi-spin pi-spinner" />
</IconField>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="value1" placeholder="Search" />
        </IconField>

        <IconField>
            <InputText v-model="value2" variant="filled" />
            <InputIcon class="pi pi-spin pi-spinner" />
        </IconField>
    </div>
</template>

<script setup>
export default {
    data() {
        return {
            value1: null,
            value2: null
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="value1" placeholder="Search" />
        </IconField>

        <IconField>
            <InputText v-model="value2" variant="filled" />
            <InputIcon class="pi pi-spin pi-spinner" />
        </IconField>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
<\/script>
`}}}},M={class:`card flex flex-wrap justify-center gap-4`};function N(a,s,c,d,p,h){return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[...s[2]||=[t(`p`,null,[t(`i`,null,`IconField`),n(` wraps the `),t(`i`,null,`InputIcon`),n(` and the input field component.`)],-1)]]),_:1},16),t(`div`,M,[o(g,null,{default:f(()=>[o(_,{class:`pi pi-search`}),o(v,{modelValue:p.value1,"onUpdate:modelValue":s[0]||=e=>p.value1=e,placeholder:`Search`},null,8,[`modelValue`])]),_:1}),o(g,null,{default:f(()=>[o(v,{modelValue:p.value2,"onUpdate:modelValue":s[1]||=e=>p.value2=e,variant:`filled`},null,8,[`modelValue`]),o(_,{class:`pi pi-spin pi-spinner`})]),_:1})]),o(y,{code:p.code},null,8,[`code`])],64)}var P=s(j,[[`render`,N]]),F={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel>
    <IconField>
        <InputIcon class="pi pi-search" />
        <InputText id="over_label" v-model="value1" autocomplete="off" />
    </IconField>
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <IconField>
        <InputIcon class="pi pi-search" />
        <InputText id="in_label" v-model="value2" autocomplete="off" variant="filled" />
    </IconField>
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <IconField>
        <InputIcon class="pi pi-search" />
        <InputText id="on_label" v-model="value3" autocomplete="off" />
    </IconField>
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <IconField>
                <InputIcon class="pi pi-search" />
                <InputText id="over_label" v-model="value1" autocomplete="off" />
            </IconField>
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <IconField>
                <InputIcon class="pi pi-search" />
                <InputText id="in_label" v-model="value2" autocomplete="off" variant="filled" />
            </IconField>
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <IconField>
                <InputIcon class="pi pi-search" />
                <InputText id="on_label" v-model="value3" autocomplete="off" />
            </IconField>
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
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
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <IconField>
                <InputIcon class="pi pi-search" />
                <InputText id="over_label" v-model="value1" autocomplete="off" />
            </IconField>
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <IconField>
                <InputIcon class="pi pi-search" />
                <InputText id="in_label" v-model="value2" autocomplete="off" variant="filled" />
            </IconField>
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <IconField>
                <InputIcon class="pi pi-search" />
                <InputText id="on_label" v-model="value3" autocomplete="off" />
            </IconField>
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},I={class:`card flex flex-wrap justify-center items-end gap-4`};function L(a,s,d,p,h,ee){return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[t(`p`,null,[s[4]||=n(`FloatLabel visually integrates a label with its form element. Visit `,-1),o(c,{to:`/floatlabel`},{default:f(()=>[...s[3]||=[n(`FloatLabel`,-1)]]),_:1}),s[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,I,[o(b,null,{default:f(()=>[o(g,null,{default:f(()=>[o(_,{class:`pi pi-search`}),o(v,{id:`over_label`,modelValue:h.value1,"onUpdate:modelValue":s[0]||=e=>h.value1=e,autocomplete:`off`},null,8,[`modelValue`])]),_:1}),s[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),o(b,{variant:`in`},{default:f(()=>[o(g,null,{default:f(()=>[o(_,{class:`pi pi-search`}),o(v,{id:`in_label`,modelValue:h.value2,"onUpdate:modelValue":s[1]||=e=>h.value2=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`])]),_:1}),s[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),o(b,{variant:`on`},{default:f(()=>[o(g,null,{default:f(()=>[o(_,{class:`pi pi-search`}),o(v,{id:`on_label`,modelValue:h.value3,"onUpdate:modelValue":s[2]||=e=>h.value3=e,autocomplete:`off`},null,8,[`modelValue`])]),_:1}),s[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),o(y,{code:h.code},null,8,[`code`])],64)}var R=s(F,[[`render`,L]]),z={data(){return{value:null,code:{basic:`
<IftaLabel>
    <IconField>
        <InputIcon class="pi pi-user" />
        <InputText id="username" v-model="value" variant="filled" />
    </IconField>
    <label for="username">Username</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <IconField>
                <InputIcon class="pi pi-user" />
                <InputText id="username" v-model="value" variant="filled" />
            </IconField>
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script setup>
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
            <IconField>
                <InputIcon class="pi pi-user" />
                <InputText id="username" v-model="value" variant="filled" />
            </IconField>
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},B={class:`card flex justify-center`};function V(a,s,d,p,h,b){return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[t(`p`,null,[s[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),o(c,{to:`/iftalabel`},{default:f(()=>[...s[1]||=[n(`IftaLabel`,-1)]]),_:1}),s[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,B,[o(ee,null,{default:f(()=>[o(g,null,{default:f(()=>[o(_,{class:`pi pi-user`}),o(v,{id:`username`,modelValue:h.value,"onUpdate:modelValue":s[0]||=e=>h.value=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`])]),_:1}),s[4]||=t(`label`,{for:`username`},`Username`,-1)]),_:1})]),o(y,{code:h.code},null,8,[`code`])],64)}var H=s(z,[[`render`,V]]),U={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<IconField>
    <InputIcon class="pi pi-search" />
    <InputText v-model="value1" placeholder="Small" size="small" />
</IconField>

<IconField>
    <InputIcon class="pi pi-search" />
    <InputText v-model="value2" placeholder="Normal" />
</IconField>

<IconField>
    <InputText v-model="value3" placeholder="Large" size="large" />
    <InputIcon class="pi pi-spin pi-spinner" />
</IconField>
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="value1" placeholder="Small" size="small" />
        </IconField>

        <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="value2" placeholder="Normal" />
        </IconField>

        <IconField>
            <InputText v-model="value3" placeholder="Large" size="large" />
            <InputIcon class="pi pi-spin pi-spinner" />
        </IconField>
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
        <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="value1" placeholder="Small" size="small" />
        </IconField>

        <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="value2" placeholder="Normal" />
        </IconField>

        <IconField>
            <InputText v-model="value3" placeholder="Large" size="large" />
            <InputIcon class="pi pi-spin pi-spinner" />
        </IconField>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},te={class:`card flex flex-col items-center gap-4`};function W(n,a,s,c,d,p){return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[3]||=[t(`p`,null,`IconField is compatible with the size setting of the input field.`,-1)]]),_:1},16),t(`div`,te,[o(g,null,{default:f(()=>[o(_,{class:`pi pi-search`}),o(v,{modelValue:d.value1,"onUpdate:modelValue":a[0]||=e=>d.value1=e,placeholder:`Small`,size:`small`},null,8,[`modelValue`])]),_:1}),o(g,null,{default:f(()=>[o(v,{modelValue:d.value2,"onUpdate:modelValue":a[1]||=e=>d.value2=e,placeholder:`Normal`},null,8,[`modelValue`]),o(_,{class:`pi pi-user`})]),_:1}),o(g,null,{default:f(()=>[o(_,{class:`pi pi-lock`}),o(v,{modelValue:d.value3,"onUpdate:modelValue":a[2]||=e=>d.value3=e,placeholder:`Large`,size:`large`},null,8,[`modelValue`]),o(_,{class:`pi pi-spin pi-spinner`})]),_:1})]),o(y,{code:d.code},null,8,[`code`])],64)}var G=s(U,[[`render`,W]]),K={data(){return{code:{basic:`
import IconField from '@wawjs/vue-prime/iconfield';
import InputIcon from '@wawjs/vue-prime/inputicon';
`}}}};function q(t,n,a,s,c,d){return u(),e(i,null,[o(m,l(r(t.$attrs)),null,16),o(y,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var J=s(K,[[`render`,q]]),Y={data(){return{value:null,code:{basic:`
<IconField>
    <InputIcon>
        <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="..." fill="var(--p-primary-color)" />
            <path d="..." fill="var(--p-text-color)" />
        </svg>
    </InputIcon>
    <InputText v-model="value" placeholder="Search" />
</IconField>
`,options:`
<template>
    <div class="card flex justify-center">
        <IconField>
            <InputIcon>
                <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="..." fill="var(--p-primary-color)" />
                    <path d="..." fill="var(--p-text-color)" />
                </svg>
            </InputIcon>
            <InputText v-model="value" placeholder="Search" />
        </IconField>
    </div>
</template>

<script setup>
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
        <IconField>
            <InputIcon>
                <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="..." fill="var(--p-primary-color)" />
                    <path d="..." fill="var(--p-text-color)" />
                </svg>
            </InputIcon>
            <InputText v-model="value" placeholder="Search" />
        </IconField>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},X={class:`card flex justify-center`};function Z(n,a,s,c,d,p){return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[1]||=[t(`p`,null,`Custom content inside an InputIcon is defined as children.`,-1)]]),_:1},16),t(`div`,X,[o(g,null,{default:f(()=>[o(_,null,{default:f(()=>[...a[2]||=[t(`svg`,{width:`14`,height:`16`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[t(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),t(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),_:1}),o(v,{modelValue:d.value,"onUpdate:modelValue":a[0]||=e=>d.value=e,placeholder:`Search`},null,8,[`modelValue`])]),_:1})]),o(y,{code:d.code},null,8,[`code`])],64)}var Q=s(Y,[[`render`,Z]]),ne={data(){return{value:null,docs:[{data:T(`IconField`),key:`IconField`},{data:T(`InputIcon`),key:`InputIcon`}]}}};function re(e,t,n,r,i,s){return u(),a(E,{docs:i.docs},{default:f(()=>[o(g,null,{default:f(()=>[o(_,{class:`pi pi-search`}),o(v,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,placeholder:`Search`},null,8,[`modelValue`])]),_:1})]),_:1},8,[`docs`])}var ie=s(ne,[[`render`,re]]),ae={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ie},{id:`pt.doc.iconfield`,label:`IconField PT Options`,component:x,data:T(`IconField`)},{id:`pt.doc.inputicon`,label:`InputIcon PT Options`,component:x,data:T(`InputIcon`)}]}}},oe={class:`doc-main`};function se(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,oe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`IconField Pass Through`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var ce=s(ae,[[`render`,se]]),le={};function ue(e,i){return u(),a(m,l(r(e.$attrs)),{default:f(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var de=s(le,[[`render`,ue]]),fe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.iconfield`,label:`IconField CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:C(`IconField`)},{id:`theming.classes.inputicon`,label:`InputIcon CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:C(`InputIcon`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:w(`IconField`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`iconfield`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:de}]}]}}},pe={class:`doc-main`};function $(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,pe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`IconField Theming`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var me=s(fe,[[`render`,$]]),he={data(){return{docs:[{id:`import`,label:`Import`,component:J},{id:`basic`,label:`Basic`,component:P},{id:`template`,label:`Template`,component:Q},{id:`floatlabel`,label:`Float Label`,component:R},{id:`iftalabel`,label:`Ifta Label`,component:H},{id:`sizes`,label:`Sizes`,component:G},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:ce,themingDoc:me}}};function ge(e,t,n,r,i,o){return u(),a(S,{title:`Vue IconField`,header:`IconField`,description:`IconField wraps an input and an icon.`,componentDocs:i.docs,ptTabComponent:i.ptComponent,apiDocs:[`IconField`,`InputIcon`],themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var _e=s(he,[[`render`,ge]]);export{_e as default};