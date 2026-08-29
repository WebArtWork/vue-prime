import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Q as o,R as s,V as c,W as l,d as u,f as d,k as f,p,r as m,u as h,v as g,y as _}from"./C0jfPRRZ.js";import{t as v}from"./kMzrGQ2m.js";import{I as y,Mt as b,U as x,W as S,Y as C,ct as w,r as T,t as E,ut as D,v as O}from"./BEu0NvCe.js";import{t as k}from"./CRHlWn3X.js";import{t as A}from"./cO8iUN-n.js";import{t as j}from"./BDNMzG2s.js";import{t as M}from"./CzBJl0gT.js";import{i as N}from"#entry";import{t as P}from"./DS1UU9PA.js";import{t as F}from"./CRWdF_gF.js";var I=T.extend({name:`menu`,style:`
    .p-menu {
        background: dt('menu.background');
        color: dt('menu.color');
        border: 1px solid dt('menu.border.color');
        border-radius: dt('menu.border.radius');
        min-width: 12.5rem;
    }

    .p-menu-list {
        margin: 0;
        padding: dt('menu.list.padding');
        outline: 0 none;
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: dt('menu.list.gap');
    }

    .p-menu-item-content {
        transition:
            background dt('menu.transition.duration'),
            color dt('menu.transition.duration');
        border-radius: dt('menu.item.border.radius');
        color: dt('menu.item.color');
        overflow: hidden;
    }

    .p-menu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('menu.item.padding');
        gap: dt('menu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-menu-item-label {
        line-height: 1;
    }

    .p-menu-item-icon {
        color: dt('menu.item.icon.color');
    }

    .p-menu-item.p-focus .p-menu-item-content {
        color: dt('menu.item.focus.color');
        background: dt('menu.item.focus.background');
    }

    .p-menu-item.p-focus .p-menu-item-icon {
        color: dt('menu.item.icon.focus.color');
    }

    .p-menu-item:not(.p-disabled) .p-menu-item-content:hover {
        color: dt('menu.item.focus.color');
        background: dt('menu.item.focus.background');
    }

    .p-menu-item:not(.p-disabled) .p-menu-item-content:hover .p-menu-item-icon {
        color: dt('menu.item.icon.focus.color');
    }

    .p-menu-overlay {
        box-shadow: dt('menu.shadow');
    }

    .p-menu-submenu-label {
        background: dt('menu.submenu.label.background');
        padding: dt('menu.submenu.label.padding');
        color: dt('menu.submenu.label.color');
        font-weight: dt('menu.submenu.label.font.weight');
    }

    .p-menu-separator {
        border-block-start: 1px solid dt('menu.separator.border.color');
    }
`,classes:{root:({props:e})=>[`p-menu p-component`,{"p-menu-overlay":e.popup}],start:`p-menu-start`,list:`p-menu-list`,submenuLabel:`p-menu-submenu-label`,separator:`p-menu-separator`,end:`p-menu-end`,item:({instance:e})=>[`p-menu-item`,{"p-focus":e.id===e.focusedOptionId,"p-disabled":e.disabled()}],itemContent:`p-menu-item-content`,itemLink:`p-menu-item-link`,itemIcon:`p-menu-item-icon`,itemLabel:`p-menu-item-label`}}),L={name:`BaseMenu`,extends:E,props:{popup:{type:Boolean,default:!1},model:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:I,provide(){return{$pcMenu:this,$parentInstance:this}}},R={name:`Menuitem`,hostName:`Menu`,extends:E,inheritAttrs:!1,emits:[`item-click`,`item-mousemove`],props:{item:null,templates:null,id:null,focusedOptionId:null,index:null},methods:{getItemProp(e,t){return e&&e.item?b(e.item[t]):void 0},getPTOptions(e){return this.ptm(e,{context:{item:this.item,index:this.index,focused:this.isItemFocused(),disabled:this.disabled()}})},isItemFocused(){return this.focusedOptionId===this.id},onItemClick(e){let t=this.getItemProp(this.item,`command`);t&&t({originalEvent:e,item:this.item.item}),this.$emit(`item-click`,{originalEvent:e,item:this.item,id:this.id})},onItemMouseMove(e){this.$emit(`item-mousemove`,{originalEvent:e,item:this.item,id:this.id})},visible(){return typeof this.item.visible==`function`?this.item.visible():this.item.visible!==!1},disabled(){return typeof this.item.disabled==`function`?this.item.disabled():this.item.disabled},label(){return typeof this.item.label==`function`?this.item.label():this.item.label},getMenuItemProps(e){return{action:f({class:this.cx(`itemLink`),tabindex:`-1`},this.getPTOptions(`itemLink`)),icon:f({class:[this.cx(`itemIcon`),e.icon]},this.getPTOptions(`itemIcon`)),label:f({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`))}}},computed:{dataP(){return k({focus:this.isItemFocused(),disabled:this.disabled()})}},directives:{ripple:N}},z=[`id`,`aria-label`,`aria-disabled`,`data-p-focused`,`data-p-disabled`,`data-p`],B=[`data-p`],V=[`href`,`target`],H=[`data-p`],U=[`data-p`];function W(e,n,i,o,c,m){let g=N;return m.visible()?(s(),p(`li`,f({key:0,id:i.id,class:[e.cx(`item`),i.item.class],role:`menuitem`,style:i.item.style,"aria-label":m.label(),"aria-disabled":m.disabled(),"data-p-focused":m.isItemFocused(),"data-p-disabled":m.disabled()||!1,"data-p":m.dataP},m.getPTOptions(`item`)),[h(`div`,f({class:e.cx(`itemContent`),onClick:n[0]||=e=>m.onItemClick(e),onMousemove:n[1]||=e=>m.onItemMouseMove(e),"data-p":m.dataP},m.getPTOptions(`itemContent`)),[i.templates.item?i.templates.item?(s(),u(l(i.templates.item),{key:1,item:i.item,label:m.label(),props:m.getMenuItemProps(i.item)},null,8,[`item`,`label`,`props`])):d(``,!0):t((s(),p(`a`,f({key:0,href:i.item.url,class:e.cx(`itemLink`),target:i.item.target,tabindex:`-1`},m.getPTOptions(`itemLink`)),[i.templates.itemicon?(s(),u(l(i.templates.itemicon),{key:0,item:i.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):i.item.icon?(s(),p(`span`,f({key:1,class:[e.cx(`itemIcon`),i.item.icon],"data-p":m.dataP},m.getPTOptions(`itemIcon`)),null,16,H)):d(``,!0),h(`span`,f({class:e.cx(`itemLabel`),"data-p":m.dataP},m.getPTOptions(`itemLabel`)),r(m.label()),17,U)],16,V)),[[g]])],16,B)],16,z)):d(``,!0)}var G=j(R,[[`render`,W]]),K=e({default:()=>Q}),q={name:`Menu`,extends:L,inheritAttrs:!1,emits:[`show`,`hide`,`focus`,`blur`],data(){return{overlayVisible:!1,focused:!1,focusedOptionIndex:-1,selectedOptionIndex:-1}},target:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,list:null,mounted(){this.popup||(this.bindResizeListener(),this.bindOutsideClickListener())},beforeUnmount(){this.unbindResizeListener(),this.unbindOutsideClickListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.target=null,this.container&&this.autoZIndex&&A.clear(this.container),this.container=null},methods:{itemClick(e){let t=e.item;this.disabled(t)||(t.command&&t.command(e),this.overlayVisible&&this.hide(),!this.popup&&this.focusedOptionIndex!==e.id&&(this.focusedOptionIndex=e.id))},itemMouseMove(e){this.focused&&(this.focusedOptionIndex=e.id)},onListFocus(e){this.focused=!0,!this.popup&&this.changeFocusedOptionIndex(0),this.$emit(`focus`,e)},onListBlur(e){this.focused=!1,this.focusedOptionIndex=-1,this.$emit(`blur`,e)},onListKeyDown(e){switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Escape`:this.popup&&(C(this.target),this.hide());case`Tab`:this.overlayVisible&&this.hide()}},onArrowDownKey(e){let t=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()},onArrowUpKey(e){if(e.altKey&&this.popup)C(this.target),this.hide(),e.preventDefault();else{let t=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()}},onHomeKey(e){this.changeFocusedOptionIndex(0),e.preventDefault()},onEndKey(e){this.changeFocusedOptionIndex(x(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`).length-1),e.preventDefault()},onEnterKey(e){let t=D(this.list,`li[id="${`${this.focusedOptionIndex}`}"]`),n=t&&D(t,`a[data-pc-section="itemlink"]`);this.popup&&C(this.target),n?n.click():t&&t.click(),e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},findNextOptionIndex(e){let t=[...x(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t+1:0},findPrevOptionIndex(e){let t=[...x(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t-1:0},changeFocusedOptionIndex(e){let t=x(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`),n=e>=t.length?t.length-1:e<0?0:e;n>-1&&(this.focusedOptionIndex=t[n].getAttribute(`id`))},toggle(e,t){this.overlayVisible?this.hide():this.show(e,t)},show(e,t){this.overlayVisible=!0,this.target=t??e.currentTarget},hide(){this.overlayVisible=!1,this.target=null},onEnter(e){y(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.bindOutsideClickListener(),this.bindResizeListener(),this.bindScrollListener(),this.autoZIndex&&A.set(`menu`,e,this.baseZIndex||this.$primevue.config.zIndex.menu),this.popup&&C(this.list),this.$emit(`show`)},onLeave(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindScrollListener(),this.$emit(`hide`)},onAfterLeave(e){this.autoZIndex&&A.clear(e)},alignOverlay(){O(this.container,this.target),w(this.target)>w(this.container)&&(this.container.style.minWidth=w(this.target)+`px`)},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!(this.target&&(this.target===e.target||this.target.contains(e.target)));this.overlayVisible&&t&&n?this.hide():!this.popup&&t&&n&&(this.focusedOptionIndex=-1)},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new M(this.target,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!S()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},visible(e){return typeof e.visible==`function`?e.visible():e.visible!==!1},disabled(e){return typeof e.disabled==`function`?e.disabled():e.disabled},label(e){return typeof e.label==`function`?e.label():e.label},onOverlayClick(e){P.emit(`overlay-click`,{originalEvent:e,target:this.target})},containerRef(e){this.container=e},listRef(e){this.list=e}},computed:{focusedOptionId(){return this.focusedOptionIndex===-1?null:this.focusedOptionIndex},dataP(){return k({popup:this.popup})}},components:{PVMenuitem:G,Portal:F}},J=[`id`,`data-p`],Y=[`id`,`tabindex`,`aria-activedescendant`,`aria-label`,`aria-labelledby`],X=[`id`];function Z(e,t,a,l,y,b){let x=i(`PVMenuitem`),S=i(`Portal`);return s(),u(S,{appendTo:e.appendTo,disabled:!e.popup},{default:o(()=>[_(v,f({name:`p-anchored-overlay`,onEnter:b.onEnter,onLeave:b.onLeave,onAfterLeave:b.onAfterLeave},e.ptm(`transition`)),{default:o(()=>[!e.popup||y.overlayVisible?(s(),p(`div`,f({key:0,ref:b.containerRef,id:e.$id,class:e.cx(`root`),onClick:t[3]||=(...e)=>b.onOverlayClick&&b.onOverlayClick(...e),"data-p":b.dataP},e.ptmi(`root`)),[e.$slots.start?(s(),p(`div`,f({key:0,class:e.cx(`start`)},e.ptm(`start`)),[c(e.$slots,`start`)],16)):d(``,!0),h(`ul`,f({ref:b.listRef,id:e.$id+`_list`,class:e.cx(`list`),role:`menu`,tabindex:e.tabindex,"aria-activedescendant":y.focused?b.focusedOptionId:void 0,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,onFocus:t[0]||=(...e)=>b.onListFocus&&b.onListFocus(...e),onBlur:t[1]||=(...e)=>b.onListBlur&&b.onListBlur(...e),onKeydown:t[2]||=(...e)=>b.onListKeyDown&&b.onListKeyDown(...e)},e.ptm(`list`)),[(s(!0),p(m,null,n(e.model,(t,i)=>(s(),p(m,{key:b.label(t)+i.toString()},[t.items&&b.visible(t)&&!t.separator?(s(),p(m,{key:0},[t.items?(s(),p(`li`,f({key:0,id:e.$id+`_`+i,class:[e.cx(`submenuLabel`),t.class],role:`none`},{ref_for:!0},e.ptm(`submenuLabel`)),[c(e.$slots,e.$slots.submenulabel?`submenulabel`:`submenuheader`,{item:t},()=>[g(r(b.label(t)),1)])],16,X)):d(``,!0),(s(!0),p(m,null,n(t.items,(n,r)=>(s(),p(m,{key:n.label+i+`_`+r},[b.visible(n)&&!n.separator?(s(),u(x,{key:0,id:e.$id+`_`+i+`_`+r,item:n,templates:e.$slots,focusedOptionId:b.focusedOptionId,unstyled:e.unstyled,onItemClick:b.itemClick,onItemMousemove:b.itemMouseMove,pt:e.pt},null,8,[`id`,`item`,`templates`,`focusedOptionId`,`unstyled`,`onItemClick`,`onItemMousemove`,`pt`])):b.visible(n)&&n.separator?(s(),p(`li`,f({key:`separator`+i+r,class:[e.cx(`separator`),t.class],style:n.style,role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16)):d(``,!0)],64))),128))],64)):b.visible(t)&&t.separator?(s(),p(`li`,f({key:`separator`+i.toString(),class:[e.cx(`separator`),t.class],style:t.style,role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16)):(s(),u(x,{key:b.label(t)+i.toString(),id:e.$id+`_`+i,item:t,index:i,templates:e.$slots,focusedOptionId:b.focusedOptionId,unstyled:e.unstyled,onItemClick:b.itemClick,onItemMousemove:b.itemMouseMove,pt:e.pt},null,8,[`id`,`item`,`index`,`templates`,`focusedOptionId`,`unstyled`,`onItemClick`,`onItemMousemove`,`pt`]))],64))),128))],16,Y),e.$slots.end?(s(),p(`div`,f({key:1,class:e.cx(`end`)},e.ptm(`end`)),[c(e.$slots,`end`)],16)):d(``,!0)],16,J)):d(``,!0)]),_:3},16,[`onEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`,`disabled`])}var Q=j(q,[[`render`,Z]]);export{K as n,I as r,Q as t};