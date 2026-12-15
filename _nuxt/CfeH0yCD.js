//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Mr as i,Nr as a,Qn as o,Rn as s,Un as c,Wn as l,Yn as u,_ as d,dr as f,g as p,hn as m,jr as h,lr as g,nr as _,pn as v,t as y,yr as b}from"#entry";import{n as x,r as S,t as C}from"./B8afjFUy.js";import{t as w}from"./CtpUFvDT.js";import{t as T}from"./BrXFxHz3.js";import{t as E}from"./DOkw7HVA.js";import{t as D}from"./YmMM6kjk.js";import{t as O}from"./C9K21Teq.js";import{r as k,t as ee}from"./CX0eGGVu.js";import{n as te,r as A,t as j}from"./BVho7Rb6.js";import{t as M}from"./DPxNq1LU.js";import{t as N}from"./D16u7m1l.js";var P={};function F(e,t){return g(),c(S,_({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:b(()=>[t[54]||=n(`h3`,null,`Screen Reader`,-1),t[55]||=n(`p`,null,[r(` Galleria uses `),n(`i`,null,`region`),r(` role and since any attribute is passed to the main container element, attributes such as `),n(`i`,null,`aria-label`),r(` and `),n(`i`,null,`aria-roledescription`),r(` can be used as well. The slides container has `),n(`i`,null,`aria-live`),r(` attribute set as "polite" if galleria is not in autoplay mode, otherwise "off" would be the value in autoplay. `)],-1),n(`p`,null,[t[1]||=r(` A slide has a `,-1),t[2]||=n(`i`,null,`group`,-1),t[3]||=r(` role with an aria-label that refers to the `,-1),t[4]||=n(`i`,null,`aria.slideNumber`,-1),t[5]||=r(` property of the `,-1),m(v,{to:`/configuration/#locale`},{default:b(()=>[...t[0]||=[r(`locale`,-1)]]),_:1}),t[6]||=r(` API. Similarly `,-1),t[7]||=n(`i`,null,`aria.slide`,-1),t[8]||=r(` is used as the `,-1),t[9]||=n(`i`,null,`aria-roledescription`,-1),t[10]||=r(` of the item. Inactive slides are hidden from the readers with `,-1),t[11]||=n(`i`,null,`aria-hidden`,-1),t[12]||=r(`. `,-1)]),n(`p`,null,[t[14]||=r(` Next and Previous navigators are button elements with `,-1),t[15]||=n(`i`,null,`aria-label`,-1),t[16]||=r(` attributes referring to the `,-1),t[17]||=n(`i`,null,`aria.prevPageLabel`,-1),t[18]||=r(` and `,-1),t[19]||=n(`i`,null,`aria.nextPageLabel`,-1),t[20]||=r(` properties of the `,-1),m(v,{to:`/configuration/#locale`},{default:b(()=>[...t[13]||=[r(`locale`,-1)]]),_:1}),t[21]||=r(` API by default respectively, you may still use your own aria roles and attributes as any valid attribute is passed to the button elements implicitly by using `,-1),t[22]||=n(`i`,null,`nextButtonProps`,-1),t[23]||=r(` and `,-1),t[24]||=n(`i`,null,`prevButtonProps`,-1),t[25]||=r(`. `,-1)]),n(`p`,null,[t[27]||=r(` Quick navigation elements and thumnbails follow the tab pattern. They are placed inside an element with a `,-1),t[28]||=n(`i`,null,`tablist`,-1),t[29]||=r(` role whereas each item has a `,-1),t[30]||=n(`i`,null,`tab`,-1),t[31]||=r(` role with `,-1),t[32]||=n(`i`,null,`aria-selected`,-1),t[33]||=r(` and `,-1),t[34]||=n(`i`,null,`aria-controls`,-1),t[35]||=r(` attributes. The `,-1),t[36]||=n(`i`,null,`aria-label`,-1),t[37]||=r(` attribute of a quick navigation item refers to the `,-1),t[38]||=n(`i`,null,`aria.pageLabel`,-1),t[39]||=r(` of the `,-1),m(v,{to:`/configuration/#locale`},{default:b(()=>[...t[26]||=[r(`locale`,-1)]]),_:1}),t[40]||=r(` API. Current page is marked with `,-1),t[41]||=n(`i`,null,`aria-current`,-1),t[42]||=r(`. `,-1)]),n(`p`,null,[t[44]||=r(` In full screen mode, modal element uses `,-1),t[45]||=n(`i`,null,`dialog`,-1),t[46]||=r(` role with `,-1),t[47]||=n(`i`,null,`aria-modal`,-1),t[48]||=r(` enabled. The close button retrieves `,-1),t[49]||=n(`i`,null,`aria-label`,-1),t[50]||=r(` from the `,-1),t[51]||=n(`i`,null,`aria.close`,-1),t[52]||=r(` property of the `,-1),m(v,{to:`/configuration/#locale`},{default:b(()=>[...t[43]||=[r(`locale`,-1)]]),_:1}),t[53]||=r(` API. `,-1)]),t[56]||=n(`h3`,null,`Next/Prev Keyboard Support`,-1),t[57]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus through interactive elements in the carousel.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Activates navigation.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Activates navigation.`)])])])],-1),t[58]||=n(`h3`,null,`Quick Navigation Keyboard Support`,-1),t[59]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`tab`)]),n(`td`,null,`Moves focus through the active slide link.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Activates the focused slide link.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Activates the focused slide link.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`right arrow`)]),n(`td`,null,`Moves focus to the next slide link.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`left arrow`)]),n(`td`,null,`Moves focus to the previous slide link.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`home`)]),n(`td`,null,`Moves focus to the first slide link.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`end`)]),n(`td`,null,`Moves focus to the last slide link.`)])])])],-1)]),_:1},16)}var I=d(P,[[`render`,F]]),L={data(){return{images:null,activeIndex:0,showThumbnails:!1,isAutoPlayActive:!0,fullScreen:!1,isAutoPlay:!0,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria
    ref="galleria"
    v-model:activeIndex="activeIndex"
    :value="images"
    :numVisible="5"
    containerStyle="max-width: 640px"
    :showThumbnails="showThumbnails"
    :showItemNavigators="true"
    :showItemNavigatorsOnHover="true"
    :circular="true"
    :autoPlay="isAutoPlay"
    :transitionInterval="3000"
    :responsiveOptions="responsiveOptions"
    :pt="{
        root: {
            class: [{ 'flex flex-col': fullScreen }]
        },
        content: {
            class: ['relative', { 'flex-1 justify-center': fullScreen }]
        },
        thumbnails: 'absolute w-full left-0 bottom-0'
    }"
