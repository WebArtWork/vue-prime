import{Ft as e,Mt as t,Nt as n,Pt as r,Q as i,R as a,d as o,f as s,k as c,p as l,r as u,u as d,v as f,w as p,y as m}from"./C0jfPRRZ.js";import{t as ee}from"./PA_kyOwl.js";import{t as h}from"./QW6mmhI8.js";import{t as g}from"./BDNMzG2s.js";import{t as _}from"#entry";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";import{n as x,t as S}from"./UnDkH7mC.js";import{t as C}from"./DL-XYGXz.js";import{n as w,r as T,t as E}from"./Dnb0vtka.js";import{t as D}from"./CIbnC4CV.js";import{t as O}from"./CiMBWsLk.js";var k={};function A(e,t){let n=y;return a(),o(n,c({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[...t[0]||=[d(`h3`,null,`Screen Reader`,-1),d(`p`,null,`Timeline uses a semantic ordered list element to list the events. No specific role is enforced, still you may use any aria role and attributes as any valid attribute is passed to the list element.`,-1),d(`h3`,null,`Keyboard Support`,-1),d(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var j=g(k,[[`render`,A]]),M={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
<Timeline :value="events" class="w-full md:w-80">
    <template #content="slotProps">
        {{ slotProps.item.status }}
    </template>
</Timeline>

<Timeline :value="events" align="right" class="w-full md:w-80">
    <template #content="slotProps">
        {{ slotProps.item.status }}
    </template>
</Timeline>

<Timeline :value="events" align="alternate" class="w-full md:w-80">
    <template #content="slotProps">
        {{ slotProps.item.status }}
    </template>
</Timeline>
`,options:`
<template>
    <div class="card flex flex-wrap gap-12">
        <Timeline :value="events" class="w-full md:w-80">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>

        <Timeline :value="events" align="right" class="w-full md:w-80">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>

        <Timeline :value="events" align="alternate" class="w-full md:w-80">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>
    </div>
</template>

