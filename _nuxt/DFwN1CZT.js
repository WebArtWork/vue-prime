//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{$ as t,Ar as n,B as r,Dt as i,Gn as a,Hn as o,Ht as s,Nr as c,Rn as l,St as u,Un as d,Ut as f,Wn as p,Xt as m,Yn as h,Yt as g,_,br as v,c as y,cn as b,dr as x,fn as S,hr as C,jn as w,jt as T,ln as E,lr as D,mt as O,nr as k,pr as A,rt as j,s as M,yr as N}from"#entry";import{t as P}from"./zMEd-X4m.js";import{t as F}from"./C8I1R7C6.js";import{t as I}from"./C9TngOAc.js";var L=r.extend({name:`contextmenu`,style:`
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
`,classes:{root:({instance:e})=>[`p-contextmenu p-component`,{"p-contextmenu-mobile":e.queryMatches}],rootList:`p-contextmenu-root-list`,item:({instance:e,processedItem:t})=>[`p-contextmenu-item`,{"p-contextmenu-item-active":e.isItemActive(t),"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-contextmenu-item-content`,itemLink:`p-contextmenu-item-link`,itemIcon:`p-contextmenu-item-icon`,itemLabel:`p-contextmenu-item-label`,submenuIcon:`p-contextmenu-submenu-icon`,submenu:`p-contextmenu-submenu`,separator:`p-contextmenu-separator`}}),R={name:`BaseContextMenu`,extends:M,props:{model:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},global:{type:Boolean,default:!1},breakpoint:{type:String,default:`960px`},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:L,provide(){return{$pcContextMenu:this,$parentInstance:this}}},z={name:`ContextMenuSub`,hostName:`ContextMenu`,extends:M,emits:[`item-click`,`item-mouseenter`,`item-mousemove`],props:{items:{type:Array,default:null},menuId:{type:String,default:null},focusedItemId:{type:String,default:null},root:{type:Boolean,default:!1},visible:{type:Boolean,default:!1},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:0}},methods:{getItemId(e){return`${this.menuId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?E(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getItemLabelId(e){return`${this.menuId}_${e.key}_label`},getPTOptions(e,t,n){return this.ptm(e,{context:{item:t.item,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t),index:n}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return S(e.items)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t,isFocus:!0})},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length},getAriaPosInset(e){return e-this.items.slice(0,e).filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`)).length+1},onEnter(){f(this.$refs.container,this.level)},getMenuItemProps(e,t){return{action:k({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(`itemLink`,e,t)),icon:k({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`itemIcon`,e,t)),label:k({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,t)),submenuicon:k({class:this.cx(`submenuIcon`)},this.getPTOptions(`submenuicon`,e,t))}}},components:{AngleRightIcon:I},directives:{ripple:y}},B=[`tabindex`],V=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],H=[`onClick`,`onMouseenter`,`onMousemove`],U=[`href`,`target`],W=[`id`],G=[`id`];function K(e,t,r,i,s,u){let f=A(`AngleRightIcon`),m=A(`ContextMenuSub`,!0),h=y;return D(),d(w,k({name:`p-anchored-overlay`,onEnter:u.onEnter},e.ptm(`menu.transition`)),{default:N(()=>[r.root||r.visible?(D(),a(`ul`,k({key:0,ref:`container`,tabindex:r.tabindex},e.ptm(`rootList`)),[(D(!0),a(l,null,x(r.items,(i,s)=>(D(),a(l,{key:u.getItemKey(i)},[u.isItemVisible(i)&&!u.getItemProp(i,`separator`)?(D(),a(`li`,k({key:0,id:u.getItemId(i),style:u.getItemProp(i,`style`),class:[e.cx(`item`,{processedItem:i}),u.getItemProp(i,`class`)],role:`menuitem`,"aria-label":u.getItemLabel(i),"aria-disabled":u.isItemDisabled(i)||void 0,"aria-expanded":u.isItemGroup(i)?u.isItemActive(i):void 0,"aria-haspopup":u.isItemGroup(i)&&!u.getItemProp(i,`to`)?`menu`:void 0,"aria-level":r.level+1,"aria-setsize":u.getAriaSetSize(),"aria-posinset":u.getAriaPosInset(s)},{ref_for:!0},u.getPTOptions(`item`,i,s),{"data-p-active":u.isItemActive(i),"data-p-focused":u.isItemFocused(i),"data-p-disabled":u.isItemDisabled(i)}),[o(`div`,k({class:e.cx(`itemContent`),onClick:e=>u.onItemClick(e,i),onMouseenter:e=>u.onItemMouseEnter(e,i),onMousemove:e=>u.onItemMouseMove(e,i)},{ref_for:!0},u.getPTOptions(`itemContent`,i,s)),[r.templates.item?(D(),d(C(r.templates.item),{key:1,item:i.item,hasSubmenu:!!u.getItemProp(i,`items`),label:u.getItemLabel(i),props:u.getMenuItemProps(i,s)},null,8,[`item`,`hasSubmenu`,`label`,`props`])):v((D(),a(`a`,k({key:0,href:u.getItemProp(i,`url`),class:e.cx(`itemLink`),target:u.getItemProp(i,`target`),tabindex:`-1`},{ref_for:!0},u.getPTOptions(`itemLink`,i,s)),[r.templates.itemicon?(D(),d(C(r.templates.itemicon),{key:0,item:i.item,class:n(e.cx(`itemIcon`))},null,8,[`item`,`class`])):u.getItemProp(i,`icon`)?(D(),a(`span`,k({key:1,class:[e.cx(`itemIcon`),u.getItemProp(i,`icon`)]},{ref_for:!0},u.getPTOptions(`itemIcon`,i,s)),null,16)):p(``,!0),o(`span`,k({id:u.getItemLabelId(i),class:e.cx(`itemLabel`)},{ref_for:!0},u.getPTOptions(`itemLabel`,i,s)),c(u.getItemLabel(i)),17,W),u.getItemProp(i,`items`)?(D(),a(l,{key:2},[r.templates.submenuicon?(D(),d(C(r.templates.submenuicon),{key:0,active:u.isItemActive(i),class:n(e.cx(`submenuIcon`))},null,8,[`active`,`class`])):(D(),d(f,k({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},u.getPTOptions(`submenuicon`,i,s)),null,16,[`class`]))],64)):p(``,!0)],16,U)),[[h]])],16,H),u.isItemVisible(i)&&u.isItemGroup(i)?(D(),d(m,k({key:0,id:u.getItemId(i)+`_list`,role:`menu`,class:e.cx(`submenu`),menuId:r.menuId,focusedItemId:r.focusedItemId,items:i.items,templates:r.templates,activeItemPath:r.activeItemPath,level:r.level+1,visible:u.isItemActive(i)&&u.isItemGroup(i),pt:e.pt,unstyled:e.unstyled,onItemClick:t[0]||=t=>e.$emit(`item-click`,t),onItemMouseenter:t[1]||=t=>e.$emit(`item-mouseenter`,t),onItemMousemove:t[2]||=t=>e.$emit(`item-mousemove`,t),"aria-labelledby":u.getItemLabelId(i)},{ref_for:!0},e.ptm(`submenu`)),null,16,[`id`,`class`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`level`,`visible`,`pt`,`unstyled`,`aria-labelledby`])):p(``,!0)],16,V)):p(``,!0),u.isItemVisible(i)&&u.getItemProp(i,`separator`)?(D(),a(`li`,k({key:1,id:u.getItemId(i),style:u.getItemProp(i,`style`),class:[e.cx(`separator`),u.getItemProp(i,`class`)],role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,G)):p(``,!0)],64))),128))],16,B)):p(``,!0)]),_:1},16,[`onEnter`])}var q=_(z,[[`render`,K]]),J=e({default:()=>Z}),Y={name:`ContextMenu`,extends:R,inheritAttrs:!1,emits:[`focus`,`blur`,`show`,`hide`,`before-show`,`before-hide`],target:null,outsideClickListener:null,resizeListener:null,documentContextMenuListener:null,matchMediaListener:null,pageX:null,pageY:null,container:null,list:null,data(){return{focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],visible:!1,submenuVisible:!1,query:null,queryMatches:!1}},watch:{activeItemPath(e){S(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):this.visible||(this.unbindOutsideClickListener(),this.unbindResizeListener())}},mounted(){this.bindMatchMediaListener(),this.global&&this.bindDocumentContextMenuListener()},beforeUnmount(){this.unbindResizeListener(),this.unbindOutsideClickListener(),this.unbindDocumentContextMenuListener(),this.unbindMatchMediaListener(),this.container&&this.autoZIndex&&P.clear(this.container),this.target=null,this.container=null},methods:{getItemProp(e,t){return e?E(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup(e){return S(this.getItemProp(e,`items`))},isItemSeparator(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup(e){return e&&S(e.items)},toggle(e){this.visible?this.hide():this.show(e)},show(e){this.$emit(`before-show`),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},i(this.list),this.pageX=e.pageX,this.pageY=e.pageY,this.visible?this.position():this.visible=!0,e.stopPropagation(),e.preventDefault()},hide(){this.$emit(`before-hide`),this.visible=!1,this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``}},onFocus(e){this.focused=!0,this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:-1,level:0,parentKey:``}:this.focusedItemInfo,this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.$emit(`blur`,e)},onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&g(e.key)&&this.searchItems(e,e.key)}},onItemChange(e,t){let{processedItem:n,isFocus:r}=e;if(b(n))return;let{index:a,key:o,level:s,parentKey:c,items:l}=n,u=S(l),d=this.activeItemPath.filter(e=>e.parentKey!==c&&e.parentKey!==o);u&&(d.push(n),this.submenuVisible=!0),this.focusedItemInfo={index:a,level:s,parentKey:c},r&&i(this.list),t===`hover`&&this.queryMatches||(this.activeItemPath=d)},onItemClick(e){let{processedItem:t}=e,n=this.isProccessedItemGroup(t);if(this.isSelected(t)){let{index:e,key:n,level:r,parentKey:a}=t;this.activeItemPath=this.activeItemPath.filter(e=>n!==e.key&&n.startsWith(e.key)),this.focusedItemInfo={index:e,level:r,parentKey:a},i(this.list)}else n?this.onItemChange(e):this.hide()},onItemMouseEnter(e){this.onItemChange(e,`hover`)},onItemMouseMove(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},onArrowDownKey(e){let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()},onArrowUpKey(e){if(e.altKey){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.popup&&this.hide(),e.preventDefault()}else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onArrowLeftKey(e){let t=this.visibleItems[this.focusedItemInfo.index],n=this.activeItemPath.find(e=>e.key===t.parentKey);b(t.parent)||(this.focusedItemInfo={index:-1,parentKey:n?n.parentKey:``},this.searchValue=``,this.onArrowDownKey(e)),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey),e.preventDefault()},onArrowRightKey(e){let t=this.visibleItems[this.focusedItemInfo.index];this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()},onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey(e){if(this.focusedItemInfo.index!==-1){let e=s(this.list,`li[id="${this.focusedItemIdx}"]`),t=e&&s(e,`[data-pc-section="itemlink"]`);t?t.click():e&&e.click();let n=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(n)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){this.hide(),!this.popup&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex()),e.preventDefault()},onTabKey(e){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},onEnter(e){O(e,{position:`absolute`}),this.position(),this.autoZIndex&&P.set(`menu`,e,this.baseZIndex||this.$primevue.config.zIndex.menu)},onAfterEnter(){this.bindOutsideClickListener(),this.bindResizeListener(),this.$emit(`show`),i(this.list)},onLeave(){this.$emit(`hide`),this.container=null},onAfterLeave(e){this.autoZIndex&&P.clear(e),this.unbindOutsideClickListener(),this.unbindResizeListener()},position(){let e=this.pageX+1,n=this.pageY+1,r=this.container.offsetParent?this.container.offsetWidth:j(this.container),i=this.container.offsetParent?this.container.offsetHeight:t(this.container),a=T(),o=window.scrollY||document.documentElement.scrollTop||document.body.scrollTop||0,s=window.scrollX||document.documentElement.scrollLeft||document.body.scrollLeft||0;e+r-s>a.width&&(e-=r),n+i-o>a.height&&(n-=i),e<s&&(e=s),n<o&&(n=o),this.container.style.left=e+`px`,this.container.style.top=n+`px`},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!this.visible||!this.target||this.target!==e.target&&!this.target.contains(e.target);t&&n&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.visible&&!u()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindDocumentContextMenuListener(){this.documentContextMenuListener||(this.documentContextMenuListener=e=>{e.button===2&&this.show(e)},document.addEventListener(`contextmenu`,this.documentContextMenuListener))},unbindDocumentContextMenuListener(){this.documentContextMenuListener&&=(document.removeEventListener(`contextmenu`,this.documentContextMenuListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected(e){return this.activeItemPath.some(t=>t.key===e.key)},findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))},findLastItemIndex(){return m(this.visibleItems,e=>this.isValidItem(e))},findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(e=>this.isValidItem(e)):-1;return t>-1?t+e+1:e},findPrevItemIndex(e){let t=e>0?m(this.visibleItems.slice(0,e),e=>this.isValidItem(e)):-1;return t>-1?t:e},findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))},findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return this.focusedItemInfo.index===-1?n=this.visibleItems.findIndex(e=>this.isItemMatched(e)):(n=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)):n+this.focusedItemInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedItemInfo.index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItemIndex(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView(e=-1){let t=e===-1?this.focusedItemIdx:`${this.$id}_${e}`,n=s(this.list,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},containerRef(e){this.container=e},listRef(e){this.list=e?e.$el:void 0}},computed:{processedItems(){return this.createProcessedItems(this.model||[])},visibleItems(){let e=this.activeItemPath.find(e=>e.key===this.focusedItemInfo.parentKey);return e?e.items:this.processedItems},focusedItemIdx(){return this.focusedItemInfo.index===-1?null:`${this.$id}${S(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{ContextMenuSub:q,Portal:F}};function X(e,t,r,i,o,s){let c=A(`ContextMenuSub`),l=A(`Portal`);return D(),d(l,{appendTo:e.appendTo},{default:N(()=>[h(w,k({name:`p-anchored-overlay`,onEnter:s.onEnter,onAfterEnter:s.onAfterEnter,onLeave:s.onLeave,onAfterLeave:s.onAfterLeave},e.ptm(`transition`)),{default:N(()=>[o.visible?(D(),a(`div`,k({key:0,ref:s.containerRef,class:e.cx(`root`)},e.ptmi(`root`)),[h(c,{ref:s.listRef,id:e.$id+`_list`,class:n(e.cx(`rootList`)),role:`menubar`,root:!0,tabindex:e.tabindex,"aria-orientation":`vertical`,"aria-activedescendant":o.focused?s.focusedItemIdx:void 0,menuId:e.$id,focusedItemId:o.focused?s.focusedItemIdx:void 0,items:s.processedItems,templates:e.$slots,activeItemPath:o.activeItemPath,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,level:0,visible:o.submenuVisible,pt:e.pt,unstyled:e.unstyled,onFocus:s.onFocus,onBlur:s.onBlur,onKeydown:s.onKeyDown,onItemClick:s.onItemClick,onItemMouseenter:s.onItemMouseEnter,onItemMousemove:s.onItemMouseMove},null,8,[`id`,`class`,`tabindex`,`aria-activedescendant`,`menuId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`aria-labelledby`,`aria-label`,`visible`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`])],16)):p(``,!0)]),_:1},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:1},8,[`appendTo`])}var Z=_(Y,[[`render`,X]]);export{J as n,L as r,Z as t};