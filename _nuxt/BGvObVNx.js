import{Mt as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./BF4JiqxZ.js";import{t as p}from"./Bu2I9Izl.js";import{t as m}from"./Aho74-3h.js";import{t as h}from"./NLECl_m0.js";import{t as g}from"./XAFs8w6_.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"#entry";import{n as y,r as b,t as x}from"./YJ0vMrr-.js";import{n as S,t as C}from"./UnDkH7mC.js";import{t as w}from"./DL-XYGXz.js";import{n as T,r as E,t as D}from"./Dnb0vtka.js";import{t as O}from"./CIbnC4CV.js";import{t as k}from"./CiMBWsLk.js";import{t as A}from"./BuUBoiIQ.js";import{t as j}from"./CUdUh13_.js";import{t as M}from"./D4vUqQWl.js";import{t as N}from"./BAz5cJPZ.js";import{t as P}from"./DkaPC4WS.js";var F={};function I(e,t){let o=b;return r(),i(o,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[...t[0]||=[c(`h3`,null,`Screen Reader`,-1),c(`p`,null,[l(` Stepper container is defined with the `),c(`i`,null,`tablist`),l(` role, as any attribute is passed to the container element `),c(`i`,null,`aria-labelledby`),l(` can be optionally used to specify an element to describe the Stepper. Each stepper header has a `),c(`i`,null,`tab`),l(` role and `),c(`i`,null,`aria-controls`),l(` to refer to the corresponding stepper content element. The content element of each stepper has `),c(`i`,null,`tabpanel`),l(` role, an id to match the `),c(`i`,null,`aria-controls`),l(` of the header and `),c(`i`,null,`aria-labelledby`),l(` reference to the header as the accessible name. `)],-1),c(`h3`,null,`Tab Header Keyboard Support`,-1),c(`div`,{class:`doc-tablewrapper`},[c(`table`,{class:`doc-table`},[c(`thead`,null,[c(`tr`,null,[c(`th`,null,`Key`),c(`th`,null,`Function`)])]),c(`tbody`,null,[c(`tr`,null,[c(`td`,null,[c(`i`,null,`tab`)]),c(`td`,null,`Moves focus through the header.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`enter`)]),c(`td`,null,`Activates the focused stepper header.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`space`)]),c(`td`,null,`Activates the focused stepper header.`)])])])],-1)]]),_:1},16)}var L=_(F,[[`render`,I]]),R={data(){return{code:{basic:`
<Stepper value="1">
    <StepList>
        <Step value="1">Header I</Step>
        <Step value="2">Header II</Step>
        <Step value="3">Header III</Step>
    </StepList>
    <StepPanels>
        <StepPanel v-slot="{ activateCallback }" value="1">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
            </div>
            <div class="flex pt-6 justify-end">
                <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('2')" />
            </div>
        </StepPanel>
        <StepPanel v-slot="{ activateCallback }" value="2">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
            </div>
            <div class="flex pt-6 justify-between">
                <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
            </div>
        </StepPanel>
        <StepPanel v-slot="{ activateCallback }" value="3">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
            </div>
            <div class="pt-6">
                <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('2')" />
            </div>
        </StepPanel>
    </StepPanels>
</Stepper>
`,options:`
<template>
    <div class="card flex justify-center">
        <Stepper value="1" class="basis-[50rem]">
            <StepList>
                <Step value="1">Header I</Step>
                <Step value="2">Header II</Step>
                <Step value="3">Header III</Step>
            </StepList>
            <StepPanels>
                <StepPanel v-slot="{ activateCallback }" value="1">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                    </div>
                   <div class="flex pt-6 justify-end">
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="2">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                    </div>
                    <div class="flex pt-6 justify-between">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="3">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                    </div>
                    <div class="pt-6">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Stepper value="1" class="basis-[50rem]">
            <StepList>
                <Step value="1">Header I</Step>
                <Step value="2">Header II</Step>
                <Step value="3">Header III</Step>
            </StepList>
            <StepPanels>
                <StepPanel v-slot="{ activateCallback }" value="1">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                    </div>
                    <div class="flex pt-6 justify-end">
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="2">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                    </div>
                    <div class="flex pt-6 justify-between">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="3">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                    </div>
                    <div class="pt-6">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>
`}}}},z={class:`card flex justify-center`},B={class:`flex pt-6 justify-end`},ee={class:`flex pt-6 justify-between`},te={class:`pt-6`};function V(e,i,a,f,p,m){let g=b,_=A,y=M,x=v,S=N,C=P,T=h,E=w;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Stepper consists of a combination of `),c(`i`,null,`StepList`),l(`, `),c(`i`,null,`Step`),l(`, `),c(`i`,null,`StepPanels`),l(` and `),c(`i`,null,`StepPanel`),l(` components. The `),c(`i`,null,`value`),l(` property is essential for associating Step and StepPanel with each other.`)],-1)]]),_:1},16),c(`div`,z,[d(T,{value:`1`,class:`basis-[50rem]`},{default:n(()=>[d(y,null,{default:n(()=>[d(_,{value:`1`},{default:n(()=>[...i[1]||=[l(`Header I`,-1)]]),_:1}),d(_,{value:`2`},{default:n(()=>[...i[2]||=[l(`Header II`,-1)]]),_:1}),d(_,{value:`3`},{default:n(()=>[...i[3]||=[l(`Header III`,-1)]]),_:1})]),_:1}),d(C,null,{default:n(()=>[d(S,{value:`1`},{default:n(({activateCallback:e})=>[i[4]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),c(`div`,B,[d(x,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1}),d(S,{value:`2`},{default:n(({activateCallback:e})=>[i[5]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),c(`div`,ee,[d(x,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`1`)},null,8,[`onClick`]),d(x,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(`3`)},null,8,[`onClick`])])]),_:1}),d(S,{value:`3`},{default:n(({activateCallback:e})=>[i[6]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),c(`div`,te,[d(x,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1})]),d(E,{code:p.code},null,8,[`code`])],64)}var H=_(R,[[`render`,V]]),U={data(){return{code:{basic:`
import Stepper from '@wawjs/vue-prime/stepper';
import StepList from '@wawjs/vue-prime/steplist';
import StepPanels from '@wawjs/vue-prime/steppanels';
import StepItem from '@wawjs/vue-prime/stepitem';
import Step from '@wawjs/vue-prime/step';
import StepPanel from '@wawjs/vue-prime/steppanel';
`}}}};function W(e,n,i,a,c,l){let f=b,p=w;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var G=_(U,[[`render`,W]]),K={data(){return{code:{basic:`
<Stepper value="1" linear>
    <StepList>
        <Step value="1">Header I</Step>
        <Step value="2">Header II</Step>
        <Step value="3">Header III</Step>
    </StepList>
    <StepPanels>
        <StepPanel v-slot="{ activateCallback }" value="1">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
            </div>
            <div class="flex pt-6 justify-end">
                <Button label="Next" icon="pi pi-arrow-right" @click="activateCallback('2')" />
            </div>
        </StepPanel>
        <StepPanel v-slot="{ activateCallback }" value="2">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
            </div>
            <div class="flex pt-6 justify-between">
                <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
            </div>
        </StepPanel>
        <StepPanel v-slot="{ activateCallback }" value="3">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
            </div>
            <div class="pt-6">
                <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('2')" />
            </div>
        </StepPanel>
    </StepPanels>
</Stepper>
`,options:`
<template>
    <div class="card flex justify-center">
        <Stepper value="1" linear class="basis-[50rem]">
            <StepList>
                <Step value="1">Header I</Step>
                <Step value="2">Header II</Step>
                <Step value="3">Header III</Step>
            </StepList>
            <StepPanels>
                <StepPanel v-slot="{ activateCallback }" value="1">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                    </div>
                    <div class="flex pt-6 justify-end">
                        <Button label="Next" icon="pi pi-arrow-right" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="2">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                    </div>
                    <div class="flex pt-6 justify-between">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="3">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                    </div>
                    <div class="pt-6">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Stepper value="1" linear class="basis-[50rem]">
            <StepList>
                <Step value="1">Header I</Step>
                <Step value="2">Header II</Step>
                <Step value="3">Header III</Step>
            </StepList>
            <StepPanels>
                <StepPanel v-slot="{ activateCallback }" value="1">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                    </div>
                    <div class="flex pt-6 justify-end">
                        <Button label="Next" icon="pi pi-arrow-right" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="2">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                    </div>
                    <div class="flex pt-6 justify-between">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('1')" />
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback('3')" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" value="3">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                    </div>
                    <div class="pt-6">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>
`}}}},q={class:`card flex justify-center`},J={class:`flex pt-6 justify-end`},Y={class:`flex pt-6 justify-between`},X={class:`pt-6`};function Z(e,i,a,f,p,m){let g=b,_=A,y=M,x=v,S=N,C=P,T=h,E=w;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`When `),c(`i`,null,`linear`),l(` property is present, current step must be completed in order to move to the next step.`)],-1)]]),_:1},16),c(`div`,q,[d(T,{value:`1`,linear:``,class:`basis-[50rem]`},{default:n(()=>[d(y,null,{default:n(()=>[d(_,{value:`1`},{default:n(()=>[...i[1]||=[l(`Header I`,-1)]]),_:1}),d(_,{value:`2`},{default:n(()=>[...i[2]||=[l(`Header II`,-1)]]),_:1}),d(_,{value:`3`},{default:n(()=>[...i[3]||=[l(`Header III`,-1)]]),_:1})]),_:1}),d(C,null,{default:n(()=>[d(S,{value:`1`},{default:n(({activateCallback:e})=>[i[4]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),c(`div`,J,[d(x,{label:`Next`,icon:`pi pi-arrow-right`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1}),d(S,{value:`2`},{default:n(({activateCallback:e})=>[i[5]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),c(`div`,Y,[d(x,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`1`)},null,8,[`onClick`]),d(x,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(`3`)},null,8,[`onClick`])])]),_:1}),d(S,{value:`3`},{default:n(({activateCallback:e})=>[i[6]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),c(`div`,X,[d(x,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1})]),d(E,{code:p.code},null,8,[`code`])],64)}var Q=_(K,[[`render`,Z]]),ne={data(){return{activeStep:1,name:null,email:null,password:null,option1:!1,option2:!1,option3:!1,option4:!1,option5:!1,option6:!1,option7:!1,option8:!1,option9:!1,option10:!1,code:{basic:`
<Stepper v-model:value="activeStep" class="basis-[40rem]">
    <StepList>
        <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="1">
            <div class="flex flex-row flex-auto gap-2" v-bind="a11yAttrs.root">
                <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                    <span
                        :class="[
                            'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                            { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                        ]"
                    >
                        <i class="pi pi-user" />
                    </span>
                </button>
                <Divider />
            </div>
        </Step>
        <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="2">
            <div class="flex flex-row flex-auto gap-2 pl-2" v-bind="a11yAttrs.root">
                <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                    <span
                        :class="[
                            'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                            { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                        ]"
                    >
                        <i class="pi pi-star" />
                    </span>
                </button>
                <Divider />
            </div>
        </Step>
        <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="3">
            <div class="flex flex-row pl-2" v-bind="a11yAttrs.root">
                <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                    <span
                        :class="[
                            'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                            { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                        ]"
                    >
                        <i class="pi pi-id-card" />
                    </span>
                </button>
            </div>
        </Step>
    </StepList>
    <StepPanels>
        <StepPanel v-slot="{ activateCallback }" :value="1">
            <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 20rem">
                <div class="text-center mt-4 mb-4 text-xl font-semibold">Create your account</div>
                <div class="field">
                    <InputText id="input" v-model="name" type="text" placeholder="Name" fluid />
                </div>
                <div class="field">
                    <InputText id="email" v-model="email" type="email" placeholder="Email" fluid />
                </div>
                <div class="field">
                    <Password v-model="password" placeholder="Password" fluid />
                </div>
            </div>
            <div class="flex pt-6 justify-end">
                <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback(2)" />
            </div>
        </StepPanel>
        <StepPanel v-slot="{ activateCallback }" :value="2">
            <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 24rem">
                <div class="text-center mt-4 mb-4 text-xl font-semibold">Choose your interests</div>
                <div class="flex flex-wrap justify-center gap-4">
                    <ToggleButton v-model="option1" onLabel="Nature" offLabel="Nature" />
                    <ToggleButton v-model="option2" onLabel="Art" offLabel="Art" />
                    <ToggleButton v-model="option3" onLabel="Music" offLabel="Music" />
                    <ToggleButton v-model="option4" onLabel="Design" offLabel="Design" />
                    <ToggleButton v-model="option5" onLabel="Photography" offLabel="Photography" />
                    <ToggleButton v-model="option6" onLabel="Movies" offLabel="Movies" />
                    <ToggleButton v-model="option7" onLabel="Sports" offLabel="Sports" />
                    <ToggleButton v-model="option8" onLabel="Gaming" offLabel="Gaming" />
                    <ToggleButton v-model="option9" onLabel="Traveling" offLabel="Traveling" />
                    <ToggleButton v-model="option10" onLabel="Dancing" offLabel="Dancing" />
                </div>
            </div>
            <div class="flex pt-6 justify-between">
                <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback(1)" />
                <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback(3)" />
            </div>
        </StepPanel>
        <StepPanel v-slot="{ activateCallback }" :value="3">
            <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 24rem">
                <div class="text-center mt-4 mb-4 text-xl font-semibold">Account created successfully</div>
                <div class="flex justify-center">
                    <img alt="logo" src="https://primefaces.org/cdn/primevue/images/stepper/content.svg" />
                </div>
            </div>
            <div class="flex pt-6 justify-start">
                <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback(2)" />
            </div>
        </StepPanel>
    </StepPanels>
</Stepper>
`,options:`
<template>
    <div class="card flex justify-center">
        <Stepper v-model:value="activeStep" class="basis-[40rem]">
            <StepList>
                <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="1">
                    <div class="flex flex-row flex-auto gap-2" v-bind="a11yAttrs.root">
                        <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                            <span
                                :class="[
                                    'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                                    { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                                ]"
                            >
                                <i class="pi pi-user" />
                            </span>
                        </button>
                        <Divider />
                    </div>
                </Step>
                <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="2">
                    <div class="flex flex-row flex-auto gap-2 pl-2" v-bind="a11yAttrs.root">
                        <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                            <span
                                :class="[
                                    'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                                    { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                                ]"
                            >
                                <i class="pi pi-star" />
                            </span>
                        </button>
                        <Divider />
                    </div>
                </Step>
                <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="3">
                    <div class="flex flex-row pl-2" v-bind="a11yAttrs.root">
                        <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                            <span
                                :class="[
                                    'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                                    { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                                ]"
                            >
                                <i class="pi pi-id-card" />
                            </span>
                        </button>
                    </div>
                </Step>
            </StepList>
            <StepPanels>
                <StepPanel v-slot="{ activateCallback }" :value="1">
                    <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 20rem">
                        <div class="text-center mt-4 mb-4 text-xl font-semibold">Create your account</div>
                        <div class="field">
                            <InputText id="input" v-model="name" type="text" placeholder="Name" fluid />
                        </div>
                        <div class="field">
                            <InputText id="email" v-model="email" type="email" placeholder="Email" fluid />
                        </div>
                        <div class="field">
                            <Password v-model="password" placeholder="Password" fluid />
                        </div>
                    </div>
                    <div class="flex pt-6 justify-end">
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback(2)" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" :value="2">
                    <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 24rem">
                        <div class="text-center mt-4 mb-4 text-xl font-semibold">Choose your interests</div>
                        <div class="flex flex-wrap justify-center gap-4">
                            <ToggleButton v-model="option1" onLabel="Nature" offLabel="Nature" />
                            <ToggleButton v-model="option2" onLabel="Art" offLabel="Art" />
                            <ToggleButton v-model="option3" onLabel="Music" offLabel="Music" />
                            <ToggleButton v-model="option4" onLabel="Design" offLabel="Design" />
                            <ToggleButton v-model="option5" onLabel="Photography" offLabel="Photography" />
                            <ToggleButton v-model="option6" onLabel="Movies" offLabel="Movies" />
                            <ToggleButton v-model="option7" onLabel="Sports" offLabel="Sports" />
                            <ToggleButton v-model="option8" onLabel="Gaming" offLabel="Gaming" />
                            <ToggleButton v-model="option9" onLabel="Traveling" offLabel="Traveling" />
                            <ToggleButton v-model="option10" onLabel="Dancing" offLabel="Dancing" />
                        </div>
                    </div>
                    <div class="flex pt-6 justify-between">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback(1)" />
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback(3)" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" :value="3">
                    <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 24rem">
                        <div class="text-center mt-4 mb-4 text-xl font-semibold">Account created successfully</div>
                        <div class="flex justify-center">
                            <img alt="logo" src="https://primefaces.org/cdn/primevue/images/stepper/content.svg" />
                        </div>
                    </div>
                    <div class="flex pt-6 justify-start">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback(2)" />
                    </div>
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>

<script>
export default {
    data() {
        return {
            activeStep: 1,
            name: null,
            email: null,
            password: null,
            option1: false,
            option2: false,
            option3: false,
            option4: false,
            option5: false,
            option6: false,
            option7: false,
            option8: false,
            option9: false,
            option10: false
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Stepper v-model:value="activeStep" class="basis-[40rem]">
            <StepList>
                <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="1">
                    <div class="flex flex-row flex-auto gap-2" v-bind="a11yAttrs.root">
                        <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                            <span
                                :class="[
                                    'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                                    { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                                ]"
                            >
                                <i class="pi pi-user" />
                            </span>
                        </button>
                        <Divider />
                    </div>
                </Step>
                <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="2">
                    <div class="flex flex-row flex-auto gap-2 pl-2" v-bind="a11yAttrs.root">
                        <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                            <span
                                :class="[
                                    'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                                    { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                                ]"
                            >
                                <i class="pi pi-star" />
                            </span>
                        </button>
                        <Divider />
                    </div>
                </Step>
                <Step v-slot="{ activateCallback, value, a11yAttrs }" asChild :value="3">
                    <div class="flex flex-row pl-2" v-bind="a11yAttrs.root">
                        <button class="bg-transparent border-0 inline-flex flex-col gap-2" @click="activateCallback" v-bind="a11yAttrs.header">
                            <span
                                :class="[
                                    'rounded-full border-2 w-12 h-12 inline-flex items-center justify-center',
                                    { 'bg-primary text-primary-contrast border-primary': value <= activeStep, 'border-surface-200 dark:border-surface-700': value > activeStep }
                                ]"
                            >
                                <i class="pi pi-id-card" />
                            </span>
                        </button>
                    </div>
                </Step>
            </StepList>
            <StepPanels>
                <StepPanel v-slot="{ activateCallback }" :value="1">
                    <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 20rem">
                        <div class="text-center mt-4 mb-4 text-xl font-semibold">Create your account</div>
                        <div class="field">
                            <InputText id="input" v-model="name" type="text" placeholder="Name" fluid />
                        </div>
                        <div class="field">
                            <InputText id="email" v-model="email" type="email" placeholder="Email" fluid />
                        </div>
                        <div class="field">
                            <Password v-model="password" placeholder="Password" fluid />
                        </div>
                    </div>
                    <div class="flex pt-6 justify-end">
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback(2)" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" :value="2">
                    <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 24rem">
                        <div class="text-center mt-4 mb-4 text-xl font-semibold">Choose your interests</div>
                        <div class="flex flex-wrap justify-center gap-4">
                            <ToggleButton v-model="option1" onLabel="Nature" offLabel="Nature" />
                            <ToggleButton v-model="option2" onLabel="Art" offLabel="Art" />
                            <ToggleButton v-model="option3" onLabel="Music" offLabel="Music" />
                            <ToggleButton v-model="option4" onLabel="Design" offLabel="Design" />
                            <ToggleButton v-model="option5" onLabel="Photography" offLabel="Photography" />
                            <ToggleButton v-model="option6" onLabel="Movies" offLabel="Movies" />
                            <ToggleButton v-model="option7" onLabel="Sports" offLabel="Sports" />
                            <ToggleButton v-model="option8" onLabel="Gaming" offLabel="Gaming" />
                            <ToggleButton v-model="option9" onLabel="Traveling" offLabel="Traveling" />
                            <ToggleButton v-model="option10" onLabel="Dancing" offLabel="Dancing" />
                        </div>
                    </div>
                    <div class="flex pt-6 justify-between">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback(1)" />
                        <Button label="Next" icon="pi pi-arrow-right" iconPos="right" @click="activateCallback(3)" />
                    </div>
                </StepPanel>
                <StepPanel v-slot="{ activateCallback }" :value="3">
                    <div class="flex flex-col gap-2 mx-auto" style="min-height: 16rem; max-width: 24rem">
                        <div class="text-center mt-4 mb-4 text-xl font-semibold">Account created successfully</div>
                        <div class="flex justify-center">
                            <img alt="logo" src="https://primefaces.org/cdn/primevue/images/stepper/content.svg" />
                        </div>
                    </div>
                    <div class="flex pt-6 justify-start">
                        <Button label="Back" severity="secondary" icon="pi pi-arrow-left" @click="activateCallback(2)" />
                    </div>
                </StepPanel>
            </StepPanels>
        </Stepper>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const activeStep = ref(1);
const name = ref();
const email = ref();
const password = ref();
const option1 = ref(false);
const option2 = ref(false);
const option3 = ref(false);
const option4 = ref(false);
const option5 = ref(false);
const option6 = ref(false);
const option7 = ref(false);
const option8 = ref(false);
const option9 = ref(false);
const option10 = ref(false);

<\/script>
`}}}},re={class:`card flex justify-center`},ie=[`onClick`],ae=[`onClick`],oe=[`onClick`],se={class:`flex flex-col gap-2 mx-auto`,style:{"min-height":`16rem`,"max-width":`20rem`}},ce={class:`field`},le={class:`field`},ue={class:`field`},de={class:`flex pt-6 justify-end`},fe={class:`flex flex-col gap-2 mx-auto`,style:{"min-height":`16rem`,"max-width":`24rem`}},pe={class:`flex flex-wrap justify-center gap-4`},me={class:`flex pt-6 justify-between`},he={class:`flex pt-6 justify-start`};function ge(i,_,y,x,S,C){let T=b,E=f,D=A,O=M,k=p,j=m,F=v,I=N,L=g,R=P,z=h,B=w;return r(),o(s,null,[d(T,t(u(i.$attrs)),{default:n(()=>[..._[14]||=[c(`p`,null,[l(` Custom content for a step is defined with the default slot. The optional `),c(`i`,null,`as`),l(` property controls the default container element of a step, for example setting it to a `),c(`i`,null,`button`),l(` renders a button for the header instead of a div. The `),c(`i`,null,`asChild`),l(` option enables the headless mode for further customization by passing callbacks and properties to implement your own step. `)],-1)]]),_:1},16),c(`div`,re,[d(z,{value:S.activeStep,"onUpdate:value":_[13]||=e=>S.activeStep=e,class:`basis-[40rem]`},{default:n(()=>[d(O,null,{default:n(()=>[d(D,{asChild:``,value:1},{default:n(({activateCallback:t,value:n,a11yAttrs:r})=>[c(`div`,a({class:`flex flex-row flex-auto gap-2`},r.root),[c(`button`,a({class:`bg-transparent border-0 inline-flex flex-col gap-2`,onClick:t},r.header),[c(`span`,{class:e([`rounded-full border-2 w-12 h-12 inline-flex items-center justify-center`,{"bg-primary text-primary-contrast border-primary":n<=S.activeStep,"border-surface-200 dark:border-surface-700":n>S.activeStep}])},[..._[15]||=[c(`i`,{class:`pi pi-user`},null,-1)]],2)],16,ie),d(E)],16)]),_:1}),d(D,{asChild:``,value:2},{default:n(({activateCallback:t,value:n,a11yAttrs:r})=>[c(`div`,a({class:`flex flex-row flex-auto gap-2 pl-2`},r.root),[c(`button`,a({class:`bg-transparent border-0 inline-flex flex-col gap-2`,onClick:t},r.header),[c(`span`,{class:e([`rounded-full border-2 w-12 h-12 inline-flex items-center justify-center`,{"bg-primary text-primary-contrast border-primary":n<=S.activeStep,"border-surface-200 dark:border-surface-700":n>S.activeStep}])},[..._[16]||=[c(`i`,{class:`pi pi-star`},null,-1)]],2)],16,ae),d(E)],16)]),_:1}),d(D,{asChild:``,value:3},{default:n(({activateCallback:t,value:n,a11yAttrs:r})=>[c(`div`,a({class:`flex flex-row pl-2`},r.root),[c(`button`,a({class:`bg-transparent border-0 inline-flex flex-col gap-2`,onClick:t},r.header),[c(`span`,{class:e([`rounded-full border-2 w-12 h-12 inline-flex items-center justify-center`,{"bg-primary text-primary-contrast border-primary":n<=S.activeStep,"border-surface-200 dark:border-surface-700":n>S.activeStep}])},[..._[17]||=[c(`i`,{class:`pi pi-id-card`},null,-1)]],2)],16,oe)],16)]),_:1})]),_:1}),d(R,null,{default:n(()=>[d(I,{value:1},{default:n(({activateCallback:e})=>[c(`div`,se,[_[18]||=c(`div`,{class:`text-center mt-4 mb-4 text-xl font-semibold`},`Create your account`,-1),c(`div`,ce,[d(k,{id:`input`,modelValue:S.name,"onUpdate:modelValue":_[0]||=e=>S.name=e,type:`text`,placeholder:`Name`,fluid:``},null,8,[`modelValue`])]),c(`div`,le,[d(k,{id:`email`,modelValue:S.email,"onUpdate:modelValue":_[1]||=e=>S.email=e,type:`email`,placeholder:`Email`,fluid:``},null,8,[`modelValue`])]),c(`div`,ue,[d(j,{modelValue:S.password,"onUpdate:modelValue":_[2]||=e=>S.password=e,placeholder:`Password`,fluid:``},null,8,[`modelValue`])])]),c(`div`,de,[d(F,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(2)},null,8,[`onClick`])])]),_:1}),d(I,{value:2},{default:n(({activateCallback:e})=>[c(`div`,fe,[_[19]||=c(`div`,{class:`text-center mt-4 mb-4 text-xl font-semibold`},`Choose your interests`,-1),c(`div`,pe,[d(L,{modelValue:S.option1,"onUpdate:modelValue":_[3]||=e=>S.option1=e,onLabel:`Nature`,offLabel:`Nature`},null,8,[`modelValue`]),d(L,{modelValue:S.option2,"onUpdate:modelValue":_[4]||=e=>S.option2=e,onLabel:`Art`,offLabel:`Art`},null,8,[`modelValue`]),d(L,{modelValue:S.option3,"onUpdate:modelValue":_[5]||=e=>S.option3=e,onLabel:`Music`,offLabel:`Music`},null,8,[`modelValue`]),d(L,{modelValue:S.option4,"onUpdate:modelValue":_[6]||=e=>S.option4=e,onLabel:`Design`,offLabel:`Design`},null,8,[`modelValue`]),d(L,{modelValue:S.option5,"onUpdate:modelValue":_[7]||=e=>S.option5=e,onLabel:`Photography`,offLabel:`Photography`},null,8,[`modelValue`]),d(L,{modelValue:S.option6,"onUpdate:modelValue":_[8]||=e=>S.option6=e,onLabel:`Movies`,offLabel:`Movies`},null,8,[`modelValue`]),d(L,{modelValue:S.option7,"onUpdate:modelValue":_[9]||=e=>S.option7=e,onLabel:`Sports`,offLabel:`Sports`},null,8,[`modelValue`]),d(L,{modelValue:S.option8,"onUpdate:modelValue":_[10]||=e=>S.option8=e,onLabel:`Gaming`,offLabel:`Gaming`},null,8,[`modelValue`]),d(L,{modelValue:S.option9,"onUpdate:modelValue":_[11]||=e=>S.option9=e,onLabel:`Traveling`,offLabel:`Traveling`},null,8,[`modelValue`]),d(L,{modelValue:S.option10,"onUpdate:modelValue":_[12]||=e=>S.option10=e,onLabel:`Dancing`,offLabel:`Dancing`},null,8,[`modelValue`])])]),c(`div`,me,[d(F,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(1)},null,8,[`onClick`]),d(F,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(3)},null,8,[`onClick`])])]),_:1}),d(I,{value:3},{default:n(({activateCallback:e})=>[_[20]||=c(`div`,{class:`flex flex-col gap-2 mx-auto`,style:{"min-height":`16rem`,"max-width":`24rem`}},[c(`div`,{class:`text-center mt-4 mb-4 text-xl font-semibold`},`Account created successfully`),c(`div`,{class:`flex justify-center`},[c(`img`,{alt:`logo`,src:`https://primefaces.org/cdn/primevue/images/stepper/content.svg`})])],-1),c(`div`,he,[d(F,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(2)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1},8,[`value`])]),d(B,{code:S.code},null,8,[`code`])],64)}var _e=_(ne,[[`render`,ge]]),ve={data(){return{code:{basic:`
<Stepper value="1" class="basis-[50rem]">
    <StepList>
        <Step value="1">Design</Step>
        <Step value="2">Development</Step>
        <Step value="3">QA</Step>
    </StepList>
</Stepper>
`,options:`
<template>
    <div class="card flex justify-center">
        <Stepper value="1" class="basis-[50rem]">
            <StepList>
                <Step value="1">Design</Step>
                <Step value="2">Development</Step>
                <Step value="3">QA</Step>
            </StepList>
        </Stepper>
    </div>
</template>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Stepper value="1" class="basis-[50rem]">
            <StepList>
                <Step value="1">Design</Step>
                <Step value="2">Development</Step>
                <Step value="3">QA</Step>
            </StepList>
        </Stepper>
    </div>
</template>
`}}}},ye={class:`card flex justify-center`};function be(e,i,a,f,p,m){let g=b,_=A,v=M,y=h,x=w;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Use Stepper with a `),c(`i`,null,`StepList`),l(` only for custom requirements where a progress indicator is needed.`)],-1)]]),_:1},16),c(`div`,ye,[d(y,{value:`1`,class:`basis-[50rem]`},{default:n(()=>[d(v,null,{default:n(()=>[d(_,{value:`1`},{default:n(()=>[...i[1]||=[l(`Design`,-1)]]),_:1}),d(_,{value:`2`},{default:n(()=>[...i[2]||=[l(`Development`,-1)]]),_:1}),d(_,{value:`3`},{default:n(()=>[...i[3]||=[l(`QA`,-1)]]),_:1})]),_:1})]),_:1})]),d(x,{code:p.code},null,8,[`code`])],64)}var xe=_(ve,[[`render`,be]]),Se={data(){return{code:{basic:`
<Stepper value="1">
    <StepItem value="1">
        <Step>Header I</Step>
        <StepPanel v-slot="{ activateCallback }">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
            </div>
             <div class="py-6">
                <Button label="Next" @click="activateCallback('2')" />
            </div>
        </StepPanel>
    </StepItem>
    <StepItem value="2">
        <Step>Header II</Step>
        <StepPanel v-slot="{ activateCallback }">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
            </div>
            <div class="flex py-6 gap-2">
                <Button label="Back" severity="secondary" @click="activateCallback('1')" />
                <Button label="Next" @click="activateCallback('3')" />
            </div>
        </StepPanel>
    </StepItem>
    <StepItem value="3">
        <Step>Header III</Step>
        <StepPanel v-slot="{ activateCallback }">
            <div class="flex flex-col h-48">
                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
            </div>
             <div class="py-6">
                <Button label="Back" severity="secondary" @click="activateCallback('2')" />
            </div>
        </StepPanel>
    </StepItem>
</Stepper>
`,options:`
<template>
    <div class="card">
        <Stepper value="1">
            <StepItem value="1">
                <Step>Header I</Step>
                <StepPanel v-slot="{ activateCallback }">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                    </div>
                     <div class="py-6">
                        <Button label="Next" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepItem>
            <StepItem value="2">
                <Step>Header II</Step>
                <StepPanel v-slot="{ activateCallback }">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                    </div>
                    <div class="flex py-6 gap-2">
                        <Button label="Back" severity="secondary" @click="activateCallback('1')" />
                        <Button label="Next" @click="activateCallback('3')" />
                    </div>
                </StepPanel>
            </StepItem>
            <StepItem value="3">
                <Step>Header III</Step>
                <StepPanel v-slot="{ activateCallback }">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                    </div>
                     <div class="py-6">
                        <Button label="Back" severity="secondary" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepItem>
        </Stepper>
    </div>
</template>
`,composition:`
<template>
    <div class="card">
        <Stepper value="1">
            <StepItem value="1">
                <Step>Header I</Step>
                <StepPanel v-slot="{ activateCallback }">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                    </div>
                    <div class="py-6">
                        <Button label="Next" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepItem>
            <StepItem value="2">
                <Step>Header II</Step>
                <StepPanel v-slot="{ activateCallback }">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                    </div>
                    <div class="flex py-6 gap-2">
                        <Button label="Back" severity="secondary" @click="activateCallback('1')" />
                        <Button label="Next" @click="activateCallback('3')" />
                    </div>
                </StepPanel>
            </StepItem>
            <StepItem value="3">
                <Step>Header III</Step>
                <StepPanel v-slot="{ activateCallback }">
                    <div class="flex flex-col h-48">
                        <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                    </div>
                    <div class="py-6">
                        <Button label="Back" severity="secondary" @click="activateCallback('2')" />
                    </div>
                </StepPanel>
            </StepItem>
        </Stepper>
    </div>
</template>
`}}}},Ce={class:`card`},we={class:`py-6`},Te={class:`flex py-6 gap-2`},Ee={class:`py-6`};function De(e,i,a,f,p,m){let g=b,_=A,y=v,x=N,S=j,C=h,T=w;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Vertical layout requires `),c(`i`,null,`StepItem`),l(` as a wrapper of `),c(`i`,null,`Step`),l(` and `),c(`i`,null,`StepPanel`),l(` components.`)],-1)]]),_:1},16),c(`div`,Ce,[d(C,{value:`1`},{default:n(()=>[d(S,{value:`1`},{default:n(()=>[d(_,null,{default:n(()=>[...i[1]||=[l(`Header I`,-1)]]),_:1}),d(x,null,{default:n(({activateCallback:e})=>[i[2]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),c(`div`,we,[d(y,{label:`Next`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1}),d(S,{value:`2`},{default:n(()=>[d(_,null,{default:n(()=>[...i[3]||=[l(`Header II`,-1)]]),_:1}),d(x,null,{default:n(({activateCallback:e})=>[i[4]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),c(`div`,Te,[d(y,{label:`Back`,severity:`secondary`,onClick:t=>e(`1`)},null,8,[`onClick`]),d(y,{label:`Next`,onClick:t=>e(`3`)},null,8,[`onClick`])])]),_:1})]),_:1}),d(S,{value:`3`},{default:n(()=>[d(_,null,{default:n(()=>[...i[5]||=[l(`Header III`,-1)]]),_:1}),d(x,null,{default:n(({activateCallback:e})=>[i[6]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),c(`div`,Ee,[d(y,{label:`Back`,severity:`secondary`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1})]),d(T,{code:p.code},null,8,[`code`])],64)}var Oe=_(Se,[[`render`,De]]),ke={data(){return{docs:[{data:D(`Stepper`),key:`Stepper`},{data:D(`StepList`),key:`StepList`},{data:D(`Step`),key:`Step`},{data:D(`StepPanels`),key:`StepPanels`},{data:D(`StepPanel`),key:`StepPanel`}]}}},Ae={class:`flex pt-6 justify-end`},je={class:`flex pt-6 justify-between`},Me={class:`pt-6`};function Ne(e,t,a,o,s,u){let f=A,p=M,m=v,g=N,_=P,y=h,b=O;return r(),i(b,{docs:s.docs},{default:n(()=>[d(y,{value:`1`,class:`basis-[50rem]`,linear:``},{default:n(()=>[d(p,{style:{overflowX:`unset`}},{default:n(()=>[d(f,{value:`1`},{default:n(()=>[...t[0]||=[l(`Header I`,-1)]]),_:1}),d(f,{value:`2`},{default:n(()=>[...t[1]||=[l(`Header II`,-1)]]),_:1}),d(f,{value:`3`},{default:n(()=>[...t[2]||=[l(`Header III`,-1)]]),_:1})]),_:1}),d(_,null,{default:n(()=>[d(g,{value:`1`},{default:n(()=>[t[3]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),c(`div`,Ae,[d(m,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`})])]),_:1}),d(g,{value:`2`},{default:n(()=>[t[4]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),c(`div`,je,[d(m,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`}),d(m,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`})])]),_:1}),d(g,{value:`3`},{default:n(()=>[t[5]||=c(`div`,{class:`flex flex-col h-48`},[c(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),c(`div`,Me,[d(m,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`})])]),_:1})]),_:1})]),_:1})]),_:1},8,[`docs`])}var Pe=_(ke,[[`render`,Ne]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Pe},{id:`pt.doc.stepper`,label:`Stepper PT Options`,component:S,data:D(`Stepper`)},{id:`pt.doc.steplist`,label:`StepList PT Options`,component:S,data:D(`StepList`)},{id:`pt.doc.steppanels`,label:`StepPanels PT Options`,component:S,data:D(`StepPanels`)},{id:`pt.doc.stepitem`,label:`StepItem PT Options`,component:S,data:D(`StepItem`)},{id:`pt.doc.step`,label:`Step PT Options`,component:S,data:D(`Step`)},{id:`pt.doc.steppanel`,label:`StepPanel PT Options`,component:S,data:D(`StepPanel`)}]}}},Fe={class:`doc-main`};function Ie(e,t,n,i,a,l){let u=y,f=x;return r(),o(s,null,[c(`div`,Fe,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Stepper Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var Le=_($,[[`render`,Ie]]),Re={};function ze(e,a){let o=b;return r(),i(o,t(u(e.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Be=_(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`Stepper CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`Stepper`)},{id:`theming.classes`,label:`StepList CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`StepList`)},{id:`theming.classes`,label:`StepPanels CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`StepPanels`)},{id:`theming.classes`,label:`StepItem CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`StepItem`)},{id:`theming.classes`,label:`Step CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`Step`)},{id:`theming.classes`,label:`StepPanel CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`StepPanel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:E(`Stepper`)},{id:`theming.preset`,label:`Built-in Presets`,component:k,data:`stepper`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Be}]}]}}},He={class:`doc-main`};function Ue(e,t,n,i,a,l){let u=y,f=x;return r(),o(s,null,[c(`div`,He,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Stepper Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var We=_(Ve,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`import`,label:`Import`,component:G},{id:`horizontal`,label:`Horizontal`,component:H},{id:`vertical`,label:`Vertical`,component:Oe},{id:`linear`,label:`Linear`,component:Q},{id:`stepsonly`,label:`Steps Only`,component:xe},{id:`template`,label:`Template`,component:_e},{id:`accessibility`,label:`Accessibility`,component:L}],ptComponent:Le,themingDoc:We}}};function Ke(e,t,n,a,o,s){let c=C;return r(),i(c,{title:`Vue Stepper Component`,header:`Stepper`,description:`The Stepper component displays a wizard-like workflow by guiding users through the multi-step progression.`,componentDocs:o.docs,themingDocs:o.themingDoc,ptTabComponent:o.ptComponent,apiDocs:[`Stepper`,`StepList`,`StepPanels`,`StepItem`,`Step`,`StepPanel`]},null,8,[`componentDocs`,`themingDocs`,`ptTabComponent`])}var qe=_(Ge,[[`render`,Ke]]);export{qe as default};