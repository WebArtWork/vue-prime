//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Yn as c,_ as l,jr as u,lr as d,nr as f,t as ee,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./B7ofPnXX.js";import{t as v}from"./DOkw7HVA.js";import{t as y}from"./DEJ96EHj.js";import{r as b,t as x}from"./CX0eGGVu.js";import{n as S,r as C,t as w}from"./BVho7Rb6.js";import{t as T}from"./DPxNq1LU.js";import{t as E}from"./D16u7m1l.js";var D={};function O(e,t){return d(),s(h,f({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:p(()=>[...t[0]||=[n(`h3`,null,`Screen Reader`,-1),n(`p`,null,[r(` MegaMenu component uses the `),n(`i`,null,`menubar`),r(` role along with `),n(`i`,null,`aria-orientation`),r(` and the value to describe the component can either be provided with `),n(`i`,null,`aria-labelledby`),r(` or `),n(`i`,null,`aria-label`),r(` props. Each list item has a `),n(`i`,null,`menuitem`),r(` role with `),n(`i`,null,`aria-label`),r(` referring to the label of the item and `),n(`i`,null,`aria-disabled`),r(` defined if the item is disabled. A submenu within a MegaMenu uses the `),n(`i`,null,`menu`),r(` role with an `),n(`i`,null,`aria-labelledby`),r(` defined as the id of the submenu root menuitem label. In addition, root menuitems that open a submenu have `),n(`i`,null,`aria-haspopup`),r(` and `),n(`i`,null,`aria-expanded`),r(` to define the relation between the item and the submenu. `)],-1),n(`h3`,null,`Keyboard Support`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`shift`),r(` + `),n(`i`,null,`tab`)]),n(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`escape`)]),n(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`down arrow`)]),n(`td`,null,`If focus is on a root element, open a submenu and moves focus to the first element in the submenu otherwise moves focus to the next menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`up arrow`)]),n(`td`,null,`If focus is on a root element, opens a submenu and moves focus to the last element in the submenu otherwise moves focus to the previous menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`alt`),r(` + `),n(`i`,null,`up arrow`)]),n(`td`,null,`If focus is inside a popup menu, moves focus to the first element in the submenu otherwise closes the submenu and moves focus to the root item of the closed submenu in horizontal mode.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`If focus is on a root element, moves focus to the next menuitem. If the focus in inside a submenu, moves focus to the first menuitem of the next menu group.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`If focus is on a root element, moves focus to the previous menuitem. If the focus in inside a submenu, moves focus to the first menuitem of the previous menu group.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`any printable character`)]),n(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]]),_:1},16)}var k=l(D,[[`render`,O]]),A={data(){return{items:[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}],[{label:`Bedroom`,items:[{label:`Bed`},{label:`Chaise lounge`},{label:`Cupboard`},{label:`Dresser`},{label:`Wardrobe`}]}],[{label:`Office`,items:[{label:`Bookcase`},{label:`Cabinet`},{label:`Chair`},{label:`Desk`},{label:`Executive Chair`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}],[{label:`Gaming`,items:[{label:`Accessories`},{label:`Console`},{label:`PC`},{label:`Video Games`}]}],[{label:`Appliances`,items:[{label:`Coffee Machine`},{label:`Fridge`},{label:`Oven`},{label:`Vaccum Cleaner`},{label:`Washing Machine`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}],[{label:`Swimming`,items:[{label:`Kickboard`},{label:`Nose Clip`},{label:`Swimsuits`},{label:`Paddles`}]}],[{label:`Tennis`,items:[{label:`Balls`},{label:`Rackets`},{label:`Shoes`},{label:`Training`}]}]]}],code:{basic:`
<MegaMenu :model="items" />
`,options:`
<template>
    <div class="card">
        <MegaMenu :model="items" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Furniture',
                    icon: 'pi pi-box',
                    items: [
                        [
                            {
                                label: 'Living Room',
                                items: [{ label: 'Accessories' }, { label: 'Armchair' }, { label: 'Coffee Table' }, { label: 'Couch' }, { label: 'TV Stand' }]
                            }
                        ],
                        [
                            {
                                label: 'Kitchen',
                                items: [{ label: 'Bar stool' }, { label: 'Chair' }, { label: 'Table' }]
                            },
                            {
                                label: 'Bathroom',
                                items: [{ label: 'Accessories' }]
                            }
                        ],
                        [
                            {
                                label: 'Bedroom',
                                items: [{ label: 'Bed' }, { label: 'Chaise lounge' }, { label: 'Cupboard' }, { label: 'Dresser' }, { label: 'Wardrobe' }]
                            }
                        ],
                        [
                            {
                                label: 'Office',
                                items: [{ label: 'Bookcase' }, { label: 'Cabinet' }, { label: 'Chair' }, { label: 'Desk' }, { label: 'Executive Chair' }]
                            }
                        ]
                    ]
                },
                {
                    label: 'Electronics',
                    icon: 'pi pi-mobile',
                    items: [
                        [
                            {
                                label: 'Computer',
                                items: [{ label: 'Monitor' }, { label: 'Mouse' }, { label: 'Notebook' }, { label: 'Keyboard' }, { label: 'Printer' }, { label: 'Storage' }]
                            }
                        ],
                        [
                            {
                                label: 'Home Theater',
                                items: [{ label: 'Projector' }, { label: 'Speakers' }, { label: 'TVs' }]
                            }
                        ],
                        [
                            {
                                label: 'Gaming',
                                items: [{ label: 'Accessories' }, { label: 'Console' }, { label: 'PC' }, { label: 'Video Games' }]
                            }
                        ],
                        [
                            {
                                label: 'Appliances',
                                items: [{ label: 'Coffee Machine' }, { label: 'Fridge' }, { label: 'Oven' }, { label: 'Vaccum Cleaner' }, { label: 'Washing Machine' }]
                            }
                        ]
                    ]
                },
                {
                    label: 'Sports',
                    icon: 'pi pi-clock',
                    items: [
                        [
                            {
                                label: 'Football',
                                items: [{ label: 'Kits' }, { label: 'Shoes' }, { label: 'Shorts' }, { label: 'Training' }]
                            }
                        ],
                        [
                            {
                                label: 'Running',
                                items: [{ label: 'Accessories' }, { label: 'Shoes' }, { label: 'T-Shirts' }, { label: 'Shorts' }]
                            }
                        ],
                        [
                            {
                                label: 'Swimming',
                                items: [{ label: 'Kickboard' }, { label: 'Nose Clip' }, { label: 'Swimsuits' }, { label: 'Paddles' }]
                            }
                        ],
                        [
                            {
                                label: 'Tennis',
                                items: [{ label: 'Balls' }, { label: 'Rackets' }, { label: 'Shoes' }, { label: 'Training' }]
                            }
                        ]
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MegaMenu :model="items" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Furniture',
        icon: 'pi pi-box',
        items: [
            [
                {
                    label: 'Living Room',
                    items: [{ label: 'Accessories' }, { label: 'Armchair' }, { label: 'Coffee Table' }, { label: 'Couch' }, { label: 'TV Stand' }]
                }
            ],
            [
                {
                    label: 'Kitchen',
                    items: [{ label: 'Bar stool' }, { label: 'Chair' }, { label: 'Table' }]
                },
                {
                    label: 'Bathroom',
                    items: [{ label: 'Accessories' }]
                }
            ],
            [
                {
                    label: 'Bedroom',
                    items: [{ label: 'Bed' }, { label: 'Chaise lounge' }, { label: 'Cupboard' }, { label: 'Dresser' }, { label: 'Wardrobe' }]
                }
            ],
            [
                {
                    label: 'Office',
                    items: [{ label: 'Bookcase' }, { label: 'Cabinet' }, { label: 'Chair' }, { label: 'Desk' }, { label: 'Executive Chair' }]
                }
            ]
        ]
    },
    {
        label: 'Electronics',
        icon: 'pi pi-mobile',
        items: [
            [
                {
                    label: 'Computer',
                    items: [{ label: 'Monitor' }, { label: 'Mouse' }, { label: 'Notebook' }, { label: 'Keyboard' }, { label: 'Printer' }, { label: 'Storage' }]
                }
            ],
            [
                {
                    label: 'Home Theater',
                    items: [{ label: 'Projector' }, { label: 'Speakers' }, { label: 'TVs' }]
                }
            ],
            [
                {
                    label: 'Gaming',
                    items: [{ label: 'Accessories' }, { label: 'Console' }, { label: 'PC' }, { label: 'Video Games' }]
                }
            ],
            [
                {
                    label: 'Appliances',
                    items: [{ label: 'Coffee Machine' }, { label: 'Fridge' }, { label: 'Oven' }, { label: 'Vaccum Cleaner' }, { label: 'Washing Machine' }]
                }
            ]
        ]
    },
    {
        label: 'Sports',
        icon: 'pi pi-clock',
        items: [
            [
                {
                    label: 'Football',
                    items: [{ label: 'Kits' }, { label: 'Shoes' }, { label: 'Shorts' }, { label: 'Training' }]
                }
            ],
            [
                {
                    label: 'Running',
                    items: [{ label: 'Accessories' }, { label: 'Shoes' }, { label: 'T-Shirts' }, { label: 'Shorts' }]
                }
            ],
            [
                {
                    label: 'Swimming',
                    items: [{ label: 'Kickboard' }, { label: 'Nose Clip' }, { label: 'Swimsuits' }, { label: 'Paddles' }]
                }
            ],
            [
                {
                    label: 'Tennis',
                    items: [{ label: 'Balls' }, { label: 'Rackets' }, { label: 'Shoes' }, { label: 'Training' }]
                }
            ]
        ]
    }
]);
<\/script>
`}}}},j={class:`card lg:px-20`};function M(e,i,s,l,f,ee){return d(),t(o,null,[c(h,u(a(e.$attrs)),{default:p(()=>[...i[0]||=[n(`p`,null,[r(`MegaMenu requires a collection of menuitems as its `),n(`i`,null,`model`),r(`.`)],-1)]]),_:1},16),n(`div`,j,[c(_,{model:f.items},null,8,[`model`])]),c(v,{code:f.code},null,8,[`code`])],64)}var N=l(A,[[`render`,M]]),P={data(){return{code:{basic:`
{
    label: 'Log out',
    icon: 'pi pi-signout',
    command: () => {
        // Callback to run
    }
}
`}}}};function F(e,i,s,l,f,ee){return d(),t(o,null,[c(h,u(a(e.$attrs)),{default:p(()=>[...i[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`command`),r(` property of a menuitem defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),c(v,{code:f.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=l(P,[[`render`,F]]),L={data(){return{code:{basic:`
import MegaMenu from '@wawjs/vue-prime/megamenu';
`}}}};function R(e,n,r,i,s,l){return d(),t(o,null,[c(h,u(a(e.$attrs)),null,16),c(v,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var z=l(L,[[`render`,R]]),B={data(){return{code:{basic:`
<MegaMenu :model="items">
    <template #item="{ item }">
        <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
            <a v-ripple :href="href" @click="navigate">
                <span :class="item.icon" />
                <span class="ml-2">{{ item.label }}</span>
            </a>
        </router-link>
        <a v-else v-ripple :href="item.url" :target="item.target">
            <span :class="item.icon" />
            <span class="ml-2">{{ item.label }}</span>
        </a>
    </template>
</MegaMenu>
`,options:`
<template>
    <div class="card">
        <MegaMenu :model="items">
            <template #item="{ item }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                </a>
            </template>
        </MegaMenu>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Navigation',
                    icon: 'pi pi-link',
                    items: [
                        [
                            {
                                label: 'Router',
                                items: [
                                    { label: 'Theming', route: '/theming/styled' },
                                    { label: 'Unstyled', route: '/theming/unstyled' }
                                ]
                            }
                        ],
                        [
                            {
                                label: 'Programmatic',
                                items: [
                                    {
                                        label: 'Installation',
                                        command: () => {
                                            this.$router.push('/introduction');
                                        }
                                    }
                                ]
                            }
                        ],
                        [
                            {
                                label: 'External',
                                items: [
                                    {
                                        label: 'Vue.js',
                                        url: 'https://vuejs.org/'
                                    },
                                    {
                                        label: 'Vite.js',
                                        url: 'https://vuejs.org/'
                                    }
                                ]
                            }
                        ]
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MegaMenu :model="items">
            <template #item="{ item }">
                <router-link v-if="item.route" v-slot="{ href, navigate }" :to="item.route" custom>
                    <a v-ripple :href="href" @click="navigate">
                        <span :class="item.icon" />
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
                <a v-else v-ripple :href="item.url" :target="item.target">
                    <span :class="item.icon" />
                    <span class="ml-2">{{ item.label }}</span>
                </a>
            </template>
        </MegaMenu>
    </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from 'vue-router';

const router = useRouter();

const items = ref([
    {
        label: 'Navigation',
        icon: 'pi pi-link',
        items: [
            [
                {
                    label: 'Router',
                    items: [
                        { label: 'Theming', route: '/theming/styled' },
                        { label: 'Unstyled', route: '/theming/unstyled' }
                    ]
                }
            ],
            [
                {
                    label: 'Programmatic',
                    items: [
                        {
                            label: 'Installation',
                            command: () => {
                                router.push('/introduction');
                            }
                        }
                    ]
                }
            ],
            [
                {
                    label: 'External',
                    items: [
                        {
                            label: 'Vue.js',
                            url: 'https://vuejs.org/'
                        },
                        {
                            label: 'Vite.js',
                            url: 'https://vuejs.org/'
                        }
                    ]
                }
            ]
        ]
    }
]);
<\/script>
`}}}};function V(e,r,i,s,l,f){return d(),t(o,null,[c(h,u(a(e.$attrs)),{default:p(()=>[...r[0]||=[n(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),c(v,{code:l.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var H=l(B,[[`render`,V]]),U={data(){return{items:[{label:`Company`,root:!0,items:[[{items:[{label:`Features`,icon:`pi pi-list`,subtext:`Subtext of item`},{label:`Customers`,icon:`pi pi-users`,subtext:`Subtext of item`},{label:`Case Studies`,icon:`pi pi-file`,subtext:`Subtext of item`}]}],[{items:[{label:`Solutions`,icon:`pi pi-shield`,subtext:`Subtext of item`},{label:`Faq`,icon:`pi pi-question`,subtext:`Subtext of item`},{label:`Library`,icon:`pi pi-search`,subtext:`Subtext of item`}]}],[{items:[{label:`Community`,icon:`pi pi-comments`,subtext:`Subtext of item`},{label:`Rewards`,icon:`pi pi-star`,subtext:`Subtext of item`},{label:`Investors`,icon:`pi pi-globe`,subtext:`Subtext of item`}]}],[{items:[{image:`https://primefaces.org/cdn/primevue/images/uikit/uikit-system.png`,label:`GET STARTED`,subtext:`Build spectacular apps in no time.`}]}]]},{label:`Resources`,root:!0},{label:`Contact`,root:!0}],code:{basic:`
<MegaMenu :model="items" class="p-4 bg-surface-0" style="border-radius: 3rem">
    <template #start>
        <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
            <path d="..." fill="var(--p-primary-color)" />
            <path d="..." fill="var(--p-text-color)" />
        </svg>
    </template>
    <template #item="{ item }">
        <a v-if="item.root" class="flex items-center cursor-pointer px-4 py-2 overflow-hidden relative font-semibold text-lg uppercase" style="border-radius: 2rem">
            <span>{{ item.label }}</span>
        </a>
        <a v-else-if="!item.image" class="flex items-center p-4 cursor-pointer mb-2 gap-3">
            <span class="inline-flex items-center justify-center rounded-full bg-primary text-primary-contrast w-12 h-12">
                <i :class="[item.icon, 'text-lg']"></i>
            </span>
            <span class="inline-flex flex-col gap-1">
                <span class="font-bold text-lg">{{ item.label }}</span>
                <span class="whitespace-nowrap">{{ item.subtext }}</span>
            </span>
        </a>
        <div v-else class="flex flex-col items-start gap-4 p-2">
            <img alt="megamenu-demo" :src="item.image" class="w-full" />
            <span>{{ item.subtext }}</span>
            <Button :label="item.label" variant="outlined" />
        </div>
    </template>
    <template #end>
        <Avatar image="/images/avatar/amyelsner.png" shape="circle" />
    </template>
</MegaMenu>
`,options:`
<template>
    <div class="card">
        <MegaMenu :model="items" class="p-4 bg-surface-0" style="border-radius: 3rem">
            <template #start>
                <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
                    <path
                        d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                        fill="var(--p-primary-color)"
                    />
                    <path
                        d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                        fill="var(--p-text-color)"
                    />
                </svg>
            </template>
            <template #item="{ item }">
                <a v-if="item.root" class="flex items-center cursor-pointer px-4 py-2 overflow-hidden relative font-semibold text-lg uppercase" style="border-radius: 2rem">
                    <span>{{ item.label }}</span>
                </a>
                <a v-else-if="!item.image" class="flex items-center p-4 cursor-pointer mb-2 gap-3">
                    <span class="inline-flex items-center justify-center rounded-full bg-primary text-primary-contrast w-12 h-12">
                        <i :class="[item.icon, 'text-lg']"></i>
                    </span>
                    <span class="inline-flex flex-col gap-1">
                        <span class="font-bold text-lg">{{ item.label }}</span>
                        <span class="whitespace-nowrap">{{ item.subtext }}</span>
                    </span>
                </a>
                <div v-else class="flex flex-col items-start gap-4 p-2">
                    <img alt="megamenu-demo" :src="item.image" class="w-full" />
                    <span>{{ item.subtext }}</span>
                    <Button :label="item.label" variant="outlined" />
                </div>
            </template>
            <template #end>
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            </template>
        </MegaMenu>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Company',
                    root: true,
                    items: [
                        [
                            {
                                items: [
                                    { label: 'Features', icon: 'pi pi-list', subtext: 'Subtext of item' },
                                    { label: 'Customers', icon: 'pi pi-users', subtext: 'Subtext of item' },
                                    { label: 'Case Studies', icon: 'pi pi-file', subtext: 'Subtext of item' }
                                ]
                            }
                        ],
                        [
                            {
                                items: [
                                    { label: 'Solutions', icon: 'pi pi-shield', subtext: 'Subtext of item' },
                                    { label: 'Faq', icon: 'pi pi-question', subtext: 'Subtext of item' },
                                    { label: 'Library', icon: 'pi pi-search', subtext: 'Subtext of item' }
                                ]
                            }
                        ],
                        [
                            {
                                items: [
                                    { label: 'Community', icon: 'pi pi-comments', subtext: 'Subtext of item' },
                                    { label: 'Rewards', icon: 'pi pi-star', subtext: 'Subtext of item' },
                                    { label: 'Investors', icon: 'pi pi-globe', subtext: 'Subtext of item' }
                                ]
                            }
                        ],
                        [
                            {
                                items: [{ image: 'https://primefaces.org/cdn/primevue/images/uikit/uikit-system.png', label: 'GET STARTED', subtext: 'Build spectacular apps in no time.' }]
                            }
                        ]
                    ]
                },
                {
                    label: 'Resources',
                    root: true
                },
                {
                    label: 'Contact',
                    root: true
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MegaMenu :model="items" class="p-4 bg-surface-0" style="border-radius: 3rem">
            <template #start>
                <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
                    <path
                        d="M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z"
                        fill="var(--p-primary-color)"
                    />
                    <path
                        d="M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z"
                        fill="var(--p-text-color)"
                    />
                </svg>
            </template>
            <template #item="{ item }">
                <a v-if="item.root" class="flex items-center cursor-pointer px-4 py-2 overflow-hidden relative font-semibold text-lg uppercase" style="border-radius: 2rem">
                    <span>{{ item.label }}</span>
                </a>
                <a v-else-if="!item.image" class="flex items-center p-4 cursor-pointer mb-2 gap-3">
                    <span class="inline-flex items-center justify-center rounded-full bg-primary text-primary-contrast w-12 h-12">
                        <i :class="[item.icon, 'text-lg']"></i>
                    </span>
                    <span class="inline-flex flex-col gap-1">
                        <span class="font-bold text-lg">{{ item.label }}</span>
                        <span class="whitespace-nowrap">{{ item.subtext }}</span>
                    </span>
                </a>
                <div v-else class="flex flex-col items-start gap-4 p-2">
                    <img alt="megamenu-demo" :src="item.image" class="w-full" />
                    <span>{{ item.subtext }}</span>
                    <Button :label="item.label" variant="outlined" />
                </div>
            </template>
            <template #end>
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            </template>
        </MegaMenu>
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Company',
        root: true,
        items: [
            [
                {
                    items: [
                        { label: 'Features', icon: 'pi pi-list', subtext: 'Subtext of item' },
                        { label: 'Customers', icon: 'pi pi-users', subtext: 'Subtext of item' },
                        { label: 'Case Studies', icon: 'pi pi-file', subtext: 'Subtext of item' }
                    ]
                }
            ],
            [
                {
                    items: [
                        { label: 'Solutions', icon: 'pi pi-shield', subtext: 'Subtext of item' },
                        { label: 'Faq', icon: 'pi pi-question', subtext: 'Subtext of item' },
                        { label: 'Library', icon: 'pi pi-search', subtext: 'Subtext of item' }
                    ]
                }
            ],
            [
                {
                    items: [
                        { label: 'Community', icon: 'pi pi-comments', subtext: 'Subtext of item' },
                        { label: 'Rewards', icon: 'pi pi-star', subtext: 'Subtext of item' },
                        { label: 'Investors', icon: 'pi pi-globe', subtext: 'Subtext of item' }
                    ]
                }
            ],
            [
                {
                    items: [{ image: 'https://primefaces.org/cdn/primevue/images/uikit/uikit-system.png', label: 'GET STARTED', subtext: 'Build spectacular apps in no time.' }]
                }
            ]
        ]
    },
    {
        label: 'Resources',
        root: true
    },
    {
        label: 'Contact',
        root: true
    }
]);
<\/script>
`}}}},W={class:`card`},te={key:0,class:`flex items-center cursor-pointer px-4 py-2 overflow-hidden relative font-semibold text-lg uppercase`,style:{"border-radius":`2rem`}},G={key:1,class:`flex items-center p-4 cursor-pointer mb-2 gap-3`},K={class:`inline-flex items-center justify-center rounded-full bg-primary text-primary-contrast w-12 h-12`},q={class:`inline-flex flex-col gap-1`},J={class:`font-bold text-lg`},Y={class:`whitespace-nowrap`},X={key:2,class:`flex flex-col items-start gap-4 p-2`},Z=[`src`];function Q(s,l,f,m,g,b){return d(),t(o,null,[c(h,u(a(s.$attrs)),{default:p(()=>[...l[0]||=[n(`p`,null,[r(` MegaMenu offers item customization with the `),n(`i`,null,`item`),r(` template that receives the menuitem instance from the model as a parameter. Additional slots named `),n(`i`,null,`start`),r(` and `),n(`i`,null,`end`),r(` are provided to embed content before or after the menu. `)],-1)]]),_:1},16),n(`div`,W,[c(_,{model:g.items,class:`p-4 bg-surface-0 dark:bg-surface-950`,style:{"border-radius":`3rem`}},{start:p(()=>[...l[1]||=[n(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,class:`h-8`},[n(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),n(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),item:p(({item:r})=>[r.root?(d(),t(`a`,te,[n(`span`,null,i(r.label),1)])):r.image?(d(),t(`div`,X,[n(`img`,{alt:`megamenu-demo`,src:r.image,class:`w-full`},null,8,Z),n(`span`,null,i(r.subtext),1),c(ee,{label:r.label,variant:`outlined`},null,8,[`label`])])):(d(),t(`a`,G,[n(`span`,K,[n(`i`,{class:e([r.icon,`text-lg`])},null,2)]),n(`span`,q,[n(`span`,J,i(r.label),1),n(`span`,Y,i(r.subtext),1)])]))]),end:p(()=>[c(y,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`})]),_:1},8,[`model`])]),c(v,{code:g.code},null,8,[`code`])],64)}var ne=l(U,[[`render`,Q]]),re={data(){return{items:[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}],[{label:`Bedroom`,items:[{label:`Bed`},{label:`Chaise lounge`},{label:`Cupboard`},{label:`Dresser`},{label:`Wardrobe`}]}],[{label:`Office`,items:[{label:`Bookcase`},{label:`Cabinet`},{label:`Chair`},{label:`Desk`},{label:`Executive Chair`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}],[{label:`Gaming`,items:[{label:`Accessories`},{label:`Console`},{label:`PC`},{label:`Video Games`}]}],[{label:`Appliances`,items:[{label:`Coffee Machine`},{label:`Fridge`},{label:`Oven`},{label:`Vaccum Cleaner`},{label:`Washing Machine`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}],[{label:`Swimming`,items:[{label:`Kickboard`},{label:`Nose Clip`},{label:`Swimsuits`},{label:`Paddles`}]}],[{label:`Tennis`,items:[{label:`Balls`},{label:`Rackets`},{label:`Shoes`},{label:`Training`}]}]]}],code:{basic:`
<MegaMenu :model="items" orientation="vertical" />
`,options:`
<template>
    <div class="card">
        <MegaMenu :model="items" orientation="vertical" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Furniture',
                    icon: 'pi pi-box',
                    items: [
                        [
                            {
                                label: 'Living Room',
                                items: [{ label: 'Accessories' }, { label: 'Armchair' }, { label: 'Coffee Table' }, { label: 'Couch' }, { label: 'TV Stand' }]
                            }
                        ],
                        [
                            {
                                label: 'Kitchen',
                                items: [{ label: 'Bar stool' }, { label: 'Chair' }, { label: 'Table' }]
                            },
                            {
                                label: 'Bathroom',
                                items: [{ label: 'Accessories' }]
                            }
                        ],
                        [
                            {
                                label: 'Bedroom',
                                items: [{ label: 'Bed' }, { label: 'Chaise lounge' }, { label: 'Cupboard' }, { label: 'Dresser' }, { label: 'Wardrobe' }]
                            }
                        ],
                        [
                            {
                                label: 'Office',
                                items: [{ label: 'Bookcase' }, { label: 'Cabinet' }, { label: 'Chair' }, { label: 'Desk' }, { label: 'Executive Chair' }]
                            }
                        ]
                    ]
                },
                {
                    label: 'Electronics',
                    icon: 'pi pi-mobile',
                    items: [
                        [
                            {
                                label: 'Computer',
                                items: [{ label: 'Monitor' }, { label: 'Mouse' }, { label: 'Notebook' }, { label: 'Keyboard' }, { label: 'Printer' }, { label: 'Storage' }]
                            }
                        ],
                        [
                            {
                                label: 'Home Theater',
                                items: [{ label: 'Projector' }, { label: 'Speakers' }, { label: 'TVs' }]
                            }
                        ],
                        [
                            {
                                label: 'Gaming',
                                items: [{ label: 'Accessories' }, { label: 'Console' }, { label: 'PC' }, { label: 'Video Games' }]
                            }
                        ],
                        [
                            {
                                label: 'Appliances',
                                items: [{ label: 'Coffee Machine' }, { label: 'Fridge' }, { label: 'Oven' }, { label: 'Vaccum Cleaner' }, { label: 'Washing Machine' }]
                            }
                        ]
                    ]
                },
                {
                    label: 'Sports',
                    icon: 'pi pi-clock',
                    items: [
                        [
                            {
                                label: 'Football',
                                items: [{ label: 'Kits' }, { label: 'Shoes' }, { label: 'Shorts' }, { label: 'Training' }]
                            }
                        ],
                        [
                            {
                                label: 'Running',
                                items: [{ label: 'Accessories' }, { label: 'Shoes' }, { label: 'T-Shirts' }, { label: 'Shorts' }]
                            }
                        ],
                        [
                            {
                                label: 'Swimming',
                                items: [{ label: 'Kickboard' }, { label: 'Nose Clip' }, { label: 'Swimsuits' }, { label: 'Paddles' }]
                            }
                        ],
                        [
                            {
                                label: 'Tennis',
                                items: [{ label: 'Balls' }, { label: 'Rackets' }, { label: 'Shoes' }, { label: 'Training' }]
                            }
                        ]
                    ]
                }
            ]
        };
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <MegaMenu :model="items" orientation="vertical" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Furniture',
        icon: 'pi pi-box',
        items: [
            [
                {
                    label: 'Living Room',
                    items: [{ label: 'Accessories' }, { label: 'Armchair' }, { label: 'Coffee Table' }, { label: 'Couch' }, { label: 'TV Stand' }]
                }
            ],
            [
                {
                    label: 'Kitchen',
                    items: [{ label: 'Bar stool' }, { label: 'Chair' }, { label: 'Table' }]
                },
                {
                    label: 'Bathroom',
                    items: [{ label: 'Accessories' }]
                }
            ],
            [
                {
                    label: 'Bedroom',
                    items: [{ label: 'Bed' }, { label: 'Chaise lounge' }, { label: 'Cupboard' }, { label: 'Dresser' }, { label: 'Wardrobe' }]
                }
            ],
            [
                {
                    label: 'Office',
                    items: [{ label: 'Bookcase' }, { label: 'Cabinet' }, { label: 'Chair' }, { label: 'Desk' }, { label: 'Executive Chair' }]
                }
            ]
        ]
    },
    {
        label: 'Electronics',
        icon: 'pi pi-mobile',
        items: [
            [
                {
                    label: 'Computer',
                    items: [{ label: 'Monitor' }, { label: 'Mouse' }, { label: 'Notebook' }, { label: 'Keyboard' }, { label: 'Printer' }, { label: 'Storage' }]
                }
            ],
            [
                {
                    label: 'Home Theater',
                    items: [{ label: 'Projector' }, { label: 'Speakers' }, { label: 'TVs' }]
                }
            ],
            [
                {
                    label: 'Gaming',
                    items: [{ label: 'Accessories' }, { label: 'Console' }, { label: 'PC' }, { label: 'Video Games' }]
                }
            ],
            [
                {
                    label: 'Appliances',
                    items: [{ label: 'Coffee Machine' }, { label: 'Fridge' }, { label: 'Oven' }, { label: 'Vaccum Cleaner' }, { label: 'Washing Machine' }]
                }
            ]
        ]
    },
    {
        label: 'Sports',
        icon: 'pi pi-clock',
        items: [
            [
                {
                    label: 'Football',
                    items: [{ label: 'Kits' }, { label: 'Shoes' }, { label: 'Shorts' }, { label: 'Training' }]
                }
            ],
            [
                {
                    label: 'Running',
                    items: [{ label: 'Accessories' }, { label: 'Shoes' }, { label: 'T-Shirts' }, { label: 'Shorts' }]
                }
            ],
            [
                {
                    label: 'Swimming',
                    items: [{ label: 'Kickboard' }, { label: 'Nose Clip' }, { label: 'Swimsuits' }, { label: 'Paddles' }]
                }
            ],
            [
                {
                    label: 'Tennis',
                    items: [{ label: 'Balls' }, { label: 'Rackets' }, { label: 'Shoes' }, { label: 'Training' }]
                }
            ]
        ]
    }
]);
<\/script>
`}}}},ie={class:`card`};function ae(e,i,s,l,f,ee){return d(),t(o,null,[c(h,u(a(e.$attrs)),{default:p(()=>[...i[0]||=[n(`p`,null,[r(`Layout of the MegaMenu is configured with the `),n(`i`,null,`orientation`),r(` property that accepts `),n(`i`,null,`horizontal`),r(` and `),n(`i`,null,`vertical`),r(` as options.`)],-1)]]),_:1},16),n(`div`,ie,[c(_,{model:f.items,orientation:`vertical`},null,8,[`model`])]),c(v,{code:f.code},null,8,[`code`])],64)}var oe=l(re,[[`render`,ae]]),se={data(){return{items:[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}]]}],docs:[{data:w(`MegaMenu`),key:`MegaMenu`}]}}};function ce(e,t,n,r,i,a){return d(),s(T,{docs:i.docs},{default:p(()=>[c(_,{model:i.items},null,8,[`model`])]),_:1},8,[`docs`])}var le=l(se,[[`render`,ce]]),ue={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:le},{id:`pt.doc.megamenu`,label:`MegaMenu PT Options`,component:b,data:w(`MegaMenu`)}]}}},de={class:`doc-main`};function fe(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,de,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`MegaMenu Pass Through`)],-1),c(m,{docs:s.docs},null,8,[`docs`])]),c(g,{docs:s.docs},null,8,[`docs`])],64)}var pe=l(ue,[[`render`,fe]]),$={};function me(e,t){return d(),s(h,u(a(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var he=l($,[[`render`,me]]),ge={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:S(`MegaMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:C(`MegaMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:E,data:`megamenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:he}]}]}}},_e={class:`doc-main`};function ve(e,r,i,a,s,l){return d(),t(o,null,[n(`div`,_e,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`MegaMenu Theming`)],-1),c(m,{docs:s.docs},null,8,[`docs`])]),c(g,{docs:s.docs},null,8,[`docs`])],64)}var ye=l(ge,[[`render`,ve]]),be={data(){return{docs:[{id:`import`,label:`Import`,component:z},{id:`basic`,label:`Basic`,component:N},{id:`Vertical`,label:`Vertical`,component:oe},{id:`template`,label:`Template`,component:ne},{id:`command`,label:`Command`,component:I},{id:`router`,label:`Router`,component:H},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:pe,themingDoc:ye}}};function xe(e,t,n,r,i,a){return d(),s(x,{title:`Vue MegaMenu Component`,header:`MegaMenu`,description:`MegaMenu is a navigation component that displays submenus and content in columns.`,componentDocs:i.docs,apiDocs:[`MegaMenu`,`MenuItem`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Se=l(be,[[`render`,xe]]);export{Se as default};