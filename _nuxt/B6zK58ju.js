import{$ as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./Bu2I9Izl.js";import{t as p}from"./B3y-1iNV.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={};function D(e,t){let o=_;return r(),i(o,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[...t[0]||=[c(`h3`,null,`Screen Reader`,-1),c(`p`,null,[l(`Tooltip component uses `),c(`i`,null,`tooltip`),l(` role and when it becomes visible the generated id of the tooltip is defined as the `),c(`i`,null,`aria-describedby`),l(` of the target.`)],-1),c(`h3`,null,`Keyboard Support`,-1),c(`div`,{class:`doc-tablewrapper`},[c(`table`,{class:`doc-table`},[c(`thead`,null,[c(`tr`,null,[c(`th`,null,`Key`),c(`th`,null,`Function`)])]),c(`tbody`,null,[c(`tr`,null,[c(`td`,null,[c(`i`,null,`escape`)]),c(`td`,null,`Closes the tooltip when focus is on the target.`)])])])],-1)]]),_:1},16)}var O=m(E,[[`render`,D]]),k={data(){return{code:{basic:`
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
`}}}},A={class:`card flex flex-wrap justify-center gap-2`};function j(i,a,m,h,g,v){let y=_,b=f,S=x,C=p;return r(),o(s,null,[d(y,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`Tooltip gets hidden when mouse leaves the target element by default, set `),c(`i`,null,`autoHide`),l(` to false to customize this behavior so that tooltip stays open when the cursor is on the tooltip.`)],-1)]]),_:1},16),c(`div`,A,[e(d(b,{type:`text`,placeholder:`autoHide: false`},null,512),[[C,{value:`Enter your username`,autoHide:!1},void 0,{bottom:!0}]]),e(d(b,{type:`text`,placeholder:`autoHide: true`},null,512),[[C,`Enter your username`,void 0,{bottom:!0}]])]),d(S,{code:g.code},null,8,[`code`])],64)}var M=m(k,[[`render`,j]]),N={data(){return{code:{basic:`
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
`}}}},P={class:`card flex flex-wrap justify-center`};function F(i,a,l,f,m,g){let v=_,y=h,b=x,S=p;return r(),o(s,null,[d(v,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,`A tooltip sample with a custom style and content.`,-1)]]),_:1},16),c(`div`,P,[e(d(y,{severity:`secondary`,label:`Button`},null,512),[[S,{value:`PrimeVue Rocks`,pt:{arrow:{style:{borderBottomColor:`var(--p-primary-color)`}},text:`!bg-primary !text-primary-contrast !font-medium`}},void 0,{bottom:!0}]])]),d(b,{code:m.code},null,8,[`code`])],64)}var I=m(N,[[`render`,F]]),L={data(){return{code:{basic:`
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
`}}}},R={class:`card flex flex-wrap justify-center`};function z(i,a,f,m,g,v){let y=_,b=h,S=x,C=p;return r(),o(s,null,[d(y,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`Delays to the enter and leave events are defined with `),c(`i`,null,`showDelay`),l(` and `),c(`i`,null,`hideDelay`),l(` options respectively.`)],-1)]]),_:1},16),c(`div`,R,[e(d(b,{label:`Save`},null,512),[[C,{value:`Confirm to proceed`,showDelay:1e3,hideDelay:300}]])]),d(S,{code:g.code},null,8,[`code`])],64)}var B=m(L,[[`render`,z]]),V={data(){return{code:{basic:`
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
`}}}},H={class:`card flex flex-wrap justify-center gap-2`};function U(i,a,l,m,h,g){let v=_,y=f,b=x,S=p;return r(),o(s,null,[d(v,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,`Event to display the tooltip is defined as a modifier, default event is hover.`,-1)]]),_:1},16),c(`div`,H,[e(d(y,{type:`text`,placeholder:`Focus`},null,512),[[S,`Enter your username`,void 0,{focus:!0,top:!0}]])]),d(b,{code:h.code},null,8,[`code`])],64)}var W=m(V,[[`render`,U]]),te={data(){return{code:{basic:`
import Tooltip from '@wawjs/vue-prime/tooltip';

app.directive('tooltip', Tooltip);
`}}}};function G(e,n,i,a,c,l){let f=_,p=x;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var K=m(te,[[`render`,G]]),q={data(){return{code:{basic:`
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
`}}}},J={class:`card flex flex-wrap justify-center gap-2`};function Y(i,a,m,h,g,v){let y=_,b=f,S=x,C=p;return r(),o(s,null,[d(y,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`There are four choices to position the tooltip, default value is `),c(`i`,null,`right`),l(` and alternatives are `),c(`i`,null,`top`),l(`, `),c(`i`,null,`bottom`),l(`, `),c(`i`,null,`left`),l(`.`)],-1)]]),_:1},16),c(`div`,J,[e(d(b,{type:`text`,placeholder:`Right`},null,512),[[C,`Enter your username`]]),e(d(b,{type:`text`,placeholder:`Top`},null,512),[[C,`Enter your username`,void 0,{top:!0}]]),e(d(b,{type:`text`,placeholder:`Bottom`},null,512),[[C,`Enter your username`,void 0,{bottom:!0}]]),e(d(b,{type:`text`,placeholder:`Left`},null,512),[[C,`Enter your username`,void 0,{left:!0}]])]),d(S,{code:g.code},null,8,[`code`])],64)}var X=m(q,[[`render`,Y]]),Z={data(){return{docs:[{data:w(`Tooltip`),key:`Tooltip`}]}}};function Q(t,a,o,s,c,l){let u=h,f=ee,m=p;return r(),i(f,{docs:c.docs},{default:n(()=>[e(d(u,{severity:`secondary`,label:`Tooltip`},null,512),[[m,{value:`Confirm to proceed`,hideDelay:3e5}]])]),_:1},8,[`docs`])}var ne=m(Z,[[`render`,Q]]),re={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ne},{id:`pt.doc.tooltip`,label:`Tooltip PT Options`,component:y,data:w(`Tooltip`)}]}}},ie={class:`doc-main`};function ae(e,t,n,i,a,l){let u=g,f=v;return r(),o(s,null,[c(`div`,ie,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Tooltip Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var oe=m(re,[[`render`,ae]]),$={};function se(e,a){let o=_;return r(),i(o,t(u(e.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ce=m($,[[`render`,se]]),le={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`Tooltip`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`Tooltip`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`tooltip`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ce}]}]}}},ue={class:`doc-main`};function de(e,t,n,i,a,l){let u=g,f=v;return r(),o(s,null,[c(`div`,ue,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Tooltip Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var fe=m(le,[[`render`,de]]),pe={data(){return{docs:[{id:`import`,label:`Import`,component:K},{id:`position`,label:`Position`,component:X},{id:`event`,label:`Event`,component:W},{id:`autohide`,label:`Auto Hide`,component:M},{id:`delay`,label:`Delay`,component:B},{id:`custom`,label:`Custom`,component:I},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:oe,themingDoc:fe}}};function me(e,t,n,a,o,s){let c=b;return r(),i(c,{title:`Vue Tooltip Directive`,header:`Tooltip`,description:`Tooltip directive provides advisory information for a component.`,componentDocs:o.docs,apiDocs:[`Tooltip`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var he=m(pe,[[`render`,me]]);export{he as default};