import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./aWtJLJ76.js";import{t as f}from"./5-WTSFJy.js";import{t as p}from"./3ov5PR6A.js";import{t as m}from"./Bu2I9Izl.js";import{t as h}from"./BDNMzG2s.js";import{s as g}from"#entry";import{n as _,r as v,t as y}from"./YJ0vMrr-.js";import{n as b,t as x}from"./UnDkH7mC.js";import{t as S}from"./DL-XYGXz.js";import{n as C,r as w,t as T}from"./Dnb0vtka.js";import{t as E}from"./CIbnC4CV.js";import{t as D}from"./CiMBWsLk.js";import{t as O}from"./B8sfRYd1.js";var ee={};function k(e,a){let o=v;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,`IconField and InputIcon do not require any roles and attributes.`,-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Components does not include any interactive elements.`,-1)]]),_:1},16)}var A=h(ee,[[`render`,k]]),j={data(){return{value1:null,value2:null,code:{basic:`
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
`}}}},M={class:`card flex flex-wrap justify-center gap-4`};function N(r,i,d,p,h,g){let _=v,y=O,b=m,x=f,C=S;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[2]||=[s(`p`,null,[s(`i`,null,`IconField`),c(` wraps the `),s(`i`,null,`InputIcon`),c(` and the input field component.`)],-1)]]),_:1},16),s(`div`,M,[u(x,null,{default:t(()=>[u(y,{class:`pi pi-search`}),u(b,{modelValue:h.value1,"onUpdate:modelValue":i[0]||=e=>h.value1=e,placeholder:`Search`},null,8,[`modelValue`])]),_:1}),u(x,null,{default:t(()=>[u(b,{modelValue:h.value2,"onUpdate:modelValue":i[1]||=e=>h.value2=e,variant:`filled`},null,8,[`modelValue`]),u(y,{class:`pi pi-spin pi-spinner`})]),_:1})]),u(C,{code:h.code},null,8,[`code`])],64)}var P=h(j,[[`render`,N]]),F={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},I={class:`card flex flex-wrap justify-center items-end gap-4`};function L(r,i,p,h,_,y){let b=g,x=v,C=O,w=m,T=f,E=d,D=S;return n(),a(o,null,[u(x,e(l(r.$attrs)),{default:t(()=>[s(`p`,null,[i[4]||=c(`FloatLabel visually integrates a label with its form element. Visit `,-1),u(b,{to:`/floatlabel`},{default:t(()=>[...i[3]||=[c(`FloatLabel`,-1)]]),_:1}),i[5]||=c(` documentation for more information.`,-1)])]),_:1},16),s(`div`,I,[u(E,null,{default:t(()=>[u(T,null,{default:t(()=>[u(C,{class:`pi pi-search`}),u(w,{id:`over_label`,modelValue:_.value1,"onUpdate:modelValue":i[0]||=e=>_.value1=e,autocomplete:`off`},null,8,[`modelValue`])]),_:1}),i[6]||=s(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),u(E,{variant:`in`},{default:t(()=>[u(T,null,{default:t(()=>[u(C,{class:`pi pi-search`}),u(w,{id:`in_label`,modelValue:_.value2,"onUpdate:modelValue":i[1]||=e=>_.value2=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`])]),_:1}),i[7]||=s(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),u(E,{variant:`on`},{default:t(()=>[u(T,null,{default:t(()=>[u(C,{class:`pi pi-search`}),u(w,{id:`on_label`,modelValue:_.value3,"onUpdate:modelValue":i[2]||=e=>_.value3=e,autocomplete:`off`},null,8,[`modelValue`])]),_:1}),i[8]||=s(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),u(D,{code:_.code},null,8,[`code`])],64)}var R=h(F,[[`render`,L]]),z={data(){return{value:null,code:{basic:`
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
`}}}},B={class:`card flex justify-center`};function V(r,i,d,h,_,y){let b=g,x=v,C=O,w=m,T=f,E=p,D=S;return n(),a(o,null,[u(x,e(l(r.$attrs)),{default:t(()=>[s(`p`,null,[i[2]||=c(`IftaLabel is used to create infield top aligned labels. Visit `,-1),u(b,{to:`/iftalabel`},{default:t(()=>[...i[1]||=[c(`IftaLabel`,-1)]]),_:1}),i[3]||=c(` documentation for more information.`,-1)])]),_:1},16),s(`div`,B,[u(E,null,{default:t(()=>[u(T,null,{default:t(()=>[u(C,{class:`pi pi-user`}),u(w,{id:`username`,modelValue:_.value,"onUpdate:modelValue":i[0]||=e=>_.value=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`])]),_:1}),i[4]||=s(`label`,{for:`username`},`Username`,-1)]),_:1})]),u(D,{code:_.code},null,8,[`code`])],64)}var H=h(z,[[`render`,V]]),U={data(){return{value1:null,value2:null,value3:null,code:{basic:`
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
`}}}},W={class:`card flex flex-col items-center gap-4`};function G(r,i,c,d,p,h){let g=v,_=O,y=m,b=f,x=S;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[3]||=[s(`p`,null,`IconField is compatible with the size setting of the input field.`,-1)]]),_:1},16),s(`div`,W,[u(b,null,{default:t(()=>[u(_,{class:`pi pi-search`}),u(y,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,placeholder:`Small`,size:`small`},null,8,[`modelValue`])]),_:1}),u(b,null,{default:t(()=>[u(y,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,placeholder:`Normal`},null,8,[`modelValue`]),u(_,{class:`pi pi-user`})]),_:1}),u(b,null,{default:t(()=>[u(_,{class:`pi pi-lock`}),u(y,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,placeholder:`Large`,size:`large`},null,8,[`modelValue`]),u(_,{class:`pi pi-spin pi-spinner`})]),_:1})]),u(x,{code:p.code},null,8,[`code`])],64)}var K=h(U,[[`render`,G]]),q={data(){return{code:{basic:`
import IconField from '@wawjs/vue-prime/iconfield';
import InputIcon from '@wawjs/vue-prime/inputicon';
`}}}};function J(t,r,i,s,c,d){let f=v,p=S;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var te=h(q,[[`render`,J]]),Y={data(){return{value:null,code:{basic:`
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
`}}}},X={class:`card flex justify-center`};function Z(r,i,c,d,p,h){let g=v,_=O,y=m,b=f,x=S;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[1]||=[s(`p`,null,`Custom content inside an InputIcon is defined as children.`,-1)]]),_:1},16),s(`div`,X,[u(b,null,{default:t(()=>[u(_,null,{default:t(()=>[...i[2]||=[s(`svg`,{width:`14`,height:`16`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[s(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),s(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),_:1}),u(y,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,placeholder:`Search`},null,8,[`modelValue`])]),_:1})]),u(x,{code:p.code},null,8,[`code`])],64)}var Q=h(Y,[[`render`,Z]]),ne={data(){return{value:null,docs:[{data:T(`IconField`),key:`IconField`},{data:T(`InputIcon`),key:`InputIcon`}]}}};function re(e,i,a,o,s,c){let l=O,d=m,p=f,h=E;return n(),r(h,{docs:s.docs},{default:t(()=>[u(p,null,{default:t(()=>[u(l,{class:`pi pi-search`}),u(d,{modelValue:s.value,"onUpdate:modelValue":i[0]||=e=>s.value=e,placeholder:`Search`},null,8,[`modelValue`])]),_:1})]),_:1},8,[`docs`])}var ie=h(ne,[[`render`,re]]),ae={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ie},{id:`pt.doc.iconfield`,label:`IconField PT Options`,component:b,data:T(`IconField`)},{id:`pt.doc.inputicon`,label:`InputIcon PT Options`,component:b,data:T(`InputIcon`)}]}}},oe={class:`doc-main`};function se(e,t,r,i,c,l){let d=_,f=y;return n(),a(o,null,[s(`div`,oe,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`IconField Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var ce=h(ae,[[`render`,se]]),le={};function ue(i,a){let o=v;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var de=h(le,[[`render`,ue]]),fe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.iconfield`,label:`IconField CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:C(`IconField`)},{id:`theming.classes.inputicon`,label:`InputIcon CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:C(`InputIcon`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:w(`IconField`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`iconfield`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:de}]}]}}},pe={class:`doc-main`};function $(e,t,r,i,c,l){let d=_,f=y;return n(),a(o,null,[s(`div`,pe,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`IconField Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var me=h(fe,[[`render`,$]]),he={data(){return{docs:[{id:`import`,label:`Import`,component:te},{id:`basic`,label:`Basic`,component:P},{id:`template`,label:`Template`,component:Q},{id:`floatlabel`,label:`Float Label`,component:R},{id:`iftalabel`,label:`Ifta Label`,component:H},{id:`sizes`,label:`Sizes`,component:K},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:ce,themingDoc:me}}};function ge(e,t,i,a,o,s){let c=x;return n(),r(c,{title:`Vue IconField`,header:`IconField`,description:`IconField wraps an input and an icon.`,componentDocs:o.docs,ptTabComponent:o.ptComponent,apiDocs:[`IconField`,`InputIcon`],themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var _e=h(he,[[`render`,ge]]);export{_e as default};