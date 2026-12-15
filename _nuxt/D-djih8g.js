//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,t as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./DOkw7HVA.js";import{t as _}from"./BNwNa3VB.js";import{r as v,t as y}from"./CX0eGGVu.js";import{n as b,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={data(){return{code:{basic:`
<Card role="region">
    Content
</Card>
`}}}};function E(e,r,i,s,c,d){return l(),a(m,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` A card can be utilized in many use cases as a result no role is enforced, in fact a role may not be necessary if the card is used for presentational purposes only. Any valid attribute is passed to the container element so if you require to use one of the `),t(`a`,{href:`https://www.w3.org/TR/wai-aria/#landmark`,alt:`Landmark Roles`},`landmark`),n(` roles like `),t(`i`,null,`region`),n(`, you may use the `),t(`i`,null,`role`),n(` property. `)],-1),o(g,u({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`]),r[2]||=t(`h3`,null,`Keyboard Support`,-1),r[3]||=t(`p`,null,`Component does not include any interactive elements.`,-1)]),_:1},16)}var D=s(T,[[`render`,E]]),O={data(){return{code:{basic:`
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
`}}}},k={class:`mb-4 p-8 flex items-center justify-center`},A={class:`flex gap-4 mt-1`};function j(a,s,u,p,h,v){return l(),e(i,null,[o(m,c(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Card provides `),t(`i`,null,`header`),n(`, `),t(`i`,null,`title`),n(`, `),t(`i`,null,`subtitle`),n(`, `),t(`i`,null,`content`),n(` and `),t(`i`,null,`footer`),n(` as the named templates to place content.`)],-1)]]),_:1},16),t(`div`,k,[o(_,{style:{width:`25rem`,overflow:`hidden`}},{header:f(()=>[...s[1]||=[t(`img`,{alt:`user header`,class:`w-full`,src:`https://primefaces.org/cdn/primevue/images/card-vue.jpg`},null,-1)]]),title:f(()=>[...s[2]||=[n(`Advanced Card`,-1)]]),subtitle:f(()=>[...s[3]||=[n(`Card subtitle`,-1)]]),content:f(()=>[...s[4]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1)]]),footer:f(()=>[t(`div`,A,[o(d,{label:`Cancel`,severity:`secondary`,variant:`outlined`,class:`w-full`}),o(d,{label:`Save`,class:`w-full`})])]),_:1})]),o(g,{code:h.code},null,8,[`code`])],64)}var M=s(O,[[`render`,j]]),N={data(){return{code:{basic:`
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
`}}}},P={class:`mb-4 p-8`};function F(a,s,u,d,p,h){return l(),e(i,null,[o(m,c(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`A simple Card is created with a `),t(`i`,null,`title`),n(` property along with the content as children.`)],-1)]]),_:1},16),t(`div`,P,[o(_,null,{title:f(()=>[...s[1]||=[n(`Simple Card`,-1)]]),content:f(()=>[...s[2]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1)]]),_:1})]),o(g,{code:p.code},null,8,[`code`])],64)}var I=s(N,[[`render`,F]]),ee={data(){return{code:{basic:`
import Card from '@wawjs/vue-prime/card';
`}}}};function L(t,n,a,s,u,d){return l(),e(i,null,[o(m,c(r(t.$attrs)),null,16),o(g,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var R=s(ee,[[`render`,L]]),z={data(){return{docs:[{data:S(`Card`),key:`Card`}]}}},B={class:`flex gap-4 mt-1`};function V(e,r,i,s,c,u){return l(),a(C,{docs:c.docs},{default:f(()=>[o(_,{style:{width:`25rem`}},{title:f(()=>[...r[0]||=[n(`Advanced Card`,-1)]]),subtitle:f(()=>[...r[1]||=[n(`Card subtitle`,-1)]]),content:f(()=>[...r[2]||=[t(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1)]]),footer:f(()=>[t(`div`,B,[o(d,{label:`Cancel`,severity:`secondary`,variant:`outlined`,class:`w-full`}),o(d,{label:`Save`,class:`w-full`})])]),_:1})]),_:1},8,[`docs`])}var H=s(z,[[`render`,V]]),U={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:H},{id:`pt.doc.card`,label:`Card PT Options`,component:v,data:S(`Card`)}]}}},W={class:`doc-main`};function G(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,W,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Card Pass Through`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var K=s(U,[[`render`,G]]),q={};function J(e,i){return l(),a(m,c(r(e.$attrs)),{default:f(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Y=s(q,[[`render`,J]]),X={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:b(`Card`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:x(`Card`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`card`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Y}]}]}}},Z={class:`doc-main`};function Q(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Z,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Card Theming`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var $=s(X,[[`render`,Q]]),te={data(){return{docs:[{id:`import`,label:`Import`,component:R},{id:`basic`,label:`Basic`,component:I},{id:`advanced`,label:`Advanced`,component:M},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:K,themingDoc:$}}};function ne(e,t,n,r,i,o){return l(),a(y,{title:`Vue Card Component`,header:`Card`,description:`Card is a flexible container component.`,componentDocs:i.docs,apiDocs:[`Card`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var re=s(te,[[`render`,ne]]);export{re as default};