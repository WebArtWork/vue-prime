import{Ft as e,Mt as t,Nt as n,Q as r,R as i,d as a,k as o,p as s,r as c,u as l,v as u,w as d,y as f}from"./C0jfPRRZ.js";import{t as p}from"./DIQzvK5r.js";import{t as m}from"./qUDnYZIA.js";import{t as h}from"./BDNMzG2s.js";import{t as g}from"#entry";import{n as _,r as v,t as y}from"./YJ0vMrr-.js";import{n as b,t as x}from"./UnDkH7mC.js";import{t as S}from"./DL-XYGXz.js";import{n as C,r as w,t as T}from"./Dnb0vtka.js";import{t as E}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";var D={};function O(e,t){let n=v;return i(),a(n,o({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:r(()=>[...t[0]||=[l(`h3`,null,`Screen Reader`,-1),l(`p`,null,[u(` MegaMenu component uses the `),l(`i`,null,`menubar`),u(` role along with `),l(`i`,null,`aria-orientation`),u(` and the value to describe the component can either be provided with `),l(`i`,null,`aria-labelledby`),u(` or `),l(`i`,null,`aria-label`),u(` props. Each list item has a `),l(`i`,null,`menuitem`),u(` role with `),l(`i`,null,`aria-label`),u(` referring to the label of the item and `),l(`i`,null,`aria-disabled`),u(` defined if the item is disabled. A submenu within a MegaMenu uses the `),l(`i`,null,`menu`),u(` role with an `),l(`i`,null,`aria-labelledby`),u(` defined as the id of the submenu root menuitem label. In addition, root menuitems that open a submenu have `),l(`i`,null,`aria-haspopup`),u(` and `),l(`i`,null,`aria-expanded`),u(` to define the relation between the item and the submenu. `)],-1),l(`h3`,null,`Keyboard Support`,-1),l(`div`,{class:`doc-tablewrapper`},[l(`table`,{class:`doc-table`},[l(`thead`,null,[l(`tr`,null,[l(`th`,null,`Key`),l(`th`,null,`Function`)])]),l(`tbody`,null,[l(`tr`,null,[l(`td`,null,[l(`i`,null,`tab`)]),l(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`shift`),u(` + `),l(`i`,null,`tab`)]),l(`td`,null,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`enter`)]),l(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`space`)]),l(`td`,null,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`escape`)]),l(`td`,null,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`down arrow`)]),l(`td`,null,`If focus is on a root element, open a submenu and moves focus to the first element in the submenu otherwise moves focus to the next menuitem within the submenu.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`up arrow`)]),l(`td`,null,`If focus is on a root element, opens a submenu and moves focus to the last element in the submenu otherwise moves focus to the previous menuitem within the submenu.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`alt`),u(` + `),l(`i`,null,`up arrow`)]),l(`td`,null,`If focus is inside a popup menu, moves focus to the first element in the submenu otherwise closes the submenu and moves focus to the root item of the closed submenu in horizontal mode.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`right arrow`)]),l(`td`,null,`If focus is on a root element, moves focus to the next menuitem. If the focus in inside a submenu, moves focus to the first menuitem of the next menu group.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`left arrow`)]),l(`td`,null,`If focus is on a root element, moves focus to the previous menuitem. If the focus in inside a submenu, moves focus to the first menuitem of the previous menu group.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`home`)]),l(`td`,null,`Moves focus to the first menuitem within the submenu.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`end`)]),l(`td`,null,`Moves focus to the last menuitem within the submenu.`)]),l(`tr`,null,[l(`td`,null,[l(`i`,null,`any printable character`)]),l(`td`,null,`Moves focus to the menuitem whose label starts with the characters being typed.`)])])])],-1)]]),_:1},16)}var k=h(D,[[`render`,O]]),A={data(){return{items:[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}],[{label:`Bedroom`,items:[{label:`Bed`},{label:`Chaise lounge`},{label:`Cupboard`},{label:`Dresser`},{label:`Wardrobe`}]}],[{label:`Office`,items:[{label:`Bookcase`},{label:`Cabinet`},{label:`Chair`},{label:`Desk`},{label:`Executive Chair`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}],[{label:`Gaming`,items:[{label:`Accessories`},{label:`Console`},{label:`PC`},{label:`Video Games`}]}],[{label:`Appliances`,items:[{label:`Coffee Machine`},{label:`Fridge`},{label:`Oven`},{label:`Vaccum Cleaner`},{label:`Washing Machine`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}],[{label:`Swimming`,items:[{label:`Kickboard`},{label:`Nose Clip`},{label:`Swimsuits`},{label:`Paddles`}]}],[{label:`Tennis`,items:[{label:`Balls`},{label:`Rackets`},{label:`Shoes`},{label:`Training`}]}]]}],code:{basic:`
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
`}}}},j={class:`card lg:px-20`};function M(e,t,a,o,p,h){let g=v,_=m,y=S;return i(),s(c,null,[f(g,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`MegaMenu requires a collection of menuitems as its `),l(`i`,null,`model`),u(`.`)],-1)]]),_:1},16),l(`div`,j,[f(_,{model:p.items},null,8,[`model`])]),f(y,{code:p.code},null,8,[`code`])],64)}var N=h(A,[[`render`,M]]),P={data(){return{code:{basic:`
{
    label: 'Log out',
    icon: 'pi pi-signout',
    command: () => {
        // Callback to run
    }
}
`}}}};function F(e,t,a,o,p,m){let h=v,g=S;return i(),s(c,null,[f(h,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`The `),l(`i`,null,`command`),u(` property of a menuitem defines the callback to run when an item is activated by click or a key event.`)],-1)]]),_:1},16),f(g,{code:p.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=h(P,[[`render`,F]]),L={data(){return{code:{basic:`
import MegaMenu from '@wawjs/vue-prime/megamenu';
`}}}};function R(e,t,r,a,o,l){let u=v,p=S;return i(),s(c,null,[f(u,n(d(e.$attrs)),null,16),f(p,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var z=h(L,[[`render`,R]]),B={data(){return{code:{basic:`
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
`}}}};function V(e,t,a,o,u,p){let m=v,h=S;return i(),s(c,null,[f(m,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,`Items with navigation are defined with templating to be able to use a router link component, an external link or programmatic navigation.`,-1)]]),_:1},16),f(h,{code:u.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var H=h(B,[[`render`,V]]),U={data(){return{items:[{label:`Company`,root:!0,items:[[{items:[{label:`Features`,icon:`pi pi-list`,subtext:`Subtext of item`},{label:`Customers`,icon:`pi pi-users`,subtext:`Subtext of item`},{label:`Case Studies`,icon:`pi pi-file`,subtext:`Subtext of item`}]}],[{items:[{label:`Solutions`,icon:`pi pi-shield`,subtext:`Subtext of item`},{label:`Faq`,icon:`pi pi-question`,subtext:`Subtext of item`},{label:`Library`,icon:`pi pi-search`,subtext:`Subtext of item`}]}],[{items:[{label:`Community`,icon:`pi pi-comments`,subtext:`Subtext of item`},{label:`Rewards`,icon:`pi pi-star`,subtext:`Subtext of item`},{label:`Investors`,icon:`pi pi-globe`,subtext:`Subtext of item`}]}],[{items:[{image:`https://primefaces.org/cdn/primevue/images/uikit/uikit-system.png`,label:`GET STARTED`,subtext:`Build spectacular apps in no time.`}]}]]},{label:`Resources`,root:!0},{label:`Contact`,root:!0}],code:{basic:`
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
`}}}},W={class:`card`},G={key:0,class:`flex items-center cursor-pointer px-4 py-2 overflow-hidden relative font-semibold text-lg uppercase`,style:{"border-radius":`2rem`}},K={key:1,class:`flex items-center p-4 cursor-pointer mb-2 gap-3`},q={class:`inline-flex items-center justify-center rounded-full bg-primary text-primary-contrast w-12 h-12`},J={class:`inline-flex flex-col gap-1`},Y={class:`font-bold text-lg`},X={class:`whitespace-nowrap`},te={key:2,class:`flex flex-col items-start gap-4 p-2`},Z=[`src`];function Q(a,o,h,_,y,b){let x=v,C=g,w=p,T=m,E=S;return i(),s(c,null,[f(x,n(d(a.$attrs)),{default:r(()=>[...o[0]||=[l(`p`,null,[u(` MegaMenu offers item customization with the `),l(`i`,null,`item`),u(` template that receives the menuitem instance from the model as a parameter. Additional slots named `),l(`i`,null,`start`),u(` and `),l(`i`,null,`end`),u(` are provided to embed content before or after the menu. `)],-1)]]),_:1},16),l(`div`,W,[f(T,{model:y.items,class:`p-4 bg-surface-0 dark:bg-surface-950`,style:{"border-radius":`3rem`}},{start:r(()=>[...o[1]||=[l(`svg`,{width:`35`,height:`40`,viewBox:`0 0 35 40`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,class:`h-8`},[l(`path`,{d:`M25.87 18.05L23.16 17.45L25.27 20.46V29.78L32.49 23.76V13.53L29.18 14.73L25.87 18.04V18.05ZM25.27 35.49L29.18 31.58V27.67L25.27 30.98V35.49ZM20.16 17.14H20.03H20.17H20.16ZM30.1 5.19L34.89 4.81L33.08 12.33L24.1 15.67L30.08 5.2L30.1 5.19ZM5.72 14.74L2.41 13.54V23.77L9.63 29.79V20.47L11.74 17.46L9.03 18.06L5.72 14.75V14.74ZM9.63 30.98L5.72 27.67V31.58L9.63 35.49V30.98ZM4.8 5.2L10.78 15.67L1.81 12.33L0 4.81L4.79 5.19L4.8 5.2ZM24.37 21.05V34.59L22.56 37.29L20.46 39.4H14.44L12.34 37.29L10.53 34.59V21.05L12.42 18.23L17.45 26.8L22.48 18.23L24.37 21.05ZM22.85 0L22.57 0.69L17.45 13.08L12.33 0.69L12.05 0H22.85Z`,fill:`var(--p-primary-color)`}),l(`path`,{d:`M30.69 4.21L24.37 4.81L22.57 0.69L22.86 0H26.48L30.69 4.21ZM23.75 5.67L22.66 3.08L18.05 14.24V17.14H19.7H20.03H20.16H20.2L24.1 15.7L30.11 5.19L23.75 5.67ZM4.21002 4.21L10.53 4.81L12.33 0.69L12.05 0H8.43002L4.22002 4.21H4.21002ZM21.9 17.4L20.6 18.2H14.3L13 17.4L12.4 18.2L12.42 18.23L17.45 26.8L22.48 18.23L22.5 18.2L21.9 17.4ZM4.79002 5.19L10.8 15.7L14.7 17.14H14.74H15.2H16.85V14.24L12.24 3.09L11.15 5.68L4.79002 5.2V5.19Z`,fill:`var(--p-text-color)`})],-1)]]),item:r(({item:n})=>[n.root?(i(),s(`a`,G,[l(`span`,null,e(n.label),1)])):n.image?(i(),s(`div`,te,[l(`img`,{alt:`megamenu-demo`,src:n.image,class:`w-full`},null,8,Z),l(`span`,null,e(n.subtext),1),f(C,{label:n.label,variant:`outlined`},null,8,[`label`])])):(i(),s(`a`,K,[l(`span`,q,[l(`i`,{class:t([n.icon,`text-lg`])},null,2)]),l(`span`,J,[l(`span`,Y,e(n.label),1),l(`span`,X,e(n.subtext),1)])]))]),end:r(()=>[f(w,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`})]),_:1},8,[`model`])]),f(E,{code:y.code},null,8,[`code`])],64)}var ne=h(U,[[`render`,Q]]),re={data(){return{items:[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}],[{label:`Bedroom`,items:[{label:`Bed`},{label:`Chaise lounge`},{label:`Cupboard`},{label:`Dresser`},{label:`Wardrobe`}]}],[{label:`Office`,items:[{label:`Bookcase`},{label:`Cabinet`},{label:`Chair`},{label:`Desk`},{label:`Executive Chair`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}],[{label:`Gaming`,items:[{label:`Accessories`},{label:`Console`},{label:`PC`},{label:`Video Games`}]}],[{label:`Appliances`,items:[{label:`Coffee Machine`},{label:`Fridge`},{label:`Oven`},{label:`Vaccum Cleaner`},{label:`Washing Machine`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}],[{label:`Swimming`,items:[{label:`Kickboard`},{label:`Nose Clip`},{label:`Swimsuits`},{label:`Paddles`}]}],[{label:`Tennis`,items:[{label:`Balls`},{label:`Rackets`},{label:`Shoes`},{label:`Training`}]}]]}],code:{basic:`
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
`}}}},ie={class:`card`};function ae(e,t,a,o,p,h){let g=v,_=m,y=S;return i(),s(c,null,[f(g,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(`Layout of the MegaMenu is configured with the `),l(`i`,null,`orientation`),u(` property that accepts `),l(`i`,null,`horizontal`),u(` and `),l(`i`,null,`vertical`),u(` as options.`)],-1)]]),_:1},16),l(`div`,ie,[f(_,{model:p.items,orientation:`vertical`},null,8,[`model`])]),f(y,{code:p.code},null,8,[`code`])],64)}var oe=h(re,[[`render`,ae]]),se={data(){return{items:[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}]]}],docs:[{data:T(`MegaMenu`),key:`MegaMenu`}]}}};function ce(e,t,n,o,s,c){let l=m,u=E;return i(),a(u,{docs:s.docs},{default:r(()=>[f(l,{model:s.items},null,8,[`model`])]),_:1},8,[`docs`])}var le=h(se,[[`render`,ce]]),ue={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:le},{id:`pt.doc.megamenu`,label:`MegaMenu PT Options`,component:b,data:T(`MegaMenu`)}]}}},de={class:`doc-main`};function fe(e,t,n,r,a,o){let u=_,d=y;return i(),s(c,null,[l(`div`,de,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`MegaMenu Pass Through`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var pe=h(ue,[[`render`,fe]]),$={};function me(e,t){let o=v;return i(),a(o,n(d(e.$attrs)),{default:r(()=>[...t[0]||=[l(`p`,null,[u(` Visit `),l(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),u(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var he=h($,[[`render`,me]]),ge={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:b,data:C(`MegaMenu`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:b,data:w(`MegaMenu`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`megamenu`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:he}]}]}}},_e={class:`doc-main`};function ve(e,t,n,r,a,o){let u=_,d=y;return i(),s(c,null,[l(`div`,_e,[t[0]||=l(`div`,{class:`doc-intro`},[l(`h1`,null,`MegaMenu Theming`)],-1),f(u,{docs:a.docs},null,8,[`docs`])]),f(d,{docs:a.docs},null,8,[`docs`])],64)}var ye=h(ge,[[`render`,ve]]),be={data(){return{docs:[{id:`import`,label:`Import`,component:z},{id:`basic`,label:`Basic`,component:N},{id:`Vertical`,label:`Vertical`,component:oe},{id:`template`,label:`Template`,component:ne},{id:`command`,label:`Command`,component:I},{id:`router`,label:`Router`,component:H},{id:`accessibility`,label:`Accessibility`,component:k}],ptComponent:pe,themingDoc:ye}}};function xe(e,t,n,r,o,s){let c=x;return i(),a(c,{title:`Vue MegaMenu Component`,header:`MegaMenu`,description:`MegaMenu is a navigation component that displays submenus and content in columns.`,componentDocs:o.docs,apiDocs:[`MegaMenu`,`MenuItem`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Se=h(be,[[`render`,xe]]);export{Se as default};