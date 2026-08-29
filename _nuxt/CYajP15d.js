import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./Ct2R2UCk.js";import{t as h}from"./DZuPBnNS.js";import{t as g}from"./BDNMzG2s.js";import{t as _}from"#entry";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{n as x,t as S}from"./UnDkH7mC.js";import{t as C}from"./DL-XYGXz.js";import{n as w,r as T,t as E}from"./Dnb0vtka.js";import{t as D}from"./CIbnC4CV.js";import{t as O}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as k,d as A,f as te,o as j,p as M}from"./BGOawyKp.js";var N={};function P(e,t){let a=y;return r(),i(a,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[...t[0]||=[l(`h3`,null,`Screen Reader`,-1),l(`p`,null,[u(` Specification does not cover a color picker `),l(`a`,{href:`https://github.com/w3c/aria/issues/930`},`yet`),u(` and using a semantic native color picker is not consistent across browsers so currently component is not compatible with screen readers. In the upcoming versions, text fields will be introduced below the slider section to be able to pick a color using accessible text boxes in hsl, rgba and hex formats. `)],-1),l(`h3`,null,`Closed State Keyboard Support of Popup ColorPicker`,-1),l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the color picker button.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Opens the popup and moves focus to the color slider.`)])])])],-1),l(`h3`,null,`Popup Keyboard Support`,-1),l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Selects the color and closes the popup.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Selects the color and closes the popup.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`Closes the popup, moves focus to the input.`)])])])],-1),l(`h3`,null,`Color Picker Slider`,-1),l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`arrow keys`)]),l(`td`,null,`Changes color.`)])])])],-1),l(`h3`,null,`Hue Slider`,-1),l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`span`,{class:`inline-flex flex-col`},[l(`i`,{class:`mb-1`},`up arrow`),l(`i`,null,`down arrow`)])]),l(`td`,null,`Changes hue.`)])])])],-1)]]),_:1},16)}var F=g(N,[[`render`,P]]),I={data(){return{color:null,code:{basic:`
<ColorPicker v-model="color" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ColorPicker v-model="color" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            color: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ColorPicker v-model="color" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const color = ref();
<\/script>
`}}}},L={class:`card flex justify-center`};function R(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`ColorPicker is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,L,[f(_,{modelValue:p.color,"onUpdate:modelValue":i[0]||=e=>p.color=e},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var z=g(I,[[`render`,R]]),B={data(){return{color:null,code:{basic:`
<ColorPicker v-model="color" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <ColorPicker v-model="color" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            color: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ColorPicker v-model="color" disabled />
    </div>
</template>

<script setup>
import { ref } from "vue";

const color = ref();
<\/script>
`}}}},V={class:`card flex justify-center`};function H(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),l(`div`,V,[f(_,{modelValue:p.color,"onUpdate:modelValue":i[0]||=e=>p.color=e,disabled:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var U=g(B,[[`render`,H]]),W={data(){return{colorHEX:`6466f1`,colorRGB:{r:100,g:102,b:241},colorHSB:{h:239,s:59,b:95},code:{basic:`
<ColorPicker v-model="colorHEX" inputId="cp-hex" format="hex" class="mb-4" />
<ColorPicker v-model="colorRGB" inputId="cp-rgb" format="rgb" class="mb-4" />
<ColorPicker v-model="colorHSB" inputId="cp-hsb" format="hsb" class="mb-4" />
`,options:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-1 flex flex-col items-center">
            <label for="cp-hex" class="font-bold block mb-2"> HEX </label>
            <ColorPicker v-model="colorHEX" inputId="cp-hex" format="hex" class="mb-4" />
            <span>{{ colorHEX }}</span>
        </div>
        <div class="flex-1 flex flex-col items-center">
            <label for="cp-rgb" class="font-bold block mb-2"> RGB </label>
            <ColorPicker v-model="colorRGB" inputId="cp-rgb" format="rgb" class="mb-4" />
            <span>{{ JSON.stringify(colorRGB) }}</span>
        </div>
        <div class="flex-1 flex flex-col items-center">
            <label for="cp-hsb" class="font-bold block mb-2"> HSB </label>
            <ColorPicker v-model="colorHSB" inputId="cp-hsb" format="hsb" class="mb-4" />
            <span>{{ JSON.stringify(colorHSB) }}</span>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            colorHEX: '6466f1',
            colorRGB: { r: 100, g: 102, b: 241 },
            colorHSB: { h: 239, s: 59, b: 95 }
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4">
        <div class="flex-1 flex flex-col items-center">
            <label for="cp-hex" class="font-bold block mb-2"> HEX </label>
            <ColorPicker v-model="colorHEX" inputId="cp-hex" format="hex" class="mb-4" />
            <span>{{ colorHEX }}</span>
        </div>
        <div class="flex-1 flex flex-col items-center">
            <label for="cp-rgb" class="font-bold block mb-2"> RGB </label>
            <ColorPicker v-model="colorRGB" inputId="cp-rgb" format="rgb" class="mb-4" />
            <span>{{ JSON.stringify(colorRGB) }}</span>
        </div>
        <div class="flex-1 flex flex-col items-center">
            <label for="cp-hsb" class="font-bold block mb-2"> HSB </label>
            <ColorPicker v-model="colorHSB" inputId="cp-hsb" format="hsb" class="mb-4" />
            <span>{{ JSON.stringify(colorHSB) }}</span>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const colorHEX = ref('6466f1');
const colorRGB = ref({ r: 100, g: 102, b: 241 });
const colorHSB = ref({ h: 239, s: 59, b: 95 });
<\/script>
`}}}},G={class:`card flex flex-wrap gap-4`},K={class:`flex-1 flex flex-col items-center`},q={class:`flex-1 flex flex-col items-center`},J={class:`flex-1 flex flex-col items-center`};function Y(i,a,o,p,h,g){let _=y,v=m,b=C;return r(),s(c,null,[f(_,t(d(i.$attrs)),{default:n(()=>[...a[3]||=[l(`p`,null,[u(`Default color format to use in value binding is `),l(`i`,null,`hex`),u(` and other possible values can be `),l(`i`,null,`rgb`),u(` and `),l(`i`,null,`hsb`),u(` using the `),l(`i`,null,`format`),u(` property.`)],-1)]]),_:1},16),l(`div`,G,[l(`div`,K,[a[4]||=l(`label`,{for:`cp-hex`,class:`font-bold block mb-2`},` HEX `,-1),f(v,{modelValue:h.colorHEX,"onUpdate:modelValue":a[0]||=e=>h.colorHEX=e,inputId:`cp-hex`,format:`hex`,class:`mb-4`},null,8,[`modelValue`]),l(`span`,null,e(h.colorHEX),1)]),l(`div`,q,[a[5]||=l(`label`,{for:`cp-rgb`,class:`font-bold block mb-2`},` RGB `,-1),f(v,{modelValue:h.colorRGB,"onUpdate:modelValue":a[1]||=e=>h.colorRGB=e,inputId:`cp-rgb`,format:`rgb`,class:`mb-4`},null,8,[`modelValue`]),l(`span`,null,e(JSON.stringify(h.colorRGB)),1)]),l(`div`,J,[a[6]||=l(`label`,{for:`cp-hsb`,class:`font-bold block mb-2`},` HSB `,-1),f(v,{modelValue:h.colorHSB,"onUpdate:modelValue":a[2]||=e=>h.colorHSB=e,inputId:`cp-hsb`,format:`hsb`,class:`mb-4`},null,8,[`modelValue`]),l(`span`,null,e(JSON.stringify(h.colorHSB)),1)])]),f(b,{code:h.code},null,8,[`code`])],64)}var X=g(W,[[`render`,Y]]),Z={data(){return{initialValues:{color:null},resolver:M(k({color:te([A(),j(null)]).refine(e=>e!==null,{message:`Color is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col items-center gap-2">
        <ColorPicker name="color" />
        <Message v-if="$form.color?.invalid" severity="error" size="small" variant="simple">{{ $form.color.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col items-center gap-2">
                <ColorPicker name="color" />
                <Message v-if="$form.color?.invalid" severity="error" size="small" variant="simple">{{ $form.color.error?.message }}</Message>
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
                color: null
            },
            resolver: zodResolver(
                z.object({
                    color: z.union([z.string(), z.literal(null)]).refine((value) => value !== null, { message: 'Color is required.' })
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
            <div class="flex flex-col items-center gap-2">
                <ColorPicker name="color" />
                <Message v-if="$form.color?.invalid" severity="error" size="small" variant="simple">{{ $form.color.error?.message }}</Message>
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
    color: null
});
const resolver = ref(zodResolver(
    z.object({
        color: z.union([z.string(), z.literal(null)]).refine((value) => value !== null, { message: 'Color is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Q={class:`card flex justify-center`},ne={class:`flex flex-col items-center gap-2`};function re(o,g,v,b,x,S){let w=p,T=y,E=m,D=h,O=_,k=ee,A=C;return r(),s(c,null,[f(T,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[g[1]||=u(`ColorPicker integrates seamlessly with the `,-1),f(w,{to:`/forms`},{default:n(()=>[...g[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),g[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,Q,[f(k,{resolver:x.resolver,initialValues:x.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4`},{default:n(t=>[l(`div`,ne,[f(E,{name:`color`}),t.color?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.color.error?.message),1)]),_:2},1024)):a(``,!0)]),f(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:x.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ie=g(Z,[[`render`,re]]),ae={data(){return{code:{basic:`
import ColorPicker from '@wawjs/vue-prime/colorpicker';
`}}}};function oe(e,n,i,a,o,l){let u=y,p=C;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var se=g(ae,[[`render`,oe]]),ce={data(){return{color:null,code:{basic:`
<ColorPicker v-model="color" inline />
`,options:`
<template>
    <div class="card flex justify-center">
        <ColorPicker v-model="color" inline />
    </div>
</template>

<script>
export default {
    data() {
        return {
            color: null
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ColorPicker v-model="color" inline />
    </div>
</template>

<script setup>
import { ref } from "vue";

const color = ref();
<\/script>
`}}}},le={class:`card flex justify-center`};function ue(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`ColorPicker is displayed as a popup by default, add `),l(`i`,null,`inline`),u(` property to customize this behavior.`)],-1)]]),_:1},16),l(`div`,le,[f(_,{modelValue:p.color,"onUpdate:modelValue":i[0]||=e=>p.color=e,inline:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var de=g(ce,[[`render`,ue]]),fe={data(){return{color:null,docs:[{data:E(`ColorPicker`),key:`ColorPicker`}]}}};function pe(e,t,a,o,s,c){let l=m,u=D;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.color,"onUpdate:modelValue":t[0]||=e=>s.color=e,inline:``},null,8,[`modelValue`])]),_:1},8,[`docs`])}var me=g(fe,[[`render`,pe]]),he={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:me},{id:`pt.doc.colorpicker`,label:`ColorPicker PT Options`,component:x,data:E(`ColorPicker`)}]}}},ge={class:`doc-main`};function _e(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,ge,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ColorPicker Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ve=g(he,[[`render`,_e]]),ye={};function be(e,a){let o=y;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=g(ye,[[`render`,be]]),xe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:w(`ColorPicker`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:T(`ColorPicker`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`colorpicker`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},Se={class:`doc-main`};function Ce(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,Se,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ColorPicker Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var we=g(xe,[[`render`,Ce]]),Te={data(){return{docs:[{id:`import`,label:`Import`,component:se},{id:`basic`,label:`Basic`,component:z},{id:`forms`,label:`Forms`,component:ie},{id:`inline`,label:`Inline`,component:de},{id:`format`,label:`Format`,component:X},{id:`disabled`,label:`Disabled`,component:U},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:ve,themingDoc:we}}};function Ee(e,t,n,a,o,s){let c=S;return r(),i(c,{title:`Vue ColorPicker Component`,header:`ColorPicker`,description:`ColorPicker is an input component to select a color.`,componentDocs:o.docs,apiDocs:[`ColorPicker`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var De=g(Te,[[`render`,Ee]]);export{De as default};