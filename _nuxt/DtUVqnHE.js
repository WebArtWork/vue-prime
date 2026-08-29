import{n as e}from"./hePW80VL.js";import{$ as t,Ft as n,H as r,Mt as i,Q as a,R as o,V as s,W as c,d as l,f as u,g as d,k as f,p,r as m,u as h,y as g}from"./C0jfPRRZ.js";import{t as _}from"./kMzrGQ2m.js";import{E as v,V as y,W as b,Y as x,f as S,r as C,t as w,v as T}from"./BEu0NvCe.js";import{t as E}from"./cO8iUN-n.js";import{t as D}from"./BDNMzG2s.js";import{t as O}from"./CzBJl0gT.js";import{t as k,w as A}from"#entry";import{t as j}from"./DS1UU9PA.js";import{t as M}from"./CRWdF_gF.js";import{t as N}from"./BrBZ3ao1.js";var P=C.extend({name:`confirmpopup`,style:`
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
`,classes:{root:`p-confirmpopup p-component`,content:`p-confirmpopup-content`,icon:`p-confirmpopup-icon`,message:`p-confirmpopup-message`,footer:`p-confirmpopup-footer`,pcRejectButton:`p-confirmpopup-reject-button`,pcAcceptButton:`p-confirmpopup-accept-button`}}),F={name:`BaseConfirmPopup`,extends:w,props:{group:String},style:P,provide(){return{$pcConfirmPopup:this,$parentInstance:this}}},I=e({default:()=>B}),L={name:`ConfirmPopup`,extends:F,inheritAttrs:!1,data(){return{visible:!1,confirmation:null,autoFocusAccept:null,autoFocusReject:null,target:null}},target:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,confirmListener:null,closeListener:null,mounted(){this.confirmListener=e=>{e&&e.group===this.group&&(this.confirmation=e,this.target=e.target,this.confirmation.onShow&&this.confirmation.onShow(),this.visible=!0)},this.closeListener=()=>{this.visible=!1,this.confirmation=null},A.on(`confirm`,this.confirmListener),A.on(`close`,this.closeListener)},beforeUnmount(){A.off(`confirm`,this.confirmListener),A.off(`close`,this.closeListener),this.unbindOutsideClickListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.unbindResizeListener(),this.container&&=(E.clear(this.container),null),this.target=null,this.confirmation=null},methods:{accept(){this.confirmation.accept&&this.confirmation.accept(),this.visible=!1},reject(){this.confirmation.reject&&this.confirmation.reject(),this.visible=!1},onHide(){this.confirmation.onHide&&this.confirmation.onHide(),this.visible=!1},onAcceptKeydown(e){(e.code===`Space`||e.code===`Enter`||e.code===`NumpadEnter`)&&(this.accept(),x(this.target),e.preventDefault())},onRejectKeydown(e){(e.code===`Space`||e.code===`Enter`||e.code===`NumpadEnter`)&&(this.reject(),x(this.target),e.preventDefault())},onEnter(e){this.autoFocusAccept=this.confirmation.defaultFocus===void 0||this.confirmation.defaultFocus===`accept`,this.autoFocusReject=this.confirmation.defaultFocus===`reject`,this.target=this.target||document.activeElement,this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),E.set(`overlay`,e,this.$primevue.config.zIndex.overlay)},onAfterEnter(){this.focus()},onLeave(){this.autoFocusAccept=null,this.autoFocusReject=null,x(this.target),this.target=null,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener()},onAfterLeave(e){E.clear(e)},alignOverlay(){T(this.container,this.target,!1);let e=v(this.container),t=v(this.target),n=0;e.left<t.left&&(n=t.left-e.left),this.container.style.setProperty(S(`confirmpopup.arrow.left`).name,`${n}px`),e.top<t.top&&(this.container.setAttribute(`data-p-confirmpopup-flipped`,`true`),!this.isUnstyled&&y(this.container,`p-confirmpopup-flipped`))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{this.visible&&this.container&&!this.container.contains(e.target)&&!this.isTargetClicked(e)?(this.confirmation.onHide&&this.confirmation.onHide(),this.visible=!1):this.alignOverlay()},document.addEventListener(`click`,this.outsideClickListener))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener),null)},bindScrollListener(){this.scrollHandler||=new O(this.target,()=>{this.visible&&=!1}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.visible&&!b()&&(this.visible=!1)},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},focus(){let e=this.container.querySelector(`[autofocus]`);e&&e.focus({preventScroll:!0})},isTargetClicked(e){return this.target&&(this.target===e.target||this.target.contains(e.target))},containerRef(e){this.container=e},onOverlayClick(e){j.emit(`overlay-click`,{originalEvent:e,target:this.target})},onOverlayKeydown(e){e.code===`Escape`&&(A.emit(`close`,this.closeListener),x(this.target))}},computed:{message(){return this.confirmation?this.confirmation.message:null},acceptLabel(){if(this.confirmation){let e=this.confirmation;return e.acceptLabel||e.acceptProps?.label||this.$primevue.config.locale.accept}return this.$primevue.config.locale.accept},rejectLabel(){if(this.confirmation){let e=this.confirmation;return e.rejectLabel||e.rejectProps?.label||this.$primevue.config.locale.reject}return this.$primevue.config.locale.reject},acceptIcon(){return this.confirmation?this.confirmation.acceptIcon:this.confirmation?.acceptProps?this.confirmation.acceptProps.icon:null},rejectIcon(){return this.confirmation?this.confirmation.rejectIcon:this.confirmation?.rejectProps?this.confirmation.rejectProps.icon:null}},components:{Button:k,Portal:M},directives:{focustrap:N}},R=[`aria-modal`];function z(e,v,y,b,x,S){let C=k,w=r(`Portal`),T=N;return o(),l(w,null,{default:a(()=>[g(_,f({name:`p-anchored-overlay`,onEnter:S.onEnter,onAfterEnter:S.onAfterEnter,onLeave:S.onLeave,onAfterLeave:S.onAfterLeave},e.ptm(`transition`)),{default:a(()=>[x.visible?t((o(),p(`div`,f({key:0,ref:S.containerRef,role:`alertdialog`,class:e.cx(`root`),"aria-modal":x.visible,onClick:v[2]||=(...e)=>S.onOverlayClick&&S.onOverlayClick(...e),onKeydown:v[3]||=(...e)=>S.onOverlayKeydown&&S.onOverlayKeydown(...e)},e.ptmi(`root`)),[e.$slots.container?s(e.$slots,`container`,{message:x.confirmation,acceptCallback:S.accept,rejectCallback:S.reject},void 0,void 0,0):(o(),p(m,{key:1},[e.$slots.message?(o(),l(c(e.$slots.message),{key:1,message:x.confirmation},null,8,[`message`])):(o(),p(`div`,f({key:0,class:e.cx(`content`)},e.ptm(`content`)),[s(e.$slots,`icon`,{},()=>[e.$slots.icon?(o(),l(c(e.$slots.icon),{key:0,class:i(e.cx(`icon`))},null,8,[`class`])):x.confirmation.icon?(o(),p(`span`,f({key:1,class:[x.confirmation.icon,e.cx(`icon`)]},e.ptm(`icon`)),null,16)):u(``,!0)]),h(`span`,f({class:e.cx(`message`)},e.ptm(`message`)),n(x.confirmation.message),17)],16)),h(`div`,f({class:e.cx(`footer`)},e.ptm(`footer`)),[g(C,f({class:[e.cx(`pcRejectButton`),x.confirmation.rejectClass],autofocus:x.autoFocusReject,unstyled:e.unstyled,size:x.confirmation.rejectProps?.size||`small`,text:x.confirmation.rejectProps?.text||!1,onClick:v[0]||=e=>S.reject(),onKeydown:S.onRejectKeydown},x.confirmation.rejectProps,{label:S.rejectLabel,pt:e.ptm(`pcRejectButton`)}),d({_:2},[S.rejectIcon||e.$slots.rejecticon?{name:`icon`,fn:a(t=>[s(e.$slots,`rejecticon`,{},()=>[h(`span`,f({class:[S.rejectIcon,t.class]},e.ptm(`pcRejectButton`).icon,{"data-pc-section":`rejectbuttonicon`}),null,16)])]),key:`0`}:void 0]),1040,[`class`,`autofocus`,`unstyled`,`size`,`text`,`onKeydown`,`label`,`pt`]),g(C,f({class:[e.cx(`pcAcceptButton`),x.confirmation.acceptClass],autofocus:x.autoFocusAccept,unstyled:e.unstyled,size:x.confirmation.acceptProps?.size||`small`,onClick:v[1]||=e=>S.accept(),onKeydown:S.onAcceptKeydown},x.confirmation.acceptProps,{label:S.acceptLabel,pt:e.ptm(`pcAcceptButton`)}),d({_:2},[S.acceptIcon||e.$slots.accepticon?{name:`icon`,fn:a(t=>[s(e.$slots,`accepticon`,{},()=>[h(`span`,f({class:[S.acceptIcon,t.class]},e.ptm(`pcAcceptButton`).icon,{"data-pc-section":`acceptbuttonicon`}),null,16)])]),key:`0`}:void 0]),1040,[`class`,`autofocus`,`unstyled`,`size`,`onKeydown`,`label`,`pt`])],16)],64))],16,R)),[[T]]):u(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3})}var B=D(L,[[`render`,z]]);export{I as n,P as r,B as t};