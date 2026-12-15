//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Hn as r,Mn as i,Nr as a,Rn as o,T as s,Un as c,Wn as l,Wt as u,Yn as d,_ as f,br as p,c as m,cn as h,dr as g,hr as _,jr as v,lr as y,nr as b,pr as x,s as S,wt as C,yr as w}from"#entry";import{t as T}from"./zMEd-X4m.js";import{t as E}from"./C8I1R7C6.js";import{t as D}from"./Cua2wPMf.js";import{n as O,t as k}from"./JCmv2b4g.js";import{t as A}from"./rKjem17g.js";import{t as j}from"./UmDfQUUY.js";var M=t.extend({name:`toast`,style:`
    .p-toast {
        width: dt('toast.width');
        white-space: pre-line;
        word-break: break-word;
    }

    .p-toast-message {
        margin: 0 0 1rem 0;
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-toast-message-icon {
        flex-shrink: 0;
        font-size: dt('toast.icon.size');
        width: dt('toast.icon.size');
        height: dt('toast.icon.size');
    }

    .p-toast-message-content {
        display: flex;
        align-items: flex-start;
        padding: dt('toast.content.padding');
        gap: dt('toast.content.gap');
        min-height: 0;
        overflow: hidden;
        transition: padding 250ms ease-in;
    }

    .p-toast-message-text {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        gap: dt('toast.text.gap');
    }

    .p-toast-summary {
        font-weight: dt('toast.summary.font.weight');
        font-size: dt('toast.summary.font.size');
    }

    .p-toast-detail {
        font-weight: dt('toast.detail.font.weight');
        font-size: dt('toast.detail.font.size');
    }

    .p-toast-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        cursor: pointer;
        background: transparent;
        transition:
            background dt('toast.transition.duration'),
            color dt('toast.transition.duration'),
            outline-color dt('toast.transition.duration'),
            box-shadow dt('toast.transition.duration');
        outline-color: transparent;
        color: inherit;
        width: dt('toast.close.button.width');
        height: dt('toast.close.button.height');
        border-radius: dt('toast.close.button.border.radius');
        margin: -25% 0 0 0;
        right: -25%;
        padding: 0;
        border: none;
        user-select: none;
    }

    .p-toast-close-button:dir(rtl) {
        margin: -25% 0 0 auto;
        left: -25%;
        right: auto;
    }

    .p-toast-message-info,
    .p-toast-message-success,
    .p-toast-message-warn,
    .p-toast-message-error,
    .p-toast-message-secondary,
    .p-toast-message-contrast {
        border-width: dt('toast.border.width');
        border-style: solid;
        backdrop-filter: blur(dt('toast.blur'));
        border-radius: dt('toast.border.radius');
    }

    .p-toast-close-icon {
        font-size: dt('toast.close.icon.size');
        width: dt('toast.close.icon.size');
        height: dt('toast.close.icon.size');
    }

    .p-toast-close-button:focus-visible {
        outline-width: dt('focus.ring.width');
        outline-style: dt('focus.ring.style');
        outline-offset: dt('focus.ring.offset');
    }

    .p-toast-message-info {
        background: dt('toast.info.background');
        border-color: dt('toast.info.border.color');
        color: dt('toast.info.color');
        box-shadow: dt('toast.info.shadow');
    }

    .p-toast-message-info .p-toast-detail {
        color: dt('toast.info.detail.color');
    }

    .p-toast-message-info .p-toast-close-button:focus-visible {
        outline-color: dt('toast.info.close.button.focus.ring.color');
        box-shadow: dt('toast.info.close.button.focus.ring.shadow');
    }

    .p-toast-message-info .p-toast-close-button:hover {
        background: dt('toast.info.close.button.hover.background');
    }

    .p-toast-message-success {
        background: dt('toast.success.background');
        border-color: dt('toast.success.border.color');
        color: dt('toast.success.color');
        box-shadow: dt('toast.success.shadow');
    }

    .p-toast-message-success .p-toast-detail {
        color: dt('toast.success.detail.color');
    }

    .p-toast-message-success .p-toast-close-button:focus-visible {
        outline-color: dt('toast.success.close.button.focus.ring.color');
        box-shadow: dt('toast.success.close.button.focus.ring.shadow');
    }

    .p-toast-message-success .p-toast-close-button:hover {
        background: dt('toast.success.close.button.hover.background');
    }

    .p-toast-message-warn {
        background: dt('toast.warn.background');
        border-color: dt('toast.warn.border.color');
        color: dt('toast.warn.color');
        box-shadow: dt('toast.warn.shadow');
    }

    .p-toast-message-warn .p-toast-detail {
        color: dt('toast.warn.detail.color');
    }

    .p-toast-message-warn .p-toast-close-button:focus-visible {
        outline-color: dt('toast.warn.close.button.focus.ring.color');
        box-shadow: dt('toast.warn.close.button.focus.ring.shadow');
    }

    .p-toast-message-warn .p-toast-close-button:hover {
        background: dt('toast.warn.close.button.hover.background');
    }

    .p-toast-message-error {
        background: dt('toast.error.background');
        border-color: dt('toast.error.border.color');
        color: dt('toast.error.color');
        box-shadow: dt('toast.error.shadow');
    }

    .p-toast-message-error .p-toast-detail {
        color: dt('toast.error.detail.color');
    }

    .p-toast-message-error .p-toast-close-button:focus-visible {
        outline-color: dt('toast.error.close.button.focus.ring.color');
        box-shadow: dt('toast.error.close.button.focus.ring.shadow');
    }

    .p-toast-message-error .p-toast-close-button:hover {
        background: dt('toast.error.close.button.hover.background');
    }

    .p-toast-message-secondary {
        background: dt('toast.secondary.background');
        border-color: dt('toast.secondary.border.color');
        color: dt('toast.secondary.color');
        box-shadow: dt('toast.secondary.shadow');
    }

    .p-toast-message-secondary .p-toast-detail {
        color: dt('toast.secondary.detail.color');
    }

    .p-toast-message-secondary .p-toast-close-button:focus-visible {
        outline-color: dt('toast.secondary.close.button.focus.ring.color');
        box-shadow: dt('toast.secondary.close.button.focus.ring.shadow');
    }

    .p-toast-message-secondary .p-toast-close-button:hover {
        background: dt('toast.secondary.close.button.hover.background');
    }

    .p-toast-message-contrast {
        background: dt('toast.contrast.background');
        border-color: dt('toast.contrast.border.color');
        color: dt('toast.contrast.color');
        box-shadow: dt('toast.contrast.shadow');
    }
    
    .p-toast-message-contrast .p-toast-detail {
        color: dt('toast.contrast.detail.color');
    }

    .p-toast-message-contrast .p-toast-close-button:focus-visible {
        outline-color: dt('toast.contrast.close.button.focus.ring.color');
        box-shadow: dt('toast.contrast.close.button.focus.ring.shadow');
    }

    .p-toast-message-contrast .p-toast-close-button:hover {
        background: dt('toast.contrast.close.button.hover.background');
    }

    .p-toast-top-center {
        transform: translateX(-50%);
    }

    .p-toast-bottom-center {
        transform: translateX(-50%);
    }

    .p-toast-center {
        min-width: 20vw;
        transform: translate(-50%, -50%);
    }

    .p-toast-message-enter-active {
        animation: p-animate-toast-enter 300ms ease-out;
    }

    .p-toast-message-leave-active {
        animation: p-animate-toast-leave 250ms ease-in;
    }

    .p-toast-message-leave-to .p-toast-message-content {
        padding-top: 0;
        padding-bottom: 0;
    }

    @keyframes p-animate-toast-enter {
        from {
            opacity: 0;
            transform: scale(0.6);
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

     @keyframes p-animate-toast-leave {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
            margin-bottom: 0;
            grid-template-rows: 0fr;
            transform: translateY(-100%) scale(0.6);
        }
    }
`,classes:{root:({props:e})=>[`p-toast p-component p-toast-`+e.position],message:({props:e})=>[`p-toast-message`,{"p-toast-message-info":e.message.severity===`info`||e.message.severity===void 0,"p-toast-message-warn":e.message.severity===`warn`,"p-toast-message-error":e.message.severity===`error`,"p-toast-message-success":e.message.severity===`success`,"p-toast-message-secondary":e.message.severity===`secondary`,"p-toast-message-contrast":e.message.severity===`contrast`}],messageContent:`p-toast-message-content`,messageIcon:({props:e})=>[`p-toast-message-icon`,{[e.infoIcon]:e.message.severity===`info`,[e.warnIcon]:e.message.severity===`warn`,[e.errorIcon]:e.message.severity===`error`,[e.successIcon]:e.message.severity===`success`}],messageText:`p-toast-message-text`,summary:`p-toast-summary`,detail:`p-toast-detail`,closeButton:`p-toast-close-button`,closeIcon:`p-toast-close-icon`},inlineStyles:{root:({position:e})=>({position:`fixed`,top:e===`top-right`||e===`top-left`||e===`top-center`?`20px`:e===`center`?`50%`:null,right:(e===`top-right`||e===`bottom-right`)&&`20px`,bottom:(e===`bottom-left`||e===`bottom-right`||e===`bottom-center`)&&`20px`,left:e===`top-left`||e===`bottom-left`?`20px`:e===`center`||e===`top-center`||e===`bottom-center`?`50%`:null})}}),N={name:`BaseToast`,extends:S,props:{group:{type:String,default:null},position:{type:String,default:`top-right`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},breakpoints:{type:Object,default:null},closeIcon:{type:String,default:void 0},infoIcon:{type:String,default:void 0},warnIcon:{type:String,default:void 0},errorIcon:{type:String,default:void 0},successIcon:{type:String,default:void 0},closeButtonProps:{type:null,default:null},onMouseEnter:{type:Function,default:void 0},onMouseLeave:{type:Function,default:void 0},onClick:{type:Function,default:void 0}},style:M,provide(){return{$pcToast:this,$parentInstance:this}}},P={name:`ToastMessage`,hostName:`Toast`,extends:S,emits:[`close`],closeTimeout:null,createdAt:null,lifeRemaining:null,props:{message:{type:null,default:null},templates:{type:Object,default:null},closeIcon:{type:String,default:null},infoIcon:{type:String,default:null},warnIcon:{type:String,default:null},errorIcon:{type:String,default:null},successIcon:{type:String,default:null},closeButtonProps:{type:null,default:null},onMouseEnter:{type:Function,default:void 0},onMouseLeave:{type:Function,default:void 0},onClick:{type:Function,default:void 0}},mounted(){this.message.life&&(this.lifeRemaining=this.message.life,this.startTimeout())},beforeUnmount(){this.clearCloseTimeout()},methods:{startTimeout(){this.createdAt=new Date().valueOf(),this.closeTimeout=setTimeout(()=>{this.close({message:this.message,type:`life-end`})},this.lifeRemaining)},close(e){this.$emit(`close`,e)},onCloseClick(){this.clearCloseTimeout(),this.close({message:this.message,type:`close`})},clearCloseTimeout(){this.closeTimeout&&=(clearTimeout(this.closeTimeout),null)},onMessageClick(e){this.onClick?.({originalEvent:e,message:this.message})},handleMouseEnter(e){if(this.onMouseEnter){if(this.onMouseEnter({originalEvent:e,message:this.message}),e.defaultPrevented)return;this.message.life&&(this.lifeRemaining=this.createdAt+this.lifeRemaining-new Date().valueOf(),this.createdAt=null,this.clearCloseTimeout())}},handleMouseLeave(e){if(this.onMouseLeave){if(this.onMouseLeave({originalEvent:e,message:this.message}),e.defaultPrevented)return;this.message.life&&this.startTimeout()}}},computed:{iconComponent(){return{info:!this.infoIcon&&k,success:!this.successIcon&&D,warn:!this.warnIcon&&O,error:!this.errorIcon&&j}[this.message.severity]},closeAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.close:void 0},dataP(){return u({[this.message.severity]:this.message.severity})}},components:{TimesIcon:A,InfoCircleIcon:k,CheckIcon:D,ExclamationTriangleIcon:O,TimesCircleIcon:j},directives:{ripple:m}},F=[`data-p`],I=[`data-p`],L=[`data-p`],R=[`data-p`],z=[`aria-label`,`data-p`];function B(e,t,i,s,u,d){let f=m;return y(),n(`div`,b({class:[e.cx(`message`),i.message.styleClass],role:`alert`,"aria-live":`assertive`,"aria-atomic":`true`,"data-p":d.dataP},e.ptm(`message`),{onClick:t[1]||=(...e)=>d.onMessageClick&&d.onMessageClick(...e),onMouseenter:t[2]||=(...e)=>d.handleMouseEnter&&d.handleMouseEnter(...e),onMouseleave:t[3]||=(...e)=>d.handleMouseLeave&&d.handleMouseLeave(...e)}),[i.templates.container?(y(),c(_(i.templates.container),{key:0,message:i.message,closeCallback:d.onCloseClick},null,8,[`message`,`closeCallback`])):(y(),n(`div`,b({key:1,class:[e.cx(`messageContent`),i.message.contentStyleClass]},e.ptm(`messageContent`)),[i.templates.message?(y(),c(_(i.templates.message),{key:1,message:i.message},null,8,[`message`])):(y(),n(o,{key:0},[(y(),c(_(i.templates.messageicon?i.templates.messageicon:i.templates.icon?i.templates.icon:d.iconComponent&&d.iconComponent.name?d.iconComponent:`span`),b({class:e.cx(`messageIcon`)},e.ptm(`messageIcon`)),null,16,[`class`])),r(`div`,b({class:e.cx(`messageText`),"data-p":d.dataP},e.ptm(`messageText`)),[r(`span`,b({class:e.cx(`summary`),"data-p":d.dataP},e.ptm(`summary`)),a(i.message.summary),17,L),i.message.detail?(y(),n(`div`,b({key:0,class:e.cx(`detail`),"data-p":d.dataP},e.ptm(`detail`)),a(i.message.detail),17,R)):l(``,!0)],16,I)],64)),i.message.closable===!1?l(``,!0):(y(),n(`div`,v(b({key:2},e.ptm(`buttonContainer`))),[p((y(),n(`button`,b({class:e.cx(`closeButton`),type:`button`,"aria-label":d.closeAriaLabel,onClick:t[0]||=(...e)=>d.onCloseClick&&d.onCloseClick(...e),autofocus:``,"data-p":d.dataP},{...i.closeButtonProps,...e.ptm(`closeButton`)}),[(y(),c(_(i.templates.closeicon||`TimesIcon`),b({class:[e.cx(`closeIcon`),i.closeIcon]},e.ptm(`closeIcon`)),null,16,[`class`]))],16,z)),[[f]])],16))],16))],16,F)}var V=f(P,[[`render`,B]]),H=e({default:()=>q}),U=0,W={name:`Toast`,extends:N,inheritAttrs:!1,emits:[`close`,`life-end`],data(){return{messages:[]}},styleElement:null,mounted(){s.on(`add`,this.onAdd),s.on(`remove`,this.onRemove),s.on(`remove-group`,this.onRemoveGroup),s.on(`remove-all-groups`,this.onRemoveAllGroups),this.breakpoints&&this.createStyle()},beforeUnmount(){this.destroyStyle(),this.$refs.container&&this.autoZIndex&&T.clear(this.$refs.container),s.off(`add`,this.onAdd),s.off(`remove`,this.onRemove),s.off(`remove-group`,this.onRemoveGroup),s.off(`remove-all-groups`,this.onRemoveAllGroups)},methods:{add(e){e.id??=U++,this.messages=[...this.messages,e]},remove(e){let t=this.messages.findIndex(t=>t.id===e.message.id);t!==-1&&(this.messages.splice(t,1),this.$emit(e.type,{message:e.message}))},onAdd(e){this.group==e.group&&this.add(e)},onRemove(e){this.remove({message:e,type:`close`})},onRemoveGroup(e){this.group===e&&(this.messages=[])},onRemoveAllGroups(){this.messages.forEach(e=>this.$emit(`close`,{message:e})),this.messages=[]},onEnter(){this.autoZIndex&&T.set(`modal`,this.$refs.container,this.baseZIndex||this.$primevue.config.zIndex.modal)},onLeave(){this.$refs.container&&this.autoZIndex&&h(this.messages)&&setTimeout(()=>{T.clear(this.$refs.container)},200)},createStyle(){if(!this.styleElement&&!this.isUnstyled){this.styleElement=document.createElement(`style`),this.styleElement.type=`text/css`,C(this.styleElement,`nonce`,this.$primevue?.config?.csp?.nonce),document.head.appendChild(this.styleElement);let e=``;for(let t in this.breakpoints){let n=``;for(let e in this.breakpoints[t])n+=e+`:`+this.breakpoints[t][e]+`!important;`;e+=`
                        @media screen and (max-width: ${t}) {
                            .p-toast[${this.$attrSelector}] {
                                ${n}
                            }
                        }
                    `}this.styleElement.innerHTML=e}},destroyStyle(){this.styleElement&&=(document.head.removeChild(this.styleElement),null)}},computed:{dataP(){return u({[this.position]:this.position})}},components:{ToastMessage:V,Portal:E}},G=[`data-p`];function K(e,t,a,s,l,u){let f=x(`ToastMessage`),p=x(`Portal`);return y(),c(p,null,{default:w(()=>[r(`div`,b({ref:`container`,class:e.cx(`root`),style:e.sx(`root`,!0,{position:e.position}),"data-p":u.dataP},e.ptmi(`root`)),[d(i,b({name:`p-toast-message`,tag:`div`,onEnter:u.onEnter,onLeave:u.onLeave},{...e.ptm(`transition`)}),{default:w(()=>[(y(!0),n(o,null,g(l.messages,n=>(y(),c(f,{key:n.id,message:n,templates:e.$slots,closeIcon:e.closeIcon,infoIcon:e.infoIcon,warnIcon:e.warnIcon,errorIcon:e.errorIcon,successIcon:e.successIcon,closeButtonProps:e.closeButtonProps,onMouseEnter:e.onMouseEnter,onMouseLeave:e.onMouseLeave,onClick:e.onClick,unstyled:e.unstyled,onClose:t[0]||=e=>u.remove(e),pt:e.pt},null,8,[`message`,`templates`,`closeIcon`,`infoIcon`,`warnIcon`,`errorIcon`,`successIcon`,`closeButtonProps`,`onMouseEnter`,`onMouseLeave`,`onClick`,`unstyled`,`pt`]))),128))]),_:1},16,[`onEnter`,`onLeave`])],16,G)]),_:1})}var q=f(W,[[`render`,K]]);export{H as n,M as r,q as t};