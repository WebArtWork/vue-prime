import{Nt as e,Q as t,R as n,d as r,p as i,r as a,u as o,v as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./CtKiz93O.js";import{t as d}from"./D_LZfyC-.js";import{t as f}from"./Bu2I9Izl.js";import{t as p}from"./BESMw2Ru.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{t as g}from"./DtbMz8G-.js";import{t as _}from"./BbzrSm_K.js";import{t as v}from"./BlFShyAb.js";import{n as y,r as b,t as x}from"./BGi-knRH.js";import{t as S}from"./BJ_cuMFF.js";import{n as C,r as w,t as T}from"./YJ0vMrr-.js";import{t as E}from"./DL-XYGXz.js";var D={data(){return{selectedCity:null,cities:[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}],code:{basic:`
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
`}}}},O={class:`card flex justify-center`};function k(r,u,d,f,m,h){let g=w,_=p,v=E;return n(),i(a,null,[l(g,e(c(r.$attrs)),{default:t(()=>[...u[1]||=[o(`p`,null,[s(` Anchored overlays are the components that have a floating ui positioned relatively to another element such as Select, Popover. The enter and leave animations are defined with the `),o(`i`,null,`.p-anchored-overlay-enter-active`),s(` and `),o(`i`,null,`.p-anchored-overlay-leave-active`),s(` classes. `)],-1)]]),_:1},16),o(`div`,O,[l(_,{modelValue:m.selectedCity,"onUpdate:modelValue":u[0]||=e=>m.selectedCity=e,options:m.cities,optionLabel:`name`,placeholder:`Select`,class:`w-full md:w-56`,"pt:overlay:class":`demo-select-overlay`},null,8,[`modelValue`,`options`])]),l(v,{code:m.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var A=m(D,[[`render`,k]]),j={data(){return{code:{basic:`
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
`}}}},M={class:`card`};function N(r,d,f,p,m,h){let y=w,b=v,x=_,S=g,C=u,T=E;return n(),i(a,null,[l(y,e(c(r.$attrs)),{default:t(()=>[...d[0]||=[o(`p`,null,[s(` Collapsible components have a content that is toggleable including Accordion, Panel, Fieldset, Stepper and PanelMenu. The enter and leave animations are defined with the `),o(`i`,null,`.p-collapsible-enter-active`),s(` and `),o(`i`,null,`.p-collapsible-leave-active`),s(` classes. `)],-1)]]),_:1},16),o(`div`,M,[l(C,{value:`0`},{default:t(()=>[l(S,{value:`0`},{default:t(()=>[l(b,null,{default:t(()=>[...d[1]||=[s(`Header I`,-1)]]),_:1}),l(x,{class:`demo-accordion`},{default:t(()=>[...d[2]||=[o(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1})]),_:1}),l(S,{value:`1`},{default:t(()=>[l(b,null,{default:t(()=>[...d[3]||=[s(`Header II`,-1)]]),_:1}),l(x,{class:`demo-accordion`},{default:t(()=>[...d[4]||=[o(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1})]),_:1}),l(S,{value:`2`},{default:t(()=>[l(b,null,{default:t(()=>[...d[5]||=[s(`Header III`,-1)]]),_:1}),l(x,{class:`demo-accordion`},{default:t(()=>[...d[6]||=[o(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),l(T,{code:m.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var P=m(j,[[`render`,N]]),F={data(){return{visible:!1,code:{basic:`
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
`}}}},I={class:`card flex justify-center`},L={class:`flex items-center gap-4 mb-4`},R={class:`flex items-center gap-4 mb-8`},z={class:`flex justify-end gap-2`};function B(r,s,u,p,m,g){let _=w,v=h,y=f,b=d,x=E;return n(),i(a,null,[l(_,e(c(r.$attrs)),{default:t(()=>[...s[4]||=[o(`p`,null,`Overlays such as Dialog and Drawer are positioned relative to the viewport and have their own animations.`,-1)]]),_:1},16),o(`div`,I,[l(v,{label:`Show`,onClick:s[0]||=e=>m.visible=!0}),l(b,{visible:m.visible,"onUpdate:visible":s[3]||=e=>m.visible=e,modal:``,header:`Edit Profile`,style:{width:`25rem`},class:`demo-dialog`},{default:t(()=>[s[7]||=o(`span`,{class:`text-surface-500 dark:text-surface-400 block mb-8`},`Update your information.`,-1),o(`div`,L,[s[5]||=o(`label`,{for:`username`,class:`font-semibold w-24`},`Username`,-1),l(y,{id:`username`,class:`flex-auto`,autocomplete:`off`})]),o(`div`,R,[s[6]||=o(`label`,{for:`email`,class:`font-semibold w-24`},`Email`,-1),l(y,{id:`email`,class:`flex-auto`,autocomplete:`off`})]),o(`div`,z,[l(v,{type:`button`,label:`Cancel`,variant:`text`,severity:`secondary`,onClick:s[1]||=e=>m.visible=!1}),l(v,{type:`button`,label:`Save`,variant:`text`,onClick:s[2]||=e=>m.visible=!1})])]),_:1},8,[`visible`])]),l(x,{code:m.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var V=m(F,[[`render`,B]]),H={data(){return{code:{basic:`
@media (prefers-reduced-motion: reduce) {
    .p-anchored-overlay-enter-active,
    .p-anchored-overlay-leave-active {
        animation-duration: 0s !important;
    }
}
`}}}};function U(r,s,u,d,f,p){let m=w,h=E;return n(),i(a,null,[l(m,e(c(r.$attrs)),{default:t(()=>[...s[0]||=[o(`p`,null,`Individual animations can be reduced and even disabled completely using the animation duration.`,-1)]]),_:1},16),l(h,{code:f.code,hideToggleCode:``,hideStackBlitz:``,format:`css`},null,8,[`code`])],64)}var W=m(H,[[`render`,U]]),G={};function K(i,a){let l=w;return n(),r(l,e(c(i.$attrs)),{default:t(()=>[...a[0]||=[o(`p`,null,` Various PrimeVue Components utilize native CSS animations to provide an enhanced user experience. The default animations are based on the best practices recommended by the usability experts. In case you need to customize the default animations, this documentation covers the entire set of built-in animations. `,-1),o(`p`,null,[s(` Animations are defined using a combination of style classes and keyframes. The ⁠`),o(`i`,null,`.{classname}-enter-active`),s(` and ⁠`),o(`i`,null,`.{classname}-leave-active`),s(` classes specify the animation name, duration, and easing function. You can customize animations globally by overriding the default animation classes, affecting all components. Alternatively, you can apply scoped classes to individual components to modify their animations independently. For demo purposes, this second approach is used throughout the next sections. `)],-1)]]),_:1},16)}var q=m(G,[[`render`,K]]),J={};function Y(i,a){let s=w;return n(),r(s,e(c(i.$attrs)),{default:t(()=>[...a[0]||=[o(`p`,null,`List of class names of the CSS animations used by the components.`,-1),o(`div`,{class:`doc-tablewrapper`},[o(`table`,{class:`doc-table`},[o(`thead`,null,[o(`tr`,null,[o(`th`,null,`Component`),o(`th`,null,`Enter Class`),o(`th`,null,`Leave Class`)])]),o(`tbody`,null,[o(`tr`,null,[o(`td`,null,[o(`i`,null,`Accordion`)]),o(`td`,null,`.p-collapsible-enter-active`),o(`td`,null,`.p-collapsible-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`AutoComplete`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`CascadeSelect`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`ColorPicker`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`ConfirmPopup`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`ContextMenu`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`DatePicker`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Dialog`)]),o(`td`,null,`.p-dialog-enter-active`),o(`td`,null,`.p-dialog-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Drawer`)]),o(`td`,null,`.p-drawer-enter-active`),o(`td`,null,`.p-drawer-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Fieldset`)]),o(`td`,null,`.p-collapsible-enter-active`),o(`td`,null,`.p-collapsible-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Galleria`)]),o(`td`,null,`.p-galleria-enter-active`),o(`td`,null,`.p-galleria-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Image`)]),o(`td`,null,`.p-image-original-enter-active`),o(`td`,null,`.p-image-original-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Menu`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Message`)]),o(`td`,null,`.p-message-enter-active`),o(`td`,null,`.p-message-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Modal Masks`)]),o(`td`,null,`.p-overlay-mask-enter-active`),o(`td`,null,`.p-overlay-mask-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`MultiSelect`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Panel`)]),o(`td`,null,`.p-collapsible-enter-active`),o(`td`,null,`.p-collapsible-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`PanelMenu`)]),o(`td`,null,`.p-collapsible-enter-active`),o(`td`,null,`.p-collapsible-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Password`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Select`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Stepper`)]),o(`td`,null,`.p-collapsible-enter-active`),o(`td`,null,`.p-collapsible-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`TieredMenu`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`Toast`)]),o(`td`,null,`.p-toast-message-enter-active`),o(`td`,null,`.p-toast-message-leave-active`)]),o(`tr`,null,[o(`td`,null,[o(`i`,null,`TreeSelect`)]),o(`td`,null,`.p-anchored-overlay-enter-active`),o(`td`,null,`.p-anchored-overlay-leave-active`)])])])],-1)]]),_:1},16)}var X=m(J,[[`render`,Y]]),Z={components:{DocCopyMarkdown:S},data(){return{checked:!1,docs:[{id:`introduction`,label:`Introduction`,component:q},{id:`anchoredoverlays`,label:`Anchored Overlays`,component:A},{id:`collapsibles`,label:`Collapsibles`,component:P},{id:`dialog`,label:`Dialog`,component:V},{id:`disable`,label:`Disable`,component:W},{id:`reference`,label:`Reference`,component:X}]}}},Q={class:`doc`},$={class:`doc-main`},ee={class:`doc-intro`},te={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function ne(e,r,a,c,u,d){let f=b,p=y,m=x,h=S,g=C,_=T;return n(),i(`div`,null,[l(m,null,{default:t(()=>[l(f,null,{default:t(()=>[...r[0]||=[s(`Animations - PrimeVue`,-1)]]),_:1}),l(p,{name:`description`,content:`PrimeVue animations guide.`})]),_:1}),o(`div`,Q,[o(`div`,$,[o(`div`,ee,[o(`div`,te,[r[1]||=o(`div`,{class:`flex-1`},[o(`h1`,null,`Animations`),o(`p`,null,` Various PrimeVue Components utilize native CSS animations to provide an enhanced user experience. The default animations are based on the best practices recommended by the usability experts. In case you need to customize the default animations, this documentation covers the entire set of built-in animations. `)],-1),l(h,{docType:`page`,class:`flex-shrink-0`})])]),l(g,{docs:u.docs},null,8,[`docs`])]),l(_,{docs:u.docs},null,8,[`docs`])])])}var re=m(Z,[[`render`,ne]]);export{re as default};