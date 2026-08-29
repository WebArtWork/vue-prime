import{$ as e,Nt as t,Q as n,R as r,d as i,p as a,r as o,u as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./SddbLFyR.js";import{t as d}from"./5-WTSFJy.js";import{t as f}from"./Bu2I9Izl.js";import{t as p}from"./BDNMzG2s.js";import{t as m}from"#entry";import{t as h}from"./BrBZ3ao1.js";import{r as g}from"./YJ0vMrr-.js";import{t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{t as y}from"./B8sfRYd1.js";var b={data(){return{name:null,email:null,accept:!1,code:{basic:`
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
`}}}},x={class:`card flex justify-center`},S={class:`w-full sm:w-80 flex flex-col gap-6`},C={class:`flex items-center gap-2`};function w(i,p,_,b,w,T){let E=g,D=y,O=f,k=d,A=u,j=m,M=v,N=h;return r(),a(o,null,[l(E,t(c(i.$attrs)),{default:n(()=>[...p[3]||=[s(`p`,null,`FocusTrap is enabled by attaching the directive with the v- prefix.`,-1)]]),_:1},16),s(`div`,x,[e((r(),a(`div`,S,[l(k,null,{default:n(()=>[l(D,null,{default:n(()=>[...p[4]||=[s(`i`,{class:`pi pi-user`},null,-1)]]),_:1}),l(O,{id:`input`,modelValue:w.name,"onUpdate:modelValue":p[0]||=e=>w.name=e,type:`text`,placeholder:`Name`,autofocus:``,fluid:``},null,8,[`modelValue`])]),_:1}),l(k,null,{default:n(()=>[l(D,null,{default:n(()=>[...p[5]||=[s(`i`,{class:`pi pi-envelope`},null,-1)]]),_:1}),l(O,{id:`email`,modelValue:w.email,"onUpdate:modelValue":p[1]||=e=>w.email=e,type:`email`,placeholder:`Email`,fluid:``},null,8,[`modelValue`])]),_:1}),s(`div`,C,[l(A,{id:`accept`,modelValue:w.accept,"onUpdate:modelValue":p[2]||=e=>w.accept=e,name:`accept`,value:`Accept`},null,8,[`modelValue`]),p[6]||=s(`label`,{for:`accept`},`I agree to the terms and conditions.`,-1)]),l(j,{type:`submit`,label:`Submit`,class:`mt-2`})])),[[N]])]),l(M,{code:w.code},null,8,[`code`])],64)}var T=p(b,[[`render`,w]]),E={data(){return{code:{basic:`
import FocusTrap from '@wawjs/vue-prime/focustrap';

app.directive('focustrap', FocusTrap);
`}}}};function D(e,n,i,s,u,d){let f=g,p=v;return r(),a(o,null,[l(f,t(c(e.$attrs)),null,16),l(p,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var O=p(E,[[`render`,D]]),k={data(){return{name:null,email:null,password:null,accept:null,docs:[{id:`import`,label:`Import`,component:O},{id:`basic`,label:`Basic`,component:T}]}}};function A(e,t,n,a,o,s){let c=_;return r(),i(c,{title:`Vue FocusTrap Directive`,header:`Focus Trap`,description:`Focus Trap keeps focus within a certain DOM element while tabbing.`,componentDocs:o.docs,apiDocs:[`FocusTrap`]},null,8,[`componentDocs`])}var j=p(k,[[`render`,A]]);export{j as default};