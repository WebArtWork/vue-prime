//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,br as c,jr as l,lr as u,nr as d,t as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./CGZUWGkM.js";import{t as v}from"./CedwN2Mo.js";import{t as y}from"./DOkw7HVA.js";import{r as b,t as ee}from"./CX0eGGVu.js";import{n as x,r as S,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={};function D(e,r){return u(),a(h,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(`Tooltip component uses `),t(`i`,null,`tooltip`),n(` role and when it becomes visible the generated id of the tooltip is defined as the `),t(`i`,null,`aria-describedby`),n(` of the target.`)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`escape`)]),t(`td`,null,`Closes the tooltip when focus is on the target.`)])])])],-1)]]),_:1},16)}var O=s(E,[[`render`,D]]),k={data(){return{code:{basic:`
<InputText v-tooltip.bottom="{ value: 'Enter your username', autoHide: false }" type="text" placeholder="autoHide: false" />
<InputText v-tooltip.bottom="'Enter your username'" type="text" placeholder="autoHide: true" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <InputText v-tooltip.bottom="{ value: 'Enter your username', autoHide: false }" type="text" placeholder="autoHide: false" />
        <InputText v-tooltip.bottom="'Enter your username'" type="text" placeholder="autoHide: true" />
    </div>
</template>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <InputText v-tooltip.bottom="{ value: 'Enter your username', autoHide: false }" type="text" placeholder="autoHide: false" />
        <InputText v-tooltip.bottom="'Enter your username'" type="text" placeholder="autoHide: true" />
    </div>
</template>
`}}}},A={class:`card flex flex-wrap justify-center gap-2`};function j(a,s,d,f,m,g){let b=_;return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,[n(`Tooltip gets hidden when mouse leaves the target element by default, set `),t(`i`,null,`autoHide`),n(` to false to customize this behavior so that tooltip stays open when the cursor is on the tooltip.`)],-1)]]),_:1},16),t(`div`,A,[c(o(v,{type:`text`,placeholder:`autoHide: false`},null,512),[[b,{value:`Enter your username`,autoHide:!1},void 0,{bottom:!0}]]),c(o(v,{type:`text`,placeholder:`autoHide: true`},null,512),[[b,`Enter your username`,void 0,{bottom:!0}]])]),o(y,{code:m.code},null,8,[`code`])],64)}var M=s(k,[[`render`,j]]),N={data(){return{code:{basic:`
<Button
    v-tooltip.bottom="{
        value: 'PrimeVue Rocks',
        pt: {
            arrow: {
                style: {
                    borderBottomColor: 'var(--p-primary-color)'
                }
            },
            text: '!bg-primary !text-primary-contrast !font-medium'
        }
    }"
    label="Button"
/>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center">
        <Button
            v-tooltip.bottom="{
                value: 'PrimeVue Rocks',
                pt: {
                    arrow: {
                        style: {
                            borderBottomColor: 'var(--p-primary-color)'
                        }
                    },
                    text: '!bg-primary !text-primary-contrast !font-medium'
                }
            }"
            severity="secondary"
            label="Button"
        />
    </div>
</template>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center">
        <Button
            v-tooltip.bottom="{
                value: 'PrimeVue Rocks',
                pt: {
                    arrow: {
                        style: {
                            borderBottomColor: 'var(--p-primary-color)'
                        }
                    },
                    text: '!bg-primary !text-primary-contrast !font-medium'
                }
            }"
            severity="secondary"
            label="Button"
        />
    </div>
</template>
`}}}},P={class:`card flex flex-wrap justify-center`};function F(n,a,s,d,m,g){let v=_;return u(),e(i,null,[o(h,l(r(n.$attrs)),{default:p(()=>[...a[0]||=[t(`p`,null,`A tooltip sample with a custom style and content.`,-1)]]),_:1},16),t(`div`,P,[c(o(f,{severity:`secondary`,label:`Button`},null,512),[[v,{value:`PrimeVue Rocks`,pt:{arrow:{style:{borderBottomColor:`var(--p-primary-color)`}},text:`!bg-primary !text-primary-contrast !font-medium`}},void 0,{bottom:!0}]])]),o(y,{code:m.code},null,8,[`code`])],64)}var I=s(N,[[`render`,F]]),L={data(){return{code:{basic:`
<Button v-tooltip="{ value: 'Confirm to proceed', showDelay: 1000, hideDelay: 300 }" label="Save" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center">
        <Button v-tooltip="{ value: 'Confirm to proceed', showDelay: 1000, hideDelay: 300 }" label="Save" />
    </div>
</template>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center">
        <Button v-tooltip="{ value: 'Confirm to proceed', showDelay: 1000, hideDelay: 300 }" label="Save" />
    </div>
</template>
`}}}},R={class:`card flex flex-wrap justify-center`};function z(a,s,d,m,g,v){let b=_;return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,[n(`Delays to the enter and leave events are defined with `),t(`i`,null,`showDelay`),n(` and `),t(`i`,null,`hideDelay`),n(` options respectively.`)],-1)]]),_:1},16),t(`div`,R,[c(o(f,{label:`Save`},null,512),[[b,{value:`Confirm to proceed`,showDelay:1e3,hideDelay:300}]])]),o(y,{code:g.code},null,8,[`code`])],64)}var B=s(L,[[`render`,z]]),V={data(){return{code:{basic:`
<InputText v-tooltip.focus.top="'Enter your username'" type="text" placeholder="Focus" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center">
        <InputText v-tooltip.focus.top="'Enter your username'" type="text" placeholder="Focus" />
    </div>
