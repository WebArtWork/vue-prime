//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,r as d,t as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./DOkw7HVA.js";import{t as v}from"./wPXrlxoW.js";import{r as y,t as ee}from"./CX0eGGVu.js";import{n as b,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={};function E(e,r){return l(),a(h,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Badge does not include any roles and attributes by default, any attribute is passed to the root element so aria roles and attributes can be added if required. If the badges are dynamic, `),t(`i`,null,`aria-live`),n(` may be utilized as well. In case badges need to be tabbable, `),t(`i`,null,`tabindex`),n(` can be added to implement custom key handlers. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=s(T,[[`render`,E]]),O={data(){return{code:{basic:`
<Badge value="2"></Badge>
<Badge>10</Badge>
`,options:`
<template>
    <div class="card flex justify-center gap-2">
        <Badge value="2"></Badge>
        <Badge>10</Badge>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex justify-center gap-2">
        <Badge value="2"></Badge>
        <Badge>10</Badge>
    </div>
</template>

<script setup>

<\/script>
`}}}},k={class:`card flex justify-center gap-2`};function A(a,s,u,f,m,g){return l(),e(i,null,[o(h,c(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,[n(`Content to display is defined with the `),t(`i`,null,`value`),n(` property or the default slot.`)],-1)]]),_:1},16),t(`div`,k,[o(d,{value:`2`}),o(d,null,{default:p(()=>[...s[1]||=[n(`10`,-1)]]),_:1})]),o(_,{code:m.code},null,8,[`code`])],64)}var j=s(O,[[`render`,A]]),M={data(){return{code:{basic:`
<Button type="button" label="Notifications" icon="pi pi-bell" badge="2" />
<Button type="button" label="Inbox" icon="pi pi-inbox" badge="2" badgeSeverity="contrast" variant="outlined" />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button type="button" label="Notifications" icon="pi pi-bell" badge="2" />
        <Button type="button" label="Inbox" icon="pi pi-inbox" badge="2" badgeSeverity="contrast" variant="outlined" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button type="button" label="Notifications" icon="pi pi-bell" badge="2" />
        <Button type="button" label="Inbox" icon="pi pi-inbox" badge="2" badgeSeverity="contrast" variant="outlined" />
    </div>
</template>

<script setup>
<\/script>
`}}}},N={class:`card flex justify-center flex-wrap gap-4`};function P(n,a,s,u,d,m){return l(),e(i,null,[o(h,c(r(n.$attrs)),{default:p(()=>[...a[0]||=[t(`p`,null,`Buttons have built-in support for badges to display a badge inline.`,-1)]]),_:1},16),t(`div`,N,[o(f,{type:`button`,label:`Notifications`,icon:`pi pi-bell`,badge:`2`}),o(f,{type:`button`,label:`Inbox`,icon:`pi pi-inbox`,badge:`2`,badgeSeverity:`contrast`,variant:`outlined`})]),o(_,{code:d.code},null,8,[`code`])],64)}var F=s(M,[[`render`,P]]),I={data(){return{code:{basic:`
// import as component
import Badge from '@wawjs/vue-prime/badge';
import OverlayBadge from '@wawjs/vue-prime/overlaybadge';
`}}}};function L(t,n,a,s,u,d){return l(),e(i,null,[o(h,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var R=s(I,[[`render`,L]]),z={data(){return{code:{basic:`
<OverlayBadge value="2">
    <i class="pi pi-bell" style="font-size: 2rem" />
</OverlayBadge>
<OverlayBadge value="4" severity="danger">
    <i class="pi pi-calendar" style="font-size: 2rem" />
</OverlayBadge>
<OverlayBadge severity="danger">
    <i class="pi pi-envelope" style="font-size: 2rem" />
</OverlayBadge>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-6">
        <OverlayBadge value="2">
            <i class="pi pi-bell" style="font-size: 2rem" />
        </OverlayBadge>
        <OverlayBadge value="4" severity="danger">
            <i class="pi pi-calendar" style="font-size: 2rem" />
        </OverlayBadge>
        <OverlayBadge severity="danger">
            <i class="pi pi-envelope" style="font-size: 2rem" />
        </OverlayBadge>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-6">
        <OverlayBadge value="2">
            <i class="pi pi-bell" style="font-size: 2rem" />
        </OverlayBadge>
        <OverlayBadge value="4" severity="danger">
            <i class="pi pi-calendar" style="font-size: 2rem" />
        </OverlayBadge>
        <OverlayBadge severity="danger">
            <i class="pi pi-envelope" style="font-size: 2rem" />
        </OverlayBadge>
    </div>
</template>

<script setup>

<\/script>
`}}}},B={class:`card flex flex-wrap justify-center gap-6`};function V(a,s,u,d,f,m){return l(),e(i,null,[o(h,c(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,[n(`A badge can be added to any element by encapsulating the content with the `),t(`i`,null,`OverlayBadge`),n(` component.`)],-1)]]),_:1},16),t(`div`,B,[o(v,{value:`2`},{default:p(()=>[...s[1]||=[t(`i`,{class:`pi pi-bell`,style:{"font-size":`2rem`}},null,-1)]]),_:1}),o(v,{value:`4`,severity:`danger`},{default:p(()=>[...s[2]||=[t(`i`,{class:`pi pi-calendar`,style:{"font-size":`2rem`}},null,-1)]]),_:1}),o(v,{severity:`danger`},{default:p(()=>[...s[3]||=[t(`i`,{class:`pi pi-envelope`,style:{"font-size":`2rem`}},null,-1)]]),_:1})]),o(_,{code:f.code},null,8,[`code`])],64)}var H=s(z,[[`render`,V]]),te={data(){return{code:{basic:`
<Badge value="2"></Badge>
<Badge value="6" severity="secondary"></Badge>
<Badge value="8" severity="success"></Badge>
<Badge value="4" severity="info"></Badge>
<Badge value="9" severity="warn"></Badge>
<Badge value="3" severity="danger"></Badge>
<Badge value="5" severity="contrast"></Badge>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <Badge value="2"></Badge>
        <Badge value="6" severity="secondary"></Badge>
        <Badge value="8" severity="success"></Badge>
        <Badge value="4" severity="info"></Badge>
        <Badge value="9" severity="warn"></Badge>
        <Badge value="3" severity="danger"></Badge>
        <Badge value="5" severity="contrast"></Badge>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <Badge value="2"></Badge>
        <Badge value="6" severity="secondary"></Badge>
        <Badge value="8" severity="success"></Badge>
        <Badge value="4" severity="info"></Badge>
        <Badge value="9" severity="warn"></Badge>
        <Badge value="3" severity="danger"></Badge>
        <Badge value="5" severity="contrast"></Badge>
    </div>
