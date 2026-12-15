//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./DGClI0Ue.js";import{t as g}from"./0xBa16wZ.js";import{t as _}from"./DOkw7HVA.js";import{r as v,t as y}from"./CX0eGGVu.js";import{n as b,r as ee,t as x}from"./BVho7Rb6.js";import{t as S}from"./DPxNq1LU.js";import{t as C}from"./D16u7m1l.js";var w={};function T(e,r){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(`Splitter bar defines `),t(`i`,null,`separator`),n(` as the role with `),t(`i`,null,`aria-orientation`),n(` set to either horizontal or vertical.`)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus through the splitter bar.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Moves a vertical splitter down.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Moves a vertical splitter up.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`Moves a horizontal splitter to the left.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`Moves a horizontal splitter to the right.`)])])])],-1)]]),_:1},16)}var E=s(w,[[`render`,T]]),D={data(){return{code:{basic:`
<Splitter style="height: 300px">
    <SplitterPanel class="flex items-center justify-center"> Panel 1 </SplitterPanel>
    <SplitterPanel class="flex items-center justify-center"> Panel 2 </SplitterPanel>
</Splitter>
`,options:`
<template>
    <div class="card">
        <Splitter style="height: 300px">
            <SplitterPanel class="flex items-center justify-center"> Panel 1 </SplitterPanel>
            <SplitterPanel class="flex items-center justify-center"> Panel 2 </SplitterPanel>
        </Splitter>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Splitter style="height: 300px">
            <SplitterPanel class="flex items-center justify-center"> Panel 1 </SplitterPanel>
            <SplitterPanel class="flex items-center justify-center"> Panel 2 </SplitterPanel>
        </Splitter>
    </div>
</template>

<script setup>
<\/script>
`}}}},O={class:`card`};function k(a,s,u,f,m,v){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,`Splitter requires two SplitterPanel components as children which are displayed horizontally by default.`,-1)]]),_:1},16),t(`div`,O,[o(h,{style:{height:`300px`}},{default:d(()=>[o(g,{class:`flex items-center justify-center`},{default:d(()=>[...s[1]||=[n(` Panel 1 `,-1)]]),_:1}),o(g,{class:`flex items-center justify-center`},{default:d(()=>[...s[2]||=[n(` Panel 2 `,-1)]]),_:1})]),_:1})]),o(_,{code:m.code},null,8,[`code`])],64)}var A=s(D,[[`render`,k]]),j={data(){return{code:{basic:`
import Splitter from '@wawjs/vue-prime/splitter';
import SplitterPanel from '@wawjs/vue-prime/splitterpanel';
`}}}};function M(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=s(j,[[`render`,M]]),P={data(){return{code:{basic:`
<Splitter style="height: 300px">
    <SplitterPanel class="flex items-center justify-center" :size="20" :minSize="10"> Panel 1 </SplitterPanel>
    <SplitterPanel :size="80">
        <Splitter layout="vertical">
            <SplitterPanel class="flex items-center justify-center" :size="15"> Panel 2 </SplitterPanel>
            <SplitterPanel :size="85">
                <Splitter>
                    <SplitterPanel class="flex items-center justify-center" :size="20"> Panel 3 </SplitterPanel>
                    <SplitterPanel class="flex items-center justify-center" :size="80"> Panel 4 </SplitterPanel>
                </Splitter>
            </SplitterPanel>
        </Splitter>
    </SplitterPanel>
