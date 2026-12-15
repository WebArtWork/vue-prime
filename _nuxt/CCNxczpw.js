//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./CGZUWGkM.js";import{Ar as n,B as r,Dt as i,Gn as a,Hn as o,Ht as s,Kn as c,Rn as l,Un as u,W as d,Wn as f,Yn as p,_ as m,br as h,c as g,dr as _,fr as v,hr as y,jn as b,lr as x,nr as S,s as C,t as w,xt as T,yr as E}from"#entry";import{t as D}from"./CaIsQGuz.js";var O=r.extend({name:`speeddial`,style:`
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
`,classes:{root:({instance:e,props:t})=>[`p-speeddial p-component p-speeddial-${t.type}`,{[`p-speeddial-direction-${t.direction}`]:t.type!==`circle`,"p-speeddial-open":e.d_visible,"p-disabled":t.disabled}],pcButton:({props:e})=>[`p-speeddial-button`,{"p-speeddial-rotate":e.rotateAnimation&&!e.hideIcon}],list:`p-speeddial-list`,item:({item:e})=>[`p-speeddial-item`,{"p-disabled":e&&(typeof e.disabled==`function`?e.disabled():e.disabled)}],action:`p-speeddial-action`,actionIcon:`p-speeddial-action-icon`,mask:`p-speeddial-mask p-overlay-mask`},inlineStyles:{root:({props:e})=>({alignItems:(e.direction===`up`||e.direction===`down`)&&`center`,justifyContent:(e.direction===`left`||e.direction===`right`)&&`center`,flexDirection:e.direction===`up`?`column-reverse`:e.direction===`down`?`column`:e.direction===`left`?`row-reverse`:e.direction===`right`?`row`:null}),list:({props:e})=>({flexDirection:e.direction===`up`?`column-reverse`:e.direction===`down`?`column`:e.direction===`left`?`row-reverse`:e.direction===`right`?`row`:null})}}),k={name:`BaseSpeedDial`,extends:C,props:{model:null,visible:{type:Boolean,default:!1},direction:{type:String,default:`up`},transitionDelay:{type:Number,default:30},type:{type:String,default:`linear`},radius:{type:Number,default:0},mask:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},hideOnClickOutside:{type:Boolean,default:!0},buttonClass:null,maskStyle:null,maskClass:null,showIcon:{type:String,default:void 0},hideIcon:{type:String,default:void 0},rotateAnimation:{type:Boolean,default:!0},tooltipOptions:null,style:null,class:null,buttonProps:{type:Object,default(){return{rounded:!0}}},actionButtonProps:{type:Object,default(){return{severity:`secondary`,rounded:!0,size:`small`}}},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:O,provide(){return{$pcSpeedDial:this,$parentInstance:this}}},A=e({default:()=>I}),j=3.14159265358979,M={name:`SpeedDial`,extends:k,inheritAttrs:!1,emits:[`click`,`show`,`hide`,`focus`,`blur`],documentClickListener:null,container:null,list:null,data(){return{d_visible:this.visible,isItemClicked:!1,focused:!1,focusedOptionIndex:-1}},watch:{visible(e){this.d_visible=e}},mounted(){if(this.type!==`linear`){let e=s(this.container,`[data-pc-name="pcbutton"]`),t=s(this.list,`[data-pc-section="item"]`);if(e&&t){let n=Math.abs(e.offsetWidth-t.offsetWidth),r=Math.abs(e.offsetHeight-t.offsetHeight);this.list.style.setProperty(d(`item.diff.x`).name,`${n/2}px`),this.list.style.setProperty(d(`item.diff.y`).name,`${r/2}px`)}}this.hideOnClickOutside&&this.bindDocumentClickListener()},beforeUnmount(){this.unbindDocumentClickListener()},methods:{getPTOptions(e,t){return this.ptm(t,{context:{active:this.isItemActive(e),hidden:!this.d_visible}})},onFocus(e){this.$emit(`focus`,e)},onBlur(e){this.focusedOptionIndex=-1,this.$emit(`blur`,e)},onItemClick(e,t){this.isItemDisabled(t)||(t.command&&t.command({originalEvent:e,item:t}),this.hide(),this.isItemClicked=!0),e.preventDefault()},onClick(e){this.d_visible?this.hide():this.show(),this.isItemClicked=!0,this.$emit(`click`,e)},show(){this.d_visible=!0,this.$emit(`show`)},hide(){this.d_visible=!1,this.$emit(`hide`)},calculateTransitionDelay(e){let t=this.model.length;return(this.d_visible?e:t-e-1)*this.transitionDelay},onTogglerKeydown(e){switch(e.code){case`ArrowDown`:case`ArrowLeft`:this.onTogglerArrowDown(e);break;case`ArrowUp`:case`ArrowRight`:this.onTogglerArrowUp(e);break;case`Escape`:this.onEscapeKey()}},onKeyDown(e){switch(e.code){case`ArrowDown`:this.onArrowDown(e);break;case`ArrowUp`:this.onArrowUp(e);break;case`ArrowLeft`:this.onArrowLeft(e);break;case`ArrowRight`:this.onArrowRight(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e)}},onTogglerArrowUp(e){this.show(),this.navigatePrevItem(e),e.preventDefault()},onTogglerArrowDown(e){this.show(),this.navigateNextItem(e),e.preventDefault()},onEnterKey(e){let t=[...T(this.container,`[data-pc-section="item"]`)].findIndex(e=>e.id===this.focusedOptionIndex),n=s(this.container,`button`);this.onItemClick(e,this.model[t]),this.onBlur(e),n&&i(n)},onEscapeKey(){this.hide();let e=s(this.container,`button`);e&&i(e)},onArrowUp(e){this.direction===`down`?this.navigatePrevItem(e):this.navigateNextItem(e)},onArrowDown(e){this.direction===`down`?this.navigateNextItem(e):this.navigatePrevItem(e)},onArrowLeft(e){[`left`,`up-right`,`down-left`].includes(this.direction)?this.navigateNextItem(e):([`right`,`up-left`,`down-right`].includes(this.direction),this.navigatePrevItem(e))},onArrowRight(e){[`left`,`up-right`,`down-left`].includes(this.direction)?this.navigatePrevItem(e):([`right`,`up-left`,`down-right`].includes(this.direction),this.navigateNextItem(e))},onEndKey(e){e.preventDefault(),this.focusedOptionIndex=-1,this.navigatePrevItem(e)},onHomeKey(e){e.preventDefault(),this.focusedOptionIndex=-1,this.navigateNextItem(e)},navigateNextItem(e){let t=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()},navigatePrevItem(e){let t=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()},changeFocusedOptionIndex(e){let t=[...T(this.container,`[data-pc-section="item"]`)].filter(e=>e.getAttribute(`data-p-disabled`)!==`true`);if(t[e]){this.focusedOptionIndex=t[e].getAttribute(`id`);let n=s(t[e],`[type="button"]`);n&&i(n)}},findPrevOptionIndex(e){let t=[...T(this.container,`[data-pc-section="item"]`)].filter(e=>e.getAttribute(`data-p-disabled`)!==`true`),n=e===-1?t[t.length-1].id:e,r=t.findIndex(e=>e.getAttribute(`id`)===n);return r=e===-1?t.length-1:r-1},findNextOptionIndex(e){let t=[...T(this.container,`[data-pc-section="item"]`)].filter(e=>e.getAttribute(`data-p-disabled`)!==`true`),n=e===-1?t[0].id:e,r=t.findIndex(e=>e.getAttribute(`id`)===n);return r=e===-1?0:r+1},calculatePointStyle(e){let t=this.type;if(t!==`linear`){let n=this.model.length,r=this.radius||n*20;if(t===`circle`){let t=2*j/n;return{left:`calc(${r*Math.cos(t*e)}px + ${d(`item.diff.x`,`0px`).variable})`,top:`calc(${r*Math.sin(t*e)}px + ${d(`item.diff.y`,`0px`).variable})`}}if(t===`semi-circle`){let t=this.direction,i=j/(n-1),a=`calc(${r*Math.cos(i*e)}px + ${d(`item.diff.x`,`0px`).variable})`,o=`calc(${r*Math.sin(i*e)}px + ${d(`item.diff.y`,`0px`).variable})`;if(t===`up`)return{left:a,bottom:o};if(t===`down`)return{left:a,top:o};if(t===`left`)return{right:o,top:a};if(t===`right`)return{left:o,top:a}}else if(t===`quarter-circle`){let t=this.direction,i=j/(2*(n-1)),a=`calc(${r*Math.cos(i*e)}px + ${d(`item.diff.x`,`0px`).variable})`,o=`calc(${r*Math.sin(i*e)}px + ${d(`item.diff.y`,`0px`).variable})`;if(t===`up-left`)return{right:a,bottom:o};if(t===`up-right`)return{left:a,bottom:o};if(t===`down-left`)return{right:o,top:a};if(t===`down-right`)return{left:o,top:a}}}return{}},getItemStyle(e){let t=this.calculateTransitionDelay(e),n=this.calculatePointStyle(e);return{transitionDelay:`${t}ms`,...n}},bindDocumentClickListener(){this.documentClickListener||(this.documentClickListener=e=>{this.d_visible&&this.isOutsideClicked(e)&&this.hide(),this.isItemClicked=!1},document.addEventListener(`click`,this.documentClickListener))},unbindDocumentClickListener(){this.documentClickListener&&=(document.removeEventListener(`click`,this.documentClickListener),null)},isOutsideClicked(e){return this.container&&!(this.container.isSameNode(e.target)||this.container.contains(e.target)||this.isItemClicked)},isItemVisible(e){return typeof e.visible==`function`?e.visible():e.visible!==!1},isItemDisabled(e){return typeof e.disabled==`function`?e.disabled():!!e.disabled},isItemActive(e){return e===this.focusedOptionId},containerRef(e){this.container=e},listRef(e){this.list=e}},computed:{containerClass(){return[this.cx(`root`),this.class]},focusedOptionId(){return this.focusedOptionIndex===-1?null:this.focusedOptionIndex}},components:{Button:w,PlusIcon:D},directives:{ripple:g,tooltip:t}},N=[`id`],P=[`id`,`aria-disabled`,`data-p-active`,`data-p-disabled`];function F(e,r,i,s,d,m){let g=t;return x(),a(l,null,[o(`div`,S({ref:m.containerRef,class:m.containerClass,style:[e.style,e.sx(`root`)]},e.ptmi(`root`)),[v(e.$slots,`button`,{visible:d.d_visible,toggleCallback:m.onClick},()=>[p(w,S({class:[e.cx(`pcButton`),e.buttonClass],disabled:e.disabled,"aria-expanded":d.d_visible,"aria-haspopup":!0,"aria-controls":d.d_visible?e.$id+`_list`:void 0,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,unstyled:e.unstyled,onClick:r[0]||=e=>m.onClick(e),onKeydown:m.onTogglerKeydown},e.buttonProps,{pt:e.ptm(`pcButton`)}),{icon:E(t=>[v(e.$slots,`icon`,{visible:d.d_visible},()=>[d.d_visible&&e.hideIcon?(x(),u(y(e.hideIcon?`span`:`PlusIcon`),S({key:0,class:[e.hideIcon,t.class]},e.ptm(`pcButton`).icon,{"data-pc-section":`icon`}),null,16,[`class`])):(x(),u(y(e.showIcon?`span`:`PlusIcon`),S({key:1,class:[d.d_visible&&e.hideIcon?e.hideIcon:e.showIcon,t.class]},e.ptm(`pcButton`).icon,{"data-pc-section":`icon`}),null,16,[`class`]))])]),_:3},16,[`class`,`disabled`,`aria-expanded`,`aria-controls`,`aria-label`,`aria-labelledby`,`unstyled`,`onKeydown`,`pt`])]),o(`ul`,S({ref:m.listRef,id:e.$id+`_list`,class:e.cx(`list`),style:e.sx(`list`),role:`menu`,tabindex:`-1`,onFocus:r[1]||=(...e)=>m.onFocus&&m.onFocus(...e),onBlur:r[2]||=(...e)=>m.onBlur&&m.onBlur(...e),onKeydown:r[3]||=(...e)=>m.onKeyDown&&m.onKeyDown(...e)},e.ptm(`list`)),[(x(!0),a(l,null,_(e.model,(t,r)=>(x(),a(l,{key:r},[m.isItemVisible(t)?(x(),a(`li`,S({key:0,id:`${e.$id}_${r}`,class:e.cx(`item`,{id:`${e.$id}_${r}`,item:t}),style:m.getItemStyle(r),role:`none`,"aria-disabled":m.isItemDisabled(t),"data-p-active":m.isItemActive(`${e.$id}_${r}`),"data-p-disabled":m.isItemDisabled(t)||!1},{ref_for:!0},m.getPTOptions(`${e.$id}_${r}`,`item`)),[e.$slots.item?(x(),u(y(e.$slots.item),{key:1,item:t,onClick:e=>m.onItemClick(e,t),toggleCallback:e=>m.onItemClick(e,t)},null,8,[`item`,`onClick`,`toggleCallback`])):h((x(),u(w,S({key:0,tabindex:-1,role:`menuitem`,class:e.cx(`pcAction`,{item:t}),"aria-label":t.label,disabled:e.disabled||m.isItemDisabled(t),unstyled:e.unstyled,onClick:e=>m.onItemClick(e,t)},{ref_for:!0},e.actionButtonProps,{pt:m.getPTOptions(`${e.$id}_${r}`,`pcAction`)}),c({_:2},[t.icon?{name:`icon`,fn:E(i=>[v(e.$slots,`itemicon`,{item:t,class:n(i.class)},()=>[o(`span`,S({class:[t.icon,i.class]},{ref_for:!0},m.getPTOptions(`${e.$id}_${r}`,`actionIcon`)),null,16)])]),key:`0`}:void 0]),1040,[`class`,`aria-label`,`disabled`,`unstyled`,`onClick`,`pt`])),[[g,{value:t.label,disabled:!e.tooltipOptions},e.tooltipOptions]])],16,P)):f(``,!0)],64))),128))],16,N)],16),p(b,{name:`p-overlay-mask`},{default:E(()=>[e.mask&&d.d_visible?(x(),a(`div`,S({key:0,class:[e.cx(`mask`),e.maskClass],style:e.maskStyle},e.ptm(`mask`)),null,16)):f(``,!0)]),_:1})],64)}var I=m(M,[[`render`,F]]);export{A as n,O as r,I as t};