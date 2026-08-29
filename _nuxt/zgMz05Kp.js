import{n as e}from"./hePW80VL.js";import{$ as t,B as n,H as r,Q as i,R as a,W as o,d as s,f as c,k as l,p as u,r as d,u as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./kMzrGQ2m.js";import{Et as h,K as g,M as _,N as v,St as y,U as b,V as x,Y as ee,r as S,t as C,ut as w}from"./BEu0NvCe.js";import{t as T}from"./cO8iUN-n.js";import{t as E}from"./BDNMzG2s.js";import{i as D}from"#entry";import{t as O}from"./CRWdF_gF.js";import{t as k}from"./CLyfc9o4.js";import{t as A}from"./C9PyEBsS.js";import{t as te}from"./SgxSXEne.js";import{t as j}from"./B8lfV0MI.js";import{t as M}from"./BO7CJUI5.js";import{t as N}from"./BrBZ3ao1.js";import{n as P,t as F}from"./DGInVCeY.js";import{t as I}from"./CSenir33.js";var L=S.extend({name:`galleria`,style:`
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
`,classes:{mask:`p-galleria-mask p-overlay-mask p-overlay-mask-enter-active`,root:({instance:e})=>{let t=e.$attrs.showThumbnails&&e.getPositionClass(`p-galleria-thumbnails`,e.$attrs.thumbnailsPosition),n=e.$attrs.showIndicators&&e.getPositionClass(`p-galleria-indicators`,e.$attrs.indicatorsPosition);return[`p-galleria p-component`,{"p-galleria-fullscreen":e.$attrs.fullScreen,"p-galleria-inset-indicators":e.$attrs.showIndicatorsOnItem,"p-galleria-hover-navigators":e.$attrs.showItemNavigatorsOnHover&&!e.$attrs.fullScreen},t,n]},closeButton:`p-galleria-close-button`,closeIcon:`p-galleria-close-icon`,header:`p-galleria-header`,content:`p-galleria-content`,footer:`p-galleria-footer`,itemsContainer:`p-galleria-items-container`,items:`p-galleria-items`,prevButton:({instance:e})=>[`p-galleria-prev-button p-galleria-nav-button`,{"p-disabled":e.isNavBackwardDisabled}],prevIcon:`p-galleria-prev-icon`,item:`p-galleria-item`,nextButton:({instance:e})=>[`p-galleria-next-button p-galleria-nav-button`,{"p-disabled":e.isNavForwardDisabled}],nextIcon:`p-galleria-next-icon`,caption:`p-galleria-caption`,indicatorList:`p-galleria-indicator-list`,indicator:({instance:e,index:t})=>[`p-galleria-indicator`,{"p-galleria-indicator-active":e.isIndicatorItemActive(t)}],indicatorButton:`p-galleria-indicator-button`,thumbnails:`p-galleria-thumbnails`,thumbnailContent:`p-galleria-thumbnails-content`,thumbnailPrevButton:({instance:e})=>[`p-galleria-thumbnail-prev-button p-galleria-thumbnail-nav-button`,{"p-disabled":e.isNavBackwardDisabled}],thumbnailPrevIcon:`p-galleria-thumbnail-prev-icon`,thumbnailsViewport:`p-galleria-thumbnails-viewport`,thumbnailItems:`p-galleria-thumbnail-items`,thumbnailItem:({instance:e,index:t,activeIndex:n})=>[`p-galleria-thumbnail-item`,{"p-galleria-thumbnail-item-current":n===t,"p-galleria-thumbnail-item-active":e.isItemActive(t),"p-galleria-thumbnail-item-start":e.firstItemAciveIndex()===t,"p-galleria-thumbnail-item-end":e.lastItemActiveIndex()===t}],thumbnail:`p-galleria-thumbnail`,thumbnailNextButton:({instance:e})=>[`p-galleria-thumbnail-next-button p-galleria-thumbnail-nav-button`,{"p-disabled":e.isNavForwardDisabled}],thumbnailNextIcon:`p-galleria-thumbnail-next-icon`}}),R={name:`BaseGalleria`,extends:C,props:{id:{type:String,default:null},value:{type:Array,default:null},activeIndex:{type:Number,default:0},fullScreen:{type:Boolean,default:!1},visible:{type:Boolean,default:!1},numVisible:{type:Number,default:3},responsiveOptions:{type:Array,default:null},showItemNavigators:{type:Boolean,default:!1},showThumbnailNavigators:{type:Boolean,default:!0},showItemNavigatorsOnHover:{type:Boolean,default:!1},changeItemOnIndicatorHover:{type:Boolean,default:!1},circular:{type:Boolean,default:!1},autoPlay:{type:Boolean,default:!1},transitionInterval:{type:Number,default:4e3},showThumbnails:{type:Boolean,default:!0},thumbnailsPosition:{type:String,default:`bottom`},verticalThumbnailViewPortHeight:{type:String,default:`300px`},showIndicators:{type:Boolean,default:!1},showIndicatorsOnItem:{type:Boolean,default:!1},indicatorsPosition:{type:String,default:`bottom`},baseZIndex:{type:Number,default:0},maskClass:{type:String,default:null},containerStyle:{type:null,default:null},containerClass:{type:null,default:null},containerProps:{type:null,default:null},prevButtonProps:{type:null,default:null},nextButtonProps:{type:null,default:null},ariaLabel:{type:String,default:null},ariaRoledescription:{type:String,default:null}},style:L,provide(){return{$pcGalleria:this,$parentInstance:this}}},z={name:`GalleriaItem`,hostName:`Galleria`,extends:C,emits:[`start-slideshow`,`stop-slideshow`,`update:activeIndex`],props:{circular:{type:Boolean,default:!1},activeIndex:{type:Number,default:0},value:{type:Array,default:null},showItemNavigators:{type:Boolean,default:!0},showIndicators:{type:Boolean,default:!0},slideShowActive:{type:Boolean,default:!0},changeItemOnIndicatorHover:{type:Boolean,default:!0},autoPlay:{type:Boolean,default:!1},templates:{type:null,default:null},id:{type:String,default:null}},mounted(){this.autoPlay&&this.$emit(`start-slideshow`)},methods:{getIndicatorPTOptions(e){return{context:{highlighted:this.activeIndex===e}}},next(){let e=this.activeIndex+1,t=this.circular&&this.value.length-1===this.activeIndex?0:e;this.$emit(`update:activeIndex`,t)},prev(){let e=this.activeIndex===0?0:this.activeIndex-1,t=this.circular&&this.activeIndex===0?this.value.length-1:e;this.$emit(`update:activeIndex`,t)},stopSlideShow(){this.slideShowActive&&this.stopSlideShow&&this.$emit(`stop-slideshow`)},navBackward(e){this.stopSlideShow(),this.prev(),e&&e.cancelable&&e.preventDefault()},navForward(e){this.stopSlideShow(),this.next(),e&&e.cancelable&&e.preventDefault()},onIndicatorClick(e){this.stopSlideShow(),this.$emit(`update:activeIndex`,e)},onIndicatorMouseEnter(e){this.changeItemOnIndicatorHover&&(this.stopSlideShow(),this.$emit(`update:activeIndex`,e))},onIndicatorKeyDown(e,t){switch(e.code){case`Enter`:case`NumpadEnter`:case`Space`:this.stopSlideShow(),this.$emit(`update:activeIndex`,t),e.preventDefault();break;case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`Tab`:this.onTabKey();break;case`ArrowDown`:case`ArrowUp`:case`PageUp`:case`PageDown`:e.preventDefault()}},onRightKey(){let e=[...b(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,t+1===e.length?e.length-1:t+1)},onLeftKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)},onHomeKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)},onEndKey(){let e=[...b(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,e.length-1)},onTabKey(){let e=[...b(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=e.findIndex(e=>v(e,`data-p-active`)===!0),n=w(this.$refs.indicatorContent,`[data-pc-section="indicator"] > [tabindex="0"]`),r=e.findIndex(e=>e===n.parentElement);e[r].children[0].tabIndex=`-1`,e[t].children[0].tabIndex=`0`},findFocusedIndicatorIndex(){let e=[...b(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=w(this.$refs.indicatorContent,`[data-pc-section="indicator"] > [tabindex="0"]`);return e.findIndex(e=>e===t.parentElement)},changedFocusedIndicator(e,t){let n=[...b(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)];n[e].children[0].tabIndex=`-1`,n[t].children[0].tabIndex=`0`,n[t].children[0].focus()},isIndicatorItemActive(e){return this.activeIndex===e},ariaSlideNumber(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slideNumber.replace(/{slideNumber}/g,e):void 0},ariaPageLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},computed:{activeItem(){return this.value[this.activeIndex]},ariaSlideLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slide:void 0},isNavBackwardDisabled(){return!this.circular&&this.activeIndex===0},isNavForwardDisabled(){return!this.circular&&this.activeIndex===this.value.length-1}},components:{ChevronLeftIcon:M,ChevronRightIcon:j},directives:{ripple:D}},B=[`disabled`],V=[`id`,`aria-label`,`aria-roledescription`],H=[`disabled`],U=[`aria-label`,`aria-selected`,`aria-controls`,`onClick`,`onMouseenter`,`onKeydown`,`data-p-active`],W=[`tabindex`];function G(e,r,i,p,m,h){let g=D;return a(),u(`div`,l({class:e.cx(`itemsContainer`)},e.ptm(`itemsContainer`)),[f(`div`,l({class:e.cx(`items`)},e.ptm(`items`)),[i.showItemNavigators?t((a(),u(`button`,l({key:0,type:`button`,class:e.cx(`prevButton`),onClick:r[0]||=e=>h.navBackward(e),disabled:h.isNavBackwardDisabled},e.ptm(`prevButton`),{"data-pc-group-section":`itemnavigator`}),[(a(),s(o(i.templates.previousitemicon||`ChevronLeftIcon`),l({class:e.cx(`prevIcon`)},e.ptm(`prevIcon`)),null,16,[`class`]))],16,B)),[[g]]):c(``,!0),f(`div`,l({id:i.id+`_item_`+i.activeIndex,class:e.cx(`item`),role:`group`,"aria-label":h.ariaSlideNumber(i.activeIndex+1),"aria-roledescription":h.ariaSlideLabel},e.ptm(`item`)),[i.templates.item?(a(),s(o(i.templates.item),{key:0,item:h.activeItem},null,8,[`item`])):c(``,!0)],16,V),i.showItemNavigators?t((a(),u(`button`,l({key:1,type:`button`,class:e.cx(`nextButton`),onClick:r[1]||=e=>h.navForward(e),disabled:h.isNavForwardDisabled},e.ptm(`nextButton`),{"data-pc-group-section":`itemnavigator`}),[(a(),s(o(i.templates.nextitemicon||`ChevronRightIcon`),l({class:e.cx(`nextIcon`)},e.ptm(`nextIcon`)),null,16,[`class`]))],16,H)),[[g]]):c(``,!0),i.templates.caption?(a(),u(`div`,l({key:2,class:e.cx(`caption`)},e.ptm(`caption`)),[i.templates.caption?(a(),s(o(i.templates.caption),{key:0,item:h.activeItem},null,8,[`item`])):c(``,!0)],16)):c(``,!0)],16),i.showIndicators?(a(),u(`ul`,l({key:0,ref:`indicatorContent`,class:e.cx(`indicatorList`)},e.ptm(`indicatorList`)),[(a(!0),u(d,null,n(i.value,(t,n)=>(a(),u(`li`,l({key:`p-galleria-indicator-${n}`,class:e.cx(`indicator`,{index:n}),"aria-label":h.ariaPageLabel(n+1),"aria-selected":i.activeIndex===n,"aria-controls":i.id+`_item_`+n,onClick:e=>h.onIndicatorClick(n),onMouseenter:e=>h.onIndicatorMouseEnter(n),onKeydown:e=>h.onIndicatorKeyDown(e,n)},{ref_for:!0},e.ptm(`indicator`,h.getIndicatorPTOptions(n)),{"data-p-active":h.isIndicatorItemActive(n)}),[i.templates.indicator?c(``,!0):(a(),u(`button`,l({key:0,type:`button`,tabindex:i.activeIndex===n?`0`:`-1`,class:e.cx(`indicatorButton`)},{ref_for:!0},e.ptm(`indicatorButton`,h.getIndicatorPTOptions(n))),null,16,W)),i.templates.indicator?(a(),s(o(i.templates.indicator),{key:1,index:n,activeIndex:i.activeIndex,tabindex:i.activeIndex===n?`0`:`-1`},null,8,[`index`,`activeIndex`,`tabindex`])):c(``,!0)],16,U))),128))],16)):c(``,!0)],16)}var K=E(z,[[`render`,G]]),ne={name:`GalleriaThumbnails`,hostName:`Galleria`,extends:C,emits:[`stop-slideshow`,`update:activeIndex`],props:{containerId:{type:String,default:null},value:{type:Array,default:null},numVisible:{type:Number,default:3},activeIndex:{type:Number,default:0},isVertical:{type:Boolean,default:!1},slideShowActive:{type:Boolean,default:!1},circular:{type:Boolean,default:!1},responsiveOptions:{type:Array,default:null},contentHeight:{type:String,default:`300px`},showThumbnailNavigators:{type:Boolean,default:!0},templates:{type:null,default:null},prevButtonProps:{type:null,default:null},nextButtonProps:{type:null,default:null}},startPos:null,thumbnailsStyle:null,sortedResponsiveOptions:null,data(){return{d_numVisible:this.numVisible,d_oldNumVisible:this.numVisible,d_activeIndex:this.activeIndex,d_oldActiveItemIndex:this.activeIndex,totalShiftedItems:0,page:0}},watch:{numVisible(e,t){this.d_numVisible=e,this.d_oldNumVisible=t},activeIndex(e,t){this.d_activeIndex=e,this.d_oldActiveItemIndex=t}},mounted(){this.createStyle(),this.calculatePosition(),this.responsiveOptions&&this.bindDocumentListeners()},updated(){let e=this.totalShiftedItems;(this.d_oldNumVisible!==this.d_numVisible||this.d_oldActiveItemIndex!==this.d_activeIndex)&&(e=this.d_activeIndex<=this.getMedianItemIndex()?0:this.value.length-this.d_numVisible+this.getMedianItemIndex()<this.d_activeIndex?this.d_numVisible-this.value.length:this.value.length-this.d_numVisible<this.d_activeIndex&&this.d_numVisible%2==0?this.d_activeIndex*-1+this.getMedianItemIndex()+1:this.d_activeIndex*-1+this.getMedianItemIndex(),e!==this.totalShiftedItems&&(this.totalShiftedItems=e),this.$refs.itemsContainer.style.transform=this.isVertical?`translate3d(0, ${e*(100/this.d_numVisible)}%, 0)`:`translate3d(${e*(100/this.d_numVisible)}%, 0, 0)`,this.d_oldActiveItemIndex!==this.d_activeIndex&&(document.body.setAttribute(`data-p-items-hidden`,`false`),!this.isUnstyled&&_(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transition=`transform 500ms ease 0s`),this.d_oldActiveItemIndex=this.d_activeIndex,this.d_oldNumVisible=this.d_numVisible)},beforeUnmount(){this.responsiveOptions&&this.unbindDocumentListeners(),this.thumbnailsStyle&&this.thumbnailsStyle.parentNode.removeChild(this.thumbnailsStyle)},methods:{step(e){let t=this.totalShiftedItems+e;e<0&&-1*t+this.d_numVisible>this.value.length-1?t=this.d_numVisible-this.value.length:e>0&&t>0&&(t=0),this.circular&&(e<0&&this.value.length-1===this.d_activeIndex?t=0:e>0&&this.d_activeIndex===0&&(t=this.d_numVisible-this.value.length)),this.$refs.itemsContainer&&(document.body.setAttribute(`data-p-items-hidden`,`false`),!this.isUnstyled&&_(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transform=this.isVertical?`translate3d(0, ${t*(100/this.d_numVisible)}%, 0)`:`translate3d(${t*(100/this.d_numVisible)}%, 0, 0)`,this.$refs.itemsContainer.style.transition=`transform 500ms ease 0s`),this.totalShiftedItems=t},stopSlideShow(){this.slideShowActive&&this.stopSlideShow&&this.$emit(`stop-slideshow`)},getMedianItemIndex(){let e=Math.floor(this.d_numVisible/2);return this.d_numVisible%2?e:e-1},navBackward(e){this.stopSlideShow();let t=this.d_activeIndex===0?0:this.d_activeIndex-1,n=t+this.totalShiftedItems;this.d_numVisible-n-1>this.getMedianItemIndex()&&(-1*this.totalShiftedItems!=0||this.circular)&&this.step(1);let r=this.circular&&this.d_activeIndex===0?this.value.length-1:t;this.$emit(`update:activeIndex`,r),e.cancelable&&e.preventDefault()},navForward(e){this.stopSlideShow();let t=this.d_activeIndex===this.value.length-1?this.value.length-1:this.d_activeIndex+1;t+this.totalShiftedItems>this.getMedianItemIndex()&&(-1*this.totalShiftedItems<this.getTotalPageNumber()-1||this.circular)&&this.step(-1);let n=this.circular&&this.value.length-1===this.d_activeIndex?0:t;this.$emit(`update:activeIndex`,n),e.cancelable&&e.preventDefault()},onItemClick(e){this.stopSlideShow();let t=e;if(t!==this.d_activeIndex){let e=t+this.totalShiftedItems,n=0;t<this.d_activeIndex?(n=this.d_numVisible-e-1-this.getMedianItemIndex(),n>0&&-1*this.totalShiftedItems!=0&&this.step(n)):(n=this.getMedianItemIndex()-e,n<0&&-1*this.totalShiftedItems<this.getTotalPageNumber()-1&&this.step(n)),this.$emit(`update:activeIndex`,t)}},onThumbnailKeydown(e,t){switch((e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.onItemClick(t),e.preventDefault()),e.code){case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`ArrowUp`:case`ArrowDown`:e.preventDefault();break;case`Tab`:this.onTabKey()}},onRightKey(){let e=b(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`),t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,t+1===e.length?e.length-1:t+1)},onLeftKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)},onHomeKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)},onEndKey(){let e=b(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`),t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,e.length-1)},onTabKey(){let e=[...b(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`)],t=e.findIndex(e=>v(e,`data-p-active`)===!0),n=w(this.$refs.itemsContainer,`[tabindex="0"]`),r=e.findIndex(e=>e===n.parentElement);e[r].children[0].tabIndex=`-1`,e[t].children[0].tabIndex=`0`},findFocusedIndicatorIndex(){let e=[...b(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`)],t=w(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"] > [tabindex="0"]`);return e.findIndex(e=>e===t.parentElement)},changedFocusedIndicator(e,t){let n=b(this.$refs.itemsContainer,`[data-pc-section="thumbnailitem"]`);n[e].children[0].tabIndex=`-1`,n[t].children[0].tabIndex=`0`,n[t].children[0].focus()},onTransitionEnd(e){this.$refs.itemsContainer&&e.propertyName===`transform`&&(document.body.setAttribute(`data-p-items-hidden`,`true`),!this.isUnstyled&&x(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transition=``)},onTouchStart(e){let t=e.changedTouches[0];this.startPos={x:t.pageX,y:t.pageY}},onTouchMove(e){e.cancelable&&e.preventDefault()},onTouchEnd(e){let t=e.changedTouches[0];this.isVertical?this.changePageOnTouch(e,t.pageY-this.startPos.y):this.changePageOnTouch(e,t.pageX-this.startPos.x)},changePageOnTouch(e,t){Math.abs(t)<10||(t<0?this.navForward(e):this.navBackward(e))},getTotalPageNumber(){return this.value.length>this.d_numVisible?this.value.length-this.d_numVisible+1:0},createStyle(){this.thumbnailsStyle||(this.thumbnailsStyle=document.createElement(`style`),this.thumbnailsStyle.type=`text/css`,g(this.thumbnailsStyle,`nonce`,this.$primevue?.config?.csp?.nonce),document.body.appendChild(this.thumbnailsStyle));let e=`
                #${this.containerId} [data-pc-section="thumbnailitem"] {
                    flex: 1 0 ${100/this.d_numVisible}%
                }
            `;if(this.responsiveOptions&&!this.isUnstyled){this.sortedResponsiveOptions=[...this.responsiveOptions];let t=y();this.sortedResponsiveOptions.sort((e,n)=>{let r=e.breakpoint,i=n.breakpoint;return h(r,i,-1,t)});for(let t=0;t<this.sortedResponsiveOptions.length;t++){let n=this.sortedResponsiveOptions[t];e+=`
                        @media screen and (max-width: ${n.breakpoint}) {
                            #${this.containerId} .p-galleria-thumbnail-item {
                                flex: 1 0 ${100/n.numVisible}%
                            }
                        }
                    `}}this.thumbnailsStyle.innerHTML=e},calculatePosition(){if(this.$refs.itemsContainer&&this.sortedResponsiveOptions){let e=window.innerWidth,t={numVisible:this.numVisible};for(let n=0;n<this.sortedResponsiveOptions.length;n++){let r=this.sortedResponsiveOptions[n];parseInt(r.breakpoint,10)>=e&&(t=r)}this.d_numVisible!==t.numVisible&&(this.d_numVisible=t.numVisible)}},bindDocumentListeners(){this.documentResizeListener||(this.documentResizeListener=()=>{this.calculatePosition()},window.addEventListener(`resize`,this.documentResizeListener))},unbindDocumentListeners(){this.documentResizeListener&&=(window.removeEventListener(`resize`,this.documentResizeListener),null)},firstItemAciveIndex(){return this.totalShiftedItems*-1},lastItemActiveIndex(){return this.firstItemAciveIndex()+this.d_numVisible-1},isItemActive(e){return this.firstItemAciveIndex()<=e&&this.lastItemActiveIndex()>=e},ariaPageLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},computed:{ariaPrevButtonLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.prevPageLabel:void 0},ariaNextButtonLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.nextPageLabel:void 0},isNavBackwardDisabled(){return!this.circular&&this.d_activeIndex===0||this.value.length<=this.d_numVisible},isNavForwardDisabled(){return!this.circular&&this.d_activeIndex===this.value.length-1||this.value.length<=this.d_numVisible}},components:{ChevronLeftIcon:M,ChevronRightIcon:j,ChevronUpIcon:te,ChevronDownIcon:A},directives:{ripple:D}},q=[`disabled`,`aria-label`],J=[`data-p-active`,`aria-selected`,`aria-controls`,`onKeydown`,`data-p-galleria-thumbnail-item-current`,`data-p-galleria-thumbnail-item-active`,`data-p-galleria-thumbnail-item-start`,`data-p-galleria-thumbnail-item-end`],Y=[`tabindex`,`aria-label`,`aria-current`,`onClick`],X=[`disabled`,`aria-label`];function Z(e,r,i,p,m,h){let g=D;return a(),u(`div`,l({class:e.cx(`thumbnails`)},e.ptm(`thumbnails`)),[f(`div`,l({class:e.cx(`thumbnailContent`)},e.ptm(`thumbnailContent`)),[i.showThumbnailNavigators?t((a(),u(`button`,l({key:0,class:e.cx(`thumbnailPrevButton`),disabled:h.isNavBackwardDisabled,type:`button`,"aria-label":h.ariaPrevButtonLabel,onClick:r[0]||=e=>h.navBackward(e)},{...i.prevButtonProps,...e.ptm(`thumbnailPrevButton`)},{"data-pc-group-section":`thumbnailnavigator`}),[(a(),s(o(i.templates.previousthumbnailicon||(i.isVertical?`ChevronUpIcon`:`ChevronLeftIcon`)),l({class:e.cx(`thumbnailPrevIcon`)},e.ptm(`thumbnailPrevIcon`)),null,16,[`class`]))],16,q)),[[g]]):c(``,!0),f(`div`,l({class:e.cx(`thumbnailsViewport`),style:{height:i.isVertical?i.contentHeight:``}},e.ptm(`thumbnailsViewport`)),[f(`div`,l({ref:`itemsContainer`,class:e.cx(`thumbnailItems`),role:`tablist`,onTransitionend:r[1]||=e=>h.onTransitionEnd(e),onTouchstart:r[2]||=e=>h.onTouchStart(e),onTouchmove:r[3]||=e=>h.onTouchMove(e),onTouchend:r[4]||=e=>h.onTouchEnd(e)},e.ptm(`thumbnailItems`)),[(a(!0),u(d,null,n(i.value,(t,n)=>(a(),u(`div`,l({key:`p-galleria-thumbnail-item-${n}`,class:e.cx(`thumbnailItem`,{index:n,activeIndex:i.activeIndex}),role:`tab`,"data-p-active":i.activeIndex===n,"aria-selected":i.activeIndex===n,"aria-controls":i.containerId+`_item_`+n,onKeydown:e=>h.onThumbnailKeydown(e,n)},{ref_for:!0},e.ptm(`thumbnailItem`),{"data-p-galleria-thumbnail-item-current":i.activeIndex===n,"data-p-galleria-thumbnail-item-active":h.isItemActive(n),"data-p-galleria-thumbnail-item-start":h.firstItemAciveIndex()===n,"data-p-galleria-thumbnail-item-end":h.lastItemActiveIndex()===n}),[f(`div`,l({class:e.cx(`thumbnail`),tabindex:i.activeIndex===n?`0`:`-1`,"aria-label":h.ariaPageLabel(n+1),"aria-current":i.activeIndex===n?`page`:void 0,onClick:e=>h.onItemClick(n)},{ref_for:!0},e.ptm(`thumbnail`)),[i.templates.thumbnail?(a(),s(o(i.templates.thumbnail),{key:0,item:t},null,8,[`item`])):c(``,!0)],16,Y)],16,J))),128))],16)],16),i.showThumbnailNavigators?t((a(),u(`button`,l({key:1,class:e.cx(`thumbnailNextButton`),disabled:h.isNavForwardDisabled,type:`button`,"aria-label":h.ariaNextButtonLabel,onClick:r[5]||=e=>h.navForward(e)},{...i.nextButtonProps,...e.ptm(`thumbnailNextButton`)},{"data-pc-group-section":`thumbnailnavigator`}),[(a(),s(o(i.templates.nextthumbnailicon||(i.isVertical?`ChevronDownIcon`:`ChevronRightIcon`)),l({class:e.cx(`thumbnailNextIcon`)},e.ptm(`thumbnailNextIcon`)),null,16,[`class`]))],16,X)),[[g]]):c(``,!0)],16)],16)}var re={name:`GalleriaContent`,hostName:`Galleria`,extends:C,inheritAttrs:!1,interval:null,emits:[`activeitem-change`,`mask-hide`],data(){return{activeIndex:this.$attrs.activeIndex,numVisible:this.$attrs.numVisible,slideShowActive:!1}},watch:{"$attrs.value":function(e){e&&e.length<this.numVisible&&(this.numVisible=e.length)},"$attrs.activeIndex":function(e){this.activeIndex=e},"$attrs.numVisible":function(e){this.numVisible=e},"$attrs.autoPlay":function(e){e?this.startSlideShow():this.stopSlideShow()}},updated(){this.$emit(`activeitem-change`,this.activeIndex)},beforeUnmount(){this.slideShowActive&&this.stopSlideShow()},methods:{getPTOptions(e){return this.ptm(e,{props:{...this.$attrs,pt:this.pt,unstyled:this.unstyled}})},isAutoPlayActive(){return this.slideShowActive},startSlideShow(){this.interval=I(()=>{let e=this.$attrs.circular&&this.$attrs.value.length-1===this.activeIndex?0:this.activeIndex+1;this.activeIndex=e},this.$attrs.transitionInterval),this.slideShowActive=!0},stopSlideShow(){this.interval&&clearInterval(this.interval),this.slideShowActive=!1},getPositionClass(e,t){let n=[`top`,`left`,`bottom`,`right`].find(e=>e===t);return n?`${e}-${n}`:``},isVertical(){return this.$attrs.thumbnailsPosition===`left`||this.$attrs.thumbnailsPosition===`right`}},computed:{closeAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.close:void 0}},components:{GalleriaItem:K,GalleriaThumbnails:E(ne,[[`render`,Z]]),TimesIcon:k},directives:{ripple:D}},ie=[`id`,`aria-label`,`aria-roledescription`],ae=[`aria-label`],oe=[`aria-live`];function Q(e,n,i,d,m,h){let g=r(`GalleriaItem`),_=r(`GalleriaThumbnails`),v=D;return e.$attrs.value&&e.$attrs.value.length>0?(a(),u(`div`,l({key:0,id:e.$id,role:`region`,class:[e.cx(`root`),e.$attrs.containerClass],style:e.$attrs.containerStyle,"aria-label":e.$attrs.ariaLabel,"aria-roledescription":e.$attrs.ariaRoledescription},{...e.$attrs.containerProps,...h.getPTOptions(`root`)}),[e.$attrs.fullScreen?t((a(),u(`button`,l({key:0,autofocus:``,type:`button`,class:e.cx(`closeButton`),"aria-label":h.closeAriaLabel,onClick:n[0]||=t=>e.$emit(`mask-hide`)},h.getPTOptions(`closeButton`)),[(a(),s(o(e.$attrs.templates.closeicon||`TimesIcon`),l({class:e.cx(`closeIcon`)},h.getPTOptions(`closeIcon`)),null,16,[`class`]))],16,ae)),[[v]]):c(``,!0),e.$attrs.templates&&e.$attrs.templates.header?(a(),u(`div`,l({key:1,class:e.cx(`header`)},h.getPTOptions(`header`)),[(a(),s(o(e.$attrs.templates.header)))],16)):c(``,!0),f(`div`,l({class:e.cx(`content`),"aria-live":e.$attrs.autoPlay?`polite`:`off`},h.getPTOptions(`content`)),[p(g,{id:e.$id,activeIndex:m.activeIndex,"onUpdate:activeIndex":n[1]||=e=>m.activeIndex=e,slideShowActive:m.slideShowActive,"onUpdate:slideShowActive":n[2]||=e=>m.slideShowActive=e,value:e.$attrs.value,circular:e.$attrs.circular,templates:e.$attrs.templates,showIndicators:e.$attrs.showIndicators,changeItemOnIndicatorHover:e.$attrs.changeItemOnIndicatorHover,showItemNavigators:e.$attrs.showItemNavigators,autoPlay:e.$attrs.autoPlay,onStartSlideshow:h.startSlideShow,onStopSlideshow:h.stopSlideShow,pt:e.pt,unstyled:e.unstyled},null,8,[`id`,`activeIndex`,`slideShowActive`,`value`,`circular`,`templates`,`showIndicators`,`changeItemOnIndicatorHover`,`showItemNavigators`,`autoPlay`,`onStartSlideshow`,`onStopSlideshow`,`pt`,`unstyled`]),e.$attrs.showThumbnails?(a(),s(_,{key:0,activeIndex:m.activeIndex,"onUpdate:activeIndex":n[3]||=e=>m.activeIndex=e,slideShowActive:m.slideShowActive,"onUpdate:slideShowActive":n[4]||=e=>m.slideShowActive=e,containerId:e.$id,value:e.$attrs.value,templates:e.$attrs.templates,numVisible:m.numVisible,responsiveOptions:e.$attrs.responsiveOptions,circular:e.$attrs.circular,isVertical:h.isVertical(),contentHeight:e.$attrs.verticalThumbnailViewPortHeight,showThumbnailNavigators:e.$attrs.showThumbnailNavigators,prevButtonProps:e.$attrs.prevButtonProps,nextButtonProps:e.$attrs.nextButtonProps,onStopSlideshow:h.stopSlideShow,pt:e.pt,unstyled:e.unstyled},null,8,[`activeIndex`,`slideShowActive`,`containerId`,`value`,`templates`,`numVisible`,`responsiveOptions`,`circular`,`isVertical`,`contentHeight`,`showThumbnailNavigators`,`prevButtonProps`,`nextButtonProps`,`onStopSlideshow`,`pt`,`unstyled`])):c(``,!0)],16,oe),e.$attrs.templates&&e.$attrs.templates.footer?(a(),u(`div`,l({key:2,class:e.cx(`footer`)},h.getPTOptions(`footer`)),[(a(),s(o(e.$attrs.templates.footer)))],16)):c(``,!0)],16,ie)):c(``,!0)}var se=E(re,[[`render`,Q]]),ce=e({default:()=>$}),le={name:`Galleria`,extends:R,inheritAttrs:!1,emits:[`update:activeIndex`,`update:visible`],container:null,mask:null,documentKeydownListener:null,data(){return{containerVisible:this.visible,target:null}},updated(){this.fullScreen&&this.visible&&(this.containerVisible=this.visible)},beforeUnmount(){this.fullScreen&&P(),this.mask=null,this.container&&=(T.clear(this.container.$el||this.container),null)},methods:{onBeforeEnter(e){T.set(`modal`,e,this.baseZIndex||this.$primevue.config.zIndex.modal)},onEnter(e){this.target=document.activeElement,this.mask.style.zIndex=String(parseInt(e.style.zIndex,10)-1),F(),this.focus(),this.bindGlobalListeners()},onBeforeLeave(){!this.isUnstyled&&x(this.mask,`p-overlay-mask-leave-active`)},onLeave(){ee(this.target),this.target=null},onAfterLeave(e){T.clear(e),this.containerVisible=!1,P(),this.unbindGlobalListeners()},onActiveItemChange(e){this.activeIndex!==e&&this.$emit(`update:activeIndex`,e)},maskHide(){this.$emit(`update:visible`,!1)},containerRef(e){this.container=e},maskRef(e){this.mask=e},onKeyDown(e){e.code===`Escape`&&this.maskHide()},bindDocumentKeyDownListener(){this.documentKeydownListener||(this.documentKeydownListener=this.onKeyDown.bind(this),window.document.addEventListener(`keydown`,this.documentKeydownListener))},unbindDocumentKeyDownListener(){this.documentKeydownListener&&=(window.document.removeEventListener(`keydown`,this.documentKeydownListener),null)},bindGlobalListeners(){this.fullScreen&&this.bindDocumentKeyDownListener()},unbindGlobalListeners(){this.fullScreen&&this.unbindDocumentKeyDownListener()},focus(){let e=this.container.$el.querySelector(`[autofocus]`);e&&e.focus()}},components:{GalleriaContent:se,Portal:O},directives:{focustrap:N}},ue=[`aria-modal`];function de(e,n,o,d,f,h){let g=r(`GalleriaContent`),_=r(`Portal`),v=N;return e.fullScreen?(a(),s(_,{key:0},{default:i(()=>[f.containerVisible?(a(),u(`div`,l({key:0,ref:h.maskRef,class:[e.cx(`mask`),e.maskClass],role:`dialog`,"aria-modal":e.fullScreen?`true`:void 0},e.ptm(`mask`)),[p(m,l({name:`p-galleria`,onBeforeEnter:h.onBeforeEnter,onEnter:h.onEnter,onBeforeLeave:h.onBeforeLeave,onLeave:h.onLeave,onAfterLeave:h.onAfterLeave,appear:``},e.ptm(`transition`)),{default:i(()=>[e.visible?t((a(),s(g,l({key:0,ref:h.containerRef,onMaskHide:h.maskHide,templates:e.$slots,onActiveitemChange:h.onActiveItemChange,pt:e.pt,unstyled:e.unstyled},e.$props),null,16,[`onMaskHide`,`templates`,`onActiveitemChange`,`pt`,`unstyled`])),[[v]]):c(``,!0)]),_:1},16,[`onBeforeEnter`,`onEnter`,`onBeforeLeave`,`onLeave`,`onAfterLeave`])],16,ue)):c(``,!0)]),_:1})):(a(),s(g,l({key:1,templates:e.$slots,onActiveitemChange:h.onActiveItemChange,pt:e.pt,unstyled:e.unstyled},e.$props),null,16,[`templates`,`onActiveitemChange`,`pt`,`unstyled`]))}var $=E(le,[[`render`,de]]);export{ce as n,L as r,$ as t};