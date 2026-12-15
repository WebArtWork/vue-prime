//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Nr as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,br as l,dr as u,jr as d,lr as f,nr as p,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./CGZUWGkM.js";import{t as y}from"./Cp0h2QEr.js";import{t as b}from"./CtpUFvDT.js";import{i as x,t as ee}from"./DMW_Ulw3.js";import{t as S}from"./CYgk8lN5.js";import{t as C}from"./DG3F1mCm.js";import{t as w}from"./BsH7fjJl.js";import{t as T}from"./B8NSOK2_.js";import{t as E}from"./bitDXH-o.js";import{t as D}from"./BrXFxHz3.js";import{t as O}from"./DOkw7HVA.js";import{t as k}from"./YmMM6kjk.js";import{r as A,t as j}from"./CX0eGGVu.js";import{n as M,r as N,t as P}from"./BVho7Rb6.js";import{t as F}from"./DPxNq1LU.js";import{t as I}from"./D16u7m1l.js";var L={};function R(e,r){return f(),o(g,p({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:m(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Dock component uses the `),t(`i`,null,`menu`),n(` role with the `),t(`i`,null,`aria-orientation`),n(` and the value to describe the menu can either be provided with `),t(`i`,null,`aria-labelledby`),n(` or `),t(`i`,null,`aria-label`),n(` props. Each list item has a `),t(`i`,null,`menuitem`),n(` role with `),t(`i`,null,`aria-label`),n(` referring to the label of the item and `),t(`i`,null,`aria-disabled`),n(` defined if the item is disabled. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus to the first menuitem.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Activates the focused menuitem.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`space`)]),t(`td`,null,`Activates the focused menuitem.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`down arrow`)]),t(`td`,null,`Moves focus to the next menuitem in vertical layout.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`up arrow`)]),t(`td`,null,`Moves focus to the previous menuitem in vertical layout.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`right arrow`)]),t(`td`,null,`Moves focus to the next menuitem in horizontal layout.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`left arrow`)]),t(`td`,null,`Moves focus to the previous menuitem in horizontal layout.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`home`)]),t(`td`,null,`Moves focus to the first menuitem.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`end`)]),t(`td`,null,`Moves focus to the last menuitem.`)])])])],-1)]]),_:1},16)}var z=c(L,[[`render`,R]]),B={data(){return{displayFinder:!1,displayTerminal:!1,displayPhotos:!1,images:null,nodes:null,items:[{label:`Finder`,icon:`https://primefaces.org/cdn/primevue/images/dock/finder.svg`,command:()=>{this.displayFinder=!0}},{label:`Terminal`,icon:`https://primefaces.org/cdn/primevue/images/dock/terminal.svg`,command:()=>{this.displayTerminal=!0}},{label:`App Store`,icon:`https://primefaces.org/cdn/primevue/images/dock/appstore.svg`,url:`https://www.apple.com/app-store/`},{label:`Safari`,icon:`https://primefaces.org/cdn/primevue/images/dock/safari.svg`,command:()=>{this.$toast.add({severity:`warn`,summary:`Safari has stopped working`,group:`tc`,life:3e3})}},{label:`Photos`,icon:`https://primefaces.org/cdn/primevue/images/dock/photos.svg`,command:()=>{this.displayPhotos=!0}},{label:`GitHub`,icon:`https://primefaces.org/cdn/primevue/images/dock/github.svg`,url:`https://github.com/WebArtWork/vue-prime`},{label:`Trash`,icon:`https://primefaces.org/cdn/primevue/images/dock/trash.png`,command:()=>{this.$toast.add({severity:`info`,summary:`Trash is empty`,life:3e3})}}],menubarItems:[{label:`Finder`,class:`menubar-root`},{label:`File`,items:[{label:`New`,icon:`pi pi-fw pi-plus`,items:[{label:`Bookmark`,icon:`pi pi-fw pi-bookmark`},{label:`Video`,icon:`pi pi-fw pi-video`}]},{label:`Delete`,icon:`pi pi-fw pi-trash`},{separator:!0},{label:`Export`,icon:`pi pi-fw pi-external-link`}]},{label:`Edit`,items:[{label:`Left`,icon:`pi pi-fw pi-align-left`},{label:`Right`,icon:`pi pi-fw pi-align-right`},{label:`Center`,icon:`pi pi-fw pi-align-center`},{label:`Justify`,icon:`pi pi-fw pi-align-justify`}]},{label:`Users`,items:[{label:`New`,icon:`pi pi-fw pi-user-plus`},{label:`Delete`,icon:`pi pi-fw pi-user-minus`},{label:`Search`,icon:`pi pi-fw pi-users`,items:[{label:`Filter`,icon:`pi pi-fw pi-filter`,items:[{label:`Print`,icon:`pi pi-fw pi-print`}]},{icon:`pi pi-fw pi-bars`,label:`List`}]}]},{label:`Events`,items:[{label:`Edit`,icon:`pi pi-fw pi-pencil`,items:[{label:`Save`,icon:`pi pi-fw pi-calendar-plus`},{label:`Delete`,icon:`pi pi-fw pi-calendar-minus`}]},{label:`Archive`,icon:`pi pi-fw pi-calendar-times`,items:[{label:`Remove`,icon:`pi pi-fw pi-calendar-minus`}]}]},{label:`Quit`}],responsiveOptions:[{breakpoint:`1024px`,numVisible:3},{breakpoint:`768px`,numVisible:2},{breakpoint:`560px`,numVisible:1}],code:{basic:`
<Dock :model="items">
    <template #item="{ item }">
        <a v-tooltip.top="item.label" href="#" class="p-dock-item-link" @click="onDockItemClick($event, item)">
            <img :alt="item.label" :src="item.icon" style="width: 100%" />
        </a>
    </template>
