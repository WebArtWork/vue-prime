//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./znTv0_Wt.js";import{t as g}from"./DOkw7HVA.js";import{r as _,t as v}from"./CX0eGGVu.js";import{n as ee,r as y,t as b}from"./BVho7Rb6.js";import{t as x}from"./DPxNq1LU.js";import{t as S}from"./D16u7m1l.js";var C={};function w(e,r){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Tag does not include any roles and attributes by default, any attribute is passed to the root element so aria roles and attributes can be added if required. If the tags are dynamic, `),t(`i`,null,`aria-live`),n(` may be utilized as well. In case badges need to be tabbable, `),t(`i`,null,`tabindex`),n(` can be added to implement custom key handlers. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var T=s(C,[[`render`,w]]),E={data(){return{code:{basic:`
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
`}}}},D={class:`card flex justify-center`};function O(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`Label of the tag is defined with the `),t(`i`,null,`value`),n(` property.`)],-1)]]),_:1},16),t(`div`,D,[o(h,{value:`New`})]),o(g,{code:m.code},null,8,[`code`])],64)}var k=s(E,[[`render`,O]]),A={data(){return{code:{basic:`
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
`}}}},j={class:`card flex flex-wrap justify-center gap-2`};function M(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`A font icon next to the value can be displayed with the `),t(`i`,null,`icon`),n(` property.`)],-1)]]),_:1},16),t(`div`,j,[o(h,{icon:`pi pi-user`,value:`Primary`}),o(h,{icon:`pi pi-search`,severity:`secondary`,value:`Secondary`}),o(h,{icon:`pi pi-check`,severity:`success`,value:`Success`}),o(h,{icon:`pi pi-info-circle`,severity:`info`,value:`Info`}),o(h,{icon:`pi pi-exclamation-triangle`,severity:`warn`,value:`Warn`}),o(h,{icon:`pi pi-times`,severity:`danger`,value:`Danger`}),o(h,{icon:`pi pi-cog`,severity:`contrast`,value:`Contrast`})]),o(g,{code:m.code},null,8,[`code`])],64)}var N=s(A,[[`render`,M]]),P={data(){return{code:{basic:`
import Tag from '@wawjs/vue-prime/tag';
`}}}};function F(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(g,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=s(P,[[`render`,F]]),L={data(){return{code:{basic:`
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
`}}}},R={class:`card flex flex-wrap justify-center gap-2`};function te(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`Enabling `),t(`i`,null,`rounded`),n(`, displays a tag as a pill.`)],-1)]]),_:1},16),t(`div`,R,[o(h,{value:`Primary`,rounded:``}),o(h,{severity:`secondary`,value:`Secondary`,rounded:``}),o(h,{severity:`success`,value:`Success`,rounded:``}),o(h,{severity:`info`,value:`Info`,rounded:``}),o(h,{severity:`warn`,value:`Warn`,rounded:``}),o(h,{severity:`danger`,value:`Danger`,rounded:``}),o(h,{severity:`contrast`,value:`Contrast`,rounded:``})]),o(g,{code:m.code},null,8,[`code`])],64)}var z=s(L,[[`render`,te]]),B={data(){return{code:{basic:`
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
        `}}}},V={class:`card flex flex-wrap justify-center gap-2`};function H(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Severity defines the variant of a tag.`,-1)]]),_:1},16),t(`div`,V,[o(h,{value:`Primary`}),o(h,{severity:`secondary`,value:`Secondary`}),o(h,{severity:`success`,value:`Success`}),o(h,{severity:`info`,value:`Info`}),o(h,{severity:`warn`,value:`Warn`}),o(h,{severity:`danger`,value:`Danger`}),o(h,{severity:`contrast`,value:`Contrast`})]),o(g,{code:f.code},null,8,[`code`])],64)}var U=s(B,[[`render`,H]]),W={data(){return{code:{basic:`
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
`}}}},G={class:`card flex justify-center`};function K(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Children of the component are passed as the content for templating.`,-1)]]),_:1},16),t(`div`,G,[o(h,{style:{border:`2px solid var(--border-color)`,background:`transparent`,color:`var(--text-color)`}},{default:d(()=>[...a[1]||=[t(`div`,{class:`flex items-center gap-2 px-1`},[t(`img`,{alt:`Country`,src:`https://primefaces.org/cdn/primevue/images/flag/flag_placeholder.png`,class:`flag flag-it`,style:{width:`18px`}}),t(`span`,{class:`text-base`},`Italy`)],-1)]]),_:1})]),o(g,{code:f.code},null,8,[`code`])],64)}var q=s(W,[[`render`,K]]),J={data(){return{docs:[{data:b(`Tag`),key:`Tag`}]}}};function Y(e,t,n,r,i,s){return l(),a(x,{docs:i.docs},{default:d(()=>[o(h,{icon:`pi pi-user`,value:`Primary`})]),_:1},8,[`docs`])}var X=s(J,[[`render`,Y]]),Z={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:X},{id:`pt.doc.tag`,label:`Tag PT Options`,component:_,data:b(`Tag`)}]}}},Q={class:`doc-main`};function ne(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Q,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Tag Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var re=s(Z,[[`render`,ne]]),ie={};function ae(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var oe=s(ie,[[`render`,ae]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:ee(`Tag`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:y(`Tag`)},{id:`theming.preset`,label:`Built-in Presets`,component:S,data:`tag`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:oe}]}]}}},se={class:`doc-main`};function ce(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,se,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Tag Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var le=s($,[[`render`,ce]]),ue={data(){return{docs:[{id:`import`,label:`Import`,component:I},{id:`basic`,label:`Basic`,component:k},{id:`severity`,label:`Severity`,component:U},{id:`pill`,label:`Pill`,component:z},{id:`icons`,label:`Icon`,component:N},{id:`template`,label:`Template`,component:q},{id:`accessibility`,label:`Accessibility`,component:T}],ptComponent:re,themingDoc:le}}};function de(e,t,n,r,i,o){return l(),a(v,{title:`Vue Tag Component`,header:`Tag`,description:`Tag component is used to categorize content.`,componentDocs:i.docs,apiDocs:[`Tag`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var fe=s(ue,[[`render`,de]]);export{fe as default};