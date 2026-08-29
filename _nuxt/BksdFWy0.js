import{Ft as e,Nt as t,Q as n,R as r,d as i,f as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./BJe5RCUZ.js";import{t as m}from"./Y8epH-q_.js";import{t as h}from"./DZuPBnNS.js";import{t as g}from"./BDNMzG2s.js";import{t as _}from"#entry";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{n as x,t as S}from"./UnDkH7mC.js";import{t as C}from"./DL-XYGXz.js";import{n as w,r as T,t as E}from"./Dnb0vtka.js";import{t as D}from"./CIbnC4CV.js";import{t as O}from"./CiMBWsLk.js";import{t as ee}from"./TVEjftwL.js";import{c as k,p as A,s as te}from"./BGOawyKp.js";var j={data(){return{code:{basic:`
<span id="label_number">Number</span>
<Knob aria-labelledby="label_number" />

<Knob aria-label="Number" />
`}}}};function M(e,t,a,s,c,d){let p=C,m=y;return r(),i(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` Knob element component uses `),l(`i`,null,`slider`),u(` role in addition to the `),l(`i`,null,`aria-valuemin`),u(`, `),l(`i`,null,`aria-valuemax`),u(` and `),l(`i`,null,`aria-valuenow`),u(` attributes. Value to describe the component can be defined using `),l(`i`,null,`aria-labelledby`),u(` and `),l(`i`,null,`aria-label`),u(` props. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=l(`h3`,null,`Keyboard Support`,-1),t[3]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the slider.`)]),l(`tr`,null,[l(`td`,null,[l(`span`,{class:`inline-flex flex-col`},[l(`i`,{class:`mb-1`},`left arrow`),l(`i`,null,`down arrow`)])]),l(`td`,null,`Decrements the value.`)]),l(`tr`,null,[l(`td`,null,[l(`span`,{class:`inline-flex flex-col`},[l(`i`,{class:`mb-1`},`right arrow`),l(`i`,null,`up arrow`)])]),l(`td`,null,`Increments the value.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`home`)]),l(`td`,null,`Set the minimum value.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`end`)]),l(`td`,null,`Set the maximum value.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`page up`)]),l(`td`,null,`Increments the value by 10 steps.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`page down`)]),l(`td`,null,`Decrements the value by 10 steps.`)])])])],-1)]),_:1},16)}var N=g(j,[[`render`,M]]),P={data(){return{value:0,code:{basic:`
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
`}}}},F={class:`card flex justify-center`};function I(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Knob is used with the `),l(`i`,null,`v-model`),u(` property for two-way value binding.`)],-1)]]),_:1},16),l(`div`,F,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var L=g(P,[[`render`,I]]),R={data(){return{value:50,code:{basic:`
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
`}}}},z={class:`card flex justify-center`};function B(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[l(`i`,null,`valueColor`),u(` defines the value color, `),l(`i`,null,`rangeColor`),u(` defines the range background and similarly `),l(`i`,null,`textColor`),u(` configures the color of the value text. In addition, `),l(`i`,null,`strokeWidth`),u(` is used to determine the width of the stroke of range and value sections. `)],-1)]]),_:1},16),l(`div`,z,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,valueColor:`SlateGray`,rangeColor:`MediumTurquoise`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var V=g(R,[[`render`,B]]),H={data(){return{value:50,code:{basic:`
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
`}}}},U={class:`card flex justify-center`};function W(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, a visual hint is applied to indicate that the Knob cannot be interacted with.`)],-1)]]),_:1},16),l(`div`,U,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,disabled:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var G=g(H,[[`render`,W]]),K={data(){return{initialValues:{knob:15},resolver:A(k({knob:te().gt(25,{message:`Must be greater than 25.`}).lt(75,{message:`Must be less than 75.`})})),code:{basic:`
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
        `}}},methods:{onFormSubmit({valid:e}){e&&this.$toast.add({severity:`success`,summary:`Form is submitted.`,life:3e3})}}},q={class:`card flex justify-center`},J={class:`flex flex-col items-center gap-1`};function Y(o,g,v,b,x,S){let w=p,T=y,E=m,D=h,O=_,k=ee,A=C;return r(),s(c,null,[f(T,t(d(o.$attrs)),{default:n(()=>[l(`p`,null,[g[1]||=u(`Knob integrates seamlessly with the `,-1),f(w,{to:`/forms`},{default:n(()=>[...g[0]||=[u(`PrimeVue Forms`,-1)]]),_:1}),g[2]||=u(` library.`,-1)])]),_:1},16),l(`div`,q,[f(k,{resolver:x.resolver,initialValues:x.initialValues,onSubmit:S.onFormSubmit,class:`flex flex-col gap-4`},{default:n(t=>[l(`div`,J,[f(E,{name:`knob`}),t.knob?.invalid?(r(),i(D,{key:0,severity:`error`,size:`small`,variant:`simple`},{default:n(()=>[u(e(t.knob.error?.message),1)]),_:2},1024)):a(``,!0)]),f(O,{type:`submit`,severity:`secondary`,label:`Submit`})]),_:1},8,[`resolver`,`initialValues`,`onSubmit`])]),f(A,{code:x.code,dependencies:{zod:`3.23.8`}},null,8,[`code`])],64)}var X=g(K,[[`render`,Y]]),Z={data(){return{code:{basic:`
import Knob from '@wawjs/vue-prime/knob';
`}}}};function Q(e,n,i,a,o,l){let u=y,p=C;return r(),s(c,null,[f(u,t(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ne=g(Z,[[`render`,Q]]),re={data(){return{value:10,code:{basic:`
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
`}}}},ie={class:`card flex justify-center`};function ae(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Boundaries are configured with the `),l(`i`,null,`min`),u(` and `),l(`i`,null,`max`),u(` values whose defaults are 0 and 100 respectively.`)],-1)]]),_:1},16),l(`div`,ie,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,min:-50,max:50},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var oe=g(re,[[`render`,ae]]),se={data(){return{value:0,code:{basic:`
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
`}}}},ce={class:`card flex flex-col items-center gap-2`},le={class:`flex gap-2`};function ue(e,i,a,o,u,p){let h=y,g=m,v=_,b=C;return r(),s(c,null,[f(h,t(d(e.$attrs)),{default:n(()=>[...i[3]||=[l(`p`,null,`Knob can be controlled with custom controls as well.`,-1)]]),_:1},16),l(`div`,ce,[f(g,{modelValue:u.value,"onUpdate:modelValue":i[0]||=e=>u.value=e,size:150,readonly:``},null,8,[`modelValue`]),l(`div`,le,[f(v,{icon:`pi pi-plus`,onClick:i[1]||=e=>u.value++,disabled:u.value>=100},null,8,[`disabled`]),f(v,{icon:`pi pi-minus`,onClick:i[2]||=e=>u.value--,disabled:u.value<=0},null,8,[`disabled`])])]),f(b,{code:u.code},null,8,[`code`])],64)}var de=g(se,[[`render`,ue]]),fe={data(){return{value:50,code:{basic:`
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
`}}}},pe={class:`card flex justify-center`};function me(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`When `),l(`i`,null,`readonly`),u(` present, value cannot be edited.`)],-1)]]),_:1},16),l(`div`,pe,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,readonly:``},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var he=g(fe,[[`render`,me]]),ge={data(){return{value:60,code:{basic:`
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
`}}}},_e={class:`card flex justify-center`};function ve(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Diameter of the knob is defined in pixels using the `),l(`i`,null,`size`),u(` property.`)],-1)]]),_:1},16),l(`div`,_e,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,size:200},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var ye=g(ge,[[`render`,ve]]),be={data(){return{value:40,code:{basic:`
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
`}}}},xe={class:`card flex justify-center`};function Se(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`Step factor is 1 by default and can be customized with `),l(`i`,null,`step`),u(` option.`)],-1)]]),_:1},16),l(`div`,xe,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,step:10},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var Ce=g(be,[[`render`,Se]]),we={data(){return{value:40,code:{basic:`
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
`}}}},Te={class:`card flex justify-center`};function Ee(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The border size is specified with the `),l(`i`,null,`stroke`),u(` property as a number in pixels.`)],-1)]]),_:1},16),l(`div`,Te,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,strokeWidth:5},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var De=g(we,[[`render`,Ee]]),Oe={data(){return{value:60,code:{basic:`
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
`}}}},ke={class:`card flex justify-center`};function Ae(e,i,a,o,p,h){let g=y,_=m,v=C;return r(),s(c,null,[f(g,t(d(e.$attrs)),{default:n(()=>[...i[1]||=[l(`p`,null,[u(`The label can be customized with the `),l(`i`,null,`valueTemplate`),u(` property using either a template string or a function.`)],-1)]]),_:1},16),l(`div`,ke,[f(_,{modelValue:p.value,"onUpdate:modelValue":i[0]||=e=>p.value=e,valueTemplate:`{value}%`},null,8,[`modelValue`])]),f(v,{code:p.code},null,8,[`code`])],64)}var je=g(Oe,[[`render`,Ae]]),Me={data(){return{value:0,docs:[{data:E(`Knob`),key:`Knob`}]}}};function Ne(e,t,a,o,s,c){let l=m,u=D;return r(),i(u,{docs:s.docs},{default:n(()=>[f(l,{modelValue:s.value,"onUpdate:modelValue":t[0]||=e=>s.value=e},null,8,[`modelValue`])]),_:1},8,[`docs`])}var Pe=g(Me,[[`render`,Ne]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Pe},{id:`pt.doc.knob`,label:`Knob PT Options`,component:x,data:E(`Knob`)}]}}},Fe={class:`doc-main`};function Ie(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,Fe,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Knob Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var Le=g($,[[`render`,Ie]]),Re={};function ze(e,a){let o=y;return r(),i(o,t(d(e.$attrs)),{default:n(()=>[...a[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Be=g(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:w(`Knob`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:T(`Knob`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`knob`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Be}]}]}}},He={class:`doc-main`};function Ue(e,t,n,i,a,o){let u=v,d=b;return r(),s(c,null,[l(`div`,He,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Knob Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var We=g(Ve,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`import`,label:`Import`,component:ne},{id:`basic`,label:`Basic`,component:L},{id:`forms`,label:`Forms`,component:X},{id:`minmax`,label:`Min/Max`,component:oe},{id:`step`,label:`Step`,component:Ce},{id:`template`,label:`Template`,component:je},{id:`stroke`,label:`Stroke`,component:De},{id:`size`,label:`Size`,component:ye},{id:`color`,label:`Color`,component:V},{id:`reactive`,label:`Reactive`,component:de},{id:`readonly`,label:`ReadOnly`,component:he},{id:`disabled`,label:`Disabled`,component:G},{id:`accessibility`,label:`Accessibility`,component:N}],ptComponent:Le,themingDoc:We}}};function Ke(e,t,n,a,o,s){let c=S;return r(),i(c,{title:`Vue Knob Component`,header:`Knob`,description:`Knob is a form component to define number inputs with a dial.`,componentDocs:o.docs,apiDocs:[`Knob`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var qe=g(Ge,[[`render`,Ke]]);export{qe as default};