//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Bt as r,Dt as i,Gn as a,Hn as o,Ht as s,Nr as c,Rn as l,St as u,Un as d,Ut as f,Wn as p,X as m,Xt as h,Yn as g,Yt as _,_ as v,br as y,c as b,cn as x,dr as S,fn as C,fr as w,hr as T,jn as E,ln as D,lr as O,m as k,mt as A,nr as j,pr as M,s as N,yr as P}from"#entry";import{t as F}from"./zMEd-X4m.js";import{t as I}from"./Ew4VkwgB.js";import{t as L}from"./C8I1R7C6.js";import{t as R}from"./C9TngOAc.js";var z=n.extend({name:`tieredmenu`,style:`
    .p-tieredmenu {
        background: dt('tieredmenu.background');
        color: dt('tieredmenu.color');
        border: 1px solid dt('tieredmenu.border.color');
        border-radius: dt('tieredmenu.border.radius');
        min-width: 12.5rem;
    }
    

    .p-tieredmenu-root-list,
    .p-tieredmenu-submenu {
        margin: 0;
        padding: dt('tieredmenu.list.padding');
        list-style: none;
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('tieredmenu.list.gap');
    }

    .p-tieredmenu-submenu {
        position: absolute;
        min-width: 100%;
        z-index: 1;
        background: dt('tieredmenu.background');
        color: dt('tieredmenu.color');
        border: 1px solid dt('tieredmenu.border.color');
        border-radius: dt('tieredmenu.border.radius');
        box-shadow: dt('tieredmenu.shadow');
    }

    .p-tieredmenu-item {
        position: relative;
    }

    .p-tieredmenu-item-content {
        transition:
            background dt('tieredmenu.transition.duration'),
            color dt('tieredmenu.transition.duration');
        border-radius: dt('tieredmenu.item.border.radius');
        color: dt('tieredmenu.item.color');
    }

    .p-tieredmenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('tieredmenu.item.padding');
        gap: dt('tieredmenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-tieredmenu-item-label {
        line-height: 1;
    }

    .p-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.color');
    }

    .p-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.color');
        margin-left: auto;
        font-size: dt('tieredmenu.submenu.icon.size');
        width: dt('tieredmenu.submenu.icon.size');
        height: dt('tieredmenu.submenu.icon.size');
    }

    .p-tieredmenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-tieredmenu-item.p-focus > .p-tieredmenu-item-content {
        color: dt('tieredmenu.item.focus.color');
        background: dt('tieredmenu.item.focus.background');
    }

    .p-tieredmenu-item.p-focus > .p-tieredmenu-item-content .p-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.focus.color');
    }

    .p-tieredmenu-item.p-focus > .p-tieredmenu-item-content .p-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.focus.color');
    }

    .p-tieredmenu-item:not(.p-disabled) > .p-tieredmenu-item-content:hover {
        color: dt('tieredmenu.item.focus.color');
        background: dt('tieredmenu.item.focus.background');
    }

    .p-tieredmenu-item:not(.p-disabled) > .p-tieredmenu-item-content:hover .p-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.focus.color');
    }

    .p-tieredmenu-item:not(.p-disabled) > .p-tieredmenu-item-content:hover .p-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.focus.color');
    }

    .p-tieredmenu-item-active > .p-tieredmenu-item-content {
        color: dt('tieredmenu.item.active.color');
        background: dt('tieredmenu.item.active.background');
    }

    .p-tieredmenu-item-active > .p-tieredmenu-item-content .p-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.active.color');
    }

    .p-tieredmenu-item-active > .p-tieredmenu-item-content .p-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.active.color');
    }

    .p-tieredmenu-separator {
        border-block-start: 1px solid dt('tieredmenu.separator.border.color');
    }

    .p-tieredmenu-overlay {
        box-shadow: dt('tieredmenu.shadow');
        will-change: transform;
    }

    .p-tieredmenu-mobile .p-tieredmenu-submenu {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .p-tieredmenu-mobile .p-tieredmenu-submenu:dir(rtl) {
        padding-inline-start: 0;
        padding-inline-end: dt('tieredmenu.submenu.mobile.indent');
    }

    .p-tieredmenu-mobile .p-tieredmenu-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-tieredmenu-mobile .p-tieredmenu-item-active > .p-tieredmenu-item-content .p-tieredmenu-submenu-icon {
        transform: rotate(-90deg);
    }
`,classes:{root:({props:e,instance:t})=>[`p-tieredmenu p-component`,{"p-tieredmenu-overlay":e.popup,"p-tieredmenu-mobile":t.queryMatches}],start:`p-tieredmenu-start`,rootList:`p-tieredmenu-root-list`,item:({instance:e,processedItem:t})=>[`p-tieredmenu-item`,{"p-tieredmenu-item-active":e.isItemActive(t),"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-tieredmenu-item-content`,itemLink:`p-tieredmenu-item-link`,itemIcon:`p-tieredmenu-item-icon`,itemLabel:`p-tieredmenu-item-label`,submenuIcon:`p-tieredmenu-submenu-icon`,submenu:`p-tieredmenu-submenu`,separator:`p-tieredmenu-separator`,end:`p-tieredmenu-end`},inlineStyles:{submenu:({instance:e,processedItem:t})=>({display:e.isItemActive(t)?`flex`:`none`})}}),B={name:`BaseTieredMenu`,extends:N,props:{popup:{type:Boolean,default:!1},model:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},breakpoint:{type:String,default:`960px`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},disabled:{type:Boolean,default:!1},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:z,provide(){return{$pcTieredMenu:this,$parentInstance:this}}},V={name:`TieredMenuSub`,hostName:`TieredMenu`,extends:N,emits:[`item-click`,`item-mouseenter`,`item-mousemove`],container:null,props:{menuId:{type:String,default:null},focusedItemId:{type:String,default:null},items:{type:Array,default:null},visible:{type:Boolean,default:!1},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:0}},methods:{getItemId(e){return`${this.menuId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?D(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getItemLabelId(e){return`${this.menuId}_${e.key}_label`},getPTOptions(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e)}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return C(e.items)},onEnter(){f(this.container,this.level)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length},getAriaPosInset(e){return e-this.items.slice(0,e).filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`)).length+1},getMenuItemProps(e,t){return{action:j({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(e,t,`itemLink`)),icon:j({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(e,t,`itemIcon`)),label:j({class:this.cx(`itemLabel`)},this.getPTOptions(e,t,`itemLabel`)),submenuicon:j({class:this.cx(`submenuIcon`)},this.getPTOptions(e,t,`submenuIcon`))}},containerRef(e){this.container=e}},components:{AngleRightIcon:R},directives:{ripple:b}},H=[`tabindex`],U=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],W=[`onClick`,`onMouseenter`,`onMousemove`],G=[`href`,`target`],K=[`id`],q=[`id`];function J(e,n,r,i,s,u){let f=M(`AngleRightIcon`),m=M(`TieredMenuSub`,!0),h=b;return O(),d(E,j({name:`p-anchored-overlay`,onEnter:u.onEnter},e.ptm(`menu.transition`)),{default:P(()=>[r.level===0||r.visible?(O(),a(`ul`,{key:0,ref:u.containerRef,tabindex:r.tabindex},[(O(!0),a(l,null,S(r.items,(i,s)=>(O(),a(l,{key:u.getItemKey(i)},[u.isItemVisible(i)&&!u.getItemProp(i,`separator`)?(O(),a(`li`,j({key:0,id:u.getItemId(i),style:u.getItemProp(i,`style`),class:[e.cx(`item`,{processedItem:i}),u.getItemProp(i,`class`)],role:`menuitem`,"aria-label":u.getItemLabel(i),"aria-disabled":u.isItemDisabled(i)||void 0,"aria-expanded":u.isItemGroup(i)?u.isItemActive(i):void 0,"aria-haspopup":u.isItemGroup(i)&&!u.getItemProp(i,`to`)?`menu`:void 0,"aria-level":r.level+1,"aria-setsize":u.getAriaSetSize(),"aria-posinset":u.getAriaPosInset(s)},{ref_for:!0},u.getPTOptions(i,s,`item`),{"data-p-active":u.isItemActive(i),"data-p-focused":u.isItemFocused(i),"data-p-disabled":u.isItemDisabled(i)}),[o(`div`,j({class:e.cx(`itemContent`),onClick:e=>u.onItemClick(e,i),onMouseenter:e=>u.onItemMouseEnter(e,i),onMousemove:e=>u.onItemMouseMove(e,i)},{ref_for:!0},u.getPTOptions(i,s,`itemContent`)),[r.templates.item?(O(),d(T(r.templates.item),{key:1,item:i.item,hasSubmenu:!!u.getItemProp(i,`items`),label:u.getItemLabel(i),props:u.getMenuItemProps(i,s)},null,8,[`item`,`hasSubmenu`,`label`,`props`])):y((O(),a(`a`,j({key:0,href:u.getItemProp(i,`url`),class:e.cx(`itemLink`),target:u.getItemProp(i,`target`),tabindex:`-1`},{ref_for:!0},u.getPTOptions(i,s,`itemLink`)),[r.templates.itemicon?(O(),d(T(r.templates.itemicon),{key:0,item:i.item,class:t(e.cx(`itemIcon`))},null,8,[`item`,`class`])):u.getItemProp(i,`icon`)?(O(),a(`span`,j({key:1,class:[e.cx(`itemIcon`),u.getItemProp(i,`icon`)]},{ref_for:!0},u.getPTOptions(i,s,`itemIcon`)),null,16)):p(``,!0),o(`span`,j({id:u.getItemLabelId(i),class:e.cx(`itemLabel`)},{ref_for:!0},u.getPTOptions(i,s,`itemLabel`)),c(u.getItemLabel(i)),17,K),u.getItemProp(i,`items`)?(O(),a(l,{key:2},[r.templates.submenuicon?(O(),d(T(r.templates.submenuicon),j({key:0,class:e.cx(`submenuIcon`),active:u.isItemActive(i)},{ref_for:!0},u.getPTOptions(i,s,`submenuIcon`)),null,16,[`class`,`active`])):(O(),d(f,j({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},u.getPTOptions(i,s,`submenuIcon`)),null,16,[`class`]))],64)):p(``,!0)],16,G)),[[h]])],16,W),u.isItemVisible(i)&&u.isItemGroup(i)?(O(),d(m,j({key:0,id:u.getItemId(i)+`_list`,class:e.cx(`submenu`),style:e.sx(`submenu`,!0,{processedItem:i}),"aria-labelledby":u.getItemLabelId(i),role:`menu`,menuId:r.menuId,focusedItemId:r.focusedItemId,items:i.items,templates:r.templates,activeItemPath:r.activeItemPath,level:r.level+1,visible:u.isItemActive(i)&&u.isItemGroup(i),pt:e.pt,unstyled:e.unstyled,onItemClick:n[0]||=t=>e.$emit(`item-click`,t),onItemMouseenter:n[1]||=t=>e.$emit(`item-mouseenter`,t),onItemMousemove:n[2]||=t=>e.$emit(`item-mousemove`,t)},{ref_for:!0},e.ptm(`submenu`)),null,16,[`id`,`class`,`style`,`aria-labelledby`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`level`,`visible`,`pt`,`unstyled`])):p(``,!0)],16,U)):p(``,!0),u.isItemVisible(i)&&u.getItemProp(i,`separator`)?(O(),a(`li`,j({key:1,id:u.getItemId(i),style:u.getItemProp(i,`style`),class:[e.cx(`separator`),u.getItemProp(i,`class`)],role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,q)):p(``,!0)],64))),128))],8,H)):p(``,!0)]),_:1},16,[`onEnter`])}var Y=v(V,[[`render`,J]]),X=e({default:()=>$}),Z={name:`TieredMenu`,extends:B,inheritAttrs:!1,emits:[`focus`,`blur`,`before-show`,`before-hide`,`hide`,`show`],outsideClickListener:null,matchMediaListener:null,scrollHandler:null,resizeListener:null,target:null,container:null,menubar:null,searchTimeout:null,searchValue:null,data(){return{focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],visible:!this.popup,submenuVisible:!1,dirty:!1,query:null,queryMatches:!1}},watch:{activeItemPath(e){this.popup||(C(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener()))}},mounted(){this.bindMatchMediaListener()},beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.container&&this.autoZIndex&&F.clear(this.container),this.target=null,this.container=null},methods:{getItemProp(e,t){return e?D(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup(e){return C(this.getItemProp(e,`items`))},isItemSeparator(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup(e){return e&&C(e.items)},toggle(e){this.visible?this.hide(e,!0):this.show(e)},show(e,t){this.popup&&(this.$emit(`before-show`),this.visible=!0,this.target=e.currentTarget,this.relatedTarget=e.relatedTarget||null),t&&i(this.menubar)},hide(e,t){this.popup&&(this.$emit(`before-hide`),this.visible=!1),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},t&&i(this.relatedTarget||this.target||this.menubar),this.dirty=!1,this.target=null},onFocus(e){this.focused=!0,this.popup||(this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:this.findFirstFocusedItemIndex(),level:0,parentKey:``}:this.focusedItemInfo),this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.dirty=!1,this.$emit(`blur`,e)},onKeyDown(e){if(this.disabled){e.preventDefault();return}let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&_(e.key)&&this.searchItems(e,e.key)}},onItemChange(e,t){let{processedItem:n,isFocus:r}=e;if(x(n))return;let{index:a,key:o,level:s,parentKey:c,items:l}=n,u=C(l),d=this.activeItemPath.filter(e=>e.parentKey!==c&&e.parentKey!==o);u&&(d.push(n),this.submenuVisible=!0),this.focusedItemInfo={index:a,level:s,parentKey:c},u&&(this.dirty=!0),r&&i(this.menubar),t===`hover`&&this.queryMatches||(this.activeItemPath=d)},onOverlayClick(e){I.emit(`overlay-click`,{originalEvent:e,target:this.target})},onItemClick(e){let{originalEvent:t,processedItem:n}=e,r=this.isProccessedItemGroup(n),a=x(n.parent);if(this.isSelected(n)){let{index:e,key:t,level:r,parentKey:o}=n;this.activeItemPath=this.activeItemPath.filter(e=>t!==e.key&&t.startsWith(e.key)),this.focusedItemInfo={index:e,level:r,parentKey:o},this.dirty=!a,i(this.menubar)}else if(r)this.onItemChange(e);else{let e=a?n:this.activeItemPath.find(e=>e.parentKey===``);this.hide(t),this.changeFocusedItemIndex(t,e?e.index:-1),i(this.menubar)}},onItemMouseEnter(e){this.dirty&&this.onItemChange(e,`hover`)},onItemMouseMove(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},onArrowDownKey(e){let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()},onArrowUpKey(e){if(e.altKey){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.popup&&this.hide(e,!0),e.preventDefault()}else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onArrowLeftKey(e){let t=this.visibleItems[this.focusedItemInfo.index],n=this.activeItemPath.find(e=>e.key===t.parentKey);x(t.parent)||(this.focusedItemInfo={index:-1,parentKey:n?n.parentKey:``},this.searchValue=``,this.onArrowDownKey(e)),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey),e.preventDefault()},onArrowRightKey(e){let t=this.visibleItems[this.focusedItemInfo.index];this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()},onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey(e){if(this.focusedItemInfo.index!==-1){let e=s(this.menubar,`li[id="${this.focusedItemId}"]`),t=e&&s(e,`[data-pc-section="itemlink"]`);if(t?t.click():e&&e.click(),!this.popup){let e=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(e)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){if(this.popup||this.focusedItemInfo.level!==0){let t=this.focusedItemInfo;this.hide(e,!1),this.focusedItemInfo={index:Number(t.parentKey.split(`_`)[0]),level:0,parentKey:``},this.popup&&i(this.target)}e.preventDefault()},onTabKey(e){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},onEnter(e){this.autoZIndex&&F.set(`menu`,e,this.baseZIndex||this.$primevue.config.zIndex.menu),A(e,{position:`absolute`,top:`0`}),this.alignOverlay(),i(this.menubar),this.scrollInView()},onAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit(`show`)},onLeave(){this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit(`hide`),this.container=null,this.dirty=!1},onAfterLeave(e){this.autoZIndex&&F.clear(e)},alignOverlay(){m(this.container,this.target),r(this.target)>r(this.container)&&(this.container.style.minWidth=r(this.target)+`px`)},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!this.popup||!this.target||this.target!==e.target&&!this.target.contains(e.target);t&&n&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new k(this.target,e=>{this.hide(e,!0)}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=e=>{u()||this.hide(e,!0)},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected(e){return this.activeItemPath.some(t=>t.key===e.key)},findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))},findLastItemIndex(){return h(this.visibleItems,e=>this.isValidItem(e))},findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(e=>this.isValidItem(e)):-1;return t>-1?t+e+1:e},findPrevItemIndex(e){let t=e>0?h(this.visibleItems.slice(0,e),e=>this.isValidItem(e)):-1;return t>-1?t:e},findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))},findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return this.focusedItemInfo.index===-1?n=this.visibleItems.findIndex(e=>this.isItemMatched(e)):(n=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)):n+this.focusedItemInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedItemInfo.index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItemIndex(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView(e=-1){let t=e===-1?this.focusedItemId:`${this.$id}_${e}`,n=s(this.menubar,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},containerRef(e){this.container=e},menubarRef(e){this.menubar=e?e.$el:void 0}},computed:{processedItems(){return this.createProcessedItems(this.model||[])},visibleItems(){let e=this.activeItemPath.find(e=>e.key===this.focusedItemInfo.parentKey);return e?e.items:this.processedItems},focusedItemId(){return this.focusedItemInfo.index===-1?null:`${this.$id}${C(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{TieredMenuSub:Y,Portal:L}},Q=[`id`];function ee(e,t,n,r,i,o){let s=M(`TieredMenuSub`),c=M(`Portal`);return O(),d(c,{appendTo:e.appendTo,disabled:!e.popup},{default:P(()=>[g(E,j({name:`p-anchored-overlay`,onEnter:o.onEnter,onAfterEnter:o.onAfterEnter,onLeave:o.onLeave,onAfterLeave:o.onAfterLeave},e.ptm(`transition`)),{default:P(()=>[i.visible?(O(),a(`div`,j({key:0,ref:o.containerRef,id:e.$id,class:e.cx(`root`),onClick:t[0]||=(...e)=>o.onOverlayClick&&o.onOverlayClick(...e)},e.ptmi(`root`)),[e.$slots.start?(O(),a(`div`,j({key:0,class:e.cx(`start`)},e.ptm(`start`)),[w(e.$slots,`start`)],16)):p(``,!0),g(s,j({ref:o.menubarRef,id:e.$id+`_list`,class:e.cx(`rootList`),tabindex:e.disabled?-1:e.tabindex,role:`menubar`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-disabled":e.disabled||void 0,"aria-orientation":`vertical`,"aria-activedescendant":i.focused?o.focusedItemId:void 0,menuId:e.$id,focusedItemId:i.focused?o.focusedItemId:void 0,items:o.processedItems,templates:e.$slots,activeItemPath:i.activeItemPath,level:0,visible:i.submenuVisible,pt:e.pt,unstyled:e.unstyled,onFocus:o.onFocus,onBlur:o.onBlur,onKeydown:o.onKeyDown,onItemClick:o.onItemClick,onItemMouseenter:o.onItemMouseEnter,onItemMousemove:o.onItemMouseMove},e.ptm(`rootList`)),null,16,[`id`,`class`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-disabled`,`aria-activedescendant`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`visible`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`]),e.$slots.end?(O(),a(`div`,j({key:1,class:e.cx(`end`)},e.ptm(`end`)),[w(e.$slots,`end`)],16)):p(``,!0)],16,Q)):p(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`,`disabled`])}var $=v(Z,[[`render`,ee]]);export{X as n,z as r,$ as t};