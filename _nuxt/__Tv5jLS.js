//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,nr as d,t as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./CbXEkmOQ.js";import{t as v}from"./CdtOfzRh.js";import{t as y}from"./Cx-64u34.js";import{t as b}from"./CdP3nOQM.js";import{t as x}from"./B0WT3WZY.js";import{t as S}from"./DOkw7HVA.js";import{t as C}from"./1ejQiEYW.js";import{t as w}from"./CedwN2Mo.js";import{t as ee}from"./DzvJqBgf.js";import{t as T}from"./CbTrwRh7.js";import{t as E}from"./3v1pvj9d.js";import{r as D,t as O}from"./CX0eGGVu.js";import{n as k,r as te,t as A}from"./BVho7Rb6.js";import{t as j}from"./DPxNq1LU.js";import{t as M}from"./D16u7m1l.js";var N={};function P(e,t){return u(),o(h,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(` Stepper container is defined with the `),n(`i`,null,`tablist`),r(` role, as any attribute is passed to the container element `),n(`i`,null,`aria-labelledby`),r(` can be optionally used to specify an element to describe the Stepper. Each stepper header has a `),n(`i`,null,`tab`),r(` role and `),n(`i`,null,`aria-controls`),r(` to refer to the corresponding stepper content element. The content element of each stepper has `),n(`i`,null,`tabpanel`),r(` role, an id to match the `),n(`i`,null,`aria-controls`),r(` of the header and `),n(`i`,null,`aria-labelledby`),r(` reference to the header as the accessible name. `)],-1),n(`h3`,null,`Tab Header Keyboard Support`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus through the header.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Activates the focused stepper header.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Activates the focused stepper header.`)])])])],-1)]]),_:1},16)}var F=c(N,[[`render`,P]]),I={data(){return{code:{basic:`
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
`}}}},L={class:`card flex justify-center`},R={class:`flex pt-6 justify-end`},z={class:`flex pt-6 justify-between`},B={class:`pt-6`};function V(e,o,c,d,m,g){return u(),t(a,null,[s(h,l(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(`Stepper consists of a combination of `),n(`i`,null,`StepList`),r(`, `),n(`i`,null,`Step`),r(`, `),n(`i`,null,`StepPanels`),r(` and `),n(`i`,null,`StepPanel`),r(` components. The `),n(`i`,null,`value`),r(` property is essential for associating Step and StepPanel with each other.`)],-1)]]),_:1},16),n(`div`,L,[s(_,{value:`1`,class:`basis-[50rem]`},{default:p(()=>[s(v,null,{default:p(()=>[s(y,{value:`1`},{default:p(()=>[...o[1]||=[r(`Header I`,-1)]]),_:1}),s(y,{value:`2`},{default:p(()=>[...o[2]||=[r(`Header II`,-1)]]),_:1}),s(y,{value:`3`},{default:p(()=>[...o[3]||=[r(`Header III`,-1)]]),_:1})]),_:1}),s(b,null,{default:p(()=>[s(x,{value:`1`},{default:p(({activateCallback:e})=>[o[4]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),n(`div`,R,[s(f,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1}),s(x,{value:`2`},{default:p(({activateCallback:e})=>[o[5]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),n(`div`,z,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`1`)},null,8,[`onClick`]),s(f,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(`3`)},null,8,[`onClick`])])]),_:1}),s(x,{value:`3`},{default:p(({activateCallback:e})=>[o[6]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),n(`div`,B,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1})]),s(S,{code:m.code},null,8,[`code`])],64)}var H=c(I,[[`render`,V]]),U={data(){return{code:{basic:`
import Stepper from '@wawjs/vue-prime/stepper';
import StepList from '@wawjs/vue-prime/steplist';
import StepPanels from '@wawjs/vue-prime/steppanels';
import StepItem from '@wawjs/vue-prime/stepitem';
import Step from '@wawjs/vue-prime/step';
import StepPanel from '@wawjs/vue-prime/steppanel';
`}}}};function W(e,n,r,o,c,d){return u(),t(a,null,[s(h,l(i(e.$attrs)),null,16),s(S,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var G=c(U,[[`render`,W]]),K={data(){return{code:{basic:`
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
`}}}},q={class:`card flex justify-center`},J={class:`flex pt-6 justify-end`},Y={class:`flex pt-6 justify-between`},X={class:`pt-6`};function Z(e,o,c,d,m,g){return u(),t(a,null,[s(h,l(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(`When `),n(`i`,null,`linear`),r(` property is present, current step must be completed in order to move to the next step.`)],-1)]]),_:1},16),n(`div`,q,[s(_,{value:`1`,linear:``,class:`basis-[50rem]`},{default:p(()=>[s(v,null,{default:p(()=>[s(y,{value:`1`},{default:p(()=>[...o[1]||=[r(`Header I`,-1)]]),_:1}),s(y,{value:`2`},{default:p(()=>[...o[2]||=[r(`Header II`,-1)]]),_:1}),s(y,{value:`3`},{default:p(()=>[...o[3]||=[r(`Header III`,-1)]]),_:1})]),_:1}),s(b,null,{default:p(()=>[s(x,{value:`1`},{default:p(({activateCallback:e})=>[o[4]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),n(`div`,J,[s(f,{label:`Next`,icon:`pi pi-arrow-right`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1}),s(x,{value:`2`},{default:p(({activateCallback:e})=>[o[5]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),n(`div`,Y,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`1`)},null,8,[`onClick`]),s(f,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(`3`)},null,8,[`onClick`])])]),_:1}),s(x,{value:`3`},{default:p(({activateCallback:e})=>[o[6]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),n(`div`,X,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1})]),s(S,{code:m.code},null,8,[`code`])],64)}var Q=c(K,[[`render`,Z]]),ne={data(){return{activeStep:1,name:null,email:null,password:null,option1:!1,option2:!1,option3:!1,option4:!1,option5:!1,option6:!1,option7:!1,option8:!1,option9:!1,option10:!1,code:{basic:`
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
`}}}},re={class:`card flex justify-center`},ie=[`onClick`],ae=[`onClick`],oe=[`onClick`],se={class:`flex flex-col gap-2 mx-auto`,style:{"min-height":`16rem`,"max-width":`20rem`}},ce={class:`field`},le={class:`field`},ue={class:`field`},de={class:`flex pt-6 justify-end`},fe={class:`flex flex-col gap-2 mx-auto`,style:{"min-height":`16rem`,"max-width":`24rem`}},pe={class:`flex flex-wrap justify-center gap-4`},me={class:`flex pt-6 justify-between`},he={class:`flex pt-6 justify-start`};function ge(o,c,m,g,E,D){return u(),t(a,null,[s(h,l(i(o.$attrs)),{default:p(()=>[...c[14]||=[n(`p`,null,[r(` Custom content for a step is defined with the default slot. The optional `),n(`i`,null,`as`),r(` property controls the default container element of a step, for example setting it to a `),n(`i`,null,`button`),r(` renders a button for the header instead of a div. The `),n(`i`,null,`asChild`),r(` option enables the headless mode for further customization by passing callbacks and properties to implement your own step. `)],-1)]]),_:1},16),n(`div`,re,[s(_,{value:E.activeStep,"onUpdate:value":c[13]||=e=>E.activeStep=e,class:`basis-[40rem]`},{default:p(()=>[s(v,null,{default:p(()=>[s(y,{asChild:``,value:1},{default:p(({activateCallback:t,value:r,a11yAttrs:i})=>[n(`div`,d({class:`flex flex-row flex-auto gap-2`},i.root),[n(`button`,d({class:`bg-transparent border-0 inline-flex flex-col gap-2`,onClick:t},i.header),[n(`span`,{class:e([`rounded-full border-2 w-12 h-12 inline-flex items-center justify-center`,{"bg-primary text-primary-contrast border-primary":r<=E.activeStep,"border-surface-200 dark:border-surface-700":r>E.activeStep}])},[...c[15]||=[n(`i`,{class:`pi pi-user`},null,-1)]],2)],16,ie),s(C)],16)]),_:1}),s(y,{asChild:``,value:2},{default:p(({activateCallback:t,value:r,a11yAttrs:i})=>[n(`div`,d({class:`flex flex-row flex-auto gap-2 pl-2`},i.root),[n(`button`,d({class:`bg-transparent border-0 inline-flex flex-col gap-2`,onClick:t},i.header),[n(`span`,{class:e([`rounded-full border-2 w-12 h-12 inline-flex items-center justify-center`,{"bg-primary text-primary-contrast border-primary":r<=E.activeStep,"border-surface-200 dark:border-surface-700":r>E.activeStep}])},[...c[16]||=[n(`i`,{class:`pi pi-star`},null,-1)]],2)],16,ae),s(C)],16)]),_:1}),s(y,{asChild:``,value:3},{default:p(({activateCallback:t,value:r,a11yAttrs:i})=>[n(`div`,d({class:`flex flex-row pl-2`},i.root),[n(`button`,d({class:`bg-transparent border-0 inline-flex flex-col gap-2`,onClick:t},i.header),[n(`span`,{class:e([`rounded-full border-2 w-12 h-12 inline-flex items-center justify-center`,{"bg-primary text-primary-contrast border-primary":r<=E.activeStep,"border-surface-200 dark:border-surface-700":r>E.activeStep}])},[...c[17]||=[n(`i`,{class:`pi pi-id-card`},null,-1)]],2)],16,oe)],16)]),_:1})]),_:1}),s(b,null,{default:p(()=>[s(x,{value:1},{default:p(({activateCallback:e})=>[n(`div`,se,[c[18]||=n(`div`,{class:`text-center mt-4 mb-4 text-xl font-semibold`},`Create your account`,-1),n(`div`,ce,[s(w,{id:`input`,modelValue:E.name,"onUpdate:modelValue":c[0]||=e=>E.name=e,type:`text`,placeholder:`Name`,fluid:``},null,8,[`modelValue`])]),n(`div`,le,[s(w,{id:`email`,modelValue:E.email,"onUpdate:modelValue":c[1]||=e=>E.email=e,type:`email`,placeholder:`Email`,fluid:``},null,8,[`modelValue`])]),n(`div`,ue,[s(ee,{modelValue:E.password,"onUpdate:modelValue":c[2]||=e=>E.password=e,placeholder:`Password`,fluid:``},null,8,[`modelValue`])])]),n(`div`,de,[s(f,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(2)},null,8,[`onClick`])])]),_:1}),s(x,{value:2},{default:p(({activateCallback:e})=>[n(`div`,fe,[c[19]||=n(`div`,{class:`text-center mt-4 mb-4 text-xl font-semibold`},`Choose your interests`,-1),n(`div`,pe,[s(T,{modelValue:E.option1,"onUpdate:modelValue":c[3]||=e=>E.option1=e,onLabel:`Nature`,offLabel:`Nature`},null,8,[`modelValue`]),s(T,{modelValue:E.option2,"onUpdate:modelValue":c[4]||=e=>E.option2=e,onLabel:`Art`,offLabel:`Art`},null,8,[`modelValue`]),s(T,{modelValue:E.option3,"onUpdate:modelValue":c[5]||=e=>E.option3=e,onLabel:`Music`,offLabel:`Music`},null,8,[`modelValue`]),s(T,{modelValue:E.option4,"onUpdate:modelValue":c[6]||=e=>E.option4=e,onLabel:`Design`,offLabel:`Design`},null,8,[`modelValue`]),s(T,{modelValue:E.option5,"onUpdate:modelValue":c[7]||=e=>E.option5=e,onLabel:`Photography`,offLabel:`Photography`},null,8,[`modelValue`]),s(T,{modelValue:E.option6,"onUpdate:modelValue":c[8]||=e=>E.option6=e,onLabel:`Movies`,offLabel:`Movies`},null,8,[`modelValue`]),s(T,{modelValue:E.option7,"onUpdate:modelValue":c[9]||=e=>E.option7=e,onLabel:`Sports`,offLabel:`Sports`},null,8,[`modelValue`]),s(T,{modelValue:E.option8,"onUpdate:modelValue":c[10]||=e=>E.option8=e,onLabel:`Gaming`,offLabel:`Gaming`},null,8,[`modelValue`]),s(T,{modelValue:E.option9,"onUpdate:modelValue":c[11]||=e=>E.option9=e,onLabel:`Traveling`,offLabel:`Traveling`},null,8,[`modelValue`]),s(T,{modelValue:E.option10,"onUpdate:modelValue":c[12]||=e=>E.option10=e,onLabel:`Dancing`,offLabel:`Dancing`},null,8,[`modelValue`])])]),n(`div`,me,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(1)},null,8,[`onClick`]),s(f,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`,onClick:t=>e(3)},null,8,[`onClick`])])]),_:1}),s(x,{value:3},{default:p(({activateCallback:e})=>[c[20]||=n(`div`,{class:`flex flex-col gap-2 mx-auto`,style:{"min-height":`16rem`,"max-width":`24rem`}},[n(`div`,{class:`text-center mt-4 mb-4 text-xl font-semibold`},`Account created successfully`),n(`div`,{class:`flex justify-center`},[n(`img`,{alt:`logo`,src:`https://primefaces.org/cdn/primevue/images/stepper/content.svg`})])],-1),n(`div`,he,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`,onClick:t=>e(2)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1},8,[`value`])]),s(S,{code:E.code},null,8,[`code`])],64)}var _e=c(ne,[[`render`,ge]]),ve={data(){return{code:{basic:`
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
`}}}},ye={class:`card flex justify-center`};function be(e,o,c,d,f,m){return u(),t(a,null,[s(h,l(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(`Use Stepper with a `),n(`i`,null,`StepList`),r(` only for custom requirements where a progress indicator is needed.`)],-1)]]),_:1},16),n(`div`,ye,[s(_,{value:`1`,class:`basis-[50rem]`},{default:p(()=>[s(v,null,{default:p(()=>[s(y,{value:`1`},{default:p(()=>[...o[1]||=[r(`Design`,-1)]]),_:1}),s(y,{value:`2`},{default:p(()=>[...o[2]||=[r(`Development`,-1)]]),_:1}),s(y,{value:`3`},{default:p(()=>[...o[3]||=[r(`QA`,-1)]]),_:1})]),_:1})]),_:1})]),s(S,{code:f.code},null,8,[`code`])],64)}var xe=c(ve,[[`render`,be]]),Se={data(){return{code:{basic:`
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
`}}}},Ce={class:`card`},we={class:`py-6`},Te={class:`flex py-6 gap-2`},Ee={class:`py-6`};function De(e,o,c,d,m,g){return u(),t(a,null,[s(h,l(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(`Vertical layout requires `),n(`i`,null,`StepItem`),r(` as a wrapper of `),n(`i`,null,`Step`),r(` and `),n(`i`,null,`StepPanel`),r(` components.`)],-1)]]),_:1},16),n(`div`,Ce,[s(_,{value:`1`},{default:p(()=>[s(E,{value:`1`},{default:p(()=>[s(y,null,{default:p(()=>[...o[1]||=[r(`Header I`,-1)]]),_:1}),s(x,null,{default:p(({activateCallback:e})=>[o[2]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),n(`div`,we,[s(f,{label:`Next`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1}),s(E,{value:`2`},{default:p(()=>[s(y,null,{default:p(()=>[...o[3]||=[r(`Header II`,-1)]]),_:1}),s(x,null,{default:p(({activateCallback:e})=>[o[4]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),n(`div`,Te,[s(f,{label:`Back`,severity:`secondary`,onClick:t=>e(`1`)},null,8,[`onClick`]),s(f,{label:`Next`,onClick:t=>e(`3`)},null,8,[`onClick`])])]),_:1})]),_:1}),s(E,{value:`3`},{default:p(()=>[s(y,null,{default:p(()=>[...o[5]||=[r(`Header III`,-1)]]),_:1}),s(x,null,{default:p(({activateCallback:e})=>[o[6]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),n(`div`,Ee,[s(f,{label:`Back`,severity:`secondary`,onClick:t=>e(`2`)},null,8,[`onClick`])])]),_:1})]),_:1})]),_:1})]),s(S,{code:m.code},null,8,[`code`])],64)}var Oe=c(Se,[[`render`,De]]),ke={data(){return{docs:[{data:A(`Stepper`),key:`Stepper`},{data:A(`StepList`),key:`StepList`},{data:A(`Step`),key:`Step`},{data:A(`StepPanels`),key:`StepPanels`},{data:A(`StepPanel`),key:`StepPanel`}]}}},Ae={class:`flex pt-6 justify-end`},je={class:`flex pt-6 justify-between`},Me={class:`pt-6`};function Ne(e,t,i,a,c,l){return u(),o(j,{docs:c.docs},{default:p(()=>[s(_,{value:`1`,class:`basis-[50rem]`,linear:``},{default:p(()=>[s(v,{style:{overflowX:`unset`}},{default:p(()=>[s(y,{value:`1`},{default:p(()=>[...t[0]||=[r(`Header I`,-1)]]),_:1}),s(y,{value:`2`},{default:p(()=>[...t[1]||=[r(`Header II`,-1)]]),_:1}),s(y,{value:`3`},{default:p(()=>[...t[2]||=[r(`Header III`,-1)]]),_:1})]),_:1}),s(b,null,{default:p(()=>[s(x,{value:`1`},{default:p(()=>[t[3]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content I`)],-1),n(`div`,Ae,[s(f,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`})])]),_:1}),s(x,{value:`2`},{default:p(()=>[t[4]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content II`)],-1),n(`div`,je,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`}),s(f,{label:`Next`,icon:`pi pi-arrow-right`,iconPos:`right`})])]),_:1}),s(x,{value:`3`},{default:p(()=>[t[5]||=n(`div`,{class:`flex flex-col h-48`},[n(`div`,{class:`border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium`},`Content III`)],-1),n(`div`,Me,[s(f,{label:`Back`,severity:`secondary`,icon:`pi pi-arrow-left`})])]),_:1})]),_:1})]),_:1})]),_:1},8,[`docs`])}var Pe=c(ke,[[`render`,Ne]]),$={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Pe},{id:`pt.doc.stepper`,label:`Stepper PT Options`,component:D,data:A(`Stepper`)},{id:`pt.doc.steplist`,label:`StepList PT Options`,component:D,data:A(`StepList`)},{id:`pt.doc.steppanels`,label:`StepPanels PT Options`,component:D,data:A(`StepPanels`)},{id:`pt.doc.stepitem`,label:`StepItem PT Options`,component:D,data:A(`StepItem`)},{id:`pt.doc.step`,label:`Step PT Options`,component:D,data:A(`Step`)},{id:`pt.doc.steppanel`,label:`StepPanel PT Options`,component:D,data:A(`StepPanel`)}]}}},Fe={class:`doc-main`};function Ie(e,r,i,o,c,l){return u(),t(a,null,[n(`div`,Fe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Stepper Pass Through`)],-1),s(m,{docs:c.docs},null,8,[`docs`])]),s(g,{docs:c.docs},null,8,[`docs`])],64)}var Le=c($,[[`render`,Ie]]),Re={};function ze(e,t){return u(),o(h,l(i(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Be=c(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`Stepper CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`Stepper`)},{id:`theming.classes`,label:`StepList CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`StepList`)},{id:`theming.classes`,label:`StepPanels CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`StepPanels`)},{id:`theming.classes`,label:`StepItem CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`StepItem`)},{id:`theming.classes`,label:`Step CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`Step`)},{id:`theming.classes`,label:`StepPanel CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:k(`StepPanel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:te(`Stepper`)},{id:`theming.preset`,label:`Built-in Presets`,component:M,data:`stepper`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Be}]}]}}},He={class:`doc-main`};function Ue(e,r,i,o,c,l){return u(),t(a,null,[n(`div`,He,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Stepper Theming`)],-1),s(m,{docs:c.docs},null,8,[`docs`])]),s(g,{docs:c.docs},null,8,[`docs`])],64)}var We=c(Ve,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`import`,label:`Import`,component:G},{id:`horizontal`,label:`Horizontal`,component:H},{id:`vertical`,label:`Vertical`,component:Oe},{id:`linear`,label:`Linear`,component:Q},{id:`stepsonly`,label:`Steps Only`,component:xe},{id:`template`,label:`Template`,component:_e},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:Le,themingDoc:We}}};function Ke(e,t,n,r,i,a){return u(),o(O,{title:`Vue Stepper Component`,header:`Stepper`,description:`The Stepper component displays a wizard-like workflow by guiding users through the multi-step progression.`,componentDocs:i.docs,themingDocs:i.themingDoc,ptTabComponent:i.ptComponent,apiDocs:[`Stepper`,`StepList`,`StepPanels`,`StepItem`,`Step`,`StepPanel`]},null,8,[`componentDocs`,`themingDocs`,`ptTabComponent`])}var qe=c(Ge,[[`render`,Ke]]);export{qe as default};