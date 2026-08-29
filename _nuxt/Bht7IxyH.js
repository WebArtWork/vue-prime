import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as ee}from"./DZuPBnNS.js";import{t as m}from"./D0NLot3z.js";import{t as h}from"./BDNMzG2s.js";import{t as g}from"#entry";import{n as _,r as v,t as y}from"./YJ0vMrr-.js";import{n as b,t as x}from"./UnDkH7mC.js";import{t as S}from"./DL-XYGXz.js";import{n as C,r as w,t as T}from"./Dnb0vtka.js";import{t as E}from"./CIbnC4CV.js";import{t as D}from"./CiMBWsLk.js";import{t as te}from"./TVEjftwL.js";import{c as O,f as k,o as A,p as j,s as M}from"./BGOawyKp.js";var N={};function P(e,t){let a=p,s=v;return r(),i(s,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[9]||=l(`h3`,null,`Screen Reader`,-1),l(`p`,null,[t[1]||=u(` Rating component internally uses radio buttons that are only visible to screen readers. The value to read for item is retrieved from the `,-1),f(a,{to:`/configuration/#locale`},{default:n(()=>[...t[0]||=[u(`locale`,-1)]]),_:1}),t[2]||=u(` API via `,-1),t[3]||=l(`i`,null,`star`,-1),t[4]||=u(` and `,-1),t[5]||=l(`i`,null,`stars`,-1),t[6]||=u(` of the `,-1),t[7]||=l(`i`,null,`aria`,-1),t[8]||=u(` property. `,-1)]),t[10]||=l(`h3`,null,`Keyboard Support`,-1),t[11]||=l(`p`,null,`Keyboard interaction is derived from the native browser handling of radio buttons in a group.`,-1),t[12]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the star representing the value, if there is none then first star receives the focus.`)]),l(`tr`,null,[l(`td`,null,[l(`span`,{class:`inline-flex flex-col`},[l(`i`,{class:`mb-1`},`left arrow`),l(`i`,null,`up arrow`)])]),l(`td`,null,`Moves focus to the previous star, if there is none then last radio button receives the focus.`)]),l(`tr`,null,[l(`td`,null,[l(`span`,{class:`inline-flex flex-col`},[l(`i`,{class:`mb-1`},`right arrow`),l(`i`,null,`down arrow`)])]),l(`td`,null,`Moves focus to the next star, if there is none then first star receives the focus.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`If the focused star does not represent the value, changes the value to the star value.`)])])])],-1)]),_:1},16)}var F=h(N,[[`render`,P]]),I={data(){return{value:null,code:{basic:`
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
`}}}},L={class:`card flex justify-center`};function R(e,i,a,o,p,ee){let h=v,g=m,_=S;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Rating is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,L,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var z=h(I,[[`render`,R]]),B={data(){return{value:5,code:{basic:`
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
`}}}},V={class:`card flex justify-center`};function H(e,i,a,o,p,ee){let h=v,g=m,_=S;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, a visual hint is applied to indicate that the Knob cannot be interacted with.`)],-1)]]),_:1},16),l(`div`,V,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,disabled:``},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var U=h(B,[[`render`,H]]),W={data(){return{initialValues:{rating:null},resolver:j(O({rating:k([M(),A(null)]).refine(e=>e!==null,{message:`Rating is required.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},G={class:`card flex justify-center`},K={class:`flex flex-col items-center gap-2`};function q(o,h,_,y,b,x){let C=p,w=v,T=m,E=ee,D=g,O=te,k=S;return r(),s(c,null,[f(w,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[h[1]||=u(`Rating integrates seamlessly with the `,-1),f(C,{to:`/forms`},{default:n(()=>[...h[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),h[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,G,[f(O,{resolver:b.resolver,initialValues:b.initialValues,onSubmit:x.onFormSubmit,class:`flex flex-col gap-4 w-40`},{default:n(t=>[l(`div`,K,[f(T,{name:`rating`}),t.rating?.invalid?(r(),i(E,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.rating.error?.message),1)]),_:2},1024)):a(``,!0)]),f(D,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(k,{code:b.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var J=h(W,[[`render`,q]]),Y={data(){return{code:{basic:`
import Rating from '@wawjs/vue-prime/rating';
`}}}};function X(e,n,i,a,o,l){let u=v,p=S;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Z=h(Y,[[`render`,X]]),Q={data(){return{value:5,code:{basic:`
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
`}}}},ne={class:`card flex justify-center`};function re(e,i,a,o,p,ee){let h=v,g=m,_=S;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Number of stars to display is defined with `),l(`i`,null,`stars`),u(` property.`)],-1)]]),_:1},16),l(`div`,ne,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,stars:10},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var ie=h(Q,[[`render`,re]]),ae={data(){return{value:3,code:{basic:`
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
`}}}},oe={class:`card flex justify-center`};function se(e,i,a,o,p,ee){let h=v,g=m,_=S;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`readOnly`),u(` present, value cannot be edited.`)],-1)]]),_:1},16),l(`div`,oe,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,readonly:``},null,8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var ce=h(ae,[[`render`,se]]),le={data(){return{value:null,code:{basic:`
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
`}}}},ue={class:`card flex justify-center`};function de(e,i,a,o,p,ee){let h=v,g=m,_=S;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Custom icons are used to override the default icons with `),l(`i`,null,`onicon`),u(`, `),l(`i`,null,`officon`),u(` and `),l(`i`,null,`cancelicon`),u(` slots.`)],-1)]]),_:1},16),l(`div`,ue,[f(g,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e},{onicon:n(()=>[...i[2]||=[l(`img`,{src:`https://primefaces.org/cdn/primevue/images/rating/custom-onicon.png`,height:`24`,width:`24`},null,-1)]]),officon:n(()=>[...i[3]||=[l(`img`,{src:`https://primefaces.org/cdn/primevue/images/rating/custom-officon.png`,height:`24`,width:`24`},null,-1)]]),_:1},8,[`modelValue`])]),f(_,{code:p.code},null,8,[`code`])],64)}var fe=h(le,[[`render`,de]]),pe={data(){return{value:null,docs:[{data:T(`Rating`),key:`Rating`}]}}};function me(e,t,a,o,s,c){let l=m,u=E;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var he=h(pe,[[`render`,me]]),ge={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:he},{id:`pt.doc.rating`,label:`Rating PT Options`,component:b,data:T(`Rating`)}]}}},_e={class:`doc-main`};function ve(e,t,n,i,a,o){let u=_,d=y;return r(),s(c,null,[l(`div`,_e,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Rating Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ye=h(ge,[[`render`,ve]]),be={};function $(e,a){let o=v;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var xe=h(be,[[`render`,$]]),Se={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:C(`Rating`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:w(`Rating`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`rating`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:xe}]}]}}},Ce={class:`doc-main`};function we(e,t,n,i,a,o){let u=_,d=y;return r(),s(c,null,[l(`div`,Ce,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Rating Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Te=h(Se,[[`render`,we]]),Ee={data(){return{docs:[{id:`import`,label:`Import`,component:Z},{id:`basic`,label:`Basic`,component:z},{id:`forms`,label:`Forms`,component:J},{id:`numberofstars`,label:`Number of Stars`,component:ie},{id:`template`,label:`Template`,component:fe},{id:`readonly`,label:`ReadOnly`,component:ce},{id:`disabled`,label:`Disabled`,component:U},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:ye,themingDoc:Te}}};function De(e,t,n,a,o,s){let c=x;return r(),i(c,{title:`Vue Rating Component`,header:`Rating`,description:`Rating component is a star based selection input.`,componentDocs:o.docs,apiDocs:[`Rating`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Oe=h(Ee,[[`render`,De]]);export{Oe as default};