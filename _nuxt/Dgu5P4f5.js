//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,t as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./Djgj69vt.js";import{t as _}from"./DOkw7HVA.js";import{t as v}from"./Difh18Js.js";import{t as y}from"./CmUEW0Vp.js";import{t as b}from"./DPgRrfns.js";import{t as x}from"./Ds54Rgh3.js";import{t as S}from"./B8NSOK2_.js";import{t as C}from"./CedwN2Mo.js";import{n as w,r as T,t as E}from"./ES4xfkVw.js";var D={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
.p-anchored-overlay-enter-active {
    animation: demo-overlay-in 300ms ease-out;
}

.p-anchored-overlay-leave-active {
    animation: demo-overlay-out 250ms ease-in;
}

@keyframes demo-overlay-in {
    from {
        opacity: 0;
        transform: translateY(10%);
    }
}

@keyframes demo-overlay-out {
    to {
        opacity: 0;
        transform: translateY(10%);
    }
}
`}}}},O={class:`card flex justify-center`};function k(e,o,c,d,p,h){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[1]||=[n(`p`,null,[r(` Anchored overlays are the components that have a floating ui positioned relatively to another element such as Select, Popover. The enter and leave animations are defined with the `),n(`i`,null,`.p-anchored-overlay-enter-active`),r(` and `),n(`i`,null,`.p-anchored-overlay-leave-active`),r(` classes. `)],-1)]]),_:1},16),n(`div`,O,[s(g,{modelValue:p.selectedCity,"onUpdate:modelValue":o[0]||=e=>p.selectedCity=e,options:p.cities,optionLabel:`name`,placeholder:`Select`,class:`w-full md:w-56`,"pt:overlay:class":`demo-select-overlay`},null,8,[`modelValue`,`options`])]),s(_,{code:p.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var A=c(D,[[`render`,k]]),j={data(){return{code:{basic:`
.p-collapsible-enter-active {
    animation: demo-collapsible-expand 500ms cubic-bezier(0.65, 0, 0.35, 1);
}

.p-collapsible-leave-active {
    animation: demo-collapsible-collapse 500ms cubic-bezier(0.65, 0, 0.35, 1);
}

@keyframes demo-collapsible-expand {
    from {
        opacity: 0;
        grid-template-rows: 0fr;
        transform: scale(0.93);
    }
    to {
        opacity: 1;
        grid-template-rows: 1fr;
    }
}

@keyframes demo-collapsible-collapse {
    from {
        opacity: 1;
        grid-template-rows: 1fr;
    }
    to {
        opacity: 0;
        grid-template-rows: 0fr;
        transform: scale(0.93);
    }
}
`}}}},M={class:`card`};function N(e,o,c,d,p,h){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...o[0]||=[n(`p`,null,[r(` Collapsible components have a content that is toggleable including Accordion, Panel, Fieldset, Stepper and PanelMenu. The enter and leave animations are defined with the `),n(`i`,null,`.p-collapsible-enter-active`),r(` and `),n(`i`,null,`.p-collapsible-leave-active`),r(` classes. `)],-1)]]),_:1},16),n(`div`,M,[s(v,{value:`0`},{default:f(()=>[s(y,{value:`0`},{default:f(()=>[s(b,null,{default:f(()=>[...o[1]||=[r(`Header I`,-1)]]),_:1}),s(x,{class:`demo-accordion`},{default:f(()=>[...o[2]||=[n(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1}),s(y,{value:`1`},{default:f(()=>[s(b,null,{default:f(()=>[...o[3]||=[r(`Header II`,-1)]]),_:1}),s(x,{class:`demo-accordion`},{default:f(()=>[...o[4]||=[n(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1})]),_:1}),s(y,{value:`2`},{default:f(()=>[s(b,null,{default:f(()=>[...o[5]||=[r(`Header III`,-1)]]),_:1}),s(x,{class:`demo-accordion`},{default:f(()=>[...o[6]||=[n(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),s(_,{code:p.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var P=c(j,[[`render`,N]]),F={data(){return{visible:!1,code:{basic:`
.p-dialog-enter-active {
    animation: demo-dialog-in 500ms ease-out;
}

.p-dialog-leave-active {
    animation: demo-dialog-out 500ms ease-in;
}

@keyframes demo-dialog-in {
    from {
        opacity: 0;
        transform: translateY(-10%) scale(1.1);
        filter: blur(10px);
    }
}

