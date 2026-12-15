//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,hn as u,jr as d,lr as f,nr as p,pn as m,t as h,yr as g}from"#entry";import{n as _,r as v,t as y}from"./B8afjFUy.js";import{t as b}from"./9Wc_ks_J.js";import{t as x}from"./DOkw7HVA.js";import{c as S,d as C,f as ee,o as w,p as T}from"./ax-hKbzX.js";import{t as E}from"./BtpykZoH.js";import{t as D}from"./m0HD7MtZ.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as j,t as M}from"./BVho7Rb6.js";import{t as N}from"./DPxNq1LU.js";import{t as P}from"./D16u7m1l.js";var F={};function I(e,r){return f(),o(v,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:g(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Specification does not cover a color picker `),t(`a`,{href:`https://github.com/w3c/aria/issues/930`},`yet`),n(` and using a semantic native color picker is not consistent across browsers so currently component is not compatible with screen readers. In the upcoming versions, text fields will be introduced below the slider section to be able to pick a color using accessible text boxes in hsl, rgba and hex formats. `)],-1),t(`h3`,null,`Closed State Keyboard Support of Popup ColorPicker`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the color picker button.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Opens the popup and moves focus to the color slider.`)])])])],-1),t(`h3`,null,`Popup Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Selects the color and closes the popup.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Selects the color and closes the popup.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`escape`)]),t(`td`,null,`Closes the popup, moves focus to the input.`)])])])],-1),t(`h3`,null,`Color Picker Slider`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`arrow keys`)]),t(`td`,null,`Changes color.`)])])])],-1),t(`h3`,null,`Hue Slider`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`up arrow`),t(`i`,null,`down arrow`)])]),t(`td`,null,`Changes hue.`)])])])],-1)]]),_:1},16)}var L=l(F,[[`render`,I]]),R={data(){return{color:null,code:{basic:`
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
`}}}},z={class:`card flex justify-center`};function B(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`ColorPicker is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,z,[c(b,{modelValue:u.color,"onUpdate:modelValue":o[0]||=e=>u.color=e},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var V=l(R,[[`render`,B]]),H={data(){return{color:null,code:{basic:`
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
`}}}},U={class:`card flex justify-center`};function W(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,U,[c(b,{modelValue:u.color,"onUpdate:modelValue":o[0]||=e=>u.color=e,disabled:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var G=l(H,[[`render`,W]]),K={data(){return{colorHEX:`6466f1`,colorRGB:{r:100,g:102,b:241},colorHSB:{h:239,s:59,b:95},code:{basic:`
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
`}}}},q={class:`card flex flex-wrap gap-4`},J={class:`flex-1 flex flex-col items-center`},Y={class:`flex-1 flex flex-col items-center`},X={class:`flex-1 flex flex-col items-center`};function Z(o,s,l,u,p,m){return f(),e(a,null,[c(v,d(i(o.$attrs)),{default:g(()=>[...s[3]||=[t(`p`,null,[n(`Default color format to use in value binding is `),t(`i`,null,`hex`),n(` and other possible values can be `),t(`i`,null,`rgb`),n(` and `),t(`i`,null,`hsb`),n(` using the `),t(`i`,null,`format`),n(` property.`)],-1)]]),_:1},16),t(`div`,q,[t(`div`,J,[s[4]||=t(`label`,{for:`cp-hex`,class:`font-bold block mb-2`},` HEX `,-1),c(b,{modelValue:p.colorHEX,"onUpdate:modelValue":s[0]||=e=>p.colorHEX=e,inputId:`cp-hex`,format:`hex`,class:`mb-4`},null,8,[`modelValue`]),t(`span`,null,r(p.colorHEX),1)]),t(`div`,Y,[s[5]||=t(`label`,{for:`cp-rgb`,class:`font-bold block mb-2`},` RGB `,-1),c(b,{modelValue:p.colorRGB,"onUpdate:modelValue":s[1]||=e=>p.colorRGB=e,inputId:`cp-rgb`,format:`rgb`,class:`mb-4`},null,8,[`modelValue`]),t(`span`,null,r(JSON.stringify(p.colorRGB)),1)]),t(`div`,X,[s[6]||=t(`label`,{for:`cp-hsb`,class:`font-bold block mb-2`},` HSB `,-1),c(b,{modelValue:p.colorHSB,"onUpdate:modelValue":s[2]||=e=>p.colorHSB=e,inputId:`cp-hsb`,format:`hsb`,class:`mb-4`},null,8,[`modelValue`]),t(`span`,null,r(JSON.stringify(p.colorHSB)),1)])]),c(x,{code:p.code},null,8,[`code`])],64)}var te=l(K,[[`render`,Z]]),Q={data(){return{initialValues:{color:null},resolver:T(S({color:ee([C(),w(null)]).refine(e=>e!==null,{message:`Color is required.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},ne={class:`card flex justify-center`},re={class:`flex flex-col items-center gap-2`};function ie(l,p,_,y,S,C){return f(),e(a,null,[c(v,d(i(l.$attrs)),{default:g(()=>[t(`p`,null,[p[1]||=n(`ColorPicker integrates seamlessly with the `,-1),u(m,{to:`/forms`},{default:g(()=>[...p[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),p[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,ne,[c(E,{resolver:S.resolver,initialValues:S.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:g(e=>[t(`div`,re,[c(b,{name:`color`}),e.color?.invalid?(f(),o(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:g(()=>[n(r(e.color.error?.message),1)]),_:2},1024)):s(``,!0)]),c(h,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:S.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ae=l(Q,[[`render`,ie]]),oe={data(){return{code:{basic:`
import ColorPicker from '@wawjs/vue-prime/colorpicker';
`}}}};function se(t,n,r,o,s,l){return f(),e(a,null,[c(v,d(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ce=l(oe,[[`render`,se]]),le={data(){return{color:null,code:{basic:`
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
`}}}},ue={class:`card flex justify-center`};function de(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`ColorPicker is displayed as a popup by default, add `),t(`i`,null,`inline`),n(` property to customize this behavior.`)],-1)]]),_:1},16),t(`div`,ue,[c(b,{modelValue:u.color,"onUpdate:modelValue":o[0]||=e=>u.color=e,inline:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var fe=l(le,[[`render`,de]]),pe={data(){return{color:null,docs:[{data:M(`ColorPicker`),key:`ColorPicker`}]}}};function me(e,t,n,r,i,a){return f(),o(N,{docs:i.docs},{default:g(()=>[c(b,{modelValue:i.color,"onUpdate:modelValue":t[0]||=e=>i.color=e,inline:``},null,8,[`modelValue`])]),_:1},8,[`docs`])}var he=l(pe,[[`render`,me]]),ge={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:he},{id:`pt.doc.colorpicker`,label:`ColorPicker PT Options`,component:O,data:M(`ColorPicker`)}]}}},_e={class:`doc-main`};function ve(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,_e,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ColorPicker Pass Through`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var ye=l(ge,[[`render`,ve]]),be={};function $(e,r){return f(),o(v,d(i(e.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var xe=l(be,[[`render`,$]]),Se={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`ColorPicker`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:j(`ColorPicker`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`colorpicker`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:xe}]}]}}},Ce={class:`doc-main`};function we(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Ce,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ColorPicker Theming`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var Te=l(Se,[[`render`,we]]),Ee={data(){return{docs:[{id:`import`,label:`Import`,component:ce},{id:`basic`,label:`Basic`,component:V},{id:`forms`,label:`Forms`,component:ae},{id:`inline`,label:`Inline`,component:fe},{id:`format`,label:`Format`,component:te},{id:`disabled`,label:`Disabled`,component:G},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:ye,themingDoc:Te}}};function De(e,t,n,r,i,a){return f(),o(k,{title:`Vue ColorPicker Component`,header:`ColorPicker`,description:`ColorPicker is an input component to select a color.`,componentDocs:i.docs,apiDocs:[`ColorPicker`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Oe=l(Ee,[[`render`,De]]);export{Oe as default};