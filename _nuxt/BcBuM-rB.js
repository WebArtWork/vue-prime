import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Q as o,R as s,W as c,d as l,f as u,k as d,p as f,r as p,u as m,y as h}from"./C0jfPRRZ.js";import{t as g}from"./kMzrGQ2m.js";import{$ as _,I as v,It as y,Mt as b,T as x,W as S,Y as C,_t as w,dt as T,jt as E,r as D,t as O,ut as k,vt as A,x as j}from"./BEu0NvCe.js";import{t as M}from"./cO8iUN-n.js";import{t as N}from"./BDNMzG2s.js";import{i as P}from"#entry";import{t as F}from"./CRWdF_gF.js";import{t as I}from"./ChP_GCF_.js";var L=D.extend({name:`contextmenu`,style:`
    .p-contextmenu {
        background: dt('contextmenu.background');
        color: dt('contextmenu.color');
        border: 1px solid dt('contextmenu.border.color');
        border-radius: dt('contextmenu.border.radius');
        box-shadow: dt('contextmenu.shadow');
        min-width: 12.5rem;
    }

    .p-contextmenu-root-list,
    .p-contextmenu-submenu {
        margin: 0;
        padding: dt('contextmenu.list.padding');
        list-style: none;
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('contextmenu.list.gap');
    }

    .p-contextmenu-submenu {
        position: absolute;
        display: flex;
        flex-direction: column;
        min-width: 100%;
        z-index: 1;
        background: dt('contextmenu.background');
        color: dt('contextmenu.color');
        border: 1px solid dt('contextmenu.border.color');
        border-radius: dt('contextmenu.border.radius');
        box-shadow: dt('contextmenu.shadow');
    }

    .p-contextmenu-item {
        position: relative;
    }

    .p-contextmenu-item-content {
        transition:
            background dt('contextmenu.transition.duration'),
            color dt('contextmenu.transition.duration');
        border-radius: dt('contextmenu.item.border.radius');
        color: dt('contextmenu.item.color');
    }

    .p-contextmenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('contextmenu.item.padding');
        gap: dt('contextmenu.item.gap');
        user-select: none;
    }

    .p-contextmenu-item-label {
        line-height: 1;
    }

    .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.color');
    }

    .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.color');
        margin-left: auto;
        font-size: dt('contextmenu.submenu.icon.size');
        width: dt('contextmenu.submenu.icon.size');
        height: dt('contextmenu.submenu.icon.size');
    }

    .p-contextmenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-contextmenu-item.p-focus > .p-contextmenu-item-content {
        color: dt('contextmenu.item.focus.color');
        background: dt('contextmenu.item.focus.background');
    }

    .p-contextmenu-item.p-focus > .p-contextmenu-item-content .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.focus.color');
    }

    .p-contextmenu-item.p-focus > .p-contextmenu-item-content .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.focus.color');
    }

    .p-contextmenu-item:not(.p-disabled) > .p-contextmenu-item-content:hover {
        color: dt('contextmenu.item.focus.color');
        background: dt('contextmenu.item.focus.background');
    }

    .p-contextmenu-item:not(.p-disabled) > .p-contextmenu-item-content:hover .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.focus.color');
    }

    .p-contextmenu-item:not(.p-disabled) > .p-contextmenu-item-content:hover .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.focus.color');
    }

    .p-contextmenu-item-active > .p-contextmenu-item-content {
        color: dt('contextmenu.item.active.color');
        background: dt('contextmenu.item.active.background');
    }

    .p-contextmenu-item-active > .p-contextmenu-item-content .p-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.active.color');
    }

    .p-contextmenu-item-active > .p-contextmenu-item-content .p-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.active.color');
    }

    .p-contextmenu-separator {
        border-block-start: 1px solid dt('contextmenu.separator.border.color');
    }

    .p-contextmenu-mobile .p-contextmenu-submenu {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .p-contextmenu-mobile .p-contextmenu-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-contextmenu-mobile .p-contextmenu-item-active > .p-contextmenu-item-content .p-contextmenu-submenu-icon {
        transform: rotate(-90deg);
    }
`,classes:{root:({instance:e})=>[`p-contextmenu p-component`,{"p-contextmenu-mobile":e.queryMatches}],rootList:`p-contextmenu-root-list`,item:({instance:e,processedItem:t})=>[`p-contextmenu-item`,{"p-contextmenu-item-active":e.isItemActive(t),"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-contextmenu-item-content`,itemLink:`p-contextmenu-item-link`,itemIcon:`p-contextmenu-item-icon`,itemLabel:`p-contextmenu-item-label`,submenuIcon:`p-contextmenu-submenu-icon`,submenu:`p-contextmenu-submenu`,separator:`p-contextmenu-separator`}}),R={name:`BaseContextMenu`,extends:O,props:{model:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},global:{type:Boolean,default:!1},breakpoint:{type:String,default:`960px`},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:L,provide(){return{$pcContextMenu:this,$parentInstance:this}}},z={name:`ContextMenuSub`,hostName:`ContextMenu`,extends:O,emits:[`item-click`,`item-mouseenter`,`item-mousemove`],props:{items:{type:Array,default:null},menuId:{type:String,default:null},focusedItemId:{type:String,default:null},root:{type:Boolean,default:!1},visible:{type:Boolean,default:!1},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:0}},methods:{getItemId(e){return`${this.menuId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?b(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getItemLabelId(e){return`${this.menuId}_${e.key}_label`},getPTOptions(e,t,n){return this.ptm(e,{context:{item:t.item,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t),index:n}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return y(e.items)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t,isFocus:!0})},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length},getAriaPosInset(e){return e-this.items.slice(0,e).filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`)).length+1},onEnter(){T(this.$refs.container,this.level)},getMenuItemProps(e,t){return{action:d({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(`itemLink`,e,t)),icon:d({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`itemIcon`,e,t)),label:d({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,t)),submenuicon:d({class:this.cx(`submenuIcon`)},this.getPTOptions(`submenuicon`,e,t))}}},components:{AngleRightIcon:I},directives:{ripple:P}},B=[`tabindex`],V=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],H=[`onClick`,`onMouseenter`,`onMousemove`],U=[`href`,`target`],W=[`id`],G=[`id`];function K(e,h,_,v,y,b){let x=i(`AngleRightIcon`),S=i(`ContextMenuSub`,!0),C=P;return s(),l(g,d({name:`p-anchored-overlay`,onEnter:b.onEnter},e.ptm(`menu.transition`)),{default:o(()=>[_.root||_.visible?(s(),f(`ul`,d({key:0,ref:`container`,tabindex:_.tabindex},e.ptm(`rootList`)),[(s(!0),f(p,null,n(_.items,(n,i)=>(s(),f(p,{key:b.getItemKey(n)},[b.isItemVisible(n)&&!b.getItemProp(n,`separator`)?(s(),f(`li`,d({key:0,id:b.getItemId(n),style:b.getItemProp(n,`style`),class:[e.cx(`item`,{processedItem:n}),b.getItemProp(n,`class`)],role:`menuitem`,"aria-label":b.getItemLabel(n),"aria-disabled":b.isItemDisabled(n)||void 0,"aria-expanded":b.isItemGroup(n)?b.isItemActive(n):void 0,"aria-haspopup":b.isItemGroup(n)&&!b.getItemProp(n,`to`)?`menu`:void 0,"aria-level":_.level+1,"aria-setsize":b.getAriaSetSize(),"aria-posinset":b.getAriaPosInset(i)},{ref_for:!0},b.getPTOptions(`item`,n,i),{"data-p-active":b.isItemActive(n),"data-p-focused":b.isItemFocused(n),"data-p-disabled":b.isItemDisabled(n)}),[m(`div`,d({class:e.cx(`itemContent`),onClick:e=>b.onItemClick(e,n),onMouseenter:e=>b.onItemMouseEnter(e,n),onMousemove:e=>b.onItemMouseMove(e,n)},{ref_for:!0},b.getPTOptions(`itemContent`,n,i)),[_.templates.item?(s(),l(c(_.templates.item),{key:1,item:n.item,hasSubmenu:!!b.getItemProp(n,`items`),label:b.getItemLabel(n),props:b.getMenuItemProps(n,i)},null,8,[`item`,`hasSubmenu`,`label`,`props`])):t((s(),f(`a`,d({key:0,href:b.getItemProp(n,`url`),class:e.cx(`itemLink`),target:b.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},b.getPTOptions(`itemLink`,n,i)),[_.templates.itemicon?(s(),l(c(_.templates.itemicon),{key:0,item:n.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):b.getItemProp(n,`icon`)?(s(),f(`span`,d({key:1,class:[e.cx(`itemIcon`),b.getItemProp(n,`icon`)]},{ref_for:!0},b.getPTOptions(`itemIcon`,n,i)),null,16)):u(``,!0),m(`span`,d({id:b.getItemLabelId(n),class:e.cx(`itemLabel`)},{ref_for:!0},b.getPTOptions(`itemLabel`,n,i)),r(b.getItemLabel(n)),17,W),b.getItemProp(n,`items`)?(s(),f(p,{key:2},[_.templates.submenuicon?(s(),l(c(_.templates.submenuicon),{key:0,active:b.isItemActive(n),class:a(e.cx(`submenuIcon`))},null,8,[`active`,`class`])):(s(),l(x,d({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},b.getPTOptions(`submenuicon`,n,i)),null,16,[`class`]))],64)):u(``,!0)],16,U)),[[C]])],16,H),b.isItemVisible(n)&&b.isItemGroup(n)?(s(),l(S,d({key:0,id:b.getItemId(n)+`_list`,role:`menu`,class:e.cx(`submenu`),menuId:_.menuId,focusedItemId:_.focusedItemId,items:n.items,templates:_.templates,activeItemPath:_.activeItemPath,level:_.level+1,visible:b.isItemActive(n)&&b.isItemGroup(n),pt:e.pt,unstyled:e.unstyled,onItemClick:h[0]||=t=>e.$emit(`item-click`,t),onItemMouseenter:h[1]||=t=>e.$emit(`item-mouseenter`,t),onItemMousemove:h[2]||=t=>e.$emit(`item-mousemove`,t),"aria-labelledby":b.getItemLabelId(n)},{ref_for:!0},e.ptm(`submenu`)),null,16,[`id`,`class`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`level`,`visible`,`pt`,`unstyled`,`aria-labelledby`])):u(``,!0)],16,V)):u(``,!0),b.isItemVisible(n)&&b.getItemProp(n,`separator`)?(s(),f(`li`,d({key:1,id:b.getItemId(n),style:b.getItemProp(n,`style`),class:[e.cx(`separator`),b.getItemProp(n,`class`)],role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,G)):u(``,!0)],64))),128))],16,B)):u(``,!0)]),_:1},16,[`onEnter`])}var q=N(z,[[`render`,K]]),J=e({default:()=>Z}),Y={name:`ContextMenu`,extends:R,inheritAttrs:!1,emits:[`focus`,`blur`,`show`,`hide`,`before-show`,`before-hide`],target:null,outsideClickListener:null,resizeListener:null,documentContextMenuListener:null,matchMediaListener:null,pageX:null,pageY:null,container:null,list:null,data(){return{focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],visible:!1,submenuVisible:!1,query:null,queryMatches:!1}},watch:{activeItemPath(e){y(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):this.visible||(this.unbindOutsideClickListener(),this.unbindResizeListener())}},mounted(){this.bindMatchMediaListener(),this.global&&this.bindDocumentContextMenuListener()},beforeUnmount(){this.unbindResizeListener(),this.unbindOutsideClickListener(),this.unbindDocumentContextMenuListener(),this.unbindMatchMediaListener(),this.container&&this.autoZIndex&&M.clear(this.container),this.target=null,this.container=null},methods:{getItemProp(e,t){return e?b(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup(e){return y(this.getItemProp(e,`items`))},isItemSeparator(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup(e){return e&&y(e.items)},toggle(e){this.visible?this.hide():this.show(e)},show(e){this.$emit(`before-show`),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},C(this.list),this.pageX=e.pageX,this.pageY=e.pageY,this.visible?this.position():this.visible=!0,e.stopPropagation(),e.preventDefault()},hide(){this.$emit(`before-hide`),this.visible=!1,this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``}},onFocus(e){this.focused=!0,this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:-1,level:0,parentKey:``}:this.focusedItemInfo,this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.$emit(`blur`,e)},onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&w(e.key)&&this.searchItems(e,e.key)}},onItemChange(e,t){let{processedItem:n,isFocus:r}=e;if(E(n))return;let{index:i,key:a,level:o,parentKey:s,items:c}=n,l=y(c),u=this.activeItemPath.filter(e=>e.parentKey!==s&&e.parentKey!==a);l&&(u.push(n),this.submenuVisible=!0),this.focusedItemInfo={index:i,level:o,parentKey:s},r&&C(this.list),!(t===`hover`&&this.queryMatches)&&(this.activeItemPath=u)},onItemClick(e){let{processedItem:t}=e,n=this.isProccessedItemGroup(t);if(this.isSelected(t)){let{index:e,key:n,level:r,parentKey:i}=t;this.activeItemPath=this.activeItemPath.filter(e=>n!==e.key&&n.startsWith(e.key)),this.focusedItemInfo={index:e,level:r,parentKey:i},C(this.list)}else n?this.onItemChange(e):this.hide()},onItemMouseEnter(e){this.onItemChange(e,`hover`)},onItemMouseMove(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},onArrowDownKey(e){let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()},onArrowUpKey(e){if(e.altKey){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.popup&&this.hide(),e.preventDefault()}else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onArrowLeftKey(e){let t=this.visibleItems[this.focusedItemInfo.index],n=this.activeItemPath.find(e=>e.key===t.parentKey);E(t.parent)||(this.focusedItemInfo={index:-1,parentKey:n?n.parentKey:``},this.searchValue=``,this.onArrowDownKey(e)),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey),e.preventDefault()},onArrowRightKey(e){let t=this.visibleItems[this.focusedItemInfo.index];this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()},onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey(e){if(this.focusedItemInfo.index!==-1){let e=k(this.list,`li[id="${`${this.focusedItemIdx}`}"]`),t=e&&k(e,`[data-pc-section="itemlink"]`);t?t.click():e&&e.click();let n=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(n)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){this.hide(),!this.popup&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex()),e.preventDefault()},onTabKey(e){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},onEnter(e){v(e,{position:`absolute`}),this.position(),this.autoZIndex&&M.set(`menu`,e,this.baseZIndex||this.$primevue.config.zIndex.menu)},onAfterEnter(){this.bindOutsideClickListener(),this.bindResizeListener(),this.$emit(`show`),C(this.list)},onLeave(){this.$emit(`hide`),this.container=null},onAfterLeave(e){this.autoZIndex&&M.clear(e),this.unbindOutsideClickListener(),this.unbindResizeListener()},position(){let e=this.pageX+1,t=this.pageY+1,n=this.container.offsetParent?this.container.offsetWidth:x(this.container),r=this.container.offsetParent?this.container.offsetHeight:j(this.container),i=_(),a=window.scrollY||document.documentElement.scrollTop||document.body.scrollTop||0,o=window.scrollX||document.documentElement.scrollLeft||document.body.scrollLeft||0;e+n-o>i.width&&(e-=n),t+r-a>i.height&&(t-=r),e<o&&(e=o),t<a&&(t=a),this.container.style.left=e+`px`,this.container.style.top=t+`px`},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!this.visible||!(this.target&&(this.target===e.target||this.target.contains(e.target)));t&&n&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.visible&&!S()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindDocumentContextMenuListener(){this.documentContextMenuListener||(this.documentContextMenuListener=e=>{e.button===2&&this.show(e)},document.addEventListener(`contextmenu`,this.documentContextMenuListener))},unbindDocumentContextMenuListener(){this.documentContextMenuListener&&=(document.removeEventListener(`contextmenu`,this.documentContextMenuListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected(e){return this.activeItemPath.some(t=>t.key===e.key)},findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))},findLastItemIndex(){return A(this.visibleItems,e=>this.isValidItem(e))},findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(e=>this.isValidItem(e)):-1;return t>-1?t+e+1:e},findPrevItemIndex(e){let t=e>0?A(this.visibleItems.slice(0,e),e=>this.isValidItem(e)):-1;return t>-1?t:e},findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))},findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return this.focusedItemInfo.index===-1?n=this.visibleItems.findIndex(e=>this.isItemMatched(e)):(n=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)):n+this.focusedItemInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedItemInfo.index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItemIndex(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView(e=-1){let t=e===-1?this.focusedItemIdx:`${this.$id}_${e}`,n=k(this.list,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},containerRef(e){this.container=e},listRef(e){this.list=e?e.$el:void 0}},computed:{processedItems(){return this.createProcessedItems(this.model||[])},visibleItems(){let e=this.activeItemPath.find(e=>e.key===this.focusedItemInfo.parentKey);return e?e.items:this.processedItems},focusedItemIdx(){return this.focusedItemInfo.index===-1?null:`${this.$id}${y(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{ContextMenuSub:q,Portal:F}};function X(e,t,n,r,c,p){let m=i(`ContextMenuSub`),_=i(`Portal`);return s(),l(_,{appendTo:e.appendTo},{default:o(()=>[h(g,d({name:`p-anchored-overlay`,onEnter:p.onEnter,onAfterEnter:p.onAfterEnter,onLeave:p.onLeave,onAfterLeave:p.onAfterLeave},e.ptm(`transition`)),{default:o(()=>[c.visible?(s(),f(`div`,d({key:0,ref:p.containerRef,class:e.cx(`root`)},e.ptmi(`root`)),[h(m,{ref:p.listRef,id:e.$id+`_list`,class:a(e.cx(`rootList`)),role:`menubar`,root:!0,tabindex:e.tabindex,"aria-orientation":`vertical`,"aria-activedescendant":c.focused?p.focusedItemIdx:void 0,menuId:e.$id,focusedItemId:c.focused?p.focusedItemIdx:void 0,items:p.processedItems,templates:e.$slots,activeItemPath:c.activeItemPath,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,level:0,visible:c.submenuVisible,pt:e.pt,unstyled:e.unstyled,onFocus:p.onFocus,onBlur:p.onBlur,onKeydown:p.onKeyDown,onItemClick:p.onItemClick,onItemMouseenter:p.onItemMouseEnter,onItemMousemove:p.onItemMouseMove},null,8,[`id`,`class`,`tabindex`,`aria-activedescendant`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`aria-labelledby`,`aria-label`,`visible`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`])],16)):u(``,!0)]),_:1},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:1},8,[`appendTo`])}var Z=N(Y,[[`render`,X]]);export{J as n,L as r,Z as t};