//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,dr as u,h as d,hn as f,jr as p,lr as m,nr as h,pn as g,t as _,yr as v}from"#entry";import{n as y,r as b,t as x}from"./B8afjFUy.js";import{t as S}from"./DOkw7HVA.js";import{t as C}from"./DzvJqBgf.js";import{t as w}from"./C3vrpcXY.js";import{c as ee,d as te,p as T}from"./ax-hKbzX.js";import{t as E}from"./BtpykZoH.js";import{t as D}from"./m0HD7MtZ.js";import{t as O}from"./7Xmd6W4m.js";import{r as k,t as A}from"./CX0eGGVu.js";import{n as j,r as M,t as N}from"./BVho7Rb6.js";import{t as P}from"./DPxNq1LU.js";import{t as F}from"./1ejQiEYW.js";import{t as I}from"./D16u7m1l.js";var L={data(){return{code:{basic:`
<label for="pwd1">Password</label>
<Password inputId="pwd1" />

<span id="pwd2">Password</span>
<Password aria-labelledby="pwd2" />

<Password aria-label="Password"/>
`}}}};function R(e,r,i,a,s,l){return m(),o(b,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:v(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`id`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. Screen reader is notified about the changes to the strength of the password using a section that has `),t(`i`,null,`aria-live`),n(` while typing. `)],-1),c(S,h({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the input.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`escape`)]),t(`td`,null,`Hides the strength meter if open.`)])])])],-1)]),_:1},16)}var z=l(L,[[`render`,R]]),B={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},V={class:`card flex justify-center`};function H(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[1]||=[t(`p`,null,[n(`Password is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,V,[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,feedback:!1},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var U=l(B,[[`render`,H]]),W={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" showClear inputClass="w-56" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" showClear inputClass="w-56" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" showClear inputClass="w-56" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},G={class:`card flex justify-center`};function K(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`showClear`),n(` is enabled, a clear icon is added to reset the Password.`)],-1)]]),_:1},16),t(`div`,G,[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,feedback:!1,showClear:``,inputClass:`w-56`},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var q=l(W,[[`render`,K]]),J={data(){return{value:null,code:{basic:`
<Password disabled placeholder="Disabled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password disabled placeholder="Disabled" />
    </div>
</template>

<script>
export default {};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password disabled placeholder="Disabled" />
    </div>
</template>

<script setup>
<\/script>
`}}}},Y={class:`card flex justify-center`};function X(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[0]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,Y,[c(C,{disabled:``,placeholder:`Disabled`})]),c(S,{code:u.code},null,8,[`code`])],64)}var Z=l(J,[[`render`,X]]),Q={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" variant="filled" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" :feedback="false" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ne={class:`card flex justify-center`};function re(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,ne,[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,feedback:!1,variant:`filled`},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var ie=l(Q,[[`render`,re]]),ae={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel>
    <Password v-model="value1" inputId="over_label" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <Password v-model="value2" inputId="in_label" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <Password v-model="value3" inputId="on_label" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Password v-model="value1" inputId="over_label" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Password v-model="value2" inputId="in_label" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Password v-model="value3" inputId="on_label" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null,
            value3: null,
        }
    }
};
<\/script>
`,composition:`
<template>
   <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <Password v-model="value1" inputId="over_label" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <Password v-model="value2" inputId="in_label" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <Password v-model="value3" inputId="on_label" />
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
`}}}},oe={class:`card flex flex-wrap justify-center items-end gap-4`};function se(r,o,s,l,u,f){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[t(`p`,null,[o[4]||=n(`A floating label appears on top of the input field when focused. Visit `,-1),c(d,{to:`/floatlabel`},{default:v(()=>[...o[3]||=[n(`FloatLabel`,-1)]]),_:1}),o[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,oe,[c(w,null,{default:v(()=>[c(C,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,inputId:`over_label`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),c(w,{variant:`in`},{default:v(()=>[c(C,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,inputId:`in_label`,variant:`filled`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),c(w,{variant:`on`},{default:v(()=>[c(C,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,inputId:`on_label`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),c(S,{code:u.code},null,8,[`code`])],64)}var ce=l(ae,[[`render`,se]]),le={data(){return{value:null,code:{basic:`
<Password v-model="value" :feedback="false" fluid />
`,options:`
<template>
    <div class="card">
        <Password v-model="value" :feedback="false" fluid />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Password v-model="value" :feedback="false" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ue={class:`card`};function de(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,ue,[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,feedback:!1,fluid:``},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var fe=l(le,[[`render`,de]]),pe={data(){return{initialValues:{password:``},resolver:T(ee({password:te().min(3,{message:`Minimum 3 characters.`}).max(8,{message:`Maximum 8 characters.`}).refine(e=>/[a-z]/.test(e),{message:`Must have a lowercase letter.`}).refine(e=>/[A-Z]/.test(e),{message:`Must have an uppercase letter.`}).refine(e=>/\d/.test(e),{message:`Must have a number.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-64">
    <div class="flex flex-col gap-1">
        <Password name="password" placeholder="Password" :feedback="false" fluid />
        <template v-if="$form.password?.invalid">
            <Message v-for="(error, index) of $form.password.errors" :key="index" severity="error" size="small" variant="simple">{{ error.message }}</Message>
        </template>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-64">
            <div class="flex flex-col gap-1">
                <Password name="password" placeholder="Password" :feedback="false" fluid />
                <template v-if="$form.password?.invalid">
                    <Message v-for="(error, index) of $form.password.errors" :key="index" severity="error" size="small" variant="simple">{{ error.message }}</Message>
                </template>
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
                password: ''
            },
            resolver: zodResolver(
                z.object({
                    password: z
                        .string()
                        .min(3, { message: 'Minimum 3 characters.' })
                        .max(8, { message: 'Maximum 8 characters.' })
                        .refine((value) => /[a-z]/.test(value), {
                            message: 'Must have a lowercase letter.'
                        })
                        .refine((value) => /[A-Z]/.test(value), {
                            message: 'Must have an uppercase letter.'
                        })
                        .refine((value) => /d/.test(value), {
                            message: 'Must have a number.'
                        })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-64">
            <div class="flex flex-col gap-1">
                <Password name="password" placeholder="Password" :feedback="false" fluid />
                <template v-if="$form.password?.invalid">
                    <Message v-for="(error, index) of $form.password.errors" :key="index" severity="error" size="small" variant="simple">{{ error.message }}</Message>
                </template>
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
    password: ''
});
const resolver = ref(zodResolver(
    z.object({
        password: z
            .string()
            .min(3, { message: 'Minimum 3 characters.' })
            .max(8, { message: 'Maximum 8 characters.' })
            .refine((value) => /[a-z]/.test(value), {
                message: 'Must have a lowercase letter.'
            })
            .refine((value) => /[A-Z]/.test(value), {
                message: 'Must have an uppercase letter.'
            })
            .refine((value) => /d/.test(value), {
                message: 'Must have a number.'
            })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},me={class:`card flex justify-center`},he={class:`flex flex-col gap-1`};function ge(l,d,f,h,g,y){return m(),e(a,null,[c(b,p(i(l.$attrs)),{default:v(()=>[...d[0]||=[t(`p`,null,[n(`InputText is used with the `),t(`i`,null,`v-model`),n(` property.`)],-1)]]),_:1},16),t(`div`,me,[c(E,{resolver:g.resolver,initialValues:g.initialValues,onSubmit:y.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-64`},{default:v(i=>[t(`div`,he,[c(C,{name:`password`,placeholder:`Password`,feedback:!1,fluid:``}),i.password?.invalid?(m(!0),e(a,{key:0},u(i.password.errors,(e,t)=>(m(),o(D,{key:t,severity:`error`,size:`small`,variant:`simple`},{default:v(()=>[n(r(e.message),1)]),_:2},1024))),128)):s(``,!0)]),c(_,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(S,{code:g.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var _e=l(pe,[[`render`,ge]]),ve={data(){return{value:null,code:{basic:`
<IftaLabel>
    <Password v-model="value" inputId="password" variant="filled" />
    <label for="password">Password</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <Password v-model="value" inputId="password" variant="filled" />
            <label for="password">Password</label>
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
            <Password v-model="value" inputId="password" variant="filled" />
            <label for="password">Password</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ye={class:`card flex justify-center`};function be(r,o,s,l,u,f){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[t(`p`,null,[o[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),c(d,{to:`/iftalabel`},{default:v(()=>[...o[1]||=[n(`IftaLabel`,-1)]]),_:1}),o[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,ye,[c(O,null,{default:v(()=>[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,inputId:`password`,variant:`filled`},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`password`},`Password`,-1)]),_:1})]),c(S,{code:u.code},null,8,[`code`])],64)}var xe=l(ve,[[`render`,be]]),Se={data(){return{code:{basic:`
import Password from '@wawjs/vue-prime/password';
`}}}};function Ce(t,n,r,o,s,l){return m(),e(a,null,[c(b,p(i(t.$attrs)),null,16),c(S,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var we=l(Se,[[`render`,Ce]]),Te={data(){return{value1:null,value2:null,code:{basic:`
<Password v-model="value1" :invalid="!value1" placeholder="Password" />
<Password v-model="value2" :invalid="!value2" variant="filled" placeholder="Password" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <Password v-model="value1" :invalid="!value1" placeholder="Password" />
        <Password v-model="value2" :invalid="!value2" variant="filled" placeholder="Password" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: null,
            value2: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <Password v-model="value1" :invalid="!value1" placeholder="Password" />
        <Password v-model="value2" :invalid="!value2" variant="filled" placeholder="Password" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
<\/script>
`}}}},Ee={class:`card flex flex-wrap justify-center gap-4`};function De(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[2]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,Ee,[c(C,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,invalid:!u.value1,placeholder:`Password`},null,8,[`modelValue`,`invalid`]),c(C,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,invalid:!u.value2,variant:`filled`,placeholder:`Password`},null,8,[`modelValue`,`invalid`])]),c(S,{code:u.code},null,8,[`code`])],64)}var Oe=l(Te,[[`render`,De]]),ke={data(){return{value:null,code:{basic:`
<Password v-model="value" promptLabel="Choose a password" weakLabel="Too simple" mediumLabel="Average complexity" strongLabel="Complex password" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" promptLabel="Choose a password" weakLabel="Too simple" mediumLabel="Average complexity" strongLabel="Complex password" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" promptLabel="Choose a password" weakLabel="Too simple" mediumLabel="Average complexity" strongLabel="Complex password" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},Ae={class:`card flex justify-center`};function je(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[t(`p`,null,[o[2]||=n(` Labels are translated at component level by `,-1),o[3]||=t(`i`,null,`promptLabel`,-1),o[4]||=n(`, `,-1),o[5]||=t(`i`,null,`weakLabel`,-1),o[6]||=n(`, `,-1),o[7]||=t(`i`,null,`mediumLabel`,-1),o[8]||=n(` and `,-1),o[9]||=t(`i`,null,`strongLabel`,-1),o[10]||=n(` properties. In order to apply global translations for all Password components in the application, refer to the `,-1),f(g,{to:`/configuration/#locale`},{default:v(()=>[...o[1]||=[n(`locale`,-1)]]),_:1}),o[11]||=n(`. `,-1)])]),_:1},16),t(`div`,Ae,[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,promptLabel:`Choose a password`,weakLabel:`Too simple`,mediumLabel:`Average complexity`,strongLabel:`Complex password`},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var Me=l(ke,[[`render`,je]]),Ne={data(){return{value:null,code:{basic:`
<Password v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},Pe={class:`card flex justify-center`};function Fe(n,r,o,s,l,u){return m(),e(a,null,[c(b,p(i(n.$attrs)),{default:v(()=>[...r[1]||=[t(`p`,null,`Strength meter is displayed as a popup while a value is being entered.`,-1)]]),_:1},16),t(`div`,Pe,[c(C,{modelValue:l.value,"onUpdate:modelValue":r[0]||=e=>l.value=e},null,8,[`modelValue`])]),c(S,{code:l.code},null,8,[`code`])],64)}var Ie=l(Ne,[[`render`,Fe]]),Le={data(){return{value:null,docs:[{data:N(`Password`),key:`Password`}]}}};function Re(e,t,n,r,i,a){return m(),o(P,{docs:i.docs},{default:v(()=>[c(C,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,toggleMask:``},null,8,[`modelValue`])]),_:1},8,[`docs`])}var ze=l(Le,[[`render`,Re]]),Be={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ze},{id:`pt.doc.password`,label:`Password PT Options`,component:k,data:N(`Password`)}]}}},Ve={class:`doc-main`};function He(n,r,i,o,s,l){return m(),e(a,null,[t(`div`,Ve,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Password Pass Through`)],-1),c(y,{docs:s.docs},null,8,[`docs`])]),c(x,{docs:s.docs},null,8,[`docs`])],64)}var Ue=l(Be,[[`render`,He]]),We={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<div class="card flex flex-col items-center gap-4">
    <Password v-model="value1" size="small" placeholder="Small" />
    <Password v-model="value2" placeholder="Normal" />
    <Password v-model="value3" size="large" placeholder="Large" />
</div>
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Password v-model="value1" size="small" placeholder="Small" />
        <Password v-model="value2" placeholder="Normal" />
        <Password v-model="value3" size="large" placeholder="Large" />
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
        <Password v-model="value1" size="small" placeholder="Small" />
        <Password v-model="value2" placeholder="Normal" />
        <Password v-model="value3" size="large" placeholder="Large" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},Ge={class:`card flex flex-col items-center gap-4`};function Ke(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[3]||=[t(`p`,null,[n(`Password provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,Ge,[c(C,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,size:`small`,placeholder:`Small`},null,8,[`modelValue`]),c(C,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,placeholder:`Normal`},null,8,[`modelValue`]),c(C,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,size:`large`,placeholder:`Large`},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var qe=l(We,[[`render`,Ke]]),Je={data(){return{value:null,code:{basic:`
<Password v-model="value">
    <template #header>
        <div class="font-semibold text-xm mb-4">Reset Password</div>
    </template>
    <template #footer>
        <Divider />
        <ul class="pl-2 my-0 leading-normal text-sm">
            <li>At least one lowercase</li>
            <li>At least one uppercase</li>
            <li>At least one numeric</li>
            <li>Minimum 8 characters</li>
        </ul>
    </template>
</Password>
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value">
            <template #header>
                <div class="font-semibold text-xm mb-4">Reset Password</div>
            </template>
            <template #footer>
                <Divider />
                <ul class="pl-2 my-0 leading-normal text-sm">
                    <li>At least one lowercase</li>
                    <li>At least one uppercase</li>
                    <li>At least one numeric</li>
                    <li>Minimum 8 characters</li>
                </ul>
            </template>
        </Password>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value">
            <template #header>
                <div class="font-semibold text-xm mb-4">Reset Password</div>
            </template>
            <template #footer>
                <Divider />
                <ul class="pl-2 my-0 leading-normal text-sm">
                    <li>At least one lowercase</li>
                    <li>At least one uppercase</li>
                    <li>At least one numeric</li>
                    <li>Minimum 8 characters</li>
                </ul>
            </template>
        </Password>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},$={class:`card flex justify-center`};function Ye(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[1]||=[t(`p`,null,[n(`3 slots are included to customize the overlay. These are `),t(`i`,null,`header`),n(`, `),t(`i`,null,`content`),n(` and `),t(`i`,null,`footer`),n(`. Note that content overrides the default meter.`)],-1)]]),_:1},16),t(`div`,$,[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e},{header:v(()=>[...o[2]||=[t(`div`,{class:`font-semibold text-xm mb-4`},`Reset Password`,-1)]]),footer:v(()=>[c(F),o[3]||=t(`ul`,{class:`pl-2 my-0 leading-normal text-sm`},[t(`li`,null,`At least one lowercase`),t(`li`,null,`At least one uppercase`),t(`li`,null,`At least one numeric`),t(`li`,null,`Minimum 8 characters`)],-1)]),_:1},8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var Xe=l(Je,[[`render`,Ye]]),Ze={};function Qe(e,r){return m(),o(b,p(i(e.$attrs)),{default:v(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $e=l(Ze,[[`render`,Qe]]),et={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:k,data:j(`Password`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:k,data:M(`Password`)},{id:`theming.preset`,label:`Built-in Presets`,component:I,data:`password`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$e}]}]}}},tt={class:`doc-main`};function nt(n,r,i,o,s,l){return m(),e(a,null,[t(`div`,tt,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Password Theming`)],-1),c(y,{docs:s.docs},null,8,[`docs`])]),c(x,{docs:s.docs},null,8,[`docs`])],64)}var rt=l(et,[[`render`,nt]]),it={data(){return{value:null,code:{basic:`
<Password v-model="value" toggleMask />
`,options:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" toggleMask />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: null
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Password v-model="value" toggleMask />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},at={class:`card flex justify-center`};function ot(r,o,s,l,u,d){return m(),e(a,null,[c(b,p(i(r.$attrs)),{default:v(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`toggleMask`),n(` is present, an icon is displayed to show the value as plain text.`)],-1)]]),_:1},16),t(`div`,at,[c(C,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,toggleMask:``},null,8,[`modelValue`])]),c(S,{code:u.code},null,8,[`code`])],64)}var st=l(it,[[`render`,ot]]),ct={data(){return{docs:[{id:`import`,label:`Import`,component:we},{id:`basic`,label:`Basic`,component:U},{id:`forms`,label:`Forms`,component:_e},{id:`meter`,label:`Meter`,component:Ie},{id:`locale`,label:`Locale`,component:Me},{id:`togglemask`,label:`ToggleMask`,component:st},{id:`template`,label:`Template`,component:Xe},{id:`floatlabel`,label:`Float Label`,component:ce},{id:`iftalabel`,label:`Ifta Label`,component:xe},{id:`clearicon`,label:`Clear Icon`,component:q},{id:`sizes`,label:`Sizes`,component:qe},{id:`fluid`,label:`Fluid`,component:fe},{id:`filled`,label:`Filled`,component:ie},{id:`disabled`,label:`Disabled`,component:Z},{id:`invalid`,label:`Invalid`,component:Oe},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:Ue,themingDoc:rt}}};function lt(e,t,n,r,i,a){return m(),o(A,{title:`Vue Password Component`,header:`Password`,description:`Password displays strength indicator for password fields.`,componentDocs:i.docs,apiDocs:[`Password`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ut=l(ct,[[`render`,lt]]);export{ut as default};