import{$ as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./Bu2I9Izl.js";import{t as p}from"./BDNMzG2s.js";import{r as m}from"./YJ0vMrr-.js";import{t as h}from"./UnDkH7mC.js";import{t as g}from"./DL-XYGXz.js";import{t as _}from"./DkROEDEf.js";var v={};function y(e,t){let o=m;return r(),i(o,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[...t[0]||=[c(`p`,null,`KeyFilter is a directive and do not require any accessibility features.`,-1)]]),_:1},16)}var b=p(v,[[`render`,y]]),x={data(){return{code:{basic:`
import KeyFilter from '@wawjs/vue-prime/keyfilter';

app.directive('keyfilter', KeyFilter);
`}}}};function S(e,n,i,a,c,l){let f=m,p=g;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var C=p(x,[[`render`,S]]),w={data(){return{integer:null,number:null,money:null,hex:null,alphabetic:null,alphanumeric:null,code:{basic:`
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
`}}}},T={class:`card`},E={class:`flex flex-wrap gap-3 mb-4`},D={class:`flex-auto`},O={class:`flex-auto`},k={class:`flex-auto`},A={class:`flex flex-wrap gap-3`},j={class:`flex-auto`},M={class:`flex-auto`},N={class:`flex-auto`};function P(i,a,p,h,v,y){let b=m,x=f,S=g,C=_;return r(),o(s,null,[d(b,t(u(i.$attrs)),{default:n(()=>[...a[6]||=[c(`p`,null,[l(`KeyFilter provides various presets configured with the `),c(`i`,null,`v-keyfilter`),l(` directive.`)],-1)]]),_:1},16),c(`div`,T,[c(`div`,E,[c(`div`,D,[a[7]||=c(`label`,{for:`integer`,class:`font-bold block mb-2`},` Integer `,-1),e(d(x,{id:`integer`,modelValue:v.integer,"onUpdate:modelValue":a[0]||=e=>v.integer=e,fluid:``},null,8,[`modelValue`]),[[C,void 0,void 0,{int:!0}]])]),c(`div`,O,[a[8]||=c(`label`,{for:`number`,class:`font-bold block mb-2`},` Number `,-1),e(d(x,{id:`number`,modelValue:v.number,"onUpdate:modelValue":a[1]||=e=>v.number=e,fluid:``},null,8,[`modelValue`]),[[C,void 0,void 0,{num:!0}]])]),c(`div`,k,[a[9]||=c(`label`,{for:`money`,class:`font-bold block mb-2`},` Money `,-1),e(d(x,{id:`money`,modelValue:v.money,"onUpdate:modelValue":a[2]||=e=>v.money=e,fluid:``},null,8,[`modelValue`]),[[C,void 0,void 0,{money:!0}]])])]),c(`div`,A,[c(`div`,j,[a[10]||=c(`label`,{for:`hex`,class:`font-bold block mb-2`},` Hex `,-1),e(d(x,{id:`hex`,modelValue:v.hex,"onUpdate:modelValue":a[3]||=e=>v.hex=e,fluid:``},null,8,[`modelValue`]),[[C,void 0,void 0,{hex:!0}]])]),c(`div`,M,[a[11]||=c(`label`,{for:`alphabetic`,class:`font-bold block mb-2`},` Alphabetic `,-1),e(d(x,{id:`alphabetic`,modelValue:v.alphabetic,"onUpdate:modelValue":a[4]||=e=>v.alphabetic=e,fluid:``},null,8,[`modelValue`]),[[C,void 0,void 0,{alpha:!0}]])]),c(`div`,N,[a[12]||=c(`label`,{for:`alphanumeric`,class:`font-bold block mb-2`},` Alphanumeric `,-1),e(d(x,{id:`alphanumeric`,modelValue:v.alphanumeric,"onUpdate:modelValue":a[5]||=e=>v.alphanumeric=e,fluid:``},null,8,[`modelValue`]),[[C,void 0,void 0,{alphanum:!0}]])])])]),d(S,{code:v.code},null,8,[`code`])],64)}var F=p(w,[[`render`,P]]),I={data(){return{spacekey:null,chars:null,code:{basic:`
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
`}}}},L={class:`card flex flex-wrap gap-3`},R={class:`flex-auto`},z={class:`flex-auto`};function B(i,a,l,p,h,v){let y=m,b=f,x=g,S=_;return r(),o(s,null,[d(y,t(u(i.$attrs)),{default:n(()=>[...a[2]||=[c(`p`,null,`In addition to the presets, a regular expression can be configured for customization of blocking a single key press.`,-1)]]),_:1},16),c(`div`,L,[c(`div`,R,[a[3]||=c(`label`,{for:`spacekey`,class:`font-bold block mb-2`},` Block Space `,-1),e(d(b,{id:`spacekey`,modelValue:h.spacekey,"onUpdate:modelValue":a[0]||=e=>h.spacekey=e,fluid:``},null,8,[`modelValue`]),[[S,/[^\s]/]])]),c(`div`,z,[a[4]||=c(`label`,{for:`chars`,class:`font-bold block mb-2`},` Block < > * ! `,-1),e(d(b,{id:`chars`,modelValue:h.chars,"onUpdate:modelValue":a[1]||=e=>h.chars=e,fluid:``},null,8,[`modelValue`]),[[S,/^[^<>*!]+$/]])])]),d(x,{code:h.code},null,8,[`code`])],64)}var V=p(I,[[`render`,B]]),H={data(){return{text:null,code:{basic:`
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
`}}}},U={class:`card flex justify-center`};function W(i,a,p,h,v,y){let b=m,x=f,S=g,C=_;return r(),o(s,null,[d(b,t(u(i.$attrs)),{default:n(()=>[...a[1]||=[c(`p`,null,[l(`In addition to the presets, a regular expression can be used to validate the entire word using `),c(`i`,null,`validateOnly`),l(` option.`)],-1)]]),_:1},16),c(`div`,U,[c(`div`,null,[a[2]||=c(`label`,{for:`numkeys`,class:`font-bold block mb-2`},` Block Numeric (allow "+" only once at start) `,-1),e(d(x,{id:`numkeys`,modelValue:v.text,"onUpdate:modelValue":a[0]||=e=>v.text=e},null,8,[`modelValue`]),[[C,{pattern:/^[+]?(\d{1,12})?$/,validateOnly:!0}]])])]),d(S,{code:v.code},null,8,[`code`])],64)}var G=p(H,[[`render`,W]]),K={data(){return{docs:[{id:`import`,label:`Import`,component:C},{id:`presets`,label:`Presets`,component:F},{id:`regex`,label:`Regex (Single Keypress)`,component:V},{id:`regexword`,label:`Regex (Whole Word)`,component:G},{id:`accessibility`,label:`Accessibility`,component:b}]}}};function q(e,t,n,a,o,s){let c=h;return r(),i(c,{title:`Vue KeyFilter Component`,header:`KeyFilter`,description:`A keyfilter is a directive used to block individual keystrokes based on a pattern.`,componentDocs:o.docs,apiDocs:[`KeyFilter`]},null,8,[`componentDocs`])}var J=p(K,[[`render`,q]]);export{J as default};