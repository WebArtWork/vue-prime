//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as ee,Yn as c,_ as l,hn as u,jr as d,lr as f,nr as p,pn as m,t as h,yr as g}from"#entry";import{n as _,r as v,t as y}from"./B8afjFUy.js";import{t as b}from"./DOkw7HVA.js";import{t as x}from"./Bbl6VKL8.js";import{c as S,i as C,p as w}from"./ax-hKbzX.js";import{t as T}from"./BtpykZoH.js";import{t as E}from"./m0HD7MtZ.js";import{r as D,t as O}from"./CX0eGGVu.js";import{n as k,r as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={data(){return{code:{basic:`
<label for="switch1">Remember Me</label>
<ToggleSwitch inputId="switch1" />

<span id="switch2">Remember Me</span>
<ToggleSwitch aria-labelledby="switch2" />

<ToggleSwitch aria-label="Remember Me" />
`}}}};function F(e,t,i,a,o,ee){return f(),s(v,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:g(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` ToggleSwitch component uses a hidden native checkbox element with `),n(`i`,null,`switch`),r(` role internally that is only visible to screen readers. Value to describe the component can either be provided via `),n(`i`,null,`label`),r(` tag combined with `),n(`i`,null,`id`),r(` prop or using `),n(`i`,null,`aria-labelledby`),r(`, `),n(`i`,null,`aria-label`),r(` props. `)],-1),c(b,p({code:o.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=n(`h3`,null,`Keyboard Support`,-1),t[3]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the switch.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Toggles the checked state.`)])])])],-1)]),_:1},16)}var I=l(P,[[`render`,F]]),L={data(){return{checked:!1,code:{basic:`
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
`}}}},R={class:`card flex justify-center`};function z(e,i,s,ee,l,u){return f(),t(o,null,[c(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(`ToggleSwitch is used with the `),n(`i`,null,`v-model`),r(` property for two-way value binding.`)],-1)]]),_:1},16),n(`div`,R,[c(x,{modelValue:l.checked,"onUpdate:modelValue":i[0]||=e=>l.checked=e},null,8,[`modelValue`])]),c(b,{code:l.code},null,8,[`code`])],64)}var B=l(L,[[`render`,z]]),V={data(){return{checked:!1,code:{basic:`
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
`}}}},H={class:`card flex justify-center`};function U(e,i,s,ee,l,u){return f(),t(o,null,[c(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(`When `),n(`i`,null,`disabled`),r(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),n(`div`,H,[c(x,{modelValue:l.checked,"onUpdate:modelValue":i[0]||=e=>l.checked=e,disabled:``},null,8,[`modelValue`])]),c(b,{code:l.code},null,8,[`code`])],64)}var W=l(V,[[`render`,U]]),G={data(){return{initialValues:{activation:!1},resolver:w(S({activation:C().refine(e=>e===!0,{message:`Activation is required.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},K={class:`card flex justify-center`},q={class:`flex flex-col items-center gap-2`};function J(e,l,p,_,y,S){return f(),t(o,null,[c(v,d(a(e.$attrs)),{default:g(()=>[n(`p`,null,[l[1]||=r(`ToggleSwitch integrates seamlessly with the `,-1),u(m,{to:`/forms`},{default:g(()=>[...l[0]||=[r(`PrimeVue Forms`,-1)]]),_:1}),l[2]||=r(` library.`,-1)])]),_:1},16),n(`div`,K,[c(T,{resolver:y.resolver,initialValues:y.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4 w-48`},{default:g(e=>[n(`div`,q,[c(x,{name:`activation`}),e.activation?.invalid?(f(),s(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:g(()=>[r(i(e.activation.error?.message),1)]),_:2},1024)):ee(``,!0)]),c(h,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(b,{code:y.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Y=l(G,[[`render`,J]]),X={data(){return{code:{basic:`
import ToggleSwitch from '@wawjs/vue-prime/toggleswitch';
`}}}};function te(e,n,r,i,s,ee){return f(),t(o,null,[c(v,d(a(e.$attrs)),null,16),c(b,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Z=l(X,[[`render`,te]]),Q={data(){return{checked:!1,code:{basic:`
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
`}}}},ne={class:`card flex justify-center`};function re(e,i,s,ee,l,u){return f(),t(o,null,[c(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(`Invalid state is displayed using the `),n(`i`,null,`invalid`),r(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),n(`div`,ne,[c(x,{modelValue:l.checked,"onUpdate:modelValue":i[0]||=e=>l.checked=e,invalid:!l.checked},null,8,[`modelValue`,`invalid`])]),c(b,{code:l.code},null,8,[`code`])],64)}var ie=l(Q,[[`render`,re]]),ae={data(){return{checked:!0,code:{basic:`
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
`}}}},oe={class:`card flex justify-center`};function se(e,i,s,ee,l,u){return f(),t(o,null,[c(v,d(a(e.$attrs)),{default:g(()=>[...i[1]||=[n(`p`,null,[r(`Enabling `),n(`i`,null,`checked`),r(` property displays the component as active initially.`)],-1)]]),_:1},16),n(`div`,oe,[c(x,{modelValue:l.checked,"onUpdate:modelValue":i[0]||=e=>l.checked=e},null,8,[`modelValue`])]),c(b,{code:l.code},null,8,[`code`])],64)}var ce=l(ae,[[`render`,se]]),le={data(){return{checked:!1,code:{basic:`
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
`}}}},ue={class:`card flex justify-center`};function de(i,s,ee,l,u,p){return f(),t(o,null,[c(v,d(a(i.$attrs)),{default:g(()=>[...s[1]||=[n(`p`,null,[r(`The `),n(`i`,null,`handle`),r(` slot is available to display custom content.`)],-1)]]),_:1},16),n(`div`,ue,[c(x,{modelValue:u.checked,"onUpdate:modelValue":s[0]||=e=>u.checked=e},{handle:g(({checked:t})=>[n(`i`,{class:e([`!text-xs pi`,{"pi-check":t,"pi-times":!t}])},null,2)]),_:1},8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var fe=l(le,[[`render`,de]]),pe={data(){return{checked:!1,docs:[{data:j(`ToggleSwitch`),key:`ToggleSwitch`}]}}};function me(e,t,n,r,i,a){return f(),s(M,{docs:i.docs},{default:g(()=>[c(x,{modelValue:i.checked,"onUpdate:modelValue":t[0]||=e=>i.checked=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var he=l(pe,[[`render`,me]]),ge={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:he},{id:`pt.doc.toggleswitch`,label:`ToggleSwitch PT Options`,component:D,data:j(`ToggleSwitch`)}]}}},_e={class:`doc-main`};function ve(e,r,i,a,s,ee){return f(),t(o,null,[n(`div`,_e,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ToggleSwitch Pass Through`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var ye=l(ge,[[`render`,ve]]),be={};function $(e,t){return f(),s(v,d(a(e.$attrs)),{default:g(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var xe=l(be,[[`render`,$]]),Se={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`ToggleSwitch`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:A(`ToggleSwitch`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`toggleswitch`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:xe}]}]}}},Ce={class:`doc-main`};function we(e,r,i,a,s,ee){return f(),t(o,null,[n(`div`,Ce,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`ToggleSwitch Theming`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var Te=l(Se,[[`render`,we]]),Ee={data(){return{docs:[{id:`import`,label:`Import`,component:Z},{id:`basic`,label:`Basic`,component:B},{id:`forms`,label:`Forms`,component:Y},{id:`preselection`,label:`Preselection`,component:ce},{id:`invalid`,label:`Invalid`,component:ie},{id:`template`,label:`Template`,component:fe},{id:`disabled`,label:`Disabled`,component:W},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:ye,themingDoc:Te}}};function De(e,t,n,r,i,a){return f(),s(O,{title:`Vue ToggleSwitch Component`,header:`ToggleSwitch`,description:`ToggleSwitch is used to select a boolean value.`,componentDocs:i.docs,apiDocs:[`ToggleSwitch`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Oe=l(Ee,[[`render`,De]]);export{Oe as default};