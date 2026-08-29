import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./DZuPBnNS.js";import{t as h}from"./XAFs8w6_.js";import{t as g}from"./BDNMzG2s.js";import{t as _}from"#entry";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{n as x,t as S}from"./UnDkH7mC.js";import{t as C}from"./DL-XYGXz.js";import{n as w,r as T,t as E}from"./Dnb0vtka.js";import{t as D}from"./CIbnC4CV.js";import{t as O}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as k,i as A,p as te}from"./BGOawyKp.js";var j={data(){return{code:{basic:`
<span id="rememberme">Remember Me</span>
<ToggleButton aria-labelledby="rememberme" />

<ToggleButton aria-label="Remember Me" />
`}}}};function M(e,t,a,s,c,d){let p=C,m=y;return r(),i(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` ToggleButton component uses a native button element as the switch element internally that is only visible to screen readers. Value to describe the component can be defined with `),l(`i`,null,`aria-labelledby`),u(` or `),l(`i`,null,`aria-label`),u(` props, it is highly suggested to use either of these props as the component changes the label displayed which will result in screen readers to read different labels when the component receives focus. To prevent this, always provide an aria label that does not change related to state. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=l(`h3`,null,`Keyboard Support`,-1),t[3]||=l(`p`,null,`Keyboard interaction is derived from the native browser handling of checkboxs in a group.`,-1),t[4]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the button.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Toggles the checked state.`)])])])],-1)]),_:1},16)}var N=g(j,[[`render`,M]]),P={data(){return{checked:!1,code:{basic:`
<ToggleButton v-model="checked" onLabel="On" offLabel="Off" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleButton v-model="checked" class="w-24" onLabel="On" offLabel="Off" />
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
        <ToggleButton v-model="checked" class="w-24" onLabel="On" offLabel="Off" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},F={class:`card flex justify-center`};function I(e,i,a,o,p,m){let g=y,_=h,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`ToggleButton is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,F,[f(_,{modelValue:p.checked,"onUpdate:modelValue":i[0]||=e=>p.checked=e,class:`w-24`,onLabel:`On`,offLabel:`Off`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var L=g(P,[[`render`,I]]),R={data(){return{checked:!1,code:{basic:`
<ToggleButton v-model="checked" onLabel="Locked" offLabel="Unlocked" onIcon="pi pi-lock" 
    offIcon="pi pi-lock-open" class="w-36" aria-label="Do you confirm" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleButton v-model="checked" onLabel="Locked" offLabel="Unlocked" onIcon="pi pi-lock" 
            offIcon="pi pi-lock-open" class="w-36" aria-label="Do you confirm" />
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
        <ToggleButton v-model="checked" onLabel="Locked" offLabel="Unlocked" onIcon="pi pi-lock" 
            offIcon="pi pi-lock-open" class="w-36" aria-label="Do you confirm" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},z={class:`card flex justify-center`};function B(e,i,a,o,p,m){let g=y,_=h,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Icons and Labels can be customized using `),l(`i`,null,`onLabel`),u(`, `),l(`i`,null,`offLabel`),u(`, `),l(`i`,null,`onIcon`),u(` and `),l(`i`,null,`offIcon`),u(` properties.`)],-1)]]),_:1},16),l(`div`,z,[f(_,{modelValue:p.checked,"onUpdate:modelValue":i[0]||=e=>p.checked=e,onLabel:`Locked`,offLabel:`Unlocked`,onIcon:`pi pi-lock`,offIcon:`pi pi-lock-open`,class:`w-36`,"aria-label":`Do you confirm`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var V=g(R,[[`render`,B]]),H={data(){return{checked:!1,code:{basic:`
<ToggleButton v-model="checked" disabled onIcon="pi pi-check" offIcon="pi pi-times"
    class="w-full sm:w-40" aria-label="Confirmation" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleButton v-model="checked" disabled onIcon="pi pi-check" offIcon="pi pi-times"
            class="w-full sm:w-40" aria-label="Confirmation" />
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
        <ToggleButton v-model="checked" disabled onIcon="pi pi-check" offIcon="pi pi-times"
            class="w-full sm:w-40" aria-label="Confirmation" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},U={class:`card flex justify-center`};function W(e,i,a,o,p,m){let g=y,_=h,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),l(`div`,U,[f(_,{modelValue:p.checked,"onUpdate:modelValue":i[0]||=e=>p.checked=e,disabled:``,onIcon:`pi pi-check`,offIcon:`pi pi-times`,class:`w-full sm:w-40`,"aria-label":`Confirmation`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var G=g(H,[[`render`,W]]),K={data(){return{checked:!1,code:{basic:`
<ToggleButton v-model="checked" onLabel="On" offLabel="Off" />
`,options:`
<template>
    <div class="card">
        <ToggleButton v-model="checked" fluid onLabel="On" offLabel="Off" />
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
    <div class="card">
        <ToggleButton v-model="checked" fluid onLabel="On" offLabel="Off" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},q={class:`card`};function J(e,i,a,o,p,m){let g=y,_=h,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The `),l(`i`,null,`fluid`),u(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),l(`div`,q,[f(_,{modelValue:p.checked,"onUpdate:modelValue":i[0]||=e=>p.checked=e,fluid:``,onLabel:`On`,offLabel:`Off`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Y=g(K,[[`render`,J]]),X={data(){return{initialValues:{consent:!1},resolver:te(k({consent:A().refine(e=>e===!0,{message:`Consent is mandatory.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col items-center gap-1">
        <ToggleButton name="consent" class="w-48" onLabel="Accept All" offLabel="Reject All" />
        <Message v-if="$form.consent?.invalid" severity="error" variant="simple">{{ $form.consent.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col items-center gap-1">
                <ToggleButton name="consent" class="w-48" onLabel="Accept All" offLabel="Reject All" />
                <Message v-if="$form.consent?.invalid" severity="error" variant="simple">{{ $form.consent.error?.message }}</Message>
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
                consent: false
            },
            resolver: zodResolver(
                z.object({
                    consent: z.boolean().refine((val) => val === true, { message: 'Consent is mandatory.' })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col items-center gap-1">
                <ToggleButton name="consent" class="w-48" onLabel="Accept All" offLabel="Reject All" />
                <Message v-if="$form.consent?.invalid" severity="error" variant="simple">{{ $form.consent.error?.message }}</Message>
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
    consent: false
});

const resolver = ref(zodResolver(
    z.object({
        consent: z.boolean().refine((val) => val === true, { message: 'Consent is mandatory.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Z={class:`card flex justify-center`},Q={class:`flex flex-col items-center gap-1`};function ne(o,g,v,b,x,S){let w=p,T=y,E=h,D=m,O=_,k=ee,A=C;return r(),s(c,null,[f(T,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[g[1]||=u(`ToggleButton integrates seamlessly with the `,-1),f(w,{to:`/forms`},{default:n(()=>[...g[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),g[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,Z,[f(k,{resolver:x.resolver,initialValues:x.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4`},{default:n(t=>[l(`div`,Q,[f(E,{name:`consent`,class:`w-48`,onLabel:`Accept All`,offLabel:`Reject All`}),t.consent?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.consent.error?.message),1)]),_:2},1024)):a(``,!0)]),f(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:x.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var re=g(X,[[`render`,ne]]),ie={data(){return{code:{basic:`
import ToggleButton from '@wawjs/vue-prime/togglebutton';
`}}}};function ae(e,n,i,a,o,l){let u=y,p=C;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var oe=g(ie,[[`render`,ae]]),se={data(){return{checked:!1,code:{basic:`
<ToggleButton v-model="checked" onIcon="pi pi-check" offIcon="pi pi-times" :invalid="!checked" class="w-full sm:w-40" aria-label="Confirmation" />
`,options:`
<template>
    <div class="card flex justify-center">
        <ToggleButton v-model="checked" onIcon="pi pi-check" offIcon="pi pi-times" :invalid="!checked" class="w-full sm:w-40" aria-label="Confirmation" />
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
        <ToggleButton v-model="checked" onIcon="pi pi-check" offIcon="pi pi-times" :invalid="!checked" class="w-full sm:w-40" aria-label="Confirmation" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked = ref(false);
<\/script>
`}}}},ce={class:`card flex justify-center`};function le(e,i,a,o,p,m){let g=y,_=h,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Invalid state is displayed using the `),l(`i`,null,`invalid`),u(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),l(`div`,ce,[f(_,{modelValue:p.checked,"onUpdate:modelValue":i[0]||=e=>p.checked=e,onIcon:`pi pi-check`,offIcon:`pi pi-times`,invalid:!p.checked,class:`w-full sm:w-40`,"aria-label":`Confirmation`},null,8,[`modelValue`,`invalid`])]),f(v,{code:p.code},null,8,[`code`])],64)}var ue=g(se,[[`render`,le]]),de={data(){return{checked:!1,docs:[{data:E(`ToggleButton`),key:`ToggleButton`}]}}};function fe(e,t,a,o,s,c){let l=h,u=D;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.checked,"onUpdate:modelValue":t[0]||=e=>s.checked=e,onIcon:`pi pi-check`,offIcon:`pi pi-times`,class:`w-full sm:w-40`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var pe=g(de,[[`render`,fe]]),me={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:pe},{id:`pt.doc.togglebutton`,label:`ToggleButton PT Options`,component:x,data:E(`ToggleButton`)}]}}},he={class:`doc-main`};function ge(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,he,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ToggleButton Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var _e=g(me,[[`render`,ge]]),ve={data(){return{value1:!1,value2:!1,value3:!1,code:{basic:`
<ToggleButton v-model="value1" onLabel="On" offLabel="Off" size="small" class="min-w-16" />
<ToggleButton v-model="value2" onLabel="On" offLabel="Off" class="min-w-20" />
<ToggleButton v-model="value3" onLabel="On" offLabel="Off" size="large" class="min-w-24" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <ToggleButton v-model="value1" onLabel="On" offLabel="Off" size="small" class="min-w-16" />
        <ToggleButton v-model="value2" onLabel="On" offLabel="Off" class="min-w-20" />
        <ToggleButton v-model="value3" onLabel="On" offLabel="Off" size="large" class="min-w-24" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: false,
            value2: false,
            value3: false
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <ToggleButton v-model="value1" onLabel="On" offLabel="Off" size="small" class="min-w-16" />
        <ToggleButton v-model="value2" onLabel="On" offLabel="Off" class="min-w-20" />
        <ToggleButton v-model="value3" onLabel="On" offLabel="Off" size="large" class="min-w-24" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(false);
const value2 = ref(false);
const value3 = ref(false);
<\/script>
`}}}},ye={class:`card flex flex-col items-center gap-4`};function be(e,i,a,o,p,m){let g=y,_=h,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,[u(`ToggleButton provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,ye,[f(_,{modelValue:p.value1,"onUpdate:modelValue":i[0]||=e=>p.value1=e,onLabel:`On`,offLabel:`Off`,size:`small`,class:`min-w-16`},null,8,[`modelValue`]),f(_,{modelValue:p.value2,"onUpdate:modelValue":i[1]||=e=>p.value2=e,onLabel:`On`,offLabel:`Off`,class:`min-w-20`},null,8,[`modelValue`]),f(_,{modelValue:p.value3,"onUpdate:modelValue":i[2]||=e=>p.value3=e,onLabel:`On`,offLabel:`Off`,size:`large`,class:`min-w-24`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var $=g(ve,[[`render`,be]]),xe={};function Se(e,a){let o=y;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ce=g(xe,[[`render`,Se]]),we={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:w(`ToggleButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:T(`ToggleButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`togglebutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ce}]}]}}},Te={class:`doc-main`};function Ee(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,Te,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`ToggleButton Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var De=g(we,[[`render`,Ee]]),Oe={data(){return{docs:[{id:`import`,label:`Import`,component:oe},{id:`basic`,label:`Basic`,component:L},{id:`forms`,label:`Forms`,component:re},{id:`customized`,label:`Customized`,component:V},{id:`sizes`,label:`Sizes`,component:$},{id:`fluid`,label:`Fluid`,component:Y},{id:`disabled`,label:`Disabled`,component:G},{id:`invalid`,label:`Invalid`,component:ue},{id:`accessibility`,label:`Accessibility`,component:N}],ptComponent:_e,themingDoc:De}}};function ke(e,t,n,a,o,s){let c=S;return r(),i(c,{title:`Vue ToggleButton Component`,header:`ToggleButton`,description:`ToggleButton is used to select a boolean value using a button.`,componentDocs:o.docs,apiDocs:[`ToggleButton`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ae=g(Oe,[[`render`,ke]]);export{Ae as default};