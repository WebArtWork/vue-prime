//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./5zATjEy1.js";import{t as g}from"./DOkw7HVA.js";import{r as _,t as v}from"./CX0eGGVu.js";import{n as ee,r as y,t as b}from"./BVho7Rb6.js";import{t as x}from"./DPxNq1LU.js";import{t as S}from"./D16u7m1l.js";var C={};function w(e,r){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Chip uses the `),t(`i`,null,`label`),n(` property as the default `),t(`i`,null,`aria-label`),n(`, since any attribute is passed to the root element `),t(`i`,null,`aria-labelledby`),n(` or `),t(`i`,null,`aria-label`),n(` can be used to override the default behavior. Removable chips have a `),t(`i`,null,`tabindex`),n(` and focusable with the tab key. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`backspace`)]),t(`td`,null,`Hides removable.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Hides removable.`)])])])],-1)]]),_:1},16)}var T=s(C,[[`render`,w]]),E={data(){return{code:{basic:`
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
`}}}},D={class:`card flex flex-wrap gap-2`};function O(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`A basic chip with a text is created with the `),t(`i`,null,`label`),n(` property. In addition when `),t(`i`,null,`removable`),n(` is added, a delete icon is displayed to remove a chip.`)],-1)]]),_:1},16),t(`div`,D,[o(h,{label:`Action`}),o(h,{label:`Comedy`}),o(h,{label:`Mystery`}),o(h,{label:`Thriller`,removable:``})]),o(g,{code:m.code},null,8,[`code`])],64)}var k=s(E,[[`render`,O]]),A={data(){return{code:{basic:`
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
`}}}},j={class:`card flex flex-wrap gap-2`},M=[`onClick`,`onKeydown`];function N(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`A font icon next to the label can be displayed with the `),t(`i`,null,`icon`),n(` property.`)],-1)]]),_:1},16),t(`div`,j,[o(h,{label:`Apple`,icon:`pi pi-apple`}),o(h,{label:`Facebook`,icon:`pi pi-facebook`}),o(h,{label:`Google`,icon:`pi pi-google`}),o(h,{label:`Microsoft`,icon:`pi pi-microsoft`,removable:``}),o(h,{label:`GitHub`,icon:`pi pi-github`,removable:``},{removeicon:d(({removeCallback:e,keydownCallback:n})=>[t(`i`,{class:`pi pi-minus-circle`,onClick:e,onKeydown:n},null,40,M)]),_:1})]),o(g,{code:m.code},null,8,[`code`])],64)}var P=s(A,[[`render`,N]]),F={data(){return{code:{basic:`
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
`}}}},I={class:`card flex flex-wrap gap-2`};function L(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`The `),t(`i`,null,`image`),n(` property is used to display an image like an avatar.`)],-1)]]),_:1},16),t(`div`,I,[o(h,{label:`Amy Elsner`,image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`}),o(h,{label:`Asiya Javayant`,image:`https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png`}),o(h,{label:`Onyama Limba`,image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`}),o(h,{label:`Xuxue Feng`,image:`https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png`,removable:``})]),o(g,{code:m.code},null,8,[`code`])],64)}var R=s(F,[[`render`,L]]),te={data(){return{code:{basic:`
import Chip from '@wawjs/vue-prime/chip';
`}}}};function z(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(g,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var B=s(te,[[`render`,z]]),V={data(){return{code:{basic:`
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
`}}}},H={class:`card`};function U(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`The default slot allows displaying custom content inside a chip.`,-1)]]),_:1},16),t(`div`,H,[o(h,{class:`py-0 pl-0 pr-4`},{default:d(()=>[...a[1]||=[t(`span`,{class:`bg-primary text-primary-contrast rounded-full w-8 h-8 flex items-center justify-center`},`P`,-1),t(`span`,{class:`ml-2 font-medium`},`PRIME`,-1)]]),_:1})]),o(g,{code:f.code},null,8,[`code`])],64)}var W=s(V,[[`render`,U]]),G={data(){return{docs:[{data:b(`Chip`),key:`Chip`}]}}},K={class:`flex flex-wrap gap-8`};function q(e,n,r,i,s,c){return l(),a(x,{docs:s.docs},{default:d(()=>[t(`div`,K,[o(h,{label:`Microsoft`,icon:`pi pi-microsoft`,removable:``}),o(h,{label:`Xuxue Feng`,image:`https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png`,removable:``})])]),_:1},8,[`docs`])}var J=s(G,[[`render`,q]]),Y={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:J},{id:`pt.doc.chip`,label:`Chip PT Options`,component:_,data:b(`Chip`)}]}}},X={class:`doc-main`};function Z(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,X,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Chip Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var Q=s(Y,[[`render`,Z]]),ne={};function re(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ie=s(ne,[[`render`,re]]),ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:ee(`Chip`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:y(`Chip`)},{id:`theming.preset`,label:`Built-in Presets`,component:S,data:`chip`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ie}]}]}}},oe={class:`doc-main`};function $(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,oe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Chip Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var se=s(ae,[[`render`,$]]),ce={data(){return{docs:[{id:`import`,label:`Import`,component:B},{id:`basic`,label:`Basic`,component:k},{id:`icon`,label:`Icon`,component:P},{id:`image`,label:`Image`,component:R},{id:`templatedoc`,label:`Template`,component:W},{id:`accessibility`,label:`Accessibility`,component:T}],ptComponent:Q,themingDoc:se}}};function le(e,t,n,r,i,o){return l(),a(v,{title:`Vue Chip Component`,header:`Chip`,description:`Chip represents entities using icons, labels and images.`,componentDocs:i.docs,apiDocs:[`Chip`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ue=s(ce,[[`render`,le]]);export{ue as default};