//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./Czugk6LB.js";import{t as g}from"./DOkw7HVA.js";import{t as _}from"./X1UB6ddv.js";import{n as v}from"./BcI9fDTK.js";import{r as y,t as ee}from"./CX0eGGVu.js";import{n as te,r as b,t as x}from"./BVho7Rb6.js";import{t as S}from"./DPxNq1LU.js";import{t as C}from"./D16u7m1l.js";var w={};function T(e,r){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Skeleton uses `),t(`i`,null,`aria-hidden`),n(` as "true" so that it gets ignored by screen readers, any valid attribute is passed to the root element so you may customize it further if required. If multiple skeletons are grouped inside a container, you may use `),t(`i`,null,`aria-busy`),n(` on the container element as well to indicate the loading process. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`p`,null,`Component does not include any interactive elements.`)],-1)]]),_:1},16)}var E=s(w,[[`render`,T]]),D={data(){return{code:{basic:`
<div class="rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900">
    <div class="flex mb-4">
        <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
        <div>
            <Skeleton width="10rem" class="mb-2"></Skeleton>
            <Skeleton width="5rem" class="mb-2"></Skeleton>
            <Skeleton height=".5rem"></Skeleton>
        </div>
    </div>
    <Skeleton width="100%" height="150px"></Skeleton>
    <div class="flex justify-between mt-4">
        <Skeleton width="4rem" height="2rem"></Skeleton>
        <Skeleton width="4rem" height="2rem"></Skeleton>
    </div>
</div>
`,options:`
<template>
    <div class="card">
        <div class="rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900">
            <div class="flex mb-4">
                <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                <div>
                    <Skeleton width="10rem" class="mb-2"></Skeleton>
                    <Skeleton width="5rem" class="mb-2"></Skeleton>
                    <Skeleton height=".5rem"></Skeleton>
                </div>
            </div>
            <Skeleton width="100%" height="150px"></Skeleton>
            <div class="flex justify-between mt-4">
                <Skeleton width="4rem" height="2rem"></Skeleton>
                <Skeleton width="4rem" height="2rem"></Skeleton>
            </div>
        </div>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900">
            <div class="flex mb-4">
                <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                <div>
                    <Skeleton width="10rem" class="mb-2"></Skeleton>
                    <Skeleton width="5rem" class="mb-2"></Skeleton>
                    <Skeleton height=".5rem"></Skeleton>
                </div>
            </div>
            <Skeleton width="100%" height="150px"></Skeleton>
            <div class="flex justify-between mt-4">
                <Skeleton width="4rem" height="2rem"></Skeleton>
                <Skeleton width="4rem" height="2rem"></Skeleton>
            </div>
        </div>
    </div>
</template>

