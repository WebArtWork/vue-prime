import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./UcwnQ40W.js";import{t as f}from"./DeVE6QBJ.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{n as C}from"./tYVVEY5M.js";var w={};function T(e,a){let o=h;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Skeleton uses `),s(`i`,null,`aria-hidden`),c(` as "true" so that it gets ignored by screen readers, any valid attribute is passed to the root element so you may customize it further if required. If multiple skeletons are grouped inside a container, you may use `),s(`i`,null,`aria-busy`),c(` on the container element as well to indicate the loading process. `)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`div`,{class:`doc-tablewrapper`},[s(`p`,null,`Component does not include any interactive elements.`)],-1)]]),_:1},16)}var E=p(w,[[`render`,T]]),D={data(){return{code:{basic:`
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
`}}}},O={class:`card`},k={class:`rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900`},A={class:`flex mb-4`},j={class:`flex justify-between mt-4`};function M(r,i,c,d,p,m){let g=h,_=f,v=y;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Sample card implementation using different Skeleton components and Tailwind CSS utilities.`,-1)]]),_:1},16),s(`div`,O,[s(`div`,k,[s(`div`,A,[u(_,{shape:`circle`,size:`4rem`,class:`mr-2`}),s(`div`,null,[u(_,{width:`10rem`,class:`mb-2`}),u(_,{width:`5rem`,class:`mb-2`}),u(_,{height:`.5rem`})])]),u(_,{width:`100%`,height:`150px`}),s(`div`,j,[u(_,{width:`4rem`,height:`2rem`}),u(_,{width:`4rem`,height:`2rem`})])])]),u(v,{code:p.code},null,8,[`code`])],64)}var N=p(D,[[`render`,M]]),P={data(){return{code:{basic:`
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
`},products:[,,,,]}}},F={class:`card`};function I(r,i,c,p,m,g){let _=h,v=f,b=C,x=d,S=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Sample DataTable implementation using different Skeleton components and Tailwind CSS utilities.`,-1)]]),_:1},16),s(`div`,F,[u(x,{value:m.products},{default:t(()=>[u(b,{field:`code`,header:`Code`},{body:t(()=>[u(v)]),_:1}),u(b,{field:`name`,header:`Name`},{body:t(()=>[u(v)]),_:1}),u(b,{field:`category`,header:`Category`},{body:t(()=>[u(v)]),_:1}),u(b,{field:`quantity`,header:`Quantity`},{body:t(()=>[u(v)]),_:1})]),_:1},8,[`value`])]),u(S,{code:m.code},null,8,[`code`])],64)}var L=p(P,[[`render`,I]]),R={data(){return{code:{basic:`
import Skeleton from '@wawjs/vue-prime/skeleton';
`}}}};function z(t,r,i,s,c,d){let f=h,p=y;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var B=p(R,[[`render`,z]]),V={data(){return{code:{basic:`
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
`}}}},H={class:`card`},U={class:`rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900`},W={class:`m-0 p-0 list-none`},G={class:`mb-4`},K={class:`flex`},q={class:`self-center`,style:{flex:`1`}},J={class:`mb-4`},Y={class:`flex`},X={class:`self-center`,style:{flex:`1`}},Z={class:`mb-4`},Q={class:`flex`},ne={class:`self-center`,style:{flex:`1`}},re={class:`flex`},ie={class:`self-center`,style:{flex:`1`}};function ae(r,i,c,d,p,m){let g=h,_=f,v=y;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Sample list implementation using different Skeleton components and Tailwind CSS utilities.`,-1)]]),_:1},16),s(`div`,H,[s(`div`,U,[s(`ul`,W,[s(`li`,G,[s(`div`,K,[u(_,{shape:`circle`,size:`4rem`,class:`mr-2`}),s(`div`,q,[u(_,{width:`100%`,class:`mb-2`}),u(_,{width:`75%`})])])]),s(`li`,J,[s(`div`,Y,[u(_,{shape:`circle`,size:`4rem`,class:`mr-2`}),s(`div`,X,[u(_,{width:`100%`,class:`mb-2`}),u(_,{width:`75%`})])])]),s(`li`,Z,[s(`div`,Q,[u(_,{shape:`circle`,size:`4rem`,class:`mr-2`}),s(`div`,ne,[u(_,{width:`100%`,class:`mb-2`}),u(_,{width:`75%`})])])]),s(`li`,null,[s(`div`,re,[u(_,{shape:`circle`,size:`4rem`,class:`mr-2`}),s(`div`,ie,[u(_,{width:`100%`,class:`mb-2`}),u(_,{width:`75%`})])])])])])]),u(v,{code:p.code},null,8,[`code`])],64)}var oe=p(V,[[`render`,ae]]),se={data(){return{code:{basic:`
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
`}}}},ce={class:`card`},le={class:`flex flex-wrap`},ue={class:`w-full xl:w-6/12 p-4`},de={class:`w-full xl:w-6/12 p-4`},fe={class:`w-full xl:w-6/12 p-4`},pe={class:`flex items-end`},me={class:`w-full xl:w-6/12 p-4`},he={class:`flex items-end`};function ge(r,i,d,p,m,g){let _=h,v=f,b=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Various shapes and sizes can be created using styling properties like `),s(`i`,null,`shape`),c(`, `),s(`i`,null,`width`),c(`, `),s(`i`,null,`height`),c(`, `),s(`i`,null,`borderRadius`),c(` and `),s(`i`,null,`class`),c(`.`)],-1)]]),_:1},16),s(`div`,ce,[s(`div`,le,[s(`div`,ue,[i[1]||=s(`h5`,null,`Rectangle`,-1),u(v,{class:`mb-2`}),u(v,{width:`10rem`,class:`mb-2`}),u(v,{width:`5rem`,class:`mb-2`}),u(v,{height:`2rem`,class:`mb-2`}),u(v,{width:`10rem`,height:`4rem`})]),s(`div`,de,[i[2]||=s(`h5`,null,`Rounded`,-1),u(v,{class:`mb-2`,borderRadius:`16px`}),u(v,{width:`10rem`,class:`mb-2`,borderRadius:`16px`}),u(v,{width:`5rem`,borderRadius:`16px`,class:`mb-2`}),u(v,{height:`2rem`,class:`mb-2`,borderRadius:`16px`}),u(v,{width:`10rem`,height:`4rem`,borderRadius:`16px`})]),s(`div`,fe,[i[3]||=s(`h5`,{class:`mt-4`},`Square`,-1),s(`div`,pe,[u(v,{size:`2rem`,class:`mr-2`}),u(v,{size:`3rem`,class:`mr-2`}),u(v,{size:`4rem`,class:`mr-2`}),u(v,{size:`5rem`})])]),s(`div`,me,[i[4]||=s(`h5`,{class:`mt-4`},`Circle`,-1),s(`div`,he,[u(v,{shape:`circle`,size:`2rem`,class:`mr-2`}),u(v,{shape:`circle`,size:`3rem`,class:`mr-2`}),u(v,{shape:`circle`,size:`4rem`,class:`mr-2`}),u(v,{shape:`circle`,size:`5rem`})])])])]),u(b,{code:m.code},null,8,[`code`])],64)}var _e=p(se,[[`render`,ge]]),ve={data(){return{docs:[{data:S(`Skeleton`),key:`Skeleton`}]}}},ye={class:`w-full`};function be(e,i,a,o,c,l){let d=f,p=ee;return n(),r(p,{docs:c.docs},{default:t(()=>[s(`div`,ye,[u(d,{class:`mb-2`}),u(d,{width:`10rem`,class:`mb-2`}),u(d,{width:`5rem`,class:`mb-2`}),u(d,{height:`2rem`,class:`mb-2`}),u(d,{width:`10rem`,height:`4rem`})])]),_:1},8,[`docs`])}var xe=p(ve,[[`render`,be]]),Se={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:xe},{id:`pt.doc.skeleton`,label:`Skeleton PT Options`,component:_,data:S(`Skeleton`)}]}}},Ce={class:`doc-main`};function we(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,Ce,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Skeleton Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Te=p(Se,[[`render`,we]]),Ee={};function De(i,a){let o=h;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=p(Ee,[[`render`,De]]),Oe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`Skeleton`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`Skeleton`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`skeleton`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},ke={class:`doc-main`};function Ae(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,ke,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Skeleton Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var je=p(Oe,[[`render`,Ae]]),Me={data(){return{docs:[{id:`import`,label:`Import`,component:B},{id:`shapes`,label:`Shapes`,component:_e},{id:`card`,label:`Card`,component:N},{id:`list`,label:`List`,component:oe},{id:`datatable`,label:`DataTable`,component:L},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:Te,themingDoc:je}}};function Ne(e,t,i,a,o,s){let c=v;return n(),r(c,{title:`Vue Skeleton Component`,header:`Skeleton`,description:`Skeleton is a placeholder to display instead of the actual content.`,componentDocs:o.docs,apiDocs:[`Skeleton`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Pe=p(Me,[[`render`,Ne]]);export{Pe as default};