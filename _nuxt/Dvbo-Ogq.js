import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./Dt72uK-f.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,r as b,t as x}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as S}from"./CiMBWsLk.js";var C={};function w(e,a){let o=m;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Tag does not include any roles and attributes by default, any attribute is passed to the root element so aria roles and attributes can be added if required. If the tags are dynamic, `),s(`i`,null,`aria-live`),c(` may be utilized as well. In case badges need to be tabbable, `),s(`i`,null,`tabindex`),c(` can be added to implement custom key handlers. `)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var T=f(C,[[`render`,w]]),E={data(){return{code:{basic:`
<Tag value="New"></Tag>
`,options:`
<template>
    <div class="card flex justify-center">
        <Tag value="New"></Tag>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Tag value="New"></Tag>
    </div>
</template>

<script setup>

<\/script>
`}}}},D={class:`card flex justify-center`};function O(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Label of the tag is defined with the `),s(`i`,null,`value`),c(` property.`)],-1)]]),_:1},16),s(`div`,D,[u(y,{value:`New`})]),u(b,{code:h.code},null,8,[`code`])],64)}var k=f(E,[[`render`,O]]),A={data(){return{code:{basic:`
<Tag icon="pi pi-user" value="Primary"></Tag>
<Tag icon="pi pi-search" severity="secondary" value="Secondary"></Tag>
<Tag icon="pi pi-check" severity="success" value="Success"></Tag>
<Tag icon="pi pi-info-circle" severity="info" value="Info"></Tag>
<Tag icon="pi pi-exclamation-triangle" severity="warn" value="Warn"></Tag>
<Tag icon="pi pi-times" severity="danger" value="Danger"></Tag>
<Tag icon="pi pi-cog" severity="contrast" value="Contrast"></Tag>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <Tag icon="pi pi-user" value="Primary"></Tag>
        <Tag icon="pi pi-search" severity="secondary" value="Secondary"></Tag>
        <Tag icon="pi pi-check" severity="success" value="Success"></Tag>
        <Tag icon="pi pi-info-circle" severity="info" value="Info"></Tag>
        <Tag icon="pi pi-exclamation-triangle" severity="warn" value="Warn"></Tag>
        <Tag icon="pi pi-times" severity="danger" value="Danger"></Tag>
        <Tag icon="pi pi-cog" severity="contrast" value="Contrast"></Tag>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <Tag icon="pi pi-user" value="Primary"></Tag>
        <Tag icon="pi pi-check" severity="success" value="Success"></Tag>
        <Tag icon="pi pi-search" severity="secondary" value="Secondary"></Tag>
        <Tag icon="pi pi-info-circle" severity="info" value="Info"></Tag>
        <Tag icon="pi pi-exclamation-triangle" severity="warn" value="Warn"></Tag>
        <Tag icon="pi pi-times" severity="danger" value="Danger"></Tag>
        <Tag icon="pi pi-cog" severity="contrast" value="Contrast"></Tag>
    </div>
</template>

<script setup>

<\/script>
`}}}},j={class:`card flex flex-wrap justify-center gap-2`};function M(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A font icon next to the value can be displayed with the `),s(`i`,null,`icon`),c(` property.`)],-1)]]),_:1},16),s(`div`,j,[u(y,{icon:`pi pi-user`,value:`Primary`}),u(y,{icon:`pi pi-search`,severity:`secondary`,value:`Secondary`}),u(y,{icon:`pi pi-check`,severity:`success`,value:`Success`}),u(y,{icon:`pi pi-info-circle`,severity:`info`,value:`Info`}),u(y,{icon:`pi pi-exclamation-triangle`,severity:`warn`,value:`Warn`}),u(y,{icon:`pi pi-times`,severity:`danger`,value:`Danger`}),u(y,{icon:`pi pi-cog`,severity:`contrast`,value:`Contrast`})]),u(b,{code:h.code},null,8,[`code`])],64)}var N=f(A,[[`render`,M]]),P={data(){return{code:{basic:`
import Tag from '@wawjs/vue-prime/tag';
`}}}};function F(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=f(P,[[`render`,F]]),L={data(){return{code:{basic:`
<Tag value="Primary" rounded></Tag>
<Tag severity="secondary" value="Secondary" rounded></Tag>
<Tag severity="success" value="Success" rounded></Tag>
<Tag severity="info" value="Info" rounded></Tag>
<Tag severity="warn" value="Warn" rounded></Tag>
<Tag severity="danger" value="Danger" rounded></Tag>
<Tag severity="contrast" value="Contrast" rounded></Tag>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <Tag value="Primary" rounded></Tag>
        <Tag severity="secondary" value="Secondary" rounded></Tag>
        <Tag severity="success" value="Success" rounded></Tag>
        <Tag severity="info" value="Info" rounded></Tag>
        <Tag severity="warn" value="Warn" rounded></Tag>
        <Tag severity="danger" value="Danger" rounded></Tag>
        <Tag severity="contrast" value="Contrast" rounded></Tag>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-2">
        <Tag value="Primary" rounded></Tag>
        <Tag severity="success" value="Success" rounded></Tag>
        <Tag severity="secondary" value="Secondary" rounded></Tag>
        <Tag severity="info" value="Info" rounded></Tag>
        <Tag severity="warn" value="Warn" rounded></Tag>
        <Tag severity="danger" value="Danger" rounded></Tag>
        <Tag severity="contrast" value="Contrast" rounded></Tag>
    </div>
</template>

<script setup>

<\/script>
`}}}},R={class:`card flex flex-wrap justify-center gap-2`};function z(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Enabling `),s(`i`,null,`rounded`),c(`, displays a tag as a pill.`)],-1)]]),_:1},16),s(`div`,R,[u(y,{value:`Primary`,rounded:``}),u(y,{severity:`secondary`,value:`Secondary`,rounded:``}),u(y,{severity:`success`,value:`Success`,rounded:``}),u(y,{severity:`info`,value:`Info`,rounded:``}),u(y,{severity:`warn`,value:`Warn`,rounded:``}),u(y,{severity:`danger`,value:`Danger`,rounded:``}),u(y,{severity:`contrast`,value:`Contrast`,rounded:``})]),u(b,{code:h.code},null,8,[`code`])],64)}var B=f(L,[[`render`,z]]),V={data(){return{code:{basic:`
<Tag value="Primary"></Tag>
<Tag severity="secondary" value="Secondary"></Tag>
<Tag severity="success" value="Success"></Tag>
<Tag severity="info" value="Info"></Tag>
<Tag severity="warn" value="Warn"></Tag>
<Tag severity="danger" value="Danger"></Tag>
<Tag severity="contrast" value="Contrast"></Tag>
`,options:`
<template>
    <div class="flex flex-wrap justify-center gap-2">
        <Tag value="Primary"></Tag>
        <Tag severity="secondary" value="Secondary"></Tag>
        <Tag severity="success" value="Success"></Tag>
        <Tag severity="info" value="Info"></Tag>
        <Tag severity="warn" value="Warn"></Tag>
        <Tag severity="danger" value="Danger"></Tag>
        <Tag severity="contrast" value="Contrast"></Tag>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="flex flex-wrap justify-center gap-2">
        <Tag value="Primary"></Tag>
        <Tag severity="secondary" value="Secondary"></Tag>
        <Tag severity="success" value="Success"></Tag>
        <Tag severity="info" value="Info"></Tag>
        <Tag severity="warn" value="Warn"></Tag>
        <Tag severity="danger" value="Danger"></Tag>
        <Tag severity="contrast" value="Contrast"></Tag>
    </div>
</template>

<script setup>

<\/script>
        `}}}},te={class:`card flex flex-wrap justify-center gap-2`};function H(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Severity defines the variant of a tag.`,-1)]]),_:1},16),s(`div`,te,[u(_,{value:`Primary`}),u(_,{severity:`secondary`,value:`Secondary`}),u(_,{severity:`success`,value:`Success`}),u(_,{severity:`info`,value:`Info`}),u(_,{severity:`warn`,value:`Warn`}),u(_,{severity:`danger`,value:`Danger`}),u(_,{severity:`contrast`,value:`Contrast`})]),u(y,{code:p.code},null,8,[`code`])],64)}var U=f(V,[[`render`,H]]),W={data(){return{code:{basic:`
<Tag style="border: 2px solid var(--border-color); background: transparent; color: var(--text-color)">
    <div class="flex items-center gap-2 px-1">
        <img alt="Country" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" class="flag flag-it" style="width: 18px" />
        <span class="text-base">Italy</span>
    </div>
</Tag>
`,options:`
<template>
    <div class="card flex justify-center">
        <Tag style="border: 2px solid var(--border-color); background: transparent; color: var(--text-color)">
            <div class="flex items-center gap-2 px-1">
                <img alt="Country" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" class="flag flag-it" style="width: 18px" />
                <span class="text-base">Italy</span>
            </div>
        </Tag>
    </div>    
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Tag style="border: 2px solid var(--border-color); background: transparent; color: var(--text-color)">
            <div class="flex items-center gap-2 px-1">
                <img alt="Country" src="https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png" class="flag flag-it" style="width: 18px" />
                <span class="text-base">Italy</span>
            </div>
        </Tag>
    </div>    
</template>

<script setup>
<\/script>
`}}}},G={class:`card flex justify-center`};function K(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Children of the component are passed as the content for templating.`,-1)]]),_:1},16),s(`div`,G,[u(_,{style:{border:`2px solid var(--border-color)`,background:`transparent`,color:`var(--text-color)`}},{default:t(()=>[...i[1]||=[s(`div`,{class:`flex items-center gap-2 px-1`},[s(`img`,{alt:`Country`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:`flag flag-it`,style:{width:`18px`}}),s(`span`,{class:`text-base`},`Italy`)],-1)]]),_:1})]),u(y,{code:p.code},null,8,[`code`])],64)}var q=f(W,[[`render`,K]]),J={data(){return{docs:[{data:x(`Tag`),key:`Tag`}]}}};function Y(e,i,a,o,s,c){let l=d,f=ee;return n(),r(f,{docs:s.docs},{default:t(()=>[u(l,{icon:`pi pi-user`,value:`Primary`})]),_:1},8,[`docs`])}var X=f(J,[[`render`,Y]]),Z={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:X},{id:`pt.doc.tag`,label:`Tag PT Options`,component:g,data:x(`Tag`)}]}}},Q={class:`doc-main`};function ne(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Q,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Tag Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var re=f(Z,[[`render`,ne]]),ie={};function ae(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var oe=f(ie,[[`render`,ae]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`Tag`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:g,data:b(`Tag`)},{id:`theming.preset`,label:`Built-in Presets`,component:S,data:`tag`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:oe}]}]}}},se={class:`doc-main`};function ce(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,se,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Tag Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var le=f($,[[`render`,ce]]),ue={data(){return{docs:[{id:`import`,label:`Import`,component:I},{id:`basic`,label:`Basic`,component:k},{id:`severity`,label:`Severity`,component:U},{id:`pill`,label:`Pill`,component:B},{id:`icons`,label:`Icon`,component:N},{id:`template`,label:`Template`,component:q},{id:`accessibility`,label:`Accessibility`,component:T}],ptComponent:re,themingDoc:le}}};function de(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue Tag Component`,header:`Tag`,description:`Tag component is used to categorize content.`,componentDocs:o.docs,apiDocs:[`Tag`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var fe=f(ue,[[`render`,de]]);export{fe as default};