</template>

<script setup>
<\/script>
`}}}},U={class:`card flex flex-wrap justify-center gap-2`};function W(n,a,s,u,f,m){return l(),e(i,null,[o(h,c(r(n.$attrs)),{default:p(()=>[...a[0]||=[t(`p`,null,`Severity defines the variant of a badge.`,-1)]]),_:1},16),t(`div`,U,[o(d,{value:`2`}),o(d,{value:`6`,severity:`secondary`}),o(d,{value:`8`,severity:`success`}),o(d,{value:`4`,severity:`info`}),o(d,{value:`9`,severity:`warn`}),o(d,{value:`3`,severity:`danger`}),o(d,{value:`5`,severity:`contrast`})]),o(_,{code:f.code},null,8,[`code`])],64)}var G=s(te,[[`render`,W]]),K={data(){return{code:{basic:`
<Badge value="8" size="xlarge" severity="success"></Badge>
<Badge value="6" size="large" severity="warn"></Badge>
<Badge value="4" severity="info"></Badge>
<Badge value="2" size="small"></Badge>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-2">
        <Badge value="8" size="xlarge" severity="success"></Badge>
        <Badge value="6" size="large" severity="warn"></Badge>
        <Badge value="4" severity="info"></Badge>
        <Badge value="2" size="small"></Badge>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center items-end gap-2">
        <Badge value="8" size="xlarge" severity="success"></Badge>
        <Badge value="6" size="large" severity="warn"></Badge>
        <Badge value="4" severity="info"></Badge>
        <Badge value="2" size="small"></Badge>
    </div>
</template>

<script setup>

<\/script>
`}}}},q={class:`card flex flex-wrap justify-center items-end gap-2`};function J(a,s,u,f,m,g){return l(),e(i,null,[o(h,c(r(a.$attrs)),{default:p(()=>[...s[0]||=[t(`p`,null,[n(`Use the `),t(`i`,null,`size`),n(` property to customize the dimensions of a Badge.`)],-1)]]),_:1},16),t(`div`,q,[o(d,{value:`8`,size:`xlarge`,severity:`success`}),o(d,{value:`6`,size:`large`,severity:`warn`}),o(d,{value:`4`,severity:`info`}),o(d,{value:`2`,size:`small`})]),o(_,{code:m.code},null,8,[`code`])],64)}var Y=s(K,[[`render`,J]]),X={data(){return{docs:[{data:S(`Badge`),key:`Badge`},{data:S(`OverlayBadge`),key:`OverlayBadge`}]}}},Z={class:`flex flex-wrap gap-8`};function Q(e,n,r,i,s,c){return l(),a(C,{docs:s.docs},{default:p(()=>[t(`div`,Z,[o(d,{value:`2`}),o(v,{value:`3`},{default:p(()=>[...n[0]||=[t(`i`,{class:`pi pi-bell`,style:{"font-size":`2rem`}},null,-1)]]),_:1})])]),_:1},8,[`docs`])}var ne=s(X,[[`render`,Q]]),re={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ne},{id:`pt.doc.badge`,label:`Badge PT Options`,component:y,data:S(`Badge`)}]}}},ie={class:`doc-main`};function ae(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,ie,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Badge Pass Through`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var oe=s(re,[[`render`,ae]]),$={};function se(e,i){return l(),a(h,c(r(e.$attrs)),{default:p(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ce=s($,[[`render`,se]]),le={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.badge`,label:`Badge CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:b(`Badge`)},{id:`theming.classes.overlaybadge`,label:`OverlayBadge CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:b(`OverlayBadge`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:x(`Badge`)},{id:`theming.preset`,label:`Badge Preset`,component:w,data:`badge`},{id:`theming.preset`,label:`OverlayBadge Preset`,component:w,data:`overlaybadge`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ce}]}]}}},ue={class:`doc-main`};function de(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,ue,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Badge Theming`)],-1),o(m,{docs:c.docs},null,8,[`docs`])]),o(g,{docs:c.docs},null,8,[`docs`])],64)}var fe=s(le,[[`render`,de]]),pe={data(){return{docs:[{id:`import`,label:`Import`,component:R},{id:`basic`,label:`Basic`,component:j},{id:`severity`,label:`Severity`,component:G},{id:`size`,label:`Size`,component:Y},{id:`overlay`,label:`Overlay`,component:H},{id:`button`,label:`Button`,component:F},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:oe,themingDoc:fe}}};function me(e,t,n,r,i,o){return l(),a(ee,{title:`Vue Badge Component`,header:`Badge`,description:`Badge is a small status indicator for another element.`,componentDocs:i.docs,apiDocs:[`Badge`,`OverlayBadge`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var he=s(pe,[[`render`,me]]);export{he as default};