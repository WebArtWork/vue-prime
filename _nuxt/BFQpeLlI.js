//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,br as c,jr as l,lr as u,nr as d,yr as f}from"#entry";import{r as p}from"./B8afjFUy.js";import{t as m}from"./DOkw7HVA.js";import{t as h}from"./DVRM27O0.js";import{t as g}from"./CedwN2Mo.js";import{t as _}from"./CX0eGGVu.js";var v={};function y(e,n){return u(),a(p,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[...n[0]||=[t(`p`,null,`KeyFilter is a directive and do not require any accessibility features.`,-1)]]),_:1},16)}var b=s(v,[[`render`,y]]),x={data(){return{code:{basic:`
import KeyFilter from '@wawjs/vue-prime/keyfilter';

app.directive('keyfilter', KeyFilter);
`}}}};function S(t,n,a,s,c,d){return u(),e(i,null,[o(p,l(r(t.$attrs)),null,16),o(m,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var C=s(x,[[`render`,S]]),w={data(){return{integer:null,number:null,money:null,hex:null,alphabetic:null,alphanumeric:null,code:{basic:`
<InputText v-keyfilter.int />
<InputText v-keyfilter.num />
<InputText v-keyfilter.money />
<InputText v-keyfilter.hex />
<InputText v-keyfilter.alpha />
<InputText v-keyfilter.alphanum />
`,options:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-3 mb-4">
            <div class="flex-auto">
                <label for="integer" class="font-bold block mb-2"> Integer </label>
                <InputText id="integer" v-model="integer" v-keyfilter.int fluid />
            </div>
            <div class="flex-auto">
                <label for="number" class="font-bold block mb-2"> Number </label>
                <InputText id="number" v-model="number" v-keyfilter.num fluid />
            </div>
            <div class="flex-auto">
                <label for="money" class="font-bold block mb-2"> Money </label>
                <InputText id="money" v-model="money" v-keyfilter.money fluid />
            </div>
        </div>
        <div class="flex flex-wrap gap-3">
            <div class="flex-auto">
                <label for="hex" class="font-bold block mb-2"> Hex </label>
                <InputText id="hex" v-model="hex" v-keyfilter.hex fluid />
            </div>
            <div class="flex-auto">
                <label for="alphabetic" class="font-bold block mb-2"> Alphabetic </label>
                <InputText id="alphabetic" v-model="alphabetic" v-keyfilter.alpha fluid />
            </div>
            <div class="flex-auto">
                <label for="alphanumeric" class="font-bold block mb-2"> Alphanumeric </label>
                <InputText id="alphanumeric" v-model="alphanumeric" v-keyfilter.alphanum fluid />
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            integer: null,
            number: null,
            money: null,
            hex: null,
            alphabetic: null,
            alphanumeric: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-3 mb-4">
            <div class="flex-auto">
                <label for="integer" class="font-bold block mb-2"> Integer </label>
                <InputText id="integer" v-model="integer" v-keyfilter.int fluid />
            </div>
            <div class="flex-auto">
                <label for="number" class="font-bold block mb-2"> Number </label>
                <InputText id="number" v-model="number" v-keyfilter.num fluid />
            </div>
            <div class="flex-auto">
                <label for="money" class="font-bold block mb-2"> Money </label>
                <InputText id="money" v-model="money" v-keyfilter.money fluid />
            </div>
        </div>
        <div class="flex flex-wrap gap-3">
            <div class="flex-auto">
                <label for="hex" class="font-bold block mb-2"> Hex </label>
                <InputText id="hex" v-model="hex" v-keyfilter.hex fluid />
            </div>
            <div class="flex-auto">
                <label for="alphabetic" class="font-bold block mb-2"> Alphabetic </label>
                <InputText id="alphabetic" v-model="alphabetic" v-keyfilter.alpha fluid />
            </div>
            <div class="flex-auto">
                <label for="alphanumeric" class="font-bold block mb-2"> Alphanumeric </label>
                <InputText id="alphanumeric" v-model="alphanumeric" v-keyfilter.alphanum fluid />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const integer = ref(null);
const number = ref(null);
const money = ref(null);
const hex = ref(null);
const alphabetic = ref(null);
const alphanumeric = ref(null);
<\/script>
`}}}},T={class:`card`},E={class:`flex flex-wrap gap-3 mb-4`},D={class:`flex-auto`},O={class:`flex-auto`},k={class:`flex-auto`},A={class:`flex flex-wrap gap-3`},j={class:`flex-auto`},M={class:`flex-auto`},N={class:`flex-auto`};function P(a,s,d,_,v,y){let b=h;return u(),e(i,null,[o(p,l(r(a.$attrs)),{default:f(()=>[...s[6]||=[t(`p`,null,[n(`KeyFilter provides various presets configured with the `),t(`i`,null,`v-keyfilter`),n(` directive.`)],-1)]]),_:1},16),t(`div`,T,[t(`div`,E,[t(`div`,D,[s[7]||=t(`label`,{for:`integer`,class:`font-bold block mb-2`},` Integer `,-1),c(o(g,{id:`integer`,modelValue:v.integer,"onUpdate:modelValue":s[0]||=e=>v.integer=e,fluid:``},null,8,[`modelValue`]),[[b,void 0,void 0,{int:!0}]])]),t(`div`,O,[s[8]||=t(`label`,{for:`number`,class:`font-bold block mb-2`},` Number `,-1),c(o(g,{id:`number`,modelValue:v.number,"onUpdate:modelValue":s[1]||=e=>v.number=e,fluid:``},null,8,[`modelValue`]),[[b,void 0,void 0,{num:!0}]])]),t(`div`,k,[s[9]||=t(`label`,{for:`money`,class:`font-bold block mb-2`},` Money `,-1),c(o(g,{id:`money`,modelValue:v.money,"onUpdate:modelValue":s[2]||=e=>v.money=e,fluid:``},null,8,[`modelValue`]),[[b,void 0,void 0,{money:!0}]])])]),t(`div`,A,[t(`div`,j,[s[10]||=t(`label`,{for:`hex`,class:`font-bold block mb-2`},` Hex `,-1),c(o(g,{id:`hex`,modelValue:v.hex,"onUpdate:modelValue":s[3]||=e=>v.hex=e,fluid:``},null,8,[`modelValue`]),[[b,void 0,void 0,{hex:!0}]])]),t(`div`,M,[s[11]||=t(`label`,{for:`alphabetic`,class:`font-bold block mb-2`},` Alphabetic `,-1),c(o(g,{id:`alphabetic`,modelValue:v.alphabetic,"onUpdate:modelValue":s[4]||=e=>v.alphabetic=e,fluid:``},null,8,[`modelValue`]),[[b,void 0,void 0,{alpha:!0}]])]),t(`div`,N,[s[12]||=t(`label`,{for:`alphanumeric`,class:`font-bold block mb-2`},` Alphanumeric `,-1),c(o(g,{id:`alphanumeric`,modelValue:v.alphanumeric,"onUpdate:modelValue":s[5]||=e=>v.alphanumeric=e,fluid:``},null,8,[`modelValue`]),[[b,void 0,void 0,{alphanum:!0}]])])])]),o(m,{code:v.code},null,8,[`code`])],64)}var F=s(w,[[`render`,P]]),I={data(){return{spacekey:null,chars:null,code:{basic:`
<InputText v-model="spacekey" v-keyfilter="/[^s]/" />
<InputText v-model="chars" v-keyfilter="/^[^<>*!]+$/" />
`,options:`
<template>
    <div class="card flex flex-wrap gap-3">
        <div class="flex-auto">
            <label for="spacekey" class="font-bold block mb-2"> Block Space </label>
            <InputText id="spacekey" v-model="spacekey" v-keyfilter="/[^s]/" fluid />
        </div>
        <div class="flex-auto">
            <label for="chars" class="font-bold block mb-2"> Block &lt; &gt; * ! </label>
            <InputText id="chars" v-model="chars" v-keyfilter="/^[^<>*!]+$/" fluid />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            spacekey: null,
            chars: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-3">
        <div class="flex-auto">
            <label for="spacekey" class="font-bold block mb-2"> Block Space </label>
            <InputText id="spacekey" v-model="spacekey" v-keyfilter="/[^s]/" fluid />
        </div>
        <div class="flex-auto">
            <label for="chars" class="font-bold block mb-2"> Block &lt; &gt; * ! </label>
            <InputText id="chars" v-model="chars" v-keyfilter="/^[^<>*!]+$/" fluid />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const spacekey = ref(null);
const chars = ref(null);
<\/script>
`}}}},L={class:`card flex flex-wrap gap-3`},R={class:`flex-auto`},z={class:`flex-auto`};function B(n,a,s,d,_,v){let y=h;return u(),e(i,null,[o(p,l(r(n.$attrs)),{default:f(()=>[...a[2]||=[t(`p`,null,`In addition to the presets, a regular expression can be configured for customization of blocking a single key press.`,-1)]]),_:1},16),t(`div`,L,[t(`div`,R,[a[3]||=t(`label`,{for:`spacekey`,class:`font-bold block mb-2`},` Block Space `,-1),c(o(g,{id:`spacekey`,modelValue:_.spacekey,"onUpdate:modelValue":a[0]||=e=>_.spacekey=e,fluid:``},null,8,[`modelValue`]),[[y,/[^\s]/]])]),t(`div`,z,[a[4]||=t(`label`,{for:`chars`,class:`font-bold block mb-2`},` Block < > * ! `,-1),c(o(g,{id:`chars`,modelValue:_.chars,"onUpdate:modelValue":a[1]||=e=>_.chars=e,fluid:``},null,8,[`modelValue`]),[[y,/^[^<>*!]+$/]])])]),o(m,{code:_.code},null,8,[`code`])],64)}var V=s(I,[[`render`,B]]),H={data(){return{text:null,code:{basic:`
<InputText v-model="text" v-keyfilter="{ pattern: /^[+]?(d{1,12})?$/, validateOnly: true }" />
`,options:`
<template>
    <div class="card flex justify-center">
        <div>
            <label for="numkeys" class="font-bold block mb-2"> Block Numeric (allow "+" only once at start) </label>
            <InputText id="numkeys" v-model="text" v-keyfilter="{ pattern: /^[+]?(d{1,12})?$/, validateOnly: true }" />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            text: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div>
            <label for="numkeys" class="font-bold block mb-2"> Block Numeric (allow "+" only once at start) </label>
            <InputText id="numkeys" v-model="text" v-keyfilter="{ pattern: /^[+]?(d{1,12})?$/, validateOnly: true }" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const text = ref(null);
<\/script>
`}}}},U={class:`card flex justify-center`};function W(a,s,d,_,v,y){let b=h;return u(),e(i,null,[o(p,l(r(a.$attrs)),{default:f(()=>[...s[1]||=[t(`p`,null,[n(`In addition to the presets, a regular expression can be used to validate the entire word using `),t(`i`,null,`validateOnly`),n(` option.`)],-1)]]),_:1},16),t(`div`,U,[t(`div`,null,[s[2]||=t(`label`,{for:`numkeys`,class:`font-bold block mb-2`},` Block Numeric (allow "+" only once at start) `,-1),c(o(g,{id:`numkeys`,modelValue:v.text,"onUpdate:modelValue":s[0]||=e=>v.text=e},null,8,[`modelValue`]),[[b,{pattern:/^[+]?(\d{1,12})?$/,validateOnly:!0}]])])]),o(m,{code:v.code},null,8,[`code`])],64)}var G=s(H,[[`render`,W]]),K={data(){return{docs:[{id:`import`,label:`Import`,component:C},{id:`presets`,label:`Presets`,component:F},{id:`regex`,label:`Regex (Single Keypress)`,component:V},{id:`regexword`,label:`Regex (Whole Word)`,component:G},{id:`accessibility`,label:`Accessibility`,component:b}]}}};function q(e,t,n,r,i,o){return u(),a(_,{title:`Vue KeyFilter Component`,header:`KeyFilter`,description:`A keyfilter is a directive used to block individual keystrokes based on a pattern.`,componentDocs:i.docs,apiDocs:[`KeyFilter`]},null,8,[`componentDocs`])}var J=s(K,[[`render`,q]]);export{J as default};