</Dock>
`,options:`
<template>
    <div class="card dock-demo">
        <Toast position="top-center" group="tc" />
        <Menubar :model="menubarItems">
            <template #start>
                <i class="pi pi-apple px-2"></i>
            </template>
            <template #end>
                <i class="pi pi-video px-2" />
                <i class="pi pi-wifi px-2" />
                <i class="pi pi-volume-up px-2" />
                <span class="px-2">Fri 13:07</span>
                <i class="pi pi-search px-2" />
                <i class="pi pi-bars px-2" />
            </template>
        </Menubar>

        <div class="dock-window dock-advanced">
            <Dock :model="items">
                <template #item="{ item }">
                    <a v-tooltip.top="item.label" href="#" class="p-dock-item-link" @click="onDockItemClick($event, item)">
                        <img :alt="item.label" :src="item.icon" style="width: 100%" />
                    </a>
                </template>
            </Dock>

            <Dialog v-model:visible="displayTerminal" header="Terminal" :breakpoints="{ '960px': '50vw' }" :style="{ width: '40vw' }" :maximizable="true">
                <Terminal welcomeMessage="Welcome to PrimeVue(cmd: 'date', 'greet {0}' and 'random')" prompt="primevue $" />
            </Dialog>

            <Dialog v-model:visible="displayFinder" header="Finder" :breakpoints="{ '960px': '50vw' }" :style="{ width: '40vw' }" :maximizable="true">
                <Tree :value="nodes" />
            </Dialog>

            <Galleria v-model:visible="displayPhotos" :value="images" :responsiveOptions="responsiveOptions" :numVisible="2" containerStyle="width: 400px" :circular="true" :fullScreen="true" :showThumbnails="false" :showItemNavigators="true">
                <template #item="slotProps">
                    <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
                </template>
            </Galleria>
        </div>
    </div>
</template>

