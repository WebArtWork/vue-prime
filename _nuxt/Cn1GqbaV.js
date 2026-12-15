//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./L2Wj9kN3.js";import{Ar as n,B as r,Dt as i,Gn as a,Hn as o,Nr as s,Rn as c,Un as l,Wn as u,Wt as d,Yn as f,_ as p,br as m,fr as h,hr as g,jn as _,lr as v,nr as y,pr as b,s as x,t as S,yr as C,yt as w}from"#entry";import{t as T}from"./zMEd-X4m.js";import{t as E}from"./rKjem17g.js";import{t as D}from"./C8I1R7C6.js";import{n as O,t as k}from"./D04DGCc0.js";var A=r.extend({name:`drawer`,style:`
    .p-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border-style: solid;
        border-color: dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .p-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .p-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .p-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .p-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .p-drawer-full .p-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .p-drawer-left .p-drawer-enter-active {
        animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-left .p-drawer-leave-active {
        animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-right .p-drawer-enter-active {
        animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-right .p-drawer-leave-active {
        animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-top .p-drawer-enter-active {
        animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-top .p-drawer-leave-active {
        animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-bottom .p-drawer-enter-active {
        animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-bottom .p-drawer-leave-active {
        animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-full .p-drawer-enter-active {
        animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-full .p-drawer-leave-active {
        animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    
    .p-drawer-left .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .p-drawer-right .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .p-drawer-top .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .p-drawer-bottom .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .p-drawer-left .p-drawer-content,
    .p-drawer-right .p-drawer-content,
    .p-drawer-top .p-drawer-content,
    .p-drawer-bottom .p-drawer-content {
        width: 100%;
        height: 100%;
    }

    .p-drawer-open {
        display: flex;
    }

    .p-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }

    @keyframes p-animate-drawer-enter-left {
        from {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-left {
        to {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-right {
        from {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-right {
        to {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-top {
        from {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-top {
        to {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-bottom {
        from {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-bottom {
        to {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-full {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-drawer-leave-full {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`,classes:{mask:({instance:e,props:t})=>{let n=[`left`,`right`,`top`,`bottom`].find(e=>e===t.position);return[`p-drawer-mask`,{"p-overlay-mask p-overlay-mask-enter-active":t.modal,"p-drawer-open":e.containerVisible,"p-drawer-full":e.fullScreen},n?`p-drawer-${n}`:``]},root:({instance:e})=>[`p-drawer p-component`,{"p-drawer-full":e.fullScreen}],header:`p-drawer-header`,title:`p-drawer-title`,pcCloseButton:`p-drawer-close-button`,content:`p-drawer-content`,footer:`p-drawer-footer`},inlineStyles:{mask:({position:e,modal:t})=>({position:`fixed`,height:`100%`,width:`100%`,left:0,top:0,display:`flex`,justifyContent:e===`left`?`flex-start`:e===`right`?`flex-end`:`center`,alignItems:e===`top`?`flex-start`:e===`bottom`?`flex-end`:`center`,pointerEvents:t?`auto`:`none`}),root:{pointerEvents:`auto`}}}),j={name:`BaseDrawer`,extends:x,props:{visible:{type:Boolean,default:!1},position:{type:String,default:`left`},header:{type:null,default:null},baseZIndex:{type:Number,default:0},autoZIndex:{type:Boolean,default:!0},dismissable:{type:Boolean,default:!0},showCloseIcon:{type:Boolean,default:!0},closeButtonProps:{type:Object,default:()=>({severity:`secondary`,text:!0,rounded:!0})},closeIcon:{type:String,default:void 0},modal:{type:Boolean,default:!0},blockScroll:{type:Boolean,default:!1},closeOnEscape:{type:Boolean,default:!0}},style:A,provide(){return{$pcDrawer:this,$parentInstance:this}}},M=e({default:()=>L}),N={name:`Drawer`,extends:j,inheritAttrs:!1,emits:[`update:visible`,`show`,`after-show`,`hide`,`after-hide`,`before-hide`],data(){return{containerVisible:this.visible}},container:null,mask:null,content:null,headerContainer:null,footerContainer:null,closeButton:null,outsideClickListener:null,documentKeydownListener:null,watch:{dismissable(e){e&&!this.modal?this.bindOutsideClickListener():this.unbindOutsideClickListener()}},updated(){this.visible&&(this.containerVisible=this.visible)},beforeUnmount(){this.disableDocumentSettings(),this.mask&&this.autoZIndex&&T.clear(this.mask),this.container=null,this.mask=null},methods:{hide(){this.$emit(`update:visible`,!1)},onEnter(){this.$emit(`show`),this.focus(),this.bindDocumentKeyDownListener(),this.autoZIndex&&T.set(`modal`,this.mask,this.baseZIndex||this.$primevue.config.zIndex.modal)},onAfterEnter(){this.enableDocumentSettings(),this.$emit(`after-show`)},onBeforeLeave(){this.modal&&!this.isUnstyled&&w(this.mask,`p-overlay-mask-leave-active`),this.$emit(`before-hide`)},onLeave(){this.$emit(`hide`)},onAfterLeave(){this.autoZIndex&&T.clear(this.mask),this.unbindDocumentKeyDownListener(),this.containerVisible=!1,this.disableDocumentSettings(),this.$emit(`after-hide`)},onMaskClick(e){this.dismissable&&this.modal&&this.mask===e.target&&this.hide()},focus(){let e=e=>e&&e.querySelector(`[autofocus]`),t=this.$slots.header&&e(this.headerContainer);t||(t=this.$slots.default&&e(this.container),t||(t=this.$slots.footer&&e(this.footerContainer),t||=this.closeButton)),t&&i(t)},enableDocumentSettings(){this.dismissable&&!this.modal&&this.bindOutsideClickListener(),this.blockScroll&&k()},disableDocumentSettings(){this.unbindOutsideClickListener(),this.blockScroll&&O()},onKeydown(e){e.code===`Escape`&&this.closeOnEscape&&this.hide()},containerRef(e){this.container=e},maskRef(e){this.mask=e},contentRef(e){this.content=e},headerContainerRef(e){this.headerContainer=e},footerContainerRef(e){this.footerContainer=e},closeButtonRef(e){this.closeButton=e?e.$el:void 0},bindDocumentKeyDownListener(){this.documentKeydownListener||(this.documentKeydownListener=this.onKeydown,document.addEventListener(`keydown`,this.documentKeydownListener))},unbindDocumentKeyDownListener(){this.documentKeydownListener&&=(document.removeEventListener(`keydown`,this.documentKeydownListener),null)},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{this.isOutsideClicked(e)&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},isOutsideClicked(e){return this.container&&!this.container.contains(e.target)}},computed:{fullScreen(){return this.position===`full`},closeAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.close:void 0},dataP(){return d({"full-screen":this.position===`full`,[this.position]:this.position,open:this.containerVisible,modal:this.modal})}},directives:{focustrap:t},components:{Button:S,Portal:D,TimesIcon:E}},P=[`data-p`],F=[`role`,`aria-modal`,`data-p`];function I(e,r,i,d,p,x){let w=b(`Portal`),T=t;return v(),l(w,null,{default:C(()=>[p.containerVisible?(v(),a(`div`,y({key:0,ref:x.maskRef,onMousedown:r[0]||=(...e)=>x.onMaskClick&&x.onMaskClick(...e),class:e.cx(`mask`),style:e.sx(`mask`,!0,{position:e.position,modal:e.modal}),"data-p":x.dataP},e.ptm(`mask`)),[f(_,y({name:`p-drawer`,onEnter:x.onEnter,onAfterEnter:x.onAfterEnter,onBeforeLeave:x.onBeforeLeave,onLeave:x.onLeave,onAfterLeave:x.onAfterLeave,appear:``},e.ptm(`transition`)),{default:C(()=>[e.visible?m((v(),a(`div`,y({key:0,ref:x.containerRef,class:e.cx(`root`),style:e.sx(`root`),role:e.modal?`dialog`:`complementary`,"aria-modal":e.modal?!0:void 0,"data-p":x.dataP},e.ptmi(`root`)),[e.$slots.container?h(e.$slots,`container`,{closeCallback:x.hide},void 0,void 0,0):(v(),a(c,{key:1},[o(`div`,y({ref:x.headerContainerRef,class:e.cx(`header`)},e.ptm(`header`)),[h(e.$slots,`header`,{class:n(e.cx(`title`))},()=>[e.header?(v(),a(`div`,y({key:0,class:e.cx(`title`)},e.ptm(`title`)),s(e.header),17)):u(``,!0)]),e.showCloseIcon?h(e.$slots,`closebutton`,{closeCallback:x.hide},()=>[f(S,y({ref:x.closeButtonRef,type:`button`,class:e.cx(`pcCloseButton`),"aria-label":x.closeAriaLabel,unstyled:e.unstyled,onClick:x.hide},e.closeButtonProps,{pt:e.ptm(`pcCloseButton`),"data-pc-group-section":`iconcontainer`}),{icon:C(t=>[h(e.$slots,`closeicon`,{},()=>[(v(),l(g(e.closeIcon?`span`:`TimesIcon`),y({class:[e.closeIcon,t.class]},e.ptm(`pcCloseButton`).icon),null,16,[`class`]))])]),_:3},16,[`class`,`aria-label`,`unstyled`,`onClick`,`pt`])],void 0,0):u(``,!0)],16),o(`div`,y({ref:x.contentRef,class:e.cx(`content`)},e.ptm(`content`)),[h(e.$slots,`default`)],16),e.$slots.footer?(v(),a(`div`,y({key:0,ref:x.footerContainerRef,class:e.cx(`footer`)},e.ptm(`footer`)),[h(e.$slots,`footer`)],16)):u(``,!0)],64))],16,F)),[[T]]):u(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onBeforeLeave`,`onLeave`,`onAfterLeave`])],16,P)):u(``,!0)]),_:3})}var L=p(N,[[`render`,I]]);export{M as n,A as r,L as t};