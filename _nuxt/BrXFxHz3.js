//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./L2Wj9kN3.js";import{B as n,Dt as r,Gn as i,Hn as a,Ht as o,Rn as s,Un as c,Wn as l,Yn as u,_ as d,br as f,c as p,dr as m,dt as h,en as g,hr as _,in as ee,jn as v,lr as y,nr as b,pr as x,s as S,ut as C,wt as w,xt as T,yr as E,yt as D}from"#entry";import{t as O}from"./zMEd-X4m.js";import{t as k}from"./C8I1R7C6.js";import{n as A,t as te}from"./D04DGCc0.js";import{t as j}from"./ZK_P3ndf.js";import{t as M}from"./rKjem17g.js";import{t as N}from"./9Y4ldy5Y.js";import{t as P}from"./gw4eq4RD.js";import{t as F}from"./BIC9gvSc.js";import{t as I}from"./khsdK3sM.js";var L=n.extend({name:`galleria`,style:`
    .p-galleria {
        overflow: hidden;
        border-style: solid;
        border-width: dt('galleria.border.width');
        border-color: dt('galleria.border.color');
        border-radius: dt('galleria.border.radius');
    }

    .p-galleria-content {
        display: flex;
        flex-direction: column;
    }

    .p-galleria-items-container {
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .p-galleria-items {
        position: relative;
        display: flex;
        height: 100%;
    }

    .p-galleria-nav-button {
        position: absolute !important;
        top: 50%;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        background: dt('galleria.nav.button.background');
        color: dt('galleria.nav.button.color');
        width: dt('galleria.nav.button.size');
        height: dt('galleria.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        margin: calc(-1 * calc(dt('galleria.nav.button.size')) / 2) dt('galleria.nav.button.gutter') 0 dt('galleria.nav.button.gutter');
        padding: 0;
        user-select: none;
        border: 0 none;
        cursor: pointer;
        outline-color: transparent;
    }

    .p-galleria-nav-button:not(.p-disabled):hover {
        background: dt('galleria.nav.button.hover.background');
        color: dt('galleria.nav.button.hover.color');
    }

    .p-galleria-nav-button:not(.p-disabled):focus-visible {
        box-shadow: dt('galleria.nav.button.focus.ring.shadow');
        outline: dt('galleria.nav.button.focus.ring.width') dt('galleria.nav.button.focus.ring.style') dt('galleria.nav.button.focus.ring.color');
        outline-offset: dt('galleria.nav.button.focus.ring.offset');
    }

    .p-galleria-next-icon,
    .p-galleria-prev-icon {
        font-size: dt('galleria.nav.icon.size');
        width: dt('galleria.nav.icon.size');
        height: dt('galleria.nav.icon.size');
    }

    .p-galleria-prev-button {
        border-radius: dt('galleria.nav.button.prev.border.radius');
        left: 0;
    }

    .p-galleria-next-button {
        border-radius: dt('galleria.nav.button.next.border.radius');
        right: 0;
    }

    .p-galleria-prev-button:dir(rtl) {
        left: auto;
        right: 0;
        transform: rotate(180deg);
    }

    .p-galleria-next-button:dir(rtl) {
        right: auto;
        left: 0;
        transform: rotate(180deg);
    }

    .p-galleria-item {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        width: 100%;
    }

    .p-galleria-hover-navigators .p-galleria-nav-button {
        pointer-events: none;
        opacity: 0;
        transition: opacity dt('galleria.transition.duration') ease-in-out;
    }

    .p-galleria-hover-navigators .p-galleria-items-container:hover .p-galleria-nav-button {
        pointer-events: all;
        opacity: 1;
    }

    .p-galleria-hover-navigators .p-galleria-items-container:hover .p-galleria-nav-button.p-disabled {
        pointer-events: none;
    }

    .p-galleria-caption {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        background: dt('galleria.caption.background');
        color: dt('galleria.caption.color');
        padding: dt('galleria.caption.padding');
    }

    .p-galleria-thumbnails {
        display: flex;
        flex-direction: column;
        overflow: auto;
        flex-shrink: 0;
    }

    .p-galleria-thumbnail-nav-button {
        align-self: center;
        flex: 0 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        position: relative;
        margin: 0 dt('galleria.thumbnail.nav.button.gutter');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        background: transparent;
        color: dt('galleria.thumbnail.nav.button.color');
        width: dt('galleria.thumbnail.nav.button.size');
        height: dt('galleria.thumbnail.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.thumbnail.nav.button.border.radius');
    }

    .p-galleria-thumbnail-nav-button:hover {
        background: dt('galleria.thumbnail.nav.button.hover.background');
        color: dt('galleria.thumbnail.nav.button.hover.color');
    }

    .p-galleria-thumbnail-nav-button:focus-visible {
        box-shadow: dt('galleria.thumbnail.nav.button.focus.ring.shadow');
        outline: dt('galleria.thumbnail.nav.button.focus.ring.width') dt('galleria.thumbnail.nav.button.focus.ring.style') dt('galleria.thumbnail.nav.button.focus.ring.color');
        outline-offset: dt('galleria.thumbnail.nav.button.focus.ring.offset');
    }

    .p-galleria-thumbnail-nav-button .p-galleria-thumbnail-next-icon,
    .p-galleria-thumbnail-nav-button .p-galleria-thumbnail-prev-icon {
        font-size: dt('galleria.thumbnail.nav.button.icon.size');
        width: dt('galleria.thumbnail.nav.button.icon.size');
        height: dt('galleria.thumbnail.nav.button.icon.size');
    }

    .p-galleria-thumbnails-content {
        display: flex;
        flex-direction: row;
        background: dt('galleria.thumbnails.content.background');
        padding: dt('galleria.thumbnails.content.padding');
    }

    .p-galleria-thumbnails-viewport {
        overflow: hidden;
        width: 100%;
    }

    .p-galleria:not(.p-galleria-thumbnails-right):not(.p-galleria-thumbnails-left) .p-galleria-thumbnail-prev-button:dir(rtl),
    .p-galleria:not(.p-galleria-thumbnails-right):not(.p-galleria-thumbnails-left) .p-galleria-thumbnail-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-galleria-thumbnail-items {
        display: flex;
    }

    .p-galleria-thumbnail-items:dir(rtl) {
        flex-direction: row-reverse;
    }

    .p-galleria-thumbnail-item {
        overflow: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0.5;
    }

    .p-galleria-thumbnail {
        outline-color: transparent;
    }

    .p-galleria-thumbnail-item:hover {
        opacity: 1;
        transition: opacity 0.3s;
    }

    .p-galleria-thumbnail-item-current {
        opacity: 1;
    }

    .p-galleria-thumbnails-left .p-galleria-content,
    .p-galleria-thumbnails-right .p-galleria-content {
        flex-direction: row;
    }

    .p-galleria-thumbnails-left .p-galleria-items-container,
    .p-galleria-thumbnails-right .p-galleria-items-container {
        flex-direction: row;
    }

    .p-galleria-thumbnails-left .p-galleria-items-container,
    .p-galleria-thumbnails-top .p-galleria-items-container {
        order: 2;
    }

    .p-galleria-thumbnails-left .p-galleria-thumbnails,
    .p-galleria-thumbnails-top .p-galleria-thumbnails {
        order: 1;
    }

    .p-galleria-thumbnails-left .p-galleria-thumbnails-content,
    .p-galleria-thumbnails-right .p-galleria-thumbnails-content {
        flex-direction: column;
        flex-grow: 1;
    }

    .p-galleria-thumbnails-left .p-galleria-thumbnail-items,
    .p-galleria-thumbnails-right .p-galleria-thumbnail-items {
        flex-direction: column;
        height: 100%;
    }

    .p-galleria-indicator-list {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: dt('galleria.indicator.list.padding');
        gap: dt('galleria.indicator.list.gap');
        margin: 0;
        list-style: none;
    }

    .p-galleria-indicator-button {
        display: inline-flex;
        align-items: center;
        background: dt('galleria.indicator.button.background');
        width: dt('galleria.indicator.button.width');
        height: dt('galleria.indicator.button.height');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.indicator.button.border.radius');
        margin: 0;
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
    }

    .p-galleria-indicator-button:hover {
        background: dt('galleria.indicator.button.hover.background');
    }

    .p-galleria-indicator-button:focus-visible {
        box-shadow: dt('galleria.indicator.button.focus.ring.shadow');
        outline: dt('galleria.indicator.button.focus.ring.width') dt('galleria.indicator.button.focus.ring.style') dt('galleria.indicator.button.focus.ring.color');
        outline-offset: dt('galleria.indicator.button.focus.ring.offset');
    }

    .p-galleria-indicator-active .p-galleria-indicator-button {
        background: dt('galleria.indicator.button.active.background');
    }

    .p-galleria-indicators-left .p-galleria-items-container,
    .p-galleria-indicators-right .p-galleria-items-container {
        flex-direction: row;
        align-items: center;
    }

    .p-galleria-indicators-left .p-galleria-items,
    .p-galleria-indicators-top .p-galleria-items {
        order: 2;
    }

    .p-galleria-indicators-left .p-galleria-indicator-list,
    .p-galleria-indicators-top .p-galleria-indicator-list {
        order: 1;
    }

    .p-galleria-indicators-left .p-galleria-indicator-list,
    .p-galleria-indicators-right .p-galleria-indicator-list {
        flex-direction: column;
    }

    .p-galleria-inset-indicators .p-galleria-indicator-list {
        position: absolute;
        display: flex;
        z-index: 1;
        background: dt('galleria.inset.indicator.list.background');
    }

    .p-galleria-inset-indicators .p-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.background');
    }

    .p-galleria-inset-indicators .p-galleria-indicator-button:hover {
        background: dt('galleria.inset.indicator.button.hover.background');
    }

    .p-galleria-inset-indicators .p-galleria-indicator-active .p-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.active.background');
    }

    .p-galleria-inset-indicators.p-galleria-indicators-top .p-galleria-indicator-list {
        top: 0;
        left: 0;
        width: 100%;
        align-items: flex-start;
    }

    .p-galleria-inset-indicators.p-galleria-indicators-right .p-galleria-indicator-list {
        right: 0;
        top: 0;
        height: 100%;
        align-items: flex-end;
    }

    .p-galleria-inset-indicators.p-galleria-indicators-bottom .p-galleria-indicator-list {
        bottom: 0;
        left: 0;
        width: 100%;
        align-items: flex-end;
    }

    .p-galleria-inset-indicators.p-galleria-indicators-left .p-galleria-indicator-list {
        left: 0;
        top: 0;
        height: 100%;
        align-items: flex-start;
    }

    .p-galleria-mask {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .p-galleria-close-button {
        position: absolute !important;
        top: 0;
        right: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        margin: dt('galleria.close.button.gutter');
        background: dt('galleria.close.button.background');
        color: dt('galleria.close.button.color');
        width: dt('galleria.close.button.size');
        height: dt('galleria.close.button.size');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        border-radius: dt('galleria.close.button.border.radius');
        outline-color: transparent;
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
    }

    .p-galleria-close-icon {
        font-size: dt('galleria.close.button.icon.size');
        width: dt('galleria.close.button.icon.size');
        height: dt('galleria.close.button.icon.size');
    }

    .p-galleria-close-button:hover {
        background: dt('galleria.close.button.hover.background');
        color: dt('galleria.close.button.hover.color');
    }

    .p-galleria-close-button:focus-visible {
        box-shadow: dt('galleria.close.button.focus.ring.shadow');
        outline: dt('galleria.close.button.focus.ring.width') dt('galleria.close.button.focus.ring.style') dt('galleria.close.button.focus.ring.color');
        outline-offset: dt('galleria.close.button.focus.ring.offset');
    }

    .p-galleria-mask .p-galleria-nav-button {
        position: fixed;
        top: 50%;
    }

       .p-items-hidden .p-galleria-thumbnail-item {
        visibility: hidden;
    }

    .p-items-hidden .p-galleria-thumbnail-item.p-galleria-thumbnail-item-active {
        visibility: visible;
    }

    .p-galleria-enter-active {
        animation: p-animate-galleria-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-galleria-leave-active {
        animation: p-animate-galleria-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-galleria-enter-active .p-galleria-nav-button {
        opacity: 0;
    }

    @keyframes p-animate-galleria-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-galleria-leave {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`,classes:{mask:`p-galleria-mask p-overlay-mask p-overlay-mask-enter-active`,root:({instance:e})=>{let t=e.$attrs.showThumbnails&&e.getPositionClass(`p-galleria-thumbnails`,e.$attrs.thumbnailsPosition),n=e.$attrs.showIndicators&&e.getPositionClass(`p-galleria-indicators`,e.$attrs.indicatorsPosition);return[`p-galleria p-component`,{"p-galleria-fullscreen":e.$attrs.fullScreen,"p-galleria-inset-indicators":e.$attrs.showIndicatorsOnItem,"p-galleria-hover-navigators":e.$attrs.showItemNavigatorsOnHover&&!e.$attrs.fullScreen},t,n]},closeButton:`p-galleria-close-button`,closeIcon:`p-galleria-close-icon`,header:`p-galleria-header`,content:`p-galleria-content`,footer:`p-galleria-footer`,itemsContainer:`p-galleria-items-container`,items:`p-galleria-items`,prevButton:({instance:e})=>[`p-galleria-prev-button p-galleria-nav-button`,{"p-disabled":e.isNavBackwardDisabled}],prevIcon:`p-galleria-prev-icon`,item:`p-galleria-item`,nextButton:({instance:e})=>[`p-galleria-next-button p-galleria-nav-button`,{"p-disabled":e.isNavForwardDisabled}],nextIcon:`p-galleria-next-icon`,caption:`p-galleria-caption`,indicatorList:`p-galleria-indicator-list`,indicator:({instance:e,index:t})=>[`p-galleria-indicator`,{"p-galleria-indicator-active":e.isIndicatorItemActive(t)}],indicatorButton:`p-galleria-indicator-button`,thumbnails:`p-galleria-thumbnails`,thumbnailContent:`p-galleria-thumbnails-content`,thumbnailPrevButton:({instance:e})=>[`p-galleria-thumbnail-prev-button p-galleria-thumbnail-nav-button`,{"p-disabled":e.isNavBackwardDisabled}],thumbnailPrevIcon:`p-galleria-thumbnail-prev-icon`,thumbnailsViewport:`p-galleria-thumbnails-viewport`,thumbnailItems:`p-galleria-thumbnail-items`,thumbnailItem:({instance:e,index:t,activeIndex:n})=>[`p-galleria-thumbnail-item`,{"p-galleria-thumbnail-item-current":n===t,"p-galleria-thumbnail-item-active":e.isItemActive(t),"p-galleria-thumbnail-item-start":e.firstItemAciveIndex()===t,"p-galleria-thumbnail-item-end":e.lastItemActiveIndex()===t}],thumbnail:`p-galleria-thumbnail`,thumbnailNextButton:({instance:e})=>[`p-galleria-thumbnail-next-button p-galleria-thumbnail-nav-button`,{"p-disabled":e.isNavForwardDisabled}],thumbnailNextIcon:`p-galleria-thumbnail-next-icon`}}),R={name:`BaseGalleria`,extends:S,props:{id:{type:String,default:null},value:{type:Array,default:null},activeIndex:{type:Number,default:0},fullScreen:{type:Boolean,default:!1},visible:{type:Boolean,default:!1},numVisible:{type:Number,default:3},responsiveOptions:{type:Array,default:null},showItemNavigators:{type:Boolean,default:!1},showThumbnailNavigators:{type:Boolean,default:!0},showItemNavigatorsOnHover:{type:Boolean,default:!1},changeItemOnIndicatorHover:{type:Boolean,default:!1},circular:{type:Boolean,default:!1},autoPlay:{type:Boolean,default:!1},transitionInterval:{type:Number,default:4e3},showThumbnails:{type:Boolean,default:!0},thumbnailsPosition:{type:String,default:`bottom`},verticalThumbnailViewPortHeight:{type:String,default:`300px`},showIndicators:{type:Boolean,default:!1},showIndicatorsOnItem:{type:Boolean,default:!1},indicatorsPosition:{type:String,default:`bottom`},baseZIndex:{type:Number,default:0},maskClass:{type:String,default:null},containerStyle:{type:null,default:null},containerClass:{type:null,default:null},containerProps:{type:null,default:null},prevButtonProps:{type:null,default:null},nextButtonProps:{type:null,default:null},ariaLabel:{type:String,default:null},ariaRoledescription:{type:String,default:null}},style:L,provide(){return{$pcGalleria:this,$parentInstance:this}}},z={name:`GalleriaItem`,hostName:`Galleria`,extends:S,emits:[`start-slideshow`,`stop-slideshow`,`update:activeIndex`],props:{circular:{type:Boolean,default:!1},activeIndex:{type:Number,default:0},value:{type:Array,default:null},showItemNavigators:{type:Boolean,default:!0},showIndicators:{type:Boolean,default:!0},slideShowActive:{type:Boolean,default:!0},changeItemOnIndicatorHover:{type:Boolean,default:!0},autoPlay:{type:Boolean,default:!1},templates:{type:null,default:null},id:{type:String,default:null}},mounted(){this.autoPlay&&this.$emit(`start-slideshow`)},methods:{getIndicatorPTOptions(e){return{context:{highlighted:this.activeIndex===e}}},next(){let e=this.activeIndex+1,t=this.circular&&this.value.length-1===this.activeIndex?0:e;this.$emit(`update:activeIndex`,t)},prev(){let e=this.activeIndex===0?0:this.activeIndex-1,t=this.circular&&this.activeIndex===0?this.value.length-1:e;this.$emit(`update:activeIndex`,t)},stopSlideShow(){this.slideShowActive&&this.stopSlideShow&&this.$emit(`stop-slideshow`)},navBackward(e){this.stopSlideShow(),this.prev(),e&&e.cancelable&&e.preventDefault()},navForward(e){this.stopSlideShow(),this.next(),e&&e.cancelable&&e.preventDefault()},onIndicatorClick(e){this.stopSlideShow(),this.$emit(`update:activeIndex`,e)},onIndicatorMouseEnter(e){this.changeItemOnIndicatorHover&&(this.stopSlideShow(),this.$emit(`update:activeIndex`,e))},onIndicatorKeyDown(e,t){switch(e.code){case`Enter`:case`NumpadEnter`:case`Space`:this.stopSlideShow(),this.$emit(`update:activeIndex`,t),e.preventDefault();break;case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`Tab`:this.onTabKey();break;case`ArrowDown`:case`ArrowUp`:case`PageUp`:case`PageDown`:e.preventDefault()}},onRightKey(){let e=[...T(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,t+1===e.length?e.length-1:t+1)},onLeftKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)},onHomeKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)},onEndKey(){let e=[...T(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,e.length-1)},onTabKey(){let e=[...T(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=e.findIndex(e=>h(e,`data-p-active`)===!0),n=o(this.$refs.indicatorContent,`[data-pc-section="indicator"] > [tabindex="0"]`),r=e.findIndex(e=>e===n.parentElement);e[r].children[0].tabIndex=`-1`,e[t].children[0].tabIndex=`0`},findFocusedIndicatorIndex(){let e=[...T(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=o(this.$refs.indicatorContent,`[data-pc-section="indicator"] > [tabindex="0"]`);return e.findIndex(e=>e===t.parentElement)},changedFocusedIndicator(e,t){let n=[...T(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)];n[e].children[0].tabIndex=`-1`,n[t].children[0].tabIndex=`0`,n[t].children[0].focus()},isIndicatorItemActive(e){return this.activeIndex===e},ariaSlideNumber(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slideNumber.replace(/{slideNumber}/g,e):void 0},ariaPageLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},computed:{activeItem(){return this.value[this.activeIndex]},ariaSlideLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slide:void 0},isNavBackwardDisabled(){return!this.circular&&this.activeIndex===0},isNavForwardDisabled(){return!this.circular&&this.activeIndex===this.value.length-1}},components:{ChevronLeftIcon:N,ChevronRightIcon:P},directives:{ripple:p}},B=[`disabled`],V=[`id`,`aria-label`,`aria-roledescription`],H=[`disabled`],U=[`aria-label`,`aria-selected`,`aria-controls`,`onClick`,`onMouseenter`,`onKeydown`,`data-p-active`],W=[`tabindex`];function G(e,t,n,r,o,u){let d=p;return y(),i(`div`,b({class:e.cx(`itemsContainer`)},e.ptm(`itemsContainer`)),[a(`div`,b({class:e.cx(`items`)},e.ptm(`items`)),[n.showItemNavigators?f((y(),i(`button`,b({key:0,type:`button`,class:e.cx(`prevButton`),onClick:t[0]||=e=>u.navBackward(e),disabled:u.isNavBackwardDisabled},e.ptm(`prevButton`),{"data-pc-group-section":`itemnavigator`}),[(y(),c(_(n.templates.previousitemicon||`ChevronLeftIcon`),b({class:e.cx(`prevIcon`)},e.ptm(`prevIcon`)),null,16,[`class`]))],16,B)),[[d]]):l(``,!0),a(`div`,b({id:n.id+`_item_`+n.activeIndex,class:e.cx(`item`),role:`group`,"aria-label":u.ariaSlideNumber(n.activeIndex+1),"aria-roledescription":u.ariaSlideLabel},e.ptm(`item`)),[n.templates.item?(y(),c(_(n.templates.item),{key:0,item:u.activeItem},null,8,[`item`])):l(``,!0)],16,V),n.showItemNavigators?f((y(),i(`button`,b({key:1,type:`button`,class:e.cx(`nextButton`),onClick:t[1]||=e=>u.navForward(e),disabled:u.isNavForwardDisabled},e.ptm(`nextButton`),{"data-pc-group-section":`itemnavigator`}),[(y(),c(_(n.templates.nextitemicon||`ChevronRightIcon`),b({class:e.cx(`nextIcon`)},e.ptm(`nextIcon`)),null,16,[`class`]))],16,H)),[[d]]):l(``,!0),n.templates.caption?(y(),i(`div`,b({key:2,class:e.cx(`caption`)},e.ptm(`caption`)),[n.templates.caption?(y(),c(_(n.templates.caption),{key:0,item:u.activeItem},null,8,[`item`])):l(``,!0)],16)):l(``,!0)],16),n.showIndicators?(y(),i(`ul`,b({key:0,ref:`indicatorContent`,class:e.cx(`indicatorList`)},e.ptm(`indicatorList`)),[(y(!0),i(s,null,m(n.value,(t,r)=>(y(),i(`li`,b({key:`p-galleria-indicator-${r}`,class:e.cx(`indicator`,{index:r}),"aria-label":u.ariaPageLabel(r+1),"aria-selected":n.activeIndex===r,"aria-controls":n.id+`_item_`+r,onClick:e=>u.onIndicatorClick(r),onMouseenter:e=>u.onIndicatorMouseEnter(r),onKeydown:e=>u.onIndicatorKeyDown(e,r)},{ref_for:!0},e.ptm(`indicator`,u.getIndicatorPTOptions(r)),{"data-p-active":u.isIndicatorItemActive(r)}),[n.templates.indicator?l(``,!0):(y(),i(`button`,b({key:0,type:`button`,tabindex:n.activeIndex===r?`0`:`-1`,class:e.cx(`indicatorButton`)},{ref_for:!0},e.ptm(`indicatorButton`,u.getIndicatorPTOptions(r))),null,16,W)),n.templates.indicator?(y(),c(_(n.templates.indicator),{key:1,index:r,activeIndex:n.activeIndex,tabindex:n.activeIndex===r?`0`:`-1`},null,8,[`index`,`activeIndex`,`tabindex`])):l(``,!0)],16,U))),128))],16)):l(``,!0)],16)}var ne=d(z,[[`render`,G]]),K={name:`GalleriaThumbnails`,hostName:`Galleria`,extends:S,emits:[`stop-slideshow`,`update:activeIndex`],props:{containerId:{type:String,default:null},value:{type:Array,default:null},numVisible:{type:Number,default:3},activeIndex:{type:Number,default:0},isVertical:{type:Boolean,default:!1},slideShowActive:{type:Boolean,default:!1},circular:{type:Boolean,default:!1},responsiveOptions:{type:Array,default:null},contentHeight:{type:String,default:`300px`},showThumbnailNavigators:{type:Boolean,default:!0},templates:{type:null,default:null},prevButtonProps:{type:null,default:null},nextButtonProps:{type:null,default:null}},startPos:null,thumbnailsStyle:null,sortedResponsiveOptions:null,data(){return{d_numVisible:this.numVisible,d_oldNumVisible:this.numVisible,d_activeIndex:this.activeIndex,d_oldActiveItemIndex:this.activeIndex,totalShiftedItems:0,page:0}},watch:{numVisible(e,t){this.d_numVisible=e,this.d_oldNumVisible=t},activeIndex(e,t){this.d_activeIndex=e,this.d_oldActiveItemIndex=t}},mounted(){this.createStyle(),this.calculatePosition(),this.responsiveOptions&&this.bindDocumentListeners()},updated(){let e=this.totalShiftedItems;(this.d_oldNumVisible!==this.d_numVisible||this.d_oldActiveItemIndex!==this.d_activeIndex)&&(e=this.d_activeIndex<=this.getMedianItemIndex()?0:this.value.length-this.d_numVisible+this.getMedianItemIndex()<this.d_activeIndex?this.d_numVisible-this.value.length:this.value.length-this.d_numVisible<this.d_activeIndex&&this.d_numVisible%2==0?this.d_activeIndex*-1+this.getMedianItemIndex()+1:this.d_activeIndex*-1+this.getMedianItemIndex(),e!==this.totalShiftedItems&&(this.totalShiftedItems=e),this.$refs.itemsContainer.style.transform=this.isVertical?`translate3d(0, ${e*(100/this.d_numVisible)}%, 0)`:`translate3d(${e*(100/this.d_numVisible)}%, 0, 0)`,this.d_oldActiveItemIndex!==this.d_activeIndex&&(document.body.setAttribute(`data-p-items-hidden`,`false`),!this.isUnstyled&&C(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transition=`transform 500ms ease 0s`),this.d_oldActiveItemIndex=this.d_activeIndex,this.d_oldNumVisible=this.d_numVisible)},beforeUnmount(){this.responsiveOptions&&this.unbindDocumentListeners(),this.thumbnailsStyle&&this.thumbnailsStyle.parentNode.removeChild(this.thumbnailsStyle)},methods:{step(e){let t=this.totalShiftedItems+e;e<0&&-1*t+this.d_numVisible>this.value.length-1?t=this.d_numVisible-this.value.length:e>0&&t>0&&(t=0),this.circular&&(e<0&&this.value.length-1===this.d_activeIndex?t=0:e>0&&this.d_activeIndex===0&&(t=this.d_numVisible-this.value.length)),this.$refs.itemsContainer&&(document.body.setAttribute(`data-p-items-hidden`,`false`),!this.isUnstyled&&C(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transform=this.isVertical?`translate3d(0, ${t*(100/this.d_numVisible)}%, 0)`:`translate3d(${t*(100/this.d_numVisible)}%, 0, 0)`,this.$refs.itemsContainer.style.transition=`transform 500ms ease 0s`),this.totalShiftedItems=t},stopSlideShow(){this.slideShowActive&&this.stopSlideShow&&this.$emit(`stop-slideshow`)},getMedianItemIndex(){let e=Math.floor(this.d_numVisible/2);return this.d_numVisible%2?e:e-1},navBackward(e){this.stopSlideShow();let t=this.d_activeIndex===0?0:this.d_activeIndex-1,n=t+this.totalShiftedItems;this.d_numVisible-n-1>this.getMedianItemIndex()&&(-1*this.totalShiftedItems!=0||this.circular)&&this.step(1);let r=this.circular&&this.d_activeIndex===0?this.value.length-1:t;this.$emit(`update:activeIndex`,r),e.cancelable&&e.preventDefault()},navForward(e){this.stopSlideShow();let t=this.d_activeIndex===this.value.length-1?this.value.length-1:this.d_activeIndex+1;t+this.totalShiftedItems>this.getMedianItemIndex()&&(-1*this.totalShiftedItems<this.getTotalPageNumber()-1||this.circular)&&this.step(-1);let n=this.circular&&this.value.length-1===this.d_activeIndex?0:t;this.$emit(`update:activeIndex`,n),e.cancelable&&e.preventDefault()},onItemClick(e){this.stopSlideShow();let t=e;if(t!==this.d_activeIndex){let e=t+this.totalShiftedItems,n=0;t<this.d_activeIndex?(n=this.d_numVisible-e-1-this.getMedianItemIndex(),n>0&&-1*this.totalShiftedItems!=0&&this.step(n)):(n=this.getMedianItemIndex()-e,n<0&&-1*this.totalShiftedItems<this.getTotalPageNumber()-1&&this.step(n)),this.$emit(`update:activeIndex`,t)}},onThumbnailKeydown(e,t){switch((e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.onItemClick(t),e.preventDefault()),e.code){case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`ArrowUp`:case`ArrowDown`:e.preventDefault();break;case`Tab`:this.onTabKey()}},onRightKey(){let e=T(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`),t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,t+1===e.length?e.length-1:t+1)},onLeftKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)},onHomeKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)},onEndKey(){let e=T(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`),t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,e.length-1)},onTabKey(){let e=[...T(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`)],t=e.findIndex(e=>h(e,`data-p-active`)===!0),n=o(this.$refs.itemsContainer,`[tabindex="0"]`),r=e.findIndex(e=>e===n.parentElement);e[r].children[0].tabIndex=`-1`,e[t].children[0].tabIndex=`0`},findFocusedIndicatorIndex(){let e=[...T(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`)],t=o(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"] > [tabindex="0"]`);return e.findIndex(e=>e===t.parentElement)},changedFocusedIndicator(e,t){let n=T(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`);n[e].children[0].tabIndex=`-1`,n[t].children[0].tabIndex=`0`,n[t].children[0].focus()},onTransitionEnd(e){this.$refs.itemsContainer&&e.propertyName===`transform`&&(document.body.setAttribute(`data-p-items-hidden`,`true`),!this.isUnstyled&&D(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transition=``)},onTouchStart(e){let t=e.changedTouches[0];this.startPos={x:t.pageX,y:t.pageY}},onTouchMove(e){e.cancelable&&e.preventDefault()},onTouchEnd(e){let t=e.changedTouches[0];this.isVertical?this.changePageOnTouch(e,t.pageY-this.startPos.y):this.changePageOnTouch(e,t.pageX-this.startPos.x)},changePageOnTouch(e,t){Math.abs(t)<10||(t<0?this.navForward(e):this.navBackward(e))},getTotalPageNumber(){return this.value.length>this.d_numVisible?this.value.length-this.d_numVisible+1:0},createStyle(){this.thumbnailsStyle||(this.thumbnailsStyle=document.createElement(`style`),this.thumbnailsStyle.type=`text/css`,w(this.thumbnailsStyle,`nonce`,this.$primevue?.config?.csp?.nonce),document.body.appendChild(this.thumbnailsStyle));let e=`
                #${this.containerId} [data-pc-section="thumbnailitem"] {
                    flex: 1 0 ${100/this.d_numVisible}%
                }
            `;if(this.responsiveOptions&&!this.isUnstyled){this.sortedResponsiveOptions=[...this.responsiveOptions];let t=g();this.sortedResponsiveOptions.sort((e,n)=>{let r=e.breakpoint,i=n.breakpoint;return ee(r,i,-1,t)});for(let t=0;t<this.sortedResponsiveOptions.length;t++){let n=this.sortedResponsiveOptions[t];e+=`
                        @media screen and (max-width: ${n.breakpoint}) {
                            #${this.containerId} .p-galleria-thumbnail-item {
                                flex: 1 0 ${100/n.numVisible}%
                            }
                        }
                    `}}this.thumbnailsStyle.innerHTML=e},calculatePosition(){if(this.$refs.itemsContainer&&this.sortedResponsiveOptions){let e=window.innerWidth,t={numVisible:this.numVisible};for(let n=0;n<this.sortedResponsiveOptions.length;n++){let r=this.sortedResponsiveOptions[n];parseInt(r.breakpoint,10)>=e&&(t=r)}this.d_numVisible!==t.numVisible&&(this.d_numVisible=t.numVisible)}},bindDocumentListeners(){this.documentResizeListener||(this.documentResizeListener=()=>{this.calculatePosition()},window.addEventListener(`resize`,this.documentResizeListener))},unbindDocumentListeners(){this.documentResizeListener&&=(window.removeEventListener(`resize`,this.documentResizeListener),null)},firstItemAciveIndex(){return this.totalShiftedItems*-1},lastItemActiveIndex(){return this.firstItemAciveIndex()+this.d_numVisible-1},isItemActive(e){return this.firstItemAciveIndex()<=e&&this.lastItemActiveIndex()>=e},ariaPageLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},computed:{ariaPrevButtonLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.prevPageLabel:void 0},ariaNextButtonLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.nextPageLabel:void 0},isNavBackwardDisabled(){return!this.circular&&this.d_activeIndex===0||this.value.length<=this.d_numVisible},isNavForwardDisabled(){return!this.circular&&this.d_activeIndex===this.value.length-1||this.value.length<=this.d_numVisible}},components:{ChevronLeftIcon:N,ChevronRightIcon:P,ChevronUpIcon:I,ChevronDownIcon:F},directives:{ripple:p}},q=[`disabled`,`aria-label`],J=[`data-p-active`,`aria-selected`,`aria-controls`,`onKeydown`,`data-p-galleria-thumbnail-item-current`,`data-p-galleria-thumbnail-item-active`,`data-p-galleria-thumbnail-item-start`,`data-p-galleria-thumbnail-item-end`],Y=[`tabindex`,`aria-label`,`aria-current`,`onClick`],X=[`disabled`,`aria-label`];function Z(e,t,n,r,o,u){let d=p;return y(),i(`div`,b({class:e.cx(`thumbnails`)},e.ptm(`thumbnails`)),[a(`div`,b({class:e.cx(`thumbnailContent`)},e.ptm(`thumbnailContent`)),[n.showThumbnailNavigators?f((y(),i(`button`,b({key:0,class:e.cx(`thumbnailPrevButton`),disabled:u.isNavBackwardDisabled,type:`button`,"aria-label":u.ariaPrevButtonLabel,onClick:t[0]||=e=>u.navBackward(e)},{...n.prevButtonProps,...e.ptm(`thumbnailPrevButton`)},{"data-pc-group-section":`thumbnailnavigator`}),[(y(),c(_(n.templates.previousthumbnailicon||(n.isVertical?`ChevronUpIcon`:`ChevronLeftIcon`)),b({class:e.cx(`thumbnailPrevIcon`)},e.ptm(`thumbnailPrevIcon`)),null,16,[`class`]))],16,q)),[[d]]):l(``,!0),a(`div`,b({class:e.cx(`thumbnailsViewport`),style:{height:n.isVertical?n.contentHeight:``}},e.ptm(`thumbnailsViewport`)),[a(`div`,b({ref:`itemsContainer`,class:e.cx(`thumbnailItems`),role:`tablist`,onTransitionend:t[1]||=e=>u.onTransitionEnd(e),onTouchstart:t[2]||=e=>u.onTouchStart(e),onTouchmove:t[3]||=e=>u.onTouchMove(e),onTouchend:t[4]||=e=>u.onTouchEnd(e)},e.ptm(`thumbnailItems`)),[(y(!0),i(s,null,m(n.value,(t,r)=>(y(),i(`div`,b({key:`p-galleria-thumbnail-item-${r}`,class:e.cx(`thumbnailItem`,{index:r,activeIndex:n.activeIndex}),role:`tab`,"data-p-active":n.activeIndex===r,"aria-selected":n.activeIndex===r,"aria-controls":n.containerId+`_item_`+r,onKeydown:e=>u.onThumbnailKeydown(e,r)},{ref_for:!0},e.ptm(`thumbnailItem`),{"data-p-galleria-thumbnail-item-current":n.activeIndex===r,"data-p-galleria-thumbnail-item-active":u.isItemActive(r),"data-p-galleria-thumbnail-item-start":u.firstItemAciveIndex()===r,"data-p-galleria-thumbnail-item-end":u.lastItemActiveIndex()===r}),[a(`div`,b({class:e.cx(`thumbnail`),tabindex:n.activeIndex===r?`0`:`-1`,"aria-label":u.ariaPageLabel(r+1),"aria-current":n.activeIndex===r?`page`:void 0,onClick:e=>u.onItemClick(r)},{ref_for:!0},e.ptm(`thumbnail`)),[n.templates.thumbnail?(y(),c(_(n.templates.thumbnail),{key:0,item:t},null,8,[`item`])):l(``,!0)],16,Y)],16,J))),128))],16)],16),n.showThumbnailNavigators?f((y(),i(`button`,b({key:1,class:e.cx(`thumbnailNextButton`),disabled:u.isNavForwardDisabled,type:`button`,"aria-label":u.ariaNextButtonLabel,onClick:t[5]||=e=>u.navForward(e)},{...n.nextButtonProps,...e.ptm(`thumbnailNextButton`)},{"data-pc-group-section":`thumbnailnavigator`}),[(y(),c(_(n.templates.nextthumbnailicon||(n.isVertical?`ChevronDownIcon`:`ChevronRightIcon`)),b({class:e.cx(`thumbnailNextIcon`)},e.ptm(`thumbnailNextIcon`)),null,16,[`class`]))],16,X)),[[d]]):l(``,!0)],16)],16)}var re={name:`GalleriaContent`,hostName:`Galleria`,extends:S,inheritAttrs:!1,interval:null,emits:[`activeitem-change`,`mask-hide`],data(){return{activeIndex:this.$attrs.activeIndex,numVisible:this.$attrs.numVisible,slideShowActive:!1}},watch:{"$attrs.value":function(e){e&&e.length<this.numVisible&&(this.numVisible=e.length)},"$attrs.activeIndex":function(e){this.activeIndex=e},"$attrs.numVisible":function(e){this.numVisible=e},"$attrs.autoPlay":function(e){e?this.startSlideShow():this.stopSlideShow()}},updated(){this.$emit(`activeitem-change`,this.activeIndex)},beforeUnmount(){this.slideShowActive&&this.stopSlideShow()},methods:{getPTOptions(e){return this.ptm(e,{props:{...this.$attrs,pt:this.pt,unstyled:this.unstyled}})},isAutoPlayActive(){return this.slideShowActive},startSlideShow(){this.interval=j(()=>{let e=this.$attrs.circular&&this.$attrs.value.length-1===this.activeIndex?0:this.activeIndex+1;this.activeIndex=e},this.$attrs.transitionInterval),this.slideShowActive=!0},stopSlideShow(){this.interval&&clearInterval(this.interval),this.slideShowActive=!1},getPositionClass(e,t){let n=[`top`,`left`,`bottom`,`right`].find(e=>e===t);return n?`${e}-${n}`:``},isVertical(){return this.$attrs.thumbnailsPosition===`left`||this.$attrs.thumbnailsPosition===`right`}},computed:{closeAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.close:void 0}},components:{GalleriaItem:ne,GalleriaThumbnails:d(K,[[`render`,Z]]),TimesIcon:M},directives:{ripple:p}},ie=[`id`,`aria-label`,`aria-roledescription`],ae=[`aria-label`],oe=[`aria-live`];function Q(e,t,n,r,o,s){let d=x(`GalleriaItem`),m=x(`GalleriaThumbnails`),h=p;return e.$attrs.value&&e.$attrs.value.length>0?(y(),i(`div`,b({key:0,id:e.$id,role:`region`,class:[e.cx(`root`),e.$attrs.containerClass],style:e.$attrs.containerStyle,"aria-label":e.$attrs.ariaLabel,"aria-roledescription":e.$attrs.ariaRoledescription},{...e.$attrs.containerProps,...s.getPTOptions(`root`)}),[e.$attrs.fullScreen?f((y(),i(`button`,b({key:0,autofocus:``,type:`button`,class:e.cx(`closeButton`),"aria-label":s.closeAriaLabel,onClick:t[0]||=t=>e.$emit(`mask-hide`)},s.getPTOptions(`closeButton`)),[(y(),c(_(e.$attrs.templates.closeicon||`TimesIcon`),b({class:e.cx(`closeIcon`)},s.getPTOptions(`closeIcon`)),null,16,[`class`]))],16,ae)),[[h]]):l(``,!0),e.$attrs.templates&&e.$attrs.templates.header?(y(),i(`div`,b({key:1,class:e.cx(`header`)},s.getPTOptions(`header`)),[(y(),c(_(e.$attrs.templates.header)))],16)):l(``,!0),a(`div`,b({class:e.cx(`content`),"aria-live":e.$attrs.autoPlay?`polite`:`off`},s.getPTOptions(`content`)),[u(d,{id:e.$id,activeIndex:o.activeIndex,"onUpdate:activeIndex":t[1]||=e=>o.activeIndex=e,slideShowActive:o.slideShowActive,"onUpdate:slideShowActive":t[2]||=e=>o.slideShowActive=e,value:e.$attrs.value,circular:e.$attrs.circular,templates:e.$attrs.templates,showIndicators:e.$attrs.showIndicators,changeItemOnIndicatorHover:e.$attrs.changeItemOnIndicatorHover,showItemNavigators:e.$attrs.showItemNavigators,autoPlay:e.$attrs.autoPlay,onStartSlideshow:s.startSlideShow,onStopSlideshow:s.stopSlideShow,pt:e.pt,unstyled:e.unstyled},null,8,[`id`,`activeIndex`,`slideShowActive`,`value`,`circular`,`templates`,`showIndicators`,`changeItemOnIndicatorHover`,`showItemNavigators`,`autoPlay`,`onStartSlideshow`,`onStopSlideshow`,`pt`,`unstyled`]),e.$attrs.showThumbnails?(y(),c(m,{key:0,activeIndex:o.activeIndex,"onUpdate:activeIndex":t[3]||=e=>o.activeIndex=e,slideShowActive:o.slideShowActive,"onUpdate:slideShowActive":t[4]||=e=>o.slideShowActive=e,containerId:e.$id,value:e.$attrs.value,templates:e.$attrs.templates,numVisible:o.numVisible,responsiveOptions:e.$attrs.responsiveOptions,circular:e.$attrs.circular,isVertical:s.isVertical(),contentHeight:e.$attrs.verticalThumbnailViewPortHeight,showThumbnailNavigators:e.$attrs.showThumbnailNavigators,prevButtonProps:e.$attrs.prevButtonProps,nextButtonProps:e.$attrs.nextButtonProps,onStopSlideshow:s.stopSlideShow,pt:e.pt,unstyled:e.unstyled},null,8,[`activeIndex`,`slideShowActive`,`containerId`,`value`,`templates`,`numVisible`,`responsiveOptions`,`circular`,`isVertical`,`contentHeight`,`showThumbnailNavigators`,`prevButtonProps`,`nextButtonProps`,`onStopSlideshow`,`pt`,`unstyled`])):l(``,!0)],16,oe),e.$attrs.templates&&e.$attrs.templates.footer?(y(),i(`div`,b({key:2,class:e.cx(`footer`)},s.getPTOptions(`footer`)),[(y(),c(_(e.$attrs.templates.footer)))],16)):l(``,!0)],16,ie)):l(``,!0)}var se=d(re,[[`render`,Q]]),ce=e({default:()=>$}),le={name:`Galleria`,extends:R,inheritAttrs:!1,emits:[`update:activeIndex`,`update:visible`],container:null,mask:null,documentKeydownListener:null,data(){return{containerVisible:this.visible,target:null}},updated(){this.fullScreen&&this.visible&&(this.containerVisible=this.visible)},beforeUnmount(){this.fullScreen&&A(),this.mask=null,this.container&&=(O.clear(this.container.$el||this.container),null)},methods:{onBeforeEnter(e){O.set(`modal`,e,this.baseZIndex||this.$primevue.config.zIndex.modal)},onEnter(e){this.target=document.activeElement,this.mask.style.zIndex=String(parseInt(e.style.zIndex,10)-1),te(),this.focus(),this.bindGlobalListeners()},onBeforeLeave(){!this.isUnstyled&&D(this.mask,`p-overlay-mask-leave-active`)},onLeave(){r(this.target),this.target=null},onAfterLeave(e){O.clear(e),this.containerVisible=!1,A(),this.unbindGlobalListeners()},onActiveItemChange(e){this.activeIndex!==e&&this.$emit(`update:activeIndex`,e)},maskHide(){this.$emit(`update:visible`,!1)},containerRef(e){this.container=e},maskRef(e){this.mask=e},onKeyDown(e){e.code===`Escape`&&this.maskHide()},bindDocumentKeyDownListener(){this.documentKeydownListener||(this.documentKeydownListener=this.onKeyDown.bind(this),window.document.addEventListener(`keydown`,this.documentKeydownListener))},unbindDocumentKeyDownListener(){this.documentKeydownListener&&=(window.document.removeEventListener(`keydown`,this.documentKeydownListener),null)},bindGlobalListeners(){this.fullScreen&&this.bindDocumentKeyDownListener()},unbindGlobalListeners(){this.fullScreen&&this.unbindDocumentKeyDownListener()},focus(){let e=this.container.$el.querySelector(`[autofocus]`);e&&e.focus()}},components:{GalleriaContent:se,Portal:k},directives:{focustrap:t}},ue=[`aria-modal`];function de(e,n,r,a,o,s){let d=x(`GalleriaContent`),p=x(`Portal`),m=t;return e.fullScreen?(y(),c(p,{key:0},{default:E(()=>[o.containerVisible?(y(),i(`div`,b({key:0,ref:s.maskRef,class:[e.cx(`mask`),e.maskClass],role:`dialog`,"aria-modal":e.fullScreen?`true`:void 0},e.ptm(`mask`)),[u(v,b({name:`p-galleria`,onBeforeEnter:s.onBeforeEnter,onEnter:s.onEnter,onBeforeLeave:s.onBeforeLeave,onLeave:s.onLeave,onAfterLeave:s.onAfterLeave,appear:``},e.ptm(`transition`)),{default:E(()=>[e.visible?f((y(),c(d,b({key:0,ref:s.containerRef,onMaskHide:s.maskHide,templates:e.$slots,onActiveitemChange:s.onActiveItemChange,pt:e.pt,unstyled:e.unstyled},e.$props),null,16,[`onMaskHide`,`templates`,`onActiveitemChange`,`pt`,`unstyled`])),[[m]]):l(``,!0)]),_:1},16,[`onBeforeEnter`,`onEnter`,`onBeforeLeave`,`onLeave`,`onAfterLeave`])],16,ue)):l(``,!0)]),_:1})):(y(),c(d,b({key:1,templates:e.$slots,onActiveitemChange:s.onActiveItemChange,pt:e.pt,unstyled:e.unstyled},e.$props),null,16,[`templates`,`onActiveitemChange`,`pt`,`unstyled`]))}var $=d(le,[[`render`,de]]);export{ce as n,L as r,$ as t};