<script>
import TerminalService from '@wawjs/vue-prime/terminalservice';
import { NodeService } from '@/service/NodeService';
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            displayFinder: false,
            displayTerminal: false,
            displayPhotos: false,
            images: null,
            nodes: null,
            items: [
                {
                    label: 'Finder',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/finder.svg',
                    command: () => {
                        this.displayFinder = true;
                    }
                },
                {
                    label: 'Terminal',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/terminal.svg',
                    command: () => {
                        this.displayTerminal = true;
                    }
                },
                {
                    label: 'App Store',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/appstore.svg',
                    url: 'https://www.apple.com/app-store/'
                },
                {
                    label: 'Safari',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/safari.svg',
                    command: () => {
                        this.$toast.add({ severity: 'warn', summary: 'Safari has stopped working', group: 'tc', life: 3000 });
                    }
                },
                {
                    label: 'Photos',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/photos.svg',
                    command: () => {
                        this.displayPhotos = true;
                    }
                },
                {
                    label: 'GitHub',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/github.svg',
                    url: 'https://github.com/WebArtWork/vue-prime'
                },
                {
                    label: 'Trash',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/trash.png',
                    command: () => {
                        this.$toast.add({ severity: 'info', summary: 'Trash is empty', life: 3000 });
                    }
                }
            ],
            menubarItems: [
                {
                    label: 'Finder',
                    class: 'menubar-root'
                },
                {
                    label: 'File',
                    items: [
                        {
                            label: 'New',
                            icon: 'pi pi-fw pi-plus',
                            items: [
                                {
                                    label: 'Bookmark',
                                    icon: 'pi pi-fw pi-bookmark'
                                },
                                {
                                    label: 'Video',
                                    icon: 'pi pi-fw pi-video'
                                }
                            ]
                        },
                        {
                            label: 'Delete',
                            icon: 'pi pi-fw pi-trash'
                        },
                        {
                            separator: true
                        },
                        {
                            label: 'Export',
                            icon: 'pi pi-fw pi-external-link'
                        }
                    ]
                },
                {
                    label: 'Edit',
                    items: [
                        {
                            label: 'Left',
                            icon: 'pi pi-fw pi-align-left'
                        },
                        {
                            label: 'Right',
                            icon: 'pi pi-fw pi-align-right'
                        },
                        {
                            label: 'Center',
                            icon: 'pi pi-fw pi-align-center'
                        },
                        {
                            label: 'Justify',
                            icon: 'pi pi-fw pi-align-justify'
                        }
                    ]
                },
                {
                    label: 'Users',
                    items: [
                        {
                            label: 'New',
                            icon: 'pi pi-fw pi-user-plus'
                        },
                        {
                            label: 'Delete',
                            icon: 'pi pi-fw pi-user-minus'
                        },
                        {
                            label: 'Search',
                            icon: 'pi pi-fw pi-users',
                            items: [
                                {
                                    label: 'Filter',
                                    icon: 'pi pi-fw pi-filter',
                                    items: [
                                        {
                                            label: 'Print',
                                            icon: 'pi pi-fw pi-print'
                                        }
                                    ]
                                },
                                {
                                    icon: 'pi pi-fw pi-bars',
                                    label: 'List'
                                }
                            ]
                        }
                    ]
                },
                {
                    label: 'Events',
                    items: [
                        {
                            label: 'Edit',
                            icon: 'pi pi-fw pi-pencil',
                            items: [
                                {
                                    label: 'Save',
                                    icon: 'pi pi-fw pi-calendar-plus'
                                },
                                {
                                    label: 'Delete',
                                    icon: 'pi pi-fw pi-calendar-minus'
                                }
                            ]
                        },
                        {
                            label: 'Archive',
                            icon: 'pi pi-fw pi-calendar-times',
                            items: [
                                {
                                    label: 'Remove',
                                    icon: 'pi pi-fw pi-calendar-minus'
                                }
                            ]
                        }
                    ]
                },
                {
                    label: 'Quit'
                }
            ],
            responsiveOptions: [
                {
                    breakpoint: '1024px',
                    numVisible: 3
                },
                {
                    breakpoint: '768px',
                    numVisible: 2
                },
                {
                    breakpoint: '560px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
        NodeService.getTreeNodes().then((data) => (this.nodes = data));
        TerminalService.on('command', this.commandHandler);
    },
    beforeUnmount() {
        TerminalService.off('command', this.commandHandler);
    },
    methods: {
        onDockItemClick(event, item) {
            if (item.command) {
                item.command();
            }

            event.preventDefault();
        },
        commandHandler(text) {
            let response;
            let argsIndex = text.indexOf(' ');
            let command = argsIndex !== -1 ? text.substring(0, argsIndex) : text;

            switch (command) {
                case 'date':
                    response = 'Today is ' + new Date().toDateString();
                    break;

                case 'greet':
                    response = 'Hola ' + text.substring(argsIndex + 1);
                    break;

                case 'random':
                    response = Math.floor(Math.random() * 100);
                    break;

                default:
                    response = 'Unknown command: ' + command;
            }

            TerminalService.emit('response', response);
        }
    }
};
<\/script>

