import{B as e,Ft as t,Mt as n,Nt as r,Pt as i,Q as a,R as o,d as s,k as c,p as l,r as u,u as d,v as f,w as p,y as m}from"./C0jfPRRZ.js";import{t as h}from"./PA_kyOwl.js";import{t as g}from"./56WDw8fA.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"#entry";import{n as y,r as b,t as x}from"./YJ0vMrr-.js";import{n as S,t as C}from"./UnDkH7mC.js";import{t as w}from"./DL-XYGXz.js";import{n as T,r as E,t as D}from"./Dnb0vtka.js";import{t as O}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";var te={};function k(e,t){let n=b;return o(),s(n,c({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:a(()=>[...t[0]||=[d(`h3`,null,`Screen Reader`,-1),d(`p`,null,[f(`MeterGroup component uses `),d(`i`,null,`meter`),f(` role in addition to the `),d(`i`,null,`aria-valuemin`),f(`, `),d(`i`,null,`aria-valuemax`),f(` and `),d(`i`,null,`aria-valuenow`),f(` attributes. Value to describe the component can be defined using `),d(`i`,null,`aria-labelledby`),f(` prop.`)],-1),d(`h3`,null,`Keyboard Support`,-1),d(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var A=_(te,[[`render`,k]]),j={data(){return{value:[{label:`Space used`,value:15,color:`var(--p-primary-color)`}],code:{basic:`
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
`}}}},M={class:`card`};function N(e,t,n,i,s,c){let h=b,_=g,v=w;return o(),l(u,null,[m(h,r(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(`MeterGroup requires a `),d(`i`,null,`value`),f(` as the data to display where each item in the collection should be a type of `),d(`i`,null,`MeterItem`),f(`.`)],-1)]]),_:1},16),d(`div`,M,[m(_,{value:s.value},null,8,[`value`])]),m(v,{code:s.code},null,8,[`code`])],64)}var P=_(j,[[`render`,N]]),F={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16,icon:`pi pi-table`},{label:`Messages`,color:`#fbbf24`,value:8,icon:`pi pi-inbox`},{label:`Media`,color:`#60a5fa`,value:24,icon:`pi pi-image`},{label:`System`,color:`#c084fc`,value:10,icon:`pi pi-cog`}],code:{basic:`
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
`}}}},I={class:`card`};function L(e,t,n,i,s,c){let f=b,h=g,_=w;return o(),l(u,null,[m(f,r(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,`Icons can be displayed next to the labels instead of the default marker.`,-1)]]),_:1},16),d(`div`,I,[m(h,{value:s.value},null,8,[`value`])]),m(_,{code:s.code},null,8,[`code`])],64)}var R=_(F,[[`render`,L]]),z={data(){return{code:{basic:`
import MeterGroup from '@wawjs/vue-prime/metergroup';
`}}}};function B(e,t,n,i,a,s){let c=b,d=w;return o(),l(u,null,[m(c,r(p(e.$attrs)),null,16),m(d,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var V=_(z,[[`render`,B]]),H={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16},{label:`Messages`,color:`#fbbf24`,value:8},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:10}],code:{basic:`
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
`}}}},U={class:`card`};function W(e,t,n,i,s,c){let h=b,_=g,v=w;return o(),l(u,null,[m(h,r(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(` The position of the labels relative to the meters is defined using the `),d(`i`,null,`labelPosition`),f(` property. The default orientation of the labels is horizontal, and the vertical alternative is available through the `),d(`i`,null,`labelOrientation`),f(` option. `)],-1)]]),_:1},16),d(`div`,U,[m(_,{value:s.value,labelPosition:`start`,labelOrientation:`vertical`},null,8,[`value`])]),m(v,{code:s.code},null,8,[`code`])],64)}var G=_(H,[[`render`,W]]),K={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16},{label:`Messages`,color:`#fbbf24`,value:8},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:10}],code:{basic:`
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
`}}}},q={class:`card`};function J(e,t,n,i,s,c){let h=b,_=g,v=w;return o(),l(u,null,[m(h,r(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(`Boundaries are configured with the `),d(`i`,null,`min`),f(` and `),d(`i`,null,`max`),f(` values whose defaults are 0 and 100 respectively.`)],-1)]]),_:1},16),d(`div`,q,[m(_,{value:s.value,max:200},null,8,[`value`])]),m(v,{code:s.code},null,8,[`code`])],64)}var Y=_(K,[[`render`,J]]),X={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16},{label:`Messages`,color:`#fbbf24`,value:8},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:10}],code:{basic:`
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
`}}}},Z={class:`card`};function Q(e,t,n,i,s,c){let f=b,h=g,_=w;return o(),l(u,null,[m(f,r(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,`Adding more items to the array displays the meters in a group.`,-1)]]),_:1},16),d(`div`,Z,[m(h,{value:s.value},null,8,[`value`])]),m(_,{code:s.code},null,8,[`code`])],64)}var ne=_(X,[[`render`,Q]]),re={data(){return{value:[{label:`Apps`,color1:`#34d399`,color2:`#fbbf24`,value:25,icon:`pi pi-table`},{label:`Messages`,color1:`#fbbf24`,color2:`#60a5fa`,value:15,icon:`pi pi-inbox`},{label:`Media`,color1:`#60a5fa`,color2:`#c084fc`,value:20,icon:`pi pi-image`},{label:`System`,color1:`#c084fc`,color2:`#c084fc`,value:10,icon:`pi pi-cog`}],code:{basic:`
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
`}}}},ie={class:`card`},ae={class:`flex flex-wrap gap-4`},oe={class:`flex justify-between gap-8`},se={class:`flex flex-col gap-1`},ce={class:`text-surface-500 dark:text-surface-400 text-sm`},le={class:`font-bold text-lg`},ue={class:`flex justify-between mt-4 mb-2 relative`},de={class:`flex justify-between mt-4`};function fe(c,f,_,y,x,S){let C=b,T=h,E=v,D=g,O=w;return o(),l(u,null,[m(C,r(p(c.$attrs)),{default:a(()=>[...f[0]||=[d(`p`,null,`MeterGroup provides templating support for labels, meter items, and content around the meters.`,-1)]]),_:1},16),d(`div`,ie,[m(D,{value:x.value,labelPosition:`start`},{label:a(({value:r})=>[d(`div`,ae,[(o(!0),l(u,null,e(r,e=>(o(),s(T,{key:e.label,class:`flex-1 border border-surface shadow-none`},{content:a(()=>[d(`div`,oe,[d(`div`,se,[d(`span`,ce,t(e.label),1),d(`span`,le,t(e.value)+`%`,1)]),d(`span`,{class:`w-8 h-8 rounded-full inline-flex justify-center items-center text-center`,style:i({backgroundColor:`${e.color1}`,color:`#ffffff`})},[d(`i`,{class:n(e.icon)},null,2)],4)])]),_:2},1024))),128))])]),meter:a(e=>[d(`span`,{class:n(e.class),style:i({background:`linear-gradient(to right, ${e.value.color1}, ${e.value.color2})`,width:e.size})},null,6)]),start:a(({totalPercent:e})=>[d(`div`,ue,[f[1]||=d(`span`,null,`Storage`,-1),d(`span`,{style:i({width:e+`%`}),class:`absolute text-right`},t(e)+`%`,5),f[2]||=d(`span`,{class:`font-medium`},`1TB`,-1)])]),end:a(()=>[d(`div`,de,[m(E,{label:`Manage Storage`,variant:`outlined`,size:`small`}),m(E,{label:`Update Plan`,size:`small`})])]),_:1},8,[`value`])]),m(O,{code:x.code},null,8,[`code`])],64)}var pe=_(re,[[`render`,fe]]),me={data(){return{value:[{label:`Apps`,color:`#34d399`,value:24},{label:`Messages`,color:`#fbbf24`,value:16},{label:`Media`,color:`#60a5fa`,value:24},{label:`System`,color:`#c084fc`,value:12}],code:{basic:`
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
`}}}},he={class:`card flex justify-center`,style:{height:`360px`}};function ge(e,t,n,i,s,c){let h=b,_=g,v=w;return o(),l(u,null,[m(h,r(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(`Layout of the MeterGroup is configured with the `),d(`i`,null,`orientation`),f(` property that accepts either `),d(`i`,null,`horizontal`),f(` or `),d(`i`,null,`vertical`),f(` as available options.`)],-1)]]),_:1},16),d(`div`,he,[m(_,{value:s.value,orientation:`vertical`,labelOrientation:`vertical`},null,8,[`value`])]),m(v,{code:s.code},null,8,[`code`])],64)}var _e=_(me,[[`render`,ge]]),ve={data(){return{value:[{label:`Apps`,color:`#34d399`,value:16,icon:`pi pi-table`},{label:`Messages`,color:`#fbbf24`,value:8,icon:`pi pi-inbox`},{label:`Media`,color:`#60a5fa`,value:24,icon:`pi pi-image`},{label:`System`,color:`#c084fc`,value:10,icon:`pi pi-cog`}],docs:[{data:D(`MeterGroup`),key:`MeterGroup`}]}}};function ye(e,t,n,r,i,c){let l=g,u=O;return o(),s(u,{docs:i.docs},{default:a(()=>[m(l,{value:i.value},null,8,[`value`])]),_:1},8,[`docs`])}var be=_(ve,[[`render`,ye]]),xe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:be},{id:`pt.doc.metergroup`,label:`MeterGroup PT Options`,component:S,data:D(`MeterGroup`)}]}}},Se={class:`doc-main`};function Ce(e,t,n,r,i,a){let s=y,c=x;return o(),l(u,null,[d(`div`,Se,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`MeterGroup Pass Through`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var we=_(xe,[[`render`,Ce]]),Te={};function Ee(e,t){let n=b;return o(),s(n,r(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(` Visit `),d(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),f(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var De=_(Te,[[`render`,Ee]]),$={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:S,data:T(`MeterGroup`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:S,data:E(`MeterGroup`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`metergroup`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:De}]}]}}},Oe={class:`doc-main`};function ke(e,t,n,r,i,a){let s=y,c=x;return o(),l(u,null,[d(`div`,Oe,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`MeterGroup Theming`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var Ae=_($,[[`render`,ke]]),je={data(){return{docs:[{id:`import`,label:`Import`,component:V},{id:`basic`,label:`Basic`,component:P},{id:`multiple`,label:`Multiple`,component:ne},{id:`icon`,label:`Icon`,component:R},{id:`label`,label:`Label`,component:G},{id:`vertical`,label:`Vertical`,component:_e},{id:`minmax`,label:`Min-Max`,component:Y},{id:`template`,label:`Template`,component:pe},{id:`accessibility`,label:`Accessibility`,component:A}],ptComponent:we,themingDoc:Ae}}};function Me(e,t,n,r,i,a){let c=C;return o(),s(c,{title:`Vue MeterGroup Component`,header:`MeterGroup`,description:`MeterGroup displays scalar measurements within a known range.`,componentDocs:i.docs,apiDocs:[`MeterGroup`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ne=_(je,[[`render`,Me]]);export{Ne as default};