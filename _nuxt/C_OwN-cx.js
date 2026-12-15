//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,h as u,hn as d,jr as f,lr as p,nr as m,pn as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOkw7HVA.js";import{t as S}from"./CedwN2Mo.js";import{t as C}from"./C3vrpcXY.js";import{c as ee,d as w,p as T}from"./ax-hKbzX.js";import{t as te}from"./BtpykZoH.js";import{t as E}from"./m0HD7MtZ.js";import{t as D}from"./7Xmd6W4m.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as j,t as M}from"./BVho7Rb6.js";import{t as N}from"./DPxNq1LU.js";import{t as P}from"./D16u7m1l.js";var F={data(){return{code:{basic:`
<label for="firstname">Firstname</label>
<InputText id="firstname" />

<span id="lastname">Lastname</span>
<InputText aria-labelledby="lastname" />

<InputText aria-label="Age"/>
`}}}};function I(e,r,i,a,s,l){return p(),o(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` InputText component renders a native input element that implicitly includes any passed prop. Value to describe the component can either be provided via `),t(`i`,null,`label`),n(` tag combined with `),t(`i`,null,`id`),n(` prop or using `),t(`i`,null,`aria-labelledby`),n(`, `),t(`i`,null,`aria-label`),n(` props. `)],-1),c(x,m({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the input.`)])])])],-1)]),_:1},16)}var L=l(F,[[`render`,I]]),R={data(){return{value:null,code:{basic:`
<InputText type="text" v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputText type="text" v-model="value" />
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
        <InputText type="text" v-model="value" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},z={class:`card flex justify-center`};function B(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`InputText is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,z,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,type:`text`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var V=l(R,[[`render`,B]]),H={data(){return{value:null,code:{basic:`
<InputText v-model="value" disabled placeholder="Disabled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputText v-model="value" disabled placeholder="Disabled" />
    </div>
</template>

<script setup>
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
        <InputText v-model="value" disabled placeholder="Disabled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},U={class:`card flex justify-center`};function W(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, the element cannot be edited and focused.`)],-1)]]),_:1},16),t(`div`,U,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,disabled:``,placeholder:`Disabled`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var G=l(H,[[`render`,W]]),K={data(){return{value:null,code:{basic:`
<InputText type="text" v-model="value" variant="filled" />
`,options:`
<template>
    <div class="card flex justify-center">
        <InputText v-model="value" type="text" variant="filled" />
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
        <InputText v-model="value" type="text" variant="filled" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},q={class:`card flex justify-center`};function J(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`Specify the `),t(`i`,null,`variant`),n(` property as `),t(`i`,null,`filled`),n(` to display the component with a higher visual emphasis than the default `),t(`i`,null,`outlined`),n(` style.`)],-1)]]),_:1},16),t(`div`,q,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,type:`text`,variant:`filled`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Y=l(K,[[`render`,J]]),X={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<FloatLabel>
    <InputText id="over_label" v-model="value1" />
    <label for="over_label">Over Label</label>
</FloatLabel>

<FloatLabel variant="in">
    <InputText id="in_label" v-model="value2" variant="filled" />
    <label for="in_label">In Label</label>
</FloatLabel>

<FloatLabel variant="on">
    <InputText id="on_label" v-model="value3" />
    <label for="on_label">On Label</label>
</FloatLabel>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputText id="over_label" v-model="value1" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputText id="in_label" v-model="value2" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="on_label" v-model="value3" />
            <label for="on_label">On Label</label>
        </FloatLabel>
    </div>
</template>

<script setup>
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
    <div class="card flex flex-wrap justify-center items-end gap-4">
        <FloatLabel>
            <InputText id="over_label" v-model="value1" />
            <label for="over_label">Over Label</label>
        </FloatLabel>

        <FloatLabel variant="in">
            <InputText id="in_label" v-model="value2" variant="filled" />
            <label for="in_label">In Label</label>
        </FloatLabel>

        <FloatLabel variant="on">
            <InputText id="on_label" v-model="value3" />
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
`}}}},Z={class:`card flex flex-wrap justify-center items-end gap-4`};function Q(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[4]||=n(`FloatLabel visually integrates a label with its form element. Visit `,-1),c(u,{to:`/floatlabel`},{default:_(()=>[...o[3]||=[n(`FloatLabel`,-1)]]),_:1}),o[5]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,Z,[c(C,null,{default:_(()=>[c(S,{id:`over_label`,modelValue:d.value1,"onUpdate:modelValue":o[0]||=e=>d.value1=e,autocomplete:`off`},null,8,[`modelValue`]),o[6]||=t(`label`,{for:`over_label`},`Over Label`,-1)]),_:1}),c(C,{variant:`in`},{default:_(()=>[c(S,{id:`in_label`,modelValue:d.value2,"onUpdate:modelValue":o[1]||=e=>d.value2=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`]),o[7]||=t(`label`,{for:`in_label`},`In Label`,-1)]),_:1}),c(C,{variant:`on`},{default:_(()=>[c(S,{id:`on_label`,modelValue:d.value3,"onUpdate:modelValue":o[2]||=e=>d.value3=e,autocomplete:`off`},null,8,[`modelValue`]),o[8]||=t(`label`,{for:`on_label`},`On Label`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var ne=l(X,[[`render`,Q]]),re={data(){return{value:null,code:{basic:`
<InputText type="text" v-model="value" fluid />
`,options:`
<template>
    <div class="card">
        <InputText type="text" v-model="value" fluid />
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
    <div class="card">
        <InputText type="text" v-model="value" fluid />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
        `}}}},ie={class:`card`};function ae(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[1]||=[t(`p`,null,[n(`The `),t(`i`,null,`fluid`),n(` prop makes the component take up the full width of its container when set to true.`)],-1)]]),_:1},16),t(`div`,ie,[c(S,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,type:`text`,fluid:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var oe=l(re,[[`render`,ae]]),se={data(){return{initialValues:{username:``,email:``},resolver:T(ee({username:w().min(1,{message:`Username is required.`}),email:w().min(1,{message:`Email is required.`}).email({message:`Invalid email address.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex justify-center flex-col gap-4">
    <div class="flex flex-col gap-1">
        <InputText name="username" type="text" placeholder="Username" />
        <Message v-if="$form.username?.invalid" severity="error" size="small" variant="simple">{{ $form.username.error?.message }}</Message>
    </div>
    <div class="flex flex-col gap-1">
        <InputText name="email" type="text" placeholder="Email" />
        <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-1">
                <InputText name="username" type="text" placeholder="Username" fluid />
                <Message v-if="$form.username?.invalid" severity="error" size="small" variant="simple">{{ $form.username.error?.message }}</Message>
            </div>
            <div class="flex flex-col gap-1">
                <InputText name="email" type="text" placeholder="Email" fluid />
                <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error?.message }}</Message>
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
                username: '',
                email: ''
            },
            resolver: zodResolver(
                z.object({
                    username: z.string().min(1, { message: 'Username is required.' }),
                    email: z.string().min(1, { message: 'Email is required.' }).email({ message: 'Invalid email address.' })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-full sm:w-56">
            <div class="flex flex-col gap-1">
                <InputText name="username" type="text" placeholder="Username" fluid />
                <Message v-if="$form.username?.invalid" severity="error" size="small" variant="simple">{{ $form.username.error?.message }}</Message>
            </div>
            <div class="flex flex-col gap-1">
                <InputText name="email" type="text" placeholder="Email" fluid />
                <Message v-if="$form.email?.invalid" severity="error" size="small" variant="simple">{{ $form.email.error?.message }}</Message>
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
    username: '',
    email: ''
});

const resolver = ref(zodResolver(
    z.object({
        username: z.string().min(1, { message: 'Username is required.' }),
        email: z.string().min(1, { message: 'Email is required.' }).email({ message: 'Invalid email address.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},ce={class:`card flex justify-center`},le={class:`flex flex-col gap-1`},ue={class:`flex flex-col gap-1`};function de(l,u,m,v,b,C){return p(),e(a,null,[c(y,f(i(l.$attrs)),{default:_(()=>[t(`p`,null,[u[1]||=n(`InputText integrates seamlessly with the `,-1),d(h,{to:`/forms`},{default:_(()=>[...u[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),u[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,ce,[c(te,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4 w-full sm:w-56`},{default:_(e=>[t(`div`,le,[c(S,{name:`username`,type:`text`,placeholder:`Username`,fluid:``}),e.username?.invalid?(p(),o(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.username.error?.message),1)]),_:2},1024)):s(``,!0)]),t(`div`,ue,[c(S,{name:`email`,type:`text`,placeholder:`Email`,fluid:``}),e.email?.invalid?(p(),o(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:_(()=>[n(r(e.email.error?.message),1)]),_:2},1024)):s(``,!0)]),c(g,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var fe=l(se,[[`render`,de]]),pe={data(){return{value:null,code:{basic:`
<div class="flex flex-col gap-2">
    <label for="username">Username</label>
    <InputText id="username" v-model="value" aria-describedby="username-help" />
    <Message size="small" severity="secondary" variant="simple">Enter your username to reset your password.</Message>
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div class="flex flex-col gap-2">
            <label for="username">Username</label>
            <InputText id="username" v-model="value" aria-describedby="username-help" />
            <Message size="small" severity="secondary" variant="simple">Enter your username to reset your password.</Message>
        </div>
    </div>
</template>

<script setup>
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
        <div class="flex flex-col gap-2">
            <label for="username">Username</label>
            <InputText id="username" v-model="value" aria-describedby="username-help" />
            <Message size="small" severity="secondary" variant="simple">Enter your username to reset your password.</Message>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},me={class:`card flex justify-center`},he={class:`flex flex-col gap-2`};function ge(r,o,s,l,u,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[2]||=n(`An advisory text can be defined with the `,-1),d(h,{to:`/message`},{default:_(()=>[...o[1]||=[n(`Message`,-1)]]),_:1}),o[3]||=n(` component.`,-1)])]),_:1},16),t(`div`,me,[t(`div`,he,[o[5]||=t(`label`,{for:`username`},`Username`,-1),c(S,{id:`username`,modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,"aria-describedby":`username-help`},null,8,[`modelValue`]),c(E,{size:`small`,severity:`secondary`,variant:`simple`},{default:_(()=>[...o[4]||=[n(`Enter your username to reset your password.`,-1)]]),_:1})])]),c(x,{code:u.code},null,8,[`code`])],64)}var _e=l(pe,[[`render`,ge]]),ve={data(){return{value:null,code:{basic:`
<IftaLabel>
    <InputText id="username" v-model="value" variant="filled" />
    <label for="username">Username</label>
</IftaLabel>
`,options:`
<template>
    <div class="card flex justify-center">
        <IftaLabel>
            <InputText id="username" v-model="value" variant="filled" />
            <label for="username">Username</label>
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
            <InputText id="username" v-model="value" variant="filled" />
            <label for="username">Username</label>
        </IftaLabel>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},ye={class:`card flex justify-center`};function be(r,o,s,l,d,m){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[t(`p`,null,[o[2]||=n(`IftaLabel is used to create infield top aligned labels. Visit `,-1),c(u,{to:`/iftalabel`},{default:_(()=>[...o[1]||=[n(`IftaLabel`,-1)]]),_:1}),o[3]||=n(` documentation for more information.`,-1)])]),_:1},16),t(`div`,ye,[c(D,null,{default:_(()=>[c(S,{id:`username`,modelValue:d.value,"onUpdate:modelValue":o[0]||=e=>d.value=e,autocomplete:`off`,variant:`filled`},null,8,[`modelValue`]),o[4]||=t(`label`,{for:`username`},`Username`,-1)]),_:1})]),c(x,{code:d.code},null,8,[`code`])],64)}var xe=l(ve,[[`render`,be]]),Se={data(){return{code:{basic:`
import InputText from '@wawjs/vue-prime/inputtext';
`}}}};function Ce(t,n,r,o,s,l){return p(),e(a,null,[c(y,f(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var we=l(Se,[[`render`,Ce]]),Te={data(){return{value1:``,value2:``,code:{basic:`
<InputText v-model="value1" :invalid="!value1" placeholder="Name" />
<InputText v-model="value2" :invalid="!value2" variant="filled" placeholder="Name" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <InputText v-model="value1" :invalid="!value1" placeholder="Name" />
        <InputText v-model="value2" :invalid="!value2" variant="filled" placeholder="Name" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value1: '',
            value2: ''
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-4">
        <InputText v-model="value1" :invalid="!value1" placeholder="Name" />
        <InputText v-model="value2" :invalid="!value2" variant="filled" placeholder="Name" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref('');
const value2 = ref('');
<\/script>
`}}}},Ee={class:`card flex flex-wrap justify-center gap-4`};function De(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[2]||=[t(`p`,null,[n(`Invalid state is displayed using the `),t(`i`,null,`invalid`),n(` prop to indicate a failed validation. You can use this style when integrating with form validation libraries.`)],-1)]]),_:1},16),t(`div`,Ee,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,invalid:!u.value1,placeholder:`Name`},null,8,[`modelValue`,`invalid`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,invalid:!u.value2,variant:`filled`,placeholder:`Name`},null,8,[`modelValue`,`invalid`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Oe=l(Te,[[`render`,De]]),ke={data(){return{value1:null,value2:null,value3:null,code:{basic:`
<InputText v-model="value1" type="text" size="small" placeholder="Small" />
<InputText v-model="value2" type="text" placeholder="Normal" />
<InputText v-model="value3" type="text" size="large" placeholder="Large" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <InputText v-model="value1" type="text" size="small" placeholder="Small" />
        <InputText v-model="value2" type="text" placeholder="Normal" />
        <InputText v-model="value3" type="text" size="large" placeholder="Large" />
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
        <InputText v-model="value1" type="text" size="small" placeholder="Small" />
        <InputText v-model="value2" type="text" placeholder="Normal" />
        <InputText v-model="value3" type="text" size="large" placeholder="Large" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value1 = ref(null);
const value2 = ref(null);
const value3 = ref(null);
<\/script>
`}}}},Ae={class:`card flex flex-col items-center gap-4`};function je(r,o,s,l,u,d){return p(),e(a,null,[c(y,f(i(r.$attrs)),{default:_(()=>[...o[3]||=[t(`p`,null,[n(`InputText provides `),t(`i`,null,`small`),n(` and `),t(`i`,null,`large`),n(` sizes as alternatives to the base.`)],-1)]]),_:1},16),t(`div`,Ae,[c(S,{modelValue:u.value1,"onUpdate:modelValue":o[0]||=e=>u.value1=e,type:`text`,size:`small`,placeholder:`Small`},null,8,[`modelValue`]),c(S,{modelValue:u.value2,"onUpdate:modelValue":o[1]||=e=>u.value2=e,type:`text`,placeholder:`Normal`},null,8,[`modelValue`]),c(S,{modelValue:u.value3,"onUpdate:modelValue":o[2]||=e=>u.value3=e,type:`text`,size:`large`,placeholder:`Large`},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var Me=l(ke,[[`render`,je]]),Ne={data(){return{value:null,docs:[{data:M(`InputText`),key:`InputText`}]}}};function Pe(e,t,n,r,i,a){return p(),o(N,{docs:i.docs},{default:_(()=>[c(S,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e,placeholder:`Username`},null,8,[`modelValue`])]),_:1},8,[`docs`])}var $=l(Ne,[[`render`,Pe]]),Fe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.inputtext`,label:`InputText PT Options`,component:O,data:M(`InputText`)}]}}},Ie={class:`doc-main`};function Le(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Ie,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputText Pass Through`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Re=l(Fe,[[`render`,Le]]),ze={};function Be(e,r){return p(),o(y,f(i(e.$attrs)),{default:_(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ve=l(ze,[[`render`,Be]]),He={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`InputText`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:j(`InputText`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`inputtext`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ve}]}]}}},Ue={class:`doc-main`};function We(n,r,i,o,s,l){return p(),e(a,null,[t(`div`,Ue,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`InputText Theming`)],-1),c(v,{docs:s.docs},null,8,[`docs`])]),c(b,{docs:s.docs},null,8,[`docs`])],64)}var Ge=l(He,[[`render`,We]]),Ke={data(){return{docs:[{id:`import`,label:`Import`,component:we},{id:`basic`,label:`Basic`,component:V},{id:`forms`,label:`Forms`,component:fe},{id:`floatlabel`,label:`Float Label`,component:ne},{id:`iftalabel`,label:`Ifta Label`,component:xe},{id:`sizes`,label:`Sizes`,component:Me},{id:`fluid`,label:`Fluid`,component:oe},{id:`helptext`,label:`Help Text`,component:_e},{id:`filled`,label:`Filled`,component:Y},{id:`disabled`,label:`Disabled`,component:G},{id:`invalid`,label:`Invalid`,component:Oe},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:Re,themingDoc:Ge}}};function qe(e,t,n,r,i,a){return p(),o(k,{title:`Vue Input Component`,header:`InputText`,description:`InputText is an extension to standard input element with theming.`,componentDocs:i.docs,apiDocs:[`InputText`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Je=l(Ke,[[`render`,qe]]);export{Je as default};