<style scoped>
.dock-demo > .dock-window {
    width: 100%;
    height: 450px;
    position: relative;
    background-image: url("https://primefaces.org/cdn/primevue/images/dock/window.jpg");
    background-repeat: no-repeat;
    background-size: cover;
}

.dock-demo .p-menubar {
    padding: 0;
    border-radius: 0;
}
</style>
`,composition:`
<template>
    <div>
        <div class="card dock-demo">
            <Toast position="top-center" group="tc" />

            <Menubar :model="menubarItems">
                <template #start>
                    <i class="pi pi-apple px-2"></i>
                </template>
                <template #end>
                    <i class="pi pi-video px-2" />
                    <i class="pi pi-wifi px-2" />
                    <i class="pi pi-volume-up px-2" />
                    <span class="px-2">Fri 13:07</span>
                    <i class="pi pi-search px-2" />
                    <i class="pi pi-bars px-2" />
                </template>
            </Menubar>

            <div class="dock-window dock-advanced">
                <Dock :model="items">
                    <template #item="{ item }">
                        <a v-tooltip.top="item.label" href="#" class="p-dock-item-link" @click="onDockItemClick($event, item)">
                            <img :alt="item.label" :src="item.icon" style="width: 100%" />
                        </a>
                    </template>
                </Dock>

                <Dialog v-model:visible="displayTerminal" header="Terminal" :breakpoints="{ '960px': '50vw' }" :style="{ width: '40vw' }" :maximizable="true">
                    <Terminal welcomeMessage="Welcome to PrimeVue(cmd: 'date', 'greet {0}' and 'random')" prompt="primevue $" />
                </Dialog>

                <Dialog v-model:visible="displayFinder" header="Finder" :breakpoints="{ '960px': '50vw' }" :style="{ width: '40vw' }" :maximizable="true">
                    <Tree :value="nodes" />
                </Dialog>

                <Galleria v-model:visible="displayPhotos" :value="images" :responsiveOptions="responsiveOptions" :numVisible="2" containerStyle="width: 400px" :circular="true" :fullScreen="true" :showThumbnails="false" :showItemNavigators="true">
                    <template #item="slotProps">
                        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
                    </template>
                </Galleria>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useToast } from '@wawjs/vue-prime/usetoast';
import TerminalService from '@wawjs/vue-prime/terminalservice';
import { NodeService } from '@/service/NodeService';
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then(data => images.value = data);
    NodeService.getTreeNodes().then(data => nodes.value = data);
    TerminalService.on('command', commandHandler);
})

onBeforeUnmount(() => {
    TerminalService.off('command', commandHandler);
})

