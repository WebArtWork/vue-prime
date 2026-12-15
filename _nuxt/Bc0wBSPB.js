//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./L2Wj9kN3.js";import{Ar as n,B as r,Dt as i,Gn as a,Hn as o,Kn as s,N as c,Nr as l,Rn as u,St as d,Un as f,W as p,Wn as m,X as h,Yn as g,_,br as v,fr as y,hr as b,it as x,jn as S,lr as C,m as w,nr as T,pr as E,s as D,t as O,yr as k,yt as A}from"#entry";import{t as j}from"./zMEd-X4m.js";import{t as M}from"./Ew4VkwgB.js";import{t as N}from"./C8I1R7C6.js";var P=r.extend({name:`confirmpopup`,style:`
    .p-confirmpopup {
        position: absolute;
        margin-top: dt('confirmpopup.gutter');
        top: 0;
        left: 0;
        background: dt('confirmpopup.background');
        color: dt('confirmpopup.color');
        border: 1px solid dt('confirmpopup.border.color');
        border-radius: dt('confirmpopup.border.radius');
        box-shadow: dt('confirmpopup.shadow');
        will-change: transform;
    }

    .p-confirmpopup-content {
        display: flex;
        align-items: center;
        padding: dt('confirmpopup.content.padding');
        gap: dt('confirmpopup.content.gap');
    }

    .p-confirmpopup-icon {
        font-size: dt('confirmpopup.icon.size');
        width: dt('confirmpopup.icon.size');
        height: dt('confirmpopup.icon.size');
        color: dt('confirmpopup.icon.color');
    }

    .p-confirmpopup-footer {
        display: flex;
        justify-content: flex-end;
        gap: dt('confirmpopup.footer.gap');
        padding: dt('confirmpopup.footer.padding');
    }

    .p-confirmpopup-footer button {
        width: auto;
    }

    .p-confirmpopup-footer button:last-child {
        margin: 0;
    }

    .p-confirmpopup-flipped {
        margin-block-start: calc(dt('confirmpopup.gutter') * -1);
        margin-block-end: dt('confirmpopup.gutter');
    }

    .p-confirmpopup:after,
    .p-confirmpopup:before {
        bottom: 100%;
        left: calc(dt('confirmpopup.arrow.offset') + dt('confirmpopup.arrow.left'));
        content: ' ';
        height: 0;
        width: 0;
        position: absolute;
        pointer-events: none;
    }

    .p-confirmpopup:after {
        border-width: calc(dt('confirmpopup.gutter') - 2px);
        margin-left: calc(-1 * (dt('confirmpopup.gutter') - 2px));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('confirmpopup.background');
    }

    .p-confirmpopup:before {
        border-width: dt('confirmpopup.gutter');
        margin-left: calc(-1 * dt('confirmpopup.gutter'));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('confirmpopup.border.color');
    }

    .p-confirmpopup-flipped:after,
    .p-confirmpopup-flipped:before {
        bottom: auto;
        top: 100%;
    }

    .p-confirmpopup-flipped:after {
        border-bottom-color: transparent;
        border-top-color: dt('confirmpopup.background');
    }

    .p-confirmpopup-flipped:before {
        border-bottom-color: transparent;
        border-top-color: dt('confirmpopup.border.color');
    }