<script setup>
<\/script>
`}}}},O={class:`card`},k={class:`rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900`},A={class:`flex mb-4`},j={class:`flex justify-between mt-4`};function M(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Sample card implementation using different Skeleton components and Tailwind CSS utilities.`,-1)]]),_:1},16),t(`div`,O,[t(`div`,k,[t(`div`,A,[o(h,{shape:`circle`,size:`4rem`,class:`mr-2`}),t(`div`,null,[o(h,{width:`10rem`,class:`mb-2`}),o(h,{width:`5rem`,class:`mb-2`}),o(h,{height:`.5rem`})])]),o(h,{width:`100%`,height:`150px`}),t(`div`,j,[o(h,{width:`4rem`,height:`2rem`}),o(h,{width:`4rem`,height:`2rem`})])])]),o(g,{code:f.code},null,8,[`code`])],64)}var N=s(D,[[`render`,M]]),P={data(){return{code:{basic:`
<DataTable :value="products">
    <Column field="code" header="Code">
        <template #body>
            <Skeleton></Skeleton>
        </template>
    </Column>
    <Column field="name" header="Name">
        <template #body>
            <Skeleton></Skeleton>
        </template>
    </Column>
    <Column field="category" header="Category">
        <template #body>
            <Skeleton></Skeleton>
        </template>
    </Column>
    <Column field="quantity" header="Quantity">
        <template #body>
            <Skeleton></Skeleton>
        </template>
    </Column>
</DataTable>
`,options:`
<template>
    <div class="card">
        <DataTable :value="products">
            <Column field="code" header="Code">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
            <Column field="name" header="Name">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
            <Column field="category" header="Category">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
            <Column field="quantity" header="Quantity">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script>
export default {
    data() {
        return {
            products: new Array(4)
        };
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <DataTable :value="products">
            <Column field="code" header="Code">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
            <Column field="name" header="Name">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
            <Column field="category" header="Category">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
            <Column field="quantity" header="Quantity">
                <template #body>
                    <Skeleton></Skeleton>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const products = ref(new Array(4));
<\/script>
`},products:[,,,,]}}},F={class:`card`};function I(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Sample DataTable implementation using different Skeleton components and Tailwind CSS utilities.`,-1)]]),_:1},16),t(`div`,F,[o(_,{value:f.products},{default:d(()=>[o(v,{field:`code`,header:`Code`},{body:d(()=>[o(h)]),_:1}),o(v,{field:`name`,header:`Name`},{body:d(()=>[o(h)]),_:1}),o(v,{field:`category`,header:`Category`},{body:d(()=>[o(h)]),_:1}),o(v,{field:`quantity`,header:`Quantity`},{body:d(()=>[o(h)]),_:1})]),_:1},8,[`value`])]),o(g,{code:f.code},null,8,[`code`])],64)}var L=s(P,[[`render`,I]]),R={data(){return{code:{basic:`
import Skeleton from '@wawjs/vue-prime/skeleton';
`}}}};function z(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(g,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var B=s(R,[[`render`,z]]),V={data(){return{code:{basic:`
<div class="rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900">
    <ul class="m-0 p-0 list-none">
        <li class="mb-4">
            <div class="flex">
                <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                <div class="self-center" style="flex: 1">
                    <Skeleton width="100%" class="mb-2"></Skeleton>
                    <Skeleton width="75%"></Skeleton>
                </div>
            </div>
        </li>
        <li class="mb-4">
            <div class="flex">
                <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                <div class="self-center" style="flex: 1">
                    <Skeleton width="100%" class="mb-2"></Skeleton>
                    <Skeleton width="75%"></Skeleton>
                </div>
            </div>
        </li>
        <li class="mb-4">
            <div class="flex">
                <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                <div class="self-center" style="flex: 1">
                    <Skeleton width="100%" class="mb-2"></Skeleton>
                    <Skeleton width="75%"></Skeleton>
                </div>
            </div>
        </li>
        <li>
            <div class="flex">
                <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                <div class="self-center" style="flex: 1">
                    <Skeleton width="100%" class="mb-2"></Skeleton>
                    <Skeleton width="75%"></Skeleton>
                </div>
            </div>
        </li>
    </ul>
</div>
`,options:`
<template>
    <div class="rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900">
        <ul class="m-0 p-0 list-none">
            <li class="mb-4">
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
            <li class="mb-4">
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
            <li class="mb-4">
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
            <li>
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900">
        <ul class="m-0 p-0 list-none">
            <li class="mb-4">
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
            <li class="mb-4">
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
            <li class="mb-4">
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
            <li>
                <div class="flex">
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <div class="self-center" style="flex: 1">
                        <Skeleton width="100%" class="mb-2"></Skeleton>
                        <Skeleton width="75%"></Skeleton>
                    </div>
                </div>
            </li>
        </ul>
    </div>
</template>

<script setup>
<\/script>
`}}}},H={class:`card`},U={class:`rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900`},W={class:`m-0 p-0 list-none`},G={class:`mb-4`},K={class:`flex`},q={class:`self-center`,style:{flex:`1`}},J={class:`mb-4`},Y={class:`flex`},X={class:`self-center`,style:{flex:`1`}},Z={class:`mb-4`},Q={class:`flex`},ne={class:`self-center`,style:{flex:`1`}},re={class:`flex`},ie={class:`self-center`,style:{flex:`1`}};function ae(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Sample list implementation using different Skeleton components and Tailwind CSS utilities.`,-1)]]),_:1},16),t(`div`,H,[t(`div`,U,[t(`ul`,W,[t(`li`,G,[t(`div`,K,[o(h,{shape:`circle`,size:`4rem`,class:`mr-2`}),t(`div`,q,[o(h,{width:`100%`,class:`mb-2`}),o(h,{width:`75%`})])])]),t(`li`,J,[t(`div`,Y,[o(h,{shape:`circle`,size:`4rem`,class:`mr-2`}),t(`div`,X,[o(h,{width:`100%`,class:`mb-2`}),o(h,{width:`75%`})])])]),t(`li`,Z,[t(`div`,Q,[o(h,{shape:`circle`,size:`4rem`,class:`mr-2`}),t(`div`,ne,[o(h,{width:`100%`,class:`mb-2`}),o(h,{width:`75%`})])])]),t(`li`,null,[t(`div`,re,[o(h,{shape:`circle`,size:`4rem`,class:`mr-2`}),t(`div`,ie,[o(h,{width:`100%`,class:`mb-2`}),o(h,{width:`75%`})])])])])])]),o(g,{code:f.code},null,8,[`code`])],64)}var oe=s(V,[[`render`,ae]]),se={data(){return{code:{basic:`
<h5>Rectangle</h5>
<Skeleton class="mb-2"></Skeleton>
<Skeleton width="10rem" class="mb-2"></Skeleton>
<Skeleton width="5rem" class="mb-2"></Skeleton>
<Skeleton height="2rem" class="mb-2"></Skeleton>
<Skeleton width="10rem" height="4rem"></Skeleton>

<h5>Rounded</h5>
<Skeleton class="mb-2" borderRadius="16px"></Skeleton>
<Skeleton width="10rem" class="mb-2" borderRadius="16px"></Skeleton>
<Skeleton width="5rem" borderRadius="16px" class="mb-2"></Skeleton>
<Skeleton height="2rem" class="mb-2" borderRadius="16px"></Skeleton>
<Skeleton width="10rem" height="4rem" borderRadius="16px"></Skeleton>

<h5 class="mt-4">Square</h5>
<Skeleton size="2rem" class="mr-2"></Skeleton>
<Skeleton size="3rem" class="mr-2"></Skeleton>
<Skeleton size="4rem" class="mr-2"></Skeleton>
<Skeleton size="5rem"></Skeleton>

<h5 class="mt-4">Circle</h5>
<Skeleton shape="circle" size="2rem" class="mr-2"></Skeleton>
<Skeleton shape="circle" size="3rem" class="mr-2"></Skeleton>
<Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
<Skeleton shape="circle" size="5rem"></Skeleton>
`,options:`
<template>
    <div class="card">
        <div class="flex flex-wrap">
            <div class="w-full xl:w-6/12 p-4">
                <h5>Rectangle</h5>
                <Skeleton class="mb-2"></Skeleton>
                <Skeleton width="10rem" class="mb-2"></Skeleton>
                <Skeleton width="5rem" class="mb-2"></Skeleton>
                <Skeleton height="2rem" class="mb-2"></Skeleton>
                <Skeleton width="10rem" height="4rem"></Skeleton>
            </div>
            <div class="w-full xl:w-6/12 p-4">
                <h5>Rounded</h5>
                <Skeleton class="mb-2" borderRadius="16px"></Skeleton>
                <Skeleton width="10rem" class="mb-2" borderRadius="16px"></Skeleton>
                <Skeleton width="5rem" borderRadius="16px" class="mb-2"></Skeleton>
                <Skeleton height="2rem" class="mb-2" borderRadius="16px"></Skeleton>
                <Skeleton width="10rem" height="4rem" borderRadius="16px"></Skeleton>
            </div>
            <div class="w-full xl:w-6/12 p-4">
                <h5 class="mt-4">Square</h5>
                <div class="flex items-end">
                    <Skeleton size="2rem" class="mr-2"></Skeleton>
                    <Skeleton size="3rem" class="mr-2"></Skeleton>
                    <Skeleton size="4rem" class="mr-2"></Skeleton>
                    <Skeleton size="5rem"></Skeleton>
                </div>
            </div>
            <div class="w-full xl:w-6/12 p-4">
                <h5 class="mt-4">Circle</h5>
                <div class="flex items-end">
                    <Skeleton shape="circle" size="2rem" class="mr-2"></Skeleton>
                    <Skeleton shape="circle" size="3rem" class="mr-2"></Skeleton>
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <Skeleton shape="circle" size="5rem"></Skeleton>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex flex-wrap">
            <div class="w-full xl:w-6/12 p-4">
                <h5>Rectangle</h5>
                <Skeleton class="mb-2"></Skeleton>
                <Skeleton width="10rem" class="mb-2"></Skeleton>
                <Skeleton width="5rem" class="mb-2"></Skeleton>
                <Skeleton height="2rem" class="mb-2"></Skeleton>
                <Skeleton width="10rem" height="4rem"></Skeleton>
            </div>
            <div class="w-full xl:w-6/12 p-4">
                <h5>Rounded</h5>
                <Skeleton class="mb-2" borderRadius="16px"></Skeleton>
                <Skeleton width="10rem" class="mb-2" borderRadius="16px"></Skeleton>
                <Skeleton width="5rem" borderRadius="16px" class="mb-2"></Skeleton>
                <Skeleton height="2rem" class="mb-2" borderRadius="16px"></Skeleton>
                <Skeleton width="10rem" height="4rem" borderRadius="16px"></Skeleton>
            </div>
            <div class="w-full xl:w-6/12 p-4">
                <h5 class="mt-4">Square</h5>
                <div class="flex items-end">
                    <Skeleton size="2rem" class="mr-2"></Skeleton>
                    <Skeleton size="3rem" class="mr-2"></Skeleton>
                    <Skeleton size="4rem" class="mr-2"></Skeleton>
                    <Skeleton size="5rem"></Skeleton>
                </div>
            </div>
            <div class="w-full xl:w-6/12 p-4">
                <h5 class="mt-4">Circle</h5>
                <div class="flex items-end">
                    <Skeleton shape="circle" size="2rem" class="mr-2"></Skeleton>
                    <Skeleton shape="circle" size="3rem" class="mr-2"></Skeleton>
                    <Skeleton shape="circle" size="4rem" class="mr-2"></Skeleton>
                    <Skeleton shape="circle" size="5rem"></Skeleton>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
<\/script>
`}}}},ce={class:`card`},le={class:`flex flex-wrap`},ue={class:`w-full xl:w-6/12 p-4`},de={class:`w-full xl:w-6/12 p-4`},fe={class:`w-full xl:w-6/12 p-4`},pe={class:`flex items-end`},me={class:`w-full xl:w-6/12 p-4`},he={class:`flex items-end`};function ge(a,s,u,f,m,_){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`Various shapes and sizes can be created using styling properties like `),t(`i`,null,`shape`),n(`, `),t(`i`,null,`width`),n(`, `),t(`i`,null,`height`),n(`, `),t(`i`,null,`borderRadius`),n(` and `),t(`i`,null,`class`),n(`.`)],-1)]]),_:1},16),t(`div`,ce,[t(`div`,le,[t(`div`,ue,[s[1]||=t(`h5`,null,`Rectangle`,-1),o(h,{class:`mb-2`}),o(h,{width:`10rem`,class:`mb-2`}),o(h,{width:`5rem`,class:`mb-2`}),o(h,{height:`2rem`,class:`mb-2`}),o(h,{width:`10rem`,height:`4rem`})]),t(`div`,de,[s[2]||=t(`h5`,null,`Rounded`,-1),o(h,{class:`mb-2`,borderRadius:`16px`}),o(h,{width:`10rem`,class:`mb-2`,borderRadius:`16px`}),o(h,{width:`5rem`,borderRadius:`16px`,class:`mb-2`}),o(h,{height:`2rem`,class:`mb-2`,borderRadius:`16px`}),o(h,{width:`10rem`,height:`4rem`,borderRadius:`16px`})]),t(`div`,fe,[s[3]||=t(`h5`,{class:`mt-4`},`Square`,-1),t(`div`,pe,[o(h,{size:`2rem`,class:`mr-2`}),o(h,{size:`3rem`,class:`mr-2`}),o(h,{size:`4rem`,class:`mr-2`}),o(h,{size:`5rem`})])]),t(`div`,me,[s[4]||=t(`h5`,{class:`mt-4`},`Circle`,-1),t(`div`,he,[o(h,{shape:`circle`,size:`2rem`,class:`mr-2`}),o(h,{shape:`circle`,size:`3rem`,class:`mr-2`}),o(h,{shape:`circle`,size:`4rem`,class:`mr-2`}),o(h,{shape:`circle`,size:`5rem`})])])])]),o(g,{code:m.code},null,8,[`code`])],64)}var _e=s(se,[[`render`,ge]]),ve={data(){return{docs:[{data:x(`Skeleton`),key:`Skeleton`}]}}},ye={class:`w-full`};function be(e,n,r,i,s,c){return l(),a(S,{docs:s.docs},{default:d(()=>[t(`div`,ye,[o(h,{class:`mb-2`}),o(h,{width:`10rem`,class:`mb-2`}),o(h,{width:`5rem`,class:`mb-2`}),o(h,{height:`2rem`,class:`mb-2`}),o(h,{width:`10rem`,height:`4rem`})])]),_:1},8,[`docs`])}var xe=s(ve,[[`render`,be]]),Se={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:xe},{id:`pt.doc.skeleton`,label:`Skeleton PT Options`,component:y,data:x(`Skeleton`)}]}}},Ce={class:`doc-main`};function we(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Ce,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Skeleton Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var Te=s(Se,[[`render`,we]]),Ee={};function De(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=s(Ee,[[`render`,De]]),Oe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:te(`Skeleton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:b(`Skeleton`)},{id:`theming.preset`,label:`Built-in Presets`,component:C,data:`skeleton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ke={class:`doc-main`};function Ae(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,ke,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Skeleton Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var je=s(Oe,[[`render`,Ae]]),Me={data(){return{docs:[{id:`import`,label:`Import`,component:B},{id:`shapes`,label:`Shapes`,component:_e},{id:`card`,label:`Card`,component:N},{id:`list`,label:`List`,component:oe},{id:`datatable`,label:`DataTable`,component:L},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:Te,themingDoc:je}}};function Ne(e,t,n,r,i,o){return l(),a(ee,{title:`Vue Skeleton Component`,header:`Skeleton`,description:`Skeleton is a placeholder to display instead of the actual content.`,componentDocs:i.docs,apiDocs:[`Skeleton`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Pe=s(Me,[[`render`,Ne]]);export{Pe as default};