const displayFinder = ref(false);
const displayTerminal = ref(false);
const displayPhotos = ref(false);
const images = ref();
const nodes = ref();
const toast = useToast();
const items = ref([
    {
        label: 'Finder',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/finder.svg',
        command: () => {
            this.displayFinder = true;
        }
    },
    {
        label: 'Terminal',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/terminal.svg',
        command: () => {
            this.displayTerminal = true;
        }
    },
    {
        label: 'App Store',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/appstore.svg',
        url: 'https://www.apple.com/app-store/'
    },
    {
        label: 'Safari',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/safari.svg',
        command: () => {
            toast.add({ severity: 'warn', summary: 'Safari has stopped working', group: 'tc', life: 3000 });
        }
    },
    {
        label: 'Photos',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/photos.svg',
        command: () => {
            this.displayPhotos = true;
        }
    },
    {
        label: 'GitHub',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/github.svg',
        url: 'https://github.com/WebArtWork/vue-prime'
    },
    {
        label: 'Trash',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/trash.png',
        command: () => {
            toast.add({ severity: 'info', summary: 'Trash is empty', life: 3000 });
        }
    }
]);
const menubarItems = ref([
    {
        label: 'Finder',
        class: 'menubar-root'
    },
    {
        label: 'File',
        items: [
            {
                label: 'New',
                icon: 'pi pi-fw pi-plus',
                items: [
                    {
                        label: 'Bookmark',
                        icon: 'pi pi-fw pi-bookmark'
                    },
                    {
                        label: 'Video',
                        icon: 'pi pi-fw pi-video'
                    },

                ]
            },
            {
                label: 'Delete',
                icon: 'pi pi-fw pi-trash'
            },
            {
                separator: true
            },
            {
                label: 'Export',
                icon: 'pi pi-fw pi-external-link'
            }
        ]
    },
    {
        label: 'Edit',
        items: [
            {
                label: 'Left',
                icon: 'pi pi-fw pi-align-left'
            },
            {
                label: 'Right',
                icon: 'pi pi-fw pi-align-right'
            },
            {
                label: 'Center',
                icon: 'pi pi-fw pi-align-center'
            },
            {
                label: 'Justify',
                icon: 'pi pi-fw pi-align-justify'
            },

        ]
    },
    {
        label: 'Users',
        items: [
            {
                label: 'New',
                icon: 'pi pi-fw pi-user-plus',
            },
            {
                label: 'Delete',
                icon: 'pi pi-fw pi-user-minus',

            },
            {
                label: 'Search',
                icon: 'pi pi-fw pi-users',
                items: [
                    {
                        label: 'Filter',
                        icon: 'pi pi-fw pi-filter',
                        items: [
                            {
                                label: 'Print',
                                icon: 'pi pi-fw pi-print'
                            }
                        ]
                    },
                    {
                        icon: 'pi pi-fw pi-bars',
                        label: 'List'
                    }
                ]
            }
        ]
    },
    {
        label: 'Events',
        items: [
            {
                label: 'Edit',
                icon: 'pi pi-fw pi-pencil',
                items: [
                    {
                        label: 'Save',
                        icon: 'pi pi-fw pi-calendar-plus'
                    },
                    {
                        label: 'Delete',
                        icon: 'pi pi-fw pi-calendar-minus'
                    }
                ]
            },
            {
                label: 'Archive',
                icon: 'pi pi-fw pi-calendar-times',
                items: [
                    {
                        label: 'Remove',
                        icon: 'pi pi-fw pi-calendar-minus'
                    }
                ]
            }
        ]
    },
    {
        label: 'Quit'
    }
]);
const responsiveOptions = ref([
    {
        breakpoint: '1024px',
        numVisible: 3
    },
    {
        breakpoint: '768px',
        numVisible: 2
    },
    {
        breakpoint: '560px',
        numVisible: 1
    }
]);

const onDockItemClick = (event, item) => {
    if (item.command) {
        item.command();
    }

    event.preventDefault();
};

const commandHandler = (text) => {
    let response;
    let argsIndex = text.indexOf(' ');
    let command = argsIndex !== -1 ? text.substring(0, argsIndex) : text;

    switch(command) {
        case "date":
            response = 'Today is ' + new Date().toDateString();
            break;

        case "greet":
            response = 'Hola ' + text.substring(argsIndex + 1);
            break;

        case "random":
            response = Math.floor(Math.random() * 100);
            break;

        default:
            response = "Unknown command: " + command;
    }

    TerminalService.emit('response', response);
};
<\/script>

<style scoped>
.dock-demo > .dock-window {
    width: 100%;
    height: 450px;
    position: relative;
    background-image: url("https://primefaces.org/cdn/primevue/images/dock/window.jpg");
    background-repeat: no-repeat;
    background-size: cover;

}

