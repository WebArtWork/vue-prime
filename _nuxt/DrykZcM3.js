//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,hn as u,jr as d,lr as f,nr as p,pn as m,t as h,yr as g}from"#entry";import{n as _,r as v,t as y}from"./B8afjFUy.js";import{t as b}from"./DOkw7HVA.js";import{t as x}from"./CbTrwRh7.js";import{c as S,i as C,p as ee}from"./ax-hKbzX.js";import{t as w}from"./BtpykZoH.js";import{t as T}from"./m0HD7MtZ.js";import{r as E,t as D}from"./CX0eGGVu.js";import{n as O,r as k,t as A}from"./BVho7Rb6.js";import{t as j}from"./DPxNq1LU.js";import{t as M}from"./D16u7m1l.js";var N={data(){return{code:{basic:`
<span id="rememberme">Remember Me</span>
<ToggleButton aria-labelledby="rememberme" />

<ToggleButton aria-label="Remember Me" />
`}}}};function P(e,r,i,a,s,l){return f(),o(v,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:g(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` ToggleButton component uses a native button element as the switch element internally that is only visible to screen readers. Value to describe the component can be defined with `),t(`i`,null,`aria-labelledby`),n(` or `),t(`i`,null,`aria-label`),n(` props, it is highly suggested to use either of these props as the component changes the label displayed which will result in screen readers to read different labels when the component receives focus. To prevent this, always provide an aria label that does not change related to state. `)],-1),c(b,p({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`p`,null,`Keyboard interaction is derived from the native browser handling of checkboxs in a group.`,-1),r[4]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the button.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Toggles the checked state.`)])])])],-1)]),_:1},16)}var F=l(N,[[`render`,P]]),I={data(){return{checked:!1,code:{basic:`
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
`}}}},L={class:`card flex justify-center`};function R(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`ToggleButton is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,L,[c(x,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,class:`w-24`,onLabel:`On`,offLabel:`Off`},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var z=l(I,[[`render`,R]]),B={data(){return{checked:!1,code:{basic:`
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
`}}}},V={class:`card flex justify-center`};function H(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Icons and Labels can be customized using `),t(`i`,null,`onLabel`),n(`, `),t(`i`,null,`offLabel`),n(`, `),t(`i`,null,`onIcon`),n(` and `),t(`i`,null,`offIcon`),n(` properties.`)],-1)]]),_:1},16),t(`div`,V,[c(x,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,onLabel:`Locked`,offLabel:`Unlocked`,onIcon:`pi pi-lock`,offIcon:`pi pi-lock-open`,class:`w-36`,"aria-label":`Do you confirm`},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var U=l(B,[[`render`,H]]),W={data(){return{checked:!1,code:{basic:`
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
`}}}},G={class:`card flex justify-center`};function K(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,G,[c(x,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,disabled:``,onIcon:`pi pi-check`,offIcon:`pi pi-times`,class:`w-full sm:w-40`,"aria-label":`Confirmation`},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var q=l(W,[[`render`,K]]),J={data(){return{checked:!1,code:{basic:`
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
`}}}},Y={class:`card`};function X(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,Y,[c(x,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,fluid:``,onLabel:`On`,offLabel:`Off`},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var Z=l(J,[[`render`,X]]),te={data(){return{initialValues:{consent:!1},resolver:ee(S({consent:C().refine(e=>e===!0,{message:`Consent is mandatory.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},Q={class:`card flex justify-center`},ne={class:`flex flex-col items-center gap-1`};function re(l,p,_,y,S,C){return f(),e(a,null,[c(v,d(i(l.$attrs)),{default:g(()=>[t(`p`,null,[p[1]||=n(`ToggleButton integrates seamlessly with the `,-1),u(m,{to:`/forms`},{default:g(()=>[...p[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),p[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,Q,[c(w,{resolver:S.resolver,initialValues:S.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:g(e=>[t(`div`,ne,[c(x,{name:`consent`,class:`w-48`,onLabel:`Accept All`,offLabel:`Reject All`}),e.consent?.invalid?(f(),o(T,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:g(()=>[n(r(e.consent.error?.message),1)]),_:2},1024)):s(``,!0)]),c(h,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(b,{code:S.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var ie=l(te,[[`render`,re]]),ae={data(){return{code:{basic:`
import ToggleButton from '@wawjs/vue-prime/togglebutton';
`}}}};function oe(t,n,r,o,s,l){return f(),e(a,null,[c(v,d(i(t.$attrs)),null,16),c(b,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var se=l(ae,[[`render`,oe]]),ce={data(){return{checked:!1,code:{basic:`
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
`}}}},le={class:`card flex justify-center`};function ue(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,le,[c(x,{modelValue:u.checked,"onUpdate:modelValue":o[0]||=e=>u.checked=e,onIcon:`pi pi-check`,offIcon:`pi pi-times`,invalid:!u.checked,class:`w-full sm:w-40`,"aria-label":`Confirmation`},null,8,[`modelValue`,`invalid`])]),c(b,{code:u.code},null,8,[`code`])],64)}var de=l(ce,[[`render`,ue]]),fe={data(){return{checked:!1,docs:[{data:A(`ToggleButton`),key:`ToggleButton`}]}}};function pe(e,t,n,r,i,a){return f(),o(j,{docs:i.docs},{default:g(()=>[c(x,{modelValue:i.checked,"onUpdate:modelValue":t[0]||=e=>i.checked=e,onIcon:`pi pi-check`,offIcon:`pi pi-times`,class:`w-full sm:w-40`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var me=l(fe,[[`render`,pe]]),he={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:me},{id:`pt.doc.togglebutton`,label:`ToggleButton PT Options`,component:E,data:A(`ToggleButton`)}]}}},ge={class:`doc-main`};function _e(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,ge,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ToggleButton Pass Through`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var ve=l(he,[[`render`,_e]]),ye={data(){return{value1:!1,value2:!1,value3:!1,code:{basic:`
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
`}}}},be={class:`card flex flex-col items-center gap-4`};function $(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[3]||=[t(`p`,null,[n(`ToggleButton provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,be,[c(x,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,onLabel:`On`,offLabel:`Off`,size:`small`,class:`min-w-16`},null,8,[`modelValue`]),c(x,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,onLabel:`On`,offLabel:`Off`,class:`min-w-20`},null,8,[`modelValue`]),c(x,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,onLabel:`On`,offLabel:`Off`,size:`large`,class:`min-w-24`},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var xe=l(ye,[[`render`,$]]),Se={};function Ce(e,r){return f(),o(v,d(i(e.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var we=l(Se,[[`render`,Ce]]),Te={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:O(`ToggleButton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:k(`ToggleButton`)},{id:`theming.preset`,label:`Built-in Presets`,component:M,data:`togglebutton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:we}]}]}}},Ee={class:`doc-main`};function De(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Ee,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`ToggleButton Theming`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var Oe=l(Te,[[`render`,De]]),ke={data(){return{docs:[{id:`import`,label:`Import`,component:se},{id:`basic`,label:`Basic`,component:z},{id:`forms`,label:`Forms`,component:ie},{id:`customized`,label:`Customized`,component:U},{id:`sizes`,label:`Sizes`,component:xe},{id:`fluid`,label:`Fluid`,component:Z},{id:`disabled`,label:`Disabled`,component:q},{id:`invalid`,label:`Invalid`,component:de},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:ve,themingDoc:Oe}}};function Ae(e,t,n,r,i,a){return f(),o(D,{title:`Vue ToggleButton Component`,header:`ToggleButton`,description:`ToggleButton is used to select a boolean value using a button.`,componentDocs:i.docs,apiDocs:[`ToggleButton`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var je=l(ke,[[`render`,Ae]]);export{je as default};