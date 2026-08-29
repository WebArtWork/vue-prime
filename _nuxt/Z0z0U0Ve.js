import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./ChSK8FXx.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,r as b,t as x}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as S}from"./CiMBWsLk.js";var C={};function w(e,a){let o=m;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Chip uses the `),s(`i`,null,`label`),c(` property as the default `),s(`i`,null,`aria-label`),c(`, since any attribute is passed to the root element `),s(`i`,null,`aria-labelledby`),c(` or `),s(`i`,null,`aria-label`),c(` can be used to override the default behavior. Removable chips have a `),s(`i`,null,`tabindex`),c(` and focusable with the tab key. `)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`backspace`)]),s(`td`,null,`Hides removable.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`enter`)]),s(`td`,null,`Hides removable.`)])])])],-1)]]),_:1},16)}var T=f(C,[[`render`,w]]),E={data(){return{code:{basic:`
<Chip label="Action" />
<Chip label="Comedy" />
<Chip label="Mystery" />
<Chip label="Thriller" removable />
`,options:`
<template>
    <div class="card flex flex-wrap gap-2">
        <Chip label="Action" />
        <Chip label="Comedy" />
        <Chip label="Mystery" />
        <Chip label="Thriller" removable />
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-2">
        <Chip label="Action" />
        <Chip label="Comedy" />
        <Chip label="Mystery" />
        <Chip label="Thriller" removable />
    </div>
</template>

<script setup>

<\/script>
`}}}},D={class:`card flex flex-wrap gap-2`};function O(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A basic chip with a text is created with the `),s(`i`,null,`label`),c(` property. In addition when `),s(`i`,null,`removable`),c(` is added, a delete icon is displayed to remove a chip.`)],-1)]]),_:1},16),s(`div`,D,[u(y,{label:`Action`}),u(y,{label:`Comedy`}),u(y,{label:`Mystery`}),u(y,{label:`Thriller`,removable:``})]),u(b,{code:h.code},null,8,[`code`])],64)}var k=f(E,[[`render`,O]]),A={data(){return{code:{basic:`
<Chip label="Apple" icon="pi pi-apple" />
<Chip label="Facebook" icon="pi pi-facebook" />
<Chip label="Google" icon="pi pi-google" />
<Chip label="Microsoft" icon="pi pi-microsoft" removable />
<Chip label="GitHub" icon="pi pi-github" removable>
    <template #removeicon="{ removeCallback, keydownCallback }">
        <i class="pi pi-minus-circle" @click="removeCallback" @keydown="keydownCallback" />
    </template>
</Chip>
`,options:`
<template>
    <div class="card flex flex-wrap gap-2">
        <Chip label="Apple" icon="pi pi-apple" />
        <Chip label="Facebook" icon="pi pi-facebook" />
        <Chip label="Google" icon="pi pi-google" />
        <Chip label="Microsoft" icon="pi pi-microsoft" removable />
        <Chip label="GitHub" icon="pi pi-github" removable>
            <template #removeicon="{ removeCallback, keydownCallback }">
                <i class="pi pi-minus-circle" @click="removeCallback" @keydown="keydownCallback" />
            </template>
        </Chip>
    </div>
</template>
<script>

<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-2">
        <Chip label="Apple" icon="pi pi-apple" />
        <Chip label="Facebook" icon="pi pi-facebook" />
        <Chip label="Google" icon="pi pi-google" />
        <Chip label="Microsoft" icon="pi pi-microsoft" removable />
        <Chip label="GitHub" icon="pi pi-github" removable>
            <template #removeicon="{ removeCallback, keydownCallback }">
                <i class="pi pi-minus-circle" @click="removeCallback" @keydown="keydownCallback" />
            </template>
        </Chip>
    </div>
</template>
<script setup>

<\/script>
`}}}},j={class:`card flex flex-wrap gap-2`},M=[`onClick`,`onKeydown`];function N(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A font icon next to the label can be displayed with the `),s(`i`,null,`icon`),c(` property.`)],-1)]]),_:1},16),s(`div`,j,[u(y,{label:`Apple`,icon:`pi pi-apple`}),u(y,{label:`Facebook`,icon:`pi pi-facebook`}),u(y,{label:`Google`,icon:`pi pi-google`}),u(y,{label:`Microsoft`,icon:`pi pi-microsoft`,removable:``}),u(y,{label:`GitHub`,icon:`pi pi-github`,removable:``},{removeicon:t(({removeCallback:e,keydownCallback:t})=>[s(`i`,{class:`pi pi-minus-circle`,onClick:e,onKeydown:t},null,40,M)]),_:1})]),u(b,{code:h.code},null,8,[`code`])],64)}var P=f(A,[[`render`,N]]),F={data(){return{code:{basic:`
<Chip label="Amy Elsner" image="/images/avatar/amyelsner.png" />
<Chip label="Asiya Javayant" image="/images/avatar/asiyajavayant.png" />
<Chip label="Onyama Limba" image="/images/avatar/onyamalimba.png" />
<Chip label="Xuxue Feng" image="/images/avatar/xuxuefeng.png" removable />
`,options:`
<template>
    <div class="card flex flex-wrap gap-2">
        <Chip label="Amy Elsner" image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" />
        <Chip label="Asiya Javayant" image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" />
        <Chip label="Onyama Limba" image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" />
        <Chip label="Xuxue Feng" image="https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png" removable />
    </div>
</template>

<script >

<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-2">
        <Chip label="Amy Elsner" image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" />
        <Chip label="Asiya Javayant" image=https://primefaces.org/cdn/primevue"/images/avatar/asiyajavayant.png" />
        <Chip label="Onyama Limba" image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" />
        <Chip label="Xuxue Feng" image="https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png" removable />
    </div>
</template>

<script setup>

<\/script>
`}}}},I={class:`card flex flex-wrap gap-2`};function L(r,i,f,p,h,g){let _=m,y=d,b=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`The `),s(`i`,null,`image`),c(` property is used to display an image like an avatar.`)],-1)]]),_:1},16),s(`div`,I,[u(y,{label:`Amy Elsner`,image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`}),u(y,{label:`Asiya Javayant`,image:`https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png`}),u(y,{label:`Onyama Limba`,image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`}),u(y,{label:`Xuxue Feng`,image:`https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png`,removable:``})]),u(b,{code:h.code},null,8,[`code`])],64)}var R=f(F,[[`render`,L]]),z={data(){return{code:{basic:`
import Chip from '@wawjs/vue-prime/chip';
`}}}};function B(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var V=f(z,[[`render`,B]]),te={data(){return{code:{basic:`
<Chip class="py-0 pl-0 pr-4">
    <span class="bg-primary text-primary-contrast rounded-full w-8 h-8 flex items-center justify-center">P</span>
    <span class="ml-2 font-medium">PRIME</span>
</Chip>
`,options:`
<template>
    <div class="card">
        <Chip class="py-0 pl-0 pr-4">
            <span class="bg-primary text-primary-contrast rounded-full w-8 h-8 flex items-center justify-center">P</span>
            <span class="ml-2 font-medium">PRIME</span>
        </Chip>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card">
        <Chip class="py-0 pl-0 pr-4">
            <span class="bg-primary text-primary-contrast rounded-full w-8 h-8 flex items-center justify-center">P</span>
            <span class="ml-2 font-medium">PRIME</span>
        </Chip>
    </div>
</template>

<script setup>

<\/script>
`}}}},H={class:`card`};function U(r,i,c,f,p,h){let g=m,_=d,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`The default slot allows displaying custom content inside a chip.`,-1)]]),_:1},16),s(`div`,H,[u(_,{class:`py-0 pl-0 pr-4`},{default:t(()=>[...i[1]||=[s(`span`,{class:`bg-primary text-primary-contrast rounded-full w-8 h-8 flex items-center justify-center`},`P`,-1),s(`span`,{class:`ml-2 font-medium`},`PRIME`,-1)]]),_:1})]),u(y,{code:p.code},null,8,[`code`])],64)}var W=f(te,[[`render`,U]]),G={data(){return{docs:[{data:x(`Chip`),key:`Chip`}]}}},K={class:`flex flex-wrap gap-8`};function q(e,i,a,o,c,l){let f=d,p=ee;return n(),r(p,{docs:c.docs},{default:t(()=>[s(`div`,K,[u(f,{label:`Microsoft`,icon:`pi pi-microsoft`,removable:``}),u(f,{label:`Xuxue Feng`,image:`https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png`,removable:``})])]),_:1},8,[`docs`])}var J=f(G,[[`render`,q]]),Y={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:J},{id:`pt.doc.chip`,label:`Chip PT Options`,component:g,data:x(`Chip`)}]}}},X={class:`doc-main`};function Z(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,X,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Chip Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Q=f(Y,[[`render`,Z]]),ne={};function re(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ie=f(ne,[[`render`,re]]),ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`Chip`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:g,data:b(`Chip`)},{id:`theming.preset`,label:`Built-in Presets`,component:S,data:`chip`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ie}]}]}}},oe={class:`doc-main`};function $(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,oe,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Chip Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var se=f(ae,[[`render`,$]]),ce={data(){return{docs:[{id:`import`,label:`Import`,component:V},{id:`basic`,label:`Basic`,component:k},{id:`icon`,label:`Icon`,component:P},{id:`image`,label:`Image`,component:R},{id:`templatedoc`,label:`Template`,component:W},{id:`accessibility`,label:`Accessibility`,component:T}],ptComponent:Q,themingDoc:se}}};function le(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue Chip Component`,header:`Chip`,description:`Chip represents entities using icons, labels and images.`,componentDocs:o.docs,apiDocs:[`Chip`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ue=f(ce,[[`render`,le]]);export{ue as default};