import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./PA_kyOwl.js";import{t as f}from"./BDNMzG2s.js";import{t as p}from"#entry";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as C}from"./CIbnC4CV.js";import{t as w}from"./CiMBWsLk.js";var T={data(){return{code:{basic:`
<Card role="region">
    Content
</Card>
`}}}};function E(e,a,o,l,d,f){let p=y,m=h;return n(),r(m,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[a[0]||=s(`h3`,null,`Screen Reader`,-1),a[1]||=s(`p`,null,[c(` A card can be utilized in many use cases as a result no role is enforced, in fact a role may not be necessary if the card is used for presentational purposes only. Any valid attribute is passed to the container element so if you require to use one of the `),s(`a`,{href:`https://www.w3.org/TR/wai-aria/#landmark`,alt:`Landmark Roles`},`landmark`),c(` roles like `),s(`i`,null,`region`),c(`, you may use the `),s(`i`,null,`role`),c(` property. `)],-1),u(p,i({code:d.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),a[2]||=s(`h3`,null,`Keyboard Support`,-1),a[3]||=s(`p`,null,`Component does not include any interactive elements.`,-1)]),_:1},16)}var D=f(T,[[`render`,E]]),O={data(){return{code:{basic:`
<Card style="width: 25rem; overflow: hidden">
    <template #header>
        <img alt="user header" src="/images/usercard.png" />
    </template>
    <template #title>Advanced Card</template>
    <template #subtitle>Card subtitle</template>
    <template #content>
        <p class="m-0">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
            quas!
        </p>
    </template>
    <template #footer>
        <div class="flex gap-4 mt-1">
            <Button label="Cancel" severity="secondary" variant="outlined" class="w-full" />
            <Button label="Save" class="w-full" />
        </div>
    </template>
</Card>
`,options:`
<template>
    <Card style="width: 25rem; overflow: hidden">
        <template #header>
            <img alt="user header" src="https://primefaces.org/cdn/primevue/images/usercard.png" />
        </template>
        <template #title>Advanced Card</template>
        <template #subtitle>Card subtitle</template>
        <template #content>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
                quas!
            </p>
        </template>
        <template #footer>
            <div class="flex gap-4 mt-1">
                <Button label="Cancel" severity="secondary" variant="outlined" class="w-full" />
                <Button label="Save" class="w-full" />
            </div>
        </template>
    </Card>
</template>

<script>
<\/script>
`,composition:`
<template>
    <Card style="width: 25rem; overflow: hidden">
        <template #header>
            <img alt="user header" src="https://primefaces.org/cdn/primevue/images/usercard.png" />
        </template>
        <template #title>Advanced Card</template>
        <template #subtitle>Card subtitle</template>
        <template #content>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
                quas!
            </p>
        </template>
        <template #footer>
            <div class="flex gap-4 mt-1">
                <Button label="Cancel" severity="secondary" variant="outlined" class="w-full" />
                <Button label="Save" class="w-full" />
            </div>
        </template>
    </Card>
</template>

<script setup>
<\/script>
`}}}},k={class:`mb-4 p-8 flex items-center justify-center`},A={class:`flex gap-4 mt-1`};function j(r,i,f,m,g,_){let v=h,b=p,x=d,S=y;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Card provides `),s(`i`,null,`header`),c(`, `),s(`i`,null,`title`),c(`, `),s(`i`,null,`subtitle`),c(`, `),s(`i`,null,`content`),c(` and `),s(`i`,null,`footer`),c(` as the named templates to place content.`)],-1)]]),_:1},16),s(`div`,k,[u(x,{style:{width:`25rem`,overflow:`hidden`}},{header:t(()=>[...i[1]||=[s(`img`,{alt:`user header`,class:`w-full`,src:`https://primefaces.org/cdn/primevue/images/card-vue.jpg`},null,-1)]]),title:t(()=>[...i[2]||=[c(`Advanced Card`,-1)]]),subtitle:t(()=>[...i[3]||=[c(`Card subtitle`,-1)]]),content:t(()=>[...i[4]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1)]]),footer:t(()=>[s(`div`,A,[u(b,{label:`Cancel`,severity:`secondary`,variant:`outlined`,class:`w-full`}),u(b,{label:`Save`,class:`w-full`})])]),_:1})]),u(S,{code:g.code},null,8,[`code`])],64)}var M=f(O,[[`render`,j]]),N={data(){return{code:{basic:`
<Card>
    <template #title>Simple Card</template>
    <template #content>
        <p class="m-0">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
            quas!
        </p>
    </template>
</Card>
`,options:`
<template>
    <Card>
        <template #title>Simple Card</template>
        <template #content>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
                quas!
            </p>
        </template>
    </Card>
</template>

<script>
<\/script>
`,composition:`
<template>
    <Card>
        <template #title>Simple Card</template>
        <template #content>
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
                quas!
            </p>
        </template>
    </Card>
</template>

<script setup>
<\/script>
`}}}},P={class:`mb-4 p-8`};function F(r,i,f,p,m,g){let _=h,v=d,b=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A simple Card is created with a `),s(`i`,null,`title`),c(` property along with the content as children.`)],-1)]]),_:1},16),s(`div`,P,[u(v,null,{title:t(()=>[...i[1]||=[c(`Simple Card`,-1)]]),content:t(()=>[...i[2]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1)]]),_:1})]),u(b,{code:m.code},null,8,[`code`])],64)}var I=f(N,[[`render`,F]]),L={data(){return{code:{basic:`
import Card from '@wawjs/vue-prime/card';
`}}}};function R(t,r,i,s,c,d){let f=h,p=y;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var z=f(L,[[`render`,R]]),ee={data(){return{docs:[{data:S(`Card`),key:`Card`}]}}},B={class:`flex gap-4 mt-1`};function V(e,i,a,o,l,f){let m=p,h=d,g=C;return n(),r(g,{docs:l.docs},{default:t(()=>[u(h,{style:{width:`25rem`}},{title:t(()=>[...i[0]||=[c(`Advanced Card`,-1)]]),subtitle:t(()=>[...i[1]||=[c(`Card subtitle`,-1)]]),content:t(()=>[...i[2]||=[s(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1)]]),footer:t(()=>[s(`div`,B,[u(m,{label:`Cancel`,severity:`secondary`,variant:`outlined`,class:`w-full`}),u(m,{label:`Save`,class:`w-full`})])]),_:1})]),_:1},8,[`docs`])}var H=f(ee,[[`render`,V]]),U={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:H},{id:`pt.doc.card`,label:`Card PT Options`,component:_,data:S(`Card`)}]}}},W={class:`doc-main`};function G(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,W,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Card Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var K=f(U,[[`render`,G]]),q={};function J(i,a){let o=h;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Y=f(q,[[`render`,J]]),X={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`Card`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`Card`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`card`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Y}]}]}}},Z={class:`doc-main`};function Q(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,Z,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Card Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var $=f(X,[[`render`,Q]]),te={data(){return{docs:[{id:`import`,label:`Import`,component:z},{id:`basic`,label:`Basic`,component:I},{id:`advanced`,label:`Advanced`,component:M},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:K,themingDoc:$}}};function ne(e,t,i,a,o,s){let c=v;return n(),r(c,{title:`Vue Card Component`,header:`Card`,description:`Card is a flexible container component.`,componentDocs:o.docs,apiDocs:[`Card`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var re=f(te,[[`render`,ne]]);export{re as default};