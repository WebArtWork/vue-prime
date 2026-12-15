//# allFunctionsCalledOnLoad
import{Ar as e,Fn as t,Gn as n,Hn as r,Jn as i,Nr as a,Qn as o,Rn as s,Un as c,Yn as l,_ as u,br as ee,dr as d,jr as f,lr as p,nr as m,r as h,t as g,yr as _}from"#entry";import{n as v,r as y,t as b}from"./B8afjFUy.js";import{t as x}from"./DOELcDHO.js";import{t as S}from"./9zJUKetq.js";import{t as C}from"./DWxzias9.js";import{t as w}from"./DB04xpbw.js";import{t as T}from"./CurpmdKv.js";import{t as E}from"./DOkw7HVA.js";import{t as D}from"./DEJ96EHj.js";import{r as O,t as k}from"./CX0eGGVu.js";import{n as A,r as te,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={};function F(e,t){return p(),c(y,m({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:_(()=>[...t[0]||=[r(`h3`,null,`Screen Reader`,-1),r(`p`,null,[i(` The tabs container in TabList is defined with the `),r(`i`,null,`tablist`),i(` role, as any attribute is passed to the container element `),r(`i`,null,`aria-labelledby`),i(` can be optionally used to specify an element to describe the Tabs. Each Tab has a `),r(`i`,null,`tab`),i(` role along with `),r(`i`,null,`aria-selected`),i(` state attribute and `),r(`i`,null,`aria-controls`),i(` to refer to the corresponding TabPanel. TabPanel has `),r(`i`,null,`tabpanel`),i(` role, an id to match the `),r(`i`,null,`aria-controls`),i(` of Tab and `),r(`i`,null,`aria-labelledby`),i(` reference to Tab as the accessible name. `)],-1),r(`h3`,null,`Tab Keyboard Support`,-1),r(`div`,{class:`doc-tablewrapper`},[r(`table`,{class:`doc-table`},[r(`thead`,null,[r(`tr`,null,[r(`th`,null,`Key`),r(`th`,null,`Function`)])]),r(`tbody`,null,[r(`tr`,null,[r(`td`,null,[r(`i`,null,`tab`)]),r(`td`,null,`Moves focus through the header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`enter`)]),r(`td`,null,`Activates the focused tab header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`space`)]),r(`td`,null,`Activates the focused tab header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`right arrow`)]),r(`td`,null,`Moves focus to the next header. If focus is on the last header, moves focus to the first header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`left arrow`)]),r(`td`,null,`Moves focus to the previous header. If focus is on the first header, moves focus to the last header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`home`)]),r(`td`,null,`Moves focus to the last header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`end`)]),r(`td`,null,`Moves focus to the first header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`pageUp`)]),r(`td`,null,`Moves scroll position to first header.`)]),r(`tr`,null,[r(`td`,null,[r(`i`,null,`pageDown`)]),r(`td`,null,`Moves scroll position to last header.`)])])])],-1)]]),_:1},16)}var I=u(P,[[`render`,F]]),L={data(){return{code:{basic:`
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
    `}}}},R={class:`card`};function z(e,t,a,c,u,ee){return p(),n(s,null,[l(y,f(o(e.$attrs)),{default:_(()=>[...t[0]||=[r(`p`,null,[i(`Tabs is defined using `),r(`i`,null,`TabList`),i(`, `),r(`i`,null,`Tab`),i(`, `),r(`i`,null,`TabPanels`),i(` and `),r(`i`,null,`TabPanel`),i(` components. Tab and TabPanel components are associated with their `),r(`i`,null,`value`),i(` properties.`)],-1)]]),_:1},16),r(`div`,R,[l(x,{value:`0`},{default:_(()=>[l(S,null,{default:_(()=>[l(C,{value:`0`},{default:_(()=>[...t[1]||=[i(`Header I`,-1)]]),_:1}),l(C,{value:`1`},{default:_(()=>[...t[2]||=[i(`Header II`,-1)]]),_:1}),l(C,{value:`2`},{default:_(()=>[...t[3]||=[i(`Header III`,-1)]]),_:1})]),_:1}),l(w,null,{default:_(()=>[l(T,{value:`0`},{default:_(()=>[...t[4]||=[r(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),l(T,{value:`1`},{default:_(()=>[...t[5]||=[r(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),l(T,{value:`2`},{default:_(()=>[...t[6]||=[r(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),l(E,{code:u.code},null,8,[`code`])],64)}var B=u(L,[[`render`,z]]),V={data(){return{value:`0`,code:{basic:`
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
`}}}},H={class:`card`},U={class:`flex mb-2 gap-2 justify-end`};function W(e,t,a,c,u,ee){return p(),n(s,null,[l(y,f(o(e.$attrs)),{default:_(()=>[...t[4]||=[r(`p`,null,[i(`Tabs can be controlled programmatically using `),r(`i`,null,`value`),i(` property as a model.`)],-1)]]),_:1},16),r(`div`,H,[r(`div`,U,[l(g,{onClick:t[0]||=e=>u.value=`0`,rounded:``,label:`1`,class:`w-8 h-8 p-0`,outlined:u.value!==`0`},null,8,[`outlined`]),l(g,{onClick:t[1]||=e=>u.value=`1`,rounded:``,label:`2`,class:`w-8 h-8 p-0`,outlined:u.value!==`1`},null,8,[`outlined`]),l(g,{onClick:t[2]||=e=>u.value=`2`,rounded:``,label:`3`,class:`w-8 h-8 p-0`,outlined:u.value!==`2`},null,8,[`outlined`])]),l(x,{value:u.value,"onUpdate:value":t[3]||=e=>u.value=e},{default:_(()=>[l(S,null,{default:_(()=>[l(C,{value:`0`},{default:_(()=>[...t[5]||=[i(`Header I`,-1)]]),_:1}),l(C,{value:`1`},{default:_(()=>[...t[6]||=[i(`Header II`,-1)]]),_:1}),l(C,{value:`2`},{default:_(()=>[...t[7]||=[i(`Header III`,-1)]]),_:1})]),_:1}),l(w,null,{default:_(()=>[l(T,{value:`0`},{default:_(()=>[...t[8]||=[r(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),l(T,{value:`1`},{default:_(()=>[...t[9]||=[r(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),l(T,{value:`2`},{default:_(()=>[...t[10]||=[r(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1},8,[`value`])]),l(E,{code:u.code},null,8,[`code`])],64)}var G=u(V,[[`render`,W]]),K={data(){return{code:{basic:`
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
`}}}},q={class:`card`};function J(e,t,a,c,u,ee){return p(),n(s,null,[l(y,f(o(e.$attrs)),{default:_(()=>[...t[0]||=[r(`p`,null,[i(`Enabling `),r(`i`,null,`disabled`),i(` property of a Tab prevents user interaction.`)],-1)]]),_:1},16),r(`div`,q,[l(x,{value:`0`},{default:_(()=>[l(S,null,{default:_(()=>[l(C,{value:`0`},{default:_(()=>[...t[1]||=[i(`Header I`,-1)]]),_:1}),l(C,{value:`1`},{default:_(()=>[...t[2]||=[i(`Header II`,-1)]]),_:1}),l(C,{value:`2`},{default:_(()=>[...t[3]||=[i(`Header III`,-1)]]),_:1}),l(C,{disabled:``},{default:_(()=>[...t[4]||=[i(`Header IV`,-1)]]),_:1})]),_:1}),l(w,null,{default:_(()=>[l(T,{value:`0`},{default:_(()=>[...t[5]||=[r(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),l(T,{value:`1`},{default:_(()=>[...t[6]||=[r(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),l(T,{value:`2`},{default:_(()=>[...t[7]||=[r(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),l(E,{code:u.code},null,8,[`code`])],64)}var Y=u(K,[[`render`,J]]),X={data(){return{tabs:[{title:`Tab 1`,content:`Tab 1 Content`,value:`0`},{title:`Tab 2`,content:`Tab 2 Content`,value:`1`},{title:`Tab 3`,content:`Tab 3 Content`,value:`2`}],code:{basic:`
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
`}}}},Z={class:`card`},Q={class:`m-0`};function ne(e,t,u,ee,m,h){return p(),n(s,null,[l(y,f(o(e.$attrs)),{default:_(()=>[...t[0]||=[r(`p`,null,[i(`Tabs can be generated dynamically using the standard `),r(`i`,null,`v-for`),i(` directive on Tab and TabPanel.`)],-1)]]),_:1},16),r(`div`,Z,[l(x,{value:`0`},{default:_(()=>[l(S,null,{default:_(()=>[(p(!0),n(s,null,d(m.tabs,e=>(p(),c(C,{key:e.title,value:e.value},{default:_(()=>[i(a(e.title),1)]),_:2},1032,[`value`]))),128))]),_:1}),l(w,null,{default:_(()=>[(p(!0),n(s,null,d(m.tabs,e=>(p(),c(T,{key:e.content,value:e.value},{default:_(()=>[r(`p`,Q,a(e.content),1)]),_:2},1032,[`value`]))),128))]),_:1})]),_:1})]),l(E,{code:m.code},null,8,[`code`])],64)}var re=u(X,[[`render`,ne]]),ie={data(){return{code:{basic:`
import Tabs from '@wawjs/vue-prime/tabs';
import TabList from '@wawjs/vue-prime/tablist';
import Tab from '@wawjs/vue-prime/tab';
import TabPanels from '@wawjs/vue-prime/tabpanels';
import TabPanel from '@wawjs/vue-prime/tabpanel';
`}}}};function ae(e,t,r,i,a,c){return p(),n(s,null,[l(y,f(o(e.$attrs)),null,16),l(E,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var oe=u(ie,[[`render`,ae]]),se={data(){return{scrollableTabs:Array.from({length:50},(e,t)=>({title:`Tab ${t+1}`,content:`Tab ${t+1} Content`,value:`${t}`})),code:{basic:`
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
`}}}},ce={class:`card`},le={class:`m-0`};function ue(e,t,u,ee,m,h){return p(),n(s,null,[l(y,f(o(e.$attrs)),{default:_(()=>[...t[0]||=[r(`p`,null,[i(`Adding `),r(`i`,null,`scrollable`),i(` property displays navigational buttons at each side to scroll between tabs.`)],-1)]]),_:1},16),r(`div`,ce,[l(x,{value:`0`,scrollable:``},{default:_(()=>[l(S,null,{default:_(()=>[(p(!0),n(s,null,d(m.scrollableTabs,e=>(p(),c(C,{key:e.title,value:e.value},{default:_(()=>[i(a(e.title),1)]),_:2},1032,[`value`]))),128))]),_:1}),l(w,null,{default:_(()=>[(p(!0),n(s,null,d(m.scrollableTabs,e=>(p(),c(T,{key:e.content,value:e.value},{default:_(()=>[r(`p`,le,a(e.content),1)]),_:2},1032,[`value`]))),128))]),_:1})]),_:1})]),l(E,{code:m.code},null,8,[`code`])],64)}var de=u(se,[[`render`,ue]]),fe={data(){return{items:[{route:`/dashboard`,label:`Dashboard`,icon:`pi pi-home`},{route:`/transactions`,label:`Transactions`,icon:`pi pi-chart-line`},{route:`/products`,label:`Products`,icon:`pi pi-list`},{route:`/messages`,label:`Messages`,icon:`pi pi-inbox`}],code:{basic:`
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
`}}}},pe={class:`card`};function me(t,u,ee,m,h,g){return p(),n(s,null,[l(y,f(o(t.$attrs)),{default:_(()=>[...u[0]||=[r(`p`,null,[i(` A navigation menu is implemented using tabs without the panels where the content of a tab is provided by a route component like `),r(`a`,{href:`https://router.vuejs.org/guide/essentials/nested-routes#Nested-Named-Routes`,target:`_blank`,rel:`noopener noreferrer`},`router-view`),i(`. For the purpose of this demo, `),r(`i`,null,`router-view`),i(` is not included. `)],-1)]]),_:1},16),r(`div`,pe,[l(x,{value:`/dashboard`},{default:_(()=>[l(S,null,{default:_(()=>[(p(!0),n(s,null,d(h.items,t=>(p(),c(C,{key:t.label,value:t.route,as:`div`,class:`flex items-center gap-2`},{default:_(()=>[r(`i`,{class:e(t.icon)},null,2),r(`span`,null,a(t.label),1)]),_:2},1032,[`value`]))),128))]),_:1})]),_:1})]),l(E,{code:h.code},null,8,[`code`])],64)}var he=u(fe,[[`render`,me]]),ge={data(){return{code:{basic:`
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
`}}}},_e={class:`card`},ve=[`onClick`];function ye(e,a,c,u,d,g){return p(),n(s,null,[l(y,f(o(e.$attrs)),{default:_(()=>[...a[0]||=[r(`p`,null,[i(` Custom content for a tab is defined with the default slot. The optional `),r(`i`,null,`as`),i(` property controls the default container element of a tab, for example setting it to a `),r(`i`,null,`div`),i(` renders a div for the header instead of a button. The `),r(`i`,null,`asChild`),i(` option enables the headless mode for further customization by passing callbacks and properties to implement your own tab header. `)],-1)]]),_:1},16),r(`div`,_e,[l(x,{value:`0`},{default:_(()=>[l(S,null,{default:_(()=>[l(C,{value:`0`,as:`div`,class:`flex items-center gap-2`},{default:_(()=>[l(D,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),a[1]||=r(`span`,{class:`font-bold whitespace-nowrap`},`Amy Elsner`,-1)]),_:1}),l(C,{value:`1`,as:`div`,class:`flex items-center gap-2`},{default:_(()=>[l(D,{image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`,shape:`circle`}),a[2]||=r(`span`,{class:`font-bold whitespace-nowrap`},`Onyama Limba`,-1)]),_:1}),l(C,{value:`2`,asChild:``},{default:_(e=>[r(`div`,m({class:[`flex items-center gap-2`,e.class],onClick:e.onClick},e.a11yAttrs),[l(D,{image:`https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png`,shape:`circle`}),a[3]||=r(`span`,{class:`font-bold whitespace-nowrap`},`Ioni Bowcher`,-1),l(h,{value:`2`})],16,ve)]),_:1})]),_:1}),l(w,null,{default:_(()=>[l(T,{value:`0`,as:`p`,class:`m-0`},{default:_(()=>[...a[4]||=[i(` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),l(T,{value:`1`,as:`p`,class:`m-0`},{default:_(()=>[...a[5]||=[i(` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),l(T,{value:`2`,asChild:``},{default:_(e=>[ee(r(`div`,m({class:e.class},e.a11yAttrs),[...a[6]||=[r(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]],16),[[t,e.active]])]),_:1})]),_:1})]),_:1})]),l(E,{code:d.code},null,8,[`code`])],64)}var be=u(ge,[[`render`,ye]]),xe={data(){return{docs:[{data:j(`Tabs`),key:`Tabs`},{data:j(`TabList`),key:`TabList`},{data:j(`Tab`),key:`Tab`},{data:j(`TabPanels`),key:`TabPanels`},{data:j(`TabPanel`),key:`TabPanel`}]}}};function Se(e,t,n,a,o,s){return p(),c(M,{docs:o.docs},{default:_(()=>[l(x,{value:`0`},{default:_(()=>[l(S,null,{default:_(()=>[l(C,{value:`0`},{default:_(()=>[...t[0]||=[i(`Header I`,-1)]]),_:1}),l(C,{value:`1`},{default:_(()=>[...t[1]||=[i(`Header II`,-1)]]),_:1}),l(C,{value:`2`},{default:_(()=>[...t[2]||=[i(`Header III`,-1)]]),_:1})]),_:1}),l(w,null,{default:_(()=>[l(T,{value:`0`},{default:_(()=>[...t[3]||=[r(`p`,{class:`m-0`},` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `,-1)]]),_:1}),l(T,{value:`1`},{default:_(()=>[...t[4]||=[r(`p`,{class:`m-0`},` Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi. `,-1)]]),_:1}),l(T,{value:`2`},{default:_(()=>[...t[5]||=[r(`p`,{class:`m-0`},` At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus. `,-1)]]),_:1})]),_:1})]),_:1})]),_:1},8,[`docs`])}var Ce=u(xe,[[`render`,Se]]),we={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ce},{id:`pt.doc.tabs`,label:`Tabs PT Options`,component:O,data:j(`Tabs`)},{id:`pt.doc.tablist`,label:`TabList PT Options`,component:O,data:j(`TabList`)},{id:`pt.doc.tab`,label:`Tab PT Options`,component:O,data:j(`Tab`)},{id:`pt.doc.tabpanels`,label:`TabPanels PT Options`,component:O,data:j(`TabPanels`)},{id:`pt.doc.tabpanel`,label:`TabPanel PT Options`,component:O,data:j(`TabPanel`)}]}}},Te={class:`doc-main`};function Ee(e,t,i,a,o,c){return p(),n(s,null,[r(`div`,Te,[t[0]||=r(`div`,{class:`doc-intro`},[r(`h1`,null,`Tabs Pass Through`)],-1),l(v,{docs:o.docs},null,8,[`docs`])]),l(b,{docs:o.docs},null,8,[`docs`])],64)}var De=u(we,[[`render`,Ee]]),$={};function Oe(e,t){return p(),c(y,f(o(e.$attrs)),{default:_(()=>[...t[0]||=[r(`p`,null,[i(` Visit `),r(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),i(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ke=u($,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes.tabs`,label:`Tabs CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`Tabs`)},{id:`theming.classes.tablist`,label:`TabList CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`TabList`)},{id:`theming.classes.tab`,label:`Tab CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`Tab`)},{id:`theming.classes.tabpanels`,label:`TabPanels CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`TabPanels`)},{id:`theming.classes.tabpanel`,label:`TabPanel CSS Classes`,description:`List of class names used in the styled mode.`,component:O,data:A(`TabPanel`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:O,data:te(`Tabs`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`tabs`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ke}]}]}}},je={class:`doc-main`};function Me(e,t,i,a,o,c){return p(),n(s,null,[r(`div`,je,[t[0]||=r(`div`,{class:`doc-intro`},[r(`h1`,null,`Tabs Theming`)],-1),l(v,{docs:o.docs},null,8,[`docs`])]),l(b,{docs:o.docs},null,8,[`docs`])],64)}var Ne=u(Ae,[[`render`,Me]]),Pe={data(){return{docs:[{id:`import`,label:`Import`,component:oe},{id:`basic`,label:`Basic`,component:B},{id:`dynamic`,label:`Dynamic`,component:re},{id:`controlled`,label:`Controlled`,component:G},{id:`scrollable`,label:`Scrollable`,component:de},{id:`disabled`,label:`Disabled`,component:Y},{id:`template`,label:`Template`,component:be},{id:`tabmenu`,label:`Tab Menu`,component:he},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:De,themingDoc:Ne}}};function Fe(e,t,n,r,i,a){return p(),c(k,{title:`Vue Tabs Component`,header:`Tabs`,description:`Tabs facilitates seamless switching between different views.`,componentDocs:i.docs,apiDocs:[`Tabs`,`TabList`,`Tab`,`TabPanels`,`TabPanel`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ie=u(Pe,[[`render`,Fe]]);export{Ie as default};