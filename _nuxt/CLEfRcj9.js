//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,nr as d,pr as f,t as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./DOkw7HVA.js";import{t as ee}from"./BmvA2uTf.js";import{t as y}from"./D8n9uTMG.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as S,r as te,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={data(){return{code:{basic:`
<Button icon="pi pi-check" aria-label="Submit" />

<Button icon="pi pi-check" label="Submit" />

<Button class="youtube p-0" aria-label="Youtube">
    <i class="pi pi-youtube px-2"></i>
    <span class="px-4">Youtube</span>
</Button>
`}}}};function D(e,t,i,a,c,l){return u(),o(g,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:m(()=>[t[0]||=n(`h3`,null,`Screen Reader`,-1),t[1]||=n(`p`,null,[r(` Button component renders a native button element that implicitly includes any passed prop. Text to describe the button is defined with the `),n(`i`,null,`aria-label`),r(` prop, if not present `),n(`i`,null,`label`),r(` prop is used as the value. If the button is icon only or custom templating is used, it is recommended to use `),n(`i`,null,`aria-label`),r(` so that screen readers would be able to read the element properly. `)],-1),s(v,d({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=n(`h3`,null,`Keyboard Support`,-1),t[3]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus to the button.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Activates the button.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Activates the button.`)])])])],-1)]),_:1},16)}var O=c(E,[[`render`,D]]),k={data(){return{code:{basic:`
<Button type="button" label="Emails" badge="2" />
<Button type="button" label="Messages" icon="pi pi-users" badge="2" badgeSeverity="contrast" variant="outlined"  />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button type="button" label="Emails" badge="2" />
        <Button type="button" label="Messages" icon="pi pi-users" badge="2" badgeSeverity="contrast" variant="outlined"  />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button type="button" label="Emails" badge="2" />
        <Button type="button" label="Messages" icon="pi pi-users" badge="2" badgeSeverity="contrast" variant="outlined"  />
    </div>
</template>

<script setup>
<\/script>
`}}}},A={class:`card flex justify-center flex-wrap gap-4`};function j(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Buttons have built-in badge support with `),n(`i`,null,`badge`),r(` and `),n(`i`,null,`badgeSeverity`),r(` properties.`)],-1)]]),_:1},16),n(`div`,A,[s(p,{type:`button`,label:`Emails`,badge:`2`}),s(p,{type:`button`,label:`Messages`,icon:`pi pi-users`,badge:`2`,badgeSeverity:`contrast`,variant:`outlined`})]),s(v,{code:f.code},null,8,[`code`])],64)}var M=c(k,[[`render`,j]]),N={data(){return{code:{basic:`
<Button label="Submit" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Button label="Submit" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button label="Submit" />
    </div>
</template>

<script setup>
<\/script>
`}}}},P={class:`card flex justify-center`};function F(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Text to display on a button is defined with the `),n(`i`,null,`label`),r(` property.`)],-1)]]),_:1},16),n(`div`,P,[s(p,{label:`Submit`})]),s(v,{code:f.code},null,8,[`code`])],64)}var I=c(N,[[`render`,F]]),L={data(){return{code:{basic:`
<ButtonGroup>
    <Button label="Save" icon="pi pi-check" />
    <Button label="Delete" icon="pi pi-trash" />
    <Button label="Cancel" icon="pi pi-times" />
</ButtonGroup>
`,options:`
<template>
    <div class="card flex justify-center">
        <ButtonGroup>
            <Button label="Save" icon="pi pi-check" />
            <Button label="Delete" icon="pi pi-trash" />
            <Button label="Cancel" icon="pi pi-times" />
        </ButtonGroup>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <ButtonGroup>
            <Button label="Save" icon="pi pi-check" />
            <Button label="Delete" icon="pi pi-trash" />
            <Button label="Cancel" icon="pi pi-times" />
        </ButtonGroup>
    </div>
</template>

<script setup>
<\/script>
`}}}},R={class:`card flex justify-center`};function z(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Multiple buttons are grouped when wrapped inside an element with `),n(`i`,null,`ButtonGroup`),r(` component.`)],-1)]]),_:1},16),n(`div`,R,[s(ee,null,{default:m(()=>[s(p,{label:`Save`,icon:`pi pi-check`}),s(p,{label:`Delete`,icon:`pi pi-trash`}),s(p,{label:`Cancel`,icon:`pi pi-times`})]),_:1})]),s(v,{code:f.code},null,8,[`code`])],64)}var B=c(L,[[`render`,z]]),V={data(){return{code:{basic:`
<Button label="Submit" disabled />
`,options:`
<template>
    <div class="card flex justify-center">
        <Button label="Submit" disabled />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button label="Submit" disabled />
    </div>
</template>

<script setup>
<\/script>
`}}}},H={class:`card flex justify-center`};function U(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`When `),n(`i`,null,`disabled`),r(` is present, the element cannot be used.`)],-1)]]),_:1},16),n(`div`,H,[s(p,{label:`Submit`,disabled:``})]),s(v,{code:f.code},null,8,[`code`])],64)}var W=c(V,[[`render`,U]]),G={data(){return{code:{basic:`
<Button v-slot="slotProps" asChild>
    <button
        v-bind="slotProps.a11yAttrs"
        class="rounded-lg bg-gradient-to-br from-primary-400 to-primary-700 active:from-primary-700 active:to-primary-900 text-white border-none px-6 py-3 font-bold hover:ring-2 cursor-pointer ring-offset-2 ring-offset-surface-0 dark:ring-offset-surface-900 ring-primary transition-all"
    >
        SIGN UP
    </button>
</Button>
`,options:`
<template>
    <div class="card flex justify-center">
        <Button v-slot="slotProps" asChild>
            <button
                v-bind="slotProps.a11yAttrs"
                class="rounded-lg bg-gradient-to-br from-primary-400 to-primary-700 active:from-primary-700 active:to-primary-900 text-white border-none px-6 py-3 font-bold hover:ring-2 cursor-pointer ring-offset-2 ring-offset-surface-0 dark:ring-offset-surface-900 ring-primary transition-all"
            >
                SIGN UP
            </button>
        </Button>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button v-slot="slotProps" asChild>
            <button
                v-bind="slotProps.a11yAttrs"
                class="rounded-lg bg-gradient-to-br from-primary-400 to-primary-700 active:from-primary-700 active:to-primary-900 text-white border-none px-6 py-3 font-bold hover:ring-2 cursor-pointer ring-offset-2 ring-offset-surface-0 dark:ring-offset-surface-900 ring-primary transition-all"
            >
                SIGN UP
            </button>
        </Button>
    </div>
</template>

<script setup>
<\/script>
`}}}},K={class:`card flex justify-center`};function q(e,o,c,f,h,_){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Headless mode is enabled by adding the `),n(`i`,null,`asChild`),r(` property and defining your own UI element with the available bindings.`)],-1)]]),_:1},16),n(`div`,K,[s(p,{asChild:``},{default:m(e=>[n(`button`,d(e.a11yAttrs,{class:`rounded-lg bg-gradient-to-br from-primary-400 to-primary-700 active:from-primary-700 active:to-primary-900 text-white border-none px-6 py-3 font-bold hover:ring-2 cursor-pointer ring-offset-2 ring-offset-surface-0 dark:ring-offset-surface-900 ring-primary transition-all`}),` SIGN UP `,16)]),_:1})]),s(v,{code:h.code},null,8,[`code`])],64)}var J=c(G,[[`render`,q]]),Y={data(){return{size:`normal`,sizeOptions:[{label:`Small`,value:`small`},{label:`Normal`,value:`normal`},{label:`Large`,value:`large`}],code:{basic:`
<Button icon="pi pi-check" aria-label="Filter" />
<Button icon="pi pi-bookmark" severity="secondary" aria-label="Bookmark" />
<Button icon="pi pi-search" severity="success" aria-label="Search" />
<Button icon="pi pi-user" severity="info" aria-label="User" />
<Button icon="pi pi-bell" severity="warn" aria-label="Notification" />
<Button icon="pi pi-heart" severity="help" aria-label="Favorite" />
<Button icon="pi pi-times" severity="danger" aria-label="Cancel" />
<Button icon="pi pi-star" severity="contrast" aria-label="Star" />

<Button icon="pi pi-check" rounded aria-label="Filter" />
<Button icon="pi pi-bookmark" severity="secondary" rounded aria-label="Bookmark" />
<Button icon="pi pi-search" severity="success" rounded aria-label="Search" />
<Button icon="pi pi-user" severity="info" rounded aria-label="User" />
<Button icon="pi pi-bell" severity="warn" rounded aria-label="Notification" />
<Button icon="pi pi-heart" severity="help" rounded aria-label="Favorite" />
<Button icon="pi pi-times" severity="danger" rounded aria-label="Cancel" />
<Button icon="pi pi-star" severity="contrast" rounded aria-label="Star" />

<Button icon="pi pi-check" rounded variant="outlined" aria-label="Filter" />
<Button icon="pi pi-bookmark" severity="secondary" rounded variant="outlined" aria-label="Bookmark" />
<Button icon="pi pi-search" severity="success" rounded variant="outlined" aria-label="Search" />
<Button icon="pi pi-user" severity="info" rounded variant="outlined" aria-label="User" />
<Button icon="pi pi-bell" severity="warn" rounded variant="outlined" aria-label="Notification" />
<Button icon="pi pi-heart" severity="help" rounded variant="outlined" aria-label="Favorite" />
<Button icon="pi pi-times" severity="danger" rounded variant="outlined" aria-label="Cancel" />
<Button icon="pi pi-star" severity="contrast" rounded variant="outlined" aria-label="Star" />

<Button icon="pi pi-check" variant="text" raised rounded aria-label="Filter" />
<Button icon="pi pi-bookmark" severity="secondary" variant="text" raised rounded aria-label="Bookmark" />
<Button icon="pi pi-search" severity="success" variant="text" raised rounded aria-label="Search" />
<Button icon="pi pi-user" severity="info" variant="text" raised rounded aria-label="User" />
<Button icon="pi pi-bell" severity="warn" variant="text" raised rounded aria-label="Notification" />
<Button icon="pi pi-heart" severity="help" variant="text" raised rounded aria-label="Favorite" />
<Button icon="pi pi-times" severity="danger" variant="text" raised rounded aria-label="Cancel" />
<Button icon="pi pi-star" severity="contrast" variant="text" raised rounded aria-label="Star" />

<Button icon="pi pi-check" variant="text" rounded aria-label="Filter" />
<Button icon="pi pi-bookmark" severity="secondary" variant="text" rounded aria-label="Bookmark" />
<Button icon="pi pi-search" severity="success" variant="text" rounded aria-label="Search" />
<Button icon="pi pi-user" severity="info" variant="text" rounded aria-label="User" />
<Button icon="pi pi-bell" severity="warn" variant="text" rounded aria-label="Notification" />
<Button icon="pi pi-heart" severity="help" variant="text" rounded aria-label="Favorite" />
<Button icon="pi pi-times" severity="danger" variant="text" rounded aria-label="Cancel" />
<Button icon="pi pi-star" severity="contrast" variant="text" rounded aria-label="Star" />
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center mb-8">
            <SelectButton v-model="size" :options="sizeOptions" optionLabel="label" optionValue="value" dataKey="label" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" rounded aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" rounded aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" rounded aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" rounded aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" rounded aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" rounded aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" rounded aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" rounded aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" rounded variant="outlined" aria-label="Filter" :size="size" /> <Button icon="pi pi-bookmark" severity="secondary" rounded variant="outlined" aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" rounded variant="outlined" aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" rounded variant="outlined" aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" rounded variant="outlined" aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" rounded variant="outlined" aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" rounded variant="outlined" aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" rounded variant="outlined" aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" variant="text" raised rounded aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" variant="text" raised rounded aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" variant="text" raised rounded aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" variant="text" raised rounded aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" variant="text" raised rounded aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" variant="text" raised rounded aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" variant="text" raised rounded aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" variant="text" raised rounded aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4">
            <Button icon="pi pi-check" variant="text" rounded aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" variant="text" rounded aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" variant="text" rounded aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" variant="text" rounded aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" variant="text" rounded aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" variant="text" rounded aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" variant="text" rounded aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" variant="text" rounded aria-label="Star" :size="size" />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            size: 'normal',
            sizeOptions: [
                { label: 'Small', value: 'small' },
                { label: 'Normal', value: 'normal' },
                { label: 'Large', value: 'large' }
            ]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center mb-8">
            <SelectButton v-model="size" :options="sizeOptions" optionLabel="label" optionValue="value" dataKey="label" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" rounded aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" rounded aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" rounded aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" rounded aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" rounded aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" rounded aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" rounded aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" rounded aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" rounded variant="outlined" aria-label="Filter" :size="size" /> <Button icon="pi pi-bookmark" severity="secondary" rounded variant="outlined" aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" rounded variant="outlined" aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" rounded variant="outlined" aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" rounded variant="outlined" aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" rounded variant="outlined" aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" rounded variant="outlined" aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" rounded variant="outlined" aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4 mb-6">
            <Button icon="pi pi-check" variant="text" raised rounded aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" variant="text" raised rounded aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" variant="text" raised rounded aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" variant="text" raised rounded aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" variant="text" raised rounded aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" variant="text" raised rounded aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" variant="text" raised rounded aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" variant="text" raised rounded aria-label="Star" :size="size" />
        </div>

        <div class="flex flex-wrap justify-center gap-4">
            <Button icon="pi pi-check" variant="text" rounded aria-label="Filter" :size="size" />
            <Button icon="pi pi-bookmark" severity="secondary" variant="text" rounded aria-label="Bookmark" :size="size" />
            <Button icon="pi pi-search" severity="success" variant="text" rounded aria-label="Search" :size="size" />
            <Button icon="pi pi-user" severity="info" variant="text" rounded aria-label="User" :size="size" />
            <Button icon="pi pi-bell" severity="warn" variant="text" rounded aria-label="Notification" :size="size" />
            <Button icon="pi pi-heart" severity="help" variant="text" rounded aria-label="Favorite" :size="size" />
            <Button icon="pi pi-times" severity="danger" variant="text" rounded aria-label="Cancel" :size="size" />
            <Button icon="pi pi-star" severity="contrast" variant="text" rounded aria-label="Star" :size="size" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const size = ref('normal');
const sizeOptions = ref([
    { label: 'Small', value: 'small' },
    { label: 'Normal', value: 'normal' },
    { label: 'Large', value: 'large' }
]);
<\/script>
`}}}},X={class:`card`},Z={class:`flex justify-center mb-8`},Q={class:`flex flex-wrap justify-center gap-4 mb-6`},ne={class:`flex flex-wrap justify-center gap-4 mb-6`},re={class:`flex flex-wrap justify-center gap-4 mb-6`},ie={class:`flex flex-wrap justify-center gap-4 mb-6`},ae={class:`flex flex-wrap justify-center gap-4`};function oe(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[1]||=[n(`p`,null,`Buttons can have icons without labels.`,-1)]]),_:1},16),n(`div`,X,[n(`div`,Z,[s(y,{modelValue:f.size,"onUpdate:modelValue":o[0]||=e=>f.size=e,options:f.sizeOptions,optionLabel:`label`,optionValue:`value`,dataKey:`label`},null,8,[`modelValue`,`options`])]),n(`div`,Q,[s(p,{icon:`pi pi-check`,"aria-label":`Filter`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bookmark`,severity:`secondary`,"aria-label":`Bookmark`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-search`,severity:`success`,"aria-label":`Search`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-user`,severity:`info`,"aria-label":`User`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bell`,severity:`warn`,"aria-label":`Notification`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-heart`,severity:`help`,"aria-label":`Favorite`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-times`,severity:`danger`,"aria-label":`Cancel`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-star`,severity:`contrast`,"aria-label":`Star`,size:f.size},null,8,[`size`])]),n(`div`,ne,[s(p,{icon:`pi pi-check`,rounded:``,"aria-label":`Filter`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bookmark`,severity:`secondary`,rounded:``,"aria-label":`Bookmark`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-search`,severity:`success`,rounded:``,"aria-label":`Search`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-user`,severity:`info`,rounded:``,"aria-label":`User`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bell`,severity:`warn`,rounded:``,"aria-label":`Notification`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-heart`,severity:`help`,rounded:``,"aria-label":`Favorite`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-times`,severity:`danger`,rounded:``,"aria-label":`Cancel`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-star`,severity:`contrast`,rounded:``,"aria-label":`Star`,size:f.size},null,8,[`size`])]),n(`div`,re,[s(p,{icon:`pi pi-check`,rounded:``,variant:`outlined`,"aria-label":`Filter`,size:f.size},null,8,[`size`]),o[2]||=r(),s(p,{icon:`pi pi-bookmark`,severity:`secondary`,rounded:``,variant:`outlined`,"aria-label":`Bookmark`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-search`,severity:`success`,rounded:``,variant:`outlined`,"aria-label":`Search`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-user`,severity:`info`,rounded:``,variant:`outlined`,"aria-label":`User`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bell`,severity:`warn`,rounded:``,variant:`outlined`,"aria-label":`Notification`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-heart`,severity:`help`,rounded:``,variant:`outlined`,"aria-label":`Favorite`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-times`,severity:`danger`,rounded:``,variant:`outlined`,"aria-label":`Cancel`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-star`,severity:`contrast`,rounded:``,variant:`outlined`,"aria-label":`Star`,size:f.size},null,8,[`size`])]),n(`div`,ie,[s(p,{icon:`pi pi-check`,variant:`text`,raised:``,rounded:``,"aria-label":`Filter`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bookmark`,severity:`secondary`,variant:`text`,raised:``,rounded:``,"aria-label":`Bookmark`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-search`,severity:`success`,variant:`text`,raised:``,rounded:``,"aria-label":`Search`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-user`,severity:`info`,variant:`text`,raised:``,rounded:``,"aria-label":`User`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bell`,severity:`warn`,variant:`text`,raised:``,rounded:``,"aria-label":`Notification`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-heart`,severity:`help`,variant:`text`,raised:``,rounded:``,"aria-label":`Favorite`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-times`,severity:`danger`,variant:`text`,raised:``,rounded:``,"aria-label":`Cancel`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-star`,severity:`contrast`,variant:`text`,raised:``,rounded:``,"aria-label":`Star`,size:f.size},null,8,[`size`])]),n(`div`,ae,[s(p,{icon:`pi pi-check`,variant:`text`,rounded:``,"aria-label":`Filter`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bookmark`,severity:`secondary`,variant:`text`,rounded:``,"aria-label":`Bookmark`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-search`,severity:`success`,variant:`text`,rounded:``,"aria-label":`Search`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-user`,severity:`info`,variant:`text`,rounded:``,"aria-label":`User`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-bell`,severity:`warn`,variant:`text`,rounded:``,"aria-label":`Notification`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-heart`,severity:`help`,variant:`text`,rounded:``,"aria-label":`Favorite`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-times`,severity:`danger`,variant:`text`,rounded:``,"aria-label":`Cancel`,size:f.size},null,8,[`size`]),s(p,{icon:`pi pi-star`,severity:`contrast`,variant:`text`,rounded:``,"aria-label":`Star`,size:f.size},null,8,[`size`])])]),s(v,{code:f.code},null,8,[`code`])],64)}var se=c(Y,[[`render`,oe]]),ce={data(){return{code:{basic:`
<Button icon="pi pi-home" aria-label="Save" />
<Button label="Profile" icon="pi pi-user" />
<Button label="Save" icon="pi pi-check" iconPos="right" />
<Button label="Search" icon="pi pi-search" iconPos="top" />
<Button label="Update" icon="pi pi-refresh" iconPos="bottom" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <div class="flex flex-wrap gap-4 justify-center">
            <Button icon="pi pi-home" aria-label="Save" />
            <Button label="Profile" icon="pi pi-user" />
            <Button label="Save" icon="pi pi-check" iconPos="right" />
        </div>
        <div class="flex flex-wrap gap-4 justify-center">
            <Button label="Search" icon="pi pi-search" iconPos="top" />
            <Button label="Update" icon="pi pi-refresh" iconPos="bottom" />
        </div>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <div class="flex flex-wrap gap-4 justify-center">
            <Button icon="pi pi-home" aria-label="Save" />
            <Button label="Profile" icon="pi pi-user" />
            <Button label="Save" icon="pi pi-check" iconPos="right" />
        </div>
        <div class="flex flex-wrap gap-4 justify-center">
            <Button label="Search" icon="pi pi-search" iconPos="top" />
            <Button label="Update" icon="pi pi-refresh" iconPos="bottom" />
        </div>
    </div>
</template>

<script setup>
<\/script>
`}}}},le={class:`card flex flex-col items-center gap-4`},ue={class:`flex flex-wrap gap-4 justify-center`},de={class:`flex flex-wrap gap-4 justify-center`};function fe(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Icon of a button is specified with `),n(`i`,null,`icon`),r(` property and position is configured using `),n(`i`,null,`iconPos`),r(` attribute.`)],-1)]]),_:1},16),n(`div`,le,[n(`div`,ue,[s(p,{icon:`pi pi-home`,"aria-label":`Save`}),s(p,{label:`Profile`,icon:`pi pi-user`}),s(p,{label:`Save`,icon:`pi pi-check`,iconPos:`right`})]),n(`div`,de,[s(p,{label:`Search`,icon:`pi pi-search`,iconPos:`top`}),s(p,{label:`Update`,icon:`pi pi-refresh`,iconPos:`bottom`})])]),s(v,{code:f.code},null,8,[`code`])],64)}var pe=c(ce,[[`render`,fe]]),me={data(){return{code:{basic:`
import Button from '@wawjs/vue-prime/button';
`}}}};function he(e,n,r,o,c,d){return u(),t(a,null,[s(g,l(i(e.$attrs)),null,16),s(v,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ge=c(me,[[`render`,he]]),_e={data(){return{code:{basic:`
<Button label="Link" variant="link" />
<Button as="a" label="External" href="https://vuejs.org/" target="_blank" rel="noopener" />
<Button asChild v-slot="slotProps">
    <RouterLink to="/" :class="slotProps.class">Router</RouterLink>
</Button>
`,options:`
<template>
    <div class="card flex justify-center gap-4">
        <Button label="Link" variant="link" />
        <Button as="a" label="External" href="https://vuejs.org/" target="_blank" rel="noopener" />
        <Button asChild v-slot="slotProps">
            <RouterLink to="/" :class="slotProps.class">Router</RouterLink>
        </Button>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center gap-4">
        <Button label="Link" variant="link" />
        <Button as="a" label="External" href="https://vuejs.org/" target="_blank" rel="noopener" />
        <Button asChild v-slot="slotProps">
            <RouterLink to="/" :class="slotProps.class">Router</RouterLink>
        </Button>
    </div>
</template>

<script setup>
<\/script>
`}}}},ve={class:`card flex justify-center gap-4`};function ye(o,c,d,h,_,ee){let y=f(`RouterLink`);return u(),t(a,null,[s(g,l(i(o.$attrs)),{default:m(()=>[...c[0]||=[n(`p`,null,[r(`The button element can be displayed as a link element visually when the `),n(`i`,null,`link`),r(` property is present. If you need to customize the rendering, use the `),n(`i`,null,`as`),r(` to change the element or `),n(`i`,null,`asChild`),r(` for advanced templating.`)],-1)]]),_:1},16),n(`div`,ve,[s(p,{label:`Link`,variant:`link`}),s(p,{as:`a`,label:`External`,href:`https://vuejs.org/`,target:`_blank`,rel:`noopener`}),s(p,{asChild:``},{default:m(t=>[s(y,{to:`/`,class:e(t.class)},{default:m(()=>[...c[1]||=[r(`Router`,-1)]]),_:1},8,[`class`])]),_:1})]),s(v,{code:_.code},null,8,[`code`])],64)}var be=c(_e,[[`render`,ye]]),xe={data(){return{loading:!1,code:{basic:`
<Button type="button" label="Search" icon="pi pi-search" :loading="loading" @click="load" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Button type="button" label="Search" icon="pi pi-search" :loading="loading" @click="load" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            loading: false
        };
    },
    methods: {
        load() {
            this.loading = true;
            setTimeout(() => {
                this.loading = false;
            }, 2000);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button type="button" label="Search" icon="pi pi-search" :loading="loading" @click="load" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const loading = ref(false);

const load = () => {
    loading.value = true;
    setTimeout(() => {
        loading.value = false;
    }, 2000);
};
<\/script>
`}}},methods:{load(){this.loading=!0,setTimeout(()=>{this.loading=!1},2e3)}}},Se={class:`card flex justify-center`};function Ce(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Busy state is controlled with the `),n(`i`,null,`loading`),r(` property.`)],-1)]]),_:1},16),n(`div`,Se,[s(p,{type:`button`,label:`Search`,icon:`pi pi-check`,loading:f.loading,onClick:h.load},null,8,[`loading`,`onClick`])]),s(v,{code:f.code},null,8,[`code`])],64)}var we=c(xe,[[`render`,Ce]]),Te={data(){return{code:{basic:`
<Button label="Primary" variant="outlined" />
<Button label="Secondary" severity="secondary" variant="outlined" />
<Button label="Success" severity="success" variant="outlined" />
<Button label="Info" severity="info" variant="outlined" />
<Button label="Warn" severity="warn" variant="outlined" />
<Button label="Help" severity="help" variant="outlined" />
<Button label="Danger" severity="danger" variant="outlined" />
<Button label="Contrast" severity="contrast" variant="outlined" />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" variant="outlined" />
        <Button label="Secondary" severity="secondary" variant="outlined" />
        <Button label="Success" severity="success" variant="outlined" />
        <Button label="Info" severity="info" variant="outlined" />
        <Button label="Warn" severity="warn" variant="outlined" />
        <Button label="Help" severity="help" variant="outlined" />
        <Button label="Danger" severity="danger" variant="outlined" />
        <Button label="Contrast" severity="contrast" variant="outlined" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" variant="outlined" />
        <Button label="Secondary" severity="secondary" variant="outlined" />
        <Button label="Success" severity="success" variant="outlined" />
        <Button label="Info" severity="info" variant="outlined" />
        <Button label="Warn" severity="warn" variant="outlined" />
        <Button label="Help" severity="help" variant="outlined" />
        <Button label="Danger" severity="danger" variant="outlined" />
        <Button label="Contrast" severity="contrast" variant="outlined" />
    </div>
</template>

<script setup>
<\/script>
`}}}},Ee={class:`card flex justify-center flex-wrap gap-4`};function De(e,r,o,c,d,f){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...r[0]||=[n(`p`,null,`Outlined buttons display a border without a transparent background.`,-1)]]),_:1},16),n(`div`,Ee,[s(p,{label:`Primary`,variant:`outlined`}),s(p,{label:`Secondary`,severity:`secondary`,variant:`outlined`}),s(p,{label:`Success`,severity:`success`,variant:`outlined`}),s(p,{label:`Info`,severity:`info`,variant:`outlined`}),s(p,{label:`Warn`,severity:`warn`,variant:`outlined`}),s(p,{label:`Help`,severity:`help`,variant:`outlined`}),s(p,{label:`Danger`,severity:`danger`,variant:`outlined`}),s(p,{label:`Contrast`,severity:`contrast`,variant:`outlined`})]),s(v,{code:d.code},null,8,[`code`])],64)}var Oe=c(Te,[[`render`,De]]),ke={data(){return{code:{basic:`
<Button label="Primary" raised />
<Button label="Secondary" severity="secondary" raised />
<Button label="Success" severity="success" raised />
<Button label="Info" severity="info" raised />
<Button label="Warn" severity="warn" raised />
<Button label="Help" severity="help" raised />
<Button label="Danger" severity="danger" raised />
<Button label="Contrast" severity="contrast" raised />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" raised />
        <Button label="Secondary" severity="secondary" raised />
        <Button label="Success" severity="success" raised />
        <Button label="Info" severity="info" raised />
        <Button label="Warn" severity="warn" raised />
        <Button label="Help" severity="help" raised />
        <Button label="Danger" severity="danger" raised />
        <Button label="Contrast" severity="contrast" raised />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" raised />
        <Button label="Secondary" severity="secondary" raised />
        <Button label="Success" severity="success" raised />
        <Button label="Info" severity="info" raised />
        <Button label="Warn" severity="warn" raised />
        <Button label="Help" severity="help" raised />
        <Button label="Danger" severity="danger" raised />
        <Button label="Contrast" severity="contrast" raised />
    </div>
</template>

<script setup>
<\/script>
`}}}},Ae={class:`card flex justify-center flex-wrap gap-4`};function je(e,r,o,c,d,f){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...r[0]||=[n(`p`,null,`Raised buttons display a shadow to indicate elevation.`,-1)]]),_:1},16),n(`div`,Ae,[s(p,{label:`Primary`,raised:``}),s(p,{label:`Secondary`,severity:`secondary`,raised:``}),s(p,{label:`Success`,severity:`success`,raised:``}),s(p,{label:`Info`,severity:`info`,raised:``}),s(p,{label:`Warn`,severity:`warn`,raised:``}),s(p,{label:`Help`,severity:`help`,raised:``}),s(p,{label:`Danger`,severity:`danger`,raised:``}),s(p,{label:`Contrast`,severity:`contrast`,raised:``})]),s(v,{code:d.code},null,8,[`code`])],64)}var Me=c(ke,[[`render`,je]]),Ne={data(){return{code:{basic:`
<Button label="Primary" variant="text" raised />
<Button label="Secondary" severity="secondary" variant="text" raised />
<Button label="Success" severity="success" variant="text" raised />
<Button label="Info" severity="info" variant="text" raised />
<Button label="Warn" severity="warn" variant="text" raised />
<Button label="Help" severity="help" variant="text" raised />
<Button label="Danger" severity="danger" variant="text" raised />
<Button label="Contrast" severity="contrast" variant="text" raised />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" variant="text" raised />
        <Button label="Secondary" severity="secondary" variant="text" raised />
        <Button label="Success" severity="success" variant="text" raised />
        <Button label="Info" severity="info" variant="text" raised />
        <Button label="Warn" severity="warn" variant="text" raised />
        <Button label="Help" severity="help" variant="text" raised />
        <Button label="Danger" severity="danger" variant="text" raised />
        <Button label="Contrast" severity="contrast" variant="text" raised />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" variant="text" raised />
        <Button label="Secondary" severity="secondary" variant="text" raised />
        <Button label="Success" severity="success" variant="text" raised />
        <Button label="Info" severity="info" variant="text" raised />
        <Button label="Warn" severity="warn" variant="text" raised />
        <Button label="Help" severity="help" variant="text" raised />
        <Button label="Danger" severity="danger" variant="text" raised />
        <Button label="Contrast" severity="contrast" variant="text" raised />
    </div>
</template>

<script setup>
<\/script>
`}}}},Pe={class:`card flex justify-center flex-wrap gap-4`};function Fe(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Text buttons can be displayed elevated with the `),n(`i`,null,`raised`),r(` option.`)],-1)]]),_:1},16),n(`div`,Pe,[s(p,{label:`Primary`,variant:`text`,raised:``}),s(p,{label:`Secondary`,severity:`secondary`,variant:`text`,raised:``}),s(p,{label:`Success`,severity:`success`,variant:`text`,raised:``}),s(p,{label:`Info`,severity:`info`,variant:`text`,raised:``}),s(p,{label:`Warn`,severity:`warn`,variant:`text`,raised:``}),s(p,{label:`Help`,severity:`help`,variant:`text`,raised:``}),s(p,{label:`Danger`,severity:`danger`,variant:`text`,raised:``}),s(p,{label:`Contrast`,severity:`contrast`,variant:`text`,raised:``})]),s(v,{code:f.code},null,8,[`code`])],64)}var Ie=c(Ne,[[`render`,Fe]]),Le={data(){return{code:{basic:`
<Button label="Primary" rounded />
<Button label="Secondary" severity="secondary" rounded />
<Button label="Success" severity="success" rounded />
<Button label="Info" severity="info" rounded />
<Button label="Warn" severity="warn" rounded />
<Button label="Help" severity="help" rounded />
<Button label="Danger" severity="danger" rounded />
<Button label="Contrast" severity="contrast" rounded />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" rounded />
        <Button label="Secondary" severity="secondary" rounded />
        <Button label="Success" severity="success" rounded />
        <Button label="Info" severity="info" rounded />
        <Button label="Warn" severity="warn" rounded />
        <Button label="Help" severity="help" rounded />
        <Button label="Danger" severity="danger" rounded />
        <Button label="Contrast" severity="contrast" rounded />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" rounded />
        <Button label="Secondary" severity="secondary" rounded />
        <Button label="Success" severity="success" rounded />
        <Button label="Info" severity="info" rounded />
        <Button label="Warn" severity="warn" rounded />
        <Button label="Help" severity="help" rounded />
        <Button label="Danger" severity="danger" rounded />
        <Button label="Contrast" severity="contrast" rounded />
    </div>
</template>

<script setup>
<\/script>
`}}}},Re={class:`card flex justify-center flex-wrap gap-4`};function ze(e,r,o,c,d,f){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...r[0]||=[n(`p`,null,`Rounded buttons have a circular border radius.`,-1)]]),_:1},16),n(`div`,Re,[s(p,{label:`Primary`,rounded:``}),s(p,{label:`Secondary`,severity:`secondary`,rounded:``}),s(p,{label:`Success`,severity:`success`,rounded:``}),s(p,{label:`Info`,severity:`info`,rounded:``}),s(p,{label:`Warn`,severity:`warn`,rounded:``}),s(p,{label:`Help`,severity:`help`,rounded:``}),s(p,{label:`Danger`,severity:`danger`,rounded:``}),s(p,{label:`Contrast`,severity:`contrast`,rounded:``})]),s(v,{code:d.code},null,8,[`code`])],64)}var Be=c(Le,[[`render`,ze]]),Ve={data(){return{code:{basic:`
<Button label="Primary" />
<Button label="Secondary" severity="secondary" />
<Button label="Success" severity="success" />
<Button label="Info" severity="info" />
<Button label="Warn" severity="warn" />
<Button label="Help" severity="help" />
<Button label="Danger" severity="danger" />
<Button label="Contrast" severity="contrast" />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" />
        <Button label="Secondary" severity="secondary" />
        <Button label="Success" severity="success" />
        <Button label="Info" severity="info" />
        <Button label="Warn" severity="warn" />
        <Button label="Help" severity="help" />
        <Button label="Danger" severity="danger" />
        <Button label="Contrast" severity="contrast" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" />
        <Button label="Secondary" severity="secondary" />
        <Button label="Success" severity="success" />
        <Button label="Info" severity="info" />
        <Button label="Warn" severity="warn" />
        <Button label="Help" severity="help" />
        <Button label="Danger" severity="danger" />
        <Button label="Contrast" severity="contrast" />
    </div>
</template>

<script setup>
<\/script>
`}}}},He={class:`card flex justify-center flex-wrap gap-4`};function Ue(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`severity`),r(` property defines the variant of a button.`)],-1)]]),_:1},16),n(`div`,He,[s(p,{label:`Primary`}),s(p,{label:`Secondary`,severity:`secondary`}),s(p,{label:`Success`,severity:`success`}),s(p,{label:`Info`,severity:`info`}),s(p,{label:`Warn`,severity:`warn`}),s(p,{label:`Help`,severity:`help`}),s(p,{label:`Danger`,severity:`danger`}),s(p,{label:`Contrast`,severity:`contrast`})]),s(v,{code:f.code},null,8,[`code`])],64)}var We=c(Ve,[[`render`,Ue]]),Ge={data(){return{code:{basic:`
<Button label="Small" icon="pi pi-check" size="small" />
<Button label="Normal" icon="pi pi-check" />
<Button label="Large" icon="pi pi-check" size="large" />
`,options:`
<template>
    <div class="card flex flex-wrap items-center justify-center gap-4">
        <Button label="Small" icon="pi pi-check" size="small" />
        <Button label="Normal" icon="pi pi-check" />
        <Button label="Large" icon="pi pi-check" size="large" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap items-center justify-center gap-4">
        <Button label="Small" icon="pi pi-check" size="small" />
        <Button label="Normal" icon="pi pi-check" />
        <Button label="Large" icon="pi pi-check" size="large" />
    </div>
</template>

<script setup>
<\/script>
`}}}},Ke={class:`card flex flex-wrap items-center justify-center gap-4`};function qe(e,o,c,d,f,h){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(`Button provides `),n(`i`,null,`small`),r(` and `),n(`i`,null,`large`),r(` sizes as alternatives to the base.`)],-1)]]),_:1},16),n(`div`,Ke,[s(p,{label:`Small`,icon:`pi pi-check`,size:`small`}),s(p,{label:`Normal`,icon:`pi pi-check`}),s(p,{label:`Large`,icon:`pi pi-check`,size:`large`})]),s(v,{code:f.code},null,8,[`code`])],64)}var Je=c(Ge,[[`render`,qe]]),Ye={data(){return{code:{basic:`
<Button variant="outlined" class="!border-2">
    <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="..." fill="var(--p-primary-color)" />
        <path d="..." fill="var(--p-text-color)" />
    </svg>
</Button>
`,options:`
<template>
    <div class="card flex justify-center">
        <Button variant="outlined" class="!border-2">
            <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                    fill="var(--p-primary-color)"
                />
                <path
                    d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                    fill="var(--p-text-color)"
                />
            </svg>
        </Button>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Button variant="outlined" class="!border-2">
            <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                    fill="var(--p-primary-color)"
                />
                <path
                    d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                    fill="var(--p-text-color)"
                />
            </svg>
        </Button>
    </div>
</template>

<script setup>
<\/script>
`}}}},Xe={class:`card flex justify-center`};function Ze(e,r,o,c,d,f){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...r[0]||=[n(`p`,null,`Custom content inside a button is defined as children.`,-1)]]),_:1},16),n(`div`,Xe,[s(p,{variant:`outlined`,class:`!border-2`},{default:m(()=>[...r[1]||=[n(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[n(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),n(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),_:1})]),s(v,{code:d.code},null,8,[`code`])],64)}var Qe=c(Ye,[[`render`,Ze]]),$e={data(){return{code:{basic:`
<Button label="Primary" variant="text" />
<Button label="Secondary" severity="secondary" variant="text" />
<Button label="Success" severity="success" variant="text" />
<Button label="Info" severity="info" variant="text" />
<Button label="Warn" severity="warn" variant="text" />
<Button label="Help" severity="help" variant="text" />
<Button label="Danger" severity="danger" variant="text" />
<Button label="Contrast" severity="contrast" variant="text" />
`,options:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" variant="text" />
        <Button label="Secondary" severity="secondary" variant="text" />
        <Button label="Success" severity="success" variant="text" />
        <Button label="Info" severity="info" variant="text" />
        <Button label="Warn" severity="warn" variant="text" />
        <Button label="Help" severity="help" variant="text" />
        <Button label="Danger" severity="danger" variant="text" />
        <Button label="Contrast" severity="contrast" variant="text" />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center flex-wrap gap-4">
        <Button label="Primary" variant="text" />
        <Button label="Secondary" severity="secondary" variant="text" />
        <Button label="Success" severity="success" variant="text" />
        <Button label="Info" severity="info" variant="text" />
        <Button label="Warn" severity="warn" variant="text" />
        <Button label="Help" severity="help" variant="text" />
        <Button label="Danger" severity="danger" variant="text" />
        <Button label="Contrast" severity="contrast" variant="text" />
    </div>
</template>

<script setup>
<\/script>
`}}}},et={class:`card flex justify-center flex-wrap gap-4`};function tt(e,r,o,c,d,f){return u(),t(a,null,[s(g,l(i(e.$attrs)),{default:m(()=>[...r[0]||=[n(`p`,null,`Text buttons are displayed as textual elements.`,-1)]]),_:1},16),n(`div`,et,[s(p,{label:`Primary`,variant:`text`}),s(p,{label:`Secondary`,severity:`secondary`,variant:`text`}),s(p,{label:`Success`,severity:`success`,variant:`text`}),s(p,{label:`Info`,severity:`info`,variant:`text`}),s(p,{label:`Warn`,severity:`warn`,variant:`text`}),s(p,{label:`Help`,severity:`help`,variant:`text`}),s(p,{label:`Danger`,severity:`danger`,variant:`text`}),s(p,{label:`Contrast`,severity:`contrast`,variant:`text`})]),s(v,{code:d.code},null,8,[`code`])],64)}var $=c($e,[[`render`,tt]]),nt={data(){return{docs:[{data:C(`Button`),key:`Button`}]}}};function rt(e,t,n,r,i,a){return u(),o(w,{docs:i.docs},{default:m(()=>[s(p,{label:`Profile`,icon:`pi pi-user`,severity:`secondary`,badge:`2`,badgeSeverity:`contrast`})]),_:1},8,[`docs`])}var it=c(nt,[[`render`,rt]]),at={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:it},{id:`pt.doc.button`,label:`Button PT Options`,component:b,data:C(`Button`)}]}}},ot={class:`doc-main`};function st(e,r,i,o,c,l){return u(),t(a,null,[n(`div`,ot,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Button Pass Through`)],-1),s(h,{docs:c.docs},null,8,[`docs`])]),s(_,{docs:c.docs},null,8,[`docs`])],64)}var ct=c(at,[[`render`,st]]),lt={};function ut(e,t){return u(),o(g,l(i(e.$attrs)),{default:m(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var dt=c(lt,[[`render`,ut]]),ft={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.button`,label:`Button CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:S(`Button`)},{id:`theming.classes.buttongroup`,label:`ButtonGroup CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:S(`ButtonGroup`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:te(`Button`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`button`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:dt}]}]}}},pt={class:`doc-main`};function mt(e,r,i,o,c,l){return u(),t(a,null,[n(`div`,pt,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Button Theming`)],-1),s(h,{docs:c.docs},null,8,[`docs`])]),s(_,{docs:c.docs},null,8,[`docs`])],64)}var ht=c(ft,[[`render`,mt]]),gt={data(){return{docs:[{id:`import`,label:`Import`,component:ge},{id:`basic`,label:`Basic`,component:I},{id:`icons`,label:`Icons`,component:pe},{id:`loading`,label:`Loading`,component:we},{id:`link`,label:`Link`,component:be},{id:`severity`,label:`Severity`,component:We},{id:`disabled`,label:`Disabled`,component:W},{id:`raised`,label:`Raised`,component:Me},{id:`rounded`,label:`Rounded`,component:Be},{id:`text`,label:`Text`,component:$},{id:`raisedtext`,label:`Raised Text`,component:Ie},{id:`outlined`,label:`Outlined`,component:Oe},{id:`icononly`,label:`Icon Only`,component:se},{id:`badge`,label:`Badge`,component:M},{id:`buttongroup`,label:`Button Group`,component:B},{id:`sizes`,label:`Sizes`,component:Je},{id:`template`,label:`Template`,component:Qe},{id:`headless`,label:`Headless`,component:J},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:ct,themingDoc:ht}}};function _t(e,t,n,r,i,a){return u(),o(x,{title:`Vue Button Component`,header:`Button`,description:`Button is an extension to standard input element with icons and theming.`,componentDocs:i.docs,apiDocs:[`Button`,`ButtonGroup`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var vt=c(gt,[[`render`,_t]]);export{vt as default};