.dock-demo .p-menubar {
    padding: 0;
    border-radius: 0;
}
</style>
`}}},mounted(){b.getImages().then(e=>this.images=e),y.getTreeNodes().then(e=>this.nodes=e),x.on(`command`,this.commandHandler)},beforeUnmount(){x.off(`command`,this.commandHandler)},methods:{onDockItemClick(e,t){t.command&&t.command(),e.preventDefault()},commandHandler(e){let t,n=e.indexOf(` `),r=n===-1?e:e.substring(0,n);switch(r){case`date`:t=`Today is `+new Date().toDateString();break;case`greet`:t=`Hola `+e.substring(n+1);break;case`random`:t=Math.floor(Math.random()*100);break;default:t=`Unknown command: `+r}x.emit(`response`,t)}}},V={class:`card dock-demo`},H={class:`dock-window dock-advanced`},U=[`onClick`],W=[`alt`,`src`],G=[`src`,`alt`];function K(n,r,o,c,u,p){let h=v;return f(),e(a,null,[s(g,d(i(n.$attrs)),{default:m(()=>[...r[3]||=[t(`p`,null,`A mock desktop UI implemented with various components in addition to Dock.`,-1)]]),_:1},16),t(`div`,V,[s(S,{position:`top-center`,group:`tc`}),s(C,{model:u.menubarItems},{start:m(()=>[...r[4]||=[t(`i`,{class:`pi pi-apple px-2`},null,-1)]]),end:m(()=>[...r[5]||=[t(`i`,{class:`pi pi-video px-2`},null,-1),t(`i`,{class:`pi pi-wifi px-2`},null,-1),t(`i`,{class:`pi pi-volume-up px-2`},null,-1),t(`span`,{class:`px-2`},`Fri 13:07`,-1),t(`i`,{class:`pi pi-search px-2`},null,-1),t(`i`,{class:`pi pi-bars px-2`},null,-1)]]),_:1},8,[`model`]),t(`div`,H,[s(w,{model:u.items},{item:m(({item:n})=>[l((f(),e(`a`,{href:`#`,class:`p-dock-item-link`,onClick:e=>p.onDockItemClick(e,n)},[t(`img`,{alt:n.label,src:n.icon,style:{width:`100%`}},null,8,W)],8,U)),[[h,n.label,void 0,{top:!0}]])]),_:1},8,[`model`]),s(T,{visible:u.displayTerminal,"onUpdate:visible":r[0]||=e=>u.displayTerminal=e,header:`Terminal`,breakpoints:{"960px":`50vw`},style:{width:`40vw`},maximizable:!0},{default:m(()=>[s(ee,{welcomeMessage:`Welcome to PrimeVue(cmd: 'date', 'greet {0}' and 'random')`,prompt:`primevue $`})]),_:1},8,[`visible`]),s(T,{visible:u.displayFinder,"onUpdate:visible":r[1]||=e=>u.displayFinder=e,header:`Finder`,breakpoints:{"960px":`50vw`},style:{width:`40vw`},maximizable:!0},{default:m(()=>[s(E,{value:u.nodes},null,8,[`value`])]),_:1},8,[`visible`]),s(D,{visible:u.displayPhotos,"onUpdate:visible":r[2]||=e=>u.displayPhotos=e,value:u.images,responsiveOptions:u.responsiveOptions,numVisible:2,containerStyle:`width: 400px`,circular:!0,fullScreen:!0,showThumbnails:!1,showItemNavigators:!0},{item:m(e=>[t(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,G)]),_:1},8,[`visible`,`value`,`responsiveOptions`])])]),s(O,{code:u.code,service:[`PhotoService`,`NodeService`]},null,8,[`code`])],64)}var q=c(B,[[`render`,K],[`__scopeId`,`data-v-04a48520`]]),J={data(){return{items:[{label:`Finder`,icon:`https://primefaces.org/cdn/primevue/images/dock/finder.svg`},{label:`App Store`,icon:`https://primefaces.org/cdn/primevue/images/dock/appstore.svg`},{label:`Photos`,icon:`https://primefaces.org/cdn/primevue/images/dock/photos.svg`},{label:`Trash`,icon:`https://primefaces.org/cdn/primevue/images/dock/trash.png`}],position:`bottom`,positions:[{label:`Bottom`,value:`bottom`},{label:`Top`,value:`top`},{label:`Left`,value:`left`},{label:`Right`,value:`right`}],code:{basic:`
<Dock :model="items" :position="position">
    <template #itemicon="{ item }">
        <img v-tooltip.top="item.label" :alt="item.label" :src="item.icon" style="width: 100%" />
    </template>
