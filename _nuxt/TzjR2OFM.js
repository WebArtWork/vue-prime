//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./L2Wj9kN3.js";import{B as n,Dt as r,Gn as i,St as a,Un as o,W as s,Wn as c,X as l,Yn as u,_ as d,br as f,c as p,fr as m,it as h,jn as g,lr as _,m as v,mt as y,nr as b,pr as x,s as S,wt as C,yr as w,yt as T,zt as E}from"#entry";import{t as D}from"./zMEd-X4m.js";import{t as O}from"./Ew4VkwgB.js";import{t as k}from"./C8I1R7C6.js";var A=n.extend({name:`popover`,style:`
    .p-popover {
        margin-block-start: dt('popover.gutter');
        background: dt('popover.background');
        color: dt('popover.color');
        border: 1px solid dt('popover.border.color');
        border-radius: dt('popover.border.radius');
        box-shadow: dt('popover.shadow');
        will-change: transform;
    }

    .p-popover-content {
        padding: dt('popover.content.padding');
    }

    .p-popover-flipped {
        margin-block-start: calc(dt('popover.gutter') * -1);
        margin-block-end: dt('popover.gutter');
    }

    .p-popover:after,
    .p-popover:before {
        bottom: 100%;
        left: calc(dt('popover.arrow.offset') + dt('popover.arrow.left'));
        content: ' ';
        height: 0;
        width: 0;
        position: absolute;
        pointer-events: none;
    }

    .p-popover:after {
        border-width: calc(dt('popover.gutter') - 2px);
        margin-left: calc(-1 * (dt('popover.gutter') - 2px));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('popover.background');
    }

    .p-popover:before {
        border-width: dt('popover.gutter');
        margin-left: calc(-1 * dt('popover.gutter'));
        border-style: solid;
        border-color: transparent;
        border-bottom-color: dt('popover.border.color');
    }

    .p-popover-flipped:after,
    .p-popover-flipped:before {
        bottom: auto;
        top: 100%;
    }

    .p-popover.p-popover-flipped:after {
        border-bottom-color: transparent;
        border-top-color: dt('popover.background');
    }

    .p-popover.p-popover-flipped:before {
        border-bottom-color: transparent;
        border-top-color: dt('popover.border.color');
    }
