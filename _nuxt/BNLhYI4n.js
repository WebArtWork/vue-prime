//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,dr as u,h as d,jr as f,lr as p,nr as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./Ci09MI1_.js";import{t as b}from"./DOkw7HVA.js";import{t as ee}from"./Czugk6LB.js";import{r as x,t as S}from"./CX0eGGVu.js";import{n as C,r as w,t as T}from"./BVho7Rb6.js";import{t as E}from"./DPxNq1LU.js";import{t as D}from"./D16u7m1l.js";var O={};function k(e,t){return p(),s(_,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,`VirtualScroller has no specific role is enforced, still you may use any aria role and attributes as any valid attribute is passed to the container element.`,-1),n(`h3`,null,`Keyboard Support`,-1),n(`p`,null,`Component does not include any built-in interactive elements.`,-1)]]),_:1},16)}var A=l(O,[[`render`,k]]),j={data(){return{items:null,code:{basic:`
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
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},M={class:`card flex justify-center`};function N(s,l,u,d,m,g){return p(),t(o,null,[c(_,f(a(s.$attrs)),{default:h(()=>[...l[0]||=[n(`p`,null,[r(` VirtualScroller requires `),n(`i`,null,`items`),r(` as the data to display, `),n(`i`,null,`itemSize`),r(` for the dimensions of an item and `),n(`i`,null,`item`),r(` template are required on component. In addition, an initial array is required based on the total number of items to display. Size of the viewport is configured using `),n(`i`,null,`scrollWidth`),r(`, `),n(`i`,null,`scrollHeight`),r(` properties directly or with CSS `),n(`i`,null,`width`),r(` and `),n(`i`,null,`height`),r(` styles. `)],-1)]]),_:1},16),n(`div`,M,[c(y,{items:m.items,itemSize:50,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),_:1},8,[`items`])]),c(b,{code:m.code},null,8,[`code`])],64)}var P=l(j,[[`render`,N]]),F={data(){return{items:null,code:{basic:`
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
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},I={class:`card flex flex-wrap justify-center gap-8`};function L(s,l,u,d,m,g){return p(),t(o,null,[c(_,f(a(s.$attrs)),{default:h(()=>[...l[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`delay`),r(` property adds a threshold to wait in milliseconds during scrolling for render optimization.`)],-1)]]),_:1},16),n(`div`,I,[n(`div`,null,[l[1]||=n(`span`,{class:`font-bold block mb-2`},`No Delay`,-1),c(y,{items:m.items,itemSize:50,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),_:1},8,[`items`])]),n(`div`,null,[l[2]||=n(`span`,{class:`font-bold block mb-2`},`150ms`,-1),c(y,{items:m.items,itemSize:50,delay:150,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),_:1},8,[`items`])]),n(`div`,null,[l[3]||=n(`span`,{class:`font-bold block mb-2`},`500ms`,-1),c(y,{items:m.items,itemSize:50,delay:500,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),_:1},8,[`items`])])]),c(b,{code:m.code},null,8,[`code`])],64)}var R=l(F,[[`render`,L]]),z={data(){return{items:null,code:{basic:`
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
`}}},mounted(){this.items=Array.from({length:1e3}).map((e,t)=>Array.from({length:1e3}).map((e,n)=>`Item #${t}_${n}`))}},B={class:`card flex justify-center`};function V(s,l,d,m,g,v){return p(),t(o,null,[c(_,f(a(s.$attrs)),{default:h(()=>[...l[0]||=[n(`p`,null,[r(`Scrolling can be enabled vertically and horizontally when `),n(`i`,null,`orientation`),r(` is set as `),n(`i`,null,`both`),r(`. In this mode, `),n(`i`,null,`itemSize`),r(` should be an array where first value is the height of an item and second is the width.`)],-1)]]),_:1},16),n(`div`,B,[c(y,{items:g.items,itemSize:[50,100],orientation:`both`,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:r,options:a})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":a.odd}]),style:{height:`50px`}},[(p(!0),t(o,null,u(r,(e,n)=>(p(),t(`div`,{key:n,style:{width:`100px`}},i(e),1))),128))],2)]),_:1},8,[`items`])]),c(b,{code:g.code},null,8,[`code`])],64)}var H=l(z,[[`render`,V]]),U={data(){return{items:null,code:{basic:`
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
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},W={class:`card flex justify-center`};function te(s,l,u,d,m,g){return p(),t(o,null,[c(_,f(a(s.$attrs)),{default:h(()=>[...l[0]||=[n(`p`,null,[r(`Setting `),n(`i`,null,`orientation`),r(` to `),n(`i`,null,`horizontal`),r(` enables scrolling horizontally. In this case, the `),n(`i`,null,`itemSize`),r(` should refer to the width of an item.`)],-1)]]),_:1},16),n(`div`,W,[c(y,{items:m.items,itemSize:50,orientation:`horizontal`,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`},pt:{content:`flex flex-row`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{width:`50px`,"writing-mode":`vertical-lr`}},i(t),3)]),_:1},8,[`items`])]),c(b,{code:m.code},null,8,[`code`])],64)}var G=l(U,[[`render`,te]]),K={data(){return{code:{basic:`
import VirtualScroller from '@wawjs/vue-prime/virtualscroller';
`}}}};function q(e,n,r,i,s,l){return p(),t(o,null,[c(_,f(a(e.$attrs)),null,16),c(b,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var J=l(K,[[`render`,q]]),Y={data(){return{lazyItems:null,lazyLoading:!1,loadLazyTimeout:null,code:{basic:`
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
`}}},mounted(){this.lazyItems=Array.from({length:1e5})},methods:{onLazyLoad(e){this.lazyLoading=!0,this.loadLazyTimeout&&clearTimeout(this.loadLazyTimeout),this.loadLazyTimeout=setTimeout(()=>{let{first:t,last:n}=e,r=[...this.lazyItems];for(let e=t;e<n;e++)r[e]=`Item #${e}`;this.lazyItems=r,this.lazyLoading=!1},Math.random()*1e3+250)}}},X={class:`card flex justify-center`};function Z(s,l,u,d,m,g){return p(),t(o,null,[c(_,f(a(s.$attrs)),{default:h(()=>[...l[0]||=[n(`p`,null,[r(` Lazy mode is handy to deal with large datasets, instead of loading the entire data, small chunks of data is loaded on demand. To implement lazy loading, enable the `),n(`i`,null,`lazy`),r(`property and implement `),n(`i`,null,`onLazyLoad`),r(` callback to return data. `)],-1)]]),_:1},16),n(`div`,X,[c(y,{items:m.lazyItems,itemSize:50,showLoader:``,delay:250,loading:m.lazyLoading,lazy:``,onLazyLoad:g.onLazyLoad,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),_:1},8,[`items`,`loading`,`onLazyLoad`])]),c(b,{code:m.code},null,8,[`code`])],64)}var Q=l(Y,[[`render`,Z]]),ne={data(){return{items:null,code:{basic:`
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
`}}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}},re={class:`card flex flex-wrap justify-center gap-8`};function ie(s,l,u,m,g,v){return p(),t(o,null,[c(_,f(a(s.$attrs)),{default:h(()=>[n(`p`,null,[l[1]||=r(` Busy state is enabled by adding `,-1),l[2]||=n(`i`,null,`showLoader`,-1),l[3]||=r(` property which blocks the UI with a modal by default. Alternatively, `,-1),l[4]||=n(`i`,null,`loader`,-1),l[5]||=r(` template can be used to customize items e.g. with `,-1),c(d,{to:`/skeleton`},{default:h(()=>[...l[0]||=[r(`Skeleton`,-1)]]),_:1}),l[6]||=r(`. `,-1)])]),_:1},16),n(`div`,re,[n(`div`,null,[l[7]||=n(`span`,{class:`font-bold block mb-2`},`Modal`,-1),c(y,{items:g.items,itemSize:50,showLoader:``,delay:250,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),_:1},8,[`items`])]),n(`div`,null,[l[8]||=n(`span`,{class:`font-bold block mb-2`},`Skeleton`,-1),c(y,{items:g.items,itemSize:50,showLoader:``,delay:250,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),loader:h(({options:t})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":t.odd}]),style:{height:`50px`}},[c(ee,{width:t.even?`60%`:`50%`,height:`1.3rem`},null,8,[`width`])],2)]),_:1},8,[`items`])])]),c(b,{code:g.code},null,8,[`code`])],64)}var ae=l(ne,[[`render`,ie]]),oe={data(){return{items:null,docs:[{data:T(`VirtualScroller`),key:`VirtualScroller`}]}},mounted(){this.items=Array.from({length:1e5}).map((e,t)=>`Item #${t}`)}};function se(t,r,a,o,l,u){return p(),s(E,{docs:l.docs},{default:h(()=>[c(y,{items:l.items,itemSize:50,class:`border border-surface-200 dark:border-surface-700 rounded`,style:{width:`200px`,height:`200px`}},{item:h(({item:t,options:r})=>[n(`div`,{class:e([`flex items-center p-2`,{"bg-surface-100 dark:bg-surface-700":r.odd}]),style:{height:`50px`}},i(t),3)]),_:1},8,[`items`])]),_:1},8,[`docs`])}var ce=l(oe,[[`render`,se]]),le={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ce},{id:`pt.doc.virtualscroller`,label:`VirtualScroller PT Options`,component:x,data:T(`VirtualScroller`)}]}}},ue={class:`doc-main`};function de(e,r,i,a,s,l){return p(),t(o,null,[n(`div`,ue,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`VirtualScroller Pass Through`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var fe=l(le,[[`render`,de]]),pe={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:C(`VirtualScroller`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:w(`VirtualScroller`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`virtualscroller`}]}]}}},$={class:`doc-main`};function me(e,r,i,a,s,l){return p(),t(o,null,[n(`div`,$,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`VirtualScroller Theming`)],-1),c(g,{docs:s.docs},null,8,[`docs`])]),c(v,{docs:s.docs},null,8,[`docs`])],64)}var he=l(pe,[[`render`,me]]),ge={data(){return{docs:[{id:`import`,label:`Import`,component:J},{id:`basic`,label:`Basic`,component:P},{id:`horizontal`,label:`Horizontal`,component:G},{id:`grid`,label:`Grid`,component:H},{id:`delay`,label:`Delay`,component:R},{id:`loading`,label:`Loading`,component:ae},{id:`lazy`,label:`Lazy`,component:Q},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:fe,themingDoc:he}}};function _e(e,t,n,r,i,a){return p(),s(S,{title:`Vue Virtual Scroller Component`,header:`VirtualScroller`,description:`VirtualScroller is a performant approach to render large amounts of data efficiently.`,componentDocs:i.docs,apiDocs:[`VirtualScroller`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var ve=l(ge,[[`render`,_e]]);export{ve as default};