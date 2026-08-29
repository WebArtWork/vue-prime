import{B as e,Ft as t,Mt as n,Nt as r,Pt as i,Q as a,R as o,d as s,f as c,k as l,p as u,r as d,u as f,v as p,w as m,y as h}from"./C0jfPRRZ.js";import{t as g}from"./BJe5RCUZ.js";import{t as _}from"./SddbLFyR.js";import{t as v}from"./zgMz05Kp.js";import{t as y}from"./BoFPNNSA.js";import{t as b}from"./BDNMzG2s.js";import{c as x,t as S}from"#entry";import{n as C,r as w,t as T}from"./YJ0vMrr-.js";import{n as E,t as D}from"./UnDkH7mC.js";import{t as O}from"./DL-XYGXz.js";import{n as ee,r as k,t as A}from"./Dnb0vtka.js";import{t as te}from"./CIbnC4CV.js";import{t as j}from"./CiMBWsLk.js";import{t as M}from"./C_XXzfIA.js";var N={};function P(e,t){let n=g,r=w;return o(),s(r,l({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:a(()=>[t[54]||=f(`h3`,null,`Screen Reader`,-1),t[55]||=f(`p`,null,[p(` Galleria uses `),f(`i`,null,`region`),p(` role and since any attribute is passed to the main container element, attributes such as `),f(`i`,null,`aria-label`),p(` and `),f(`i`,null,`aria-roledescription`),p(` can be used as well. The slides container has `),f(`i`,null,`aria-live`),p(` attribute set as "polite" if galleria is not in autoplay mode, otherwise "off" would be the value in autoplay. `)],-1),f(`p`,null,[t[1]||=p(` A slide has a `,-1),t[2]||=f(`i`,null,`group`,-1),t[3]||=p(` role with an aria-label that refers to the `,-1),t[4]||=f(`i`,null,`aria.slideNumber`,-1),t[5]||=p(` property of the `,-1),h(n,{to:`/configuration/#locale`},{default:a(()=>[...t[0]||=[p(`locale`,-1)]]),_:1}),t[6]||=p(` API. Similarly `,-1),t[7]||=f(`i`,null,`aria.slide`,-1),t[8]||=p(` is used as the `,-1),t[9]||=f(`i`,null,`aria-roledescription`,-1),t[10]||=p(` of the item. Inactive slides are hidden from the readers with `,-1),t[11]||=f(`i`,null,`aria-hidden`,-1),t[12]||=p(`. `,-1)]),f(`p`,null,[t[14]||=p(` Next and Previous navigators are button elements with `,-1),t[15]||=f(`i`,null,`aria-label`,-1),t[16]||=p(` attributes referring to the `,-1),t[17]||=f(`i`,null,`aria.prevPageLabel`,-1),t[18]||=p(` and `,-1),t[19]||=f(`i`,null,`aria.nextPageLabel`,-1),t[20]||=p(` properties of the `,-1),h(n,{to:`/configuration/#locale`},{default:a(()=>[...t[13]||=[p(`locale`,-1)]]),_:1}),t[21]||=p(` API by default respectively, you may still use your own aria roles and attributes as any valid attribute is passed to the button elements implicitly by using `,-1),t[22]||=f(`i`,null,`nextButtonProps`,-1),t[23]||=p(` and `,-1),t[24]||=f(`i`,null,`prevButtonProps`,-1),t[25]||=p(`. `,-1)]),f(`p`,null,[t[27]||=p(` Quick navigation elements and thumnbails follow the tab pattern. They are placed inside an element with a `,-1),t[28]||=f(`i`,null,`tablist`,-1),t[29]||=p(` role whereas each item has a `,-1),t[30]||=f(`i`,null,`tab`,-1),t[31]||=p(` role with `,-1),t[32]||=f(`i`,null,`aria-selected`,-1),t[33]||=p(` and `,-1),t[34]||=f(`i`,null,`aria-controls`,-1),t[35]||=p(` attributes. The `,-1),t[36]||=f(`i`,null,`aria-label`,-1),t[37]||=p(` attribute of a quick navigation item refers to the `,-1),t[38]||=f(`i`,null,`aria.pageLabel`,-1),t[39]||=p(` of the `,-1),h(n,{to:`/configuration/#locale`},{default:a(()=>[...t[26]||=[p(`locale`,-1)]]),_:1}),t[40]||=p(` API. Current page is marked with `,-1),t[41]||=f(`i`,null,`aria-current`,-1),t[42]||=p(`. `,-1)]),f(`p`,null,[t[44]||=p(` In full screen mode, modal element uses `,-1),t[45]||=f(`i`,null,`dialog`,-1),t[46]||=p(` role with `,-1),t[47]||=f(`i`,null,`aria-modal`,-1),t[48]||=p(` enabled. The close button retrieves `,-1),t[49]||=f(`i`,null,`aria-label`,-1),t[50]||=p(` from the `,-1),t[51]||=f(`i`,null,`aria.close`,-1),t[52]||=p(` property of the `,-1),h(n,{to:`/configuration/#locale`},{default:a(()=>[...t[43]||=[p(`locale`,-1)]]),_:1}),t[53]||=p(` API. `,-1)]),t[56]||=f(`h3`,null,`Next/Prev Keyboard Support`,-1),t[57]||=f(`div`,{class:`doc-tablewrapper`},[f(`table`,{class:`doc-table`},[f(`thead`,null,[f(`tr`,null,[f(`th`,null,`Key`),f(`th`,null,`Function`)])]),f(`tbody`,null,[f(`tr`,null,[f(`td`,null,[f(`i`,null,`tab`)]),f(`td`,null,`Moves focus through interactive elements in the carousel.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`enter`)]),f(`td`,null,`Activates navigation.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`space`)]),f(`td`,null,`Activates navigation.`)])])])],-1),t[58]||=f(`h3`,null,`Quick Navigation Keyboard Support`,-1),t[59]||=f(`div`,{class:`doc-tablewrapper`},[f(`table`,{class:`doc-table`},[f(`thead`,null,[f(`tr`,null,[f(`th`,null,`Key`),f(`th`,null,`Function`)])]),f(`tbody`,null,[f(`tr`,null,[f(`td`,null,[f(`i`,null,`tab`)]),f(`td`,null,`Moves focus through the active slide link.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`enter`)]),f(`td`,null,`Activates the focused slide link.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`space`)]),f(`td`,null,`Activates the focused slide link.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`right arrow`)]),f(`td`,null,`Moves focus to the next slide link.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`left arrow`)]),f(`td`,null,`Moves focus to the previous slide link.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`home`)]),f(`td`,null,`Moves focus to the first slide link.`)]),f(`tr`,null,[f(`td`,null,[f(`i`,null,`end`)]),f(`td`,null,`Moves focus to the last slide link.`)])])])],-1)]),_:1},16)}var F=b(N,[[`render`,P]]),I={data(){return{images:null,activeIndex:0,showThumbnails:!1,isAutoPlayActive:!0,fullScreen:!1,isAutoPlay:!0,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e),this.bindDocumentListeners()},toggleAutoSlide(){this.isAutoPlay=!this.isAutoPlay},onThumbnailButtonClick(){this.showThumbnails=!this.showThumbnails},toggleFullScreen(){this.fullScreen?this.closeFullScreen():this.openFullScreen()},onFullScreenChange(){this.fullScreen=!this.fullScreen},openFullScreen(){let e=this.$refs.galleria.$el;e.requestFullscreen?e.requestFullscreen():e.mozRequestFullScreen?e.mozRequestFullScreen():e.webkitRequestFullscreen?e.webkitRequestFullscreen():e.msRequestFullscreen&&e.msRequestFullscreen()},closeFullScreen(){document.exitFullscreen?document.exitFullscreen():document.mozCancelFullScreen?document.mozCancelFullScreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.msExitFullscreen&&document.msExitFullscreen()},bindDocumentListeners(){document.addEventListener(`fullscreenchange`,this.onFullScreenChange),document.addEventListener(`mozfullscreenchange`,this.onFullScreenChange),document.addEventListener(`webkitfullscreenchange`,this.onFullScreenChange),document.addEventListener(`msfullscreenchange`,this.onFullScreenChange)},unbindDocumentListeners(){document.removeEventListener(`fullscreenchange`,this.onFullScreenChange),document.removeEventListener(`mozfullscreenchange`,this.onFullScreenChange),document.removeEventListener(`webkitfullscreenchange`,this.onFullScreenChange),document.removeEventListener(`msfullscreenchange`,this.onFullScreenChange)}},computed:{slideButtonIcon(){return this.isAutoPlay?`pi pi-pause`:`pi pi-play`},fullScreenIcon(){return`pi ${this.fullScreen?`pi-window-minimize`:`pi-window-maximize`}`}}},L={class:`card`},R=[`src`,`alt`],z={class:`grid gap-4 justify-center`},B=[`src`,`alt`],V={class:`flex items-stretch bg-surface-950 text-white h-10`},H={key:0,class:`flex items-center gap-4 ml-3`},U={class:`text-sm`},W={class:`font-bold text-sm`},G={class:`text-sm`};function K(e,s,l,p,g,_){let y=w,b=v,S=x,C=O;return o(),u(d,null,[h(y,r(m(e.$attrs)),{default:a(()=>[...s[4]||=[f(`p`,null,`Advanced Galleria implementation with a custom UI.`,-1)]]),_:1},16),h(S,{onLoad:_.loadDemoData},{default:a(()=>[f(`div`,L,[h(b,{ref:`galleria`,activeIndex:g.activeIndex,"onUpdate:activeIndex":s[3]||=e=>g.activeIndex=e,value:g.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:g.showThumbnails,showItemNavigators:!0,showItemNavigatorsOnHover:!0,circular:!0,autoPlay:g.isAutoPlay,transitionInterval:3e3,responsiveOptions:g.responsiveOptions,pt:{root:{class:[{"flex flex-col":g.fullScreen}]},content:{class:[`relative`,{"flex-1 justify-center":g.fullScreen}]},thumbnails:`absolute w-full left-0 bottom-0`}},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:i([{width:g.fullScreen?``:`100%`,display:g.fullScreen?``:`block`}])},null,12,R)]),thumbnail:a(e=>[f(`div`,z,[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,B)])]),footer:a(()=>[f(`div`,V,[f(`button`,{type:`button`,onClick:s[0]||=(...e)=>_.onThumbnailButtonClick&&_.onThumbnailButtonClick(...e),class:`bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3`},[...s[5]||=[f(`i`,{class:`pi pi-th-large`},null,-1)]]),f(`button`,{type:`button`,onClick:s[1]||=(...e)=>_.toggleAutoSlide&&_.toggleAutoSlide(...e),class:`bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3`},[f(`i`,{class:n(_.slideButtonIcon)},null,2)]),g.images?(o(),u(`span`,H,[f(`span`,U,t(g.activeIndex+1)+`/`+t(g.images.length),1),f(`span`,W,t(g.images[g.activeIndex].title),1),f(`span`,G,t(g.images[g.activeIndex].alt),1)])):c(``,!0),f(`button`,{type:`button`,onClick:s[2]||=(...e)=>_.toggleFullScreen&&_.toggleFullScreen(...e),class:`bg-transparent border-none rounded-none hover:bg-white/10 text-white inline-flex justify-center items-center cursor-pointer px-3 ml-auto`},[f(`i`,{class:n(_.fullScreenIcon)},null,2)])])]),_:1},8,[`activeIndex`,`value`,`showThumbnails`,`autoPlay`,`responsiveOptions`,`pt`])])]),_:1},8,[`onLoad`]),h(C,{code:g.code,service:[`PhotoService`],dependencies:{sass:`1.45.0`,"sass-loader":`8.0.2`}},null,8,[`code`])],64)}var q=b(I,[[`render`,K]]),J={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Y={class:`card`},X=[`src`,`alt`],Z=[`src`,`alt`];function Q(e,t,n,i,s,c){let l=w,g=v,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`A slideshow implementation is defined by adding `),f(`i`,null,`circular`),p(` and `),f(`i`,null,`autoPlay`),p(` properties.`)],-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,Y,[h(g,{value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`,circular:!0,autoPlay:!0,transitionInterval:2e3},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,X)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Z)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var ne=b(J,[[`render`,Q]]),re={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},ie={class:`card`},ae=[`src`,`alt`],oe=[`src`,`alt`];function se(e,t,n,i,s,c){let l=w,g=v,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Galleria requires a `),f(`i`,null,`value`),p(` as a collection of images, `),f(`i`,null,`item`),p(` template for the higher resolution image and `),f(`i`,null,`thumbnail`),p(` template to display as a thumbnail.`)],-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,ie,[h(g,{value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,ae)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt},null,8,oe)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var ce=b(re,[[`render`,se]]),le={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},ue={class:`card`},de=[`src`,`alt`],fe=[`src`,`alt`],pe={class:`text-xl mb-2 font-bold`},me={class:`text-white`};function he(e,n,i,s,c,l){let g=w,_=v,y=x,b=O;return o(),u(d,null,[h(g,r(m(e.$attrs)),{default:a(()=>[...n[0]||=[f(`p`,null,[p(`Description of an image is specified with the `),f(`i`,null,`caption`),p(` property that takes the displayed object and returns content.`)],-1)]]),_:1},16),h(y,{onLoad:l.loadDemoData},{default:a(()=>[f(`div`,ue,[h(_,{value:c.images,responsiveOptions:c.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,de)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,fe)]),caption:a(e=>[f(`div`,pe,t(e.item.title),1),f(`p`,me,t(e.item.alt),1)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(b,{code:c.code,service:[`PhotoService`]},null,8,[`code`])],64)}var ge=b(le,[[`render`,he]]),_e={data(){return{images:null,activeIndex:2,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)},next(){this.activeIndex=this.activeIndex===this.images.length-1?this.images.length-1:this.activeIndex+1},prev(){this.activeIndex=this.activeIndex===0?0:this.activeIndex-1}}},ve={class:`card`},ye={class:`mb-4`},be=[`src`,`alt`],xe=[`src`,`alt`];function Se(e,t,n,i,s,c){let l=w,g=S,_=v,y=x,b=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[1]||=[f(`p`,null,[p(`Galleria can be controlled programmatically using a binding to `),f(`i`,null,`activeIndex`),p(`.`)],-1)]]),_:1},16),h(y,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,ve,[f(`div`,ye,[h(g,{icon:`pi pi-minus`,onClick:c.prev},null,8,[`onClick`]),h(g,{icon:`pi pi-plus`,onClick:c.next,severity:`secondary`,class:`ml-2`},null,8,[`onClick`])]),h(_,{activeIndex:s.activeIndex,"onUpdate:activeIndex":t[0]||=e=>s.activeIndex=e,value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,containerStyle:`max-width: 640px`},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,be)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt},null,8,xe)]),_:1},8,[`activeIndex`,`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(b,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Ce=b(_e,[[`render`,Se]]),we={data(){return{code:{basic:`
import Galleria from '@wawjs/vue-prime/galleria';
`}}}};function Te(e,t,n,i,a,s){let c=w,l=O;return o(),u(d,null,[h(c,r(m(e.$attrs)),null,16),h(l,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ee=b(we,[[`render`,Te]]),De={data(){return{images:null,position:`bottom`,positionOptions:[{label:`Bottom`,value:`bottom`},{label:`Top`,value:`top`},{label:`Left`,value:`left`},{label:`Right`,value:`right`}],responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Oe={class:`card`},ke={class:`flex flex-wrap gap-4 mb-8`},Ae=[`for`],je=[`src`,`alt`],Me={class:`grid gap-4 justify-center`},Ne=[`src`,`alt`];function Pe(n,i,s,c,l,p){let g=w,_=y,b=v,S=x,C=O;return o(),u(d,null,[h(g,r(m(n.$attrs)),{default:a(()=>[...i[1]||=[f(`p`,null,`Thumbnails represent a smaller version of the actual content.`,-1)]]),_:1},16),h(S,{onLoad:p.loadDemoData},{default:a(()=>[f(`div`,Oe,[f(`div`,ke,[(o(!0),u(d,null,e(l.positionOptions,e=>(o(),u(`div`,{key:e.label,class:`flex items-center`},[h(_,{modelValue:l.position,"onUpdate:modelValue":i[0]||=e=>l.position=e,inputId:e.label,name:`option`,value:e.value},null,8,[`modelValue`,`inputId`,`value`]),f(`label`,{for:e.label,class:`ml-2`},t(e.label),9,Ae)]))),128))]),h(b,{value:l.images,responsiveOptions:l.responsiveOptions,numVisible:5,thumbnailsPosition:l.position,containerStyle:`max-width: 640px`},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,je)]),thumbnail:a(e=>[f(`div`,Me,[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Ne)])]),_:1},8,[`value`,`responsiveOptions`,`thumbnailsPosition`])])]),_:1},8,[`onLoad`]),h(C,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Fe=b(De,[[`render`,Pe]]),Ie={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Le={class:`card`},Re=[`src`,`alt`],ze=[`src`,`alt`];function Be(e,t,n,i,s,c){let l=w,g=v,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Settings per screen size is defined via the `),f(`i`,null,`responsiveOptions`),p(` property.`)],-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,Le,[h(g,{value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Re)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,ze)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Ve=b(Ie,[[`render`,Be]]),He={data(){return{images:null,activeIndex:0,responsiveOptions:[{breakpoint:`1024px`,numVisible:5},{breakpoint:`768px`,numVisible:3},{breakpoint:`560px`,numVisible:1}],displayCustom:!1,code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)},imageClick(e){this.activeIndex=e,this.displayCustom=!0}}},Ue={class:`card flex justify-center`},We=[`src`,`alt`],Ge=[`src`,`alt`],Ke={key:0,class:`grid grid-cols-12 gap-4`,style:{"max-width":`400px`}},qe=[`src`,`alt`,`onClick`];function Je(t,n,i,s,l,g){let _=w,y=v,b=x,S=O;return o(),u(d,null,[h(_,r(m(t.$attrs)),{default:a(()=>[...n[2]||=[f(`p`,null,[p(`Using `),f(`i`,null,`activeIndex`),p(`, Galleria is displayed with a specific initial image.`)],-1)]]),_:1},16),h(b,{onLoad:g.loadDemoData},{default:a(()=>[f(`div`,Ue,[h(y,{activeIndex:l.activeIndex,"onUpdate:activeIndex":n[0]||=e=>l.activeIndex=e,visible:l.displayCustom,"onUpdate:visible":n[1]||=e=>l.displayCustom=e,value:l.images,responsiveOptions:l.responsiveOptions,numVisible:7,containerStyle:`max-width: 850px`,circular:!0,fullScreen:!0,showItemNavigators:!0,showThumbnails:!1},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,We)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Ge)]),_:1},8,[`activeIndex`,`visible`,`value`,`responsiveOptions`]),l.images?(o(),u(`div`,Ke,[(o(!0),u(d,null,e(l.images,(e,t)=>(o(),u(`div`,{key:t,class:`col-span-4`},[f(`img`,{src:e.thumbnailImageSrc,alt:e.alt,style:{cursor:`pointer`},onClick:e=>g.imageClick(t)},null,8,qe)]))),128))])):c(``,!0)])]),_:1},8,[`onLoad`]),h(S,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Ye=b(He,[[`render`,Je]]),Xe={data(){return{images:null,responsiveOptions:[{breakpoint:`1500px`,numVisible:5},{breakpoint:`1024px`,numVisible:3},{breakpoint:`768px`,numVisible:2},{breakpoint:`560px`,numVisible:1}],displayBasic:!1,code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Ze={class:`card flex justify-center`},Qe=[`src`,`alt`],$e=[`src`,`alt`];function et(e,t,n,i,s,c){let l=w,g=v,_=S,y=x,b=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[2]||=[f(`p`,null,[p(`Full screen mode is enabled by adding `),f(`i`,null,`fullScreen`),p(` property and and visibility is controlled with a binding to `),f(`i`,null,`visible`),p(` property.`)],-1)]]),_:1},16),h(y,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,Ze,[h(g,{visible:s.displayBasic,"onUpdate:visible":t[0]||=e=>s.displayBasic=e,value:s.images,responsiveOptions:s.responsiveOptions,numVisible:9,containerStyle:`max-width: 50%`,circular:!0,fullScreen:!0,showItemNavigators:!0},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Qe)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,$e)]),_:1},8,[`visible`,`value`,`responsiveOptions`]),h(_,{label:`Show`,icon:`pi pi-external-link`,onClick:t[1]||=e=>s.displayBasic=!0})])]),_:1},8,[`onLoad`]),h(b,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var tt=b(Xe,[[`render`,et]]),nt={data(){return{images:null,responsiveOptions:[{breakpoint:`1500px`,numVisible:5},{breakpoint:`1024px`,numVisible:3},{breakpoint:`768px`,numVisible:2},{breakpoint:`560px`,numVisible:1}],displayBasic:!1,code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},rt={class:`card flex justify-center`},it=[`src`,`alt`],at=[`src`,`alt`];function ot(e,t,n,i,s,c){let l=w,p=v,g=S,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[2]||=[f(`p`,null,`Thumbnails can also be hidden in full screen mode.`,-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,rt,[h(p,{visible:s.displayBasic,"onUpdate:visible":t[0]||=e=>s.displayBasic=e,value:s.images,responsiveOptions:s.responsiveOptions,numVisible:9,containerStyle:`max-width: 50%`,circular:!0,fullScreen:!0,showItemNavigators:!0,showThumbnails:!1},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,it)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,at)]),_:1},8,[`visible`,`value`,`responsiveOptions`]),h(g,{label:`Show`,icon:`pi pi-external-link`,onClick:t[1]||=e=>s.displayBasic=!0})])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var st=b(nt,[[`render`,ot]]),ct={data(){return{images:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},lt={class:`card`},ut=[`src`,`alt`];function dt(e,t,n,i,s,c){let l=w,g=v,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Indicators are displayed at the bottom by enabling `),f(`i`,null,`showIndicators`),p(` property and interacted with the click event by default.`)],-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,lt,[h(g,{value:s.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,ut)]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var ft=b(ct,[[`render`,dt]]),pt={data(){return{images:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},mt={class:`card`},ht=[`src`,`alt`];function gt(e,t,n,i,s,c){let l=w,g=v,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Indicators can be activated on hover instead of click if `),f(`i`,null,`changeItemOnIndicatorHover`),p(` is added.`)],-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,mt,[h(g,{value:s.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0,changeItemOnIndicatorHover:!0},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,ht)]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var _t=b(pt,[[`render`,gt]]),vt={data(){return{images:null,inside:!1,position:`bottom`,positionOptions:[{label:`Bottom`,value:`bottom`},{label:`Top`,value:`top`},{label:`Left`,value:`left`},{label:`Right`,value:`right`}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},yt={class:`card`},bt={class:`flex flex-wrap gap-4 mb-8`},xt=[`for`],St={class:`flex items-center mb-8`},Ct=[`src`,`alt`];function wt(n,i,s,c,l,g){let b=w,S=y,C=_,T=v,E=x,D=O;return o(),u(d,null,[h(b,r(m(n.$attrs)),{default:a(()=>[...i[2]||=[f(`p`,null,[p(`Indicators can be placed at four different sides using the `),f(`i`,null,`indicatorsPosition`),p(` property. In addition, enabling `),f(`i`,null,`showIndicatorsOnItem`),p(` moves the indicators inside the image section.`)],-1)]]),_:1},16),h(E,{onLoad:g.loadDemoData},{default:a(()=>[f(`div`,yt,[f(`div`,bt,[(o(!0),u(d,null,e(l.positionOptions,e=>(o(),u(`div`,{key:e.label,class:`flex items-center`},[h(S,{modelValue:l.position,"onUpdate:modelValue":i[0]||=e=>l.position=e,inputId:e.label,name:`option`,value:e.value},null,8,[`modelValue`,`inputId`,`value`]),f(`label`,{for:e.label,class:`ml-2`},t(e.label),9,xt)]))),128))]),f(`div`,St,[h(C,{modelValue:l.inside,"onUpdate:modelValue":i[1]||=e=>l.inside=e,inputId:`inside_cbox`,binary:!0},null,8,[`modelValue`]),i[3]||=f(`label`,{for:`inside_cbox`,class:`ml-2`},` Inside `,-1)]),h(T,{value:l.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0,changeItemOnIndicatorHover:!0,showIndicatorsOnItem:l.inside,indicatorsPosition:l.position},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Ct)]),_:1},8,[`value`,`showIndicatorsOnItem`,`indicatorsPosition`])])]),_:1},8,[`onLoad`]),h(D,{code:l.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Tt=b(vt,[[`render`,wt]]),Et={data(){return{images:null,code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Dt={class:`card`},Ot=[`src`,`alt`],kt={style:{color:`#ffffff`,cursor:`pointer`}};function At(e,n,i,s,c,l){let g=w,_=v,y=x,b=O;return o(),u(d,null,[h(g,r(m(e.$attrs)),{default:a(()=>[...n[0]||=[f(`p`,null,[p(`Indicator content can be customized with the `),f(`i`,null,`indicator`),p(` property that takes an index as a parameter and expects content.`)],-1)]]),_:1},16),h(y,{onLoad:l.loadDemoData},{default:a(()=>[f(`div`,Dt,[h(_,{value:c.images,numVisible:5,containerStyle:`max-width: 640px`,showThumbnails:!1,showIndicators:!0,changeItemOnIndicatorHover:!0,showIndicatorsOnItem:!0,indicatorsPosition:`left`},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Ot)]),indicator:a(({index:e})=>[f(`span`,kt,t(e+1),1)]),_:1},8,[`value`])])]),_:1},8,[`onLoad`]),h(b,{code:c.code,service:[`PhotoService`]},null,8,[`code`])],64)}var jt=b(Et,[[`render`,At]]),Mt={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Nt={class:`card`},Pt=[`src`,`alt`],Ft=[`src`,`alt`];function It(e,t,n,i,s,c){let l=w,g=v,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Navigators are displayed on hover only if `),f(`i`,null,`showItemNavigatorsOnHover`),p(` is enabled.`)],-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,Nt,[h(g,{value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0,showItemNavigatorsOnHover:!0},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Pt)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Ft)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Lt=b(Mt,[[`render`,It]]),Rt={data(){return{images:null,responsiveOptions:[{breakpoint:`991px`,numVisible:4},{breakpoint:`767px`,numVisible:3},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},zt={class:`card`},Bt=[`src`,`alt`],Vt=[`src`,`alt`];function Ht(e,t,n,i,s,c){let l=w,p=v,g=x,_=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,`Navigators and Indicators can be combined as well.`,-1)]]),_:1},16),h(g,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,zt,[h(p,{value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0,showThumbnails:!1,showItemNavigatorsOnHover:!0,showIndicators:!0},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Bt)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,Vt)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(_,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Ut=b(Rt,[[`render`,Ht]]),Wt={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Gt={class:`card`},Kt=[`src`,`alt`],qt=[`src`,`alt`];function Jt(e,t,n,i,s,c){let l=w,g=v,_=x,y=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(`Add `),f(`i`,null,`showItemNavigators`),p(` to display navigator elements and the left and right side.`)],-1)]]),_:1},16),h(_,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,Gt,[h(g,{value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Kt)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,qt)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(y,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var Yt=b(Wt,[[`render`,Jt]]),Xt={data(){return{images:null,responsiveOptions:[{breakpoint:`991px`,numVisible:4},{breakpoint:`767px`,numVisible:3},{breakpoint:`575px`,numVisible:1}],code:{basic:`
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
        `}}},methods:{loadDemoData(){M.getImages().then(e=>this.images=e)}}},Zt={class:`card`},Qt=[`src`,`alt`],$t=[`src`,`alt`];function en(e,t,n,i,s,c){let l=w,p=v,g=x,_=O;return o(),u(d,null,[h(l,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,`Simple example with navigators only.`,-1)]]),_:1},16),h(g,{onLoad:c.loadDemoData},{default:a(()=>[f(`div`,Zt,[h(p,{value:s.images,responsiveOptions:s.responsiveOptions,numVisible:5,circular:!0,containerStyle:`max-width: 640px`,showItemNavigators:!0,showThumbnails:!1},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`,display:`block`}},null,8,Qt)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt,style:{display:`block`}},null,8,$t)]),_:1},8,[`value`,`responsiveOptions`])])]),_:1},8,[`onLoad`]),h(_,{code:s.code,service:[`PhotoService`]},null,8,[`code`])],64)}var $=b(Xt,[[`render`,en]]),tn={data(){return{images:null,responsiveOptions:[{breakpoint:`1300px`,numVisible:4},{breakpoint:`575px`,numVisible:1}],docs:[{data:A(`Galleria`),key:`Galleria`}]}},mounted(){M.getImages().then(e=>this.images=e)}},nn=[`src`,`alt`],rn=[`src`,`alt`];function an(e,t,n,r,i,c){let l=v,u=te;return o(),s(u,{docs:i.docs},{default:a(()=>[h(l,{value:i.images,responsiveOptions:i.responsiveOptions,showItemNavigators:``,numVisible:5,containerStyle:`max-width: 640px`},{item:a(e=>[f(`img`,{src:e.item.itemImageSrc,alt:e.item.alt,style:{width:`100%`}},null,8,nn)]),thumbnail:a(e=>[f(`img`,{src:e.item.thumbnailImageSrc,alt:e.item.alt},null,8,rn)]),_:1},8,[`value`,`responsiveOptions`])]),_:1},8,[`docs`])}var on=b(tn,[[`render`,an]]),sn={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:on},{id:`pt.doc.galleria`,label:`Galleria PT Options`,component:E,data:A(`Galleria`)}]}}},cn={class:`doc-main`};function ln(e,t,n,r,i,a){let s=C,c=T;return o(),u(d,null,[f(`div`,cn,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`Galleria Pass Through`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var un=b(sn,[[`render`,ln]]),dn={};function fn(e,t){let n=w;return o(),s(n,r(m(e.$attrs)),{default:a(()=>[...t[0]||=[f(`p`,null,[p(` Visit `),f(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),p(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var pn=b(dn,[[`render`,fn]]),mn={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:ee(`Galleria`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:k(`Galleria`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`galleria`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:pn}]}]}}},hn={class:`doc-main`};function gn(e,t,n,r,i,a){let s=C,c=T;return o(),u(d,null,[f(`div`,hn,[t[0]||=f(`div`,{class:`doc-intro`},[f(`h1`,null,`Galleria Theming`)],-1),h(s,{docs:i.docs},null,8,[`docs`])]),h(c,{docs:i.docs},null,8,[`docs`])],64)}var _n=b(mn,[[`render`,gn]]),vn={data(){return{docs:[{id:`import`,label:`Import`,component:Ee},{id:`basic`,label:`Basic`,component:ce},{id:`controlled`,label:`Controlled`,component:Ce},{id:`indicator`,label:`Indicator`,description:`Indicators allow quick navigation between the items.`,children:[{id:`indicatorbasic`,label:`Click Event`,component:ft},{id:`indicatorhoverevent`,label:`Hover Event`,component:_t},{id:`indicatorposition`,label:`Position`,component:Tt},{id:`indicatortemplate`,label:`Template`,component:jt}]},{id:`thumbnail`,label:`Thumbnail`,component:Fe},{id:`responsive`,label:`Responsive`,component:Ve},{id:`fullscreen`,label:`Full Screen`,description:`In fullscreen mode content covers the whole page over a modal layer.`,children:[{id:`fullscreenwiththumbnail`,label:`With Thumbnails`,component:tt},{id:`fullscreenwithoutthumnails`,label:`Without Thumbnails`,component:st},{id:`fullscreencustom`,label:`Custom Content`,component:Ye}]},{id:`navigator`,label:`Navigator`,description:`Navigators are used to move back and forth between the images.`,children:[{id:`itemthumbnails`,label:`With Thumbnails`,component:Yt},{id:`itemwithouthumbnails`,label:`Without Thumbnails`,component:$},{id:`itemhover`,label:`Display on Hover`,component:Lt},{id:`indicators`,label:`With Indicators`,component:Ut}]},{id:`autoplay`,label:`AutoPlay`,component:ne},{id:`caption`,label:`Caption`,component:ge},{id:`advanced`,label:`Advanced`,component:q},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:un,themingDoc:_n}}};function yn(e,t,n,r,i,a){let c=D;return o(),s(c,{title:`Vue Gallery Component`,header:`Galleria`,description:`Galleria is a content gallery component.`,componentDocs:i.docs,apiDocs:[`Galleria`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var bn=b(vn,[[`render`,yn]]);export{bn as default};