</Splitter>
`,options:`
<template>
    <div class="card">
        <Splitter style="height: 300px">
            <SplitterPanel class="flex items-center justify-center" :size="20" :minSize="10"> Panel 1 </SplitterPanel>
            <SplitterPanel :size="80">
                <Splitter layout="vertical">
                    <SplitterPanel class="flex items-center justify-center" :size="15"> Panel 2 </SplitterPanel>
                    <SplitterPanel :size="85">
                        <Splitter>
                            <SplitterPanel class="flex items-center justify-center" :size="20"> Panel 3 </SplitterPanel>
                            <SplitterPanel class="flex items-center justify-center" :size="80"> Panel 4 </SplitterPanel>
                        </Splitter>
                    </SplitterPanel>
                </Splitter>
            </SplitterPanel>
        </Splitter>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Splitter style="height: 300px">
            <SplitterPanel class="flex items-center justify-center" :size="20" :minSize="10"> Panel 1 </SplitterPanel>
            <SplitterPanel :size="80">
                <Splitter layout="vertical">
                    <SplitterPanel class="flex items-center justify-center" :size="15"> Panel 2 </SplitterPanel>
                    <SplitterPanel :size="85">
                        <Splitter>
                            <SplitterPanel class="flex items-center justify-center" :size="20"> Panel 3 </SplitterPanel>
                            <SplitterPanel class="flex items-center justify-center" :size="80"> Panel 4 </SplitterPanel>
                        </Splitter>
                    </SplitterPanel>
                </Splitter>
            </SplitterPanel>
        </Splitter>
    </div>
</template>

<script setup>
<\/script>
`}}}},F={class:`card`};function I(a,s,u,f,m,v){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,`Splitters can be combined to create advanced layouts.`,-1)]]),_:1},16),t(`div`,F,[o(h,{style:{height:`300px`}},{default:d(()=>[o(g,{class:`flex items-center justify-center`,size:20,minSize:10},{default:d(()=>[...s[1]||=[n(` Panel 1 `,-1)]]),_:1}),o(g,{size:80},{default:d(()=>[o(h,{layout:`vertical`},{default:d(()=>[o(g,{class:`flex items-center justify-center`,size:15},{default:d(()=>[...s[2]||=[n(` Panel 2 `,-1)]]),_:1}),o(g,{size:85},{default:d(()=>[o(h,null,{default:d(()=>[o(g,{class:`flex items-center justify-center`,size:20},{default:d(()=>[...s[3]||=[n(` Panel 3 `,-1)]]),_:1}),o(g,{class:`flex items-center justify-center`,size:80},{default:d(()=>[...s[4]||=[n(` Panel 4 `,-1)]]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})]),o(_,{code:m.code},null,8,[`code`])],64)}var L=s(P,[[`render`,I]]),R={data(){return{code:{basic:`
<Splitter style="height: 300px">
    <SplitterPanel class="flex items-center justify-center" :size="25" :minSize="10"> Panel 1 </SplitterPanel>
    <SplitterPanel class="flex items-center justify-center" :size="75"> Panel 2 </SplitterPanel>
</Splitter>
`,options:`
<template>
    <div class="card">
        <Splitter style="height: 300px">
            <SplitterPanel class="flex items-center justify-center" :size="25" :minSize="10"> Panel 1 </SplitterPanel>
            <SplitterPanel class="flex items-center justify-center" :size="75"> Panel 2 </SplitterPanel>
        </Splitter>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Splitter style="height: 300px">
            <SplitterPanel class="flex items-center justify-center" :size="25" :minSize="10"> Panel 1 </SplitterPanel>
            <SplitterPanel class="flex items-center justify-center" :size="75"> Panel 2 </SplitterPanel>
        </Splitter>
    </div>
</template>

<script setup>
<\/script>
`}}}},z={class:`card`};function B(a,s,u,f,m,v){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`Initial dimension of a panel is percentage based and defined using the `),t(`i`,null,`size`),n(` property. In addition,`),t(`i`,null,`minSize`),n(` is provided to set a minimum value during a resize.`)],-1)]]),_:1},16),t(`div`,z,[o(h,{style:{height:`300px`}},{default:d(()=>[o(g,{class:`flex items-center justify-center`,size:25,minSize:10},{default:d(()=>[...s[1]||=[n(` Panel 1 `,-1)]]),_:1}),o(g,{class:`flex items-center justify-center`,size:75},{default:d(()=>[...s[2]||=[n(` Panel 2 `,-1)]]),_:1})]),_:1})]),o(_,{code:m.code},null,8,[`code`])],64)}var te=s(R,[[`render`,B]]),V={data(){return{code:{basic:`
<Splitter style="height: 300px" layout="vertical">
    <SplitterPanel class="flex items-center justify-center"> Panel 1 </SplitterPanel>
    <SplitterPanel class="flex items-center justify-center"> Panel 2 </SplitterPanel>
