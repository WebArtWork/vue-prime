//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Wn as s,Yn as c,_ as l,hn as u,jr as d,lr as f,nr as p,pn as m,t as h,yr as g}from"#entry";import{n as _,r as v,t as y}from"./B8afjFUy.js";import{t as b}from"./DOkw7HVA.js";import{t as x}from"./C_98XxS0.js";import{c as S,p as C,s as w}from"./ax-hKbzX.js";import{t as ee}from"./BtpykZoH.js";import{t as te}from"./m0HD7MtZ.js";import{r as T,t as E}from"./CX0eGGVu.js";import{n as D,r as O,t as k}from"./BVho7Rb6.js";import{t as A}from"./DPxNq1LU.js";import{t as j}from"./D16u7m1l.js";var M={data(){return{code:{basic:`
<span id="label_number">Number</span>
<Knob aria-labelledby="label_number" />

<Knob aria-label="Number" />
`}}}};function N(e,r,i,a,s,l){return f(),o(v,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:g(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Knob element component uses `),t(`i`,null,`slider`),n(` role in addition to the `),t(`i`,null,`aria-valuemin`),n(`, `),t(`i`,null,`aria-valuemax`),n(` and `),t(`i`,null,`aria-valuenow`),n(` attributes. Value to describe the component can be defined using `),t(`i`,null,`aria-labelledby`),n(` and `),t(`i`,null,`aria-label`),n(` props. `)],-1),c(b,p({code:s.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the slider.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`left arrow`),t(`i`,null,`down arrow`)])]),t(`td`,null,`Decrements the value.`)]),t(`tr`,null,[t(`td`,null,[t(`span`,{class:`inline-flex flex-col`},[t(`i`,{class:`mb-1`},`right arrow`),t(`i`,null,`up arrow`)])]),t(`td`,null,`Increments the value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Set the minimum value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Set the maximum value.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page up`)]),t(`td`,null,`Increments the value by 10 steps.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`page down`)]),t(`td`,null,`Decrements the value by 10 steps.`)])])])],-1)]),_:1},16)}var P=l(M,[[`render`,N]]),F={data(){return{value:0,code:{basic:`
<Knob v-model="value" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 0
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(0);
<\/script>
`}}}},I={class:`card flex justify-center`};function L(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Knob is used with the `),t(`i`,null,`v-model`),n(` property for two-way value binding.`)],-1)]]),_:1},16),t(`div`,I,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var R=l(F,[[`render`,L]]),z={data(){return{value:50,code:{basic:`
<Knob v-model="value" valueColor="SlateGray" rangeColor="MediumTurquoise" />
`,options:`
<template>
  <div class="card flex justify-center">
      <Knob v-model="value" valueColor="SlateGray" rangeColor="MediumTurquoise" />
  </div>
</template>

<script>
export default {
  data() {
      return {
          value: 50
      }
  }
};
<\/script>
`,composition:`
<template>
  <div class="card flex justify-center">
      <Knob v-model="value" valueColor="SlateGray" rangeColor="MediumTurquoise" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(50);
<\/script>
`}}}},B={class:`card flex justify-center`};function V(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[t(`i`,null,`valueColor`),n(` defines the value color, `),t(`i`,null,`rangeColor`),n(` defines the range background and similarly `),t(`i`,null,`textColor`),n(` configures the color of the value text. In addition, `),t(`i`,null,`strokeWidth`),n(` is used to determine the width of the stroke of range and value sections. `)],-1)]]),_:1},16),t(`div`,B,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,valueColor:`SlateGray`,rangeColor:`MediumTurquoise`},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var H=l(z,[[`render`,V]]),U={data(){return{value:50,code:{basic:`
<Knob v-model="value" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" disabled />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 50
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" disabled />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(50);
<\/script>
`}}}},W={class:`card flex justify-center`};function G(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`disabled`),n(` is present, a visual hint is applied to indicate that the Knob cannot be interacted with.`)],-1)]]),_:1},16),t(`div`,W,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,disabled:``},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var K=l(U,[[`render`,G]]),q={data(){return{initialValues:{knob:15},resolver:C(S({knob:w().gt(25,{message:`Must be greater than 25.`}).lt(75,{message:`Must be less than 75.`})})),code:{basic:`
<Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
    <div class="flex flex-col items-center gap-1">
        <Knob name="knob" />
        <Message v-if="$form.knob?.invalid" severity="error" size="small" variant="simple">{{ $form.knob.error?.message }}</Message>
    </div>
    <Button type="submit" severity="secondary" label="Submit" />
</Form>
`,options:`
<template>
    <div class="card flex justify-center">
        <Form v-slot="$form" :resolver="resolver" :initialValues="initialValues" @submit="onFormSubmit" class="flex flex-col gap-4">
            <div class="flex flex-col items-center gap-1">
                <Knob name="knob" />
                <Message v-if="$form.knob?.invalid" severity="error" size="small" variant="simple">{{ $form.knob.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
    <Toast />
</template>

<script>
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { z } from 'zod';

export default {
    data() {
        return {
            initialValues: {
                knob: 15
            },
            resolver: zodResolver(
                z.object({
                    knob: z.number().gt(25, { message: 'Must be greater than 25.' }).lt(75, { message: 'Must be less than 75.' })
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
            <div class="flex flex-col items-center gap-1">
                <Knob name="knob" />
                <Message v-if="$form.knob?.invalid" severity="error" size="small" variant="simple">{{ $form.knob.error?.message }}</Message>
            </div>
            <Button type="submit" severity="secondary" label="Submit" />
        </Form>
    </div>
    <Toast />
</template>

<script setup>
import { ref } from 'vue';
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { useToast } from "@wawjs/vue-prime/usetoast";
import { z } from 'zod';


const toast = useToast();
const initialValues = ref({
    knob: 15
});
const resolver = ref(zodResolver(
    z.object({
        knob: z.number().gt(25, { message: 'Must be greater than 25.' }).lt(75, { message: 'Must be less than 75.' })
    })
));

const onFormSubmit = ({ valid }) => {
    if (valid) {
        toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
    }
};
<\/script>
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},J={class:`card flex justify-center`},Y={class:`flex flex-col items-center gap-1`};function X(l,p,_,y,S,C){return f(),e(a,null,[c(v,d(i(l.$attrs)),{default:g(()=>[t(`p`,null,[p[1]||=n(`Knob integrates seamlessly with the `,-1),u(m,{to:`/forms`},{default:g(()=>[...p[0]||=[n(`PrimeVue Forms`,-1)]]),_:1}),p[2]||=n(` library.`,-1)])]),_:1},16),t(`div`,J,[c(ee,{resolver:S.resolver,initialValues:S.initialValues,onSubmit:C.onFormSubmit,class:`flex flex-col gap-4`},{default:g(e=>[t(`div`,Y,[c(x,{name:`knob`}),e.knob?.invalid?(f(),o(te,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:g(()=>[n(r(e.knob.error?.message),1)]),_:2},1024)):s(``,!0)]),c(h,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),c(b,{code:S.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var Z=l(q,[[`render`,X]]),Q={data(){return{code:{basic:`
import Knob from '@wawjs/vue-prime/knob';
`}}}};function ne(t,n,r,o,s,l){return f(),e(a,null,[c(v,d(i(t.$attrs)),null,16),c(b,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var re=l(Q,[[`render`,ne]]),ie={data(){return{value:10,code:{basic:`
<Knob v-model="value" :min="-50" :max="50" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" :min="-50" :max="50" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 10
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" :min="-50" :max="50" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(10);
<\/script>
`}}}},ae={class:`card flex justify-center`};function oe(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Boundaries are configured with the `),t(`i`,null,`min`),n(` and `),t(`i`,null,`max`),n(` values whose defaults are 0 and 100 respectively.`)],-1)]]),_:1},16),t(`div`,ae,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,min:-50,max:50},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var se=l(ie,[[`render`,oe]]),ce={data(){return{value:0,code:{basic:`
<Knob v-model="value" :size="150" readonly />
<div class="flex gap-2">
    <Button icon="pi pi-plus" @click="value++" :disabled="value >= 100" />
    <Button icon="pi pi-minus" @click="value--" :disabled="value <= 0" />
</div>
`,options:`
<template>
    <div class="card flex flex-col items-center gap-2">
        <Knob v-model="value" :size="150" readonly />
        <div class="flex gap-2">
            <Button icon="pi pi-plus" @click="value++" :disabled="value >= 100" />
            <Button icon="pi pi-minus" @click="value--" :disabled="value <= 0" />
        </div>
    </div>
</template>

<script>
export default {
  data() {
      return {
          value: 0
      }
  }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-2">
        <Knob v-model="value" :size="150" readonly />
        <div class="flex gap-2">
            <Button icon="pi pi-plus" @click="value++" :disabled="value >= 100" />
            <Button icon="pi pi-minus" @click="value--" :disabled="value <= 0" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(0);
<\/script>
`}}}},le={class:`card flex flex-col items-center gap-2`},ue={class:`flex gap-2`};function de(n,r,o,s,l,u){return f(),e(a,null,[c(v,d(i(n.$attrs)),{default:g(()=>[...r[3]||=[t(`p`,null,`Knob can be controlled with custom controls as well.`,-1)]]),_:1},16),t(`div`,le,[c(x,{modelValue:l.value,"onUpdate:modelValue":r[0]||=e=>l.value=e,size:150,readonly:``},null,8,[`modelValue`]),t(`div`,ue,[c(h,{icon:`pi pi-plus`,onClick:r[1]||=e=>l.value++,disabled:l.value>=100},null,8,[`disabled`]),c(h,{icon:`pi pi-minus`,onClick:r[2]||=e=>l.value--,disabled:l.value<=0},null,8,[`disabled`])])]),c(b,{code:l.code},null,8,[`code`])],64)}var fe=l(ce,[[`render`,de]]),pe={data(){return{value:50,code:{basic:`
<Knob v-model="value" readonly />
`,options:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" readonly />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 50
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" readonly />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(50);
<\/script>
`}}}},me={class:`card flex justify-center`};function he(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`When `),t(`i`,null,`readonly`),n(` present, value cannot be edited.`)],-1)]]),_:1},16),t(`div`,me,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,readonly:``},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var ge=l(pe,[[`render`,he]]),_e={data(){return{value:60,code:{basic:`
<Knob v-model="value" :size="200" />
`,options:`
<template>
  <div class="card flex justify-center">
      <Knob v-model="value" :size="200" />
  </div>
</template>

<script>
export default {
  data() {
      return {
          value: 60
      }
  }
};
<\/script>
`,composition:`
<template>
  <div class="card flex justify-center">
      <Knob v-model="value" :size="200" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(60);
<\/script>
`}}}},ve={class:`card flex justify-center`};function ye(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Diameter of the knob is defined in pixels using the `),t(`i`,null,`size`),n(` property.`)],-1)]]),_:1},16),t(`div`,ve,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,size:200},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var be=l(_e,[[`render`,ye]]),xe={data(){return{value:40,code:{basic:`
<Knob v-model="value5" :step="10" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" :step="10" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 40
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" :step="10" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(40);
<\/script>
`}}}},Se={class:`card flex justify-center`};function Ce(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`Step factor is 1 by default and can be customized with `),t(`i`,null,`step`),n(` option.`)],-1)]]),_:1},16),t(`div`,Se,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,step:10},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var we=l(xe,[[`render`,Ce]]),Te={data(){return{value:40,code:{basic:`
<Knob v-model="value" :strokeWidth="5" />
`,options:`
<template>
  <div class="card flex justify-center">
      <Knob v-model="value" :strokeWidth="5" />
  </div>
</template>

<script>
export default {
  data() {
      return {
          value: 40
      }
  }
};
<\/script>
`,composition:`
<template>
  <div class="card flex justify-center">
      <Knob v-model="value" :strokeWidth="5" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(40);
<\/script>
`}}}},Ee={class:`card flex justify-center`};function De(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`The border size is specified with the `),t(`i`,null,`stroke`),n(` property as a number in pixels.`)],-1)]]),_:1},16),t(`div`,Ee,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,strokeWidth:5},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var Oe=l(Te,[[`render`,De]]),ke={data(){return{value:60,code:{basic:`
<Knob v-model="value" valueTemplate="{value}%" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" valueTemplate="{value}%" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: 60
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Knob v-model="value" valueTemplate="{value}%" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref(60);
<\/script>
`}}}},Ae={class:`card flex justify-center`};function je(r,o,s,l,u,p){return f(),e(a,null,[c(v,d(i(r.$attrs)),{default:g(()=>[...o[1]||=[t(`p`,null,[n(`The label can be customized with the `),t(`i`,null,`valueTemplate`),n(` property using either a template string or a function.`)],-1)]]),_:1},16),t(`div`,Ae,[c(x,{modelValue:u.value,"onUpdate:modelValue":o[0]||=e=>u.value=e,valueTemplate:`{value}%`},null,8,[`modelValue`])]),c(b,{code:u.code},null,8,[`code`])],64)}var Me=l(ke,[[`render`,je]]),Ne={data(){return{value:0,docs:[{data:k(`Knob`),key:`Knob`}]}}};function Pe(e,t,n,r,i,a){return f(),o(A,{docs:i.docs},{default:g(()=>[c(x,{modelValue:i.value,"onUpdate:modelValue":t[0]||=e=>i.value=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var $=l(Ne,[[`render`,Pe]]),Fe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:$},{id:`pt.doc.knob`,label:`Knob PT Options`,component:T,data:k(`Knob`)}]}}},Ie={class:`doc-main`};function Le(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Ie,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Knob Pass Through`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var Re=l(Fe,[[`render`,Le]]),ze={};function Be(e,r){return f(),o(v,d(i(e.$attrs)),{default:g(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Ve=l(ze,[[`render`,Be]]),He={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:T,data:D(`Knob`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:T,data:O(`Knob`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`knob`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Ve}]}]}}},Ue={class:`doc-main`};function We(n,r,i,o,s,l){return f(),e(a,null,[t(`div`,Ue,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Knob Theming`)],-1),c(_,{docs:s.docs},null,8,[`docs`])]),c(y,{docs:s.docs},null,8,[`docs`])],64)}var Ge=l(He,[[`render`,We]]),Ke={data(){return{docs:[{id:`import`,label:`Import`,component:re},{id:`basic`,label:`Basic`,component:R},{id:`forms`,label:`Forms`,component:Z},{id:`minmax`,label:`Min/Max`,component:se},{id:`step`,label:`Step`,component:we},{id:`template`,label:`Template`,component:Me},{id:`stroke`,label:`Stroke`,component:Oe},{id:`size`,label:`Size`,component:be},{id:`color`,label:`Color`,component:H},{id:`reactive`,label:`Reactive`,component:fe},{id:`readonly`,label:`ReadOnly`,component:ge},{id:`disabled`,label:`Disabled`,component:K},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:Re,themingDoc:Ge}}};function qe(e,t,n,r,i,a){return f(),o(E,{title:`Vue Knob Component`,header:`Knob`,description:`Knob is a form component to define number inputs with a dial.`,componentDocs:i.docs,apiDocs:[`Knob`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Je=l(Ke,[[`render`,qe]]);export{Je as default};