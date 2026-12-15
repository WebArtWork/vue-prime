//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,hn as l,jr as u,lr as d,nr as f,pn as p,t as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./p08I9JAN.js";import{t as b}from"./DOkw7HVA.js";import{r as x,t as S}from"./CX0eGGVu.js";import{n as ee,r as C,t as w}from"./BVho7Rb6.js";import{t as T}from"./DPxNq1LU.js";import{t as E}from"./D16u7m1l.js";var D={};function O(e,r){return d(),o(_,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[r[47]||=t(`h3`,null,`Screen Reader`,-1),r[48]||=t(`p`,null,[n(`Paginator is placed inside a `),t(`i`,null,`nav`),n(` element to indicate a navigation section. All of the paginator elements can be customized using templating however the default behavious is listed below.`)],-1),t(`p`,null,[r[1]||=n(` First, previous, next and last page navigators elements with `,-1),r[2]||=t(`i`,null,`aria-label`,-1),r[3]||=n(` attributes referring to the `,-1),r[4]||=t(`i`,null,`aria.firstPageLabel`,-1),r[5]||=n(`, `,-1),r[6]||=t(`i`,null,`aria.prevPageLabel`,-1),r[7]||=n(`, `,-1),r[8]||=t(`i`,null,`aria.nextPageLabel`,-1),r[9]||=n(` and `,-1),r[10]||=t(`i`,null,`aria.lastPageLabel`,-1),r[11]||=n(` properties of the `,-1),l(p,{to:`/configuration/#locale`},{default:h(()=>[...r[0]||=[n(`locale`,-1)]]),_:1}),r[12]||=n(` API respectively. `,-1)]),t(`p`,null,[r[14]||=n(` Page links are also button elements with an `,-1),r[15]||=t(`i`,null,`aria-label`,-1),r[16]||=n(` attribute derived from the `,-1),r[17]||=t(`i`,null,`aria.pageLabel`,-1),r[18]||=n(` of the `,-1),l(p,{to:`/configuration/#locale`},{default:h(()=>[...r[13]||=[n(`locale`,-1)]]),_:1}),r[19]||=n(` API. Current page is marked with `,-1),r[20]||=t(`i`,null,`aria-current`,-1),r[21]||=n(` set to "page" as well. `,-1)]),r[49]||=t(`p`,null,[n(`Current page report uses `),t(`i`,null,`aria-live="polite"`),n(` to instruct screen reader about the changes to the pagination state.`)],-1),t(`p`,null,[r[24]||=n(` Rows per page dropdown internally uses a dropdown component, refer to the `,-1),l(p,{to:`/select`},{default:h(()=>[...r[22]||=[n(`select`,-1)]]),_:1}),r[25]||=n(` documentation for accessibility details. Additionally, the dropdown uses an `,-1),r[26]||=t(`i`,null,`aria-label`,-1),r[27]||=n(` from the `,-1),r[28]||=t(`i`,null,`aria.rowsPerPageLabel`,-1),r[29]||=n(` property of the `,-1),l(p,{to:`/configuration/#locale`},{default:h(()=>[...r[23]||=[n(`locale`,-1)]]),_:1}),r[30]||=n(` API. `,-1)]),t(`p`,null,[r[32]||=n(` Jump to page input is an `,-1),r[33]||=t(`i`,null,`input`,-1),r[34]||=n(` element with an `,-1),r[35]||=t(`i`,null,`aria-label`,-1),r[36]||=n(` that refers to the `,-1),r[37]||=t(`i`,null,`aria.jumpToPageInputLabel`,-1),r[38]||=n(` property and jump to page dropdown internally uses a dropdown component, with an `,-1),r[39]||=t(`i`,null,`aria-label`,-1),r[40]||=n(` that refers to the `,-1),r[41]||=t(`i`,null,`aria.jumpToPageDropdownLabel`,-1),r[42]||=n(` property of the `,-1),l(p,{to:`/configuration/#locale`},{default:h(()=>[...r[31]||=[n(`locale`,-1)]]),_:1}),r[43]||=n(` API. `,-1)]),r[50]||=t(`h3`,null,`Keyboard Support`,-1),r[51]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus through the paginator elements.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Executes the paginator element action.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Executes the paginator element action.`)])])])],-1),r[52]||=t(`h3`,null,`Rows Per Page Dropdown Keyboard Support`,-1),t(`p`,null,[r[45]||=n(`Refer to the `,-1),l(p,{to:`/select`},{default:h(()=>[...r[44]||=[n(`select`,-1)]]),_:1}),r[46]||=n(` documentation for more details about keyboard support.`,-1)])]),_:1},16)}var k=c(D,[[`render`,O]]),A={data(){return{code:{basic:`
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
`}}}},j={class:`card`};function M(r,o,c,l,f,p){return d(),e(a,null,[s(_,u(i(r.$attrs)),{default:h(()=>[...o[0]||=[t(`p`,null,[n(` Paginator is used as a controlled component with `),t(`i`,null,`first`),n(` and `),t(`i`,null,`rows`),n(` properties to manage the first index and number of records to display per page. Total number of records need to be with `),t(`i`,null,`totalRecords`),n(` property. Default template includes a dropdown to change the `),t(`i`,null,`rows`),n(` so `),t(`i`,null,`rowsPerPageOptions`),n(` is also necessary for the dropdown options. `)],-1)]]),_:1},16),t(`div`,j,[s(y,{rows:10,totalRecords:120,rowsPerPageOptions:[10,20,30]})]),s(b,{code:f.code},null,8,[`code`])],64)}var N=c(A,[[`render`,M]]),P={data(){return{first:0,code:{basic:`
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
`}}}},F={class:`card`};function I(n,r,o,c,l,f){return d(),e(a,null,[s(_,u(i(n.$attrs)),{default:h(()=>[...r[0]||=[t(`p`,null,`Current page report item in the template displays information about the pagination state. Default value is ({currentPage} of {totalPages}) whereas available placeholders are the following;`,-1),t(`ul`,{class:`mb-6 leading-relaxed`},[t(`li`,null,`{currentPage}`),t(`li`,null,`{totalPages}`),t(`li`,null,`{rows}`),t(`li`,null,`{first}`),t(`li`,null,`{last}`),t(`li`,null,`{totalRecords}`)],-1)]]),_:1},16),t(`div`,F,[s(y,{rows:10,totalRecords:120,template:`FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,currentPageReportTemplate:`Showing {first} to {last} of {totalRecords}`})]),s(b,{code:l.code},null,8,[`code`])],64)}var L=c(P,[[`render`,I]]),R={data(){return{code:{basic:`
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
`}}}},z={class:`card`};function B(o,c,l,f,p,g){return d(),e(a,null,[s(_,u(i(o.$attrs)),{default:h(()=>[...c[0]||=[t(`p`,null,[n(`There are two templates available named `),t(`i`,null,`start`),n(` and `),t(`i`,null,`end`),n(` to add custom content to these locations. Both templates get a state object as a slot property to provide the current page, first index and the rows.`)],-1)]]),_:1},16),t(`div`,z,[s(y,{rows:10,totalRecords:120,rowsPerPageOptions:[10,20,30]},{start:h(e=>[n(` Page: `+r(e.state.page)+` First: `+r(e.state.first)+` Rows: `+r(e.state.rows),1)]),end:h(()=>[s(m,{type:`button`,icon:`pi pi-search`})]),_:1})]),s(b,{code:p.code},null,8,[`code`])],64)}var V=c(R,[[`render`,B]]),H={data(){return{code:{basic:`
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
`}}}},U={class:`card`},W={class:`flex items-center gap-4 border border-primary bg-transparent rounded-full w-full py-1 px-2 justify-between`},G={class:`text-color font-medium`},K={class:`hidden sm:block`},q={class:`block sm:hidden`};function J(o,c,l,f,p,g){return d(),e(a,null,[s(_,u(i(o.$attrs)),{default:h(()=>[...c[0]||=[t(`p`,null,[n(`Headless mode is enabled by defining a `),t(`i`,null,`container`),n(` slot that lets you implement entire UI instead of the default elements. The template receives the following data;`)],-1),t(`ul`,{class:`mb-6 leading-relaxed`},[t(`li`,null,`first`),t(`li`,null,`last`),t(`li`,null,`rows`),t(`li`,null,`page`),t(`li`,null,`pageCount`),t(`li`,null,`totalRecords`),t(`li`,null,`firstPageCallback`),t(`li`,null,`lastPageCallback`),t(`li`,null,`prevPageCallback`),t(`li`,null,`nextPageCallback`),t(`li`,null,`rowChangeCallback`)],-1)]]),_:1},16),t(`div`,U,[s(y,{rows:10,totalRecords:120},{container:h(({first:e,last:n,page:i,pageCount:a,prevPageCallback:o,nextPageCallback:c,totalRecords:l})=>[t(`div`,W,[s(m,{icon:`pi pi-chevron-left`,rounded:``,variant:`text`,onClick:o,disabled:i===0},null,8,[`onClick`,`disabled`]),t(`div`,G,[t(`span`,K,`Showing `+r(e)+` to `+r(n)+` of `+r(l),1),t(`span`,q,`Page `+r(i+1)+` of `+r(a),1)]),s(m,{icon:`pi pi-chevron-right`,rounded:``,variant:`text`,onClick:c,disabled:i===a-1},null,8,[`onClick`,`disabled`])])]),_:1})]),s(b,{code:p.code},null,8,[`code`])],64)}var Y=c(H,[[`render`,J]]),X={data(){return{code:{basic:`
import Paginator from '@wawjs/vue-prime/paginator';
`}}}};function te(t,n,r,o,c,l){return d(),e(a,null,[s(_,u(i(t.$attrs)),null,16),s(b,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Z=c(X,[[`render`,te]]),Q={data(){return{code:{basic:`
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
`}}}},ne={class:`card`};function re(n,r,o,c,l,f){return d(),e(a,null,[s(_,u(i(n.$attrs)),{default:h(()=>[...r[0]||=[t(`p`,null,` Paginator elements can be customized per screen size by defining a template per breakpoint. Note that breakpoints are based on max-width setting, if default key is omitted then the default template would be used. Example below has 4 settings; up to 640px, between 641px-960px, between 961px-1300px and larger than 1301px which is the default. `,-1)]]),_:1},16),t(`div`,ne,[s(y,{template:{"640px":`PrevPageLink CurrentPageReport NextPageLink`,"960px":`FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`,"1300px":`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink`,default:`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink JumpToPageDropdown JumpToPageInput`},rows:10,totalRecords:120})]),s(b,{code:l.code},null,8,[`code`])],64)}var ie=c(Q,[[`render`,re]]),ae={data(){return{first:0,code:{basic:`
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
`}}}},oe={class:`card`},se={class:`p-4 text-center`},ce=[`src`,`alt`];function le(r,o,c,l,f,p){return d(),e(a,null,[s(_,u(i(r.$attrs)),{default:h(()=>[...o[1]||=[t(`p`,null,[n(` Paginator elements can be customized using the `),t(`i`,null,`template`),n(` property using the predefined keys, default value is "FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown". Here are the available elements that can be placed inside a paginator in any order. `)],-1),t(`ul`,{class:`mb-6 leading-relaxed`},[t(`li`,null,`FirstPageLink`),t(`li`,null,`PrevPageLink`),t(`li`,null,`PageLinks`),t(`li`,null,`NextPageLink`),t(`li`,null,`LastPageLink`),t(`li`,null,`RowsPerPageDropdown`),t(`li`,null,`JumpToPageDropdown`),t(`li`,null,`JumpToPageInput`),t(`li`,null,`CurrentPageReport`)],-1)]]),_:1},16),t(`div`,oe,[s(y,{first:f.first,"onUpdate:first":o[0]||=e=>f.first=e,rows:1,totalRecords:12,template:`FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink`},null,8,[`first`]),t(`div`,se,[t(`img`,{src:`https://primefaces.org/cdn/primevue/images/nature/nature${f.first+1}.jpg`,alt:f.first,class:`rounded w-full sm:w-[30rem]`},null,8,ce)])]),s(b,{code:f.code},null,8,[`code`])],64)}var ue=c(ae,[[`render`,le]]),de={data(){return{docs:[{data:w(`Paginator`),key:`Paginator`}]}}},fe={class:`w-full`};function pe(e,n,r,i,a,c){return d(),o(T,{docs:a.docs},{default:h(()=>[t(`div`,fe,[s(y,{rows:10,totalRecords:120,rowsPerPageOptions:[10,20,30]})])]),_:1},8,[`docs`])}var me=c(de,[[`render`,pe]]),he={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:me},{id:`pt.doc.paginator`,label:`Paginator PT Options`,component:x,data:w(`Paginator`)}]}}},ge={class:`doc-main`};function _e(n,r,i,o,c,l){return d(),e(a,null,[t(`div`,ge,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Paginator Pass Through`)],-1),s(g,{docs:c.docs},null,8,[`docs`])]),s(v,{docs:c.docs},null,8,[`docs`])],64)}var ve=c(he,[[`render`,_e]]),ye={};function be(e,r){return d(),o(_,u(i(e.$attrs)),{default:h(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var $=c(ye,[[`render`,be]]),xe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:ee(`Paginator`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:C(`Paginator`)},{id:`theming.preset`,label:`Built-in Presets`,component:E,data:`paginator`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:$}]}]}}},Se={class:`doc-main`};function Ce(n,r,i,o,c,l){return d(),e(a,null,[t(`div`,Se,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Paginator Theming`)],-1),s(g,{docs:c.docs},null,8,[`docs`])]),s(v,{docs:c.docs},null,8,[`docs`])],64)}var we=c(xe,[[`render`,Ce]]),Te={data(){return{docs:[{id:`import`,label:`Import`,component:Z},{id:`basic`,label:`Basic`,component:N},{id:`template`,label:`Template`,component:ue},{id:`currentpagereport`,label:`Current Page Report`,component:L},{id:`responsive`,label:`Responsive`,component:ie},{id:`customcontent`,label:`Custom Content`,component:V},{id:`headless`,label:`Headless`,component:Y},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:ve,themingDoc:we}}};function Ee(e,t,n,r,i,a){return d(),o(S,{title:`Vue Paginator Component`,header:`Paginator`,description:`Paginator displays data in paged format and provides navigation between pages.`,componentDocs:i.docs,apiDocs:[`Paginator`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var De=c(Te,[[`render`,Ee]]);export{De as default};