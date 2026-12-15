//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,jr as u,lr as d,nr as f,pr as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./e0KZBgnd.js";import{t as y}from"./DOkw7HVA.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as S,r as ee,t as C}from"./BVho7Rb6.js";import{t as w}from"./DPxNq1LU.js";import{t as T}from"./D16u7m1l.js";var E={};function D(e,t){return d(),s(g,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:m(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(` Breadcrumb uses the `),n(`i`,null,`nav`),r(` element and since any attribute is passed to the root implicitly `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` can be used to describe the component. Inside an ordered list is used where the list item separators have `),n(`i`,null,`aria-hidden`),r(` to be able to ignored by the screen readers. If the last link represents the current route, `),n(`i`,null,`aria-current`),r(` is added with "page" as the value. `)],-1),n(`h3`,null,`Keyboard Support`,-1),n(`p`,null,`No special keyboard interaction is needed, all menuitems are focusable based on the page tab sequence.`,-1)]]),_:1},16)}var O=l(E,[[`render`,D]]),k={data(){return{home:{icon:`pi pi-home`},items:[{label:`Electronics`},{label:`Computer`,icon:`pi pi-desktop`},{label:`Accessories`},{label:`Keyboard`},{label:`Wireless`}],code:{basic:`
<Breadcrumb :home="home" :model="items" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Breadcrumb :home="home" :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            home: {
                icon: 'pi pi-home'
            },
            items: [
                { label: 'Electronics' },
                { label: 'Computer' },
                { label: 'Accessories' },
                { label: 'Keyboard' },
                { label: 'Wireless' }
            ]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Breadcrumb :home="home" :model="items" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const home = ref({
    icon: 'pi pi-home'
});
const items = ref([
    { label: 'Electronics' },
    { label: 'Computer' },
    { label: 'Accessories' },
    { label: 'Keyboard' },
    { label: 'Wireless' }
]);
<\/script>
`}}}},A={class:`card flex justify-center`};function j(e,i,s,l,f,p){return d(),t(o,null,[c(g,u(a(e.$attrs)),{default:m(()=>[...i[0]||=[n(`p`,null,[r(`Breadcrumb requires a collection of menuitems as its `),n(`i`,null,`model`),r(`, the root item is defined with the `),n(`i`,null,`home`),r(` property.`)],-1)]]),_:1},16),n(`div`,A,[c(v,{home:f.home,model:f.items},null,8,[`home`,`model`])]),c(y,{code:f.code},null,8,[`code`])],64)}var M=l(k,[[`render`,j]]),N={data(){return{code:{basic:`
import Breadcrumb from '@wawjs/vue-prime/breadcrumb';
`}}}};function P(e,n,r,i,s,l){return d(),t(o,null,[c(g,u(a(e.$attrs)),null,16),c(y,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=l(N,[[`render`,P]]),I={data(){return{home:{icon:`pi pi-home`,route:`/introduction`},items:[{label:`Components`},{label:`Form`},{label:`InputText`,route:`/inputtext`}],code:{basic:`
<Breadcrumb :home="home" :model="items">
    <template #item="{ item, props }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a :href="href" v-bind="props.action" @click="navigate">
                <span :class="[item.icon, 'text-color']" />
                <span class="text-primary font-semibold">{{ item.label }}</span>
            </a>
        </router-link>
        <a v-else :href="item.url" :target="item.target" v-bind="props.action">
            <span class="text-surface-700 dark:text-surface-0">{{ item.label }}</span>
        </a>
    </template>
</Breadcrumb>
`,options:`
<template>
    <div class="card flex justify-center">
        <Breadcrumb :home="home" :model="items">
            <template #item="{ item, props }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a :href="href" v-bind="props.action" @click="navigate">
                        <span :class="[item.icon, 'text-color']" />
                        <span class="text-primary font-semibold">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else :href="item.url" :target="item.target" v-bind="props.action">
                    <span class="text-surface-700 dark:text-surface-0">{{ item.label }}</span>
                </a>
            </template>
        </Breadcrumb>
    </div>
</template>

