//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,h as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./ClFJQ1tF.js";import{t as C}from"./C3vrpcXY.js";import{c as ee,d as te,p as w}from"./ax-hKbzX.js";import{t as T}from"./BtpykZoH.js";import{t as E}from"./m0HD7MtZ.js";import{t as D}from"./7Xmd6W4m.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as j,t as M}from"./BVho7Rb6.js";import{t as N}from"./DPxNq1LU.js";import{t as P}from"./D16u7m1l.js";var F={data(){return{code:{basic:`
<label for="address1">Address 1</label>
<Textarea id="address1" />

<span id="address2">Address 2</span>
<Textarea aria-labelledby="address2" />

<Textarea aria-label="Address Details"/>
`}}}};function I(e,r,i,a,s,l){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Textarea component renders a native textarea element that implicitly includes any passed prop. Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`id`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. `)],-1),c(x,m({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the input.`)])])])],-1)]),_:1},16)}var L=l(F,[[`render`,I]]),R={data(){return{value:``,code:{basic:`
<Textarea v-model="value" autoResize rows="5" cols="30" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" autoResize rows="5" cols="30" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" autoResize rows="5" cols="30" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},z={class:`card flex justify-center`};function B(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`autoResize`),n(` is enabled, textarea grows instead of displaying a scrollbar.`)],-1)]]),_:1},16),t(`div`,z,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,autoResize:``,rows:`5`,cols:`30`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var V=l(R,[[`render`,B]]),H={data(){return{value:``,code:{basic:`
<Textarea v-model="value" rows="5" cols="30" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},U={class:`card flex justify-center`};function W(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Textarea is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,U,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,rows:`5`,cols:`30`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var G=l(H,[[`render`,W]]),K={data(){return{value:`Disabled`,code:{basic:`
<Textarea v-model="value" rows="5" cols="30" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 'Disabled'
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" disabled />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('Disabled');
<\/script>
`}}}},q={class:`card flex justify-center`};function J(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,q,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,rows:`5`,cols:`30`,disabled:``,style:{resize:`none`}},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Y=l(K,[[`render`,J]]),X={data(){return{value:``,code:{basic:`
<Textarea v-model="value" variant="filled" rows="5" cols="30" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" variant="filled" rows="5" cols="30" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" variant="filled" rows="5" cols="30" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},Z={class:`card flex justify-center`};function Q(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,Z,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,variant:`filled`,rows:`5`,cols:`30`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ne=l(X,[[`render`,Q]]),re={data(){return{value1:``,value2:``,value3:``,code:{basic:`
<FloatLabel>
    <Textarea id="over_label" v-model="value1" rows="5" cols="30" style="resize: none" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <Textarea id="in_label" v-model="value2" rows="5" cols="30" style="resize: none" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <Textarea id="on_label" v-model="value3" rows="5" cols="30" style="resize: none" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Textarea id="over_label" v-model="value1" rows="5" cols="30" style="resize: none" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Textarea id="in_label" v-model="value2" rows="5" cols="30" style="resize: none" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Textarea id="on_label" v-model="value3" rows="5" cols="30" style="resize: none" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: '',
            value2: '',
            value3: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Textarea id="over_label" v-model="value1" rows="5" cols="30" style="resize: none" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Textarea id="in_label" v-model="value2" rows="5" cols="30" style="resize: none" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Textarea id="on_label" v-model="value3" rows="5" cols="30" style="resize: none" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('');
const value2 = ref('');
const value3 = ref('');
<\/script>
`}}}},ie={class:`card flex flex-wrap justify-center items-stretch gap-4`};function ae(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[4]||=n(`A floating label appears on top of the input field when focused. Visit `,-1),c(u,{to:`/floatlabel`},{default:_(()=>[...o[3]||=[n(`FloatLabel`,-1)]]),_:1}),o[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,ie,[c(C,null,{default:_(()=>[c(S,{id:`over_label`,modelValue:d.value1,"onUpdate:modelValue":o[0]||=e=>d.value1=e,rows:`5`,cols:`30`,style:{resize:`none`},class:`h-full`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),c(C,{variant:`in`},{default:_(()=>[c(S,{id:`in_label`,modelValue:d.value2,"onUpdate:modelValue":o[1]||=e=>d.value2=e,rows:`5`,cols:`30`,style:{resize:`none`},class:`h-full`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),c(C,{variant:`on`},{default:_(()=>[c(S,{id:`on_label`,modelValue:d.value3,"onUpdate:modelValue":o[2]||=e=>d.value3=e,rows:`5`,cols:`30`,style:{resize:`none`},class:`h-full`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var oe=l(re,[[`render`,ae]]),se={data(){return{value:``,code:{basic:`
<Textarea v-model="value" rows="5" fluid />
`,options:`
<template>
    <div class="card">
        <Textarea v-model="value" rows="5" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Textarea v-model="value" rows="5" fluid />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},ce={class:`card`};function le(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,ce,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,rows:`5`,fluid:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ue=l(se,[[`render`,le]]),de={data(){return{initialValues:{address:``},resolver:w(ee({address:te().min(1,{message:`Address is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
        <Textarea name="address" rows="5" cols="30" style="resize: none" />
        <Message v-if="$form.address?.invalid" severity="error" size="small" variant="simple">{{ $form.address.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col gap-1">
                <Textarea name="address" rows="5" cols="30" style="resize: none" />
                <Message v-if="$form.address?.invalid" severity="error" size="small" variant="simple">{{ $form.address.error?.message }}</Message>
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
                address: ''
            },
            resolver: zodResolver(
                z.object({
                    address: z.string().min(1, { message: 'Address is required.' })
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
            <div class="flex flex-col gap-1">
                <Textarea name="address" rows="5" cols="30" style="resize: none" />
                <Message v-if="$form.address?.invalid" severity="error" size="small" variant="simple">{{ $form.address.error?.message }}</Message>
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
    address: ''
});
const resolver = ref(zodResolver(
    z.object({
        address: z.string().min(1, { message: 'Address is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},fe={class:`card flex justify-center`},pe={class:`flex flex-col gap-1`};function me(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`Textarea integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,fe,[c(T,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:_(e=>[t(`div`,pe,[c(S,{name:`address`,rows:`5`,cols:`30`,style:{resize:`none`}}),e.address?.invalid?(p(),o(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.address.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var he=l(de,[[`render`,me]]),ge={data(){return{value:null,code:{basic:`
<IftaLabel>
    <Textarea id="description" v-model="value" rows="5" cols="30" style="resize: none" />
    <label for="description">Description</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <Textarea id="description" v-model="value" rows="5" cols="30" style="resize: none" />
            <label for="description">Description</label>
        </IftaLabel>
    </div>
</template>

<script>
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
            <Textarea id="description" v-model="value" rows="5" cols="30" style="resize: none" />
            <label for="description">Description</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},_e={class:`card flex justify-center`};function ve(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),c(u,{to:`/iftalabel`},{default:_(()=>[...o[1]||=[n(`IftaLabel`,-1)]]),_:1}),o[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,_e,[c(D,null,{default:_(()=>[c(S,{id:`description`,modelValue:d.value,"onUpdate:modelValue":o[0]||=e=>d.value=e,rows:`5`,cols:`30`,style:{resize:`none`}},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`description`},`Description`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var ye=l(ge,[[`render`,ve]]),be={data(){return{code:{basic:`
import Textarea from '@wawjs/vue-prime/textarea';
`}}}};function xe(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Se=l(be,[[`render`,xe]]),Ce={data(){return{value:``,code:{basic:`
<Textarea v-model="value" rows="5" cols="30" :invalid="!value" style="resize: none" placeholder="Address" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" :invalid="!value" style="resize: none" placeholder="Address" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: ''
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Textarea v-model="value" rows="5" cols="30" :invalid="!value" style="resize: none" placeholder="Address" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('');
<\/script>
`}}}},we={class:`card flex justify-center`};function Te(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,we,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,rows:`5`,cols:`30`,invalid:!u.value,style:{resize:`none`},placeholder:`Address`},null,8,[`modelValue`,`invalid`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Ee=l(Ce,[[`render`,Te]]),De={data(){return{value:null,docs:[{data:M(`Textarea`),key:`Textarea`}]}}};function Oe(e,t,n,r,i,a){return p(),o(N,{docs:i.docs},{default:_(()=>[c(S,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,rows:`5`,cols:`30`,style:{resize:`none`}},null,8,[`modelValue`])]),_:1},8,[`docs`])}var ke=l(De,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ke},{id:`pt.doc.textarea`,label:`Textarea PT Options`,component:O,data:M(`Textarea`)}]}}},je={class:`doc-main`};function Me(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,je,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Textarea Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Ne=l(Ae,[[`render`,Me]]),Pe={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<Textarea v-model="value1" size="small" placeholder="Small" rows="3" />
<Textarea v-model="value2" placeholder="Normal" rows="3" />
<Textarea v-model="value3" size="large" placeholder="Large" rows="3" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Textarea v-model="value1" size="small" placeholder="Small" rows="3" />
        <Textarea v-model="value2" placeholder="Normal" rows="3" />
        <Textarea v-model="value3" size="large" placeholder="Large" rows="3" />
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
        <Textarea v-model="value1" size="small" placeholder="Small" rows="3" />
        <Textarea v-model="value2" placeholder="Normal" rows="3" />
        <Textarea v-model="value3" size="large" placeholder="Large" rows="3" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},$={class:`card flex flex-col items-center gap-4`};function Fe(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`Textarea provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,$,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,size:`small`,placeholder:`Small`,rows:`3`},null,8,[`modelValue`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,placeholder:`Normal`,rows:`3`},null,8,[`modelValue`]),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,size:`large`,placeholder:`Large`,rows:`3`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Ie=l(Pe,[[`render`,Fe]]),Le={};function Re(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ze=l(Le,[[`render`,Re]]),Be={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`Textarea`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:j(`Textarea`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`textarea`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ze}]}]}}},Ve={class:`doc-main`};function He(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Ve,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Textarea Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Ue=l(Be,[[`render`,He]]),We={data(){return{docs:[{id:`import`,label:`Import`,component:Se},{id:`basic`,label:`Basic`,component:G},{id:`forms`,label:`Forms`,component:he},{id:`auto-resize`,label:`Auto Resize`,component:V},{id:`floatlabel`,label:`Float Label`,component:oe},{id:`iftalabel`,label:`Ifta Label`,component:ye},{id:`sizes`,label:`Sizes`,component:Ie},{id:`fluid`,label:`Fluid`,component:ue},{id:`filled`,label:`Filled`,component:ne},{id:`disabled`,label:`Disabled`,component:Y},{id:`invalid`,label:`Invalid`,component:Ee},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:Ne,themingDoc:Ue}}};function Ge(e,t,n,r,i,a){return p(),o(k,{title:`Vue Textarea Component`,header:`Textarea`,description:`Textarea adds styling and autoResize functionality to standard textarea element.`,componentDocs:i.docs,apiDocs:[`Textarea`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ke=l(We,[[`render`,Ge]]);export{Ke as default};