</Dock>
`,options:`
<template>
    <div class="card dock-demo">
        <div class="flex flex-wrap gap-4 mb-8">
            <div v-for="pos of positions" :key="pos.label" class="flex items-center">
                <RadioButton v-model="position" :value="pos.value" :inputId="pos.label" name="dock" />
                <label :for="pos.label" class="ml-2"> {{ pos.label }} </label>
            </div>
        </div>
        <div class="dock-window">
            <Dock :model="items" :position="position">
                <template #itemicon="{ item }">
                    <img v-tooltip.top="item.label" :alt="item.label" :src="item.icon" style="width: 100%" />
                </template>
            </Dock>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            items: [
                {
                    label: 'Finder',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/finder.svg'
                },
                {
                    label: 'App Store',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/appstore.svg'
                },
                {
                    label: 'Photos',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/photos.svg'
                },
                {
                    label: 'Trash',
                    icon: 'https://primefaces.org/cdn/primevue/images/dock/trash.png'
                }
            ],
            position: 'bottom',
            positions: [
                {
                    label: 'Bottom',
                    value: 'bottom'
                },
                {
                    label: 'Top',
                    value: 'top'
                },
                {
                    label: 'Left',
                    value: 'left'
                },
                {
                    label: 'Right',
                    value: 'right'
                }
            ]
        }
    }
}
<\/script>

<style scoped>
.dock-demo > .dock-window {
    width: 100%;
    height: 450px;
    position: relative;
    background-image: url("https://primefaces.org/cdn/primevue/images/dock/window.jpg");
    background-repeat: no-repeat;
    background-size: cover;
    z-index: 1;
}

.dock-demo > .p-dock {
    z-index: 1000;
}
</style>
`,composition:`
<template>
    <div class="card dock-demo">
        <div class="flex flex-wrap gap-4 mb-8">
            <div v-for="pos of positions" :key="pos.label" class="flex items-center">
                <RadioButton v-model="position" :value="pos.value" :inputId="pos.label" name="dock" />
                <label :for="pos.label" class="ml-2"> {{ pos.label }} </label>
            </div>
        </div>
        <div class="dock-window" style="backgroundimage: 'url(https://primefaces.org/cdn/primevue/images/dock/window.jpg))'">
            <Dock :model="items" :position="position">
                <template #itemicon="{ item }">
                    <img v-tooltip.top="item.label" :alt="item.label" :src="item.icon" style="width: 100%" />
                </template>
            </Dock>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const items = ref([
    {
        label: 'Finder',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/finder.svg'
    },
    {
        label: 'App Store',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/appstore.svg'
    },
    {
        label: 'Photos',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/photos.svg'
    },
    {
        label: 'Trash',
        icon: 'https://primefaces.org/cdn/primevue/images/dock/trash.png'
    }
]);
const position = ref('bottom');
const positions = ref([
    {
        label: 'Bottom',
        value: 'bottom'
    },
    {
        label: 'Top',
        value: 'top'
    },
    {
        label: 'Left',
        value: 'left'
    },
    {
        label: 'Right',
        value: 'right'
    }
]);

<\/script>

<style scoped>
.dock-demo > .dock-window {
    width: 100%;
    height: 450px;
    position: relative;
    background-image: url("https://primefaces.org/cdn/primevue/images/dock/window.jpg");
    background-repeat: no-repeat;
    background-size: cover;
    z-index: 1;
}

