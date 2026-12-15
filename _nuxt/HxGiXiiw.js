//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Mr as i,Nr as a,Qn as o,Rn as s,Un as c,Yn as l,_ as u,dr as d,jr as f,lr as p,nr as ee,t as m,yr as h}from"#entry";import{n as g,r as _,t as v}from"./B8afjFUy.js";import{t as y}from"./a6biAXEH.js";import{t as b}from"./DOkw7HVA.js";import{t as te}from"./BNwNa3VB.js";import{r as x,t as S}from"./CX0eGGVu.js";import{n as C,r as w,t as T}from"./BVho7Rb6.js";import{t as E}from"./DPxNq1LU.js";import{t as D}from"./D16u7m1l.js";var O={};function k(e,t){return p(),c(_,ee({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:h(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(`MeterGroup component uses `),n(`i`,null,`meter`),r(` role in addition to the `),n(`i`,null,`aria-valuemin`),r(`, `),n(`i`,null,`aria-valuemax`),r(` and `),n(`i`,null,`aria-valuenow`),r(` attributes. Value to describe the component can be defined using `),n(`i`,null,`aria-labelledby`),r(` prop.`)],-1),n(`h3`,null,`Keyboard Support`,-1),n(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var A=u(O,[[`render`,k]]),j={data(){return{value:[{label:`Space used`,value:15,color:`var(--p-primary-color)`}],code:{basic:`
<MeterGroup :value="value" />
`,options:`
<template>
    <div class="card">
        <MeterGroup :value="value" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [{ label: 'Space used', value: 15, color: 'var(--p-primary-color)' }],
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MeterGroup :value="value" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref([{ label: 'Space used', value: 15, color: 'var(--p-primary-color)' }]);
<\/script>
`}}}},M={class:`card`};function N(e,i,a,c,u,d){return p(),t(s,null,[l(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`MeterGroup requires a `),n(`i`,null,`value`),r(` as the data to display where each item in the collection should be a type of `),n(`i`,null,`MeterItem`),r(`.`)],-1)]]),_:1},16),n(`div`,M,[l(y,{value:u.value},null,8,[`value`])]),l(b,{code:u.code},null,8,[`code`])],64)}var P=u(j,[[`render`,N]]),F={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16,icon:`pi pi-table`},{label:`Messages`,color:`#fbbf24`,value:8,icon:`pi pi-inbox`},{label:`Media`,color:`#60a5fa`,value:24,icon:`pi pi-image`},{label:`System`,color:`#c084fc`,value:10,icon:`pi pi-cog`}],code:{basic:`
<MeterGroup :value="value" />
`,options:`
<template>
    <div class="card">
        <MeterGroup :value="value" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [
                { label: 'Apps', color: '#34d399', value: 16, icon: 'pi pi-table' },
                { label: 'Messages', color: '#fbbf24', value: 8, icon: 'pi pi-inbox' },
                { label: 'Media', color: '#60a5fa', value: 24, icon: 'pi pi-image' },
                { label: 'System', color: '#c084fc', value: 10, icon: 'pi pi-cog' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MeterGroup :value="value" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref([
    { label: 'Apps', color: '#34d399', value: 16, icon: 'pi pi-table' },
    { label: 'Messages', color: '#fbbf24', value: 8, icon: 'pi pi-inbox' },
    { label: 'Media', color: '#60a5fa', value: 24, icon: 'pi pi-image' },
    { label: 'System', color: '#c084fc', value: 10, icon: 'pi pi-cog' }
]);
<\/script>
`}}}},I={class:`card`};function L(e,r,i,a,c,u){return p(),t(s,null,[l(_,f(o(e.$attrs)),{default:h(()=>[...r[0]||=[n(`p`,null,`Icons can be displayed next to the labels instead of the default marker.`,-1)]]),_:1},16),n(`div`,I,[l(y,{value:c.value},null,8,[`value`])]),l(b,{code:c.code},null,8,[`code`])],64)}var R=u(F,[[`render`,L]]),z={data(){return{code:{basic:`
import MeterGroup from '@wawjs/vue-prime/metergroup';
`}}}};function B(e,n,r,i,a,c){return p(),t(s,null,[l(_,f(o(e.$attrs)),null,16),l(b,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var V=u(z,[[`render`,B]]),H={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16},{label:`Messages`,color:`#fbbf24`,value:8},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:10}],code:{basic:`
<MeterGroup :value="value" labelPosition="start" labelOrientation="vertical" />
`,options:`
<template>
    <div class="card">
        <MeterGroup :value="value" labelPosition="start" labelOrientation="vertical" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [
                { label: 'Apps', color: '#34d399', value: 16 },
                { label: 'Messages', color: '#fbbf24', value: 8 },
                { label: 'Media', color: '#60a5fa', value: 24 },
                { label: 'System', color: '#c084fc', value: 10 }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MeterGroup :value="value" labelPosition="start" labelOrientation="vertical" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref([
    { label: 'Apps', color: '#34d399', value: 16 },
    { label: 'Messages', color: '#fbbf24', value: 8 },
    { label: 'Media', color: '#60a5fa', value: 24 },
    { label: 'System', color: '#c084fc', value: 10 }
]);
<\/script>
`}}}},U={class:`card`};function W(e,i,a,c,u,d){return p(),t(s,null,[l(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(` The position of the labels relative to the meters is defined using the `),n(`i`,null,`labelPosition`),r(` property. The default orientation of the labels is horizontal, and the vertical alternative is available through the `),n(`i`,null,`labelOrientation`),r(` option. `)],-1)]]),_:1},16),n(`div`,U,[l(y,{value:u.value,labelPosition:`start`,labelOrientation:`vertical`},null,8,[`value`])]),l(b,{code:u.code},null,8,[`code`])],64)}var G=u(H,[[`render`,W]]),K={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16},{label:`Messages`,color:`#fbbf24`,value:8},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:10}],code:{basic:`
<MeterGroup :value="value" :max="200"  />
`,options:`
<template>
    <div class="card">
        <MeterGroup :value="value" :max="200"  />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [
                { label: 'Apps', color: '#34d399', value: 16 },
                { label: 'Messages', color: '#fbbf24', value: 8 },
                { label: 'Media', color: '#60a5fa', value: 24 },
                { label: 'System', color: '#c084fc', value: 10 }
            ],
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MeterGroup :value="value" :max="200"  />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref([
    { label: 'Apps', color: '#34d399', value: 16 },
    { label: 'Messages', color: '#fbbf24', value: 8 },
    { label: 'Media', color: '#60a5fa', value: 24 },
    { label: 'System', color: '#c084fc', value: 10 }
]);
<\/script>
`}}}},q={class:`card`};function J(e,i,a,c,u,d){return p(),t(s,null,[l(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Boundaries are configured with the `),n(`i`,null,`min`),r(` and `),n(`i`,null,`max`),r(` values whose defaults are 0 and 100 respectively.`)],-1)]]),_:1},16),n(`div`,q,[l(y,{value:u.value,max:200},null,8,[`value`])]),l(b,{code:u.code},null,8,[`code`])],64)}var Y=u(K,[[`render`,J]]),X={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16},{label:`Messages`,color:`#fbbf24`,value:8},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:10}],code:{basic:`
<MeterGroup :value="value" />
`,options:`
<template>
    <div class="card">
        <MeterGroup :value="value" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [
                { label: 'Apps', color: '#34d399', value: 16 },
                { label: 'Messages', color: '#fbbf24', value: 8 },
                { label: 'Media', color: '#60a5fa', value: 24 },
                { label: 'System', color: '#c084fc', value: 10 }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MeterGroup :value="value" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref([
    { label: 'Apps', color: '#34d399', value: 16 },
    { label: 'Messages', color: '#fbbf24', value: 8 },
    { label: 'Media', color: '#60a5fa', value: 24 },
    { label: 'System', color: '#c084fc', value: 10 }
]);
<\/script>
`}}}},Z={class:`card`};function Q(e,r,i,a,c,u){return p(),t(s,null,[l(_,f(o(e.$attrs)),{default:h(()=>[...r[0]||=[n(`p`,null,`Adding more items to the array displays the meters in a group.`,-1)]]),_:1},16),n(`div`,Z,[l(y,{value:c.value},null,8,[`value`])]),l(b,{code:c.code},null,8,[`code`])],64)}var ne=u(X,[[`render`,Q]]),re={data(){return{value:[{label:`Apps`,color1:`#34d399`,color2:`#fbbf24`,value:25,icon:`pi pi-table`},{label:`Messages`,color1:`#fbbf24`,color2:`#60a5fa`,value:15,icon:`pi pi-inbox`},{label:`Media`,color1:`#60a5fa`,color2:`#c084fc`,value:20,icon:`pi pi-image`},{label:`System`,color1:`#c084fc`,color2:`#c084fc`,value:10,icon:`pi pi-cog`}],code:{basic:`
<MeterGroup :value="value" labelPosition="start">
    <template #label="{ value }">
        <div class="flex flex-wrap gap-4">
            <template v-for="val of value" :key="val.label">
                <Card class="flex-1 border border-surface shadow-none">
                    <template #content>
                        <div class="flex justify-between gap-8">
                            <div class="flex flex-col gap-1">
                                <span class="text-surface-500 dark:text-surface-400 text-sm">{{ val.label }}</span>
                                <span class="font-bold text-lg">{{ val.value }}%</span>
                            </div>
                            <span class="w-8 h-8 rounded-full inline-flex justify-center items-center text-center" :style="{ backgroundColor: \`\${val.color1}\`, color: '#ffffff' }">
                                <i :class="val.icon" />
                            </span>
                        </div>
                    </template>
                </Card>
            </template>
        </div>
    </template>
    <template #meter="slotProps">
        <span :class="slotProps.class" :style="{ background: \`linear-gradient(to right, \${slotProps.value.color1}, \${slotProps.value.color2})\`, width: slotProps.size }" />
    </template>
    <template #start="{ totalPercent }">
        <div class="flex justify-between mt-4 mb-2 relative">
            <span>Storage</span>
            <span :style="{ width: totalPercent + '%' }" class="absolute text-right">{{ totalPercent }}%</span>
            <span class="font-medium">1TB</span>
        </div>
    </template>
    <template #end>
        <div class="flex justify-between mt-4">
            <Button label="Manage Storage" variant="outlined" size="small" />
            <Button label="Update Plan" size="small" />
        </div>
    </template>
</MeterGroup>
`,options:`
<template>
    <div class="card">
        <MeterGroup :value="value" labelPosition="start">
            <template #label="{ value }">
                <div class="flex flex-wrap gap-4">
                    <template v-for="val of value" :key="val.label">
                        <Card class="flex-1 border border-surface shadow-none">
                            <template #content>
                                <div class="flex justify-between gap-8">
                                    <div class="flex flex-col gap-1">
                                        <span class="text-surface-500 dark:text-surface-400 text-sm">{{ val.label }}</span>
                                        <span class="font-bold text-lg">{{ val.value }}%</span>
                                    </div>
                                    <span class="w-8 h-8 rounded-full inline-flex justify-center items-center text-center" :style="{ backgroundColor: \`\${val.color1}\`, color: '#ffffff' }">
                                        <i :class="val.icon" />
                                    </span>
                                </div>
                            </template>
                        </Card>
                    </template>
                </div>
            </template>
            <template #meter="slotProps">
                <span :class="slotProps.class" :style="{ background: \`linear-gradient(to right, \${slotProps.value.color1}, \${slotProps.value.color2})\`, width: slotProps.size }" />
            </template>
            <template #start="{ totalPercent }">
                <div class="flex justify-between mt-4 mb-2 relative">
                    <span>Storage</span>
                    <span :style="{ width: totalPercent + '%' }" class="absolute text-right">{{ totalPercent }}%</span>
                    <span class="font-medium">1TB</span>
                </div>
            </template>
            <template #end>
                <div class="flex justify-between mt-4">
                    <Button label="Manage Storage" variant="outlined" size="small" />
                    <Button label="Update Plan" size="small" />
                </div>
            </template>
        </MeterGroup>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [
                { label: 'Apps', color1: '#34d399', color2: '#fbbf24', value: 25, icon: 'pi pi-table' },
                { label: 'Messages', color1: '#fbbf24', color2: '#60a5fa', value: 15, icon: 'pi pi-inbox' },
                { label: 'Media', color1: '#60a5fa', color2: '#c084fc', value: 20, icon: 'pi pi-image' },
                { label: 'System', color1: '#c084fc', color2: '#c084fc', value: 10, icon: 'pi pi-cog' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MeterGroup :value="value" labelPosition="start">
            <template #label="{ value }">
                <div class="flex flex-wrap gap-4">
                    <template v-for="val of value" :key="i">
                        <Card class="flex-1 border border-surface shadow-none">
                            <template #content>
                                <div class="flex justify-between gap-8">
                                    <div class="flex flex-col gap-1">
                                        <span class="text-surface-500 dark:text-surface-400 text-sm">{{ val.label }}</span>
                                        <span class="font-bold text-lg">{{ val.value }}%</span>
                                    </div>
                                    <span class="w-8 h-8 rounded-full inline-flex justify-center items-center text-center" :style="{ backgroundColor: \`\${val.color1}\`, color: '#ffffff' }">
                                        <i :class="val.icon" />
                                    </span>
                                </div>
                            </template>
                        </Card>
                    </template>
                </div>
            </template>
            <template #meter="slotProps">
                <span :class="slotProps.class" :style="{ background: \`linear-gradient(to right, \${slotProps.value.color1}, \${slotProps.value.color2})\`, width: slotProps.size }" />
            </template>
            <template #start="{ totalPercent }">
                <div class="flex justify-between mt-4 mb-2 relative">
                    <span>Storage</span>
                    <span :style="{ width: totalPercent + '%' }" class="absolute text-right">{{ totalPercent }}%</span>
                    <span class="font-medium">1TB</span>
                </div>
            </template>
            <template #end>
                <div class="flex justify-between mt-4">
                    <Button label="Manage Storage" variant="outlined" size="small" />
                    <Button label="Update Plan" size="small" />
                </div>
            </template>
        </MeterGroup>
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref([
    { label: 'Apps', color1: '#34d399', color2: '#fbbf24', value: 25, icon: 'pi pi-table' },
    { label: 'Messages', color1: '#fbbf24', color2: '#60a5fa', value: 15, icon: 'pi pi-inbox' },
    { label: 'Media', color1: '#60a5fa', color2: '#c084fc', value: 20, icon: 'pi pi-image' },
    { label: 'System', color1: '#c084fc', color2: '#c084fc', value: 10, icon: 'pi pi-cog' }
]);
<\/script>
`}}}},ie={class:`card`},ae={class:`flex flex-wrap gap-4`},oe={class:`flex justify-between gap-8`},se={class:`flex flex-col gap-1`},ce={class:`text-surface-500 dark:text-surface-400 text-sm`},le={class:`font-bold text-lg`},ue={class:`flex justify-between mt-4 mb-2 relative`},de={class:`flex justify-between mt-4`};function fe(r,u,ee,g,v,x){return p(),t(s,null,[l(_,f(o(r.$attrs)),{default:h(()=>[...u[0]||=[n(`p`,null,`MeterGroup provides templating support for labels, meter items, and content around the meters.`,-1)]]),_:1},16),n(`div`,ie,[l(y,{value:v.value,labelPosition:`start`},{label:h(({value:r})=>[n(`div`,ae,[(p(!0),t(s,null,d(r,t=>(p(),c(te,{key:t.label,class:`flex-1 border border-surface shadow-none`},{content:h(()=>[n(`div`,oe,[n(`div`,se,[n(`span`,ce,a(t.label),1),n(`span`,le,a(t.value)+`%`,1)]),n(`span`,{class:`w-8 h-8 rounded-full inline-flex justify-center items-center text-center`,style:i({backgroundColor:`${t.color1}`,color:`#ffffff`})},[n(`i`,{class:e(t.icon)},null,2)],4)])]),_:2},1024))),128))])]),meter:h(t=>[n(`span`,{class:e(t.class),style:i({background:`linear-gradient(to right, ${t.value.color1}, ${t.value.color2})`,width:t.size})},null,6)]),start:h(({totalPercent:e})=>[n(`div`,ue,[u[1]||=n(`span`,null,`Storage`,-1),n(`span`,{style:i({width:e+`%`}),class:`absolute text-right`},a(e)+`%`,5),u[2]||=n(`span`,{class:`font-medium`},`1TB`,-1)])]),end:h(()=>[n(`div`,de,[l(m,{label:`Manage Storage`,variant:`outlined`,size:`small`}),l(m,{label:`Update Plan`,size:`small`})])]),_:1},8,[`value`])]),l(b,{code:v.code},null,8,[`code`])],64)}var pe=u(re,[[`render`,fe]]),me={data(){return{value:[{label:`Apps`,color:`#34d399`,value:24},{label:`Messages`,color:`#fbbf24`,value:16},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:12}],code:{basic:`
<MeterGroup :value="value" orientation="vertical" labelOrientation="vertical" />
`,options:`
<template>
    <div class="card flex justify-center" style="height: 360px">
        <MeterGroup :value="value" orientation="vertical" labelOrientation="vertical" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: [
                { label: 'Apps', color: '#34d399', value: 24 },
                { label: 'Messages', color: '#fbbf24', value: 16 },
                { label: 'Media', color: '#60a5fa', value: 24 },
                { label: 'System', color: '#c084fc', value: 12 }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center" style="height: 360px">
        <MeterGroup :value="value" orientation="vertical" labelOrientation="vertical" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const value = ref([
    { label: 'Apps', color: '#34d399', value: 24 },
    { label: 'Messages', color: '#fbbf24', value: 16 },
    { label: 'Media', color: '#60a5fa', value: 24 },
    { label: 'System', color: '#c084fc', value: 12 }
]);
<\/script>
`}}}},he={class:`card flex justify-center`,style:{height:`360px`}};function ge(e,i,a,c,u,d){return p(),t(s,null,[l(_,f(o(e.$attrs)),{default:h(()=>[...i[0]||=[n(`p`,null,[r(`Layout of the MeterGroup is configured with the `),n(`i`,null,`orientation`),r(` property that accepts either `),n(`i`,null,`horizontal`),r(` or `),n(`i`,null,`vertical`),r(` as available options.`)],-1)]]),_:1},16),n(`div`,he,[l(y,{value:u.value,orientation:`vertical`,labelOrientation:`vertical`},null,8,[`value`])]),l(b,{code:u.code},null,8,[`code`])],64)}var _e=u(me,[[`render`,ge]]),ve={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16,icon:`pi pi-table`},{label:`Messages`,color:`#fbbf24`,value:8,icon:`pi pi-inbox`},{label:`Media`,color:`#60a5fa`,value:24,icon:`pi pi-image`},{label:`System`,color:`#c084fc`,value:10,icon:`pi pi-cog`}],docs:[{data:T(`MeterGroup`),key:`MeterGroup`}]}}};function ye(e,t,n,r,i,a){return p(),c(E,{docs:i.docs},{default:h(()=>[l(y,{value:i.value},null,8,[`value`])]),_:1},8,[`docs`])}var be=u(ve,[[`render`,ye]]),xe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:be},{id:`pt.doc.metergroup`,label:`MeterGroup PT Options`,component:x,data:T(`MeterGroup`)}]}}},Se={class:`doc-main`};function Ce(e,r,i,a,o,c){return p(),t(s,null,[n(`div`,Se,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`MeterGroup Pass Through`)],-1),l(g,{docs:o.docs},null,8,[`docs`])]),l(v,{docs:o.docs},null,8,[`docs`])],64)}var we=u(xe,[[`render`,Ce]]),Te={};function Ee(e,t){return p(),c(_,f(o(e.$attrs)),{default:h(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var De=u(Te,[[`render`,Ee]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:x,data:C(`MeterGroup`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:x,data:w(`MeterGroup`)},{id:`theming.preset`,label:`Built-in Presets`,component:D,data:`metergroup`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:De}]}]}}},Oe={class:`doc-main`};function ke(e,r,i,a,o,c){return p(),t(s,null,[n(`div`,Oe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`MeterGroup Theming`)],-1),l(g,{docs:o.docs},null,8,[`docs`])]),l(v,{docs:o.docs},null,8,[`docs`])],64)}var Ae=u($,[[`render`,ke]]),je={data(){return{docs:[{id:`import`,label:`Import`,component:V},{id:`basic`,label:`Basic`,component:P},{id:`multiple`,label:`Multiple`,component:ne},{id:`icon`,label:`Icon`,component:R},{id:`label`,label:`Label`,component:G},{id:`vertical`,label:`Vertical`,component:_e},{id:`minmax`,label:`Min-Max`,component:Y},{id:`template`,label:`Template`,component:pe},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:we,themingDoc:Ae}}};function Me(e,t,n,r,i,a){return p(),c(S,{title:`Vue MeterGroup Component`,header:`MeterGroup`,description:`MeterGroup displays scalar measurements within a known range.`,componentDocs:i.docs,apiDocs:[`MeterGroup`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ne=u(je,[[`render`,Me]]);export{Ne as default};