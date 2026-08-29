import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Q as o,R as s,V as c,W as l,d as u,f as d,k as f,p,r as m,u as h,y as g}from"./C0jfPRRZ.js";import{t as _}from"./kMzrGQ2m.js";import{I as ee,It as v,Mt as y,W as b,Y as x,_t as S,ct as C,dt as w,jt as T,r as E,t as D,ut as O,v as k,vt as A}from"./BEu0NvCe.js";import{t as j}from"./cO8iUN-n.js";import{t as M}from"./BDNMzG2s.js";import{t as N}from"./CzBJl0gT.js";import{i as P}from"#entry";import{t as F}from"./DS1UU9PA.js";import{t as I}from"./CRWdF_gF.js";import{t as L}from"./ChP_GCF_.js";var R=E.extend({name:`tieredmenu`,style:`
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
`,classes:{root:({props:e,instance:t})=>[`p-tieredmenu p-component`,{"p-tieredmenu-overlay":e.popup,"p-tieredmenu-mobile":t.queryMatches}],start:`p-tieredmenu-start`,rootList:`p-tieredmenu-root-list`,item:({instance:e,processedItem:t})=>[`p-tieredmenu-item`,{"p-tieredmenu-item-active":e.isItemActive(t),"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-tieredmenu-item-content`,itemLink:`p-tieredmenu-item-link`,itemIcon:`p-tieredmenu-item-icon`,itemLabel:`p-tieredmenu-item-label`,submenuIcon:`p-tieredmenu-submenu-icon`,submenu:`p-tieredmenu-submenu`,separator:`p-tieredmenu-separator`,end:`p-tieredmenu-end`},inlineStyles:{submenu:({instance:e,processedItem:t})=>({display:e.isItemActive(t)?`flex`:`none`})}}),z={name:`BaseTieredMenu`,extends:D,props:{popup:{type:Boolean,default:!1},model:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},breakpoint:{type:String,default:`960px`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},disabled:{type:Boolean,default:!1},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:R,provide(){return{$pcTieredMenu:this,$parentInstance:this}}},B={name:`TieredMenuSub`,hostName:`TieredMenu`,extends:D,emits:[`item-click`,`item-mouseenter`,`item-mousemove`],container:null,props:{menuId:{type:String,default:null},focusedItemId:{type:String,default:null},items:{type:Array,default:null},visible:{type:Boolean,default:!1},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:0}},methods:{getItemId(e){return`${this.menuId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?y(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getItemLabelId(e){return`${this.menuId}_${e.key}_label`},getPTOptions(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e)}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return v(e.items)},onEnter(){w(this.container,this.level)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length},getAriaPosInset(e){return e-this.items.slice(0,e).filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`)).length+1},getMenuItemProps(e,t){return{action:f({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(e,t,`itemLink`)),icon:f({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(e,t,`itemIcon`)),label:f({class:this.cx(`itemLabel`)},this.getPTOptions(e,t,`itemLabel`)),submenuicon:f({class:this.cx(`submenuIcon`)},this.getPTOptions(e,t,`submenuIcon`))}},containerRef(e){this.container=e}},components:{AngleRightIcon:L},directives:{ripple:P}},V=[`tabindex`],H=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],U=[`onClick`,`onMouseenter`,`onMousemove`],W=[`href`,`target`],G=[`id`],K=[`id`];function q(e,c,g,ee,v,y){let b=i(`AngleRightIcon`),x=i(`TieredMenuSub`,!0),S=P;return s(),u(_,f({name:`p-anchored-overlay`,onEnter:y.onEnter},e.ptm(`menu.transition`)),{default:o(()=>[g.level===0||g.visible?(s(),p(`ul`,{key:0,ref:y.containerRef,tabindex:g.tabindex},[(s(!0),p(m,null,n(g.items,(n,i)=>(s(),p(m,{key:y.getItemKey(n)},[y.isItemVisible(n)&&!y.getItemProp(n,`separator`)?(s(),p(`li`,f({key:0,id:y.getItemId(n),style:y.getItemProp(n,`style`),class:[e.cx(`item`,{processedItem:n}),y.getItemProp(n,`class`)],role:`menuitem`,"aria-label":y.getItemLabel(n),"aria-disabled":y.isItemDisabled(n)||void 0,"aria-expanded":y.isItemGroup(n)?y.isItemActive(n):void 0,"aria-haspopup":y.isItemGroup(n)&&!y.getItemProp(n,`to`)?`menu`:void 0,"aria-level":g.level+1,"aria-setsize":y.getAriaSetSize(),"aria-posinset":y.getAriaPosInset(i)},{ref_for:!0},y.getPTOptions(n,i,`item`),{"data-p-active":y.isItemActive(n),"data-p-focused":y.isItemFocused(n),"data-p-disabled":y.isItemDisabled(n)}),[h(`div`,f({class:e.cx(`itemContent`),onClick:e=>y.onItemClick(e,n),onMouseenter:e=>y.onItemMouseEnter(e,n),onMousemove:e=>y.onItemMouseMove(e,n)},{ref_for:!0},y.getPTOptions(n,i,`itemContent`)),[g.templates.item?(s(),u(l(g.templates.item),{key:1,item:n.item,hasSubmenu:!!y.getItemProp(n,`items`),label:y.getItemLabel(n),props:y.getMenuItemProps(n,i)},null,8,[`item`,`hasSubmenu`,`label`,`props`])):t((s(),p(`a`,f({key:0,href:y.getItemProp(n,`url`),class:e.cx(`itemLink`),target:y.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},y.getPTOptions(n,i,`itemLink`)),[g.templates.itemicon?(s(),u(l(g.templates.itemicon),{key:0,item:n.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):y.getItemProp(n,`icon`)?(s(),p(`span`,f({key:1,class:[e.cx(`itemIcon`),y.getItemProp(n,`icon`)]},{ref_for:!0},y.getPTOptions(n,i,`itemIcon`)),null,16)):d(``,!0),h(`span`,f({id:y.getItemLabelId(n),class:e.cx(`itemLabel`)},{ref_for:!0},y.getPTOptions(n,i,`itemLabel`)),r(y.getItemLabel(n)),17,G),y.getItemProp(n,`items`)?(s(),p(m,{key:2},[g.templates.submenuicon?(s(),u(l(g.templates.submenuicon),f({key:0,class:e.cx(`submenuIcon`),active:y.isItemActive(n)},{ref_for:!0},y.getPTOptions(n,i,`submenuIcon`)),null,16,[`class`,`active`])):(s(),u(b,f({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},y.getPTOptions(n,i,`submenuIcon`)),null,16,[`class`]))],64)):d(``,!0)],16,W)),[[S]])],16,U),y.isItemVisible(n)&&y.isItemGroup(n)?(s(),u(x,f({key:0,id:y.getItemId(n)+`_list`,class:e.cx(`submenu`),style:e.sx(`submenu`,!0,{processedItem:n}),"aria-labelledby":y.getItemLabelId(n),role:`menu`,menuId:g.menuId,focusedItemId:g.focusedItemId,items:n.items,templates:g.templates,activeItemPath:g.activeItemPath,level:g.level+1,visible:y.isItemActive(n)&&y.isItemGroup(n),pt:e.pt,unstyled:e.unstyled,onItemClick:c[0]||=t=>e.$emit(`item-click`,t),onItemMouseenter:c[1]||=t=>e.$emit(`item-mouseenter`,t),onItemMousemove:c[2]||=t=>e.$emit(`item-mousemove`,t)},{ref_for:!0},e.ptm(`submenu`)),null,16,[`id`,`class`,`style`,`aria-labelledby`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`level`,`visible`,`pt`,`unstyled`])):d(``,!0)],16,H)):d(``,!0),y.isItemVisible(n)&&y.getItemProp(n,`separator`)?(s(),p(`li`,f({key:1,id:y.getItemId(n),style:y.getItemProp(n,`style`),class:[e.cx(`separator`),y.getItemProp(n,`class`)],role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,K)):d(``,!0)],64))),128))],8,V)):d(``,!0)]),_:1},16,[`onEnter`])}var J=M(B,[[`render`,q]]),Y=e({default:()=>$}),X={name:`TieredMenu`,extends:z,inheritAttrs:!1,emits:[`focus`,`blur`,`before-show`,`before-hide`,`hide`,`show`],outsideClickListener:null,matchMediaListener:null,scrollHandler:null,resizeListener:null,target:null,container:null,menubar:null,searchTimeout:null,searchValue:null,data(){return{focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],visible:!this.popup,submenuVisible:!1,dirty:!1,query:null,queryMatches:!1}},watch:{activeItemPath(e){this.popup||(v(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener()))}},mounted(){this.bindMatchMediaListener()},beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.container&&this.autoZIndex&&j.clear(this.container),this.target=null,this.container=null},methods:{getItemProp(e,t){return e?y(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup(e){return v(this.getItemProp(e,`items`))},isItemSeparator(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup(e){return e&&v(e.items)},toggle(e){this.visible?this.hide(e,!0):this.show(e)},show(e,t){this.popup&&(this.$emit(`before-show`),this.visible=!0,this.target=e.currentTarget,this.relatedTarget=e.relatedTarget||null),t&&x(this.menubar)},hide(e,t){this.popup&&(this.$emit(`before-hide`),this.visible=!1),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},t&&x(this.relatedTarget||this.target||this.menubar),this.dirty=!1,this.target=null},onFocus(e){this.focused=!0,this.popup||(this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:this.findFirstFocusedItemIndex(),level:0,parentKey:``}:this.focusedItemInfo),this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.dirty=!1,this.$emit(`blur`,e)},onKeyDown(e){if(this.disabled){e.preventDefault();return}let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&S(e.key)&&this.searchItems(e,e.key)}},onItemChange(e,t){let{processedItem:n,isFocus:r}=e;if(T(n))return;let{index:i,key:a,level:o,parentKey:s,items:c}=n,l=v(c),u=this.activeItemPath.filter(e=>e.parentKey!==s&&e.parentKey!==a);l&&(u.push(n),this.submenuVisible=!0),this.focusedItemInfo={index:i,level:o,parentKey:s},l&&(this.dirty=!0),r&&x(this.menubar),!(t===`hover`&&this.queryMatches)&&(this.activeItemPath=u)},onOverlayClick(e){F.emit(`overlay-click`,{originalEvent:e,target:this.target})},onItemClick(e){let{originalEvent:t,processedItem:n}=e,r=this.isProccessedItemGroup(n),i=T(n.parent);if(this.isSelected(n)){let{index:e,key:t,level:r,parentKey:a}=n;this.activeItemPath=this.activeItemPath.filter(e=>t!==e.key&&t.startsWith(e.key)),this.focusedItemInfo={index:e,level:r,parentKey:a},this.dirty=!i,x(this.menubar)}else if(r)this.onItemChange(e);else{let e=i?n:this.activeItemPath.find(e=>e.parentKey===``);this.hide(t),this.changeFocusedItemIndex(t,e?e.index:-1),x(this.menubar)}},onItemMouseEnter(e){this.dirty&&this.onItemChange(e,`hover`)},onItemMouseMove(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},onArrowDownKey(e){let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()},onArrowUpKey(e){if(e.altKey){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.popup&&this.hide(e,!0),e.preventDefault()}else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onArrowLeftKey(e){let t=this.visibleItems[this.focusedItemInfo.index],n=this.activeItemPath.find(e=>e.key===t.parentKey);T(t.parent)||(this.focusedItemInfo={index:-1,parentKey:n?n.parentKey:``},this.searchValue=``,this.onArrowDownKey(e)),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey),e.preventDefault()},onArrowRightKey(e){let t=this.visibleItems[this.focusedItemInfo.index];this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()},onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey(e){if(this.focusedItemInfo.index!==-1){let e=O(this.menubar,`li[id="${`${this.focusedItemId}`}"]`),t=e&&O(e,`[data-pc-section="itemlink"]`);if(t?t.click():e&&e.click(),!this.popup){let e=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(e)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){if(this.popup||this.focusedItemInfo.level!==0){let t=this.focusedItemInfo;this.hide(e,!1),this.focusedItemInfo={index:Number(t.parentKey.split(`_`)[0]),level:0,parentKey:``},this.popup&&x(this.target)}e.preventDefault()},onTabKey(e){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},onEnter(e){this.autoZIndex&&j.set(`menu`,e,this.baseZIndex||this.$primevue.config.zIndex.menu),ee(e,{position:`absolute`,top:`0`}),this.alignOverlay(),x(this.menubar),this.scrollInView()},onAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit(`show`)},onLeave(){this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit(`hide`),this.container=null,this.dirty=!1},onAfterLeave(e){this.autoZIndex&&j.clear(e)},alignOverlay(){k(this.container,this.target),C(this.target)>C(this.container)&&(this.container.style.minWidth=C(this.target)+`px`)},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!this.popup||!(this.target&&(this.target===e.target||this.target.contains(e.target)));t&&n&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new N(this.target,e=>{this.hide(e,!0)}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=e=>{b()||this.hide(e,!0)},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected(e){return this.activeItemPath.some(t=>t.key===e.key)},findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))},findLastItemIndex(){return A(this.visibleItems,e=>this.isValidItem(e))},findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(e=>this.isValidItem(e)):-1;return t>-1?t+e+1:e},findPrevItemIndex(e){let t=e>0?A(this.visibleItems.slice(0,e),e=>this.isValidItem(e)):-1;return t>-1?t:e},findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))},findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return this.focusedItemInfo.index===-1?n=this.visibleItems.findIndex(e=>this.isItemMatched(e)):(n=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)):n+this.focusedItemInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedItemInfo.index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItemIndex(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView(e=-1){let t=e===-1?this.focusedItemId:`${this.$id}_${e}`,n=O(this.menubar,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},containerRef(e){this.container=e},menubarRef(e){this.menubar=e?e.$el:void 0}},computed:{processedItems(){return this.createProcessedItems(this.model||[])},visibleItems(){let e=this.activeItemPath.find(e=>e.key===this.focusedItemInfo.parentKey);return e?e.items:this.processedItems},focusedItemId(){return this.focusedItemInfo.index===-1?null:`${this.$id}${v(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{TieredMenuSub:J,Portal:I}},Z=[`id`];function Q(e,t,n,r,a,l){let m=i(`TieredMenuSub`),h=i(`Portal`);return s(),u(h,{appendTo:e.appendTo,disabled:!e.popup},{default:o(()=>[g(_,f({name:`p-anchored-overlay`,onEnter:l.onEnter,onAfterEnter:l.onAfterEnter,onLeave:l.onLeave,onAfterLeave:l.onAfterLeave},e.ptm(`transition`)),{default:o(()=>[a.visible?(s(),p(`div`,f({key:0,ref:l.containerRef,id:e.$id,class:e.cx(`root`),onClick:t[0]||=(...e)=>l.onOverlayClick&&l.onOverlayClick(...e)},e.ptmi(`root`)),[e.$slots.start?(s(),p(`div`,f({key:0,class:e.cx(`start`)},e.ptm(`start`)),[c(e.$slots,`start`)],16)):d(``,!0),g(m,f({ref:l.menubarRef,id:e.$id+`_list`,class:e.cx(`rootList`),tabindex:e.disabled?-1:e.tabindex,role:`menubar`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-disabled":e.disabled||void 0,"aria-orientation":`vertical`,"aria-activedescendant":a.focused?l.focusedItemId:void 0,menuId:e.$id,focusedItemId:a.focused?l.focusedItemId:void 0,items:l.processedItems,templates:e.$slots,activeItemPath:a.activeItemPath,level:0,visible:a.submenuVisible,pt:e.pt,unstyled:e.unstyled,onFocus:l.onFocus,onBlur:l.onBlur,onKeydown:l.onKeyDown,onItemClick:l.onItemClick,onItemMouseenter:l.onItemMouseEnter,onItemMousemove:l.onItemMouseMove},e.ptm(`rootList`)),null,16,[`id`,`class`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-disabled`,`aria-activedescendant`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`visible`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`]),e.$slots.end?(s(),p(`div`,f({key:1,class:e.cx(`end`)},e.ptm(`end`)),[c(e.$slots,`end`)],16)):d(``,!0)],16,Z)):d(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`,`disabled`])}var $=M(X,[[`render`,Q]]);export{Y as n,R as r,$ as t};