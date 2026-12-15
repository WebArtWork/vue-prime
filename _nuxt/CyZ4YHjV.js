//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,t as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./BrwbOp32.js";import{t as _}from"./DNhZyKK3.js";import{t as v}from"./CXb2Ka0N.js";import{t as y}from"./CedwN2Mo.js";import{t as ee}from"./BStuD3Ql.js";import{t as b}from"./DOkw7HVA.js";import{t as x}from"./DEJ96EHj.js";import{r as S,t as C}from"./CX0eGGVu.js";import{n as w,r as T,t as E}from"./BVho7Rb6.js";import{t as D}from"./DPxNq1LU.js";import{t as O}from"./D16u7m1l.js";var k={};function A(e,r){return l(),a(m,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Toolbar uses `),t(`i`,null,`toolbar`),n(` role to the root element, `),t(`i`,null,`aria-orientation`),n(` is not included as it defaults to "horizontal". Any valid attribute is passed to the root element so you may add additional properties like `),t(`i`,null,`aria-labelledby`),n(` to define the element if required. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements. Arbitrary content can be placed with templating and elements like buttons inside should follow the page tab sequence.`,-1)]]),_:1},16)}var j=s(k,[[`render`,A]]),M={data(){return{items:[{label:`Update`,icon:`pi pi-refresh`},{label:`Delete`,icon:`pi pi-times`}],code:{basic:`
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
`}}}},N={class:`card`};function P(a,s,u,p,h,x){return l(),e(i,null,[o(m,c(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Toolbar provides `),t(`i`,null,`start`),n(`, `),t(`i`,null,`center`),n(` and `),t(`i`,null,`end`),n(` properties to place content at these sections.`)],-1)]]),_:1},16),t(`div`,N,[o(g,null,{start:f(()=>[o(d,{icon:`pi pi-plus`,class:`mr-2`,severity:`secondary`,text:``}),o(d,{icon:`pi pi-print`,class:`mr-2`,severity:`secondary`,text:``}),o(d,{icon:`pi pi-upload`,severity:`secondary`,text:``})]),center:f(()=>[o(_,null,{default:f(()=>[o(v,null,{default:f(()=>[...s[1]||=[t(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),o(y,{placeholder:`Search`})]),_:1})]),end:f(()=>[o(ee,{label:`Save`,model:h.items},null,8,[`model`])]),_:1})]),o(b,{code:h.code},null,8,[`code`])],64)}var F=s(M,[[`render`,P]]),I={data(){return{code:{basic:`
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
`}}}},L={class:`card`},R={class:`flex items-center gap-2`},z={viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,style:{width:`2rem`,"margin-right":`1rem`}},B={class:`flex items-center gap-2`};function V(n,a,s,u,p,h){return l(),e(i,null,[o(m,c(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`A customized toolbar with navigation bar functionality.`,-1)]]),_:1},16),t(`div`,L,[o(g,{style:{"border-radius":`3rem`,padding:`1rem 1rem 1rem 1.5rem`}},{start:f(()=>[t(`div`,R,[(l(),e(`svg`,z,[...a[1]||=[t(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-text-color)`},null,-1),t(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`transparent`},null,-1)]])),o(d,{label:`Files`,text:``,plain:``}),o(d,{label:`Edit`,text:``,plain:``}),o(d,{label:`View`,text:``,plain:``})])]),end:f(()=>[t(`div`,B,[o(d,{label:`Share`,severity:`contrast`,size:`small`}),o(x,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,style:{width:`32px`,height:`32px`}})])]),_:1})]),o(b,{code:p.code},null,8,[`code`])],64)}var H=s(I,[[`render`,V]]),te={data(){return{code:{basic:`
import Toolbar from '@wawjs/vue-prime/toolbar';
`}}}};function U(t,n,a,s,u,d){return l(),e(i,null,[o(m,c(r(t.$attrs)),null,16),o(b,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var W=s(te,[[`render`,U]]),G={data(){return{docs:[{data:E(`Toolbar`),key:`Toolbar`}]}}};function K(e,n,r,i,s,c){return l(),a(D,{docs:s.docs},{default:f(()=>[o(g,{class:`w-full`},{start:f(()=>[o(d,{icon:`pi pi-plus`,class:`mr-2`,severity:`secondary`,text:``}),o(d,{icon:`pi pi-print`,class:`mr-2`,severity:`secondary`,text:``}),o(d,{icon:`pi pi-upload`,severity:`secondary`,text:``})]),center:f(()=>[o(_,null,{default:f(()=>[o(v,null,{default:f(()=>[...n[0]||=[t(`i`,{class:`pi pi-search`},null,-1)]]),_:1}),o(y,{placeholder:`Search`})]),_:1})]),end:f(()=>[o(d,{label:`Save`})]),_:1})]),_:1},8,[`docs`])}var q=s(G,[[`render`,K]]),J={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:q},{id:`pt.doc.toolbar`,label:`Toolbar PT Options`,component:S,data:E(`Toolbar`)}]}}},Y={class:`doc-main`};function X(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Y,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Toolbar Pass Through`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var Z=s(J,[[`render`,X]]),Q={};function ne(e,i){return l(),a(m,c(r(e.$attrs)),{default:f(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var re=s(Q,[[`render`,ne]]),ie={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:w(`Toolbar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:T(`Toolbar`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`toolbar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:re}]}]}}},ae={class:`doc-main`};function oe(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,ae,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Toolbar Theming`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var $=s(ie,[[`render`,oe]]),se={data(){return{docs:[{id:`import`,label:`Import`,component:W},{id:`basic`,label:`Basic`,component:F},{id:`custom`,label:`Custom`,component:H},{id:`accessibility`,label:`Accessibility`,component:j}],ptComponent:Z,themingDoc:$}}};function ce(e,t,n,r,i,o){return l(),a(C,{title:`Vue Toolbar Component`,header:`Toolbar`,description:`Toolbar is a grouping component for buttons and other content.`,componentDocs:i.docs,apiDocs:[`Toolbar`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var le=s(se,[[`render`,ce]]);export{le as default};