<script>
export default {
    data() {
        return {
            home: {
                icon: 'pi pi-home',
                route: '/introduction'
            },
            items: [
                { label: 'Components' },
                { label: 'Form' },
                { label: 'InputText', route: '/inputtext' }
            ]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Breadcrumb :home="home" :model="items">
            <template #item="{ item, props }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a :href="href" v-bind="props.action" @click="navigate">
                        <span :class="[item.icon, 'text-color']" />
                        <span class="text-primary font-semibold">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else :href="item.url" :target="item.target" v-bind="props.action">
                    <span class="text-surface-700 dark:text-surface-0">{{ item.label }}</span>
                </a>
            </template>
        </Breadcrumb>
    </div>
</template>

<script setup>
import { ref } from "vue";

const home = ref({
    icon: 'pi pi-home',
    route: '/introduction'
});
const items = ref([
    { label: 'Components' },
    { label: 'Form' },
    { label: 'InputText', route: '/inputtext' }
]);
<\/script>
`}}}},L={class:`card flex justify-center`},R=[`href`,`onClick`],z={class:`text-primary font-semibold`},B=[`href`,`target`],V={class:`text-surface-700 dark:text-surface-0`};function H(r,l,h,_,b,x){let S=p(`router-link`);return d(),t(o,null,[c(g,u(a(r.$attrs)),{default:m(()=>[...l[0]||=[n(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),n(`div`,L,[c(v,{home:b.home,model:b.items},{item:m(({item:r,props:a})=>[r.route?(d(),s(S,{key:0,to:r.route,custom:``},{default:m(({href:t,navigate:o})=>[n(`a`,f({href:t},a.action,{onClick:o}),[n(`span`,{class:e([r.icon,`text-color`])},null,2),n(`span`,z,i(r.label),1)],16,R)]),_:2},1032,[`to`])):(d(),t(`a`,f({key:1,href:r.url,target:r.target},a.action),[n(`span`,V,i(r.label),1)],16,B))]),_:1},8,[`home`,`model`])]),c(y,{code:b.code,hideStackBlitz:``},null,8,[`code`])],64)}var te=l(I,[[`render`,H]]),U={data(){return{home:{icon:`pi pi-home`},items:[{icon:`pi pi-sitemap`},{icon:`pi pi-book`},{icon:`pi pi-wallet`},{icon:`pi pi-shopping-bag`},{icon:`pi pi-calculator`}],code:{basic:`
<Breadcrumb :home="home" :model="items">
    <template #item="{ item }">
        <a class="cursor-pointer" :href="item.url">
            <span :class="item.icon"></span>
        </a>
    </template>
    <template #separator> / </template>
</Breadcrumb>
`,options:`
<template>
    <div class="card flex justify-center">
        <Breadcrumb :home="home" :model="items">
            <template #item="{ item }">
                <a class="cursor-pointer" :href="item.url">
                    <span :class="item.icon"></span>
                </a>
            </template>
            <template #separator> / </template>
        </Breadcrumb>
    </div>
</template>

<script>
export default {
    data() {
        return {
            home: { icon: 'pi pi-home' },
            items: [{ icon: 'pi pi-sitemap' }, { icon: 'pi pi-book' }, { icon: 'pi pi-wallet' }, { icon: 'pi pi-shopping-bag' }, { icon: 'pi pi-calculator' }]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Breadcrumb :home="home" :model="items">
            <template #item="{ item }">
                <a class="cursor-pointer" :href="item.url">
                    <span :class="item.icon"></span>
                </a>
            </template>
            <template #separator> / </template>
        </Breadcrumb>
    </div>
</template>

<script setup>
import { ref } from "vue";

const home = ref({ icon: 'pi pi-home' });
const items = ref([{ icon: 'pi pi-sitemap' }, { icon: 'pi pi-book' }, { icon: 'pi pi-wallet' }, { icon: 'pi pi-shopping-bag' }, { icon: 'pi pi-calculator' }]);
<\/script>
`}}}},W={class:`card flex justify-center`},G=[`href`];function K(i,s,l,f,p,h){return d(),t(o,null,[c(g,u(a(i.$attrs)),{default:m(()=>[...s[0]||=[n(`p`,null,[r(`Custom content can be placed inside the items using the `),n(`i`,null,`item`),r(` template. The divider between the items has its own `),n(`i`,null,`separator`),r(` template.`)],-1)]]),_:1},16),n(`div`,W,[c(v,{home:p.home,model:p.items},{item:m(({item:t})=>[n(`a`,{class:`cursor-pointer`,href:t.url},[n(`span`,{class:e(t.icon)},null,2)],8,G)]),separator:m(()=>[...s[1]||=[r(` / `,-1)]]),_:1},8,[`home`,`model`])]),c(y,{code:p.code},null,8,[`code`])],64)}var q=l(U,[[`render`,K]]),J={data(){return{home:{icon:`pi pi-home`},items:[{label:`Electronics`},{label:`Computer`,icon:`pi pi-desktop`},{label:`Accessories`},{label:`Keyboard`},{label:`Wireless`}],docs:[{data:C(`Breadcrumb`),key:`Breadcrumb`}]}}};function Y(e,t,n,r,i,a){return d(),s(w,{docs:i.docs},{default:m(()=>[c(v,{home:i.home,model:i.items},null,8,[`home`,`model`])]),_:1},8,[`docs`])}var X=l(J,[[`render`,Y]]),Z={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:X},{id:`pt.doc.breadcrumb`,label:`Breadcrumb PT Options`,component:b,data:C(`Breadcrumb`)}]}}},Q={class:`doc-main`};function ne(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,Q,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Breadcrumb Pass Through`)],-1),c(h,{docs:s.docs},null,8,[`docs`])]),c(_,{docs:s.docs},null,8,[`docs`])],64)}var re=l(Z,[[`render`,ne]]),ie={};function ae(e,t){return d(),s(g,u(a(e.$attrs)),{default:m(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var oe=l(ie,[[`render`,ae]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:S(`Breadcrumb`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:ee(`Breadcrumb`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`breadcrumb`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:oe}]}]}}},se={class:`doc-main`};function ce(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,se,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Breadcrumb Theming`)],-1),c(h,{docs:s.docs},null,8,[`docs`])]),c(_,{docs:s.docs},null,8,[`docs`])],64)}var le=l($,[[`render`,ce]]),ue={data(){return{docs:[{id:`import`,label:`Import`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`template`,label:`Template`,component:q},{id:`router`,label:`Router`,component:te},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:re,themingDoc:le}}};function de(e,t,n,r,i,a){return d(),s(x,{title:`Vue Breadcrumb Component`,header:`Breadcrumb`,description:`Breadcrumb provides contextual information about page hierarchy.`,componentDocs:i.docs,apiDocs:[`Breadcrumb`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var fe=l(ue,[[`render`,de]]);export{fe as default};