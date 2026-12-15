//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,hn as u,jr as d,lr as f,nr as p,pn as m,t as h,yr as g}from"#entry";import{n as _,r as v,t as y}from"./B8afjFUy.js";import{t as b}from"./CCBWf7Iw.js";import{t as x}from"./DOkw7HVA.js";import{c as S,f as C,o as w,p as ee,s as T}from"./ax-hKbzX.js";import{t as E}from"./BtpykZoH.js";import{t as D}from"./m0HD7MtZ.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as j,t as M}from"./BVho7Rb6.js";import{t as N}from"./DPxNq1LU.js";import{t as P}from"./D16u7m1l.js";var F={};function I(e,r){return f(),o(v,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:g(()=>[r[9]||=t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[r[1]||=n(` Rating component internally uses radio buttons that are only visible to screen readers. The value to read for item is retrieved from the `,-1),u(m,{to:`/configuration/#locale`},{default:g(()=>[...r[0]||=[n(`locale`,-1)]]),_:1}),r[2]||=n(` API via `,-1),r[3]||=t(`i`,null,`star`,-1),r[4]||=n(` and `,-1),r[5]||=t(`i`,null,`stars`,-1),r[6]||=n(` of the `,-1),r[7]||=t(`i`,null,`aria`,-1),r[8]||=n(` property. `,-1)]),r[10]||=t(`h3`,null,`Keyboard Support`,-1),r[11]||=t(`p`,null,`Keyboard interaction is derived from the native browser handling of radio buttons in a group.`,-1),r[12]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the star representing the value, if there is none then first star receives the focus.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`left arrow`),t(`i`,null,`up arrow`)])]),t(`td`,null,`Moves focus to the previous star, if there is none then last radio button receives the focus.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`right arrow`),t(`i`,null,`down arrow`)])]),t(`td`,null,`Moves focus to the next star, if there is none then first star receives the focus.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`If the focused star does not represent the value, changes the value to the star value.`)])])])],-1)]),_:1},16)}var L=l(F,[[`render`,I]]),R={data(){return{value:null,code:{basic:`
<Rating v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value" />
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
        <Rating v-model="value" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},z={class:`card flex justify-center`};function B(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Rating is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,z,[c(b,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var V=l(R,[[`render`,B]]),H={data(){return{value:5,code:{basic:`
<Rating v-model="value" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 5
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value" disabled />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(5);
<\/script>
`}}}},U={class:`card flex justify-center`};function W(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, a visual hint is applied to indicate that the Knob cannot be interacted with.`)],-1)]]),_:1},16),t(`div`,U,[c(b,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,disabled:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var G=l(H,[[`render`,W]]),K={data(){return{initialValues:{rating:null},resolver:ee(S({rating:C([T(),w(null)]).refine(e=>e!==null,{message:`Rating is required.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-40">
    <div class="flex flex-col items-center gap-2">
        <Rating name="rating" />
        <Message v-if="$form.rating?.invalid" severity="error" size="small" variant="simple">{{ $form.rating.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-40">
            <div class="flex flex-col items-center gap-2">
                <Rating name="rating" />
                <Message v-if="$form.rating?.invalid" severity="error" size="small" variant="simple">{{ $form.rating.error?.message }}</Message>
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
                rating: null
            },
            resolver: zodResolver(
                z.object({
                    rating: z.union([z.number(), z.literal(null)]).refine((value) => value !== null, { message: 'Rating is required.' })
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
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4 w-40">
            <div class="flex flex-col items-center gap-2">
                <Rating name="rating" />
                <Message v-if="$form.rating?.invalid" severity="error" size="small" variant="simple">{{ $form.rating.error?.message }}</Message>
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
    rating: null
});
const resolver = ref(zodResolver(
    z.object({
        rating: z.union([z.number(), z.literal(null)]).refine((value) => value !== null, { message: 'Rating is required.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},q={class:`card flex justify-center`},J={class:`flex flex-col items-center gap-2`};function Y(l,p,_,y,S,C){return f(),e(a,null,[c(v,d(i(l.$attrs)),{default:g(()=>[t(`p`,null,[p[1]||=n(`Rating integrates seamlessly with the `,-1),u(m,{to:`/forms`},{default:g(()=>[...p[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),p[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,q,[c(E,{resolver:S.resolver,initialValues:S.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4 w-40`},{default:g(e=>[t(`div`,J,[c(b,{name:`rating`}),e.rating?.invalid?(f(),o(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:g(()=>[n(r(e.rating.error?.message),1)]),_:2},1024)):s(``,!0)]),c(h,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(x,{code:S.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var X=l(K,[[`render`,Y]]),Z={data(){return{code:{basic:`
import Rating from '@wawjs/vue-prime/rating';
`}}}};function Q(t,n,r,o,s,l){return f(),e(a,null,[c(v,d(i(t.$attrs)),null,16),c(x,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var te=l(Z,[[`render`,Q]]),ne={data(){return{value:5,code:{basic:`
<Rating v-model="value" :stars="10" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value" :stars="10" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 5
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value" :stars="10" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(5);
<\/script>
`}}}},re={class:`card flex justify-center`};function ie(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Number of stars to display is defined with `),t(`i`,null,`stars`),n(` property.`)],-1)]]),_:1},16),t(`div`,re,[c(b,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,stars:10},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var ae=l(ne,[[`render`,ie]]),oe={data(){return{value:3,code:{basic:`
<Rating v-model="value" readonly />
`,options:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value" readonly />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 3
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value" readonly />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(3);
<\/script>
`}}}},se={class:`card flex justify-center`};function ce(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`readOnly`),n(` present, value cannot be edited.`)],-1)]]),_:1},16),t(`div`,se,[c(b,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,readonly:``},null,8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var le=l(oe,[[`render`,ce]]),ue={data(){return{value:null,code:{basic:`
<Rating v-model="value">
    <template #onicon>
        <img src="/images/rating/custom-onicon.png" height="24" width="24" />
    </template>
    <template #officon>
        <img src="/images/rating/custom-officon.png" height="24" width="24" />
    </template>
</Rating>
`,options:`
<template>
    <div class="card flex justify-center">
        <Rating v-model="value">
            <template #onicon>
                <img src="https://primefaces.org/cdn/primevue/images/rating/custom-onicon.png" height="24" width="24" />
            </template>
            <template #officon>
                <img src="https://primefaces.org/cdn/primevue/images/rating/custom-officon.png" height="24" width="24" />
            </template>
        </Rating>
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
        <Rating v-model="value">
            <template #onicon>
                <img src="https://primefaces.org/cdn/primevue/images/rating/custom-onicon.png" height="24" width="24" />
            </template>
            <template #officon>
                <img src="https://primefaces.org/cdn/primevue/images/rating/custom-officon.png" height="24" width="24" />
            </template>
        </Rating>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(null);
<\/script>
`}}}},de={class:`card flex justify-center`};function fe(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Custom icons are used to override the default icons with `),t(`i`,null,`onicon`),n(`, `),t(`i`,null,`officon`),n(` and `),t(`i`,null,`cancelicon`),n(` slots.`)],-1)]]),_:1},16),t(`div`,de,[c(b,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e},{onicon:g(()=>[...o[2]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/rating/custom-onicon.png`,height:`24`,width:`24`},null,-1)]]),officon:g(()=>[...o[3]||=[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/rating/custom-officon.png`,height:`24`,width:`24`},null,-1)]]),_:1},8,[`modelValue`])]),c(x,{code:u.code},null,8,[`code`])],64)}var pe=l(ue,[[`render`,fe]]),me={data(){return{value:null,docs:[{data:M(`Rating`),key:`Rating`}]}}};function he(e,t,n,r,i,a){return f(),o(N,{docs:i.docs},{default:g(()=>[c(b,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var ge=l(me,[[`render`,he]]),_e={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ge},{id:`pt.doc.rating`,label:`Rating PT Options`,component:O,data:M(`Rating`)}]}}},ve={class:`doc-main`};function ye(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,ve,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Rating Pass Through`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var be=l(_e,[[`render`,ye]]),$={};function xe(e,r){return f(),o(v,d(i(e.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Se=l($,[[`render`,xe]]),Ce={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`Rating`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:j(`Rating`)},{id:`theming.preset`,label:`Built-in Presets`,component:P,data:`rating`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Se}]}]}}},we={class:`doc-main`};function Te(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,we,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Rating Theming`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var Ee=l(Ce,[[`render`,Te]]),De={data(){return{docs:[{id:`import`,label:`Import`,component:te},{id:`basic`,label:`Basic`,component:V},{id:`forms`,label:`Forms`,component:X},{id:`numberofstars`,label:`Number of Stars`,component:ae},{id:`template`,label:`Template`,component:pe},{id:`readonly`,label:`ReadOnly`,component:le},{id:`disabled`,label:`Disabled`,component:G},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:be,themingDoc:Ee}}};function Oe(e,t,n,r,i,a){return f(),o(k,{title:`Vue Rating Component`,header:`Rating`,description:`Rating component is a star based selection input.`,componentDocs:i.docs,apiDocs:[`Rating`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ke=l(De,[[`render`,Oe]]);export{ke as default};