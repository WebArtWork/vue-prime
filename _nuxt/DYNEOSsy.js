import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,f as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./BJe5RCUZ.js";import{t as h}from"./DZuPBnNS.js";import{t as g}from"./RdVSowL4.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"#entry";import{n as y,r as b,t as x}from"./YJ0vMrr-.js";import{n as S,t as C}from"./UnDkH7mC.js";import{t as w}from"./DL-XYGXz.js";import{n as T,r as E,t as D}from"./Dnb0vtka.js";import{t as O}from"./CIbnC4CV.js";import{t as k}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as A,i as te,p as j}from"./BGOawyKp.js";var M={data(){return{code:{basic:`
<label for="switch1">Remember Me</label>
<ToggleSwitch inputId="switch1" />

<span id="switch2">Remember Me</span>
<ToggleSwitch aria-labelledby="switch2" />

<ToggleSwitch aria-label="Remember Me" />
`}}}};function N(e,t,n,o,c,l){let f=w,m=b;return i(),a(m,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=u(`h3`,null,`Screen Reader`,-1),t[1]||=u(`p`,null,[d(` ToggleSwitch component uses a hidden native checkbox element with `),u(`i`,null,`switch`),d(` role internally that is only visible to screen readers. Value to describe the component can either be provided via `),u(`i`,null,`label`),d(` tag combined with `),u(`i`,null,`id`),d(` prop or using `),u(`i`,null,`aria-labelledby`),d(`, `),u(`i`,null,`aria-label`),d(` props. `)],-1),p(f,s({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=u(`h3`,null,`Keyboard Support`,-1),t[3]||=u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the switch.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Toggles the checked state.`)])])])],-1)]),_:1},16)}var P=_(M,[[`render`,N]]),F={data(){return{checked:!1,code:{basic:`
<ToggleSwitch v-model="checked" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},I={class:`card flex justify-center`};function L(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`ToggleSwitch is used with the `),u(`i`,null,`v-model`),d(` property for two-way value binding.`)],-1)]]),_:1},16),u(`div`,I,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var R=_(F,[[`render`,L]]),z={data(){return{checked:!1,code:{basic:`
<ToggleSwitch v-model="checked" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" disabled />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},B={class:`card flex justify-center`};function V(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`When `),u(`i`,null,`disabled`),d(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),u(`div`,B,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,disabled:``},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var H=_(z,[[`render`,V]]),U={data(){return{initialValues:{activation:!1},resolver:j(A({activation:te().refine(e=>e===!0,{message:`Activation is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-48">
    <div class="flex flex-col items-center gap-2">
        <ToggleSwitch name="activation" />
        <Message v-if="$form.activation?.invalid" severity="error" size="small" variant="simple">{{ $form.activation.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-48">
            <div class="flex flex-col items-center gap-2">
                <ToggleSwitch name="activation" />
                <Message v-if="$form.activation?.invalid" severity="error" size="small" variant="simple">{{ $form.activation.error?.message }}</Message>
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
                activation: false
            },
            resolver: zodResolver(
                z.object({
                    activation: z.boolean().refine((val) => val === true, { message: 'Activation is required.' })
                })
            ),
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-48">
            <div class="flex flex-col items-center gap-2">
                <ToggleSwitch name="activation" />
                <Message v-if="$form.activation?.invalid" severity="error" size="small" variant="simple">{{ $form.activation.error?.message }}</Message>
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
    activation: false
});
const resolver = ref(zodResolver(
    z.object({
        activation: z.boolean().refine((val) => val === true, { message: 'Activation is required.' })
    })
));
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},W={class:`card flex justify-center`},G={class:`flex flex-col items-center gap-2`};function K(t,s,_,y,x,S){let C=m,T=b,E=g,D=h,O=v,k=ee,A=w;return i(),c(l,null,[p(T,n(f(t.$attrs)),{default:r(()=>[u(`p`,null,[s[1]||=d(`ToggleSwitch integrates seamlessly with the `,-1),p(C,{to:`/forms`},{default:r(()=>[...s[0]||=[d(`PrimeVue Forms`,-1)]]),_:1}),s[2]||=d(` library.`,-1)])]),_:1},16),u(`div`,W,[p(k,{resolver:x.resolver,initialValues:x.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4 w-48`},{default:r(t=>[u(`div`,G,[p(E,{name:`activation`}),t.activation?.invalid?(i(),a(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:r(()=>[d(e(t.activation.error?.message),1)]),_:2},1024)):o(``,!0)]),p(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),p(A,{code:x.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var q=_(U,[[`render`,K]]),J={data(){return{code:{basic:`
import ToggleSwitch from '@wawjs/vue-prime/toggleswitch';
`}}}};function Y(e,t,r,a,o,s){let u=b,d=w;return i(),c(l,null,[p(u,n(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var X=_(J,[[`render`,Y]]),Z={data(){return{checked:!1,code:{basic:`
<ToggleSwitch v-model="checked" :invalid="!checked" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" :invalid="!checked" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" :invalid="!checked" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},Q={class:`card flex justify-center`};function ne(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Invalid state is displayed using the `),u(`i`,null,`invalid`),d(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),u(`div`,Q,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,invalid:!s.checked},null,8,[`modelValue`,`invalid`])]),p(v,{code:s.code},null,8,[`code`])],64)}var re=_(Z,[[`render`,ne]]),ie={data(){return{checked:!0,code:{basic:`
<ToggleSwitch v-model="checked" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: true
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(true);
<\/script>
`}}}},ae={class:`card flex justify-center`};function oe(e,t,a,o,s,m){let h=b,_=g,v=w;return i(),c(l,null,[p(h,n(f(e.$attrs)),{default:r(()=>[...t[1]||=[u(`p`,null,[d(`Enabling `),u(`i`,null,`checked`),d(` property displays the component as active initially.`)],-1)]]),_:1},16),u(`div`,ae,[p(_,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e},null,8,[`modelValue`])]),p(v,{code:s.code},null,8,[`code`])],64)}var se=_(ie,[[`render`,oe]]),ce={data(){return{checked:!1,code:{basic:`
<ToggleSwitch v-model="checked">
    <template #handle="{ checked }">
        <i :class="['!text-xs pi', { 'pi-check': checked, 'pi-times': !checked }]" />
    </template>
</ToggleSwitch>
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked">
            <template #handle="{ checked }">
                <i :class="['!text-xs pi', { 'pi-check': checked, 'pi-times': !checked }]" />
            </template>
        </ToggleSwitch>
    </div>
</template>

<script>
export default {
    data() {
        return {
            checked: false
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ToggleSwitch v-model="checked">
            <template #handle="{ checked }">
                <i :class="['!text-xs pi', { 'pi-check': checked, 'pi-times': !checked }]" />
            </template>
        </ToggleSwitch>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},le={class:`card flex justify-center`};function ue(e,a,o,s,m,h){let _=b,v=g,y=w;return i(),c(l,null,[p(_,n(f(e.$attrs)),{default:r(()=>[...a[1]||=[u(`p`,null,[d(`The `),u(`i`,null,`handle`),d(` slot is available to display custom content.`)],-1)]]),_:1},16),u(`div`,le,[p(v,{modelValue:m.checked,"onUpdate:modelValue":a[0]||=e=>m.checked=e},{handle:r(({checked:e})=>[u(`i`,{class:t([`!text-xs pi`,{"pi-check":e,"pi-times":!e}])},null,2)]),_:1},8,[`modelValue`])]),p(y,{code:m.code},null,8,[`code`])],64)}var de=_(ce,[[`render`,ue]]),fe={data(){return{checked:!1,docs:[{data:D(`ToggleSwitch`),key:`ToggleSwitch`}]}}};function pe(e,t,n,o,s,c){let l=g,u=O;return i(),a(u,{docs:s.docs},{default:r(()=>[p(l,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var me=_(fe,[[`render`,pe]]),he={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:me},{id:`pt.doc.toggleswitch`,label:`ToggleSwitch PT Options`,component:S,data:D(`ToggleSwitch`)}]}}},ge={class:`doc-main`};function _e(e,t,n,r,a,o){let s=y,d=x;return i(),c(l,null,[u(`div`,ge,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`ToggleSwitch Pass Through`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var ve=_(he,[[`render`,_e]]),ye={};function be(e,t){let o=b;return i(),a(o,n(f(e.$attrs)),{default:r(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=_(ye,[[`render`,be]]),xe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`ToggleSwitch`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:E(`ToggleSwitch`)},{id:`theming.preset`,label:`Built-in Presets`,component:k,data:`toggleswitch`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},Se={class:`doc-main`};function Ce(e,t,n,r,a,o){let s=y,d=x;return i(),c(l,null,[u(`div`,Se,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`ToggleSwitch Theming`)],-1),p(s,{docs:a.docs},null,8,[`docs`])]),p(d,{docs:a.docs},null,8,[`docs`])],64)}var we=_(xe,[[`render`,Ce]]),Te={data(){return{docs:[{id:`import`,label:`Import`,component:X},{id:`basic`,label:`Basic`,component:R},{id:`forms`,label:`Forms`,component:q},{id:`preselection`,label:`Preselection`,component:se},{id:`invalid`,label:`Invalid`,component:re},{id:`template`,label:`Template`,component:de},{id:`disabled`,label:`Disabled`,component:H},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:ve,themingDoc:we}}};function Ee(e,t,n,r,o,s){let c=C;return i(),a(c,{title:`Vue ToggleSwitch Component`,header:`ToggleSwitch`,description:`ToggleSwitch is used to select a boolean value.`,componentDocs:o.docs,apiDocs:[`ToggleSwitch`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var De=_(Te,[[`render`,Ee]]);export{De as default};