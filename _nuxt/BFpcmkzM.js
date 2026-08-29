import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./DIQzvK5r.js";import{t as f}from"./5-WTSFJy.js";import{t as p}from"./Bu2I9Izl.js";import{t as m}from"./RMlO15Lo.js";import{t as h}from"./DmRFSoMT.js";import{t as g}from"./BDNMzG2s.js";import{t as _}from"#entry";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{n as x,t as S}from"./UnDkH7mC.js";import{t as C}from"./DL-XYGXz.js";import{n as w,r as T,t as E}from"./Dnb0vtka.js";import{t as D}from"./CIbnC4CV.js";import{t as O}from"./CiMBWsLk.js";import{t as k}from"./B8sfRYd1.js";var A={};function ee(e,a){let o=y;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Toolbar uses `),s(`i`,null,`toolbar`),c(` role to the root element, `),s(`i`,null,`aria-orientation`),c(` is not included as it defaults to "horizontal". Any valid attribute is passed to the root element so you may add additional properties like `),s(`i`,null,`aria-labelledby`),c(` to define the element if required. `)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements. Arbitrary content can be placed with templating and elements like buttons inside should follow the page tab sequence.`,-1)]]),_:1},16)}var j=g(A,[[`render`,ee]]),M={data(){return{items:[{label:`Update`,icon:`pi pi-refresh`},{label:`Delete`,icon:`pi pi-times`}],code:{basic:`
<Toolbar>
    <template #start>
        <Button icon="pi pi-plus" class="mr-2" severity="secondary" text />
        <Button icon="pi pi-print" class="mr-2" severity="secondary" text />
        <Button icon="pi pi-upload" severity="secondary" text />
    </template>

    <template #center>
        <IconField>
            <InputIcon>
                <i class="pi pi-search" />
            </InputIcon>
            <InputText placeholder="Search" />
        </IconField>
    </template>

    <template #end> <SplitButton label="Save" :model="items"></SplitButton></template>