>
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" :style="[{ width: !fullScreen ? '100%' : '', display: !fullScreen ? 'block' : '' }]" />
    </template>
    <template #thumbnail="slotProps">
        <div class="grid gap-4 justify-center">
            <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
        </div>
    </template>
    <template #footer>
        <div class="flex items-stretch bg-surface-950 text-white h-10">
            <button type="button" @click="onThumbnailButtonClick" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3">
                <i class="pi pi-th-large"></i>
            </button>
            <button type="button" @click="toggleAutoSlide" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3"><i :class="slideButtonIcon"></i></button>
            <span v-if="images" class="flex items-center gap-4 ml-3">
                <span class="text-sm">{{ activeIndex + 1 }}/{{ images.length }}</span>
                <span class="font-bold text-sm">{{ images[activeIndex].title }}</span>
                <span class="text-sm">{{ images[activeIndex].alt }}</span>
            </span>
            <button type="button" @click="toggleFullScreen" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3 ml-auto">
                <i :class="fullScreenIcon"></i>
            </button>
        </div>
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria
            ref="galleria"
            v-model:activeIndex="activeIndex"
            :value="images"
            :numVisible="5"
            containerStyle="max-width: 640px"
            :showThumbnails="showThumbnails"
            :showItemNavigators="true"
            :showItemNavigatorsOnHover="true"
            :circular="true"
            :autoPlay="isAutoPlay"
            :transitionInterval="3000"
            :responsiveOptions="responsiveOptions"
            :pt="{
                root: {
                    class: [{ 'flex flex-col': fullScreen }]
                },
                content: {
                    class: ['relative', { 'flex-1 justify-center': fullScreen }]
                },
                thumbnails: 'absolute w-full left-0 bottom-0'
            }"
        >
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" :style="[{ width: !fullScreen ? '100%' : '', display: !fullScreen ? 'block' : '' }]" />
            </template>
            <template #thumbnail="slotProps">
                <div class="grid gap-4 justify-center">
                    <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
                </div>
            </template>
            <template #footer>
                <div class="flex items-stretch bg-surface-950 text-white h-10">
                    <button type="button" @click="onThumbnailButtonClick" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3">
                        <i class="pi pi-th-large"></i>
                    </button>
                    <button type="button" @click="toggleAutoSlide" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3"><i :class="slideButtonIcon"></i></button>
                    <span v-if="images" class="flex items-center gap-4 ml-3">
                        <span class="text-sm">{{ activeIndex + 1 }}/{{ images.length }}</span>
                        <span class="font-bold text-sm">{{ images[activeIndex].title }}</span>
                        <span class="text-sm">{{ images[activeIndex].alt }}</span>
                    </span>
                    <button type="button" @click="toggleFullScreen" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3 ml-auto">
                        <i :class="fullScreenIcon"></i>
                    </button>
                </div>
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            activeIndex: 0,
            showThumbnails: false,
            fullScreen: false,
            isAutoPlay: true,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
        this.bindDocumentListeners();
    },
    methods: {
        toggleAutoSlide() {
            this.isAutoPlay = !this.isAutoPlay;
        },
        onThumbnailButtonClick() {
            this.showThumbnails = !this.showThumbnails;
        },
        toggleFullScreen() {
            if (this.fullScreen) {
                this.closeFullScreen();
            } else {
                this.openFullScreen();
            }
        },
        onFullScreenChange() {
            this.fullScreen = !this.fullScreen;
        },
        openFullScreen() {
            let elem = this.$refs.galleria.$el;

            if (elem.requestFullscreen) {
                elem.requestFullscreen();
            } else if (elem.mozRequestFullScreen) {
                /* Firefox */
                elem.mozRequestFullScreen();
            } else if (elem.webkitRequestFullscreen) {
                /* Chrome, Safari & Opera */
                elem.webkitRequestFullscreen();
            } else if (elem.msRequestFullscreen) {
                /* IE/Edge */
                elem.msRequestFullscreen();
            }
        },
        closeFullScreen() {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        },
        bindDocumentListeners() {
            document.addEventListener('fullscreenchange', this.onFullScreenChange);
            document.addEventListener('mozfullscreenchange', this.onFullScreenChange);
            document.addEventListener('webkitfullscreenchange', this.onFullScreenChange);
            document.addEventListener('msfullscreenchange', this.onFullScreenChange);
        },
        unbindDocumentListeners() {
            document.removeEventListener('fullscreenchange', this.onFullScreenChange);
            document.removeEventListener('mozfullscreenchange', this.onFullScreenChange);
            document.removeEventListener('webkitfullscreenchange', this.onFullScreenChange);
            document.removeEventListener('msfullscreenchange', this.onFullScreenChange);
        }
    },
    computed: {
        slideButtonIcon() {
            return this.isAutoPlay ? 'pi pi-pause' : 'pi pi-play';
        },
        fullScreenIcon() {
            return \`pi ${this.fullScreen?`pi-window-minimize`:`pi-window-maximize`}\`;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria
            ref="galleria"
            v-model:activeIndex="activeIndex"
            :value="images"
            :numVisible="5"
            containerStyle="max-width: 640px"
            :showThumbnails="showThumbnails"
            :showItemNavigators="true"
            :showItemNavigatorsOnHover="true"
            :circular="true"
            :autoPlay="isAutoPlay"
            :transitionInterval="3000"
            :responsiveOptions="responsiveOptions"
            :pt="{
                root: {
                    class: [{ 'flex flex-col': fullScreen }]
                },
                content: {
                    class: ['relative', { 'flex-1 justify-center': fullScreen }]
                },
                thumbnails: 'absolute w-full left-0 bottom-0'
            }"
        >
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" :style="[{ width: !fullScreen ? '100%' : '', display: !fullScreen ? 'block' : '' }]" />
            </template>
            <template #thumbnail="slotProps">
                <div class="grid gap-4 justify-center">
                    <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
                </div>
            </template>
            <template #footer>
                <div class="flex items-stretch bg-surface-950 text-white h-10">
                    <button type="button" @click="onThumbnailButtonClick" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3">
                        <i class="pi pi-th-large"></i>
                    </button>
                    <button type="button" @click="toggleAutoSlide" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3"><i :class="slideButtonIcon"></i></button>
                    <span v-if="images" class="flex items-center gap-4 ml-3">
                        <span class="text-sm">{{ activeIndex + 1 }}/{{ images.length }}</span>
                        <span class="font-bold text-sm">{{ images[activeIndex].title }}</span>
                        <span class="text-sm">{{ images[activeIndex].alt }}</span>
                    </span>
                    <button type="button" @click="toggleFullScreen" class="bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3 ml-auto">
                        <i :class="fullScreenIcon"></i>
                    </button>
                </div>
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
    bindDocumentListeners();
});

const galleria = ref();
const images = ref();
const activeIndex = ref(0);
const showThumbnails = ref(false);
const fullScreen = ref(false);
const isAutoPlay = ref(true);

const toggleAutoSlide = () => {
    isAutoPlay.value  = !isAutoPlay.value ;
};
const onThumbnailButtonClick = () => {
    showThumbnails.value  = !showThumbnails.value ;
};

const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);

const toggleFullScreen = () => {
    if (fullScreen.value ) {
        closeFullScreen();
    } else {
        openFullScreen();
    }
};
const onFullScreenChange = () => {
    fullScreen.value  = !fullScreen.value ;
};
const openFullScreen = () =>{
    let elem = galleria.value.$el;

    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
        /* Firefox */
        elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
        /* Chrome, Safari & Opera */
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
        /* IE/Edge */
        elem.msRequestFullscreen();
    }
};
const closeFullScreen = () => {
    if (document.exitFullscreen) {
        document.exitFullscreen();
    } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
    } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
    }
};
const bindDocumentListeners = () => {
    document.addEventListener('fullscreenchange', onFullScreenChange);
    document.addEventListener('mozfullscreenchange', onFullScreenChange);
    document.addEventListener('webkitfullscreenchange', onFullScreenChange);
    document.addEventListener('msfullscreenchange', onFullScreenChange);
};
const unbindDocumentListeners = () => {
    document.removeEventListener('fullscreenchange', onFullScreenChange);
    document.removeEventListener('mozfullscreenchange', onFullScreenChange);
    document.removeEventListener('webkitfullscreenchange', onFullScreenChange);
    document.removeEventListener('msfullscreenchange', onFullScreenChange);
};

const fullScreenIcon = computed(() => {
    return \`pi \${fullScreen.value ? 'pi-window-minimize' : 'pi-window-maximize'}\`;
});
const slideButtonIcon = computed(() => {
    return \`pi \${isAutoPlay.value ? 'pi-pause' : 'pi-play'}\`;
});
<\/script>

`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e),this.bindDocumentListeners()},toggleAutoSlide(){this.isAutoPlay=!this.isAutoPlay},onThumbnailButtonClick(){this.showThumbnails=!this.showThumbnails},toggleFullScreen(){this.fullScreen?this.closeFullScreen():this.openFullScreen()},onFullScreenChange(){this.fullScreen=!this.fullScreen},openFullScreen(){let e=this.$refs.galleria.$el;e.requestFullscreen?e.requestFullscreen():e.mozRequestFullScreen?e.mozRequestFullScreen():e.webkitRequestFullscreen?e.webkitRequestFullscreen():e.msRequestFullscreen&&e.msRequestFullscreen()},closeFullScreen(){document.exitFullscreen?document.exitFullscreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.msExitFullscreen&&document.msExitFullscreen()},bindDocumentListeners(){document.addEventListener(`fullscreenchange`,this.onFullScreenChange),document.addEventListener(`mozfullscreenchange`,this.onFullScreenChange),document.addEventListener(`webkitfullscreenchange`,this.onFullScreenChange),document.addEventListener(`msfullscreenchange`,this.onFullScreenChange)},unbindDocumentListeners(){document.removeEventListener(`fullscreenchange`,this.onFullScreenChange),document.removeEventListener(`mozfullscreenchange`,this.onFullScreenChange),document.removeEventListener(`webkitfullscreenchange`,this.onFullScreenChange),document.removeEventListener(`msfullscreenchange`,this.onFullScreenChange)}},computed:{slideButtonIcon(){return this.isAutoPlay?`pi pi-pause`:`pi pi-play`},fullScreenIcon(){return`pi ${this.fullScreen?`pi-window-minimize`:`pi-window-maximize`}`}}},R={class:`card`},z=[`src`,`alt`],B={class:`grid gap-4 justify-center`},V=[`src`,`alt`],H={class:`flex items-stretch bg-surface-950 text-white h-10`},U={key:0,class:`flex items-center gap-4 ml-3`},W={class:`text-sm`},G={class:`font-bold text-sm`},K={class:`text-sm`};function q(r,c,d,f,m,_){return g(),t(s,null,[u(S,h(o(r.$attrs)),{default:b(()=>[...c[4]||=[n(`p`,null,`Advanced Galleria implementation with a custom UI.`,-1)]]),_:1},16),u(p,{onLoad:_.loadDemoData},{default:b(()=>[n(`div`,R,[u(T,{ref:`galleria`,activeIndex:m.activeIndex,"onUpdate:activeIndex":c[3]||=e=>m.activeIndex=e,value:m.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:m.showThumbnails,showItemNavigators:!0,showItemNavigatorsOnHover:!0,circular:!0,autoPlay:m.isAutoPlay,transitionInterval:3e3,responsiveOptions:m.responsiveOptions,pt:{root:{class:[{"flex flex-col":m.fullScreen}]},content:{class:[`relative`,{"flex-1 justify-center":m.fullScreen}]},thumbnails:`absolute w-full left-0 bottom-0`}},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:i([{width:m.fullScreen?``:`100%`,display:m.fullScreen?``:`block`}])},null,12,z)]),thumbnail:b(e=>[n(`div`,B,[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,V)])]),footer:b(()=>[n(`div`,H,[n(`button`,{type:`button`,onClick:c[0]||=(...e)=>_.onThumbnailButtonClick&&_.onThumbnailButtonClick(...e),class:`bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3`},[...c[5]||=[n(`i`,{class:`pi pi-th-large`},null,-1)]]),n(`button`,{type:`button`,onClick:c[1]||=(...e)=>_.toggleAutoSlide&&_.toggleAutoSlide(...e),class:`bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3`},[n(`i`,{class:e(_.slideButtonIcon)},null,2)]),m.images?(g(),t(`span`,U,[n(`span`,W,a(m.activeIndex+1)+`/`+a(m.images.length),1),n(`span`,G,a(m.images[m.activeIndex].title),1),n(`span`,K,a(m.images[m.activeIndex].alt),1)])):l(``,!0),n(`button`,{type:`button`,onClick:c[2]||=(...e)=>_.toggleFullScreen&&_.toggleFullScreen(...e),class:`bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3 ml-auto`},[n(`i`,{class:e(_.fullScreenIcon)},null,2)])])]),_:1},8,[`activeIndex`,`value`,`showThumbnails`,`autoPlay`,`responsiveOptions`,`pt`])])]),_:1},8,[`onLoad`]),u(E,{code:m.code,service:[`PhotoService`],dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var J=d(L,[[`render`,q]]),Y={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px"
    :circular="true" :autoPlay="true" :transitionInterval="2000">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px"
            :circular="true" :autoPlay="true" :transitionInterval="2000">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px"
            :circular="true" :autoPlay="true" :transitionInterval="2000">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},X={class:`card`},Z=[`src`,`alt`],Q=[`src`,`alt`];function ne(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`A slideshow implementation is defined by adding `),n(`i`,null,`circular`),r(` and `),n(`i`,null,`autoPlay`),r(` properties.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,X,[u(T,{value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`,circular:!0,autoPlay:!0,transitionInterval:2e3},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Z)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Q)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var re=d(Y,[[`render`,ne]]),ie={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},ae={class:`card`},oe=[`src`,`alt`],se=[`src`,`alt`];function ce(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Galleria requires a `),n(`i`,null,`value`),r(` as a collection of images, `),n(`i`,null,`item`),r(` template for the higher resolution image and `),n(`i`,null,`thumbnail`),r(` template to display as a thumbnail.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,ae,[u(T,{value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,oe)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt},null,8,se)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var le=d(ie,[[`render`,ce]]),ue={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
    </template>
    <template #caption="slotProps">
        <div class="text-xl mb-2 font-bold">{{ slotProps.item.title }}</div>
        <p class="text-white">{{ slotProps.item.alt }}</p>
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
            <template #caption="slotProps">
                <div class="text-xl mb-2 font-bold">{{ slotProps.item.title }}</div>
                <p class="text-white">{{ slotProps.item.alt }}</p>
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
            <template #caption="slotProps">
                <div class="text-xl mb-2 font-bold">{{ slotProps.item.title }}</div>
                <p class="text-white">{{ slotProps.item.alt }}</p>
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},de={class:`card`},fe=[`src`,`alt`],pe=[`src`,`alt`],me={class:`text-xl mb-2 font-bold`},he={class:`text-white`};function ge(e,i,c,l,d,f){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Description of an image is specified with the `),n(`i`,null,`caption`),r(` property that takes the displayed object and returns content.`)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[n(`div`,de,[u(T,{value:d.images,responsiveOptions:d.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,fe)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,pe)]),caption:b(e=>[n(`div`,me,a(e.item.title),1),n(`p`,he,a(e.item.alt),1)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:d.code,service:[`PhotoService`]},null,8,[`code`])],64)}var _e=d(ue,[[`render`,ge]]),ve={data(){return{images:null,activeIndex:2,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<div>
    <Button icon="pi pi-minus" @click="prev" />
    <Button icon="pi pi-plus" @click="next" severity="secondary" class="ml-2" />
</div>

<Galleria v-model:activeIndex="activeIndex" :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <div class="mb-4">
            <Button icon="pi pi-minus" @click="prev" />
            <Button icon="pi pi-plus" @click="next" severity="secondary" class="ml-2" />
        </div>

        <Galleria v-model:activeIndex="activeIndex" :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            activeIndex: 2,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    },
    methods: {
        next() {
            this.activeIndex = this.activeIndex === this.images.length - 1 ? this.images.length - 1 : this.activeIndex + 1;
        },
        prev() {
            this.activeIndex = this.activeIndex === 0 ? 0 : this.activeIndex - 1;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="mb-4">
            <Button icon="pi pi-minus" @click="prev" />
            <Button icon="pi pi-plus" @click="next" severity="secondary" class="ml-2" />
        </div>

        <Galleria v-model:activeIndex="activeIndex" :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const activeIndex = ref(2);
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);

const next = () => {
    activeIndex.value = activeIndex.value === images.value.length - 1 ? images.value.length - 1 : activeIndex.value + 1;
};
const prev = () => {
    activeIndex.value = activeIndex.value === 0 ? 0 : activeIndex.value - 1;
};
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)},next(){this.activeIndex=this.activeIndex===this.images.length-1?this.images.length-1:this.activeIndex+1},prev(){this.activeIndex=this.activeIndex===0?0:this.activeIndex-1}}},ye={class:`card`},be={class:`mb-4`},xe=[`src`,`alt`],Se=[`src`,`alt`];function Ce(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[1]||=[n(`p`,null,[r(`Galleria can be controlled programmatically using a binding to `),n(`i`,null,`activeIndex`),r(`.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,ye,[n(`div`,be,[u(y,{icon:`pi pi-minus`,onClick:d.prev},null,8,[`onClick`]),u(y,{icon:`pi pi-plus`,onClick:d.next,severity:`secondary`,class:`ml-2`},null,8,[`onClick`])]),u(T,{activeIndex:l.activeIndex,"onUpdate:activeIndex":i[0]||=e=>l.activeIndex=e,value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,xe)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt},null,8,Se)]),_:1},8,[`activeIndex`,`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var we=d(ve,[[`render`,Ce]]),Te={data(){return{code:{basic:`
import Galleria from '@wawjs/vue-prime/galleria';
`}}}};function Ee(e,n,r,i,a,c){return g(),t(s,null,[u(S,h(o(e.$attrs)),null,16),u(E,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var De=d(Te,[[`render`,Ee]]),Oe={data(){return{images:null,position:`bottom`,positionOptions:[{label:`Bottom`,value:`bottom`},{label:`Top`,value:`top`},{label:`Left`,value:`left`},{label:`Right`,value:`right`}],responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :thumbnailsPosition="position" containerStyle="max-width: 640px">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <div class="grid gap-4 justify-center">
            <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
        </div>
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-4 mb-8">
            <div v-for="option in positionOptions" :key="option.label" class="flex items-center">
                <RadioButton v-model="position" :inputId="option.label" name="option" :value="option.value" />
                <label :for="option.label" class="ml-2"> {{ option.label }} </label>
            </div>
        </div>
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :thumbnailsPosition="position" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <div class="grid gap-4 justify-center">
                    <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
                </div>
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            position: 'bottom',
            positionOptions: [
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
            ],
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-4 mb-8">
            <div v-for="option in positionOptions" :key="option.label" class="flex items-center">
                <RadioButton v-model="position" :inputId="option.label" name="option" :value="option.value" />
                <label :for="option.label" class="ml-2"> {{ option.label }} </label>
            </div>
        </div>
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="4" :thumbnailsPosition="position" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <div class="grid gap-4 justify-center">
                    <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
                </div>
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

const images = ref();
const position = ref('bottom');
const positionOptions = ref([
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
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},ke={class:`card`},Ae={class:`flex flex-wrap gap-4 mb-8`},je=[`for`],Me=[`src`,`alt`],Ne={class:`grid gap-4 justify-center`},Pe=[`src`,`alt`];function Fe(e,r,i,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...r[1]||=[n(`p`,null,`Thumbnails represent a smaller version of the actual content.`,-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,ke,[n(`div`,Ae,[(g(!0),t(s,null,f(l.positionOptions,e=>(g(),t(`div`,{key:e.label,class:`flex items-center`},[u(D,{modelValue:l.position,"onUpdate:modelValue":r[0]||=e=>l.position=e,inputId:e.label,name:`option`,value:e.value},null,8,[`modelValue`,`inputId`,`value`]),n(`label`,{for:e.label,class:`ml-2`},a(e.label),9,je)]))),128))]),u(T,{value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,thumbnailsPosition:l.position,containerStyle:`max-width: 640px`},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Me)]),thumbnail:b(e=>[n(`div`,Ne,[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Pe)])]),_:1},8,[`value`,`responsiveOptions`,`thumbnailsPosition`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Ie=d(Oe,[[`render`,Fe]]),Le={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},Re={class:`card`},ze=[`src`,`alt`],Be=[`src`,`alt`];function Ve(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Settings per screen size is defined via the `),n(`i`,null,`responsiveOptions`),r(` property.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,Re,[u(T,{value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,ze)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Be)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var He=d(Le,[[`render`,Ve]]),Ue={data(){return{images:null,activeIndex:0,responsiveOptions:[{breakpoint:`1024px`,numVisible:5},{breakpoint:`768px`,numVisible:3},{breakpoint:`560px`,numVisible:1}],displayCustom:!1,code:{basic:`
<Galleria v-model:activeIndex="activeIndex" v-model:visible="displayCustom" :value="images" :responsiveOptions="responsiveOptions" :numVisible="7"
    containerStyle="max-width: 850px" :circular="true" :fullScreen="true" :showItemNavigators="true" :showThumbnails="false">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card flex justify-center">
        <Galleria v-model:activeIndex="activeIndex" v-model:visible="displayCustom" :value="images" :responsiveOptions="responsiveOptions" :numVisible="7"
            containerStyle="max-width: 850px" :circular="true" :fullScreen="true" :showItemNavigators="true" :showThumbnails="false">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>

        <div v-if="images" class="grid grid-cols-12 gap-4" style="max-width: 400px">
            <div v-for="(image, index) of images" :key="index" class="col-span-4">
                <img :src="image.thumbnailImageSrc" :alt="image.alt" style="cursor: pointer" @click="imageClick(index)" />
            </div>
        </div>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            activeIndex: 0,
            responsiveOptions: [
                {
                    breakpoint: '1024px',
                    numVisible: 5
                },
                {
                    breakpoint: '768px',
                    numVisible: 3
                },
                {
                    breakpoint: '560px',
                    numVisible: 1
                }
            ],
            displayCustom: false
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    },
    methods: {
        imageClick(index) {
            this.activeIndex = index;
            this.displayCustom = true;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Galleria v-model:activeIndex="activeIndex" v-model:visible="displayCustom" :value="images" :responsiveOptions="responsiveOptions" :numVisible="7"
            containerStyle="max-width: 850px" :circular="true" :fullScreen="true" :showItemNavigators="true" :showThumbnails="false">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>

        <div v-if="images" class="grid grid-cols-12 gap-4" style="max-width: 400px">
            <div v-for="(image, index) of images" :key="index" class="col-span-4">
                <img :src="image.thumbnailImageSrc" :alt="image.alt" style="cursor: pointer" @click="imageClick(index)" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const activeIndex = ref(0);
const responsiveOptions = ref([
    {
        breakpoint: '1024px',
        numVisible: 5
    },
    {
        breakpoint: '768px',
        numVisible: 3
    },
    {
        breakpoint: '560px',
        numVisible: 1
    }
]);
const displayCustom = ref(false);

const imageClick = (index) => {
    activeIndex.value = index;
    displayCustom.value = true;
};
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)},imageClick(e){this.activeIndex=e,this.displayCustom=!0}}},We={class:`card flex justify-center`},Ge=[`src`,`alt`],Ke=[`src`,`alt`],qe={key:0,class:`grid grid-cols-12 gap-4`,style:{"max-width":`400px`}},Je=[`src`,`alt`,`onClick`];function Ye(e,i,a,c,d,m){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[2]||=[n(`p`,null,[r(`Using `),n(`i`,null,`activeIndex`),r(`, Galleria is displayed with a specific initial image.`)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[n(`div`,We,[u(T,{activeIndex:d.activeIndex,"onUpdate:activeIndex":i[0]||=e=>d.activeIndex=e,visible:d.displayCustom,"onUpdate:visible":i[1]||=e=>d.displayCustom=e,value:d.images,responsiveOptions:d.responsiveOptions,numVisible:7,containerStyle:`max-width: 850px`,circular:!0,fullScreen:!0,showItemNavigators:!0,showThumbnails:!1},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Ge)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Ke)]),_:1},8,[`activeIndex`,`visible`,`value`,`responsiveOptions`]),d.images?(g(),t(`div`,qe,[(g(!0),t(s,null,f(d.images,(e,r)=>(g(),t(`div`,{key:r,class:`col-span-4`},[n(`img`,{src:e.thumbnailImageSrc,alt:e.alt,style:{cursor:`pointer`},onClick:e=>m.imageClick(r)},null,8,Je)]))),128))])):l(``,!0)])]),_:1},8,[`onLoad`]),u(E,{code:d.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Xe=d(Ue,[[`render`,Ye]]),Ze={data(){return{images:null,responsiveOptions:[{breakpoint:`1500px`,numVisible:5},{breakpoint:`1024px`,numVisible:3},{breakpoint:`768px`,numVisible:2},{breakpoint:`560px`,numVisible:1}],displayBasic:!1,code:{basic:`
<Galleria v-model:visible="displayBasic" :value="images" :responsiveOptions="responsiveOptions" :numVisible="9" containerStyle="max-width: 50%" :circular="true" :fullScreen="true" :showItemNavigators="true">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
    </template>
</Galleria>

<Button label="Show" icon="pi pi-external-link" @click="displayBasic = true" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Galleria v-model:visible="displayBasic" :value="images" :responsiveOptions="responsiveOptions" :numVisible="9" containerStyle="max-width: 50%" :circular="true" :fullScreen="true" :showItemNavigators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>

        <Button label="Show" icon="pi pi-external-link" @click="displayBasic = true" />
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1500px',
                    numVisible: 5
                },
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
            ],
            displayBasic: false
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Galleria v-model:visible="displayBasic" :value="images" :responsiveOptions="responsiveOptions" :numVisible="9" containerStyle="max-width: 50%" :circular="true" :fullScreen="true" :showItemNavigators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>

        <Button label="Show" icon="pi pi-external-link" @click="displayBasic = true" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1500px',
        numVisible: 5
    },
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
const displayBasic = ref(false);

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
})
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},Qe={class:`card flex justify-center`},$e=[`src`,`alt`],et=[`src`,`alt`];function tt(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[2]||=[n(`p`,null,[r(`Full screen mode is enabled by adding `),n(`i`,null,`fullScreen`),r(` property and and visibility is controlled with a binding to `),n(`i`,null,`visible`),r(` property.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,Qe,[u(T,{visible:l.displayBasic,"onUpdate:visible":i[0]||=e=>l.displayBasic=e,value:l.images,responsiveOptions:l.responsiveOptions,numVisible:9,containerStyle:`max-width: 50%`,circular:!0,fullScreen:!0,showItemNavigators:!0},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,$e)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,et)]),_:1},8,[`visible`,`value`,`responsiveOptions`]),u(y,{label:`Show`,icon:`pi pi-external-link`,onClick:i[1]||=e=>l.displayBasic=!0})])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var nt=d(Ze,[[`render`,tt]]),rt={data(){return{images:null,responsiveOptions:[{breakpoint:`1500px`,numVisible:5},{breakpoint:`1024px`,numVisible:3},{breakpoint:`768px`,numVisible:2},{breakpoint:`560px`,numVisible:1}],displayBasic:!1,code:{basic:`
<Galleria v-model:visible="displayBasic" :value="images" :responsiveOptions="responsiveOptions" :numVisible="9" containerStyle="max-width: 50%" :circular="true" :fullScreen="true" :showItemNavigators="true"  :showThumbnails="false">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
    </template>
</Galleria>

<Button label="Show" icon="pi pi-external-link" @click="displayBasic = true" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Galleria v-model:visible="displayBasic" :value="images" :responsiveOptions="responsiveOptions" :numVisible="9" containerStyle="max-width: 50%" :circular="true" :fullScreen="true" :showItemNavigators="true"  :showThumbnails="false">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>

        <Button label="Show" icon="pi pi-external-link" @click="displayBasic = true" />
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1500px',
                    numVisible: 5
                },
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
            ],
            displayBasic: false
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Galleria v-model:visible="displayBasic" :value="images" :responsiveOptions="responsiveOptions" :numVisible="9" containerStyle="max-width: 50%" :circular="true" :fullScreen="true" :showItemNavigators="true"  :showThumbnails="false">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>

        <Button label="Show" icon="pi pi-external-link" @click="displayBasic = true" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1500px',
        numVisible: 5
    },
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
const displayBasic = ref(false);

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
})
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},it={class:`card flex justify-center`},at=[`src`,`alt`],ot=[`src`,`alt`];function st(e,r,i,a,c,l){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...r[2]||=[n(`p`,null,`Thumbnails can also be hidden in full screen mode.`,-1)]]),_:1},16),u(p,{onLoad:l.loadDemoData},{default:b(()=>[n(`div`,it,[u(T,{visible:c.displayBasic,"onUpdate:visible":r[0]||=e=>c.displayBasic=e,value:c.images,responsiveOptions:c.responsiveOptions,numVisible:9,containerStyle:`max-width: 50%`,circular:!0,fullScreen:!0,showItemNavigators:!0,showThumbnails:!1},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,at)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,ot)]),_:1},8,[`visible`,`value`,`responsiveOptions`]),u(y,{label:`Show`,icon:`pi pi-external-link`,onClick:r[1]||=e=>c.displayBasic=!0})])]),_:1},8,[`onLoad`]),u(E,{code:c.code,service:[`PhotoService`]},null,8,[`code`])],64)}var ct=d(rt,[[`render`,st]]),lt={data(){return{images:null,code:{basic:`
<Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px"
    :showThumbnails="false" :showIndicators="true">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px"
            :showThumbnails="false" :showIndicators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px"
            :showThumbnails="false" :showIndicators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},ut={class:`card`},dt=[`src`,`alt`];function ft(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Indicators are displayed at the bottom by enabling `),n(`i`,null,`showIndicators`),r(` property and interacted with the click event by default.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,ut,[u(T,{value:l.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,dt)]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var pt=d(lt,[[`render`,ft]]),mt={data(){return{images:null,code:{basic:`
<Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px"
    :showThumbnails="false" :showIndicators="true" :changeItemOnIndicatorHover="true">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px"
            :showThumbnails="false" :showIndicators="true" :changeItemOnIndicatorHover="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px"
            :showThumbnails="false" :showIndicators="true" :changeItemOnIndicatorHover="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},ht={class:`card`},gt=[`src`,`alt`];function _t(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Indicators can be activated on hover instead of click if `),n(`i`,null,`changeItemOnIndicatorHover`),r(` is added.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,ht,[u(T,{value:l.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0,changeItemOnIndicatorHover:!0},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,gt)]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var vt=d(mt,[[`render`,_t]]),yt={data(){return{images:null,inside:!1,position:`bottom`,positionOptions:[{label:`Bottom`,value:`bottom`},{label:`Top`,value:`top`},{label:`Left`,value:`left`},{label:`Right`,value:`right`}],code:{basic:`
<Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px" :showThumbnails="false"
    :showIndicators="true" :changeItemOnIndicatorHover="true" :showIndicatorsOnItem="inside" :indicatorsPosition="position">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-4 mb-8">
            <div v-for="option in positionOptions" :key="option.label" class="flex items-center">
                <RadioButton :value="option.value" />
                <label :for="option.label" class="ml-2"> {{ option.label }} </label>
            </div>
        </div>
        <div class="flex items-center mb-8">
            <Checkbox v-model="inside" inputId="inside_cbox" :binary="true"></Checkbox>
            <label for="inside_cbox" class="ml-2"> Inside </label>
        </div>
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px" :showThumbnails="false" :showIndicators="true" :changeItemOnIndicatorHover="true" :showIndicatorsOnItem="inside" :indicatorsPosition="position">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            inside: false,
            position: 'bottom',
            positionOptions: [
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
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-4 mb-8">
            <div v-for="option in positionOptions" :key="option.label" class="flex items-center">
                <RadioButton :value="option.value" />
                <label :for="option.label" class="ml-2"> {{ option.label }} </label>
            </div>
        </div>
        <div class="flex items-center mb-8">
            <Checkbox v-model="inside" inputId="inside_cbox" :binary="true"></Checkbox>
            <label for="inside_cbox" class="ml-2"> Inside </label>
        </div>
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px" :showThumbnails="false"
            :showIndicators="true" :changeItemOnIndicatorHover="true" :showIndicatorsOnItem="inside" :indicatorsPosition="position">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const inside = ref(false);
const position = ref('bottom');
const positionOptions = ref([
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
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},bt={class:`card`},xt={class:`flex flex-wrap gap-4 mb-8`},St=[`for`],Ct={class:`flex items-center mb-8`},wt=[`src`,`alt`];function Tt(e,i,c,l,d,m){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[2]||=[n(`p`,null,[r(`Indicators can be placed at four different sides using the `),n(`i`,null,`indicatorsPosition`),r(` property. In addition, enabling `),n(`i`,null,`showIndicatorsOnItem`),r(` moves the indicators inside the image section.`)],-1)]]),_:1},16),u(p,{onLoad:m.loadDemoData},{default:b(()=>[n(`div`,bt,[n(`div`,xt,[(g(!0),t(s,null,f(d.positionOptions,e=>(g(),t(`div`,{key:e.label,class:`flex items-center`},[u(D,{modelValue:d.position,"onUpdate:modelValue":i[0]||=e=>d.position=e,inputId:e.label,name:`option`,value:e.value},null,8,[`modelValue`,`inputId`,`value`]),n(`label`,{for:e.label,class:`ml-2`},a(e.label),9,St)]))),128))]),n(`div`,Ct,[u(O,{modelValue:d.inside,"onUpdate:modelValue":i[1]||=e=>d.inside=e,inputId:`inside_cbox`,binary:!0},null,8,[`modelValue`]),i[3]||=n(`label`,{for:`inside_cbox`,class:`ml-2`},` Inside `,-1)]),u(T,{value:d.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0,changeItemOnIndicatorHover:!0,showIndicatorsOnItem:d.inside,indicatorsPosition:d.position},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,wt)]),_:1},8,[`value`,`showIndicatorsOnItem`,`indicatorsPosition`])])]),_:1},8,[`onLoad`]),u(E,{code:d.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Et=d(yt,[[`render`,Tt]]),Dt={data(){return{images:null,code:{basic:`
<Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px" :showThumbnails="false"
    :showIndicators="true" :changeItemOnIndicatorHover="true" :showIndicatorsOnItem="true" indicatorsPosition="left">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #indicator="{ index }">
        <span style="color: '#ffffff', cursor: pointer">{{ index + 1 }}</span>
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px" :showThumbnails="false"
            :showIndicators="true" :changeItemOnIndicatorHover="true" :showIndicatorsOnItem="true" indicatorsPosition="left">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #indicator="{ index }">
                <span style="color: '#ffffff', cursor: pointer">{{ index + 1 }}</span>
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :numVisible="5" containerStyle="max-width: 640px" :showThumbnails="false"
            :showIndicators="true" :changeItemOnIndicatorHover="true" :showIndicatorsOnItem="true" indicatorsPosition="left">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #indicator="{ index }">
                <span style="color: '#ffffff', cursor: pointer">{{ index + 1 }}</span>
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},Ot={class:`card`},kt=[`src`,`alt`],At={style:{color:`#ffffff`,cursor:`pointer`}};function jt(e,i,c,l,d,f){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Indicator content can be customized with the `),n(`i`,null,`indicator`),r(` property that takes an index as a parameter and expects content.`)],-1)]]),_:1},16),u(p,{onLoad:f.loadDemoData},{default:b(()=>[n(`div`,Ot,[u(T,{value:d.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0,changeItemOnIndicatorHover:!0,showIndicatorsOnItem:!0,indicatorsPosition:`left`},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,kt)]),indicator:b(({index:e})=>[n(`span`,At,a(e+1),1)]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),u(E,{code:d.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Mt=d(Dt,[[`render`,jt]]),Nt={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px" :showItemNavigators="true" :showItemNavigatorsOnHover="true">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px" :showItemNavigators="true" :showItemNavigatorsOnHover="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px" :showItemNavigators="true" :showItemNavigatorsOnHover="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},Pt={class:`card`},Ft=[`src`,`alt`],It=[`src`,`alt`];function Lt(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Navigators are displayed on hover only if `),n(`i`,null,`showItemNavigatorsOnHover`),r(` is enabled.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,Pt,[u(T,{value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0,showItemNavigatorsOnHover:!0},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Ft)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,It)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Rt=d(Nt,[[`render`,Lt]]),zt={data(){return{images:null,responsiveOptions:[{breakpoint:`991px`,numVisible:4},{breakpoint:`767px`,numVisible:3},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
    :showItemNavigators="true" :showThumbnails="false" :showItemNavigatorsOnHover="true" :showIndicators="true">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
    </template>
    <template #thumbnail="slotProps">
            <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
            :showItemNavigators="true" :showThumbnails="false" :showItemNavigatorsOnHover="true" :showIndicators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
            </template>
            <template #thumbnail="slotProps">
                    <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '991px',
                    numVisible: 4
                },
                {
                    breakpoint: '767px',
                    numVisible: 3
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
            :showItemNavigators="true" :showThumbnails="false" :showItemNavigatorsOnHover="true" :showIndicators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
            </template>
            <template #thumbnail="slotProps">
                    <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '991px',
        numVisible: 4
    },
    {
        breakpoint: '767px',
        numVisible: 3
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},Bt={class:`card`},Vt=[`src`,`alt`],Ht=[`src`,`alt`];function Ut(e,r,i,a,c,l){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...r[0]||=[n(`p`,null,`Navigators and Indicators can be combined as well.`,-1)]]),_:1},16),u(p,{onLoad:l.loadDemoData},{default:b(()=>[n(`div`,Bt,[u(T,{value:c.images,responsiveOptions:c.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0,showThumbnails:!1,showItemNavigatorsOnHover:!0,showIndicators:!0},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Vt)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Ht)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:c.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Wt=d(zt,[[`render`,Ut]]),Gt={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
    :showItemNavigators="true">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
            :showItemNavigators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '1300px',
                    numVisible: 4
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
            :showItemNavigators="true">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '1300px',
        numVisible: 4
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},Kt={class:`card`},qt=[`src`,`alt`],Jt=[`src`,`alt`];function Yt(e,i,a,c,l,d){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...i[0]||=[n(`p`,null,[r(`Add `),n(`i`,null,`showItemNavigators`),r(` to display navigator elements and the left and right side.`)],-1)]]),_:1},16),u(p,{onLoad:d.loadDemoData},{default:b(()=>[n(`div`,Kt,[u(T,{value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,qt)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Jt)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Xt=d(Gt,[[`render`,Yt]]),Zt={data(){return{images:null,responsiveOptions:[{breakpoint:`991px`,numVisible:4},{breakpoint:`767px`,numVisible:3},{breakpoint:`575px`,numVisible:1}],code:{basic:`
<Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
    :showItemNavigators="true" :showThumbnails="false">
    <template #item="slotProps">
        <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
    </template>
    <template #thumbnail="slotProps">
        <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
    </template>
</Galleria>
`,options:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
            :showItemNavigators="true" :showThumbnails="false">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
            </template>
        </Galleria>
    </div>
</template>

<script>
import { PhotoService } from '@/service/PhotoService';

export default {
    data() {
        return {
            images: null,
            responsiveOptions: [
                {
                    breakpoint: '991px',
                    numVisible: 4
                },
                {
                    breakpoint: '767px',
                    numVisible: 3
                },
                {
                    breakpoint: '575px',
                    numVisible: 1
                }
            ]
        };
    },
    mounted() {
        PhotoService.getImages().then((data) => (this.images = data));
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Galleria :value="images" :responsiveOptions="responsiveOptions" :numVisible="5" :circular="true" containerStyle="max-width: 640px"
            :showItemNavigators="true" :showThumbnails="false">
            <template #item="slotProps">
                <img :src="slotProps.item.itemImageSrc" :alt="slotProps.item.alt" style="width: 100%; display: block;" />
            </template>
            <template #thumbnail="slotProps">
                <img :src="slotProps.item.thumbnailImageSrc" :alt="slotProps.item.alt" style="display: block;" />
            </template>
        </Galleria>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { PhotoService } from '@/service/PhotoService';

onMounted(() => {
    PhotoService.getImages().then((data) => (images.value = data));
});

const images = ref();
const responsiveOptions = ref([
    {
        breakpoint: '991px',
        numVisible: 4
    },
    {
        breakpoint: '767px',
        numVisible: 3
    },
    {
        breakpoint: '575px',
        numVisible: 1
    }
]);
<\/script>
`,data:`
/* PhotoService */
{
    itemImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1.jpg',
    thumbnailImageSrc: 'https://primefaces.org/cdn/primevue/images/galleria/galleria1s.jpg',
    alt: 'Description for Image 1',
    title: 'Title 1'
},
...
        `}}},methods:{loadDemoData(){w.getImages().then(e=>this.images=e)}}},Qt={class:`card`},$t=[`src`,`alt`],en=[`src`,`alt`];function $(e,r,i,a,c,l){return g(),t(s,null,[u(S,h(o(e.$attrs)),{default:b(()=>[...r[0]||=[n(`p`,null,`Simple example with navigators only.`,-1)]]),_:1},16),u(p,{onLoad:l.loadDemoData},{default:b(()=>[n(`div`,Qt,[u(T,{value:c.images,responsiveOptions:c.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0,showThumbnails:!1},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,$t)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,en)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),u(E,{code:c.code,service:[`PhotoService`]},null,8,[`code`])],64)}var tn=d(Zt,[[`render`,$]]),nn={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],docs:[{data:j(`Galleria`),key:`Galleria`}]}},mounted(){w.getImages().then(e=>this.images=e)}},rn=[`src`,`alt`],an=[`src`,`alt`];function on(e,t,r,i,a,o){return g(),c(M,{docs:a.docs},{default:b(()=>[u(T,{value:a.images,responsiveOptions:a.responsiveOptions,showItemNavigators:``,numVisible:5,containerStyle:`max-width: 640px`},{item:b(e=>[n(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,rn)]),thumbnail:b(e=>[n(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt},null,8,an)]),_:1},8,[`value`,`responsiveOptions`])]),_:1},8,[`docs`])}var sn=d(nn,[[`render`,on]]),cn={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:sn},{id:`pt.doc.galleria`,label:`Galleria PT Options`,component:k,data:j(`Galleria`)}]}}},ln={class:`doc-main`};function un(e,r,i,a,o,c){return g(),t(s,null,[n(`div`,ln,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Galleria Pass Through`)],-1),u(x,{docs:o.docs},null,8,[`docs`])]),u(C,{docs:o.docs},null,8,[`docs`])],64)}var dn=d(cn,[[`render`,un]]),fn={};function pn(e,t){return g(),c(S,h(o(e.$attrs)),{default:b(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var mn=d(fn,[[`render`,pn]]),hn={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:k,data:te(`Galleria`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:k,data:A(`Galleria`)},{id:`theming.preset`,label:`Built-in Presets`,component:N,data:`galleria`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:mn}]}]}}},gn={class:`doc-main`};function _n(e,r,i,a,o,c){return g(),t(s,null,[n(`div`,gn,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Galleria Theming`)],-1),u(x,{docs:o.docs},null,8,[`docs`])]),u(C,{docs:o.docs},null,8,[`docs`])],64)}var vn=d(hn,[[`render`,_n]]),yn={data(){return{docs:[{id:`import`,label:`Import`,component:De},{id:`basic`,label:`Basic`,component:le},{id:`controlled`,label:`Controlled`,component:we},{id:`indicator`,label:`Indicator`,description:`Indicators allow quick navigation between the items.`,children:[{id:`indicatorbasic`,label:`Click Event`,component:pt},{id:`indicatorhoverevent`,label:`Hover Event`,component:vt},{id:`indicatorposition`,label:`Position`,component:Et},{id:`indicatortemplate`,label:`Template`,component:Mt}]},{id:`thumbnail`,label:`Thumbnail`,component:Ie},{id:`responsive`,label:`Responsive`,component:He},{id:`fullscreen`,label:`Full Screen`,description:`In fullscreen mode content covers the whole page over a modal layer.`,children:[{id:`fullscreenwiththumbnail`,label:`With Thumbnails`,component:nt},{id:`fullscreenwithoutthumnails`,label:`Without Thumbnails`,component:ct},{id:`fullscreencustom`,label:`Custom Content`,component:Xe}]},{id:`navigator`,label:`Navigator`,description:`Navigators are used to move back and forth between the images.`,children:[{id:`itemthumbnails`,label:`With Thumbnails`,component:Xt},{id:`itemwithouthumbnails`,label:`Without Thumbnails`,component:tn},{id:`itemhover`,label:`Display on Hover`,component:Rt},{id:`indicators`,label:`With Indicators`,component:Wt}]},{id:`autoplay`,label:`AutoPlay`,component:re},{id:`caption`,label:`Caption`,component:_e},{id:`advanced`,label:`Advanced`,component:J},{id:`accessibility`,label:`Accessibility`,component:I}],ptComponent:dn,themingDoc:vn}}};function bn(e,t,n,r,i,a){return g(),c(ee,{title:`Vue Gallery Component`,header:`Galleria`,description:`Galleria is a content gallery component.`,componentDocs:i.docs,apiDocs:[`Galleria`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var xn=d(yn,[[`render`,bn]]);export{xn as default};