import{Ft as e,H as t,Mt as n,Nt as r,Q as i,R as a,d as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./CjnGEtwP.js";import{t as h}from"./BDNMzG2s.js";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as T}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";var E={};function D(e,t){let n=_;return a(),o(n,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[...t[0]||=[u(`h3`,null,`Screen Reader`,-1),u(`p`,null,[d(` Breadcrumb uses the `),u(`i`,null,`nav`),d(` element and since any attribute is passed to the root implicitly `),u(`i`,null,`aria-labelledby`),d(` or `),u(`i`,null,`aria-label`),d(` can be used to describe the component. Inside an ordered list is used where the list item separators have `),u(`i`,null,`aria-hidden`),d(` to be able to ignored by the screen readers. If the last link represents the current route, `),u(`i`,null,`aria-current`),d(` is added with "page" as the value. `)],-1),u(`h3`,null,`Keyboard Support`,-1),u(`p`,null,`No special keyboard interaction is needed, all menuitems are focusable based on the page tab sequence.`,-1)]]),_:1},16)}var O=h(E,[[`render`,D]]),k={data(){return{home:{icon:`pi pi-home`},items:[{label:`Electronics`},{label:`Computer`,icon:`pi pi-desktop`},{label:`Accessories`},{label:`Keyboard`},{label:`Wireless`}],code:{basic:`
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
`}}}},A={class:`card flex justify-center`};function j(e,t,n,o,s,h){let g=_,v=m,y=x;return a(),c(l,null,[p(g,r(f(e.$attrs)),{default:i(()=>[...t[0]||=[u(`p`,null,[d(`Breadcrumb requires a collection of menuitems as its `),u(`i`,null,`model`),d(`, the root item is defined with the `),u(`i`,null,`home`),d(` property.`)],-1)]]),_:1},16),u(`div`,A,[p(v,{home:s.home,model:s.items},null,8,[`home`,`model`])]),p(y,{code:s.code},null,8,[`code`])],64)}var M=h(k,[[`render`,j]]),N={data(){return{code:{basic:`
import Breadcrumb from '@wawjs/vue-prime/breadcrumb';
`}}}};function P(e,t,n,i,o,s){let u=_,d=x;return a(),c(l,null,[p(u,r(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=h(N,[[`render`,P]]),I={data(){return{home:{icon:`pi pi-home`,route:`/introduction`},items:[{label:`Components`},{label:`Form`},{label:`InputText`,route:`/inputtext`}],code:{basic:`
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
`}}}},L={class:`card flex justify-center`},R=[`href`,`onClick`],z={class:`text-primary font-semibold`},B=[`href`,`target`],V={class:`text-surface-700 dark:text-surface-0`};function H(d,h,g,v,y,b){let S=_,C=t(`router-link`),w=m,T=x;return a(),c(l,null,[p(S,r(f(d.$attrs)),{default:i(()=>[...h[0]||=[u(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),u(`div`,L,[p(w,{home:y.home,model:y.items},{item:i(({item:t,props:r})=>[t.route?(a(),o(C,{key:0,to:t.route,custom:``},{default:i(({href:i,navigate:a})=>[u(`a`,s({href:i},r.action,{onClick:a}),[u(`span`,{class:n([t.icon,`text-color`])},null,2),u(`span`,z,e(t.label),1)],16,R)]),_:2},1032,[`to`])):(a(),c(`a`,s({key:1,href:t.url,target:t.target},r.action),[u(`span`,V,e(t.label),1)],16,B))]),_:1},8,[`home`,`model`])]),p(T,{code:y.code,hideStackBlitz:``},null,8,[`code`])],64)}var U=h(I,[[`render`,H]]),W={data(){return{home:{icon:`pi pi-home`},items:[{icon:`pi pi-sitemap`},{icon:`pi pi-book`},{icon:`pi pi-wallet`},{icon:`pi pi-shopping-bag`},{icon:`pi pi-calculator`}],code:{basic:`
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
`}}}},G={class:`card flex justify-center`},te=[`href`];function K(e,t,o,s,h,g){let v=_,y=m,b=x;return a(),c(l,null,[p(v,r(f(e.$attrs)),{default:i(()=>[...t[0]||=[u(`p`,null,[d(`Custom content can be placed inside the items using the `),u(`i`,null,`item`),d(` template. The divider between the items has its own `),u(`i`,null,`separator`),d(` template.`)],-1)]]),_:1},16),u(`div`,G,[p(y,{home:h.home,model:h.items},{item:i(({item:e})=>[u(`a`,{class:`cursor-pointer`,href:e.url},[u(`span`,{class:n(e.icon)},null,2)],8,te)]),separator:i(()=>[...t[1]||=[d(` / `,-1)]]),_:1},8,[`home`,`model`])]),p(b,{code:h.code},null,8,[`code`])],64)}var q=h(W,[[`render`,K]]),J={data(){return{home:{icon:`pi pi-home`},items:[{label:`Electronics`},{label:`Computer`,icon:`pi pi-desktop`},{label:`Accessories`},{label:`Keyboard`},{label:`Wireless`}],docs:[{data:w(`Breadcrumb`),key:`Breadcrumb`}]}}};function Y(e,t,n,r,s,c){let l=m,u=T;return a(),o(u,{docs:s.docs},{default:i(()=>[p(l,{home:s.home,model:s.items},null,8,[`home`,`model`])]),_:1},8,[`docs`])}var X=h(J,[[`render`,Y]]),Z={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:X},{id:`pt.doc.breadcrumb`,label:`Breadcrumb PT Options`,component:y,data:w(`Breadcrumb`)}]}}},Q={class:`doc-main`};function ne(e,t,n,r,i,o){let s=g,d=v;return a(),c(l,null,[u(`div`,Q,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Breadcrumb Pass Through`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var re=h(Z,[[`render`,ne]]),ie={};function ae(e,t){let n=_;return a(),o(n,r(f(e.$attrs)),{default:i(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var oe=h(ie,[[`render`,ae]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`Breadcrumb`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`Breadcrumb`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`breadcrumb`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:oe}]}]}}},se={class:`doc-main`};function ce(e,t,n,r,i,o){let s=g,d=v;return a(),c(l,null,[u(`div`,se,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Breadcrumb Theming`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var le=h($,[[`render`,ce]]),ue={data(){return{docs:[{id:`import`,label:`Import`,component:F},{id:`basic`,label:`Basic`,component:M},{id:`template`,label:`Template`,component:q},{id:`router`,label:`Router`,component:U},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:re,themingDoc:le}}};function de(e,t,n,r,i,s){let c=b;return a(),o(c,{title:`Vue Breadcrumb Component`,header:`Breadcrumb`,description:`Breadcrumb provides contextual information about page hierarchy.`,componentDocs:i.docs,apiDocs:[`Breadcrumb`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var fe=h(ue,[[`render`,de]]);export{fe as default};