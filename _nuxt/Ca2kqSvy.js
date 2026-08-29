import{Ft as e,Nt as t,Q as n,R as r,d as i,k as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./BJe5RCUZ.js";import{t as p}from"./4-3JFtAV.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{n as y,t as b}from"./UnDkH7mC.js";import{t as x}from"./DL-XYGXz.js";import{n as S,r as C,t as w}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as T}from"./CiMBWsLk.js";var E={};function D(e,t){let o=f,s=_;return r(),i(s,a({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:n(()=>[t[47]||=c(`h3`,null,`Screen Reader`,-1),t[48]||=c(`p`,null,[l(`Paginator is placed inside a `),c(`i`,null,`nav`),l(` element to indicate a navigation section. All of the paginator elements can be customized using templating however the default behavious is listed below.`)],-1),c(`p`,null,[t[1]||=l(` First, previous, next and last page navigators elements with `,-1),t[2]||=c(`i`,null,`aria-label`,-1),t[3]||=l(` attributes referring to the `,-1),t[4]||=c(`i`,null,`aria.firstPageLabel`,-1),t[5]||=l(`, `,-1),t[6]||=c(`i`,null,`aria.prevPageLabel`,-1),t[7]||=l(`, `,-1),t[8]||=c(`i`,null,`aria.nextPageLabel`,-1),t[9]||=l(` and `,-1),t[10]||=c(`i`,null,`aria.lastPageLabel`,-1),t[11]||=l(` properties of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[0]||=[l(`locale`,-1)]]),_:1}),t[12]||=l(` API respectively. `,-1)]),c(`p`,null,[t[14]||=l(` Page links are also button elements with an `,-1),t[15]||=c(`i`,null,`aria-label`,-1),t[16]||=l(` attribute derived from the `,-1),t[17]||=c(`i`,null,`aria.pageLabel`,-1),t[18]||=l(` of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[13]||=[l(`locale`,-1)]]),_:1}),t[19]||=l(` API. Current page is marked with `,-1),t[20]||=c(`i`,null,`aria-current`,-1),t[21]||=l(` set to "page" as well. `,-1)]),t[49]||=c(`p`,null,[l(`Current page report uses `),c(`i`,null,`aria-live="polite"`),l(` to instruct screen reader about the changes to the pagination state.`)],-1),c(`p`,null,[t[24]||=l(` Rows per page dropdown internally uses a dropdown component, refer to the `,-1),d(o,{to:`/select`},{default:n(()=>[...t[22]||=[l(`select`,-1)]]),_:1}),t[25]||=l(` documentation for accessibility details. Additionally, the dropdown uses an `,-1),t[26]||=c(`i`,null,`aria-label`,-1),t[27]||=l(` from the `,-1),t[28]||=c(`i`,null,`aria.rowsPerPageLabel`,-1),t[29]||=l(` property of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[23]||=[l(`locale`,-1)]]),_:1}),t[30]||=l(` API. `,-1)]),c(`p`,null,[t[32]||=l(` Jump to page input is an `,-1),t[33]||=c(`i`,null,`input`,-1),t[34]||=l(` element with an `,-1),t[35]||=c(`i`,null,`aria-label`,-1),t[36]||=l(` that refers to the `,-1),t[37]||=c(`i`,null,`aria.jumpToPageInputLabel`,-1),t[38]||=l(` property and jump to page dropdown internally uses a dropdown component, with an `,-1),t[39]||=c(`i`,null,`aria-label`,-1),t[40]||=l(` that refers to the `,-1),t[41]||=c(`i`,null,`aria.jumpToPageDropdownLabel`,-1),t[42]||=l(` property of the `,-1),d(o,{to:`/configuration/#locale`},{default:n(()=>[...t[31]||=[l(`locale`,-1)]]),_:1}),t[43]||=l(` API. `,-1)]),t[50]||=c(`h3`,null,`Keyboard Support`,-1),t[51]||=c(`div`,{class:`doc-tablewrapper`},[c(`table`,{class:`doc-table`},[c(`thead`,null,[c(`tr`,null,[c(`th`,null,`Key`),c(`th`,null,`Function`)])]),c(`tbody`,null,[c(`tr`,null,[c(`td`,null,[c(`i`,null,`tab`)]),c(`td`,null,`Moves focus through the paginator elements.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`enter`)]),c(`td`,null,`Executes the paginator element action.`)]),c(`tr`,null,[c(`td`,null,[c(`i`,null,`space`)]),c(`td`,null,`Executes the paginator element action.`)])])])],-1),t[52]||=c(`h3`,null,`Rows Per Page Dropdown Keyboard Support`,-1),c(`p`,null,[t[45]||=l(`Refer to the `,-1),d(o,{to:`/select`},{default:n(()=>[...t[44]||=[l(`select`,-1)]]),_:1}),t[46]||=l(` documentation for more details about keyboard support.`,-1)])]),_:1},16)}var O=m(E,[[`render`,D]]),k={data(){return{code:{basic:`
<Paginator :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]"></Paginator>
`,options:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]"></Paginator>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]"></Paginator>
    </div>
</template>

<script setup>
<\/script>
`}}}},A={class:`card`};function j(e,i,a,f,m,h){let g=_,v=p,y=x;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(` Paginator is used as a controlled component with `),c(`i`,null,`first`),l(` and `),c(`i`,null,`rows`),l(` properties to manage the first index and number of records to display per page. Total number of records need to be with `),c(`i`,null,`totalRecords`),l(` property. Default template includes a dropdown to change the `),c(`i`,null,`rows`),l(` so `),c(`i`,null,`rowsPerPageOptions`),l(` is also necessary for the dropdown options. `)],-1)]]),_:1},16),c(`div`,A,[d(v,{rows:10,totalRecords:120,rowsPerPageOptions:[10,20,30]})]),d(y,{code:m.code},null,8,[`code`])],64)}var M=m(k,[[`render`,j]]),N={data(){return{first:0,code:{basic:`
<Paginator :rows="10" :totalRecords="120" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
    currentPageReportTemplate="Showing {first} to {last} of {totalRecords}" />
`,options:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords}" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            first: 0
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords}" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const first = ref(0);
<\/script>
`}}}},P={class:`card`};function F(e,i,a,l,f,m){let h=_,g=p,v=x;return r(),o(s,null,[d(h,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,`Current page report item in the template displays information about the pagination state. Default value is ({currentPage} of {totalPages}) whereas available placeholders are the following;`,-1),c(`ul`,{class:`mb-6 leading-relaxed`},[c(`li`,null,`{currentPage}`),c(`li`,null,`{totalPages}`),c(`li`,null,`{rows}`),c(`li`,null,`{first}`),c(`li`,null,`{last}`),c(`li`,null,`{totalRecords}`)],-1)]]),_:1},16),c(`div`,P,[d(g,{rows:10,totalRecords:120,template:`FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,currentPageReportTemplate:`Showing {first} to {last} of {totalRecords}`})]),d(v,{code:f.code},null,8,[`code`])],64)}var I=m(N,[[`render`,F]]),L={data(){return{code:{basic:`
<Paginator :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]">
    <template #start="slotProps">
        Page: {{ slotProps.state.page }}
        First: {{ slotProps.state.first }}
        Rows: {{ slotProps.state.rows }}
    </template>
    <template #end>
        <Button type="button" icon="pi pi-search" />
    </template>
</Paginator>
`,options:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]">
            <template #start="slotProps">
                Page: {{ slotProps.state.page }}
                First: {{ slotProps.state.first }}
                Rows: {{ slotProps.state.rows }}
            </template>
            <template #end>
                <Button type="button" icon="pi pi-search" />
            </template>
        </Paginator>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]">
            <template #start="slotProps">
                Page: {{ slotProps.state.page }}
                First: {{ slotProps.state.first }}
                Rows: {{ slotProps.state.rows }}
            </template>
            <template #end>
                <Button type="button" icon="pi pi-search" />
            </template>
        </Paginator>
    </div>
</template>

<script setup>
<\/script>
`}}}},R={class:`card`};function z(i,a,f,m,g,v){let y=_,b=h,S=p,C=x;return r(),o(s,null,[d(y,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`There are two templates available named `),c(`i`,null,`start`),l(` and `),c(`i`,null,`end`),l(` to add custom content to these locations. Both templates get a state object as a slot property to provide the current page, first index and the rows.`)],-1)]]),_:1},16),c(`div`,R,[d(S,{rows:10,totalRecords:120,rowsPerPageOptions:[10,20,30]},{start:n(t=>[l(` Page: `+e(t.state.page)+` First: `+e(t.state.first)+` Rows: `+e(t.state.rows),1)]),end:n(()=>[d(b,{type:`button`,icon:`pi pi-search`})]),_:1})]),d(C,{code:g.code},null,8,[`code`])],64)}var B=m(L,[[`render`,z]]),V={data(){return{code:{basic:`
<Paginator :rows="10" :totalRecords="120">
    <template #container="{ first, last, page, pageCount, prevPageCallback, nextPageCallback, totalRecords }">
        <div class="flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between">
            <Button icon="pi pi-chevron-left" rounded variant="text" @click="prevPageCallback" :disabled="page === 0" />
            <div class="text-color font-medium">
                <span class="hidden sm:block">Showing {{ first }} to {{ last }} of {{ totalRecords }}</span>
                <span class="block sm:hidden">Page {{ page + 1 }} of {{ pageCount }}</span>
            </div>
            <Button icon="pi pi-chevron-right" rounded variant="text" @click="nextPageCallback" :disabled="page === pageCount - 1" />
        </div>
    </template>
</Paginator>
`,options:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120">
            <template #container="{ first, last, page, pageCount, prevPageCallback, nextPageCallback, totalRecords }">
                <div class="flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between">
                    <Button icon="pi pi-chevron-left" rounded variant="text" @click="prevPageCallback" :disabled="page === 0" />
                    <div class="text-color font-medium">
                        <span class="hidden sm:block">Showing {{ first }} to {{ last }} of {{ totalRecords }}</span>
                        <span class="block sm:hidden">Page {{ page + 1 }} of {{ pageCount }}</span>
                    </div>
                    <Button icon="pi pi-chevron-right" rounded variant="text" @click="nextPageCallback" :disabled="page === pageCount - 1" />
                </div>
            </template>
        </Paginator>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Paginator :rows="10" :totalRecords="120">
            <template #container="{ first, last, page, pageCount, prevPageCallback, nextPageCallback, totalRecords }">
                <div class="flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between">
                    <Button icon="pi pi-chevron-left" rounded variant="text" @click="prevPageCallback" :disabled="page === 0" />
                    <div class="text-color font-medium">
                        <span class="hidden sm:block">Showing {{ first }} to {{ last }} of {{ totalRecords }}</span>
                        <span class="block sm:hidden">Page {{ page + 1 }} of {{ pageCount }}</span>
                    </div>
                    <Button icon="pi pi-chevron-right" rounded variant="text" @click="nextPageCallback" :disabled="page === pageCount - 1" />
                </div>
            </template>
        </Paginator>
    </div>
</template>

<script setup>
<\/script>
`}}}},H={class:`card`},U={class:`flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between`},W={class:`text-color font-medium`},G={class:`hidden sm:block`},K={class:`block sm:hidden`};function q(i,a,f,m,g,v){let y=_,b=h,S=p,C=x;return r(),o(s,null,[d(y,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`Headless mode is enabled by defining a `),c(`i`,null,`container`),l(` slot that lets you implement entire UI instead of the default elements. The template receives the following data;`)],-1),c(`ul`,{class:`mb-6 leading-relaxed`},[c(`li`,null,`first`),c(`li`,null,`last`),c(`li`,null,`rows`),c(`li`,null,`page`),c(`li`,null,`pageCount`),c(`li`,null,`totalRecords`),c(`li`,null,`firstPageCallback`),c(`li`,null,`lastPageCallback`),c(`li`,null,`prevPageCallback`),c(`li`,null,`nextPageCallback`),c(`li`,null,`rowChangeCallback`)],-1)]]),_:1},16),c(`div`,H,[d(S,{rows:10,totalRecords:120},{container:n(({first:t,last:n,page:r,pageCount:i,prevPageCallback:a,nextPageCallback:o,totalRecords:s})=>[c(`div`,U,[d(b,{icon:`pi pi-chevron-left`,rounded:``,variant:`text`,onClick:a,disabled:r===0},null,8,[`onClick`,`disabled`]),c(`div`,W,[c(`span`,G,`Showing `+e(t)+` to `+e(n)+` of `+e(s),1),c(`span`,K,`Page `+e(r+1)+` of `+e(i),1)]),d(b,{icon:`pi pi-chevron-right`,rounded:``,variant:`text`,onClick:o,disabled:r===i-1},null,8,[`onClick`,`disabled`])])]),_:1})]),d(C,{code:g.code},null,8,[`code`])],64)}var J=m(V,[[`render`,q]]),te={data(){return{code:{basic:`
import Paginator from '@wawjs/vue-prime/paginator';
`}}}};function Y(e,n,i,a,c,l){let f=_,p=x;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var X=m(te,[[`render`,Y]]),Z={data(){return{code:{basic:`
<Paginator
    :template="{
        '640px': 'PrevPageLink CurrentPageReport NextPageLink',
        '960px': 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink',
        '1300px': 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink',
        default: 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink JumpToPageDropdown JumpToPageInput'
    }"
    :rows="10"
    :totalRecords="120">
</Paginator>
`,options:`
<template>
    <div class="card">
        <Paginator
            :template="{
                '640px': 'PrevPageLink CurrentPageReport NextPageLink',
                '960px': 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink',
                '1300px': 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink',
                default: 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink JumpToPageDropdown JumpToPageInput'
            }"
            :rows="10"
            :totalRecords="120">
        </Paginator>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Paginator
            :template="{
                '640px': 'PrevPageLink CurrentPageReport NextPageLink',
                '960px': 'FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink',
                '1300px': 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink',
                default: 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink JumpToPageDropdown JumpToPageInput'
            }"
            :rows="10"
            :totalRecords="120">
        </Paginator>
    </div>
</template>

<script setup>
<\/script>
`}}}},Q={class:`card`};function ne(e,i,a,l,f,m){let h=_,g=p,v=x;return r(),o(s,null,[d(h,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,` Paginator elements can be customized per screen size by defining a template per breakpoint. Note that breakpoints are based on max-width setting, if default key is omitted then the default template would be used. Example below has 4 settings; up to 640px, between 641px-960px, between 961px-1300px and larger than 1301px which is the default. `,-1)]]),_:1},16),c(`div`,Q,[d(g,{template:{"640px":`PrevPageLink CurrentPageReport NextPageLink`,"960px":`FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,"1300px":`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink`,default:`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink JumpToPageDropdown JumpToPageInput`},rows:10,totalRecords:120})]),d(v,{code:f.code},null,8,[`code`])],64)}var re=m(Z,[[`render`,ne]]),ie={data(){return{first:0,code:{basic:`
<Paginator v-model:first="first" :rows="1" :totalRecords="12" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink" />

<div class="p-4 text-center">
    <img :src="\`https://primefaces.org/cdn/primevue/images/nature/nature\${first + 1}.jpg\`" :alt="first" class="rounded w-full sm:w-[30rem]" />
</div>
`,options:`
<template>
    <div class="card">
        <Paginator v-model:first="first" :rows="1" :totalRecords="12" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink" />

        <div class="p-4 text-center">
            <img :src="\`https://primefaces.org/cdn/primevue/images/nature/nature\${first + 1}.jpg\`" :alt="first" class="rounded w-full sm:w-[30rem]" />
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            first: 0
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Paginator v-model:first="first" :rows="1" :totalRecords="12" template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink" />

        <div class="p-4 text-center">
            <img :src="\`https://primefaces.org/cdn/primevue/images/nature/nature\${first + 1}.jpg\`" :alt="first" class="rounded w-full sm:w-[30rem]" />
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const first = ref(0);
<\/script>
`}}}},ae={class:`card`},oe={class:`p-4 text-center`},se=[`src`,`alt`];function ce(e,i,a,f,m,h){let g=_,v=p,y=x;return r(),o(s,null,[d(g,t(u(e.$attrs)),{default:n(()=>[...i[1]||=[c(`p`,null,[l(` Paginator elements can be customized using the `),c(`i`,null,`template`),l(` property using the predefined keys, default value is "FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown". Here are the available elements that can be placed inside a paginator in any order. `)],-1),c(`ul`,{class:`mb-6 leading-relaxed`},[c(`li`,null,`FirstPageLink`),c(`li`,null,`PrevPageLink`),c(`li`,null,`PageLinks`),c(`li`,null,`NextPageLink`),c(`li`,null,`LastPageLink`),c(`li`,null,`RowsPerPageDropdown`),c(`li`,null,`JumpToPageDropdown`),c(`li`,null,`JumpToPageInput`),c(`li`,null,`CurrentPageReport`)],-1)]]),_:1},16),c(`div`,ae,[d(v,{first:m.first,"onUpdate:first":i[0]||=e=>m.first=e,rows:1,totalRecords:12,template:`FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`},null,8,[`first`]),c(`div`,oe,[c(`img`,{src:`https://primefaces.org/cdn/primevue/images/nature/nature${m.first+1}.jpg`,alt:m.first,class:`rounded w-full sm:w-[30rem]`},null,8,se)])]),d(y,{code:m.code},null,8,[`code`])],64)}var le=m(ie,[[`render`,ce]]),ue={data(){return{docs:[{data:w(`Paginator`),key:`Paginator`}]}}},de={class:`w-full`};function fe(e,t,a,o,s,l){let u=p,f=ee;return r(),i(f,{docs:s.docs},{default:n(()=>[c(`div`,de,[d(u,{rows:10,totalRecords:120,rowsPerPageOptions:[10,20,30]})])]),_:1},8,[`docs`])}var pe=m(ue,[[`render`,fe]]),me={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:pe},{id:`pt.doc.paginator`,label:`Paginator PT Options`,component:y,data:w(`Paginator`)}]}}},he={class:`doc-main`};function ge(e,t,n,i,a,l){let u=g,f=v;return r(),o(s,null,[c(`div`,he,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Paginator Pass Through`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var _e=m(me,[[`render`,ge]]),ve={};function ye(e,a){let o=_;return r(),i(o,t(u(e.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(` Visit `),c(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),l(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var be=m(ve,[[`render`,ye]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:S(`Paginator`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:C(`Paginator`)},{id:`theming.preset`,label:`Built-in Presets`,component:T,data:`paginator`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:be}]}]}}},xe={class:`doc-main`};function Se(e,t,n,i,a,l){let u=g,f=v;return r(),o(s,null,[c(`div`,xe,[t[0]||=c(`div`,{class:`doc-intro`},[c(`h1`,null,`Paginator Theming`)],-1),d(u,{docs:a.docs},null,8,[`docs`])]),d(f,{docs:a.docs},null,8,[`docs`])],64)}var Ce=m($,[[`render`,Se]]),we={data(){return{docs:[{id:`import`,label:`Import`,component:X},{id:`basic`,label:`Basic`,component:M},{id:`template`,label:`Template`,component:le},{id:`currentpagereport`,label:`Current Page Report`,component:I},{id:`responsive`,label:`Responsive`,component:re},{id:`customcontent`,label:`Custom Content`,component:B},{id:`headless`,label:`Headless`,component:J},{id:`accessibility`,label:`Accessibility`,component:O}],ptComponent:_e,themingDoc:Ce}}};function Te(e,t,n,a,o,s){let c=b;return r(),i(c,{title:`Vue Paginator Component`,header:`Paginator`,description:`Paginator displays data in paged format and provides navigation between pages.`,componentDocs:o.docs,apiDocs:[`Paginator`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ee=m(we,[[`render`,Te]]);export{Ee as default};