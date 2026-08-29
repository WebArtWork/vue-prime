import{H as e,Mt as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./DNh9U49b.js";import{t as m}from"./NsQ0n4af.js";import{t as h}from"./BDNMzG2s.js";import{t as g}from"#entry";import{n as _,r as v,t as y}from"./YJ0vMrr-.js";import{n as b,t as x}from"./UnDkH7mC.js";import{t as S}from"./DL-XYGXz.js";import{n as C,r as ee,t as w}from"./Dnb0vtka.js";import{t as te}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={data(){return{code:{basic:`
<Button icon="pi pi-check" aria-label="Submit" />

<Button icon="pi pi-check" label="Submit" />

<Button class="youtube p-0" aria-label="Youtube">
    <i class="pi pi-youtube px-2"></i>
    <span class="px-4">Youtube</span>
</Button>
`}}}};function D(e,t,n,s,c,d){let p=S,m=v;return i(),a(m,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[t[0]||=l(`h3`,null,`Screen Reader`,-1),t[1]||=l(`p`,null,[u(` Button component renders a native button element that implicitly includes any passed prop. Text to describe the button is defined with the `),l(`i`,null,`aria-label`),u(` prop, if not present `),l(`i`,null,`label`),u(` prop is used as the value. If the button is icon only or custom templating is used, it is recommended to use `),l(`i`,null,`aria-label`),u(` so that screen readers would be able to read the element properly. `)],-1),f(p,o({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),t[2]||=l(`h3`,null,`Keyboard Support`,-1),t[3]||=l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Moves focus to the button.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`Activates the button.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`Activates the button.`)])])])],-1)]),_:1},16)}var O=h(E,[[`render`,D]]),k={data(){return{code:{basic:`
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
`}}}},A={class:`card flex justify-center flex-wrap gap-4`};function j(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Buttons have built-in badge support with `),l(`i`,null,`badge`),u(` and `),l(`i`,null,`badgeSeverity`),u(` properties.`)],-1)]]),_:1},16),l(`div`,A,[f(_,{type:`button`,label:`Emails`,badge:`2`}),f(_,{type:`button`,label:`Messages`,icon:`pi pi-users`,badge:`2`,badgeSeverity:`contrast`,variant:`outlined`})]),f(y,{code:p.code},null,8,[`code`])],64)}var M=h(k,[[`render`,j]]),N={data(){return{code:{basic:`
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
`}}}},P={class:`card flex justify-center`};function F(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Text to display on a button is defined with the `),l(`i`,null,`label`),u(` property.`)],-1)]]),_:1},16),l(`div`,P,[f(_,{label:`Submit`})]),f(y,{code:p.code},null,8,[`code`])],64)}var I=h(N,[[`render`,F]]),L={data(){return{code:{basic:`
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
`}}}},R={class:`card flex justify-center`};function z(e,t,a,o,m,h){let _=v,y=g,b=p,x=S;return i(),s(c,null,[f(_,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Multiple buttons are grouped when wrapped inside an element with `),l(`i`,null,`ButtonGroup`),u(` component.`)],-1)]]),_:1},16),l(`div`,R,[f(b,null,{default:r(()=>[f(y,{label:`Save`,icon:`pi pi-check`}),f(y,{label:`Delete`,icon:`pi pi-trash`}),f(y,{label:`Cancel`,icon:`pi pi-times`})]),_:1})]),f(x,{code:m.code},null,8,[`code`])],64)}var B=h(L,[[`render`,z]]),V={data(){return{code:{basic:`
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
`}}}},H={class:`card flex justify-center`};function U(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`When `),l(`i`,null,`disabled`),u(` is present, the element cannot be used.`)],-1)]]),_:1},16),l(`div`,H,[f(_,{label:`Submit`,disabled:``})]),f(y,{code:p.code},null,8,[`code`])],64)}var W=h(V,[[`render`,U]]),G={data(){return{code:{basic:`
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
`}}}},K={class:`card flex justify-center`};function q(e,t,a,p,m,h){let _=v,y=g,b=S;return i(),s(c,null,[f(_,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Headless mode is enabled by adding the `),l(`i`,null,`asChild`),u(` property and defining your own UI element with the available bindings.`)],-1)]]),_:1},16),l(`div`,K,[f(y,{asChild:``},{default:r(e=>[l(`button`,o(e.a11yAttrs,{class:`rounded-lg bg-gradient-to-br from-primary-400 to-primary-700 active:from-primary-700 active:to-primary-900 text-white border-none px-6 py-3 font-bold hover:ring-2 cursor-pointer ring-offset-2 ring-offset-surface-0 dark:ring-offset-surface-900 ring-primary transition-all`}),` SIGN UP `,16)]),_:1})]),f(b,{code:m.code},null,8,[`code`])],64)}var J=h(G,[[`render`,q]]),Y={data(){return{size:`normal`,sizeOptions:[{label:`Small`,value:`small`},{label:`Normal`,value:`normal`},{label:`Large`,value:`large`}],code:{basic:`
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
`}}}},X={class:`card`},Z={class:`flex justify-center mb-8`},Q={class:`flex flex-wrap justify-center gap-4 mb-6`},ne={class:`flex flex-wrap justify-center gap-4 mb-6`},re={class:`flex flex-wrap justify-center gap-4 mb-6`},ie={class:`flex flex-wrap justify-center gap-4 mb-6`},ae={class:`flex flex-wrap justify-center gap-4`};function oe(e,t,a,o,p,h){let _=v,y=m,b=g,x=S;return i(),s(c,null,[f(_,n(d(e.$attrs)),{default:r(()=>[...t[1]||=[l(`p`,null,`Buttons can have icons without labels.`,-1)]]),_:1},16),l(`div`,X,[l(`div`,Z,[f(y,{modelValue:p.size,"onUpdate:modelValue":t[0]||=e=>p.size=e,options:p.sizeOptions,optionLabel:`label`,optionValue:`value`,dataKey:`label`},null,8,[`modelValue`,`options`])]),l(`div`,Q,[f(b,{icon:`pi pi-check`,"aria-label":`Filter`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bookmark`,severity:`secondary`,"aria-label":`Bookmark`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-search`,severity:`success`,"aria-label":`Search`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-user`,severity:`info`,"aria-label":`User`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bell`,severity:`warn`,"aria-label":`Notification`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-heart`,severity:`help`,"aria-label":`Favorite`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-times`,severity:`danger`,"aria-label":`Cancel`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-star`,severity:`contrast`,"aria-label":`Star`,size:p.size},null,8,[`size`])]),l(`div`,ne,[f(b,{icon:`pi pi-check`,rounded:``,"aria-label":`Filter`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bookmark`,severity:`secondary`,rounded:``,"aria-label":`Bookmark`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-search`,severity:`success`,rounded:``,"aria-label":`Search`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-user`,severity:`info`,rounded:``,"aria-label":`User`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bell`,severity:`warn`,rounded:``,"aria-label":`Notification`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-heart`,severity:`help`,rounded:``,"aria-label":`Favorite`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-times`,severity:`danger`,rounded:``,"aria-label":`Cancel`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-star`,severity:`contrast`,rounded:``,"aria-label":`Star`,size:p.size},null,8,[`size`])]),l(`div`,re,[f(b,{icon:`pi pi-check`,rounded:``,variant:`outlined`,"aria-label":`Filter`,size:p.size},null,8,[`size`]),t[2]||=u(),f(b,{icon:`pi pi-bookmark`,severity:`secondary`,rounded:``,variant:`outlined`,"aria-label":`Bookmark`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-search`,severity:`success`,rounded:``,variant:`outlined`,"aria-label":`Search`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-user`,severity:`info`,rounded:``,variant:`outlined`,"aria-label":`User`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bell`,severity:`warn`,rounded:``,variant:`outlined`,"aria-label":`Notification`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-heart`,severity:`help`,rounded:``,variant:`outlined`,"aria-label":`Favorite`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-times`,severity:`danger`,rounded:``,variant:`outlined`,"aria-label":`Cancel`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-star`,severity:`contrast`,rounded:``,variant:`outlined`,"aria-label":`Star`,size:p.size},null,8,[`size`])]),l(`div`,ie,[f(b,{icon:`pi pi-check`,variant:`text`,raised:``,rounded:``,"aria-label":`Filter`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bookmark`,severity:`secondary`,variant:`text`,raised:``,rounded:``,"aria-label":`Bookmark`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-search`,severity:`success`,variant:`text`,raised:``,rounded:``,"aria-label":`Search`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-user`,severity:`info`,variant:`text`,raised:``,rounded:``,"aria-label":`User`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bell`,severity:`warn`,variant:`text`,raised:``,rounded:``,"aria-label":`Notification`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-heart`,severity:`help`,variant:`text`,raised:``,rounded:``,"aria-label":`Favorite`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-times`,severity:`danger`,variant:`text`,raised:``,rounded:``,"aria-label":`Cancel`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-star`,severity:`contrast`,variant:`text`,raised:``,rounded:``,"aria-label":`Star`,size:p.size},null,8,[`size`])]),l(`div`,ae,[f(b,{icon:`pi pi-check`,variant:`text`,rounded:``,"aria-label":`Filter`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bookmark`,severity:`secondary`,variant:`text`,rounded:``,"aria-label":`Bookmark`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-search`,severity:`success`,variant:`text`,rounded:``,"aria-label":`Search`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-user`,severity:`info`,variant:`text`,rounded:``,"aria-label":`User`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-bell`,severity:`warn`,variant:`text`,rounded:``,"aria-label":`Notification`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-heart`,severity:`help`,variant:`text`,rounded:``,"aria-label":`Favorite`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-times`,severity:`danger`,variant:`text`,rounded:``,"aria-label":`Cancel`,size:p.size},null,8,[`size`]),f(b,{icon:`pi pi-star`,severity:`contrast`,variant:`text`,rounded:``,"aria-label":`Star`,size:p.size},null,8,[`size`])])]),f(x,{code:p.code},null,8,[`code`])],64)}var se=h(Y,[[`render`,oe]]),ce={data(){return{code:{basic:`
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
`}}}},le={class:`card flex flex-col items-center gap-4`},ue={class:`flex flex-wrap gap-4 justify-center`},de={class:`flex flex-wrap gap-4 justify-center`};function fe(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Icon of a button is specified with `),l(`i`,null,`icon`),u(` property and position is configured using `),l(`i`,null,`iconPos`),u(` attribute.`)],-1)]]),_:1},16),l(`div`,le,[l(`div`,ue,[f(_,{icon:`pi pi-home`,"aria-label":`Save`}),f(_,{label:`Profile`,icon:`pi pi-user`}),f(_,{label:`Save`,icon:`pi pi-check`,iconPos:`right`})]),l(`div`,de,[f(_,{label:`Search`,icon:`pi pi-search`,iconPos:`top`}),f(_,{label:`Update`,icon:`pi pi-refresh`,iconPos:`bottom`})])]),f(y,{code:p.code},null,8,[`code`])],64)}var pe=h(ce,[[`render`,fe]]),me={data(){return{code:{basic:`
import Button from '@wawjs/vue-prime/button';
`}}}};function he(e,t,r,a,o,l){let u=v,p=S;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ge=h(me,[[`render`,he]]),_e={data(){return{code:{basic:`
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
`}}}},ve={class:`card flex justify-center gap-4`};function ye(a,o,p,m,h,_){let y=v,b=g,x=e(`RouterLink`),C=S;return i(),s(c,null,[f(y,n(d(a.$attrs)),{default:r(()=>[...o[0]||=[l(`p`,null,[u(`The button element can be displayed as a link element visually when the `),l(`i`,null,`link`),u(` property is present. If you need to customize the rendering, use the `),l(`i`,null,`as`),u(` to change the element or `),l(`i`,null,`asChild`),u(` for advanced templating.`)],-1)]]),_:1},16),l(`div`,ve,[f(b,{label:`Link`,variant:`link`}),f(b,{as:`a`,label:`External`,href:`https://vuejs.org/`,target:`_blank`,rel:`noopener`}),f(b,{asChild:``},{default:r(e=>[f(x,{to:`/`,class:t(e.class)},{default:r(()=>[...o[1]||=[u(`Router`,-1)]]),_:1},8,[`class`])]),_:1})]),f(C,{code:h.code},null,8,[`code`])],64)}var be=h(_e,[[`render`,ye]]),xe={data(){return{loading:!1,code:{basic:`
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
`}}},methods:{load(){this.loading=!0,setTimeout(()=>{this.loading=!1},2e3)}}},Se={class:`card flex justify-center`};function Ce(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Busy state is controlled with the `),l(`i`,null,`loading`),u(` property.`)],-1)]]),_:1},16),l(`div`,Se,[f(_,{type:`button`,label:`Search`,icon:`pi pi-check`,loading:p.loading,onClick:m.load},null,8,[`loading`,`onClick`])]),f(y,{code:p.code},null,8,[`code`])],64)}var we=h(xe,[[`render`,Ce]]),Te={data(){return{code:{basic:`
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
`}}}},Ee={class:`card flex justify-center flex-wrap gap-4`};function De(e,t,a,o,u,p){let m=v,h=g,_=S;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Outlined buttons display a border without a transparent background.`,-1)]]),_:1},16),l(`div`,Ee,[f(h,{label:`Primary`,variant:`outlined`}),f(h,{label:`Secondary`,severity:`secondary`,variant:`outlined`}),f(h,{label:`Success`,severity:`success`,variant:`outlined`}),f(h,{label:`Info`,severity:`info`,variant:`outlined`}),f(h,{label:`Warn`,severity:`warn`,variant:`outlined`}),f(h,{label:`Help`,severity:`help`,variant:`outlined`}),f(h,{label:`Danger`,severity:`danger`,variant:`outlined`}),f(h,{label:`Contrast`,severity:`contrast`,variant:`outlined`})]),f(_,{code:u.code},null,8,[`code`])],64)}var Oe=h(Te,[[`render`,De]]),ke={data(){return{code:{basic:`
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
`}}}},Ae={class:`card flex justify-center flex-wrap gap-4`};function je(e,t,a,o,u,p){let m=v,h=g,_=S;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Raised buttons display a shadow to indicate elevation.`,-1)]]),_:1},16),l(`div`,Ae,[f(h,{label:`Primary`,raised:``}),f(h,{label:`Secondary`,severity:`secondary`,raised:``}),f(h,{label:`Success`,severity:`success`,raised:``}),f(h,{label:`Info`,severity:`info`,raised:``}),f(h,{label:`Warn`,severity:`warn`,raised:``}),f(h,{label:`Help`,severity:`help`,raised:``}),f(h,{label:`Danger`,severity:`danger`,raised:``}),f(h,{label:`Contrast`,severity:`contrast`,raised:``})]),f(_,{code:u.code},null,8,[`code`])],64)}var Me=h(ke,[[`render`,je]]),Ne={data(){return{code:{basic:`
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
`}}}},Pe={class:`card flex justify-center flex-wrap gap-4`};function Fe(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Text buttons can be displayed elevated with the `),l(`i`,null,`raised`),u(` option.`)],-1)]]),_:1},16),l(`div`,Pe,[f(_,{label:`Primary`,variant:`text`,raised:``}),f(_,{label:`Secondary`,severity:`secondary`,variant:`text`,raised:``}),f(_,{label:`Success`,severity:`success`,variant:`text`,raised:``}),f(_,{label:`Info`,severity:`info`,variant:`text`,raised:``}),f(_,{label:`Warn`,severity:`warn`,variant:`text`,raised:``}),f(_,{label:`Help`,severity:`help`,variant:`text`,raised:``}),f(_,{label:`Danger`,severity:`danger`,variant:`text`,raised:``}),f(_,{label:`Contrast`,severity:`contrast`,variant:`text`,raised:``})]),f(y,{code:p.code},null,8,[`code`])],64)}var Ie=h(Ne,[[`render`,Fe]]),Le={data(){return{code:{basic:`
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
`}}}},Re={class:`card flex justify-center flex-wrap gap-4`};function ze(e,t,a,o,u,p){let m=v,h=g,_=S;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Rounded buttons have a circular border radius.`,-1)]]),_:1},16),l(`div`,Re,[f(h,{label:`Primary`,rounded:``}),f(h,{label:`Secondary`,severity:`secondary`,rounded:``}),f(h,{label:`Success`,severity:`success`,rounded:``}),f(h,{label:`Info`,severity:`info`,rounded:``}),f(h,{label:`Warn`,severity:`warn`,rounded:``}),f(h,{label:`Help`,severity:`help`,rounded:``}),f(h,{label:`Danger`,severity:`danger`,rounded:``}),f(h,{label:`Contrast`,severity:`contrast`,rounded:``})]),f(_,{code:u.code},null,8,[`code`])],64)}var Be=h(Le,[[`render`,ze]]),Ve={data(){return{code:{basic:`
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
`}}}},He={class:`card flex justify-center flex-wrap gap-4`};function Ue(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`The `),l(`i`,null,`severity`),u(` property defines the variant of a button.`)],-1)]]),_:1},16),l(`div`,He,[f(_,{label:`Primary`}),f(_,{label:`Secondary`,severity:`secondary`}),f(_,{label:`Success`,severity:`success`}),f(_,{label:`Info`,severity:`info`}),f(_,{label:`Warn`,severity:`warn`}),f(_,{label:`Help`,severity:`help`}),f(_,{label:`Danger`,severity:`danger`}),f(_,{label:`Contrast`,severity:`contrast`})]),f(y,{code:p.code},null,8,[`code`])],64)}var We=h(Ve,[[`render`,Ue]]),Ge={data(){return{code:{basic:`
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
`}}}},Ke={class:`card flex flex-wrap items-center justify-center gap-4`};function qe(e,t,a,o,p,m){let h=v,_=g,y=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Button provides `),l(`i`,null,`small`),u(` and `),l(`i`,null,`large`),u(` sizes as alternatives to the base.`)],-1)]]),_:1},16),l(`div`,Ke,[f(_,{label:`Small`,icon:`pi pi-check`,size:`small`}),f(_,{label:`Normal`,icon:`pi pi-check`}),f(_,{label:`Large`,icon:`pi pi-check`,size:`large`})]),f(y,{code:p.code},null,8,[`code`])],64)}var Je=h(Ge,[[`render`,qe]]),Ye={data(){return{code:{basic:`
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
`}}}},Xe={class:`card flex justify-center`};function Ze(e,t,a,o,u,p){let m=v,h=g,_=S;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Custom content inside a button is defined as children.`,-1)]]),_:1},16),l(`div`,Xe,[f(h,{variant:`outlined`,class:`!border-2`},{default:r(()=>[...t[1]||=[l(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},[l(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),l(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),_:1})]),f(_,{code:u.code},null,8,[`code`])],64)}var Qe=h(Ye,[[`render`,Ze]]),$e={data(){return{code:{basic:`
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
`}}}},et={class:`card flex justify-center flex-wrap gap-4`};function tt(e,t,a,o,u,p){let m=v,h=g,_=S;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Text buttons are displayed as textual elements.`,-1)]]),_:1},16),l(`div`,et,[f(h,{label:`Primary`,variant:`text`}),f(h,{label:`Secondary`,severity:`secondary`,variant:`text`}),f(h,{label:`Success`,severity:`success`,variant:`text`}),f(h,{label:`Info`,severity:`info`,variant:`text`}),f(h,{label:`Warn`,severity:`warn`,variant:`text`}),f(h,{label:`Help`,severity:`help`,variant:`text`}),f(h,{label:`Danger`,severity:`danger`,variant:`text`}),f(h,{label:`Contrast`,severity:`contrast`,variant:`text`})]),f(_,{code:u.code},null,8,[`code`])],64)}var $=h($e,[[`render`,tt]]),nt={data(){return{docs:[{data:w(`Button`),key:`Button`}]}}};function rt(e,t,n,o,s,c){let l=g,u=te;return i(),a(u,{docs:s.docs},{default:r(()=>[f(l,{label:`Profile`,icon:`pi pi-user`,severity:`secondary`,badge:`2`,badgeSeverity:`contrast`})]),_:1},8,[`docs`])}var it=h(nt,[[`render`,rt]]),at={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:it},{id:`pt.doc.button`,label:`Button PT Options`,component:b,data:w(`Button`)}]}}},ot={class:`doc-main`};function st(e,t,n,r,a,o){let u=_,d=y;return i(),s(c,null,[l(`div`,ot,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Button Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ct=h(at,[[`render`,st]]),lt={};function ut(e,t){let o=v;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var dt=h(lt,[[`render`,ut]]),ft={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.button`,label:`Button CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:C(`Button`)},{id:`theming.classes.buttongroup`,label:`ButtonGroup CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:C(`ButtonGroup`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:ee(`Button`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`button`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:dt}]}]}}},pt={class:`doc-main`};function mt(e,t,n,r,a,o){let u=_,d=y;return i(),s(c,null,[l(`div`,pt,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`Button Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ht=h(ft,[[`render`,mt]]),gt={data(){return{docs:[{id:`import`,label:`Import`,component:ge},{id:`basic`,label:`Basic`,component:I},{id:`icons`,label:`Icons`,component:pe},{id:`loading`,label:`Loading`,component:we},{id:`link`,label:`Link`,component:be},{id:`severity`,label:`Severity`,component:We},{id:`disabled`,label:`Disabled`,component:W},{id:`raised`,label:`Raised`,component:Me},{id:`rounded`,label:`Rounded`,component:Be},{id:`text`,label:`Text`,component:$},{id:`raisedtext`,label:`Raised Text`,component:Ie},{id:`outlined`,label:`Outlined`,component:Oe},{id:`icononly`,label:`Icon Only`,component:se},{id:`badge`,label:`Badge`,component:M},{id:`buttongroup`,label:`Button Group`,component:B},{id:`sizes`,label:`Sizes`,component:Je},{id:`template`,label:`Template`,component:Qe},{id:`headless`,label:`Headless`,component:J},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:ct,themingDoc:ht}}};function _t(e,t,n,r,o,s){let c=x;return i(),a(c,{title:`Vue Button Component`,header:`Button`,description:`Button is an extension to standard input element with icons and theming.`,componentDocs:o.docs,apiDocs:[`Button`,`ButtonGroup`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var vt=h(gt,[[`render`,_t]]);export{vt as default};