<script>
export default {
    data() {
        return {
            events: [
                { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
                { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
                { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
                { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-12">
        <Timeline :value="events" class="w-full md:w-80">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>

        <Timeline :value="events" align="right" class="w-full md:w-80">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>

        <Timeline :value="events" align="alternate" class="w-full md:w-80">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>
    </div>
</template>

<script setup>
import { ref } from "vue";

const events = ref([
    { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
    { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
    { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
    { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
]);

<\/script>
`}}}},N={class:`card flex flex-wrap gap-12`};function P(t,r,o,s,c,ee){let g=y,_=h,v=C;return a(),l(u,null,[m(g,n(p(t.$attrs)),{default:i(()=>[...r[0]||=[d(`p`,null,[f(`Content location relative the line is defined with the `),d(`i`,null,`align`),f(` property.`)],-1)]]),_:1},16),d(`div`,N,[m(_,{value:c.events,class:`w-full md:w-80`},{content:i(t=>[f(e(t.item.status),1)]),_:1},8,[`value`]),m(_,{value:c.events,align:`right`,class:`w-full md:w-80`},{content:i(t=>[f(e(t.item.status),1)]),_:1},8,[`value`]),m(_,{value:c.events,align:`alternate`,class:`w-full md:w-80`},{content:i(t=>[f(e(t.item.status),1)]),_:1},8,[`value`])]),m(v,{code:c.code},null,8,[`code`])],64)}var F=g(M,[[`render`,P]]),I={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
<Timeline :value="events">
    <template #content="slotProps">
        {{ slotProps.item.status }}
    </template>
</Timeline>
`,options:`
<template>
    <div class="card">
        <Timeline :value="events">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>
    </div>
</template>

<script>
export default {
    data() {
        return {
            events: [
                { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
                { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
                { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
                { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Timeline :value="events">
            <template #content="slotProps">
                {{ slotProps.item.status }}
            </template>
        </Timeline>
    </div>
</template>

<script setup>
import { ref } from "vue";

const events = ref([
    { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
    { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
    { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
    { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
]);

<\/script>
`}}}},L={class:`card`};function R(t,r,o,s,c,ee){let g=y,_=h,v=C;return a(),l(u,null,[m(g,n(p(t.$attrs)),{default:i(()=>[...r[0]||=[d(`p`,null,[f(`Timeline requires a `),d(`i`,null,`value`),f(` for the collection of events and `),d(`i`,null,`content`),f(` slot that receives an object as a parameter to return content.`)],-1)]]),_:1},16),d(`div`,L,[m(_,{value:c.events},{content:i(t=>[f(e(t.item.status),1)]),_:1},8,[`value`])]),m(v,{code:c.code},null,8,[`code`])],64)}var z=g(I,[[`render`,R]]),B={data(){return{events:[`2020`,`2021`,`2022`,`2023`],code:{basic:`
<Timeline :value="events" layout="horizontal" align="top">
    <template #content="slotProps">
        {{ slotProps.item }}
    </template>
</Timeline>

<Timeline :value="events" layout="horizontal" align="bottom">
    <template #content="slotProps">
        {{ slotProps.item }}
    </template>
</Timeline>

<Timeline :value="events" layout="horizontal" align="alternate">
    <template #opposite> &nbsp; </template>
    <template #content="slotProps">
        {{ slotProps.item }}
    </template>
</Timeline>
`,options:`
<template>
    <div class="card flex flex-col gap-4">
        <Timeline :value="events" layout="horizontal" align="top">
            <template #content="slotProps">
                {{ slotProps.item }}
            </template>
        </Timeline>

        <Timeline :value="events" layout="horizontal" align="bottom">
            <template #content="slotProps">
                {{ slotProps.item }}
            </template>
        </Timeline>

        <Timeline :value="events" layout="horizontal" align="alternate">
            <template #opposite> &nbsp; </template>
            <template #content="slotProps">
                {{ slotProps.item }}
            </template>
        </Timeline>
    </div>
</template>

<script>
export default {
    data() {
        return {
            events: ['2020', '2021', '2022', '2023']
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col gap-4">
        <Timeline :value="events" layout="horizontal" align="top">
            <template #content="slotProps">
                {{ slotProps.item }}
            </template>
        </Timeline>

        <Timeline :value="events" layout="horizontal" align="bottom">
            <template #content="slotProps">
                {{ slotProps.item }}
            </template>
        </Timeline>

        <Timeline :value="events" layout="horizontal" align="alternate">
            <template #opposite> &nbsp; </template>
            <template #content="slotProps">
                {{ slotProps.item }}
            </template>
        </Timeline>
    </div>
</template>

<script setup>
import { ref } from "vue";

const events = ref(['2020', '2021', '2022', '2023']);
<\/script>
`}}}},V={class:`card flex flex-col gap-4`};function H(t,r,o,s,c,ee){let g=y,_=h,v=C;return a(),l(u,null,[m(g,n(p(t.$attrs)),{default:i(()=>[...r[0]||=[d(`p`,null,[f(`TimeLine orientation is controlled with the `),d(`i`,null,`layout`),f(` property, default is `),d(`i`,null,`vertical`),f(` having `),d(`i`,null,`horizontal`),f(` as the alternative.`)],-1)]]),_:1},16),d(`div`,V,[m(_,{value:c.events,layout:`horizontal`,align:`top`},{content:i(t=>[f(e(t.item),1)]),_:1},8,[`value`]),m(_,{value:c.events,layout:`horizontal`,align:`bottom`},{content:i(t=>[f(e(t.item),1)]),_:1},8,[`value`]),m(_,{value:c.events,layout:`horizontal`,align:`alternate`},{opposite:i(()=>[...r[1]||=[f(` \xA0 `,-1)]]),content:i(t=>[f(e(t.item),1)]),_:1},8,[`value`])]),m(v,{code:c.code},null,8,[`code`])],64)}var U=g(B,[[`render`,H]]),W={data(){return{code:{basic:`
import Timeline from '@wawjs/vue-prime/timeline';
`}}}};function G(e,t,r,i,o,s){let c=y,d=C;return a(),l(u,null,[m(c,n(p(e.$attrs)),null,16),m(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var K=g(W,[[`render`,G]]),q={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
<Timeline :value="events">
    <template #opposite="slotProps">
        <small class="text-surface-500 dark:text-surface-400">{{slotProps.item.date}}</small>
    </template>
    <template #content="slotProps">
        {{slotProps.item.status}}
    </template>
</Timeline>
`,options:`
<template>
    <div class="card">
        <Timeline :value="events">
            <template #opposite="slotProps">
                <small class="text-surface-500 dark:text-surface-400">{{slotProps.item.date}}</small>
            </template>
            <template #content="slotProps">
                {{slotProps.item.status}}
            </template>
        </Timeline>
    </div>
</template>

<script>
export default {
    data() {
        return {
            events: [
                { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
                { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
                { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
                { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Timeline :value="events">
            <template #opposite="slotProps">
                <small class="text-surface-500 dark:text-surface-400">{{slotProps.item.date}}</small>
            </template>
            <template #content="slotProps">
                {{slotProps.item.status}}
            </template>
        </Timeline>
    </div>
</template>

<script setup>
import { ref } from "vue";

const events = ref([
    { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
    { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
    { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
    { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
]);

<\/script>
`}}}},te={class:`card`},J={class:`text-surface-500 dark:text-surface-400`};function Y(t,r,o,s,c,ee){let g=y,_=h,v=C;return a(),l(u,null,[m(g,n(p(t.$attrs)),{default:i(()=>[...r[0]||=[d(`p`,null,[f(`Additional content at the other side of the line can be provided with the `),d(`i`,null,`opposite`),f(` property.`)],-1)]]),_:1},16),d(`div`,te,[m(_,{value:c.events},{opposite:i(t=>[d(`small`,J,e(t.item.date),1)]),content:i(t=>[f(e(t.item.status),1)]),_:1},8,[`value`])]),m(v,{code:c.code},null,8,[`code`])],64)}var X=g(q,[[`render`,Y]]),Z={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`,image:`game-controller.jpg`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
<Timeline :value="events" align="alternate" class="customized-timeline">
    <template #marker="slotProps">
        <span class="flex w-8 h-8 items-center justify-center text-white rounded-full z-10 shadow-sm" :style="{ backgroundColor: slotProps.item.color }">
            <i :class="slotProps.item.icon"></i>
        </span>
    </template>
    <template #content="slotProps">
        <Card class="mt-4">
            <template #title>
                {{ slotProps.item.status }}
            </template>
            <template #subtitle>
                {{ slotProps.item.date }}
            </template>
            <template #content>
                <img v-if="slotProps.item.image" :src="\`/images/product/\${slotProps.item.image}\`" :alt="slotProps.item.name" width="200" class="shadow-sm" />
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate
                    neque quas!
                </p>
                <Button label="Read more" variant="text"></Button>
            </template>
        </Card>
    </template>
</Timeline>
`,options:`
<template>
    <div class="card">
        <Timeline :value="events" align="alternate" class="customized-timeline">
            <template #marker="slotProps">
                <span class="flex w-8 h-8 items-center justify-center text-white rounded-full z-10 shadow-sm" :style="{ backgroundColor: slotProps.item.color }">
                    <i :class="slotProps.item.icon"></i>
                </span>
            </template>
            <template #content="slotProps">
                <Card class="mt-4">
                    <template #title>
                        {{ slotProps.item.status }}
                    </template>
                    <template #subtitle>
                        {{ slotProps.item.date }}
                    </template>
                    <template #content>
                        <img v-if="slotProps.item.image" :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.item.image}\`" :alt="slotProps.item.name" width="200" class="shadow-sm" />
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate
                            neque quas!
                        </p>
                        <Button label="Read more" variant="text"></Button>
                    </template>
                </Card>
            </template>
        </Timeline>
    </div>
</template>

<script>
export default {
    data() {
        return {
            events: [
                { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0', image: 'game-controller.jpg' },
                { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
                { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
                { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
            ]
        };
    }
};
<\/script>

<style lang="scss" scoped>
@media screen and (max-width: 960px) {
    ::v-deep(.customized-timeline) {
        .p-timeline-event:nth-child(even) {
            flex-direction: row;

            .p-timeline-event-content {
                text-align: left;
            }
        }

        .p-timeline-event-opposite {
            flex: 0;
        }
    }
}
</style>
`,composition:`
<template>
    <div class="card">
        <Timeline :value="events" align="alternate" class="customized-timeline">
            <template #marker="slotProps">
                <span class="flex w-8 h-8 items-center justify-center text-white rounded-full z-10 shadow-sm" :style="{ backgroundColor: slotProps.item.color }">
                    <i :class="slotProps.item.icon"></i>
                </span>
            </template>
            <template #content="slotProps">
                <Card class="mt-4">
                    <template #title>
                        {{ slotProps.item.status }}
                    </template>
                    <template #subtitle>
                        {{ slotProps.item.date }}
                    </template>
                    <template #content>
                        <img v-if="slotProps.item.image" :src="\`https://primefaces.org/cdn/primevue/images/product/\${slotProps.item.image}\`" :alt="slotProps.item.name" width="200" class="shadow-sm" />
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate
                            neque quas!
                        </p>
                        <Button label="Read more" variant="text"></Button>
                    </template>
                </Card>
            </template>
        </Timeline>
    </div>
</template>

<script setup>
import { ref } from "vue";

const events = ref([
    { status: 'Ordered', date: '15/10/2020 10:30', icon: 'pi pi-shopping-cart', color: '#9C27B0', image: 'game-controller.jpg' },
    { status: 'Processing', date: '15/10/2020 14:00', icon: 'pi pi-cog', color: '#673AB7' },
    { status: 'Shipped', date: '15/10/2020 16:15', icon: 'pi pi-shopping-cart', color: '#FF9800' },
    { status: 'Delivered', date: '16/10/2020 10:00', icon: 'pi pi-check', color: '#607D8B' }
]);

<\/script>

<style lang="scss" scoped>
@media screen and (max-width: 960px) {
    ::v-deep(.customized-timeline) {
        .p-timeline-event:nth-child(even) {
            flex-direction: row;

            .p-timeline-event-content {
                text-align: left;
            }
        }

        .p-timeline-event-opposite {
            flex: 0;
        }
    }
}
</style>
`}}}},Q={class:`card`},ne=[`src`,`alt`];function re(o,c,g,v,b,x){let S=y,w=_,T=ee,E=h,D=C;return a(),l(u,null,[m(S,n(p(o.$attrs)),{default:i(()=>[...c[0]||=[d(`p`,null,`Sample implementation with custom content and styled markers.`,-1)]]),_:1},16),d(`div`,Q,[m(E,{value:b.events,align:`alternate`,class:`customized-timeline`},{marker:i(e=>[d(`span`,{class:`flex w-8 h-8 items-center justify-center text-white rounded-full z-10 shadow-sm`,style:r({backgroundColor:e.item.color})},[d(`i`,{class:t(e.item.icon)},null,2)],4)]),content:i(t=>[m(T,{class:`mt-4`},{title:i(()=>[f(e(t.item.status),1)]),subtitle:i(()=>[f(e(t.item.date),1)]),content:i(()=>[t.item.image?(a(),l(`img`,{key:0,src:`https://primefaces.org/cdn/primevue/images/product/${t.item.image}`,alt:t.item.name,width:`200`,class:`shadow-sm`},null,8,ne)):s(``,!0),c[1]||=d(`p`,null,` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1),m(w,{label:`Read more`,variant:`text`})]),_:2},1024)]),_:1},8,[`value`])]),m(D,{code:b.code,dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var ie=g(Z,[[`render`,re],[`__scopeId`,`data-v-b323768a`]]),ae={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],docs:[{data:E(`Timeline`),key:`Timeline`}]}}},oe={class:`text-surface-500 dark:text-surface-400`};function se(t,n,r,s,c,l){let u=h,p=D;return a(),o(p,{docs:c.docs},{default:i(()=>[m(u,{value:c.events},{opposite:i(t=>[d(`small`,oe,e(t.item.date),1)]),content:i(t=>[f(e(t.item.status),1)]),_:1},8,[`value`])]),_:1},8,[`docs`])}var ce=g(ae,[[`render`,se]]),le={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ce},{id:`pt.doc.timeline`,label:`Timeline PT Options`,component:x,data:E(`Timeline`)}]}}},ue={class:`doc-main`};function de(e,t,n,r,i,o){let s=v,c=b;return a(),l(u,null,[d(`div`,ue,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`Timeline Pass Through`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var fe=g(le,[[`render`,de]]),pe={};function $(e,t){let r=y;return a(),o(r,n(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(` Visit `),d(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),f(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var me=g(pe,[[`render`,$]]),he={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:w(`Timeline`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:T(`Timeline`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`timeline`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:me}]}]}}},ge={class:`doc-main`};function _e(e,t,n,r,i,o){let s=v,c=b;return a(),l(u,null,[d(`div`,ge,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`Timeline Theming`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var ve=g(he,[[`render`,_e]]),ye={data(){return{docs:[{id:`import`,label:`Import`,component:K},{id:`basic`,label:`Basic`,component:z},{id:`alignment`,label:`Alignment`,component:F},{id:`opposite`,label:`Opposite`,component:X},{id:`template`,label:`Template`,component:ie},{id:`horizontal`,label:`Horizontal`,component:U},{id:`accessibility`,label:`Accessibility`,component:j}],ptComponent:fe,themingDoc:ve}}};function be(e,t,n,r,i,s){let c=S;return a(),o(c,{title:`Vue Timeline Component`,header:`Timeline`,description:`Timeline visualizes a series of chained events.`,componentDocs:i.docs,apiDocs:[`Timeline`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var xe=g(ye,[[`render`,be]]);export{xe as default};