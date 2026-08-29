import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Mt as r,Q as i,R as a,V as o,W as s,d as c,f as l,g as u,k as d,p as f,r as p,u as m,y as h}from"./C0jfPRRZ.js";import{t as g}from"./kMzrGQ2m.js";import{U as _,Y as v,f as y,r as b,t as x,ut as S}from"./BEu0NvCe.js";import{t as C}from"./B3y-1iNV.js";import{t as w}from"./BDNMzG2s.js";import{i as T,t as E}from"#entry";import{t as D}from"./DIU2YFzf.js";var O=b.extend({name:`speeddial`,style:`
    .p-speeddial {
        position: static;
        display: flex;
        gap: dt('speeddial.gap');
    }

    .p-speeddial-button {
        z-index: 1;
    }

    .p-speeddial-button.p-speeddial-rotate {
        transition:
            transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
            background dt('speeddial.transition.duration'),
            color dt('speeddial.transition.duration'),
            border-color dt('speeddial.transition.duration'),
            box-shadow dt('speeddial.transition.duration'),
            outline-color dt('speeddial.transition.duration');
        will-change: transform;
    }

    .p-speeddial-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: inset-block-start 0s linear dt('speeddial.transition.duration');
        pointer-events: none;
        outline: 0 none;
        z-index: 2;
        gap: dt('speeddial.gap');
    }

    .p-speeddial-item {
        transform: scale(0);
        opacity: 0;
        transition:
            transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
            opacity 0.8s;
        will-change: transform;
    }

    .p-speeddial-circle .p-speeddial-item,
    .p-speeddial-semi-circle .p-speeddial-item,
    .p-speeddial-quarter-circle .p-speeddial-item {
        position: absolute;
    }

    .p-speeddial-mask {
        position: absolute;
        border-radius: dt('content.border.radius');
    }

    .p-speeddial-open .p-speeddial-list {
        pointer-events: auto;
    }

    .p-speeddial-open .p-speeddial-item {
        transform: scale(1);
        opacity: 1;
    }

    .p-speeddial-open .p-speeddial-rotate {
        transform: rotate(45deg);
    }
`,classes:{root:({instance:e,props:t})=>[`p-speeddial p-component p-speeddial-${t.type}`,{[`p-speeddial-direction-${t.direction}`]:t.type!==`circle`,"p-speeddial-open":e.d_visible,"p-disabled":t.disabled}],pcButton:({props:e})=>[`p-speeddial-button`,{"p-speeddial-rotate":e.rotateAnimation&&!e.hideIcon}],list:`p-speeddial-list`,item:({item:e})=>[`p-speeddial-item`,{"p-disabled":e&&(typeof e.disabled==`function`?e.disabled():e.disabled)}],action:`p-speeddial-action`,actionIcon:`p-speeddial-action-icon`,mask:`p-speeddial-mask p-overlay-mask`},inlineStyles:{root:({props:e})=>({alignItems:(e.direction===`up`||e.direction===`down`)&&`center`,justifyContent:(e.direction===`left`||e.direction===`right`)&&`center`,flexDirection:e.direction===`up`?`column-reverse`:e.direction===`down`?`column`:e.direction===`left`?`row-reverse`:e.direction===`right`?`row`:null}),list:({props:e})=>({flexDirection:e.direction===`up`?`column-reverse`:e.direction===`down`?`column`:e.direction===`left`?`row-reverse`:e.direction===`right`?`row`:null})}}),k={name:`BaseSpeedDial`,extends:x,props:{model:null,visible:{type:Boolean,default:!1},direction:{type:String,default:`up`},transitionDelay:{type:Number,default:30},type:{type:String,default:`linear`},radius:{type:Number,default:0},mask:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},hideOnClickOutside:{type:Boolean,default:!0},buttonClass:null,maskStyle:null,maskClass:null,showIcon:{type:String,default:void 0},hideIcon:{type:String,default:void 0},rotateAnimation:{type:Boolean,default:!0},tooltipOptions:null,style:null,class:null,buttonProps:{type:Object,default(){return{rounded:!0}}},actionButtonProps:{type:Object,default(){return{severity:`secondary`,rounded:!0,size:`small`}}},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:O,provide(){return{$pcSpeedDial:this,$parentInstance:this}}},A=e({default:()=>I}),j=3.14159265358979,M={name:`SpeedDial`,extends:k,inheritAttrs:!1,emits:[`click`,`show`,`hide`,`focus`,`blur`],documentClickListener:null,container:null,list:null,data(){return{d_visible:this.visible,isItemClicked:!1,focused:!1,focusedOptionIndex:-1}},watch:{visible(e){this.d_visible=e}},mounted(){if(this.type!==`linear`){let e=S(this.container,`[data-pc-name="pcbutton"]`),t=S(this.list,`[data-pc-section="item"]`);if(e&&t){let n=Math.abs(e.offsetWidth-t.offsetWidth),r=Math.abs(e.offsetHeight-t.offsetHeight);this.list.style.setProperty(y(`item.diff.x`).name,`${n/2}px`),this.list.style.setProperty(y(`item.diff.y`).name,`${r/2}px`)}}this.hideOnClickOutside&&this.bindDocumentClickListener()},beforeUnmount(){this.unbindDocumentClickListener()},methods:{getPTOptions(e,t){return this.ptm(t,{context:{active:this.isItemActive(e),hidden:!this.d_visible}})},onFocus(e){this.$emit(`focus`,e)},onBlur(e){this.focusedOptionIndex=-1,this.$emit(`blur`,e)},onItemClick(e,t){if(this.isItemDisabled(t)){e.preventDefault();return}t.command&&t.command({originalEvent:e,item:t}),this.hide(),this.isItemClicked=!0,e.preventDefault()},onClick(e){this.d_visible?this.hide():this.show(),this.isItemClicked=!0,this.$emit(`click`,e)},show(){this.d_visible=!0,this.$emit(`show`)},hide(){this.d_visible=!1,this.$emit(`hide`)},calculateTransitionDelay(e){let t=this.model.length;return(this.d_visible?e:t-e-1)*this.transitionDelay},onTogglerKeydown(e){switch(e.code){case`ArrowDown`:case`ArrowLeft`:this.onTogglerArrowDown(e);break;case`ArrowUp`:case`ArrowRight`:this.onTogglerArrowUp(e);break;case`Escape`:this.onEscapeKey()}},onKeyDown(e){switch(e.code){case`ArrowDown`:this.onArrowDown(e);break;case`ArrowUp`:this.onArrowUp(e);break;case`ArrowLeft`:this.onArrowLeft(e);break;case`ArrowRight`:this.onArrowRight(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e)}},onTogglerArrowUp(e){this.show(),this.navigatePrevItem(e),e.preventDefault()},onTogglerArrowDown(e){this.show(),this.navigateNextItem(e),e.preventDefault()},onEnterKey(e){let t=[..._(this.container,`[data-pc-section="item"]`)].findIndex(e=>e.id===this.focusedOptionIndex),n=S(this.container,`button`);this.onItemClick(e,this.model[t]),this.onBlur(e),n&&v(n)},onEscapeKey(){this.hide();let e=S(this.container,`button`);e&&v(e)},onArrowUp(e){this.direction===`down`?this.navigatePrevItem(e):this.navigateNextItem(e)},onArrowDown(e){this.direction===`down`?this.navigateNextItem(e):this.navigatePrevItem(e)},onArrowLeft(e){[`left`,`up-right`,`down-left`].includes(this.direction)?this.navigateNextItem(e):([`right`,`up-left`,`down-right`].includes(this.direction),this.navigatePrevItem(e))},onArrowRight(e){[`left`,`up-right`,`down-left`].includes(this.direction)?this.navigatePrevItem(e):([`right`,`up-left`,`down-right`].includes(this.direction),this.navigateNextItem(e))},onEndKey(e){e.preventDefault(),this.focusedOptionIndex=-1,this.navigatePrevItem(e)},onHomeKey(e){e.preventDefault(),this.focusedOptionIndex=-1,this.navigateNextItem(e)},navigateNextItem(e){let t=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()},navigatePrevItem(e){let t=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()},changeFocusedOptionIndex(e){let t=[..._(this.container,`[data-pc-section="item"]`)].filter(e=>e.getAttribute(`data-p-disabled`)!==`true`);if(t[e]){this.focusedOptionIndex=t[e].getAttribute(`id`);let n=S(t[e],`[type="button"]`);n&&v(n)}},findPrevOptionIndex(e){let t=[..._(this.container,`[data-pc-section="item"]`)].filter(e=>e.getAttribute(`data-p-disabled`)!==`true`),n=e===-1?t[t.length-1].id:e,r=t.findIndex(e=>e.getAttribute(`id`)===n);return r=e===-1?t.length-1:r-1,r},findNextOptionIndex(e){let t=[..._(this.container,`[data-pc-section="item"]`)].filter(e=>e.getAttribute(`data-p-disabled`)!==`true`),n=e===-1?t[0].id:e,r=t.findIndex(e=>e.getAttribute(`id`)===n);return r=e===-1?0:r+1,r},calculatePointStyle(e){let t=this.type;if(t!==`linear`){let n=this.model.length,r=this.radius||n*20;if(t===`circle`){let t=2*j/n;return{left:`calc(${r*Math.cos(t*e)}px + ${y(`item.diff.x`,`0px`).variable})`,top:`calc(${r*Math.sin(t*e)}px + ${y(`item.diff.y`,`0px`).variable})`}}if(t===`semi-circle`){let t=this.direction,i=j/(n-1),a=`calc(${r*Math.cos(i*e)}px + ${y(`item.diff.x`,`0px`).variable})`,o=`calc(${r*Math.sin(i*e)}px + ${y(`item.diff.y`,`0px`).variable})`;if(t===`up`)return{left:a,bottom:o};if(t===`down`)return{left:a,top:o};if(t===`left`)return{right:o,top:a};if(t===`right`)return{left:o,top:a}}else if(t===`quarter-circle`){let t=this.direction,i=j/(2*(n-1)),a=`calc(${r*Math.cos(i*e)}px + ${y(`item.diff.x`,`0px`).variable})`,o=`calc(${r*Math.sin(i*e)}px + ${y(`item.diff.y`,`0px`).variable})`;if(t===`up-left`)return{right:a,bottom:o};if(t===`up-right`)return{left:a,bottom:o};if(t===`down-left`)return{right:o,top:a};if(t===`down-right`)return{left:o,top:a}}}return{}},getItemStyle(e){let t=this.calculateTransitionDelay(e),n=this.calculatePointStyle(e);return{transitionDelay:`${t}ms`,...n}},bindDocumentClickListener(){this.documentClickListener||(this.documentClickListener=e=>{this.d_visible&&this.isOutsideClicked(e)&&this.hide(),this.isItemClicked=!1},document.addEventListener(`click`,this.documentClickListener))},unbindDocumentClickListener(){this.documentClickListener&&=(document.removeEventListener(`click`,this.documentClickListener),null)},isOutsideClicked(e){return this.container&&!(this.container.isSameNode(e.target)||this.container.contains(e.target)||this.isItemClicked)},isItemVisible(e){return typeof e.visible==`function`?e.visible():e.visible!==!1},isItemDisabled(e){return typeof e.disabled==`function`?e.disabled():!!e.disabled},isItemActive(e){return e===this.focusedOptionId},containerRef(e){this.container=e},listRef(e){this.list=e}},computed:{containerClass(){return[this.cx(`root`),this.class]},focusedOptionId(){return this.focusedOptionIndex===-1?null:this.focusedOptionIndex}},components:{Button:E,PlusIcon:D},directives:{ripple:T,tooltip:C}},N=[`id`],P=[`id`,`aria-disabled`,`data-p-active`,`data-p-disabled`];function F(e,_,v,y,b,x){let S=E,w=C;return a(),f(p,null,[m(`div`,d({ref:x.containerRef,class:x.containerClass,style:[e.style,e.sx(`root`)]},e.ptmi(`root`)),[o(e.$slots,`button`,{visible:b.d_visible,toggleCallback:x.onClick},()=>[h(S,d({class:[e.cx(`pcButton`),e.buttonClass],disabled:e.disabled,"aria-expanded":b.d_visible,"aria-haspopup":!0,"aria-controls":b.d_visible?e.$id+`_list`:void 0,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,unstyled:e.unstyled,onClick:_[0]||=e=>x.onClick(e),onKeydown:x.onTogglerKeydown},e.buttonProps,{pt:e.ptm(`pcButton`)}),{icon:i(t=>[o(e.$slots,`icon`,{visible:b.d_visible},()=>[b.d_visible&&e.hideIcon?(a(),c(s(e.hideIcon?`span`:`PlusIcon`),d({key:0,class:[e.hideIcon,t.class]},e.ptm(`pcButton`).icon,{"data-pc-section":`icon`}),null,16,[`class`])):(a(),c(s(e.showIcon?`span`:`PlusIcon`),d({key:1,class:[b.d_visible&&e.hideIcon?e.hideIcon:e.showIcon,t.class]},e.ptm(`pcButton`).icon,{"data-pc-section":`icon`}),null,16,[`class`]))])]),_:3},16,[`class`,`disabled`,`aria-expanded`,`aria-controls`,`aria-label`,`aria-labelledby`,`unstyled`,`onKeydown`,`pt`])]),m(`ul`,d({ref:x.listRef,id:e.$id+`_list`,class:e.cx(`list`),style:e.sx(`list`),role:`menu`,tabindex:`-1`,onFocus:_[1]||=(...e)=>x.onFocus&&x.onFocus(...e),onBlur:_[2]||=(...e)=>x.onBlur&&x.onBlur(...e),onKeydown:_[3]||=(...e)=>x.onKeyDown&&x.onKeyDown(...e)},e.ptm(`list`)),[(a(!0),f(p,null,n(e.model,(n,h)=>(a(),f(p,{key:h},[x.isItemVisible(n)?(a(),f(`li`,d({key:0,id:`${e.$id}_${h}`,class:e.cx(`item`,{id:`${e.$id}_${h}`,item:n}),style:x.getItemStyle(h),role:`none`,"aria-disabled":x.isItemDisabled(n),"data-p-active":x.isItemActive(`${e.$id}_${h}`),"data-p-disabled":x.isItemDisabled(n)||!1},{ref_for:!0},x.getPTOptions(`${e.$id}_${h}`,`item`)),[e.$slots.item?(a(),c(s(e.$slots.item),{key:1,item:n,onClick:e=>x.onItemClick(e,n),toggleCallback:e=>x.onItemClick(e,n)},null,8,[`item`,`onClick`,`toggleCallback`])):t((a(),c(S,d({key:0,tabindex:-1,role:`menuitem`,class:e.cx(`pcAction`,{item:n}),"aria-label":n.label,disabled:e.disabled||x.isItemDisabled(n),unstyled:e.unstyled,onClick:e=>x.onItemClick(e,n)},{ref_for:!0},e.actionButtonProps,{pt:x.getPTOptions(`${e.$id}_${h}`,`pcAction`)}),u({_:2},[n.icon?{name:`icon`,fn:i(t=>[o(e.$slots,`itemicon`,{item:n,class:r(t.class)},()=>[m(`span`,d({class:[n.icon,t.class]},{ref_for:!0},x.getPTOptions(`${e.$id}_${h}`,`actionIcon`)),null,16)])]),key:`0`}:void 0]),1040,[`class`,`aria-label`,`disabled`,`unstyled`,`onClick`,`pt`])),[[w,{value:n.label,disabled:!e.tooltipOptions},e.tooltipOptions]])],16,P)):l(``,!0)],64))),128))],16,N)],16),h(g,{name:`p-overlay-mask`},{default:i(()=>[e.mask&&b.d_visible?(a(),f(`div`,d({key:0,class:[e.cx(`mask`),e.maskClass],style:e.maskStyle},e.ptm(`mask`)),null,16)):l(``,!0)]),_:1})],64)}var I=w(M,[[`render`,F]]);export{A as n,O as r,I as t};