</Splitter>
`,options:`
<template>
    <div class="card">
        <Splitter style="height: 300px" layout="vertical">
            <SplitterPanel class="flex items-center justify-center"> Panel 1 </SplitterPanel>
            <SplitterPanel class="flex items-center justify-center"> Panel 2 </SplitterPanel>
        </Splitter>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Splitter style="height: 300px" layout="vertical">
            <SplitterPanel class="flex items-center justify-center"> Panel 1 </SplitterPanel>
            <SplitterPanel class="flex items-center justify-center"> Panel 2 </SplitterPanel>
        </Splitter>
    </div>
</template>

<script setup>
<\/script>
`}}}},H={class:`card`};function U(a,s,u,f,m,v){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`Panels are displayed as stacked by setting the `),t(`i`,null,`layout`),n(` to `),t(`i`,null,`vertical`),n(`.`)],-1)]]),_:1},16),t(`div`,H,[o(h,{style:{height:`300px`},layout:`vertical`},{default:d(()=>[o(g,{class:`flex items-center justify-center`},{default:d(()=>[...s[1]||=[n(` Panel 1 `,-1)]]),_:1}),o(g,{class:`flex items-center justify-center`},{default:d(()=>[...s[2]||=[n(` Panel 2 `,-1)]]),_:1})]),_:1})]),o(_,{code:m.code},null,8,[`code`])],64)}var W=s(V,[[`render`,U]]),G={data(){return{docs:[{data:x(`Splitter`),key:`Splitter`},{data:x(`SplitterPanel`),key:`SplitterPanel`}]}}};function K(e,t,r,i,s,c){return l(),a(S,{docs:s.docs},{default:d(()=>[o(h,{style:{height:`300px`},class:`w-full`},{default:d(()=>[o(g,{class:`flex items-center justify-center`},{default:d(()=>[...t[0]||=[n(` Panel 1 `,-1)]]),_:1}),o(g,{class:`flex items-center justify-center`},{default:d(()=>[...t[1]||=[n(` Panel 2 `,-1)]]),_:1})]),_:1})]),_:1},8,[`docs`])}var q=s(G,[[`render`,K]]),J={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:q},{id:`pt.doc.splitter`,label:`Splitter PT Options`,component:v,data:x(`Splitter`)},{id:`pt.doc.splitterpanel`,label:`SplitterPanel PT Options`,component:v,data:x(`SplitterPanel`)}]}}},Y={class:`doc-main`};function X(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,Y,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Splitter Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var Z=s(J,[[`render`,X]]),Q={};function ne(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var re=s(Q,[[`render`,ne]]),ie={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.splitter`,label:`Splitter CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:b(`Splitter`)},{id:`theming.classes.splitterpanel`,label:`SplitterPanel CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:b(`SplitterPanel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:ee(`Splitter`)},{id:`theming.preset`,label:`Built-in Presets`,component:C,data:`splitter`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:re}]}]}}},ae={class:`doc-main`};function oe(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,ae,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Splitter Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var $=s(ie,[[`render`,oe]]),se={data(){return{docs:[{id:`import`,label:`Import`,component:N},{id:`horizontal`,label:`Horizontal`,component:A},{id:`size`,label:`Size`,component:te},{id:`vertical`,label:`Vertical`,component:W},{id:`nested`,label:`Nested`,component:L},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:Z,themingDoc:$}}};function ce(e,t,n,r,i,o){return l(),a(y,{title:`Vue Splitter Component`,header:`Splitter`,description:`Splitter is utilized to separate and resize panels.`,componentDocs:i.docs,apiDocs:[`Splitter`,`SplitterPanel`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var le=s(se,[[`render`,ce]]);export{le as default};