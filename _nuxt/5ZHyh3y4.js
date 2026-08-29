import{$ as e,B as t,Ft as n,Nt as r,Q as i,R as a,d as o,k as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./D_LZfyC-.js";import{t as h}from"./mSVZ1qVd.js";import{t as ee}from"./zgMz05Kp.js";import{t as g}from"./CnyerDTw.js";import{t as _}from"./BoFPNNSA.js";import{i as v,t as y}from"./Bl9WOVYF.js";import{t as b}from"./Z6pe6mLm.js";import{t as x}from"./B3y-1iNV.js";import{t as S}from"./CYjHw_An.js";import{t as C}from"./BDNMzG2s.js";import{n as w,r as T,t as E}from"./YJ0vMrr-.js";import{n as D,t as O}from"./UnDkH7mC.js";import{t as k}from"./DL-XYGXz.js";import{n as A,r as j,t as M}from"./Dnb0vtka.js";import{t as N}from"./CIbnC4CV.js";import{t as te}from"./CiMBWsLk.js";import{t as P}from"./CUuYyoPH.js";import{t as F}from"./C_XXzfIA.js";var I={};function L(e,t){let n=T;return a(),o(n,s({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[...t[0]||=[u(`h3`,null,`Screen Reader`,-1),u(`p`,null,[d(` Dock component uses the `),u(`i`,null,`menu`),d(` role with the `),u(`i`,null,`aria-orientation`),d(` and the value to describe the menu can either be provided with `),u(`i`,null,`aria-labelledby`),d(` or `),u(`i`,null,`aria-label`),d(` props. Each list item has a `),u(`i`,null,`menuitem`),d(` role with `),u(`i`,null,`aria-label`),d(` referring to the label of the item and `),u(`i`,null,`aria-disabled`),d(` defined if the item is disabled. `)],-1),u(`h3`,null,`Keyboard Support`,-1),u(`div`,{class:`doc-tablewrapper`},[u(`table`,{class:`doc-table`},[u(`thead`,null,[u(`tr`,null,[u(`th`,null,`Key`),u(`th`,null,`Function`)])]),u(`tbody`,null,[u(`tr`,null,[u(`td`,null,[u(`i`,null,`tab`)]),u(`td`,null,`Moves focus to the first menuitem.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`enter`)]),u(`td`,null,`Activates the focused menuitem.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`space`)]),u(`td`,null,`Activates the focused menuitem.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`down arrow`)]),u(`td`,null,`Moves focus to the next menuitem in vertical layout.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`up arrow`)]),u(`td`,null,`Moves focus to the previous menuitem in vertical layout.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`right arrow`)]),u(`td`,null,`Moves focus to the next menuitem in horizontal layout.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`left arrow`)]),u(`td`,null,`Moves focus to the previous menuitem in horizontal layout.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`home`)]),u(`td`,null,`Moves focus to the first menuitem.`)]),u(`tr`,null,[u(`td`,null,[u(`i`,null,`end`)]),u(`td`,null,`Moves focus to the last menuitem.`)])])])],-1)]]),_:1},16)}var R=C(I,[[`render`,L]]),z={data(){return{displayFinder:!1,displayTerminal:!1,displayPhotos:!1,images:null,nodes:null,items:[{label:`Finder`,icon:`https://primefaces.org/cdn/primevue/images/dock/finder.svg`,command:()=>{this.displayFinder=!0}},{label:`Terminal`,icon:`https://primefaces.org/cdn/primevue/images/dock/terminal.svg`,command:()=>{this.displayTerminal=!0}},{label:`App Store`,icon:`https://primefaces.org/cdn/primevue/images/dock/appstore.svg`,url:`https://www.apple.com/app-store/`},{label:`Safari`,icon:`https://primefaces.org/cdn/primevue/images/dock/safari.svg`,command:()=>{this.$toast.add({severity:`warn`,summary:`Safari has stopped working`,group:`tc`,life:3e3})}},{label:`Photos`,icon:`https://primefaces.org/cdn/primevue/images/dock/photos.svg`,command:()=>{this.displayPhotos=!0}},{label:`GitHub`,icon:`https://primefaces.org/cdn/primevue/images/dock/github.svg`,url:`https://github.com/WebArtWork/vue-prime`},{label:`Trash`,icon:`https://primefaces.org/cdn/primevue/images/dock/trash.png`,command:()=>{this.$toast.add({severity:`info`,summary:`Trash is empty`,life:3e3})}}],menubarItems:[{label:`Finder`,class:`menubar-root`},{label:`File`,items:[{label:`New`,icon:`pi pi-fw pi-plus`,items:[{label:`Bookmark`,icon:`pi pi-fw pi-bookmark`},{label:`Video`,icon:`pi pi-fw pi-video`}]},{label:`Delete`,icon:`pi pi-fw pi-trash`},{separator:!0},{label:`Export`,icon:`pi pi-fw pi-external-link`}]},{label:`Edit`,items:[{label:`Left`,icon:`pi pi-fw pi-align-left`},{label:`Right`,icon:`pi pi-fw pi-align-right`},{label:`Center`,icon:`pi pi-fw pi-align-center`},{label:`Justify`,icon:`pi pi-fw pi-align-justify`}]},{label:`Users`,items:[{label:`New`,icon:`pi pi-fw pi-user-plus`},{label:`Delete`,icon:`pi pi-fw pi-user-minus`},{label:`Search`,icon:`pi pi-fw pi-users`,items:[{label:`Filter`,icon:`pi pi-fw pi-filter`,items:[{label:`Print`,icon:`pi pi-fw pi-print`}]},{icon:`pi pi-fw pi-bars`,label:`List`}]}]},{label:`Events`,items:[{label:`Edit`,icon:`pi pi-fw pi-pencil`,items:[{label:`Save`,icon:`pi pi-fw pi-calendar-plus`},{label:`Delete`,icon:`pi pi-fw pi-calendar-minus`}]},{label:`Archive`,icon:`pi pi-fw pi-calendar-times`,items:[{label:`Remove`,icon:`pi pi-fw pi-calendar-minus`}]}]},{label:`Quit`}],responsiveOptions:[{breakpoint:`1024px`,numVisible:3},{breakpoint:`768px`,numVisible:2},{breakpoint:`560px`,numVisible:1}],code:{basic:`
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
`}}},mounted(){F.getImages().then(e=>this.images=e),P.getTreeNodes().then(e=>this.nodes=e),v.on(`command`,this.commandHandler)},beforeUnmount(){v.off(`command`,this.commandHandler)},methods:{onDockItemClick(e,t){t.command&&t.command(),e.preventDefault()},commandHandler(e){let t,n=e.indexOf(` `),r=n===-1?e:e.substring(0,n);switch(r){case`date`:t=`Today is `+new Date().toDateString();break;case`greet`:t=`Hola `+e.substring(n+1);break;case`random`:t=Math.floor(Math.random()*100);break;default:t=`Unknown command: `+r}v.emit(`response`,t)}}},B={class:`card dock-demo`},V={class:`dock-window dock-advanced`},H=[`onClick`],U=[`alt`,`src`],W=[`src`,`alt`];function G(t,n,o,s,d,_){let v=T,C=b,w=g,E=h,D=y,O=m,A=S,j=ee,M=k,N=x;return a(),c(l,null,[p(v,r(f(t.$attrs)),{default:i(()=>[...n[3]||=[u(`p`,null,`A mock desktop UI implemented with various components in addition to Dock.`,-1)]]),_:1},16),u(`div`,B,[p(C,{position:`top-center`,group:`tc`}),p(w,{model:d.menubarItems},{start:i(()=>[...n[4]||=[u(`i`,{class:`pi pi-apple px-2`},null,-1)]]),end:i(()=>[...n[5]||=[u(`i`,{class:`pi pi-video px-2`},null,-1),u(`i`,{class:`pi pi-wifi px-2`},null,-1),u(`i`,{class:`pi pi-volume-up px-2`},null,-1),u(`span`,{class:`px-2`},`Fri 13:07`,-1),u(`i`,{class:`pi pi-search px-2`},null,-1),u(`i`,{class:`pi pi-bars px-2`},null,-1)]]),_:1},8,[`model`]),u(`div`,V,[p(E,{model:d.items},{item:i(({item:t})=>[e((a(),c(`a`,{href:`#`,class:`p-dock-item-link`,onClick:e=>_.onDockItemClick(e,t)},[u(`img`,{alt:t.label,src:t.icon,style:{width:`100%`}},null,8,U)],8,H)),[[N,t.label,void 0,{top:!0}]])]),_:1},8,[`model`]),p(O,{visible:d.displayTerminal,"onUpdate:visible":n[0]||=e=>d.displayTerminal=e,header:`Terminal`,breakpoints:{"960px":`50vw`},style:{width:`40vw`},maximizable:!0},{default:i(()=>[p(D,{welcomeMessage:`Welcome to PrimeVue(cmd: 'date', 'greet {0}' and 'random')`,prompt:`primevue $`})]),_:1},8,[`visible`]),p(O,{visible:d.displayFinder,"onUpdate:visible":n[1]||=e=>d.displayFinder=e,header:`Finder`,breakpoints:{"960px":`50vw`},style:{width:`40vw`},maximizable:!0},{default:i(()=>[p(A,{value:d.nodes},null,8,[`value`])]),_:1},8,[`visible`]),p(j,{visible:d.displayPhotos,"onUpdate:visible":n[2]||=e=>d.displayPhotos=e,value:d.images,responsiveOptions:d.responsiveOptions,numVisible:2,containerStyle:`width: 400px`,circular:!0,fullScreen:!0,showThumbnails:!1,showItemNavigators:!0},{item:i(e=>[u(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,W)]),_:1},8,[`visible`,`value`,`responsiveOptions`])])]),p(M,{code:d.code,service:[`PhotoService`,`NodeService`]},null,8,[`code`])],64)}var K=C(z,[[`render`,G],[`__scopeId`,`data-v-04a48520`]]),q={data(){return{items:[{label:`Finder`,icon:`https://primefaces.org/cdn/primevue/images/dock/finder.svg`},{label:`App Store`,icon:`https://primefaces.org/cdn/primevue/images/dock/appstore.svg`},{label:`Photos`,icon:`https://primefaces.org/cdn/primevue/images/dock/photos.svg`},{label:`Trash`,icon:`https://primefaces.org/cdn/primevue/images/dock/trash.png`}],position:`bottom`,positions:[{label:`Bottom`,value:`bottom`},{label:`Top`,value:`top`},{label:`Left`,value:`left`},{label:`Right`,value:`right`}],code:{basic:`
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
`}}}},J={class:`card dock-demo`},Y={class:`flex flex-wrap gap-4 mb-8`},X=[`for`],Z={class:`dock-window`,style:{backgroundimage:`'url(https://primefaces.org/cdn/primevue/images/dock/window.jpg)'`}},Q=[`alt`,`src`];function ne(o,s,m,ee,g,v){let y=T,b=_,S=h,C=k,w=x;return a(),c(l,null,[p(y,r(f(o.$attrs)),{default:i(()=>[...s[1]||=[u(`p`,null,[d(`Dock requires a collection of menuitems as its `),u(`i`,null,`model`),d(` and an `),u(`i`,null,`icon`),d(` template. Default location is `),u(`i`,null,`bottom`),d(` and other edges are also available when defined with the `),u(`i`,null,`position`),d(` property.`)],-1)]]),_:1},16),u(`div`,J,[u(`div`,Y,[(a(!0),c(l,null,t(g.positions,e=>(a(),c(`div`,{key:e.label,class:`flex items-center`},[p(b,{modelValue:g.position,"onUpdate:modelValue":s[0]||=e=>g.position=e,value:e.value,inputId:e.label,name:`dock`},null,8,[`modelValue`,`value`,`inputId`]),u(`label`,{for:e.label,class:`ml-2`},n(e.label),9,X)]))),128))]),u(`div`,Z,[p(S,{model:g.items,position:g.position},{itemicon:i(({item:t})=>[e(u(`img`,{alt:t.label,src:t.icon,style:{width:`100%`}},null,8,Q),[[w,t.label,void 0,{top:!0}]])]),_:1},8,[`model`,`position`])])]),p(C,{code:g.code},null,8,[`code`])],64)}var re=C(q,[[`render`,ne],[`__scopeId`,`data-v-b8225f1d`]]),ie={data(){return{code:{basic:`
import Dock from '@wawjs/vue-prime/dock';
`}}}};function ae(e,t,n,i,o,s){let u=T,d=k;return a(),c(l,null,[p(u,r(f(e.$attrs)),null,16),p(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var oe=C(ie,[[`render`,ae]]),se={data(){return{items:[{label:`Finder`,icon:`https://primefaces.org/cdn/primevue/images/dock/finder.svg`},{label:`App Store`,icon:`https://primefaces.org/cdn/primevue/images/dock/appstore.svg`},{label:`Photos`,icon:`https://primefaces.org/cdn/primevue/images/dock/photos.svg`},{label:`Trash`,icon:`https://primefaces.org/cdn/primevue/images/dock/trash.png`}],docs:[{data:M(`Dock`),key:`Dock`}]}}},ce={class:`relative w-full`},le=[`alt`,`src`];function ue(t,n,r,s,c,l){let d=h,f=N,m=x;return a(),o(f,{docs:c.docs},{default:i(()=>[u(`div`,ce,[p(d,{model:c.items},{itemicon:i(({item:t})=>[e(u(`img`,{alt:t.label,src:t.icon,style:{width:`100%`}},null,8,le),[[m,t.label,void 0,{top:!0}]])]),_:1},8,[`model`])])]),_:1},8,[`docs`])}var de=C(se,[[`render`,ue]]),fe={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:de},{id:`pt.doc.dock`,label:`Dock PT Options`,component:D,data:M(`Dock`)}]}}},pe={class:`doc-main`};function $(e,t,n,r,i,o){let s=w,d=E;return a(),c(l,null,[u(`div`,pe,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Dock Pass Through`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var me=C(fe,[[`render`,$]]),he={};function ge(e,t){let n=T;return a(),o(n,r(f(e.$attrs)),{default:i(()=>[...t[0]||=[u(`p`,null,[d(` Visit `),u(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),d(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var _e=C(he,[[`render`,ge]]),ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:A(`Dock`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:j(`Dock`)},{id:`theming.preset`,label:`Built-in Presets`,component:te,data:`dock`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:_e}]}]}}},ye={class:`doc-main`};function be(e,t,n,r,i,o){let s=w,d=E;return a(),c(l,null,[u(`div`,ye,[t[0]||=u(`div`,{class:`doc-intro`},[u(`h1`,null,`Dock Theming`)],-1),p(s,{docs:i.docs},null,8,[`docs`])]),p(d,{docs:i.docs},null,8,[`docs`])],64)}var xe=C(ve,[[`render`,be]]),Se={data(){return{docs:[{id:`import`,label:`Import`,component:oe},{id:`basic`,label:`Basic`,component:re},{id:`advance`,label:`Advanced`,component:K},{id:`accessibility`,label:`Accessibility`,component:R}],ptComponent:me,themingDoc:xe}}};function Ce(e,t,n,r,i,s){let c=O;return a(),o(c,{title:`Vue Dock Component`,header:`Dock`,description:`Dock is a navigation component consisting of menuitems.`,componentDocs:i.docs,apiDocs:[`Dock`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var we=C(Se,[[`render`,Ce]]);export{we as default};