import{n as e}from"./hePW80VL.js";import{$ as t,H as n,Q as r,R as i,V as a,d as o,f as s,k as c,p as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./kMzrGQ2m.js";import{E as f,I as p,K as m,V as h,W as g,Y as _,f as v,r as y,st as b,t as x,v as S}from"./BEu0NvCe.js";import{t as C}from"./cO8iUN-n.js";import{t as w}from"./BDNMzG2s.js";import{t as T}from"./CzBJl0gT.js";import{i as E}from"#entry";import{t as D}from"./DS1UU9PA.js";import{t as O}from"./CRWdF_gF.js";import{t as k}from"./BrBZ3ao1.js";var A=y.extend({name:`popover`,style:`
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
`,classes:{root:`p-popover p-component`,content:`p-popover-content`}}),j={name:`BasePopover`,extends:x,props:{dismissable:{type:Boolean,default:!0},appendTo:{type:[String,Object],default:`body`},baseZIndex:{type:Number,default:0},autoZIndex:{type:Boolean,default:!0},breakpoints:{type:Object,default:null},closeOnEscape:{type:Boolean,default:!0}},style:A,provide(){return{$pcPopover:this,$parentInstance:this}}},M=e({default:()=>I}),N={name:`Popover`,extends:j,inheritAttrs:!1,emits:[`show`,`hide`],data(){return{visible:!1}},watch:{dismissable:{immediate:!0,handler(e){e?this.bindOutsideClickListener():this.unbindOutsideClickListener()}}},selfClick:!1,target:null,eventTarget:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,styleElement:null,overlayEventListener:null,documentKeydownListener:null,contentResizeObserver:null,beforeUnmount(){this.dismissable&&this.unbindOutsideClickListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.destroyStyle(),this.unbindResizeListener(),this.unbindContentResizeListener(),this.target=null,this.container&&this.autoZIndex&&C.clear(this.container),this.overlayEventListener&&=(D.off(`overlay-click`,this.overlayEventListener),null),this.container=null},mounted(){this.breakpoints&&this.createStyle()},methods:{toggle(e,t){this.visible?this.hide():this.show(e,t)},show(e,t){this.visible=!0,this.eventTarget=e.currentTarget,this.target=t||e.currentTarget},hide(){this.visible=!1},onContentClick(){this.selfClick=!0},onEnter(e){p(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.dismissable&&this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.autoZIndex&&C.set(`overlay`,e,this.baseZIndex||this.$primevue.config.zIndex.overlay),this.overlayEventListener=e=>{this.container.contains(e.target)&&(this.selfClick=!0)},this.bindContentResizeListener(),this.focus(),D.on(`overlay-click`,this.overlayEventListener),this.$emit(`show`),this.closeOnEscape&&this.bindDocumentKeyDownListener()},onLeave(){this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.unbindDocumentKeyDownListener(),this.unbindContentResizeListener(),D.off(`overlay-click`,this.overlayEventListener),this.overlayEventListener=null,this.$emit(`hide`)},onAfterLeave(e){this.autoZIndex&&C.clear(e)},alignOverlay(){S(this.container,this.target,!1);let e=f(this.container),t=f(this.target),n=0;e.left<t.left&&(n=t.left-e.left),this.container.style.setProperty(v(`popover.arrow.left`).name,`${n}px`),e.top<t.top&&(this.container.setAttribute(`data-p-popover-flipped`,`true`),!this.isUnstyled&&h(this.container,`p-popover-flipped`))},onContentKeydown(e){e.code===`Escape`&&this.closeOnEscape&&(this.hide(),_(this.target))},onButtonKeydown(e){switch(e.code){case`ArrowDown`:case`ArrowUp`:case`ArrowLeft`:case`ArrowRight`:e.preventDefault()}},focus(){let e=this.container.querySelector(`[autofocus]`);e&&e.focus()},onKeyDown(e){e.code===`Escape`&&this.closeOnEscape&&(this.visible=!1)},bindDocumentKeyDownListener(){this.documentKeydownListener||(this.documentKeydownListener=this.onKeyDown.bind(this),window.document.addEventListener(`keydown`,this.documentKeydownListener))},unbindDocumentKeyDownListener(){this.documentKeydownListener&&=(window.document.removeEventListener(`keydown`,this.documentKeydownListener),null)},bindOutsideClickListener(){!this.outsideClickListener&&b()&&(this.outsideClickListener=e=>{this.visible&&!this.selfClick&&!this.isTargetClicked(e)&&(this.visible=!1),this.selfClick=!1},document.addEventListener(`click`,this.outsideClickListener))},unbindOutsideClickListener(){this.outsideClickListener&&(document.removeEventListener(`click`,this.outsideClickListener),this.outsideClickListener=null,this.selfClick=!1)},bindScrollListener(){this.scrollHandler||=new T(this.target,()=>{this.visible&&=!1}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.visible&&!g()&&(this.visible=!1)},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindContentResizeListener(){this.contentResizeObserver||(this.contentResizeObserver=new ResizeObserver(()=>{this.visible&&this.alignOverlay()}),this.contentResizeObserver.observe(this.container))},unbindContentResizeListener(){this.contentResizeObserver&&=(this.contentResizeObserver.disconnect(),null)},isTargetClicked(e){return this.eventTarget&&(this.eventTarget===e.target||this.eventTarget.contains(e.target))},containerRef(e){this.container=e},createStyle(){if(!this.styleElement&&!this.isUnstyled){this.styleElement=document.createElement(`style`),this.styleElement.type=`text/css`,m(this.styleElement,`nonce`,this.$primevue?.config?.csp?.nonce),document.head.appendChild(this.styleElement);let e=``;for(let t in this.breakpoints)e+=`
                        @media screen and (max-width: ${t}) {
                            .p-popover[${this.$attrSelector}] {
                                width: ${this.breakpoints[t]} !important;
                            }
                        }
                    `;this.styleElement.innerHTML=e}},destroyStyle(){this.styleElement&&=(document.head.removeChild(this.styleElement),null)},onOverlayClick(e){D.emit(`overlay-click`,{originalEvent:e,target:this.target})}},directives:{focustrap:k,ripple:E},components:{Portal:O}},P=[`aria-modal`];function F(e,f,p,m,h,g){let _=n(`Portal`),v=k;return i(),o(_,{appendTo:e.appendTo},{default:r(()=>[u(d,c({name:`p-anchored-overlay`,onEnter:g.onEnter,onLeave:g.onLeave,onAfterLeave:g.onAfterLeave},e.ptm(`transition`)),{default:r(()=>[h.visible?t((i(),l(`div`,c({key:0,ref:g.containerRef,role:`dialog`,"aria-modal":h.visible,onClick:f[3]||=(...e)=>g.onOverlayClick&&g.onOverlayClick(...e),class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.container?a(e.$slots,`container`,{closeCallback:g.hide,keydownCallback:e=>g.onButtonKeydown(e)},void 0,void 0,0):(i(),l(`div`,c({key:1,class:e.cx(`content`),onClick:f[0]||=(...e)=>g.onContentClick&&g.onContentClick(...e),onMousedown:f[1]||=(...e)=>g.onContentClick&&g.onContentClick(...e),onKeydown:f[2]||=(...e)=>g.onContentKeydown&&g.onContentKeydown(...e)},e.ptm(`content`)),[a(e.$slots,`default`)],16))],16,P)),[[v]]):s(``,!0)]),_:3},16,[`onEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])}var I=w(N,[[`render`,F]]);export{M as n,A as r,I as t};