@keyframes demo-dialog-out {
    to {
        opacity: 0;
        transform: translateY(200%) rotate(-90deg);
    }
}
`}}}},I={class:`card flex justify-center`},ee={class:`flex items-center gap-4 mb-4`},L={class:`flex items-center gap-4 mb-8`},R={class:`flex justify-end gap-2`};function z(e,r,o,c,p,h){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...r[4]||=[n(`p`,null,`Overlays such as Dialog and Drawer are positioned relative to the viewport and have their own animations.`,-1)]]),_:1},16),n(`div`,I,[s(d,{label:`Show`,onClick:r[0]||=e=>p.visible=!0}),s(S,{visible:p.visible,"onUpdate:visible":r[3]||=e=>p.visible=e,modal:``,header:`Edit Profile`,style:{width:`25rem`},class:`demo-dialog`},{default:f(()=>[r[7]||=n(`span`,{class:`text-surface-500 dark:text-surface-400 block mb-8`},`Update your information.`,-1),n(`div`,ee,[r[5]||=n(`label`,{for:`username`,class:`font-semibold w-24`},`Username`,-1),s(C,{id:`username`,class:`flex-auto`,autocomplete:`off`})]),n(`div`,L,[r[6]||=n(`label`,{for:`email`,class:`font-semibold w-24`},`Email`,-1),s(C,{id:`email`,class:`flex-auto`,autocomplete:`off`})]),n(`div`,R,[s(d,{type:`button`,label:`Cancel`,variant:`text`,severity:`secondary`,onClick:r[1]||=e=>p.visible=!1}),s(d,{type:`button`,label:`Save`,variant:`text`,onClick:r[2]||=e=>p.visible=!1})])]),_:1},8,[`visible`])]),s(_,{code:p.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var B=c(F,[[`render`,z]]),V={data(){return{code:{basic:`
@media (prefers-reduced-motion: reduce) {
    .p-anchored-overlay-enter-active,
    .p-anchored-overlay-leave-active {
        animation-duration: 0s !important;
    }
}
`}}}};function H(e,r,o,c,d,p){return u(),t(a,null,[s(m,l(i(e.$attrs)),{default:f(()=>[...r[0]||=[n(`p`,null,`Individual animations can be reduced and even disabled completely using the animation duration.`,-1)]]),_:1},16),s(_,{code:d.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var U=c(V,[[`render`,H]]),W={};function G(e,t){return u(),o(m,l(i(e.$attrs)),{default:f(()=>[...t[0]||=[n(`p`,null,` Various PrimeVue Components utilize native CSS animations to provide an enhanced user experience. The default animations are based on the best practices recommended by the usability experts. In case you need to customize the default animations, this documentation covers the entire set of built-in animations. `,-1),n(`p`,null,[r(` Animations are defined using a combination of style classes and keyframes. The ⁠`),n(`i`,null,`.{classname}-enter-active`),r(` and ⁠`),n(`i`,null,`.{classname}-leave-active`),r(` classes specify the animation name, duration, and easing function. You can customize animations globally by overriding the default animation classes, affecting all components. Alternatively, you can apply scoped classes to individual components to modify their animations independently. For demo purposes, this second approach is used throughout the next sections. `)],-1)]]),_:1},16)}var K=c(W,[[`render`,G]]),q={};function J(e,t){return u(),o(m,l(i(e.$attrs)),{default:f(()=>[...t[0]||=[n(`p`,null,`List of class names of the CSS animations used by the components.`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Component`),n(`th`,null,`Enter Class`),n(`th`,null,`Leave Class`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`Accordion`)]),n(`td`,null,`.p-collapsible-enter-active`),n(`td`,null,`.p-collapsible-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`AutoComplete`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`CascadeSelect`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`ColorPicker`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`ConfirmPopup`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`ContextMenu`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`DatePicker`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Dialog`)]),n(`td`,null,`.p-dialog-enter-active`),n(`td`,null,`.p-dialog-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Drawer`)]),n(`td`,null,`.p-drawer-enter-active`),n(`td`,null,`.p-drawer-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Fieldset`)]),n(`td`,null,`.p-collapsible-enter-active`),n(`td`,null,`.p-collapsible-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Galleria`)]),n(`td`,null,`.p-galleria-enter-active`),n(`td`,null,`.p-galleria-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Image`)]),n(`td`,null,`.p-image-original-enter-active`),n(`td`,null,`.p-image-original-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Menu`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Message`)]),n(`td`,null,`.p-message-enter-active`),n(`td`,null,`.p-message-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Modal Masks`)]),n(`td`,null,`.p-overlay-mask-enter-active`),n(`td`,null,`.p-overlay-mask-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`MultiSelect`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Panel`)]),n(`td`,null,`.p-collapsible-enter-active`),n(`td`,null,`.p-collapsible-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`PanelMenu`)]),n(`td`,null,`.p-collapsible-enter-active`),n(`td`,null,`.p-collapsible-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Password`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Select`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Stepper`)]),n(`td`,null,`.p-collapsible-enter-active`),n(`td`,null,`.p-collapsible-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`TieredMenu`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`Toast`)]),n(`td`,null,`.p-toast-message-enter-active`),n(`td`,null,`.p-toast-message-leave-active`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`TreeSelect`)]),n(`td`,null,`.p-anchored-overlay-enter-active`),n(`td`,null,`.p-anchored-overlay-leave-active`)])])])],-1)]]),_:1},16)}var Y=c(q,[[`render`,J]]),X={components:{DocCopyMarkdown:e},data(){return{checked:!1,docs:[{id:`introduction`,label:`Introduction`,component:K},{id:`anchoredoverlays`,label:`Anchored Overlays`,component:A},{id:`collapsibles`,label:`Collapsibles`,component:P},{id:`dialog`,label:`Dialog`,component:B},{id:`disable`,label:`Disable`,component:U},{id:`reference`,label:`Reference`,component:Y}]}}},Z={class:`doc`},Q={class:`doc-main`},$={class:`doc-intro`},te={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function ne(i,a,o,c,l,d){return u(),t(`div`,null,[s(E,null,{default:f(()=>[s(T,null,{default:f(()=>[...a[0]||=[r(`Animations - PrimeVue`,-1)]]),_:1}),s(w,{name:`description`,content:`PrimeVue animations guide.`})]),_:1}),n(`div`,Z,[n(`div`,Q,[n(`div`,$,[n(`div`,te,[a[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Animations`),n(`p`,null,` Various PrimeVue Components utilize native CSS animations to provide an enhanced user experience. The default animations are based on the best practices recommended by the usability experts. In case you need to customize the default animations, this documentation covers the entire set of built-in animations. `)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(p,{docs:l.docs},null,8,[`docs`])]),s(h,{docs:l.docs},null,8,[`docs`])])])}var re=c(X,[[`render`,ne]]);export{re as default};