.dock-demo > .p-dock {
    z-index: 1000;
}
</style>
`}}}},Y={class:`card dock-demo`},te={class:`flex flex-wrap gap-4 mb-8`},X=[`for`],Z={class:`dock-window`,style:{backgroundimage:`'url(https://primefaces.org/cdn/primevue/images/dock/window.jpg)'`}},Q=[`alt`,`src`];function ne(o,c,p,h,_,y){let b=v;return f(),e(a,null,[s(g,d(i(o.$attrs)),{default:m(()=>[...c[1]||=[t(`p`,null,[n(`Dock requires a collection of menuitems as its `),t(`i`,null,`model`),n(` and an `),t(`i`,null,`icon`),n(` template. Default location is `),t(`i`,null,`bottom`),n(` and other edges are also available when defined with the `),t(`i`,null,`position`),n(` property.`)],-1)]]),_:1},16),t(`div`,Y,[t(`div`,te,[(f(!0),e(a,null,u(_.positions,n=>(f(),e(`div`,{key:n.label,class:`flex items-center`},[s(k,{modelValue:_.position,"onUpdate:modelValue":c[0]||=e=>_.position=e,value:n.value,inputId:n.label,name:`dock`},null,8,[`modelValue`,`value`,`inputId`]),t(`label`,{for:n.label,class:`ml-2`},r(n.label),9,X)]))),128))]),t(`div`,Z,[s(w,{model:_.items,position:_.position},{itemicon:m(({item:e})=>[l(t(`img`,{alt:e.label,src:e.icon,style:{width:`100%`}},null,8,Q),[[b,e.label,void 0,{top:!0}]])]),_:1},8,[`model`,`position`])])]),s(O,{code:_.code},null,8,[`code`])],64)}var re=c(J,[[`render`,ne],[`__scopeId`,`data-v-b8225f1d`]]),ie={data(){return{code:{basic:`
import Dock from '@wawjs/vue-prime/dock';
`}}}};function ae(t,n,r,o,c,l){return f(),e(a,null,[s(g,d(i(t.$attrs)),null,16),s(O,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var oe=c(ie,[[`render`,ae]]),se={data(){return{items:[{label:`Finder`,icon:`https://primefaces.org/cdn/primevue/images/dock/finder.svg`},{label:`App Store`,icon:`https://primefaces.org/cdn/primevue/images/dock/appstore.svg`},{label:`Photos`,icon:`https://primefaces.org/cdn/primevue/images/dock/photos.svg`},{label:`Trash`,icon:`https://primefaces.org/cdn/primevue/images/dock/trash.png`}],docs:[{data:P(`Dock`),key:`Dock`}]}}},ce={class:`relative w-full`},le=[`alt`,`src`];function ue(e,n,r,i,a,c){let u=v;return f(),o(F,{docs:a.docs},{default:m(()=>[t(`div`,ce,[s(w,{model:a.items},{itemicon:m(({item:e})=>[l(t(`img`,{alt:e.label,src:e.icon,style:{width:`100%`}},null,8,le),[[u,e.label,void 0,{top:!0}]])]),_:1},8,[`model`])])]),_:1},8,[`docs`])}var de=c(se,[[`render`,ue]]),fe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:de},{id:`pt.doc.dock`,label:`Dock PT Options`,component:A,data:P(`Dock`)}]}}},pe={class:`doc-main`};function $(n,r,i,o,c,l){return f(),e(a,null,[t(`div`,pe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Dock Pass Through`)],-1),s(h,{docs:c.docs},null,8,[`docs`])]),s(_,{docs:c.docs},null,8,[`docs`])],64)}var me=c(fe,[[`render`,$]]),he={};function ge(e,r){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[...r[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var _e=c(he,[[`render`,ge]]),ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:A,data:M(`Dock`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:A,data:N(`Dock`)},{id:`theming.preset`,label:`Built-in Presets`,component:I,data:`dock`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:_e}]}]}}},ye={class:`doc-main`};function be(n,r,i,o,c,l){return f(),e(a,null,[t(`div`,ye,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Dock Theming`)],-1),s(h,{docs:c.docs},null,8,[`docs`])]),s(_,{docs:c.docs},null,8,[`docs`])],64)}var xe=c(ve,[[`render`,be]]),Se={data(){return{docs:[{id:`import`,label:`Import`,component:oe},{id:`basic`,label:`Basic`,component:re},{id:`advance`,label:`Advanced`,component:q},{id:`accessibility`,label:`Accessibility`,component:z}],ptComponent:me,themingDoc:xe}}};function Ce(e,t,n,r,i,a){return f(),o(j,{title:`Vue Dock Component`,header:`Dock`,description:`Dock is a navigation component consisting of menuitems.`,componentDocs:i.docs,apiDocs:[`Dock`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var we=c(Se,[[`render`,Ce]]);export{we as default};