import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./BhBxdMxe.js";import{t as f}from"./DGQ_LMws.js";import{t as p}from"./BDNMzG2s.js";import{t as m}from"#entry";import{n as h,r as g,t as _}from"./YJ0vMrr-.js";import{n as v,t as y}from"./UnDkH7mC.js";import{t as b}from"./DL-XYGXz.js";import{n as x,r as S,t as C}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as w}from"./CiMBWsLk.js";var T={};function E(e,a){let o=g;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Badge does not include any roles and attributes by default, any attribute is passed to the root element so aria roles and attributes can be added if required. If the badges are dynamic, `),s(`i`,null,`aria-live`),c(` may be utilized as well. In case badges need to be tabbable, `),s(`i`,null,`tabindex`),c(` can be added to implement custom key handlers. `)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{code:{basic:`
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
`}}}},k={class:`card flex justify-center gap-2`};function A(r,i,f,p,m,h){let _=g,v=d,y=b;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Content to display is defined with the `),s(`i`,null,`value`),c(` property or the default slot.`)],-1)]]),_:1},16),s(`div`,k,[u(v,{value:`2`}),u(v,null,{default:t(()=>[...i[1]||=[c(`10`,-1)]]),_:1})]),u(y,{code:m.code},null,8,[`code`])],64)}var j=p(O,[[`render`,A]]),M={data(){return{code:{basic:`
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
`}}}},N={class:`card flex justify-center flex-wrap gap-4`};function P(r,i,c,d,f,p){let h=g,_=m,v=b;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Buttons have built-in support for badges to display a badge inline.`,-1)]]),_:1},16),s(`div`,N,[u(_,{type:`button`,label:`Notifications`,icon:`pi pi-bell`,badge:`2`}),u(_,{type:`button`,label:`Inbox`,icon:`pi pi-inbox`,badge:`2`,badgeSeverity:`contrast`,variant:`outlined`})]),u(v,{code:f.code},null,8,[`code`])],64)}var F=p(M,[[`render`,P]]),I={data(){return{code:{basic:`
// import as component
import Badge from '@wawjs/vue-prime/badge';
import OverlayBadge from '@wawjs/vue-prime/overlaybadge';
`}}}};function L(t,r,i,s,c,d){let f=g,p=b;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var R=p(I,[[`render`,L]]),z={data(){return{code:{basic:`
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
`}}}},B={class:`card flex flex-wrap justify-center gap-6`};function V(r,i,d,p,m,h){let _=g,v=f,y=b;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A badge can be added to any element by encapsulating the content with the `),s(`i`,null,`OverlayBadge`),c(` component.`)],-1)]]),_:1},16),s(`div`,B,[u(v,{value:`2`},{default:t(()=>[...i[1]||=[s(`i`,{class:`pi pi-bell`,style:{"font-size":`2rem`}},null,-1)]]),_:1}),u(v,{value:`4`,severity:`danger`},{default:t(()=>[...i[2]||=[s(`i`,{class:`pi pi-calendar`,style:{"font-size":`2rem`}},null,-1)]]),_:1}),u(v,{severity:`danger`},{default:t(()=>[...i[3]||=[s(`i`,{class:`pi pi-envelope`,style:{"font-size":`2rem`}},null,-1)]]),_:1})]),u(y,{code:m.code},null,8,[`code`])],64)}var H=p(z,[[`render`,V]]),U={data(){return{code:{basic:`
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
`}}}},te={class:`card flex flex-wrap justify-center gap-2`};function W(r,i,c,f,p,m){let h=g,_=d,v=b;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Severity defines the variant of a badge.`,-1)]]),_:1},16),s(`div`,te,[u(_,{value:`2`}),u(_,{value:`6`,severity:`secondary`}),u(_,{value:`8`,severity:`success`}),u(_,{value:`4`,severity:`info`}),u(_,{value:`9`,severity:`warn`}),u(_,{value:`3`,severity:`danger`}),u(_,{value:`5`,severity:`contrast`})]),u(v,{code:p.code},null,8,[`code`])],64)}var G=p(U,[[`render`,W]]),K={data(){return{code:{basic:`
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
`}}}},q={class:`card flex flex-wrap justify-center items-end gap-2`};function J(r,i,f,p,m,h){let _=g,v=d,y=b;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Use the `),s(`i`,null,`size`),c(` property to customize the dimensions of a Badge.`)],-1)]]),_:1},16),s(`div`,q,[u(v,{value:`8`,size:`xlarge`,severity:`success`}),u(v,{value:`6`,size:`large`,severity:`warn`}),u(v,{value:`4`,severity:`info`}),u(v,{value:`2`,size:`small`})]),u(y,{code:m.code},null,8,[`code`])],64)}var Y=p(K,[[`render`,J]]),X={data(){return{docs:[{data:C(`Badge`),key:`Badge`},{data:C(`OverlayBadge`),key:`OverlayBadge`}]}}},Z={class:`flex flex-wrap gap-8`};function Q(e,i,a,o,c,l){let p=d,m=f,h=ee;return n(),r(h,{docs:c.docs},{default:t(()=>[s(`div`,Z,[u(p,{value:`2`}),u(m,{value:`3`},{default:t(()=>[...i[0]||=[s(`i`,{class:`pi pi-bell`,style:{"font-size":`2rem`}},null,-1)]]),_:1})])]),_:1},8,[`docs`])}var ne=p(X,[[`render`,Q]]),re={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ne},{id:`pt.doc.badge`,label:`Badge PT Options`,component:v,data:C(`Badge`)}]}}},ie={class:`doc-main`};function ae(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,ie,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Badge Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var oe=p(re,[[`render`,ae]]),$={};function se(i,a){let o=g;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ce=p($,[[`render`,se]]),le={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.badge`,label:`Badge CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`Badge`)},{id:`theming.classes.overlaybadge`,label:`OverlayBadge CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:x(`OverlayBadge`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:S(`Badge`)},{id:`theming.preset`,label:`Badge Preset`,component:w,data:`badge`},{id:`theming.preset`,label:`OverlayBadge Preset`,component:w,data:`overlaybadge`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ce}]}]}}},ue={class:`doc-main`};function de(e,t,r,i,c,l){let d=h,f=_;return n(),a(o,null,[s(`div`,ue,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Badge Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var fe=p(le,[[`render`,de]]),pe={data(){return{docs:[{id:`import`,label:`Import`,component:R},{id:`basic`,label:`Basic`,component:j},{id:`severity`,label:`Severity`,component:G},{id:`size`,label:`Size`,component:Y},{id:`overlay`,label:`Overlay`,component:H},{id:`button`,label:`Button`,component:F},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:oe,themingDoc:fe}}};function me(e,t,i,a,o,s){let c=y;return n(),r(c,{title:`Vue Badge Component`,header:`Badge`,description:`Badge is a small status indicator for another element.`,componentDocs:o.docs,apiDocs:[`Badge`,`OverlayBadge`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var he=p(pe,[[`render`,me]]);export{he as default};