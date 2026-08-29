import{B as e,Ft as t,Mt as n,Nt as r,Q as i,R as a,d as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./DeVE6QBJ.js";import{t as h}from"./CZ_EQnud.js";import{t as g}from"./BDNMzG2s.js";import{s as _}from"#entry";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{n as x,t as S}from"./UnDkH7mC.js";import{t as C}from"./DL-XYGXz.js";import{n as w,r as T,t as E}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as D}from"./CiMBWsLk.js";var O={};function k(e,t){let n=y;return a(),o(n,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[...t[0]||=[u(`h3`,null,`Screen Reader`,-1),u(`p`,null,`VirtualScroller has no specific role is enforced, still you may use any aria role and attributes as any valid attribute is passed to the container element.`,-1),u(`h3`,null,`Keyboard Support`,-1),u(`p`,null,`Component does not include any built-in interactive elements.`,-1)]]),_:1},16)}var A=g(O,[[`render`,k]]),j={data(){return{items:null,code:{basic:`
<VirtualScroller :items="items" :itemSize="50" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
    </template>
</VirtualScroller>
`,options:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="items" :itemSize="50" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: null
        };
    },
    created() {
        this.items = Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`);
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="items" :itemSize="50" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const items = ref(Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`));
<\/script>
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},M={class:`card flex justify-center`};function N(e,o,s,m,g,_){let v=y,b=h,x=C;return a(),c(l,null,[p(v,r(f(e.$attrs)),{default:i(()=>[...o[0]||=[u(`p`,null,[d(` VirtualScroller requires `),u(`i`,null,`items`),d(` as the data to display, `),u(`i`,null,`itemSize`),d(` for the dimensions of an item and `),u(`i`,null,`item`),d(` template are required on component. In addition, an initial array is required based on the total number of items to display. Size of the viewport is configured using `),u(`i`,null,`scrollWidth`),d(`, `),u(`i`,null,`scrollHeight`),d(` properties directly or with CSS `),u(`i`,null,`width`),d(` and `),u(`i`,null,`height`),d(` styles. `)],-1)]]),_:1},16),u(`div`,M,[p(b,{items:g.items,itemSize:50,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),_:1},8,[`items`])]),p(x,{code:g.code},null,8,[`code`])],64)}var P=g(j,[[`render`,N]]),F={data(){return{items:null,code:{basic:`
<VirtualScroller :items="items" :itemSize="50" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
    </template>
</VirtualScroller>

<VirtualScroller :items="items" :itemSize="50" :delay="150" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
    </template>
</VirtualScroller>

<VirtualScroller :items="items" :itemSize="50" :delay="500" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
    </template>
</VirtualScroller>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-8">
        <div>
            <span class="font-bold block mb-2">No Delay</span>
            <VirtualScroller :items="items" :itemSize="50" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
        <div>
            <span class="font-bold block mb-2">150ms</span>
            <VirtualScroller :items="items" :itemSize="50" :delay="150" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
        <div>
            <span class="font-bold block mb-2">500ms</span>
            <VirtualScroller :items="items" :itemSize="50" :delay="500" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: null
        };
    },
    mounted() {
        this.items = Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`);
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-8">
        <div>
            <span class="font-bold block mb-2">No Delay</span>
            <VirtualScroller :items="items" :itemSize="50" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
        <div>
            <span class="font-bold block mb-2">150ms</span>
            <VirtualScroller :items="items" :itemSize="50" :delay="150" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
        <div>
            <span class="font-bold block mb-2">500ms</span>
            <VirtualScroller :items="items" :itemSize="50" :delay="500" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const items = ref(Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`));