`,classes:{root:`p-confirmpopup p-component`,content:`p-confirmpopup-content`,icon:`p-confirmpopup-icon`,message:`p-confirmpopup-message`,footer:`p-confirmpopup-footer`,pcRejectButton:`p-confirmpopup-reject-button`,pcAcceptButton:`p-confirmpopup-accept-button`}}),F={name:`BaseConfirmPopup`,extends:D,props:{group:String},style:P,provide(){return{$pcConfirmPopup:this,$parentInstance:this}}},I=e({default:()=>B}),L={name:`ConfirmPopup`,extends:F,inheritAttrs:!1,data(){return{visible:!1,confirmation:null,autoFocusAccept:null,autoFocusReject:null,target:null}},target:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,confirmListener:null,closeListener:null,mounted(){this.confirmListener=e=>{e&&e.group===this.group&&(this.confirmation=e,this.target=e.target,this.confirmation.onShow&&this.confirmation.onShow(),this.visible=!0)},this.closeListener=()=>{this.visible=!1,this.confirmation=null},c.on(`confirm`,this.confirmListener),c.on(`close`,this.closeListener)},beforeUnmount(){c.off(`confirm`,this.confirmListener),c.off(`close`,this.closeListener),this.unbindOutsideClickListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.unbindResizeListener(),this.container&&=(j.clear(this.container),null),this.target=null,this.confirmation=null},methods:{accept(){this.confirmation.accept&&this.confirmation.accept(),this.visible=!1},reject(){this.confirmation.reject&&this.confirmation.reject(),this.visible=!1},onHide(){this.confirmation.onHide&&this.confirmation.onHide(),this.visible=!1},onAcceptKeydown(e){(e.code===`Space`||e.code===`Enter`||e.code===`NumpadEnter`)&&(this.accept(),i(this.target),e.preventDefault())},onRejectKeydown(e){(e.code===`Space`||e.code===`Enter`||e.code===`NumpadEnter`)&&(this.reject(),i(this.target),e.preventDefault())},onEnter(e){this.autoFocusAccept=this.confirmation.defaultFocus===void 0||this.confirmation.defaultFocus===`accept`,this.autoFocusReject=this.confirmation.defaultFocus===`reject`,this.target=this.target||document.activeElement,this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),j.set(`overlay`,e,this.$primevue.config.zIndex.overlay)},onAfterEnter(){this.focus()},onLeave(){this.autoFocusAccept=null,this.autoFocusReject=null,i(this.target),this.target=null,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener()},onAfterLeave(e){j.clear(e)},alignOverlay(){h(this.container,this.target,!1);let e=x(this.container),t=x(this.target),n=0;e.left<t.left&&(n=t.left-e.left),this.container.style.setProperty(p(`confirmpopup.arrow.left`).name,`${n}px`),e.top<t.top&&(this.container.setAttribute(`data-p-confirmpopup-flipped`,`true`),!this.isUnstyled&&A(this.container,`p-confirmpopup-flipped`))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{this.visible&&this.container&&!this.container.contains(e.target)&&!this.isTargetClicked(e)?(this.confirmation.onHide&&this.confirmation.onHide(),this.visible=!1):this.alignOverlay()},document.addEventListener(`click`,this.outsideClickListener))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener),null)},bindScrollListener(){this.scrollHandler||=new w(this.target,()=>{this.visible&&=!1}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.visible&&!d()&&(this.visible=!1)},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},focus(){let e=this.container.querySelector(`[autofocus]`);e&&e.focus({preventScroll:!0})},isTargetClicked(e){return this.target&&(this.target===e.target||this.target.contains(e.target))},containerRef(e){this.container=e},onOverlayClick(e){M.emit(`overlay-click`,{originalEvent:e,target:this.target})},onOverlayKeydown(e){e.code===`Escape`&&(c.emit(`close`,this.closeListener),i(this.target))}},computed:{message(){return this.confirmation?this.confirmation.message:null},acceptLabel(){if(this.confirmation){let e=this.confirmation;return e.acceptLabel||e.acceptProps?.label||this.$primevue.config.locale.accept}return this.$primevue.config.locale.accept},rejectLabel(){if(this.confirmation){let e=this.confirmation;return e.rejectLabel||e.rejectProps?.label||this.$primevue.config.locale.reject}return this.$primevue.config.locale.reject},acceptIcon(){return this.confirmation?this.confirmation.acceptIcon:this.confirmation?.acceptProps?this.confirmation.acceptProps.icon:null},rejectIcon(){return this.confirmation?this.confirmation.rejectIcon:this.confirmation?.rejectProps?this.confirmation.rejectProps.icon:null}},components:{Button:O,Portal:N},directives:{focustrap:t}},R=[`aria-modal`];function z(e,r,i,c,d,p){let h=E(`Portal`),_=t;return C(),f(h,null,{default:k(()=>[g(S,T({name:`p-anchored-overlay`,onEnter:p.onEnter,onAfterEnter:p.onAfterEnter,onLeave:p.onLeave,onAfterLeave:p.onAfterLeave},e.ptm(`transition`)),{default:k(()=>[d.visible?v((C(),a(`div`,T({key:0,ref:p.containerRef,role:`alertdialog`,class:e.cx(`root`),"aria-modal":d.visible,onClick:r[2]||=(...e)=>p.onOverlayClick&&p.onOverlayClick(...e),onKeydown:r[3]||=(...e)=>p.onOverlayKeydown&&p.onOverlayKeydown(...e)},e.ptmi(`root`)),[e.$slots.container?y(e.$slots,`container`,{message:d.confirmation,acceptCallback:p.accept,rejectCallback:p.reject},void 0,void 0,0):(C(),a(u,{key:1},[e.$slots.message?(C(),f(b(e.$slots.message),{key:1,message:d.confirmation},null,8,[`message`])):(C(),a(`div`,T({key:0,class:e.cx(`content`)},e.ptm(`content`)),[y(e.$slots,`icon`,{},()=>[e.$slots.icon?(C(),f(b(e.$slots.icon),{key:0,class:n(e.cx(`icon`))},null,8,[`class`])):d.confirmation.icon?(C(),a(`span`,T({key:1,class:[d.confirmation.icon,e.cx(`icon`)]},e.ptm(`icon`)),null,16)):m(``,!0)]),o(`span`,T({class:e.cx(`message`)},e.ptm(`message`)),l(d.confirmation.message),17)],16)),o(`div`,T({class:e.cx(`footer`)},e.ptm(`footer`)),[g(O,T({class:[e.cx(`pcRejectButton`),d.confirmation.rejectClass],autofocus:d.autoFocusReject,unstyled:e.unstyled,size:d.confirmation.rejectProps?.size||`small`,text:d.confirmation.rejectProps?.text||!1,onClick:r[0]||=e=>p.reject(),onKeydown:p.onRejectKeydown},d.confirmation.rejectProps,{label:p.rejectLabel,pt:e.ptm(`pcRejectButton`)}),s({_:2},[p.rejectIcon||e.$slots.rejecticon?{name:`icon`,fn:k(t=>[y(e.$slots,`rejecticon`,{},()=>[o(`span`,T({class:[p.rejectIcon,t.class]},e.ptm(`pcRejectButton`).icon,{"data-pc-section":`rejectbuttonicon`}),null,16)])]),key:`0`}:void 0]),1040,[`class`,`autofocus`,`unstyled`,`size`,`text`,`onKeydown`,`label`,`pt`]),g(O,T({class:[e.cx(`pcAcceptButton`),d.confirmation.acceptClass],autofocus:d.autoFocusAccept,unstyled:e.unstyled,size:d.confirmation.acceptProps?.size||`small`,onClick:r[1]||=e=>p.accept(),onKeydown:p.onAcceptKeydown},d.confirmation.acceptProps,{label:p.acceptLabel,pt:e.ptm(`pcAcceptButton`)}),s({_:2},[p.acceptIcon||e.$slots.accepticon?{name:`icon`,fn:k(t=>[y(e.$slots,`accepticon`,{},()=>[o(`span`,T({class:[p.acceptIcon,t.class]},e.ptm(`pcAcceptButton`).icon,{"data-pc-section":`acceptbuttonicon`}),null,16)])]),key:`0`}:void 0]),1040,[`class`,`autofocus`,`unstyled`,`size`,`onKeydown`,`label`,`pt`])],16)],64))],16,R)),[[_]]):m(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3})}var B=_(L,[[`render`,z]]);export{I as n,P as r,B as t};