</template>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center">
        <InputText v-tooltip.focus.top="'Enter your username'" type="text" placeholder="Focus" />
    </div>
</template>
`}}}},H={class:`card flex flex-wrap justify-center gap-2`};function U(n,a,s,d,f,m){let g=_;return u(),e(i,null,[o(h,l(r(n.$attrs)),{default:p(()=>[...a[0]||=[t(`p`,null,`Event to display the tooltip is defined as a modifier, default event is hover.`,-1)]]),_:1},16),t(`div`,H,[c(o(v,{type:`text`,placeholder:`Focus`},null,512),[[g,`Enter your username`,void 0,{focus:!0,top:!0}]])]),o(y,{code:f.code},null,8,[`code`])],64)}var W=s(V,[[`render`,U]]),te={data(){return{code:{basic:`
import Tooltip from '@wawjs/vue-prime/tooltip';

app.directive('tooltip', Tooltip);
`}}}};function G(t,n,a,s,c,d){return u(),e(i,null,[o(h,l(r(t.$attrs)),null,16),o(y,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var K=s(te,[[`render`,G]]),q={data(){return{code:{basic:`
<InputText v-tooltip="'Enter your username'" type="text" placeholder="Right" />
<InputText v-tooltip.top="'Enter your username'" type="text" placeholder="Top" />
<InputText v-tooltip.bottom="'Enter your username'" type="text" placeholder="Bottom" />
<InputText v-tooltip.left="'Enter your username'" type="text" placeholder="Left" />
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <InputText v-tooltip="'Enter your username'" type="text" placeholder="Right" />
        <InputText v-tooltip.top="'Enter your username'" type="text" placeholder="Top" />
        <InputText v-tooltip.bottom="'Enter your username'" type="text" placeholder="Bottom" />
        <InputText v-tooltip.left="'Enter your username'" type="text" placeholder="Left" />
    </div>
</template>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <InputText v-tooltip="'Enter your username'" type="text" placeholder="Right" />
        <InputText v-tooltip.top="'Enter your username'" type="text" placeholder="Top" />
        <InputText v-tooltip.bottom="'Enter your username'" type="text" placeholder="Bottom" />
        <InputText v-tooltip.left="'Enter your username'" type="text" placeholder="Left" />
    </div>
</template>
`}}}},J={class:`card flex flex-wrap justify-center gap-2`};function Y(a,s,d,f,m,g){let b=_;return u(),e(i,null,[o(h,l(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,[n(`There are four choices to position the tooltip, default value is `),t(`i`,null,`right`),n(` and alternatives are `),t(`i`,null,`top`),n(`, `),t(`i`,null,`bottom`),n(`, `),t(`i`,null,`left`),n(`.`)],-1)]]),_:1},16),t(`div`,J,[c(o(v,{type:`text`,placeholder:`Right`},null,512),[[b,`Enter your username`]]),c(o(v,{type:`text`,placeholder:`Top`},null,512),[[b,`Enter your username`,void 0,{top:!0}]]),c(o(v,{type:`text`,placeholder:`Bottom`},null,512),[[b,`Enter your username`,void 0,{bottom:!0}]]),c(o(v,{type:`text`,placeholder:`Left`},null,512),[[b,`Enter your username`,void 0,{left:!0}]])]),o(y,{code:m.code},null,8,[`code`])],64)}var X=s(q,[[`render`,Y]]),Z={data(){return{docs:[{data:C(`Tooltip`),key:`Tooltip`}]}}};function Q(e,t,n,r,i,s){let l=_;return u(),a(w,{docs:i.docs},{default:p(()=>[c(o(f,{severity:`secondary`,label:`Tooltip`},null,512),[[l,{value:`Confirm to proceed`,hideDelay:3e5}]])]),_:1},8,[`docs`])}var ne=s(Z,[[`render`,Q]]),re={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ne},{id:`pt.doc.tooltip`,label:`Tooltip PT Options`,component:b,data:C(`Tooltip`)}]}}},ie={class:`doc-main`};function ae(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,ie,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Tooltip Pass Through`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var oe=s(re,[[`render`,ae]]),$={};function se(e,i){return u(),a(h,l(r(e.$attrs)),{default:p(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ce=s($,[[`render`,se]]),le={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:x(`Tooltip`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:S(`Tooltip`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`tooltip`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ce}]}]}}},ue={class:`doc-main`};function de(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,ue,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Tooltip Theming`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var fe=s(le,[[`render`,de]]),pe={data(){return{docs:[{id:`import`,label:`Import`,component:K},{id:`position`,label:`Position`,component:X},{id:`event`,label:`Event`,component:W},{id:`autohide`,label:`Auto Hide`,component:M},{id:`delay`,label:`Delay`,component:B},{id:`custom`,label:`Custom`,component:I},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:oe,themingDoc:fe}}};function me(e,t,n,r,i,o){return u(),a(ee,{title:`Vue Tooltip Directive`,header:`Tooltip`,description:`Tooltip directive provides advisory information for a component.`,componentDocs:i.docs,apiDocs:[`Tooltip`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var he=s(pe,[[`render`,me]]);export{he as default};