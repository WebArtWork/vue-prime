import{n as e}from"./hePW80VL.js";import{B as t,Ft as n,Q as r,R as i,V as a,W as o,d as s,f as c,k as l,p as u,r as d,u as f,v as p}from"./C0jfPRRZ.js";import{Et as m,K as h,M as g,N as _,St as v,U as y,V as b,r as x,t as S,ut as C}from"./BEu0NvCe.js";import{t as w}from"./BDNMzG2s.js";import{i as T,t as E}from"#entry";import{t as D}from"./C9PyEBsS.js";import{t as O}from"./SgxSXEne.js";import{t as k}from"./B8lfV0MI.js";import{t as A}from"./BO7CJUI5.js";import{t as j}from"./CSenir33.js";var M=x.extend({name:`carousel`,style:`
    .p-carousel {
        display: flex;
        flex-direction: column;
    }

    .p-carousel-content-container {
        display: flex;
        flex-direction: column;
        overflow: auto;
    }

    .p-carousel-content {
        display: flex;
        flex-direction: row;
        gap: dt('carousel.content.gap');
    }

    .p-carousel-content:dir(rtl) {
        flex-direction: row-reverse;
    }

    .p-carousel-viewport {
        overflow: hidden;
        width: 100%;
    }

    .p-carousel-item-list {
        display: flex;
        flex-direction: row;
    }

    .p-carousel-item-list:dir(rtl) {
        flex-direction: row-reverse;
    }

    .p-carousel-prev-button,
    .p-carousel-next-button {
        align-self: center;
        flex-shrink: 0;
    }

    .p-carousel-indicator-list {
        display: flex;
        flex-direction: row;
        justify-content: center;
        flex-wrap: wrap;
        padding: dt('carousel.indicator.list.padding');
        gap: dt('carousel.indicator.list.gap');
        margin: 0;
        list-style: none;
    }

    .p-carousel-indicator-button {
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('carousel.indicator.background');
        width: dt('carousel.indicator.width');
        height: dt('carousel.indicator.height');
        border: 0 none;
        transition:
            background dt('carousel.transition.duration'),
            color dt('carousel.transition.duration'),
            outline-color dt('carousel.transition.duration'),
            box-shadow dt('carousel.transition.duration');
        outline-color: transparent;
        border-radius: dt('carousel.indicator.border.radius');
        padding: 0;
        margin: 0;
        user-select: none;
        cursor: pointer;
    }

    .p-carousel-indicator-button:focus-visible {
        box-shadow: dt('carousel.indicator.focus.ring.shadow');
        outline: dt('carousel.indicator.focus.ring.width') dt('carousel.indicator.focus.ring.style') dt('carousel.indicator.focus.ring.color');
        outline-offset: dt('carousel.indicator.focus.ring.offset');
    }

    .p-carousel-indicator-button:hover {
        background: dt('carousel.indicator.hover.background');
    }

    .p-carousel-indicator-active .p-carousel-indicator-button {
        background: dt('carousel.indicator.active.background');
    }

    .p-carousel-vertical .p-carousel-content {
        flex-direction: column;
    }

    .p-carousel-vertical .p-carousel-item-list {
        flex-direction: column;
        height: 100%;
    }

    .p-items-hidden .p-carousel-item {
        visibility: hidden;
    }

    .p-items-hidden .p-carousel-item.p-carousel-item-active {
        visibility: visible;
    }
`,classes:{root:({instance:e})=>[`p-carousel p-component`,{"p-carousel-vertical":e.isVertical(),"p-carousel-horizontal":!e.isVertical()}],header:`p-carousel-header`,contentContainer:`p-carousel-content-container`,content:`p-carousel-content`,pcPrevButton:({instance:e})=>[`p-carousel-prev-button`,{"p-disabled":e.backwardIsDisabled}],viewport:`p-carousel-viewport`,itemList:`p-carousel-item-list`,itemClone:({index:e,value:t,totalShiftedItems:n,d_numVisible:r})=>[`p-carousel-item p-carousel-item-clone`,{"p-carousel-item-active":n*-1===t.length+r,"p-carousel-item-start":e===0,"p-carousel-item-end":t.slice(-1*r).length-1===e}],item:({instance:e,index:t})=>[`p-carousel-item`,{"p-carousel-item-active":e.firstIndex()<=t&&e.lastIndex()>=t,"p-carousel-item-start":e.firstIndex()===t,"p-carousel-item-end":e.lastIndex()===t}],pcNextButton:({instance:e})=>[`p-carousel-next-button`,{"p-disabled":e.forwardIsDisabled}],indicatorList:`p-carousel-indicator-list`,indicator:({instance:e,index:t})=>[`p-carousel-indicator`,{"p-carousel-indicator-active":e.d_page===t}],indicatorButton:`p-carousel-indicator-button`,footer:`p-carousel-footer`}}),N={name:`BaseCarousel`,extends:S,props:{value:null,page:{type:Number,default:0},numVisible:{type:Number,default:1},numScroll:{type:Number,default:1},responsiveOptions:Array,orientation:{type:String,default:`horizontal`},verticalViewPortHeight:{type:String,default:`300px`},contentClass:String,containerClass:String,indicatorsContentClass:String,circular:{type:Boolean,default:!1},autoplayInterval:{type:Number,default:0},showNavigators:{type:Boolean,default:!0},showIndicators:{type:Boolean,default:!0},prevButtonProps:{type:Object,default:()=>({severity:`secondary`,text:!0,rounded:!0})},nextButtonProps:{type:Object,default:()=>({severity:`secondary`,text:!0,rounded:!0})}},style:M,provide(){return{$pcCarousel:this,$parentInstance:this}}},P=e({default:()=>H}),F={name:`Carousel`,extends:N,inheritAttrs:!1,emits:[`update:page`],isRemainingItemsAdded:!1,data(){return{remainingItems:0,d_numVisible:this.numVisible,d_numScroll:this.numScroll,d_oldNumScroll:0,d_oldNumVisible:0,d_oldValue:null,d_page:this.page,totalShiftedItems:this.page*this.numScroll*-1,allowAutoplay:!!this.autoplayInterval,d_circular:this.circular||this.allowAutoplay,swipeThreshold:20}},watch:{page(e){e>this.d_page?this.navForward({},e):e<this.d_page&&this.navBackward({},e),this.d_page=e},circular(e){this.d_circular=e},numVisible(e,t){this.d_numVisible=e,this.d_oldNumVisible=t},numScroll(e,t){this.d_oldNumScroll=t,this.d_numScroll=e},value(e){this.d_oldValue=e}},mounted(){let e=!1;if(this.createStyle(),this.calculatePosition(),this.responsiveOptions&&this.bindDocumentListeners(),this.isCircular()){let t=this.totalShiftedItems;this.d_page===0?t=-1*this.d_numVisible:t===0&&(t=-1*this.value.length,this.remainingItems>0&&(this.isRemainingItemsAdded=!0)),t!==this.totalShiftedItems&&(this.totalShiftedItems=t,e=!0)}!e&&this.isAutoplay()&&this.startAutoplay()},updated(){if(!this.empty){let e=this.isCircular(),t=!1,n=this.totalShiftedItems;if(this.autoplayInterval&&this.stopAutoplay(),this.d_oldNumScroll!==this.d_numScroll||this.d_oldNumVisible!==this.d_numVisible||this.d_oldValue.length!==this.value.length){this.remainingItems=(this.value.length-this.d_numVisible)%this.d_numScroll;let r=this.d_page;this.totalIndicators!==0&&r>=this.totalIndicators&&(r=this.totalIndicators-1,this.$emit(`update:page`,r),this.d_page=r,t=!0),n=r*this.d_numScroll*-1,e&&(n-=this.d_numVisible),r===this.totalIndicators-1&&this.remainingItems>0?(n+=-1*this.remainingItems+this.d_numScroll,this.isRemainingItemsAdded=!0):this.isRemainingItemsAdded=!1,n!==this.totalShiftedItems&&(this.totalShiftedItems=n,t=!0),this.d_oldNumScroll=this.d_numScroll,this.d_oldNumVisible=this.d_numVisible,this.d_oldValue=this.value,this.$refs.itemsContainer.style.transform=this.isVertical()?`translate3d(0, ${n*(100/this.d_numVisible)}%, 0)`:`translate3d(${n*(100/this.d_numVisible)}%, 0, 0)`}e&&(this.d_page===0?n=-1*this.d_numVisible:n===0&&(n=-1*this.value.length,this.remainingItems>0&&(this.isRemainingItemsAdded=!0)),n!==this.totalShiftedItems&&(this.totalShiftedItems=n,t=!0)),!t&&this.isAutoplay()&&this.startAutoplay()}},beforeUnmount(){this.responsiveOptions&&this.unbindDocumentListeners(),this.autoplayInterval&&this.stopAutoplay()},methods:{getIndicatorPTOptions(e,t){return this.ptm(e,{context:{highlighted:t===this.d_page}})},getItemPTOptions(e,t){return this.ptm(e,{context:{index:t,active:this.firstIndex()<=t&&this.lastIndex()>=t,start:this.firstIndex()===t,end:this.lastIndex()===t}})},step(e,t){let n=this.totalShiftedItems,r=this.isCircular();if(t!=null)n=this.d_numScroll*t*-1,r&&(n-=this.d_numVisible),this.isRemainingItemsAdded=!1;else{n+=this.d_numScroll*e,this.isRemainingItemsAdded&&=(n+=this.remainingItems-this.d_numScroll*e,!1);let i=r?n+this.d_numVisible:n;t=Math.abs(Math.floor(i/this.d_numScroll))}r&&this.d_page===this.totalIndicators-1&&e===-1?(n=-1*(this.value.length+this.d_numVisible),t=0):r&&this.d_page===0&&e===1?(n=0,t=this.totalIndicators-1):t===this.totalIndicators-1&&this.remainingItems>0&&(n+=this.remainingItems*-1-this.d_numScroll*e,this.isRemainingItemsAdded=!0),this.$refs.itemsContainer&&(!this.isUnstyled&&g(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transform=this.isVertical()?`translate3d(0, ${n*(100/this.d_numVisible)}%, 0)`:`translate3d(${n*(100/this.d_numVisible)}%, 0, 0)`,this.$refs.itemsContainer.style.transition=`transform 500ms ease 0s`),this.totalShiftedItems=n,this.$emit(`update:page`,t),this.d_page=t},calculatePosition(){if(this.$refs.itemsContainer&&this.responsiveOptions){let e=window.innerWidth,t={numVisible:this.numVisible,numScroll:this.numScroll};for(let n=0;n<this.responsiveOptions.length;n++){let r=this.responsiveOptions[n];parseInt(r.breakpoint,10)>=e&&(t=r)}if(this.d_numScroll!==t.numScroll){let e=this.d_page;e=parseInt(e*this.d_numScroll/t.numScroll),this.totalShiftedItems=t.numScroll*e*-1,this.isCircular()&&(this.totalShiftedItems-=t.numVisible),this.d_numScroll=t.numScroll,this.$emit(`update:page`,e),this.d_page=e}this.d_numVisible!==t.numVisible&&(this.d_numVisible=t.numVisible)}},navBackward(e,t){(this.d_circular||this.d_page!==0)&&this.step(1,t),this.allowAutoplay=!1,e.cancelable&&e.preventDefault()},navForward(e,t){(this.d_circular||this.d_page<this.totalIndicators-1)&&this.step(-1,t),this.allowAutoplay=!1,e.cancelable&&e.preventDefault()},onIndicatorClick(e,t){let n=this.d_page;t>n?this.navForward(e,t):t<n&&this.navBackward(e,t)},onTransitionEnd(){this.$refs.itemsContainer&&(!this.isUnstyled&&b(this.$refs.itemsContainer,`p-items-hidden`),this.$refs.itemsContainer.style.transition=``,(this.d_page===0||this.d_page===this.totalIndicators-1)&&this.isCircular()&&(this.$refs.itemsContainer.style.transform=this.isVertical()?`translate3d(0, ${this.totalShiftedItems*(100/this.d_numVisible)}%, 0)`:`translate3d(${this.totalShiftedItems*(100/this.d_numVisible)}%, 0, 0)`))},onTouchStart(e){let t=e.changedTouches[0];this.startPos={x:t.pageX,y:t.pageY}},onTouchMove(e){let t=e.changedTouches[0],n=this.isVertical()?t.pageY-this.startPos.y:t.pageX-this.startPos.x;Math.abs(n)>this.swipeThreshold&&e.cancelable&&e.preventDefault()},onTouchEnd(e){let t=e.changedTouches[0];this.isVertical()?this.changePageOnTouch(e,t.pageY-this.startPos.y):this.changePageOnTouch(e,t.pageX-this.startPos.x)},changePageOnTouch(e,t){Math.abs(t)>this.swipeThreshold&&(t<0?this.navForward(e):this.navBackward(e))},onIndicatorKeydown(e){switch(e.code){case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`ArrowUp`:case`ArrowDown`:case`PageUp`:case`PageDown`:e.preventDefault();break;case`Tab`:this.onTabKey()}},onRightKey(){let e=[...y(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,t+1===e.length?e.length-1:t+1)},onLeftKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)},onHomeKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)},onEndKey(){let e=[...y(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(t,e.length-1)},onTabKey(){let e=[...y(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=e.findIndex(e=>_(e,`data-p-active`)===!0),n=C(this.$refs.indicatorContent,`[data-pc-section="indicator"] > button[tabindex="0"]`),r=e.findIndex(e=>e===n.parentElement);e[r].children[0].tabIndex=`-1`,e[t].children[0].tabIndex=`0`},findFocusedIndicatorIndex(){let e=[...y(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)],t=C(this.$refs.indicatorContent,`[data-pc-section="indicator"] > button[tabindex="0"]`);return e.findIndex(e=>e===t.parentElement)},changedFocusedIndicator(e,t){let n=[...y(this.$refs.indicatorContent,`[data-pc-section="indicator"]`)];n[e].children[0].tabIndex=`-1`,n[t].children[0].tabIndex=`0`,n[t].children[0].focus()},bindDocumentListeners(){this.documentResizeListener||(this.documentResizeListener=e=>{this.calculatePosition(e)},window.addEventListener(`resize`,this.documentResizeListener))},unbindDocumentListeners(){this.documentResizeListener&&=(window.removeEventListener(`resize`,this.documentResizeListener),null)},startAutoplay(){this.interval=j(()=>{this.d_page===this.totalIndicators-1?this.step(-1,0):this.step(-1,this.d_page+1)},this.autoplayInterval)},stopAutoplay(){this.interval&&clearInterval(this.interval)},createStyle(){this.carouselStyle||(this.carouselStyle=document.createElement(`style`),this.carouselStyle.type=`text/css`,h(this.carouselStyle,`nonce`,this.$primevue?.config?.csp?.nonce),document.body.appendChild(this.carouselStyle));let e=`
                .p-carousel[${this.$attrSelector}] .p-carousel-item {
                    flex: 1 0 ${100/this.d_numVisible}%
                }
            `;if(this.responsiveOptions&&!this.isUnstyled){let t=[...this.responsiveOptions],n=v();t.sort((e,t)=>{let r=e.breakpoint,i=t.breakpoint;return m(r,i,-1,n)});for(let n=0;n<t.length;n++){let r=t[n];e+=`
                        @media screen and (max-width: ${r.breakpoint}) {
                            .p-carousel[${this.$attrSelector}] .p-carousel-item {
                                flex: 1 0 ${100/r.numVisible}%
                            }
                        }
                    `}}this.carouselStyle.innerHTML=e},isVertical(){return this.orientation===`vertical`},hasValidItemCount(){return this.value&&this.value.length>this.d_numVisible},isCircular(){return this.hasValidItemCount()&&this.d_circular},isAutoplay(){return this.hasValidItemCount()&&this.autoplayInterval&&this.allowAutoplay},firstIndex(){return this.isCircular()?-1*(this.totalShiftedItems+this.d_numVisible):this.totalShiftedItems*-1},lastIndex(){return this.firstIndex()+this.d_numVisible-1},ariaSlideNumber(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slideNumber.replace(/{slideNumber}/g,e):void 0},ariaPageLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},computed:{totalIndicators(){return this.value?Math.max(Math.ceil((this.value.length-this.d_numVisible)/this.d_numScroll)+1,0):0},backwardIsDisabled(){return this.value&&(!this.circular||this.value.length<this.d_numVisible)&&this.d_page===0},forwardIsDisabled(){return this.value&&(!this.circular||this.value.length<this.d_numVisible)&&(this.d_page===this.totalIndicators-1||this.totalIndicators===0)},ariaSlideLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.slide:void 0},ariaPrevButtonLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.prevPageLabel:void 0},ariaNextButtonLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.nextPageLabel:void 0},empty(){return!this.value||this.value.length===0},emptyMessageText(){return this.$primevue.config?.locale?.emptyMessage||``}},components:{Button:E,ChevronRightIcon:k,ChevronDownIcon:D,ChevronLeftIcon:A,ChevronUpIcon:O},directives:{ripple:T}},I=[`aria-live`],L=[`data-p-carousel-item-active`,`data-p-carousel-item-start`,`data-p-carousel-item-end`],R=[`aria-hidden`,`aria-label`,`aria-roledescription`,`data-p-carousel-item-active`,`data-p-carousel-item-start`,`data-p-carousel-item-end`],z=[`data-p-active`],B=[`tabindex`,`aria-label`,`aria-current`,`onClick`];function V(e,m,h,g,_,v){let y=E;return i(),u(`div`,l({class:e.cx(`root`),role:`region`},e.ptmi(`root`)),[e.$slots.header?(i(),u(`div`,l({key:0,class:e.cx(`header`)},e.ptm(`header`)),[a(e.$slots,`header`)],16)):c(``,!0),v.empty?a(e.$slots,`empty`,{},()=>[p(n(v.emptyMessageText),1)],void 0,2):(i(),u(`div`,l({key:1,class:[e.cx(`contentContainer`),e.containerClass]},e.ptm(`contentContainer`)),[f(`div`,l({class:[e.cx(`content`),e.contentClass],"aria-live":_.allowAutoplay?`polite`:`off`},e.ptm(`content`)),[e.showNavigators?(i(),s(y,l({key:0,class:e.cx(`pcPrevButton`),disabled:v.backwardIsDisabled,"aria-label":v.ariaPrevButtonLabel,unstyled:e.unstyled,onClick:v.navBackward},e.prevButtonProps,{pt:e.ptm(`pcPrevButton`),"data-pc-group-section":`navigator`}),{icon:r(t=>[a(e.$slots,`previcon`,{},()=>[(i(),s(o(v.isVertical()?`ChevronUpIcon`:`ChevronLeftIcon`),l({class:t.icon},e.ptm(`pcPrevButton`).icon),null,16,[`class`]))])]),_:3},16,[`class`,`disabled`,`aria-label`,`unstyled`,`onClick`,`pt`])):c(``,!0),f(`div`,l({class:e.cx(`viewport`),style:[{height:v.isVertical()?e.verticalViewPortHeight:`auto`}],onTouchend:m[1]||=(...e)=>v.onTouchEnd&&v.onTouchEnd(...e),onTouchstart:m[2]||=(...e)=>v.onTouchStart&&v.onTouchStart(...e),onTouchmove:m[3]||=(...e)=>v.onTouchMove&&v.onTouchMove(...e)},e.ptm(`viewport`)),[f(`div`,l({ref:`itemsContainer`,class:e.cx(`itemList`),onTransitionend:m[0]||=(...e)=>v.onTransitionEnd&&v.onTransitionEnd(...e)},e.ptm(`itemList`)),[v.isCircular()?(i(!0),u(d,{key:0},t(e.value.slice(-1*_.d_numVisible),(t,n)=>(i(),u(`div`,l({key:n+`_scloned`,class:e.cx(`itemClone`,{index:n,value:e.value,totalShiftedItems:_.totalShiftedItems,d_numVisible:_.d_numVisible})},{ref_for:!0},e.ptm(`itemClone`),{"data-p-carousel-item-active":_.totalShiftedItems*-1===e.value.length+_.d_numVisible,"data-p-carousel-item-start":n===0,"data-p-carousel-item-end":e.value.slice(-1*_.d_numVisible).length-1===n}),[a(e.$slots,`item`,{data:t,index:n})],16,L))),128)):c(``,!0),(i(!0),u(d,null,t(e.value,(t,n)=>(i(),u(`div`,l({key:n,class:e.cx(`item`,{index:n}),role:`group`,"aria-hidden":v.firstIndex()>n||v.lastIndex()<n||void 0,"aria-label":v.ariaSlideNumber(n),"aria-roledescription":v.ariaSlideLabel},{ref_for:!0},v.getItemPTOptions(`item`,n),{"data-p-carousel-item-active":v.firstIndex()<=n&&v.lastIndex()>=n,"data-p-carousel-item-start":v.firstIndex()===n,"data-p-carousel-item-end":v.lastIndex()===n}),[a(e.$slots,`item`,{data:t,index:n})],16,R))),128)),v.isCircular()?(i(!0),u(d,{key:1},t(e.value.slice(0,_.d_numVisible),(t,n)=>(i(),u(`div`,l({key:n+`_fcloned`,class:e.cx(`itemClone`,{index:n,value:e.value,totalShiftedItems:_.totalShiftedItems,d_numVisible:_.d_numVisible})},{ref_for:!0},e.ptm(`itemClone`)),[a(e.$slots,`item`,{data:t,index:n})],16))),128)):c(``,!0)],16)],16),e.showNavigators?(i(),s(y,l({key:1,class:e.cx(`pcNextButton`),disabled:v.forwardIsDisabled,"aria-label":v.ariaNextButtonLabel,unstyled:e.unstyled,onClick:v.navForward},e.nextButtonProps,{pt:e.ptm(`pcNextButton`),"data-pc-group-section":`navigator`}),{icon:r(t=>[a(e.$slots,`nexticon`,{},()=>[(i(),s(o(v.isVertical()?`ChevronDownIcon`:`ChevronRightIcon`),l({class:t.class},e.ptm(`pcNextButton`).icon),null,16,[`class`]))])]),_:3},16,[`class`,`disabled`,`aria-label`,`unstyled`,`onClick`,`pt`])):c(``,!0)],16,I),v.totalIndicators>=0&&e.showIndicators?(i(),u(`ul`,l({key:0,ref:`indicatorContent`,class:[e.cx(`indicatorList`),e.indicatorsContentClass],onKeydown:m[4]||=(...e)=>v.onIndicatorKeydown&&v.onIndicatorKeydown(...e)},e.ptm(`indicatorList`)),[(i(!0),u(d,null,t(v.totalIndicators,(t,n)=>(i(),u(`li`,l({key:`p-carousel-indicator-`+n.toString(),class:e.cx(`indicator`,{index:n})},{ref_for:!0},v.getIndicatorPTOptions(`indicator`,n),{"data-p-active":_.d_page===n}),[f(`button`,l({class:e.cx(`indicatorButton`),type:`button`,tabindex:_.d_page===n?`0`:`-1`,"aria-label":v.ariaPageLabel(n+1),"aria-current":_.d_page===n?`page`:void 0,onClick:e=>v.onIndicatorClick(e,n)},{ref_for:!0},v.getIndicatorPTOptions(`indicatorButton`,n)),null,16,B)],16,z))),128))],16)):c(``,!0)],16)),e.$slots.footer?(i(),u(`div`,l({key:3,class:e.cx(`footer`)},e.ptm(`footer`)),[a(e.$slots,`footer`)],16)):c(``,!0)],16)}var H=w(F,[[`render`,V]]);export{P as n,M as r,H as t};