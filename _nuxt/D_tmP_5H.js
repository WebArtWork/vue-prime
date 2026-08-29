import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./CY5Sq60B.js";import{t as f}from"./BDNMzG2s.js";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,r as b,t as x}from"./Dnb0vtka.js";import{t as S}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as C}from"./D6Qj02Cl.js";var w={};function T(e,a){let o=m;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(`Splitter bar defines `),s(`i`,null,`separator`),c(` as the role with `),s(`i`,null,`aria-orientation`),c(` set to either horizontal or vertical.`)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`tab`)]),s(`td`,null,`Moves focus through the splitter bar.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`down arrow`)]),s(`td`,null,`Moves a vertical splitter down.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`up arrow`)]),s(`td`,null,`Moves a vertical splitter up.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`left arrow`)]),s(`td`,null,`Moves a horizontal splitter to the left.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`right arrow`)]),s(`td`,null,`Moves a horizontal splitter to the right.`)])])])],-1)]]),_:1},16)}var E=f(w,[[`render`,T]]),D={data(){return{code:{basic:`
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
`}}}},O={class:`card`};function k(r,i,f,p,h,g){let _=m,y=C,b=d,x=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Splitter requires two SplitterPanel components as children which are displayed horizontally by default.`,-1)]]),_:1},16),s(`div`,O,[u(b,{style:{height:`300px`}},{default:t(()=>[u(y,{class:`flex items-center justify-center`},{default:t(()=>[...i[1]||=[c(` Panel 1 `,-1)]]),_:1}),u(y,{class:`flex items-center justify-center`},{default:t(()=>[...i[2]||=[c(` Panel 2 `,-1)]]),_:1})]),_:1})]),u(x,{code:h.code},null,8,[`code`])],64)}var A=f(D,[[`render`,k]]),j={data(){return{code:{basic:`
import Splitter from '@wawjs/vue-prime/splitter';
import SplitterPanel from '@wawjs/vue-prime/splitterpanel';
`}}}};function M(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var N=f(j,[[`render`,M]]),P={data(){return{code:{basic:`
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
`}}}},F={class:`card`};function I(r,i,f,p,h,g){let _=m,y=C,b=d,x=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Splitters can be combined to create advanced layouts.`,-1)]]),_:1},16),s(`div`,F,[u(b,{style:{height:`300px`}},{default:t(()=>[u(y,{class:`flex items-center justify-center`,size:20,minSize:10},{default:t(()=>[...i[1]||=[c(` Panel 1 `,-1)]]),_:1}),u(y,{size:80},{default:t(()=>[u(b,{layout:`vertical`},{default:t(()=>[u(y,{class:`flex items-center justify-center`,size:15},{default:t(()=>[...i[2]||=[c(` Panel 2 `,-1)]]),_:1}),u(y,{size:85},{default:t(()=>[u(b,null,{default:t(()=>[u(y,{class:`flex items-center justify-center`,size:20},{default:t(()=>[...i[3]||=[c(` Panel 3 `,-1)]]),_:1}),u(y,{class:`flex items-center justify-center`,size:80},{default:t(()=>[...i[4]||=[c(` Panel 4 `,-1)]]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})]),u(x,{code:h.code},null,8,[`code`])],64)}var L=f(P,[[`render`,I]]),R={data(){return{code:{basic:`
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
`}}}},z={class:`card`};function B(r,i,f,p,h,g){let _=m,y=C,b=d,x=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Initial dimension of a panel is percentage based and defined using the `),s(`i`,null,`size`),c(` property. In addition,`),s(`i`,null,`minSize`),c(` is provided to set a minimum value during a resize.`)],-1)]]),_:1},16),s(`div`,z,[u(b,{style:{height:`300px`}},{default:t(()=>[u(y,{class:`flex items-center justify-center`,size:25,minSize:10},{default:t(()=>[...i[1]||=[c(` Panel 1 `,-1)]]),_:1}),u(y,{class:`flex items-center justify-center`,size:75},{default:t(()=>[...i[2]||=[c(` Panel 2 `,-1)]]),_:1})]),_:1})]),u(x,{code:h.code},null,8,[`code`])],64)}var V=f(R,[[`render`,B]]),H={data(){return{code:{basic:`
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
`}}}},te={class:`card`};function U(r,i,f,p,h,g){let _=m,y=C,b=d,x=v;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Panels are displayed as stacked by setting the `),s(`i`,null,`layout`),c(` to `),s(`i`,null,`vertical`),c(`.`)],-1)]]),_:1},16),s(`div`,te,[u(b,{style:{height:`300px`},layout:`vertical`},{default:t(()=>[u(y,{class:`flex items-center justify-center`},{default:t(()=>[...i[1]||=[c(` Panel 1 `,-1)]]),_:1}),u(y,{class:`flex items-center justify-center`},{default:t(()=>[...i[2]||=[c(` Panel 2 `,-1)]]),_:1})]),_:1})]),u(x,{code:h.code},null,8,[`code`])],64)}var W=f(H,[[`render`,U]]),G={data(){return{docs:[{data:x(`Splitter`),key:`Splitter`},{data:x(`SplitterPanel`),key:`SplitterPanel`}]}}};function K(e,i,a,o,s,l){let f=C,p=d,m=S;return n(),r(m,{docs:s.docs},{default:t(()=>[u(p,{style:{height:`300px`},class:`w-full`},{default:t(()=>[u(f,{class:`flex items-center justify-center`},{default:t(()=>[...i[0]||=[c(` Panel 1 `,-1)]]),_:1}),u(f,{class:`flex items-center justify-center`},{default:t(()=>[...i[1]||=[c(` Panel 2 `,-1)]]),_:1})]),_:1})]),_:1},8,[`docs`])}var q=f(G,[[`render`,K]]),J={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:q},{id:`pt.doc.splitter`,label:`Splitter PT Options`,component:g,data:x(`Splitter`)},{id:`pt.doc.splitterpanel`,label:`SplitterPanel PT Options`,component:g,data:x(`SplitterPanel`)}]}}},Y={class:`doc-main`};function X(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Y,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Splitter Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Z=f(J,[[`render`,X]]),Q={};function ne(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var re=f(Q,[[`render`,ne]]),ie={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.splitter`,label:`Splitter CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`Splitter`)},{id:`theming.classes.splitterpanel`,label:`SplitterPanel CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`SplitterPanel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:g,data:b(`Splitter`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`splitter`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:re}]}]}}},ae={class:`doc-main`};function oe(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,ae,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Splitter Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var $=f(ie,[[`render`,oe]]),se={data(){return{docs:[{id:`import`,label:`Import`,component:N},{id:`horizontal`,label:`Horizontal`,component:A},{id:`size`,label:`Size`,component:V},{id:`vertical`,label:`Vertical`,component:W},{id:`nested`,label:`Nested`,component:L},{id:`accessibility`,label:`Accessibility`,component:E}],ptComponent:Z,themingDoc:$}}};function ce(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue Splitter Component`,header:`Splitter`,description:`Splitter is utilized to separate and resize panels.`,componentDocs:o.docs,apiDocs:[`Splitter`,`SplitterPanel`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var le=f(se,[[`render`,ce]]);export{le as default};