<\/script>
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},I={class:`card flex flex-wrap justify-center gap-8`};function L(e,o,s,m,g,_){let v=y,b=h,x=C;return a(),c(l,null,[p(v,r(f(e.$attrs)),{default:i(()=>[...o[0]||=[u(`p`,null,[d(`The `),u(`i`,null,`delay`),d(` property adds a threshold to wait in milliseconds during scrolling for render optimization.`)],-1)]]),_:1},16),u(`div`,I,[u(`div`,null,[o[1]||=u(`span`,{class:`font-bold block mb-2`},`No Delay`,-1),p(b,{items:g.items,itemSize:50,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),_:1},8,[`items`])]),u(`div`,null,[o[2]||=u(`span`,{class:`font-bold block mb-2`},`150ms`,-1),p(b,{items:g.items,itemSize:50,delay:150,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),_:1},8,[`items`])]),u(`div`,null,[o[3]||=u(`span`,{class:`font-bold block mb-2`},`500ms`,-1),p(b,{items:g.items,itemSize:50,delay:500,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),_:1},8,[`items`])])]),p(x,{code:g.code},null,8,[`code`])],64)}var R=g(F,[[`render`,L]]),z={data(){return{items:null,code:{basic:`
<VirtualScroller :items="items" :itemSize="[50, 100]" orientation="both" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">
            <template v-for="(el, index) of item" :key="index">
                <div style="width: 100px">{{ el }}</div>
            </template>
        </div>
    </template>
</VirtualScroller>
`,options:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="items" :itemSize="[50, 100]" orientation="both" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">
                    <template v-for="(el, index) of item" :key="index">
                        <div style="width: 100px">{{ el }}</div>
                    </template>
                </div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: null
        };
    },
    created() {
        this.items = Array.from({ length: 1000 }).map((_, i) => Array.from({ length: 1000 }).map((_j, j) => \`Item #\${i}_\${j}\`));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="items" :itemSize="[50, 100]" orientation="both" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">
                    <template v-for="(el, index) of item" :key="index">
                        <div style="width: 100px">{{ el }}</div>
                    </template>
                </div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const items = ref(Array.from({ length: 1000 }).map((_, i) => Array.from({ length: 1000 }).map((_j, j) => \`Item #\${i}_\${j}\`)));
<\/script>
`}}},mounted(){this.items=Array.from({length:1e3}).map((e,t)=>Array.from({length:1e3}).map((e,n)=>`Item #${t}_${n}`))}},B={class:`card flex justify-center`};function V(o,s,m,g,_,v){let b=y,x=h,S=C;return a(),c(l,null,[p(b,r(f(o.$attrs)),{default:i(()=>[...s[0]||=[u(`p`,null,[d(`Scrolling can be enabled vertically and horizontally when `),u(`i`,null,`orientation`),d(` is set as `),u(`i`,null,`both`),d(`. In this mode, `),u(`i`,null,`itemSize`),d(` should be an array where first value is the height of an item and second is the width.`)],-1)]]),_:1},16),u(`div`,B,[p(x,{items:_.items,itemSize:[50,100],orientation:`both`,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:r,options:i})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":i.odd}]),style:{height:`50px`}},[(a(!0),c(l,null,e(r,(e,n)=>(a(),c(`div`,{key:n,style:{width:`100px`}},t(e),1))),128))],2)]),_:1},8,[`items`])]),p(S,{code:_.code},null,8,[`code`])],64)}var H=g(z,[[`render`,V]]),U={data(){return{items:null,code:{basic:`
<VirtualScroller :items="items" :itemSize="50" orientation="horizontal" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px" :pt="{ content: 'flex flex-row' }">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="width: 50px; writing-mode: vertical-lr;">{{ item }}</div>
    </template>
</VirtualScroller>
`,options:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="items" :itemSize="50" orientation="horizontal" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px" :pt="{ content: 'flex flex-row' }">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="width: 50px; writing-mode: vertical-lr;">{{ item }}</div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: null
        };
    },
    created() {
        this.items = Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`);
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="items" :itemSize="50" orientation="horizontal" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px" :pt="{ content: 'flex flex-row' }">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="width: 50px; writing-mode: vertical-lr;">{{ item }}</div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const items = ref(Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`));
<\/script>
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},W={class:`card flex justify-center`};function G(e,o,s,m,g,_){let v=y,b=h,x=C;return a(),c(l,null,[p(v,r(f(e.$attrs)),{default:i(()=>[...o[0]||=[u(`p`,null,[d(`Setting `),u(`i`,null,`orientation`),d(` to `),u(`i`,null,`horizontal`),d(` enables scrolling horizontally. In this case, the `),u(`i`,null,`itemSize`),d(` should refer to the width of an item.`)],-1)]]),_:1},16),u(`div`,W,[p(b,{items:g.items,itemSize:50,orientation:`horizontal`,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`},pt:{content:`flex flex-row`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{width:`50px`,"writing-mode":`vertical-lr`}},t(e),3)]),_:1},8,[`items`])]),p(x,{code:g.code},null,8,[`code`])],64)}var K=g(U,[[`render`,G]]),te={data(){return{code:{basic:`
import VirtualScroller from '@wawjs/vue-prime/virtualscroller';
`}}}};function q(e,t,n,i,o,s){let u=y,d=C;return a(),c(l,null,[p(u,r(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var J=g(te,[[`render`,q]]),Y={data(){return{lazyItems:null,lazyLoading:!1,loadLazyTimeout:null,code:{basic:`
<VirtualScroller :items="lazyItems" :itemSize="50" showLoader :delay="250" :loading="lazyLoading" lazy @lazy-load="onLazyLoad" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
    </template>
</VirtualScroller>
`,options:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="lazyItems" :itemSize="50" showLoader :delay="250" :loading="lazyLoading" lazy @lazy-load="onLazyLoad" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script>
export default {
    data() {
        return {
            lazyItems: null,
            lazyLoading: false,
            loadLazyTimeout: null
        };
    },
    mounted() {
        this.lazyItems = Array.from({ length: 100000 });
    },
    methods: {
        onLazyLoad(event) {
            this.lazyLoading = true;

            if (this.loadLazyTimeout) {
                clearTimeout(this.loadLazyTimeout);
            }

            //imitate delay of a backend call
            this.loadLazyTimeout = setTimeout(() => {
                const { first, last } = event;
                const lazyItems = [...this.lazyItems];

                for (let i = first; i < last; i++) {
                    lazyItems[i] = \`Item #\${i}\`;
                }

                this.lazyItems = lazyItems;
                this.lazyLoading = false;

            }, Math.random() * 1000 + 250);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <VirtualScroller :items="lazyItems" :itemSize="50" showLoader :delay="250" :loading="lazyLoading" lazy @lazy-load="onLazyLoad" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
            <template v-slot:item="{ item, options }">
                <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
            </template>
        </VirtualScroller>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const lazyItems = ref(Array.from({ length: 10000 }));
const lazyLoading = ref(false);
const loadLazyTimeout = ref();
const onLazyLoad = (event) => {
    lazyLoading.value = true;

    if (loadLazyTimeout.value) {
        clearTimeout(loadLazyTimeout.value);
    }

    //imitate delay of a backend call
    loadLazyTimeout.value = setTimeout(() => {
        const { first, last } = event;
        const _lazyItems = [...lazyItems.value];

        for (let i = first; i < last; i++) {
            _lazyItems[i] = \`Item #\${i}\`;
        }

        lazyItems.value = _lazyItems;
        lazyLoading.value = false;

    }, Math.random() * 1000 + 250);
};
<\/script>
`}}},mounted(){this.lazyItems=Array.from({length:1e5})},methods:{onLazyLoad(e){this.lazyLoading=!0,this.loadLazyTimeout&&clearTimeout(this.loadLazyTimeout),this.loadLazyTimeout=setTimeout(()=>{let{first:t,last:n}=e,r=[...this.lazyItems];for(let e=t;e<n;e++)r[e]=`Item #${e}`;this.lazyItems=r,this.lazyLoading=!1},Math.random()*1e3+250)}}},X={class:`card flex justify-center`};function Z(e,o,s,m,g,_){let v=y,b=h,x=C;return a(),c(l,null,[p(v,r(f(e.$attrs)),{default:i(()=>[...o[0]||=[u(`p`,null,[d(` Lazy mode is handy to deal with large datasets, instead of loading the entire data, small chunks of data is loaded on demand. To implement lazy loading, enable the `),u(`i`,null,`lazy`),d(`property and implement `),u(`i`,null,`onLazyLoad`),d(` callback to return data. `)],-1)]]),_:1},16),u(`div`,X,[p(b,{items:g.lazyItems,itemSize:50,showLoader:``,delay:250,loading:g.lazyLoading,lazy:``,onLazyLoad:_.onLazyLoad,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),_:1},8,[`items`,`loading`,`onLazyLoad`])]),p(x,{code:g.code},null,8,[`code`])],64)}var Q=g(Y,[[`render`,Z]]),ne={data(){return{items:null,code:{basic:`
<VirtualScroller :items="items" :itemSize="50" showLoader :delay="250" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
    </template>
</VirtualScroller>

<VirtualScroller :items="items" :itemSize="50" showLoader :delay="250" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
    <template v-slot:item="{ item, options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
    </template>
    <template v-slot:loader="{ options }">
        <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">
            <Skeleton :width="options.even ? '60%' : '50%'" height="1.3rem" />
        </div>
    </template>
</VirtualScroller>
`,options:`
<template>
    <div class="card flex flex-wrap justify-center gap-8">
        <div>
            <span class="font-bold block mb-2">Modal</span>
            <VirtualScroller :items="items" :itemSize="50" showLoader :delay="250" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
        <div>
            <span class="font-bold block mb-2">Skeleton</span>
            <VirtualScroller :items="items" :itemSize="50" showLoader :delay="250" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
                <template v-slot:loader="{ options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">
                        <Skeleton :width="options.even ? '60%' : '50%'" height="1.3rem" />
                    </div>
                </template>
            </VirtualScroller>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: null
        };
    },
    mounted() {
        this.items = Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`);
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap justify-center gap-8">
        <div>
            <span class="font-bold block mb-2">Modal</span>
            <VirtualScroller :items="items" :itemSize="50" showLoader :delay="250" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
            </VirtualScroller>
        </div>
        <div>
            <span class="font-bold block mb-2">Skeleton</span>
            <VirtualScroller :items="items" :itemSize="50" showLoader :delay="250" class="border border-surface-200 dark:border-surface-700 rounded" style="width: 200px; height: 200px">
                <template v-slot:item="{ item, options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">{{ item }}</div>
                </template>
                <template v-slot:loader="{ options }">
                    <div :class="['flex items-center p-2', { 'bg-surface-100 dark:bg-surface-700': options.odd }]" style="height: 50px">
                        <Skeleton :width="options.even ? '60%' : '50%'" height="1.3rem" />
                    </div>
                </template>
            </VirtualScroller>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const items = ref(Array.from({ length: 100000 }).map((_, i) => \`Item #\${i}\`));
<\/script>
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},re={class:`card flex flex-wrap justify-center gap-8`};function ie(e,o,s,g,v,b){let x=_,S=y,w=h,T=m,E=C;return a(),c(l,null,[p(S,r(f(e.$attrs)),{default:i(()=>[u(`p`,null,[o[1]||=d(` Busy state is enabled by adding `,-1),o[2]||=u(`i`,null,`showLoader`,-1),o[3]||=d(` property which blocks the UI with a modal by default. Alternatively, `,-1),o[4]||=u(`i`,null,`loader`,-1),o[5]||=d(` template can be used to customize items e.g. with `,-1),p(x,{to:`/skeleton`},{default:i(()=>[...o[0]||=[d(`Skeleton`,-1)]]),_:1}),o[6]||=d(`. `,-1)])]),_:1},16),u(`div`,re,[u(`div`,null,[o[7]||=u(`span`,{class:`font-bold block mb-2`},`Modal`,-1),p(w,{items:v.items,itemSize:50,showLoader:``,delay:250,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),_:1},8,[`items`])]),u(`div`,null,[o[8]||=u(`span`,{class:`font-bold block mb-2`},`Skeleton`,-1),p(w,{items:v.items,itemSize:50,showLoader:``,delay:250,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),loader:i(({options:e})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":e.odd}]),style:{height:`50px`}},[p(T,{width:e.even?`60%`:`50%`,height:`1.3rem`},null,8,[`width`])],2)]),_:1},8,[`items`])])]),p(E,{code:v.code},null,8,[`code`])],64)}var ae=g(ne,[[`render`,ie]]),oe={data(){return{items:null,docs:[{data:E(`VirtualScroller`),key:`VirtualScroller`}]}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}};function se(e,r,s,c,l,d){let f=h,m=ee;return a(),o(m,{docs:l.docs},{default:i(()=>[p(f,{items:l.items,itemSize:50,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:i(({item:e,options:r})=>[u(`div`,{class:n([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},t(e),3)]),_:1},8,[`items`])]),_:1},8,[`docs`])}var ce=g(oe,[[`render`,se]]),le={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ce},{id:`pt.doc.virtualscroller`,label:`VirtualScroller PT Options`,component:x,data:E(`VirtualScroller`)}]}}},ue={class:`doc-main`};function de(e,t,n,r,i,o){let s=v,d=b;return a(),c(l,null,[u(`div`,ue,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`VirtualScroller Pass Through`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var fe=g(le,[[`render`,de]]),pe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:w(`VirtualScroller`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:T(`VirtualScroller`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`virtualscroller`}]}]}}},$={class:`doc-main`};function me(e,t,n,r,i,o){let s=v,d=b;return a(),c(l,null,[u(`div`,$,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`VirtualScroller Theming`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var he=g(pe,[[`render`,me]]),ge={data(){return{docs:[{id:`import`,label:`Import`,component:J},{id:`basic`,label:`Basic`,component:P},{id:`horizontal`,label:`Horizontal`,component:K},{id:`grid`,label:`Grid`,component:H},{id:`delay`,label:`Delay`,component:R},{id:`loading`,label:`Loading`,component:ae},{id:`lazy`,label:`Lazy`,component:Q},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:fe,themingDoc:he}}};function _e(e,t,n,r,i,s){let c=S;return a(),o(c,{title:`Vue Virtual Scroller Component`,header:`VirtualScroller`,description:`VirtualScroller is a performant approach to render large amounts of data efficiently.`,componentDocs:i.docs,apiDocs:[`VirtualScroller`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ve=g(ge,[[`render`,_e]]);export{ve as default};