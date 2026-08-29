import{$ as e,B as t,Ft as n,Mt as r,Nt as i,Q as a,R as o,d as s,k as c,p as l,r as u,u as d,v as f,w as p,y as m}from"./C0jfPRRZ.js";import{s as h}from"./kMzrGQ2m.js";import{t as g}from"./DIQzvK5r.js";import{t as _}from"./BhBxdMxe.js";import{t as v}from"./BYbfFpu3.js";import{t as y}from"./BDNMzG2s.js";import{t as b}from"#entry";import{t as x}from"./uLviTZ2X.js";import{t as S}from"./DWksgi_O.js";import{t as C}from"./BACDx5aZ.js";import{t as w}from"./D_QcYRDH.js";import{n as T,r as E,t as D}from"./YJ0vMrr-.js";import{n as O,t as k}from"./UnDkH7mC.js";import{t as A}from"./DL-XYGXz.js";import{n as j,r as M,t as N}from"./Dnb0vtka.js";import{t as P}from"./CIbnC4CV.js";import{t as F}from"./CiMBWsLk.js";var ee={};function te(e,t){let n=E;return o(),s(n,c({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:a(()=>[...t[0]||=[d(`h3`,null,`Screen Reader`,-1),d(`p`,null,[f(` The tabs container in TabList is defined with the `),d(`i`,null,`tablist`),f(` role, as any attribute is passed to the container element `),d(`i`,null,`aria-labelledby`),f(` can be optionally used to specify an element to describe the Tabs. Each Tab has a `),d(`i`,null,`tab`),f(` role along with `),d(`i`,null,`aria-selected`),f(` state attribute and `),d(`i`,null,`aria-controls`),f(` to refer to the corresponding TabPanel. TabPanel has `),d(`i`,null,`tabpanel`),f(` role, an id to match the `),d(`i`,null,`aria-controls`),f(` of Tab and `),d(`i`,null,`aria-labelledby`),f(` reference to Tab as the accessible name. `)],-1),d(`h3`,null,`Tab Keyboard Support`,-1),d(`div`,{class:`doc-tablewrapper`},[d(`table`,{class:`doc-table`},[d(`thead`,null,[d(`tr`,null,[d(`th`,null,`Key`),d(`th`,null,`Function`)])]),d(`tbody`,null,[d(`tr`,null,[d(`td`,null,[d(`i`,null,`tab`)]),d(`td`,null,`Moves focus through the header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`enter`)]),d(`td`,null,`Activates the focused tab header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`space`)]),d(`td`,null,`Activates the focused tab header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`right arrow`)]),d(`td`,null,`Moves focus to the next header. If focus is on the last header, moves focus to the first header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`left arrow`)]),d(`td`,null,`Moves focus to the previous header. If focus is on the first header, moves focus to the last header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`home`)]),d(`td`,null,`Moves focus to the last header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`end`)]),d(`td`,null,`Moves focus to the first header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`pageUp`)]),d(`td`,null,`Moves scroll position to first header.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`pageDown`)]),d(`td`,null,`Moves scroll position to last header.`)])])])],-1)]]),_:1},16)}var I=y(ee,[[`render`,te]]),L={data(){return{code:{basic:`
<Tabs value="0">
    <TabList>
        <Tab value="0">Header I</Tab>
        <Tab value="1">Header II</Tab>
        <Tab value="2">Header III</Tab>
    </TabList>
    <TabPanels>
        <TabPanel value="0">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
            </p>
        </TabPanel>
        <TabPanel value="2">
            <p class="m-0">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
            </p>
        </TabPanel>
    </TabPanels>
</Tabs>
`,options:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab value="0">Header I</Tab>
                <Tab value="1">Header II</Tab>
                <Tab value="2">Header III</Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0">
                    <p class="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </TabPanel>
                <TabPanel value="1">
                    <p class="m-0">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                        ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                    </p>
                </TabPanel>
                <TabPanel value="2">
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab value="0">Header I</Tab>
                <Tab value="1">Header II</Tab>
                <Tab value="2">Header III</Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0">
                    <p class="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </TabPanel>
                <TabPanel value="1">
                    <p class="m-0">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                        ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                    </p>
                </TabPanel>
                <TabPanel value="2">
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script setup>
<\/script>
    `}}}},R={class:`card`};function z(e,t,n,r,s,c){let h=E,g=w,_=C,y=S,b=x,T=v,D=A;return o(),l(u,null,[m(h,i(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(`Tabs is defined using `),d(`i`,null,`TabList`),f(`, `),d(`i`,null,`Tab`),f(`, `),d(`i`,null,`TabPanels`),f(` and `),d(`i`,null,`TabPanel`),f(` components. Tab and TabPanel components are associated with their `),d(`i`,null,`value`),f(` properties.`)],-1)]]),_:1},16),d(`div`,R,[m(T,{value:`0`},{default:a(()=>[m(_,null,{default:a(()=>[m(g,{value:`0`},{default:a(()=>[...t[1]||=[f(`Header I`,-1)]]),_:1}),m(g,{value:`1`},{default:a(()=>[...t[2]||=[f(`Header II`,-1)]]),_:1}),m(g,{value:`2`},{default:a(()=>[...t[3]||=[f(`Header III`,-1)]]),_:1})]),_:1}),m(b,null,{default:a(()=>[m(y,{value:`0`},{default:a(()=>[...t[4]||=[d(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),m(y,{value:`1`},{default:a(()=>[...t[5]||=[d(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),m(y,{value:`2`},{default:a(()=>[...t[6]||=[d(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),m(D,{code:s.code},null,8,[`code`])],64)}var B=y(L,[[`render`,z]]),V={data(){return{value:`0`,code:{basic:`
<div class="flex mb-2 gap-2 justify-end">
    <Button @click="value = '0'" rounded label="1" class="w-8 h-8 p-0" :outlined="value !== '0'" />
    <Button @click="value = '1'" rounded label="2" class="w-8 h-8 p-0" :outlined="value !== '1'" />
    <Button @click="value = '2'" rounded label="3" class="w-8 h-8 p-0" :outlined="value !== '2'" />
</div>

<Tabs v-model:value="value">
    <TabList>
        <Tab value="0">Header I</Tab>
        <Tab value="1">Header II</Tab>
        <Tab value="2">Header III</Tab>
    </TabList>
    <TabPanels>
        <TabPanel value="0">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
            </p>
        </TabPanel>
        <TabPanel value="2">
            <p class="m-0">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
            </p>
        </TabPanel>
    </TabPanels>
</Tabs>
`,options:`
<template>
    <div class="card">
        <div class="flex mb-2 gap-2 justify-end">
            <Button @click="value = '0'" rounded label="1" class="w-8 h-8 p-0" :outlined="value !== '0'" />
            <Button @click="value = '1'" rounded label="2" class="w-8 h-8 p-0" :outlined="value !== '1'" />
            <Button @click="value = '2'" rounded label="3" class="w-8 h-8 p-0" :outlined="value !== '2'" />
        </div>

        <Tabs v-model:value="value">
            <TabList>
                <Tab value="0">Header I</Tab>
                <Tab value="1">Header II</Tab>
                <Tab value="2">Header III</Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0">
                    <p class="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </TabPanel>
                <TabPanel value="1">
                    <p class="m-0">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                        ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                    </p>
                </TabPanel>
                <TabPanel value="2">
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script>
export default {
    data() {
        return {
            value: '0'
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex mb-2 gap-2 justify-end">
            <Button @click="value = '0'" rounded label="1" class="w-8 h-8 p-0" :outlined="value !== '0'" />
            <Button @click="value = '1'" rounded label="2" class="w-8 h-8 p-0" :outlined="value !== '1'" />
            <Button @click="value = '2'" rounded label="3" class="w-8 h-8 p-0" :outlined="value !== '2'" />
        </div>

        <Tabs v-model:value="value">
            <TabList>
                <Tab value="0">Header I</Tab>
                <Tab value="1">Header II</Tab>
                <Tab value="2">Header III</Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0">
                    <p class="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </TabPanel>
                <TabPanel value="1">
                    <p class="m-0">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                        ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                    </p>
                </TabPanel>
                <TabPanel value="2">
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('0');
<\/script>
`}}}},H={class:`card`},U={class:`flex mb-2 gap-2 justify-end`};function W(e,t,n,r,s,c){let h=E,g=b,_=w,y=C,T=S,D=x,O=v,k=A;return o(),l(u,null,[m(h,i(p(e.$attrs)),{default:a(()=>[...t[4]||=[d(`p`,null,[f(`Tabs can be controlled programmatically using `),d(`i`,null,`value`),f(` property as a model.`)],-1)]]),_:1},16),d(`div`,H,[d(`div`,U,[m(g,{onClick:t[0]||=e=>s.value=`0`,rounded:``,label:`1`,class:`w-8 h-8 p-0`,outlined:s.value!==`0`},null,8,[`outlined`]),m(g,{onClick:t[1]||=e=>s.value=`1`,rounded:``,label:`2`,class:`w-8 h-8 p-0`,outlined:s.value!==`1`},null,8,[`outlined`]),m(g,{onClick:t[2]||=e=>s.value=`2`,rounded:``,label:`3`,class:`w-8 h-8 p-0`,outlined:s.value!==`2`},null,8,[`outlined`])]),m(O,{value:s.value,"onUpdate:value":t[3]||=e=>s.value=e},{default:a(()=>[m(y,null,{default:a(()=>[m(_,{value:`0`},{default:a(()=>[...t[5]||=[f(`Header I`,-1)]]),_:1}),m(_,{value:`1`},{default:a(()=>[...t[6]||=[f(`Header II`,-1)]]),_:1}),m(_,{value:`2`},{default:a(()=>[...t[7]||=[f(`Header III`,-1)]]),_:1})]),_:1}),m(D,null,{default:a(()=>[m(T,{value:`0`},{default:a(()=>[...t[8]||=[d(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),m(T,{value:`1`},{default:a(()=>[...t[9]||=[d(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),m(T,{value:`2`},{default:a(()=>[...t[10]||=[d(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1},8,[`value`])]),m(k,{code:s.code},null,8,[`code`])],64)}var G=y(V,[[`render`,W]]),K={data(){return{code:{basic:`
<Tabs value="0">
    <TabList>
        <Tab value="0">Header I</Tab>
        <Tab value="1">Header II</Tab>
        <Tab value="2">Header III</Tab>
        <Tab disabled>Header IV</Tab>
    </TabList>
    <TabPanels>
        <TabPanel value="0">
            <p class="m-0">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
            </p>
        </TabPanel>
        <TabPanel value="2">
            <p class="m-0">
                At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
            </p>
        </TabPanel>
    </TabPanels>
</Tabs>
`,options:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab value="0">Header I</Tab>
                <Tab value="1">Header II</Tab>
                <Tab value="2">Header III</Tab>
                <Tab disabled>Header IV</Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0">
                    <p class="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </TabPanel>
                <TabPanel value="1">
                    <p class="m-0">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                        ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                    </p>
                </TabPanel>
                <TabPanel value="2">
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab value="0">Header I</Tab>
                <Tab value="1">Header II</Tab>
                <Tab value="2">Header III</Tab>
                <Tab disabled>Header IV</Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0">
                    <p class="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </TabPanel>
                <TabPanel value="1">
                    <p class="m-0">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                        ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                    </p>
                </TabPanel>
                <TabPanel value="2">
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script setup>
<\/script>
`}}}},q={class:`card`};function J(e,t,n,r,s,c){let h=E,g=w,_=C,y=S,b=x,T=v,D=A;return o(),l(u,null,[m(h,i(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(`Enabling `),d(`i`,null,`disabled`),f(` property of a Tab prevents user interaction.`)],-1)]]),_:1},16),d(`div`,q,[m(T,{value:`0`},{default:a(()=>[m(_,null,{default:a(()=>[m(g,{value:`0`},{default:a(()=>[...t[1]||=[f(`Header I`,-1)]]),_:1}),m(g,{value:`1`},{default:a(()=>[...t[2]||=[f(`Header II`,-1)]]),_:1}),m(g,{value:`2`},{default:a(()=>[...t[3]||=[f(`Header III`,-1)]]),_:1}),m(g,{disabled:``},{default:a(()=>[...t[4]||=[f(`Header IV`,-1)]]),_:1})]),_:1}),m(b,null,{default:a(()=>[m(y,{value:`0`},{default:a(()=>[...t[5]||=[d(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),m(y,{value:`1`},{default:a(()=>[...t[6]||=[d(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),m(y,{value:`2`},{default:a(()=>[...t[7]||=[d(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),m(D,{code:s.code},null,8,[`code`])],64)}var Y=y(K,[[`render`,J]]),X={data(){return{tabs:[{title:`Tab 1`,content:`Tab 1 Content`,value:`0`},{title:`Tab 2`,content:`Tab 2 Content`,value:`1`},{title:`Tab 3`,content:`Tab 3 Content`,value:`2`}],code:{basic:`
<Tabs value="0">
    <TabList>
        <Tab v-for="tab in tabs" :key="tab.title" :value="tab.value">{{ tab.title }}</Tab>
    </TabList>
    <TabPanels>
        <TabPanel v-for="tab in tabs" :key="tab.content" :value="tab.value">
            <p class="m-0">{{ tab.content }}</p>
        </TabPanel>
    </TabPanels>
</Tabs>
`,options:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab v-for="tab in tabs" :key="tab.title" :value="tab.value">{{ tab.title }}</Tab>
            </TabList>
            <TabPanels>
                <TabPanel v-for="tab in tabs" :key="tab.content" :value="tab.value">
                    <p class="m-0">{{ tab.content }}</p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script>
export default {
    data() {
        return {
            tabs: [
                { title: 'Tab 1', content: 'Tab 1 Content', value: '0' },
                { title: 'Tab 2', content: 'Tab 2 Content', value: '1' },
                { title: 'Tab 3', content: 'Tab 3 Content', value: '2' }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab v-for="tab in tabs" :key="tab.title" :value="tab.value">{{ tab.title }}</Tab>
            </TabList>
            <TabPanels>
                <TabPanel v-for="tab in tabs" :key="tab.content" :value="tab.value">
                    <p class="m-0">{{ tab.content }}</p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const tabs = ref([
    { title: 'Tab 1', content: 'Tab 1 Content', value: '0' },
    { title: 'Tab 2', content: 'Tab 2 Content', value: '1' },
    { title: 'Tab 3', content: 'Tab 3 Content', value: '2' }
]);
<\/script>
`}}}},Z={class:`card`},Q={class:`m-0`};function ne(e,r,c,h,g,_){let y=E,b=w,T=C,D=S,O=x,k=v,j=A;return o(),l(u,null,[m(y,i(p(e.$attrs)),{default:a(()=>[...r[0]||=[d(`p`,null,[f(`Tabs can be generated dynamically using the standard `),d(`i`,null,`v-for`),f(` directive on Tab and TabPanel.`)],-1)]]),_:1},16),d(`div`,Z,[m(k,{value:`0`},{default:a(()=>[m(T,null,{default:a(()=>[(o(!0),l(u,null,t(g.tabs,e=>(o(),s(b,{key:e.title,value:e.value},{default:a(()=>[f(n(e.title),1)]),_:2},1032,[`value`]))),128))]),_:1}),m(O,null,{default:a(()=>[(o(!0),l(u,null,t(g.tabs,e=>(o(),s(D,{key:e.content,value:e.value},{default:a(()=>[d(`p`,Q,n(e.content),1)]),_:2},1032,[`value`]))),128))]),_:1})]),_:1})]),m(j,{code:g.code},null,8,[`code`])],64)}var re=y(X,[[`render`,ne]]),ie={data(){return{code:{basic:`
import Tabs from '@wawjs/vue-prime/tabs';
import TabList from '@wawjs/vue-prime/tablist';
import Tab from '@wawjs/vue-prime/tab';
import TabPanels from '@wawjs/vue-prime/tabpanels';
import TabPanel from '@wawjs/vue-prime/tabpanel';
`}}}};function ae(e,t,n,r,a,s){let c=E,d=A;return o(),l(u,null,[m(c,i(p(e.$attrs)),null,16),m(d,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var oe=y(ie,[[`render`,ae]]),se={data(){return{scrollableTabs:Array.from({length:50},(e,t)=>({title:`Tab ${t+1}`,content:`Tab ${t+1} Content`,value:`${t}`})),code:{basic:`
<Tabs value="0" scrollable>
    <TabList>
        <Tab v-for="tab in scrollableTabs" :key="tab.title" :value="tab.value">
            {{ tab.title }}
        </Tab>
    </TabList>
    <TabPanels>
        <TabPanel v-for="tab in scrollableTabs" :key="tab.content" :value="tab.value">
            <p class="m-0">{{ tab.content }}</p>
        </TabPanel>
    </TabPanels>
</Tabs>
`,options:`
<template>
    <div class="card">
        <Tabs value="0" scrollable>
            <TabList>
                <Tab v-for="tab in scrollableTabs" :key="tab.title" :value="tab.value">
                    {{ tab.title }}
                </Tab>
            </TabList>
            <TabPanels>
                <TabPanel v-for="tab in scrollableTabs" :key="tab.content" :value="tab.value">
                    <p class="m-0">{{ tab.content }}</p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script>
export default {
    data() {
        return {
            scrollableTabs: Array.from({ length: 50 }, (_, i) => ({ title: \`Tab \${i + 1}\`, content: \`Tab \${i + 1} Content\`, value: \`\${i}\` }))
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tabs value="0" scrollable>
            <TabList>
                <Tab v-for="tab in scrollableTabs" :key="tab.title" :value="tab.value">
                    {{ tab.title }}
                </Tab>
            </TabList>
            <TabPanels>
                <TabPanel v-for="tab in scrollableTabs" :key="tab.content" :value="tab.value">
                    <p class="m-0">{{ tab.content }}</p>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const scrollableTabs = ref(Array.from({ length: 50 }, (_, i) => ({ title: \`Tab \${i + 1}\`, content: \`Tab \${i + 1} Content\`, value: \`\${i}\` })));
<\/script>
`}}}},ce={class:`card`},le={class:`m-0`};function ue(e,r,c,h,g,_){let y=E,b=w,T=C,D=S,O=x,k=v,j=A;return o(),l(u,null,[m(y,i(p(e.$attrs)),{default:a(()=>[...r[0]||=[d(`p`,null,[f(`Adding `),d(`i`,null,`scrollable`),f(` property displays navigational buttons at each side to scroll between tabs.`)],-1)]]),_:1},16),d(`div`,ce,[m(k,{value:`0`,scrollable:``},{default:a(()=>[m(T,null,{default:a(()=>[(o(!0),l(u,null,t(g.scrollableTabs,e=>(o(),s(b,{key:e.title,value:e.value},{default:a(()=>[f(n(e.title),1)]),_:2},1032,[`value`]))),128))]),_:1}),m(O,null,{default:a(()=>[(o(!0),l(u,null,t(g.scrollableTabs,e=>(o(),s(D,{key:e.content,value:e.value},{default:a(()=>[d(`p`,le,n(e.content),1)]),_:2},1032,[`value`]))),128))]),_:1})]),_:1})]),m(j,{code:g.code},null,8,[`code`])],64)}var de=y(se,[[`render`,ue]]),fe={data(){return{items:[{route:`/dashboard`,label:`Dashboard`,icon:`pi pi-home`},{route:`/transactions`,label:`Transactions`,icon:`pi pi-chart-line`},{route:`/products`,label:`Products`,icon:`pi pi-list`},{route:`/messages`,label:`Messages`,icon:`pi pi-inbox`}],code:{basic:`
<Tabs value="/dashboard">
    <TabList>
        <Tab v-for="tab in items" :key="tab.label" :value="tab.route">
            <router-link v-if="tab.route" v-slot="{ href, navigate }" :to="tab.route" custom>
                <a v-ripple :href="href" @click="navigate" class="flex items-center gap-2 text-inherit">
                    <i :class="tab.icon" />
                    <span>{{ tab.label }}</span>
                </a>
            </router-link>
        </Tab>
    </TabList>
</Tabs>
`,options:`
<template>
    <div class="card">
        <Tabs value="/dashboard">
            <TabList>
                <Tab v-for="tab in items" :key="tab.label" :value="tab.route">
                    <router-link v-if="tab.route" v-slot="{ href, navigate }" :to="tab.route" custom>
                        <a v-ripple :href="href" @click="navigate" class="flex items-center gap-2 text-inherit">
                            <i :class="tab.icon" />
                            <span>{{ tab.label }}</span>
                        </a>
                    </router-link>
                </Tab>
            </TabList>
        </Tabs>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                { route: '/dashboard', label: 'Dashboard', icon: 'pi pi-home' },
                { route: '/transactions', label: 'Transactions', icon: 'pi pi-chart-line' },
                { route: '/products', label: 'Products', icon: 'pi pi-list' },
                { route: '/messages', label: 'Messages', icon: 'pi pi-inbox' }
            ]
        }
    }
}
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tabs value="/dashboard">
            <TabList>
                <Tab v-for="tab in items" :key="tab.label" :value="tab.route">
                    <router-link v-if="tab.route" v-slot="{ href, navigate }" :to="tab.route" custom>
                        <a v-ripple :href="href" @click="navigate" class="flex items-center gap-2 text-inherit">
                            <i :class="tab.icon" />
                            <span>{{ tab.label }}</span>
                        </a>
                    </router-link>
                </Tab>
            </TabList>
        </Tabs>
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    { route: '/dashboard', label: 'Dashboard', icon: 'pi pi-home' },
    { route: '/transactions', label: 'Transactions', icon: 'pi pi-chart-line' },
    { route: '/products', label: 'Products', icon: 'pi pi-list' },
    { route: '/messages', label: 'Messages', icon: 'pi pi-inbox' }
]);
<\/script>
`}}}},pe={class:`card`};function me(e,c,h,g,_,y){let b=E,x=w,S=C,T=v,D=A;return o(),l(u,null,[m(b,i(p(e.$attrs)),{default:a(()=>[...c[0]||=[d(`p`,null,[f(` A navigation menu is implemented using tabs without the panels where the content of a tab is provided by a route component like `),d(`a`,{href:`https://router.vuejs.org/guide/essentials/nested-routes#Nested-Named-Routes`,target:`_blank`,rel:`noopener noreferrer`},`router-view`),f(`. For the purpose of this demo, `),d(`i`,null,`router-view`),f(` is not included. `)],-1)]]),_:1},16),d(`div`,pe,[m(T,{value:`/dashboard`},{default:a(()=>[m(S,null,{default:a(()=>[(o(!0),l(u,null,t(_.items,e=>(o(),s(x,{key:e.label,value:e.route,as:`div`,class:`flex items-center gap-2`},{default:a(()=>[d(`i`,{class:r(e.icon)},null,2),d(`span`,null,n(e.label),1)]),_:2},1032,[`value`]))),128))]),_:1})]),_:1})]),m(D,{code:_.code},null,8,[`code`])],64)}var he=y(fe,[[`render`,me]]),ge={data(){return{code:{basic:`
<Tabs value="0">
    <TabList>
        <Tab value="0" as="div" class="flex items-center gap-2">
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            <span class="font-bold whitespace-nowrap">Amy Elsner</span>
        </Tab>
        <Tab value="1" as="div" class="flex items-center gap-2">
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" />
            <span class="font-bold whitespace-nowrap">Onyama Limba</span>
        </Tab>
        <Tab v-slot="slotProps" value="2" asChild>
            <div :class="['flex items-center gap-2', slotProps.class]" @click="slotProps.onClick" v-bind="slotProps.a11yAttrs">
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png" shape="circle" />
                <span class="font-bold whitespace-nowrap">Ioni Bowcher</span>
                <Badge value="2" />
            </div>
        </Tab>
    </TabList>
    <TabPanels>
        <TabPanel value="0" as="p" class="m-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </TabPanel>
        <TabPanel value="1" as="p" class="m-0">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
            ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
        </TabPanel>
        <TabPanel v-slot="slotProps" value="2" asChild>
            <div v-show="slotProps.active" :class="slotProps.class" v-bind="slotProps.a11yAttrs">
                <p class="m-0">
                    At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in
                    culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                </p>
            </div>
        </TabPanel>
    </TabPanels>
</Tabs>
`,options:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab value="0" as="div" class="flex items-center gap-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                    <span class="font-bold whitespace-nowrap">Amy Elsner</span>
                </Tab>
                <Tab value="1" as="div" class="flex items-center gap-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" />
                    <span class="font-bold whitespace-nowrap">Onyama Limba</span>
                </Tab>
                <Tab v-slot="slotProps" value="2" asChild>
                    <div :class="['flex items-center gap-2', slotProps.class]" @click="slotProps.onClick" v-bind="slotProps.a11yAttrs">
                        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png" shape="circle" />
                        <span class="font-bold whitespace-nowrap">Ioni Bowcher</span>
                        <Badge value="2" />
                    </div>
                </Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0" as="p" class="m-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </TabPanel>
                <TabPanel value="1" as="p" class="m-0">
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                    ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                </TabPanel>
                <TabPanel v-slot="slotProps" value="2" asChild>
                    <div v-show="slotProps.active" :class="slotProps.class" v-bind="slotProps.a11yAttrs">
                        <p class="m-0">
                            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in
                            culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                        </p>
                    </div>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Tabs value="0">
            <TabList>
                <Tab value="0" as="div" class="flex items-center gap-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
                    <span class="font-bold whitespace-nowrap">Amy Elsner</span>
                </Tab>
                <Tab value="1" as="div" class="flex items-center gap-2">
                    <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" />
                    <span class="font-bold whitespace-nowrap">Onyama Limba</span>
                </Tab>
                <Tab v-slot="slotProps" value="2" asChild>
                    <div :class="['flex items-center gap-2', slotProps.class]" @click="slotProps.onClick" v-bind="slotProps.a11yAttrs">
                        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png" shape="circle" />
                        <span class="font-bold whitespace-nowrap">Ioni Bowcher</span>
                        <Badge value="2" />
                    </div>
                </Tab>
            </TabList>
            <TabPanels>
                <TabPanel value="0" as="p" class="m-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                    consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </TabPanel>
                <TabPanel value="1" as="p" class="m-0">
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                    ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                </TabPanel>
                <TabPanel v-slot="slotProps" value="2" asChild>
                    <div v-show="slotProps.active" :class="slotProps.class" v-bind="slotProps.a11yAttrs">
                        <p class="m-0">
                            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in
                            culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                        </p>
                    </div>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script setup>
<\/script>
`}}}},_e={class:`card`},ve=[`onClick`];function ye(t,n,r,s,y,b){let T=E,D=g,O=w,k=_,j=C,M=S,N=x,P=v,F=A;return o(),l(u,null,[m(T,i(p(t.$attrs)),{default:a(()=>[...n[0]||=[d(`p`,null,[f(` Custom content for a tab is defined with the default slot. The optional `),d(`i`,null,`as`),f(` property controls the default container element of a tab, for example setting it to a `),d(`i`,null,`div`),f(` renders a div for the header instead of a button. The `),d(`i`,null,`asChild`),f(` option enables the headless mode for further customization by passing callbacks and properties to implement your own tab header. `)],-1)]]),_:1},16),d(`div`,_e,[m(P,{value:`0`},{default:a(()=>[m(j,null,{default:a(()=>[m(O,{value:`0`,as:`div`,class:`flex items-center gap-2`},{default:a(()=>[m(D,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),n[1]||=d(`span`,{class:`font-bold whitespace-nowrap`},`Amy Elsner`,-1)]),_:1}),m(O,{value:`1`,as:`div`,class:`flex items-center gap-2`},{default:a(()=>[m(D,{image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`,shape:`circle`}),n[2]||=d(`span`,{class:`font-bold whitespace-nowrap`},`Onyama Limba`,-1)]),_:1}),m(O,{value:`2`,asChild:``},{default:a(e=>[d(`div`,c({class:[`flex items-center gap-2`,e.class],onClick:e.onClick},e.a11yAttrs),[m(D,{image:`https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png`,shape:`circle`}),n[3]||=d(`span`,{class:`font-bold whitespace-nowrap`},`Ioni Bowcher`,-1),m(k,{value:`2`})],16,ve)]),_:1})]),_:1}),m(N,null,{default:a(()=>[m(M,{value:`0`,as:`p`,class:`m-0`},{default:a(()=>[...n[4]||=[f(` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),m(M,{value:`1`,as:`p`,class:`m-0`},{default:a(()=>[...n[5]||=[f(` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),m(M,{value:`2`,asChild:``},{default:a(t=>[e(d(`div`,c({class:t.class},t.a11yAttrs),[...n[6]||=[d(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]],16),[[h,t.active]])]),_:1})]),_:1})]),_:1})]),m(F,{code:y.code},null,8,[`code`])],64)}var be=y(ge,[[`render`,ye]]),xe={data(){return{docs:[{data:N(`Tabs`),key:`Tabs`},{data:N(`TabList`),key:`TabList`},{data:N(`Tab`),key:`Tab`},{data:N(`TabPanels`),key:`TabPanels`},{data:N(`TabPanel`),key:`TabPanel`}]}}};function Se(e,t,n,r,i,c){let l=w,u=C,p=S,h=x,g=v,_=P;return o(),s(_,{docs:i.docs},{default:a(()=>[m(g,{value:`0`},{default:a(()=>[m(u,null,{default:a(()=>[m(l,{value:`0`},{default:a(()=>[...t[0]||=[f(`Header I`,-1)]]),_:1}),m(l,{value:`1`},{default:a(()=>[...t[1]||=[f(`Header II`,-1)]]),_:1}),m(l,{value:`2`},{default:a(()=>[...t[2]||=[f(`Header III`,-1)]]),_:1})]),_:1}),m(h,null,{default:a(()=>[m(p,{value:`0`},{default:a(()=>[...t[3]||=[d(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),m(p,{value:`1`},{default:a(()=>[...t[4]||=[d(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),m(p,{value:`2`},{default:a(()=>[...t[5]||=[d(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),_:1},8,[`docs`])}var Ce=y(xe,[[`render`,Se]]),we={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ce},{id:`pt.doc.tabs`,label:`Tabs PT Options`,component:O,data:N(`Tabs`)},{id:`pt.doc.tablist`,label:`TabList PT Options`,component:O,data:N(`TabList`)},{id:`pt.doc.tab`,label:`Tab PT Options`,component:O,data:N(`Tab`)},{id:`pt.doc.tabpanels`,label:`TabPanels PT Options`,component:O,data:N(`TabPanels`)},{id:`pt.doc.tabpanel`,label:`TabPanel PT Options`,component:O,data:N(`TabPanel`)}]}}},Te={class:`doc-main`};function Ee(e,t,n,r,i,a){let s=T,c=D;return o(),l(u,null,[d(`div`,Te,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`Tabs Pass Through`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var De=y(we,[[`render`,Ee]]),$={};function Oe(e,t){let n=E;return o(),s(n,i(p(e.$attrs)),{default:a(()=>[...t[0]||=[d(`p`,null,[f(` Visit `),d(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),f(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ke=y($,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.tabs`,label:`Tabs CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:j(`Tabs`)},{id:`theming.classes.tablist`,label:`TabList CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:j(`TabList`)},{id:`theming.classes.tab`,label:`Tab CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:j(`Tab`)},{id:`theming.classes.tabpanels`,label:`TabPanels CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:j(`TabPanels`)},{id:`theming.classes.tabpanel`,label:`TabPanel CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:j(`TabPanel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:M(`Tabs`)},{id:`theming.preset`,label:`Built-in Presets`,component:F,data:`tabs`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ke}]}]}}},je={class:`doc-main`};function Me(e,t,n,r,i,a){let s=T,c=D;return o(),l(u,null,[d(`div`,je,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`Tabs Theming`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var Ne=y(Ae,[[`render`,Me]]),Pe={data(){return{docs:[{id:`import`,label:`Import`,component:oe},{id:`basic`,label:`Basic`,component:B},{id:`dynamic`,label:`Dynamic`,component:re},{id:`controlled`,label:`Controlled`,component:G},{id:`scrollable`,label:`Scrollable`,component:de},{id:`disabled`,label:`Disabled`,component:Y},{id:`template`,label:`Template`,component:be},{id:`tabmenu`,label:`Tab Menu`,component:he},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:De,themingDoc:Ne}}};function Fe(e,t,n,r,i,a){let c=k;return o(),s(c,{title:`Vue Tabs Component`,header:`Tabs`,description:`Tabs facilitates seamless switching between different views.`,componentDocs:i.docs,apiDocs:[`Tabs`,`TabList`,`Tab`,`TabPanels`,`TabPanel`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ie=y(Pe,[[`render`,Fe]]);export{Ie as default};