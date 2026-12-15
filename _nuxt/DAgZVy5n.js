//# allFunctionsCalledOnLoad
import{t as e}from"./L2Wj9kN3.js";import{Gn as t,Hn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,br as c,jr as l,lr as u,t as d,yr as f}from"#entry";import{r as p}from"./B8afjFUy.js";import{t as m}from"./DNhZyKK3.js";import{t as h}from"./CXb2Ka0N.js";import{t as g}from"./CedwN2Mo.js";import{t as _}from"./C9K21Teq.js";import{t as v}from"./DOkw7HVA.js";import{t as y}from"./CX0eGGVu.js";var b={data(){return{name:null,email:null,accept:!1,code:{basic:`
<div v-focustrap class="w-full sm:w-80 flex flex-col gap-6">
    <IconField>
        <InputIcon>
            <i class="pi pi-user" />
        </InputIcon>
        <InputText id="input" v-model="name" type="text" placeholder="Name" autofocus fluid />
    </IconField>

    <IconField>
        <InputIcon>
            <i class="pi pi-envelope" />
        </InputIcon>
        <InputText id="email" v-model="email" type="email" placeholder="Email" fluid />
    </IconField>

    <div class="flex items-center gap-2">
        <Checkbox id="accept" v-model="accept" name="accept" value="Accept" />
        <label for="accept">I agree to the terms and conditions.</label>
    </div>

    <Button type="submit" label="Submit" class="mt-2" />
</div>
`,options:`
<template>
    <div class="card flex justify-center">
        <div v-focustrap class="w-full sm:w-80 flex flex-col gap-6">
            <IconField>
                <InputIcon>
                    <i class="pi pi-user" />
                </InputIcon>
                <InputText id="input" v-model="name" type="text" placeholder="Name" autofocus fluid />
            </IconField>

            <IconField>
                <InputIcon>
                    <i class="pi pi-envelope" />
                </InputIcon>
                <InputText id="email" v-model="email" type="email" placeholder="Email" fluid />
            </IconField>

            <div class="flex items-center gap-2">
                <Checkbox id="accept" v-model="accept" name="accept" value="Accept" />
                <label for="accept">I agree to the terms and conditions.</label>
            </div>

            <Button type="submit" label="Submit" class="mt-2" />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            name: null,
            email: null,
            accept: false
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <div v-focustrap class="w-full sm:w-80 flex flex-col gap-6">
            <IconField>
                <InputIcon>
                    <i class="pi pi-user" />
                </InputIcon>
                <InputText id="input" v-model="name" type="text" placeholder="Name" autofocus fluid />
            </IconField>

            <IconField>
                <InputIcon>
                    <i class="pi pi-envelope" />
                </InputIcon>
                <InputText id="email" v-model="email" type="email" placeholder="Email" fluid />
            </IconField>

            <div class="flex items-center gap-2">
                <Checkbox id="accept" v-model="accept" name="accept" value="Accept" />
                <label for="accept">I agree to the terms and conditions.</label>
            </div>

            <Button type="submit" label="Submit" class="mt-2" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const name = ref();
const email = ref();
const accept = ref(false);
<\/script>
`}}}},x={class:`card flex justify-center`},S={class:`w-full sm:w-80 flex flex-col gap-6`},C={class:`flex items-center gap-2`};function w(a,s,y,b,w,T){let E=e;return u(),t(i,null,[o(p,l(r(a.$attrs)),{default:f(()=>[...s[3]||=[n(`p`,null,`FocusTrap is enabled by attaching the directive with the v- prefix.`,-1)]]),_:1},16),n(`div`,x,[c((u(),t(`div`,S,[o(m,null,{default:f(()=>[o(h,null,{default:f(()=>[...s[4]||=[n(`i`,{class:`pi pi-user`},null,-1)]]),_:1}),o(g,{id:`input`,modelValue:w.name,"onUpdate:modelValue":s[0]||=e=>w.name=e,type:`text`,placeholder:`Name`,autofocus:``,fluid:``},null,8,[`modelValue`])]),_:1}),o(m,null,{default:f(()=>[o(h,null,{default:f(()=>[...s[5]||=[n(`i`,{class:`pi pi-envelope`},null,-1)]]),_:1}),o(g,{id:`email`,modelValue:w.email,"onUpdate:modelValue":s[1]||=e=>w.email=e,type:`email`,placeholder:`Email`,fluid:``},null,8,[`modelValue`])]),_:1}),n(`div`,C,[o(_,{id:`accept`,modelValue:w.accept,"onUpdate:modelValue":s[2]||=e=>w.accept=e,name:`accept`,value:`Accept`},null,8,[`modelValue`]),s[6]||=n(`label`,{for:`accept`},`I agree to the terms and conditions.`,-1)]),o(d,{type:`submit`,label:`Submit`,class:`mt-2`})])),[[E]])]),o(v,{code:w.code},null,8,[`code`])],64)}var T=s(b,[[`render`,w]]),E={data(){return{code:{basic:`
import FocusTrap from '@wawjs/vue-prime/focustrap';

app.directive('focustrap', FocusTrap);
`}}}};function D(e,n,a,s,c,d){return u(),t(i,null,[o(p,l(r(e.$attrs)),null,16),o(v,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var O=s(E,[[`render`,D]]),k={data(){return{name:null,email:null,password:null,accept:null,docs:[{id:`import`,label:`Import`,component:O},{id:`basic`,label:`Basic`,component:T}]}}};function A(e,t,n,r,i,o){return u(),a(y,{title:`Vue FocusTrap Directive`,header:`Focus Trap`,description:`Focus Trap keeps focus within a certain DOM element while tabbing.`,componentDocs:i.docs,apiDocs:[`FocusTrap`]},null,8,[`componentDocs`])}var j=s(k,[[`render`,A]]);export{j as default};