`,classes:{root:`p-popover p-component`,content:`p-popover-content`}}),j={name:`BasePopover`,extends:S,props:{dismissable:{type:Boolean,default:!0},appendTo:{type:[String,Object],default:`body`},baseZIndex:{type:Number,default:0},autoZIndex:{type:Boolean,default:!0},breakpoints:{type:Object,default:null},closeOnEscape:{type:Boolean,default:!0}},style:A,provide(){return{$pcPopover:this,$parentInstance:this}}},M=e({default:()=>I}),N={name:`Popover`,extends:j,inheritAttrs:!1,emits:[`show`,`hide`],data(){return{visible:!1}},watch:{dismissable:{immediate:!0,handler(e){e?this.bindOutsideClickListener():this.unbindOutsideClickListener()}}},selfClick:!1,target:null,eventTarget:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,styleElement:null,overlayEventListener:null,documentKeydownListener:null,contentResizeObserver:null,beforeUnmount(){this.dismissable&&this.unbindOutsideClickListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.destroyStyle(),this.unbindResizeListener(),this.unbindContentResizeListener(),this.target=null,this.container&&this.autoZIndex&&D.clear(this.container),this.overlayEventListener&&=(O.off(`overlay-click`,this.overlayEventListener),null),this.container=null},mounted(){this.breakpoints&&this.createStyle()},methods:{toggle(e,t){this.visible?this.hide():this.show(e,t)},show(e,t){this.visible=!0,this.eventTarget=e.currentTarget,this.target=t||e.currentTarget},hide(){this.visible=!1},onContentClick(){this.selfClick=!0},onEnter(e){y(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.dismissable&&this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.autoZIndex&&D.set(`overlay`,e,this.baseZIndex||this.$primevue.config.zIndex.overlay),this.overlayEventListener=e=>{this.container.contains(e.target)&&(this.selfClick=!0)},this.bindContentResizeListener(),this.focus(),O.on(`overlay-click`,this.overlayEventListener),this.$emit(`show`),this.closeOnEscape&&this.bindDocumentKeyDownListener()},onLeave(){this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.unbindDocumentKeyDownListener(),this.unbindContentResizeListener(),O.off(`overlay-click`,this.overlayEventListener),this.overlayEventListener=null,this.$emit(`hide`)},onAfterLeave(e){this.autoZIndex&&D.clear(e)},alignOverlay(){l(this.container,this.target,!1);let e=h(this.container),t=h(this.target),n=0;e.left<t.left&&(n=t.left-e.left),this.container.style.setProperty(s(`popover.arrow.left`).name,`${n}px`),e.top<t.top&&(this.container.setAttribute(`data-p-popover-flipped`,`true`),!this.isUnstyled&&T(this.container,`p-popover-flipped`))},onContentKeydown(e){e.code===`Escape`&&this.closeOnEscape&&(this.hide(),r(this.target))},onButtonKeydown(e){switch(e.code){case`ArrowDown`:case`ArrowUp`:case`ArrowLeft`:case`ArrowRight`:e.preventDefault()}},focus(){let e=this.container.querySelector(`[autofocus]`);e&&e.focus()},onKeyDown(e){e.code===`Escape`&&this.closeOnEscape&&(this.visible=!1)},bindDocumentKeyDownListener(){this.documentKeydownListener||(this.documentKeydownListener=this.onKeyDown.bind(this),window.document.addEventListener(`keydown`,this.documentKeydownListener))},unbindDocumentKeyDownListener(){this.documentKeydownListener&&=(window.document.removeEventListener(`keydown`,this.documentKeydownListener),null)},bindOutsideClickListener(){!this.outsideClickListener&&E()&&(this.outsideClickListener=e=>{this.visible&&!this.selfClick&&!this.isTargetClicked(e)&&(this.visible=!1),this.selfClick=!1},document.addEventListener(`click`,this.outsideClickListener))},unbindOutsideClickListener(){this.outsideClickListener&&(document.removeEventListener(`click`,this.outsideClickListener),this.outsideClickListener=null,this.selfClick=!1)},bindScrollListener(){this.scrollHandler||=new v(this.target,()=>{this.visible&&=!1}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.visible&&!a()&&(this.visible=!1)},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindContentResizeListener(){this.contentResizeObserver||(this.contentResizeObserver=new ResizeObserver(()=>{this.visible&&this.alignOverlay()}),this.contentResizeObserver.observe(this.container))},unbindContentResizeListener(){this.contentResizeObserver&&=(this.contentResizeObserver.disconnect(),null)},isTargetClicked(e){return this.eventTarget&&(this.eventTarget===e.target||this.eventTarget.contains(e.target))},containerRef(e){this.container=e},createStyle(){if(!this.styleElement&&!this.isUnstyled){this.styleElement=document.createElement(`style`),this.styleElement.type=`text/css`,C(this.styleElement,`nonce`,this.$primevue?.config?.csp?.nonce),document.head.appendChild(this.styleElement);let e=``;for(let t in this.breakpoints)e+=`
                        @media screen and (max-width: ${t}) {
                            .p-popover[${this.$attrSelector}] {
                                width: ${this.breakpoints[t]} !important;
                            }
                        }
                    `;this.styleElement.innerHTML=e}},destroyStyle(){this.styleElement&&=(document.head.removeChild(this.styleElement),null)},onOverlayClick(e){O.emit(`overlay-click`,{originalEvent:e,target:this.target})}},directives:{focustrap:t,ripple:p},components:{Portal:k}},P=[`aria-modal`];function F(e,n,r,a,s,l){let d=x(`Portal`),p=t;return _(),o(d,{appendTo:e.appendTo},{default:w(()=>[u(g,b({name:`p-anchored-overlay`,onEnter:l.onEnter,onLeave:l.onLeave,onAfterLeave:l.onAfterLeave},e.ptm(`transition`)),{default:w(()=>[s.visible?f((_(),i(`div`,b({key:0,ref:l.containerRef,role:`dialog`,"aria-modal":s.visible,onClick:n[3]||=(...e)=>l.onOverlayClick&&l.onOverlayClick(...e),class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.container?m(e.$slots,`container`,{closeCallback:l.hide,keydownCallback:e=>l.onButtonKeydown(e)},void 0,void 0,0):(_(),i(`div`,b({key:1,class:e.cx(`content`),onClick:n[0]||=(...e)=>l.onContentClick&&l.onContentClick(...e),onMousedown:n[1]||=(...e)=>l.onContentClick&&l.onContentClick(...e),onKeydown:n[2]||=(...e)=>l.onContentKeydown&&l.onContentKeydown(...e)},e.ptm(`content`)),[m(e.$slots,`default`)],16))],16,P)),[[p]]):c(``,!0)]),_:3},16,[`onEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])}var I=d(N,[[`render`,F]]);export{M as n,A as r,I as t};