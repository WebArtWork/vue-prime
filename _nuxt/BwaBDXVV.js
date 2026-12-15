//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Mr as i,Nr as a,Qn as o,Rn as s,Un as c,Wn as l,Yn as u,_ as d,jr as f,lr as p,nr as m,t as ee,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./D_eJFkpb.js";import{t as b}from"./DOkw7HVA.js";import{t as x}from"./BNwNa3VB.js";import{r as S,t as C}from"./CX0eGGVu.js";import{n as w,r as T,t as E}from"./BVho7Rb6.js";import{t as D}from"./DPxNq1LU.js";import{t as O}from"./D16u7m1l.js";var k={};function A(e,t){return p(),c(_,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,`Timeline uses a semantic ordered list element to list the events. No specific role is enforced, still you may use any aria role and attributes as any valid attribute is passed to the list element.`,-1),n(`h3`,null,`Keyboard Support`,-1),n(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var j=d(k,[[`render`,A]]),M={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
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
`}}}},N={class:`card flex flex-wrap gap-12`};function P(e,i,c,l,d,m){return p(),t(s,null,[u(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Content location relative the line is defined with the `),n(`i`,null,`align`),r(` property.`)],-1)]]),_:1},16),n(`div`,N,[u(y,{value:d.events,class:`w-full md:w-80`},{content:h(e=>[r(a(e.item.status),1)]),_:1},8,[`value`]),u(y,{value:d.events,align:`right`,class:`w-full md:w-80`},{content:h(e=>[r(a(e.item.status),1)]),_:1},8,[`value`]),u(y,{value:d.events,align:`alternate`,class:`w-full md:w-80`},{content:h(e=>[r(a(e.item.status),1)]),_:1},8,[`value`])]),u(b,{code:d.code},null,8,[`code`])],64)}var F=d(M,[[`render`,P]]),I={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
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
`}}}},L={class:`card`};function R(e,i,c,l,d,m){return p(),t(s,null,[u(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Timeline requires a `),n(`i`,null,`value`),r(` for the collection of events and `),n(`i`,null,`content`),r(` slot that receives an object as a parameter to return content.`)],-1)]]),_:1},16),n(`div`,L,[u(y,{value:d.events},{content:h(e=>[r(a(e.item.status),1)]),_:1},8,[`value`])]),u(b,{code:d.code},null,8,[`code`])],64)}var z=d(I,[[`render`,R]]),B={data(){return{events:[`2020`,`2021`,`2022`,`2023`],code:{basic:`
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
`}}}},V={class:`card flex flex-col gap-4`};function H(e,i,c,l,d,m){return p(),t(s,null,[u(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`TimeLine orientation is controlled with the `),n(`i`,null,`layout`),r(` property, default is `),n(`i`,null,`vertical`),r(` having `),n(`i`,null,`horizontal`),r(` as the alternative.`)],-1)]]),_:1},16),n(`div`,V,[u(y,{value:d.events,layout:`horizontal`,align:`top`},{content:h(e=>[r(a(e.item),1)]),_:1},8,[`value`]),u(y,{value:d.events,layout:`horizontal`,align:`bottom`},{content:h(e=>[r(a(e.item),1)]),_:1},8,[`value`]),u(y,{value:d.events,layout:`horizontal`,align:`alternate`},{opposite:h(()=>[...i[1]||=[r(` \xA0 `,-1)]]),content:h(e=>[r(a(e.item),1)]),_:1},8,[`value`])]),u(b,{code:d.code},null,8,[`code`])],64)}var U=d(B,[[`render`,H]]),W={data(){return{code:{basic:`
import Timeline from '@wawjs/vue-prime/timeline';
`}}}};function te(e,n,r,i,a,c){return p(),t(s,null,[u(_,f(o(e.$attrs)),null,16),u(b,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var G=d(W,[[`render`,te]]),K={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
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
`}}}},q={class:`card`},J={class:`text-surface-500 dark:text-surface-400`};function Y(e,i,c,l,d,m){return p(),t(s,null,[u(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Additional content at the other side of the line can be provided with the `),n(`i`,null,`opposite`),r(` property.`)],-1)]]),_:1},16),n(`div`,q,[u(y,{value:d.events},{opposite:h(e=>[n(`small`,J,a(e.item.date),1)]),content:h(e=>[r(a(e.item.status),1)]),_:1},8,[`value`])]),u(b,{code:d.code},null,8,[`code`])],64)}var X=d(K,[[`render`,Y]]),Z={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`,image:`game-controller.jpg`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],code:{basic:`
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
`}}}},Q={class:`card`},ne=[`src`,`alt`];function re(c,d,m,g,v,S){return p(),t(s,null,[u(_,f(o(c.$attrs)),{default:h(()=>[...d[0]||=[n(`p`,null,`Sample implementation with custom content and styled markers.`,-1)]]),_:1},16),n(`div`,Q,[u(y,{value:v.events,align:`alternate`,class:`customized-timeline`},{marker:h(t=>[n(`span`,{class:`flex w-8 h-8 items-center justify-center text-white rounded-full z-10 shadow-sm`,style:i({backgroundColor:t.item.color})},[n(`i`,{class:e(t.item.icon)},null,2)],4)]),content:h(e=>[u(x,{class:`mt-4`},{title:h(()=>[r(a(e.item.status),1)]),subtitle:h(()=>[r(a(e.item.date),1)]),content:h(()=>[e.item.image?(p(),t(`img`,{key:0,src:`https://primefaces.org/cdn/primevue/images/product/${e.item.image}`,alt:e.item.name,width:`200`,class:`shadow-sm`},null,8,ne)):l(``,!0),d[1]||=n(`p`,null,` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `,-1),u(ee,{label:`Read more`,variant:`text`})]),_:2},1024)]),_:1},8,[`value`])]),u(b,{code:v.code,dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var ie=d(Z,[[`render`,re],[`__scopeId`,`data-v-b323768a`]]),ae={data(){return{events:[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}],docs:[{data:E(`Timeline`),key:`Timeline`}]}}},oe={class:`text-surface-500 dark:text-surface-400`};function se(e,t,i,o,s,l){return p(),c(D,{docs:s.docs},{default:h(()=>[u(y,{value:s.events},{opposite:h(e=>[n(`small`,oe,a(e.item.date),1)]),content:h(e=>[r(a(e.item.status),1)]),_:1},8,[`value`])]),_:1},8,[`docs`])}var ce=d(ae,[[`render`,se]]),le={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ce},{id:`pt.doc.timeline`,label:`Timeline PT Options`,component:S,data:E(`Timeline`)}]}}},ue={class:`doc-main`};function de(e,r,i,a,o,c){return p(),t(s,null,[n(`div`,ue,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Timeline Pass Through`)],-1),u(g,{docs:o.docs},null,8,[`docs`])]),u(v,{docs:o.docs},null,8,[`docs`])],64)}var fe=d(le,[[`render`,de]]),pe={};function $(e,t){return p(),c(_,f(o(e.$attrs)),{default:h(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var me=d(pe,[[`render`,$]]),he={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:w(`Timeline`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:T(`Timeline`)},{id:`theming.preset`,label:`Built-in Presets`,component:O,data:`timeline`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:me}]}]}}},ge={class:`doc-main`};function _e(e,r,i,a,o,c){return p(),t(s,null,[n(`div`,ge,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Timeline Theming`)],-1),u(g,{docs:o.docs},null,8,[`docs`])]),u(v,{docs:o.docs},null,8,[`docs`])],64)}var ve=d(he,[[`render`,_e]]),ye={data(){return{docs:[{id:`import`,label:`Import`,component:G},{id:`basic`,label:`Basic`,component:z},{id:`alignment`,label:`Alignment`,component:F},{id:`opposite`,label:`Opposite`,component:X},{id:`template`,label:`Template`,component:ie},{id:`horizontal`,label:`Horizontal`,component:U},{id:`accessibility`,label:`Accessibility`,component:j}],ptComponent:fe,themingDoc:ve}}};function be(e,t,n,r,i,a){return p(),c(C,{title:`Vue Timeline Component`,header:`Timeline`,description:`Timeline visualizes a series of chained events.`,componentDocs:i.docs,apiDocs:[`Timeline`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var xe=d(ye,[[`render`,be]]);export{xe as default};