</Toolbar>
`,options:`
<template>
    <div class="card">
        <Toolbar>
            <template #start>
                <Button icon="pi pi-plus" class="mr-2" severity="secondary" text />
                <Button icon="pi pi-print" class="mr-2" severity="secondary" text />
                <Button icon="pi pi-upload" severity="secondary" text />
            </template>

            <template #center>
                <IconField>
                    <InputIcon>
                        <i class="pi pi-search" />
                    </InputIcon>
                    <InputText placeholder="Search" />
                </IconField>
            </template>

            <template #end> <SplitButton label="Save" :model="items"></SplitButton></template>
        </Toolbar>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Update',
                    icon: 'pi pi-refresh'
                },
                {
                    label: 'Delete',
                    icon: 'pi pi-times'
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toolbar>
            <template #start>
                <Button icon="pi pi-plus" class="mr-2" severity="secondary" text />
                <Button icon="pi pi-print" class="mr-2" severity="secondary" text />
                <Button icon="pi pi-upload" severity="secondary" text />
            </template>

            <template #center>
                <IconField>
                    <InputIcon>
                        <i class="pi pi-search" />
                    </InputIcon>
                    <InputText placeholder="Search" />
                </IconField>
            </template>

            <template #end> <SplitButton label="Save" :model="items"></SplitButton></template>
        </Toolbar>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const items = ref([
    {
        label: 'Update',
        icon: 'pi pi-refresh'
    },
    {
        label: 'Delete',
        icon: 'pi pi-times'
    }
])
<\/script>
`}}}},N={class:`card`};function P(r,i,d,g,v,b){let x=y,S=_,w=k,T=p,E=f,D=m,O=h,A=C;return n(),a(o,null,[u(x,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Toolbar provides `),s(`i`,null,`start`),c(`, `),s(`i`,null,`center`),c(` and `),s(`i`,null,`end`),c(` properties to place content at these sections.`)],-1)]]),_:1},16),s(`div`,N,[u(O,null,{start:t(()=>[u(S,{icon:`pi pi-plus`,class:`mr-2`,severity:`secondary`,text:``}),u(S,{icon:`pi pi-print`,class:`mr-2`,severity:`secondary`,text:``}),u(S,{icon:`pi pi-upload`,severity:`secondary`,text:``})]),center:t(()=>[u(E,null,{default:t(()=>[u(w,null,{default:t(()=>[...i[1]||=[s(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),u(T,{placeholder:`Search`})]),_:1})]),end:t(()=>[u(D,{label:`Save`,model:v.items},null,8,[`model`])]),_:1})]),u(A,{code:v.code},null,8,[`code`])],64)}var F=g(M,[[`render`,P]]),I={data(){return{code:{basic:`
<Toolbar style="border-radius: 3rem; padding: 1rem 1rem 1rem 1.5rem">
    <template #start>
        <div class="flex items-center gap-2">
            <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="..." fill="var(--p-text-color)" />
                <path d="..." fill="transparent" />
            </svg>
            <Button label="Files" text plain />
            <Button label="Edit" text plain />
            <Button label="View" text plain />
        </div>
    </template>

    <template #end>
        <div class="flex items-center gap-2">
            <Button label="Share" severity="contrast" size="small" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" style="width: 32px; height: 32px" />
        </div>
    </template>
</Toolbar>
`,options:`
<template>
    <div class="card">
        <Toolbar style="border-radius: 3rem; padding: 1rem 1rem 1rem 1.5rem">
            <template #start>
                <div class="flex items-center gap-2">
                    <svg viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 2rem; margin-right: 1rem">
                        <path
                            d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                            fill="var(--p-text-color)"
                        />
                        <path
                            d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                            fill="transparent"
                        />
                    </svg>
                    <Button label="Files" text plain />
                    <Button label="Edit" text plain />
                    <Button label="View" text plain />
                </div>
            </template>

            <template #end>
                <div class="flex items-center gap-2">
                    <Button label="Share" severity="contrast" size="small" />
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" style="width: 32px; height: 32px" />
                </div>
            </template>
        </Toolbar>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toolbar style="border-radius: 3rem; padding: 1rem 1rem 1rem 1.5rem">
            <template #start>
                <div class="flex items-center gap-2">
                    <svg viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 2rem; margin-right: 1rem">
                        <path
                            d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                            fill="var(--p-text-color)"
                        />
                        <path
                            d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                            fill="transparent"
                        />
                    </svg>
                    <Button label="Files" text plain />
                    <Button label="Edit" text plain />
                    <Button label="View" text plain />
                </div>
            </template>

            <template #end>
                <div class="flex items-center gap-2">
                    <Button label="Share" severity="contrast" size="small" />
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" style="width: 32px; height: 32px" />
                </div>
            </template>
        </Toolbar>
    </div>
</template>

<script setup>
<\/script>
`}}}},L={class:`card`},R={class:`flex items-center gap-2`},z={viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,style:{width:`2rem`,"margin-right":`1rem`}},B={class:`flex items-center gap-2`};function V(r,i,c,f,p,m){let g=y,v=_,b=d,x=h,S=C;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`A customized toolbar with navigation bar functionality.`,-1)]]),_:1},16),s(`div`,L,[u(x,{style:{"border-radius":`3rem`,padding:`1rem 1rem 1rem 1.5rem`}},{start:t(()=>[s(`div`,R,[(n(),a(`svg`,z,[...i[1]||=[s(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-text-color)`},null,-1),s(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`transparent`},null,-1)]])),u(v,{label:`Files`,text:``,plain:``}),u(v,{label:`Edit`,text:``,plain:``}),u(v,{label:`View`,text:``,plain:``})])]),end:t(()=>[s(`div`,B,[u(v,{label:`Share`,severity:`contrast`,size:`small`}),u(b,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,style:{width:`32px`,height:`32px`}})])]),_:1})]),u(S,{code:p.code},null,8,[`code`])],64)}var H=g(I,[[`render`,V]]),U={data(){return{code:{basic:`
import Toolbar from '@wawjs/vue-prime/toolbar';
`}}}};function W(t,r,i,s,c,d){let f=y,p=C;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var G=g(U,[[`render`,W]]),K={data(){return{docs:[{data:E(`Toolbar`),key:`Toolbar`}]}}};function q(e,i,a,o,c,l){let d=_,m=k,g=p,v=f,y=h,b=D;return n(),r(b,{docs:c.docs},{default:t(()=>[u(y,{class:`w-full`},{start:t(()=>[u(d,{icon:`pi pi-plus`,class:`mr-2`,severity:`secondary`,text:``}),u(d,{icon:`pi pi-print`,class:`mr-2`,severity:`secondary`,text:``}),u(d,{icon:`pi pi-upload`,severity:`secondary`,text:``})]),center:t(()=>[u(v,null,{default:t(()=>[u(m,null,{default:t(()=>[...i[0]||=[s(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),u(g,{placeholder:`Search`})]),_:1})]),end:t(()=>[u(d,{label:`Save`})]),_:1})]),_:1},8,[`docs`])}var J=g(K,[[`render`,q]]),Y={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:J},{id:`pt.doc.toolbar`,label:`Toolbar PT Options`,component:x,data:E(`Toolbar`)}]}}},X={class:`doc-main`};function Z(e,t,r,i,c,l){let d=v,f=b;return n(),a(o,null,[s(`div`,X,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Toolbar Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Q=g(Y,[[`render`,Z]]),te={};function ne(i,a){let o=y;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var re=g(te,[[`render`,ne]]),ie={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:w(`Toolbar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:T(`Toolbar`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`toolbar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:re}]}]}}},ae={class:`doc-main`};function oe(e,t,r,i,c,l){let d=v,f=b;return n(),a(o,null,[s(`div`,ae,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Toolbar Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var $=g(ie,[[`render`,oe]]),se={data(){return{docs:[{id:`import`,label:`Import`,component:G},{id:`basic`,label:`Basic`,component:F},{id:`custom`,label:`Custom`,component:H},{id:`accessibility`,label:`Accessibility`,component:j}],ptComponent:Q,themingDoc:$}}};function ce(e,t,i,a,o,s){let c=S;return n(),r(c,{title:`Vue Toolbar Component`,header:`Toolbar`,description:`Toolbar is a grouping component for buttons and other content.`,componentDocs:o.docs,apiDocs:[`Toolbar`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var le=g(se,[[`render`,ce]]);export{le as default};