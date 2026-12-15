//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Dt as r,Gn as i,Hn as a,Ht as o,Mr as s,Nr as c,Qn as l,Rn as u,St as d,Un as f,Wn as p,Xt as m,Yn as h,Yt as g,_,br as v,c as y,cn as b,dr as x,fn as S,fr as C,hr as w,jr as T,ln as E,lr as D,nr as O,pr as k,s as A}from"#entry";import{t as j}from"./zMEd-X4m.js";import{t as M}from"./BQYmgjIJ.js";import{t as N}from"./DjKnusoK.js";import{t as P}from"./C9TngOAc.js";var F=n.extend({name:`menubar`,style:`
    .p-menubar {
        display: flex;
        align-items: center;
        background: dt('menubar.background');
        border: 1px solid dt('menubar.border.color');
        border-radius: dt('menubar.border.radius');
        color: dt('menubar.color');
        padding: dt('menubar.padding');
        gap: dt('menubar.gap');
    }

    .p-menubar-start,
    .p-megamenu-end {
        display: flex;
        align-items: center;
    }

    .p-menubar-root-list,
    .p-menubar-submenu {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
    }

    .p-menubar-root-list {
        align-items: center;
        flex-wrap: wrap;
        gap: dt('menubar.gap');
    }

    .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content {
        border-radius: dt('menubar.base.item.border.radius');
    }

    .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content > .p-menubar-item-link {
        padding: dt('menubar.base.item.padding');
    }

    .p-menubar-item-content {
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration');
        border-radius: dt('menubar.item.border.radius');
        color: dt('menubar.item.color');
    }

    .p-menubar-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('menubar.item.padding');
        gap: dt('menubar.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-menubar-item-label {
        line-height: 1;
    }

    .p-menubar-item-icon {
        color: dt('menubar.item.icon.color');
    }

    .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.color');
        margin-left: auto;
        font-size: dt('menubar.submenu.icon.size');
        width: dt('menubar.submenu.icon.size');
        height: dt('menubar.submenu.icon.size');
    }

    .p-menubar-submenu .p-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-item.p-focus > .p-menubar-item-content {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .p-menubar-item.p-focus > .p-menubar-item-content .p-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .p-menubar-item.p-focus > .p-menubar-item-content .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover .p-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .p-menubar-item:not(.p-disabled) > .p-menubar-item-content:hover .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .p-menubar-item-active > .p-menubar-item-content {
        color: dt('menubar.item.active.color');
        background: dt('menubar.item.active.background');
    }

    .p-menubar-item-active > .p-menubar-item-content .p-menubar-item-icon {
        color: dt('menubar.item.icon.active.color');
    }

    .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.active.color');
    }

    .p-menubar-submenu {
        display: none;
        position: absolute;
        min-width: 12.5rem;
        z-index: 1;
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        border-radius: dt('menubar.submenu.border.radius');
        box-shadow: dt('menubar.submenu.shadow');
        color: dt('menubar.submenu.color');
        flex-direction: column;
        padding: dt('menubar.submenu.padding');
        gap: dt('menubar.submenu.gap');
    }

    .p-menubar-submenu .p-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .p-menubar-submenu .p-menubar-item {
        position: relative;
    }

    .p-menubar-submenu > .p-menubar-item-active > .p-menubar-submenu {
        display: block;
        left: 100%;
        top: 0;
    }

    .p-menubar-end {
        margin-left: auto;
        align-self: center;
    }

    .p-menubar-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('menubar.mobile.button.size');
        height: dt('menubar.mobile.button.size');
        position: relative;
        color: dt('menubar.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('menubar.mobile.button.border.radius');
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration'),
            outline-color dt('menubar.transition.duration');
        outline-color: transparent;
    }

    .p-menubar-button:hover {
        color: dt('menubar.mobile.button.hover.color');
        background: dt('menubar.mobile.button.hover.background');
    }

    .p-menubar-button:focus-visible {
        box-shadow: dt('menubar.mobile.button.focus.ring.shadow');
        outline: dt('menubar.mobile.button.focus.ring.width') dt('menubar.mobile.button.focus.ring.style') dt('menubar.mobile.button.focus.ring.color');
        outline-offset: dt('menubar.mobile.button.focus.ring.offset');
    }

    .p-menubar-mobile {
        position: relative;
    }

    .p-menubar-mobile .p-menubar-button {
        display: flex;
    }

    .p-menubar-mobile .p-menubar-root-list {
        position: absolute;
        display: none;
        width: 100%;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        padding: dt('menubar.submenu.padding');
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        box-shadow: dt('menubar.submenu.shadow');
        border-radius: dt('menubar.submenu.border.radius');
        gap: dt('menubar.submenu.gap');
    }

    .p-menubar-mobile .p-menubar-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content > .p-menubar-item-link {
        padding: dt('menubar.item.padding');
    }

    .p-menubar-mobile-active .p-menubar-root-list {
        display: flex;
    }

    .p-menubar-mobile .p-menubar-root-list .p-menubar-item {
        width: 100%;
        position: static;
    }

    .p-menubar-mobile .p-menubar-root-list .p-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content .p-menubar-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item > .p-menubar-item-content .p-menubar-submenu-icon:dir(rtl),
    .p-menubar-mobile .p-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-menubar-mobile .p-menubar-root-list > .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        transform: rotate(-180deg);
    }

    .p-menubar-mobile .p-menubar-submenu .p-menubar-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-menubar-mobile .p-menubar-item-active > .p-menubar-item-content .p-menubar-submenu-icon {
        transform: rotate(-90deg);
    }

    .p-menubar-mobile .p-menubar-submenu {
        width: 100%;
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('menubar.submenu.mobile.indent');
        padding-inline-end: 0;
    }
`,classes:{root:({instance:e})=>[`p-menubar p-component`,{"p-menubar-mobile":e.queryMatches,"p-menubar-mobile-active":e.mobileActive}],start:`p-menubar-start`,button:`p-menubar-button`,rootList:`p-menubar-root-list`,item:({instance:e,processedItem:t})=>[`p-menubar-item`,{"p-menubar-item-active":e.isItemActive(t),"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-menubar-item-content`,itemLink:`p-menubar-item-link`,itemIcon:`p-menubar-item-icon`,itemLabel:`p-menubar-item-label`,submenuIcon:`p-menubar-submenu-icon`,submenu:`p-menubar-submenu`,separator:`p-menubar-separator`,end:`p-menubar-end`},inlineStyles:{submenu:({instance:e,processedItem:t})=>({display:e.isItemActive(t)?`flex`:`none`})}}),I={name:`BaseMenubar`,extends:A,props:{model:{type:Array,default:null},buttonProps:{type:null,default:null},breakpoint:{type:String,default:`960px`},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:F,provide(){return{$pcMenubar:this,$parentInstance:this}}},L={name:`MenubarSub`,hostName:`Menubar`,extends:A,emits:[`item-mouseenter`,`item-click`,`item-mousemove`],props:{items:{type:Array,default:null},root:{type:Boolean,default:!1},popup:{type:Boolean,default:!1},mobileActive:{type:Boolean,default:!1},templates:{type:Object,default:null},level:{type:Number,default:0},menuId:{type:String,default:null},focusedItemId:{type:String,default:null},activeItemPath:{type:Object,default:null}},list:null,methods:{getItemId(e){return`${this.menuId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?E(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getItemLabelId(e){return`${this.menuId}_${e.key}_label`},getPTOptions(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e),level:this.level}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return S(e.items)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaPosInset(e){return e-this.calculateAriaSetSize.slice(0,e).length+1},getMenuItemProps(e,t){return{action:O({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(e,t,`itemLink`)),icon:O({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(e,t,`itemIcon`)),label:O({class:this.cx(`itemLabel`)},this.getPTOptions(e,t,`itemLabel`)),submenuicon:O({class:this.cx(`submenuIcon`)},this.getPTOptions(e,t,`submenuIcon`))}}},computed:{calculateAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`))},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length}},components:{AngleRightIcon:P,AngleDownIcon:N},directives:{ripple:y}},R=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],z=[`onClick`,`onMouseenter`,`onMousemove`],B=[`href`,`target`],V=[`id`],H=[`id`];function U(e,n,r,o,l,d){let m=k(`MenubarSub`,!0),h=y;return D(),i(`ul`,O({class:r.level===0?e.cx(`rootList`):e.cx(`submenu`)},r.level===0?e.ptm(`rootList`):e.ptm(`submenu`)),[(D(!0),i(u,null,x(r.items,(o,l)=>(D(),i(u,{key:d.getItemKey(o)},[d.isItemVisible(o)&&!d.getItemProp(o,`separator`)?(D(),i(`li`,O({key:0,id:d.getItemId(o),style:d.getItemProp(o,`style`),class:[e.cx(`item`,{processedItem:o}),d.getItemProp(o,`class`)],role:`menuitem`,"aria-label":d.getItemLabel(o),"aria-disabled":d.isItemDisabled(o)||void 0,"aria-expanded":d.isItemGroup(o)?d.isItemActive(o):void 0,"aria-haspopup":d.isItemGroup(o)&&!d.getItemProp(o,`to`)?`menu`:void 0,"aria-setsize":d.getAriaSetSize,"aria-posinset":d.getAriaPosInset(l)},{ref_for:!0},d.getPTOptions(o,l,`item`),{"data-p-active":d.isItemActive(o),"data-p-focused":d.isItemFocused(o),"data-p-disabled":d.isItemDisabled(o)}),[a(`div`,O({class:e.cx(`itemContent`),onClick:e=>d.onItemClick(e,o),onMouseenter:e=>d.onItemMouseEnter(e,o),onMousemove:e=>d.onItemMouseMove(e,o)},{ref_for:!0},d.getPTOptions(o,l,`itemContent`)),[r.templates.item?(D(),f(w(r.templates.item),{key:1,item:o.item,root:r.root,hasSubmenu:!!d.getItemProp(o,`items`),label:d.getItemLabel(o),props:d.getMenuItemProps(o,l)},null,8,[`item`,`root`,`hasSubmenu`,`label`,`props`])):v((D(),i(`a`,O({key:0,href:d.getItemProp(o,`url`),class:e.cx(`itemLink`),target:d.getItemProp(o,`target`),tabindex:`-1`},{ref_for:!0},d.getPTOptions(o,l,`itemLink`)),[r.templates.itemicon?(D(),f(w(r.templates.itemicon),{key:0,item:o.item,class:t(e.cx(`itemIcon`))},null,8,[`item`,`class`])):d.getItemProp(o,`icon`)?(D(),i(`span`,O({key:1,class:[e.cx(`itemIcon`),d.getItemProp(o,`icon`)]},{ref_for:!0},d.getPTOptions(o,l,`itemIcon`)),null,16)):p(``,!0),a(`span`,O({id:d.getItemLabelId(o),class:e.cx(`itemLabel`)},{ref_for:!0},d.getPTOptions(o,l,`itemLabel`)),c(d.getItemLabel(o)),17,V),d.getItemProp(o,`items`)?(D(),i(u,{key:2},[r.templates.submenuicon?(D(),f(w(r.templates.submenuicon),{key:0,root:r.root,active:d.isItemActive(o),class:t(e.cx(`submenuIcon`))},null,8,[`root`,`active`,`class`])):(D(),f(w(r.root?`AngleDownIcon`:`AngleRightIcon`),O({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},d.getPTOptions(o,l,`submenuIcon`)),null,16,[`class`]))],64)):p(``,!0)],16,B)),[[h]])],16,z),d.isItemVisible(o)&&d.isItemGroup(o)?(D(),f(m,{key:0,id:d.getItemId(o)+`_list`,menuId:r.menuId,role:`menu`,style:s(e.sx(`submenu`,!0,{processedItem:o})),focusedItemId:r.focusedItemId,items:o.items,mobileActive:r.mobileActive,activeItemPath:r.activeItemPath,templates:r.templates,level:r.level+1,"aria-labelledby":d.getItemLabelId(o),pt:e.pt,unstyled:e.unstyled,onItemClick:n[0]||=t=>e.$emit(`item-click`,t),onItemMouseenter:n[1]||=t=>e.$emit(`item-mouseenter`,t),onItemMousemove:n[2]||=t=>e.$emit(`item-mousemove`,t)},null,8,[`id`,`menuId`,`style`,`focusedItemId`,`items`,`mobileActive`,`activeItemPath`,`templates`,`level`,`aria-labelledby`,`pt`,`unstyled`])):p(``,!0)],16,R)):p(``,!0),d.isItemVisible(o)&&d.getItemProp(o,`separator`)?(D(),i(`li`,O({key:1,id:d.getItemId(o),class:[e.cx(`separator`),d.getItemProp(o,`class`)],style:d.getItemProp(o,`style`),role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,H)):p(``,!0)],64))),128))],16)}var W=_(L,[[`render`,U]]),G=e({default:()=>Y}),K={name:`Menubar`,extends:I,inheritAttrs:!1,emits:[`focus`,`blur`],matchMediaListener:null,data(){return{mobileActive:!1,focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],dirty:!1,query:null,queryMatches:!1}},watch:{activeItemPath(e){S(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())}},outsideClickListener:null,container:null,menubar:null,mounted(){this.bindMatchMediaListener()},beforeUnmount(){this.mobileActive=!1,this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener(),this.container&&j.clear(this.container),this.container=null},methods:{getItemProp(e,t){return e?E(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup(e){return S(this.getItemProp(e,`items`))},isItemSeparator(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup(e){return e&&S(e.items)},toggle(e){this.mobileActive?(this.mobileActive=!1,j.clear(this.menubar),this.hide()):(this.mobileActive=!0,j.set(`menu`,this.menubar,this.$primevue.config.zIndex.menu),setTimeout(()=>{this.show()},1)),this.bindOutsideClickListener(),e.preventDefault()},show(){r(this.menubar)},hide(e,t){this.mobileActive&&(this.mobileActive=!1,setTimeout(()=>{r(this.$refs.menubutton)},0)),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},t&&r(this.menubar),this.dirty=!1},onFocus(e){this.focused=!0,this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:this.findFirstFocusedItemIndex(),level:0,parentKey:``}:this.focusedItemInfo,this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.dirty=!1,this.$emit(`blur`,e)},onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&g(e.key)&&this.searchItems(e,e.key)}},onItemChange(e,t){let{processedItem:n,isFocus:i}=e;if(b(n))return;let{index:a,key:o,level:s,parentKey:c,items:l}=n,u=S(l),d=this.activeItemPath.filter(e=>e.parentKey!==c&&e.parentKey!==o);u&&d.push(n),this.focusedItemInfo={index:a,level:s,parentKey:c},u&&(this.dirty=!0),i&&r(this.menubar),t===`hover`&&this.queryMatches||(this.activeItemPath=d)},onItemClick(e){let{originalEvent:t,processedItem:n}=e,i=this.isProccessedItemGroup(n),a=b(n.parent);if(this.isSelected(n)){let{index:e,key:t,level:i,parentKey:o}=n;this.activeItemPath=this.activeItemPath.filter(e=>t!==e.key&&t.startsWith(e.key)),this.focusedItemInfo={index:e,level:i,parentKey:o},this.dirty=!a,r(this.menubar)}else if(i)this.onItemChange(e);else{let e=a?n:this.activeItemPath.find(e=>e.parentKey===``);this.hide(t),this.changeFocusedItemIndex(t,e?e.index:-1),this.mobileActive=!1,r(this.menubar)}},onItemMouseEnter(e){this.dirty&&this.onItemChange(e,`hover`)},onItemMouseMove(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},menuButtonClick(e){this.toggle(e)},menuButtonKeydown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&this.menuButtonClick(e)},onArrowDownKey(e){let t=this.visibleItems[this.focusedItemInfo.index];if(t&&b(t.parent))this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.onArrowRightKey(e));else{let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t)}e.preventDefault()},onArrowUpKey(e){let t=this.visibleItems[this.focusedItemInfo.index];if(b(t.parent)){if(this.isProccessedItemGroup(t)){this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key};let n=this.findLastItemIndex();this.changeFocusedItemIndex(e,n)}}else{let n=this.activeItemPath.find(e=>e.key===t.parentKey);if(this.focusedItemInfo.index===0)this.focusedItemInfo={index:-1,parentKey:n?n.parentKey:``},this.searchValue=``,this.onArrowLeftKey(e),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey);else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t)}}e.preventDefault()},onArrowLeftKey(e){let t=this.visibleItems[this.focusedItemInfo.index],n=t?this.activeItemPath.find(e=>e.key===t.parentKey):null;if(n)this.onItemChange({originalEvent:e,processedItem:n}),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey),e.preventDefault();else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onArrowRightKey(e){let t=this.visibleItems[this.focusedItemInfo.index];if(t&&this.activeItemPath.find(e=>e.key===t.parentKey))this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.onArrowDownKey(e));else{let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey(e){if(this.focusedItemInfo.index!==-1){let e=o(this.menubar,`li[id="${this.focusedItemId}"]`),t=e&&o(e,`a[data-pc-section="itemlink"]`);t?t.click():e&&e.click();let n=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(n)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){if(this.focusedItemInfo.level!==0){let t=this.focusedItemInfo;this.hide(e,!1),this.focusedItemInfo={index:Number(t.parentKey.split(`_`)[0]),level:0,parentKey:``}}e.preventDefault()},onTabKey(e){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!this.target||this.target!==e.target&&!this.target.contains(e.target);t&&n&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener(){this.resizeListener||(this.resizeListener=e=>{d()||this.hide(e,!0),this.mobileActive=!1},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches,this.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected(e){return this.activeItemPath.some(t=>t.key===e.key)},findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))},findLastItemIndex(){return m(this.visibleItems,e=>this.isValidItem(e))},findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(e=>this.isValidItem(e)):-1;return t>-1?t+e+1:e},findPrevItemIndex(e){let t=e>0?m(this.visibleItems.slice(0,e),e=>this.isValidItem(e)):-1;return t>-1?t:e},findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))},findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return this.focusedItemInfo.index===-1?n=this.visibleItems.findIndex(e=>this.isItemMatched(e)):(n=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)):n+this.focusedItemInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedItemInfo.index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItemIndex(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView(e=-1){let t=e===-1?this.focusedItemId:`${this.$id}_${e}`,n=o(this.menubar,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},containerRef(e){this.container=e},menubarRef(e){this.menubar=e?e.$el:void 0}},computed:{processedItems(){return this.createProcessedItems(this.model||[])},visibleItems(){let e=this.activeItemPath.find(e=>e.key===this.focusedItemInfo.parentKey);return e?e.items:this.processedItems},focusedItemId(){return this.focusedItemInfo.index===-1?null:`${this.$id}${S(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{MenubarSub:W,BarsIcon:M}},q=[`aria-haspopup`,`aria-expanded`,`aria-controls`,`aria-label`];function J(e,n,r,a,o,s){let c=k(`BarsIcon`),u=k(`MenubarSub`);return D(),i(`div`,O({ref:s.containerRef,class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.start?(D(),i(`div`,O({key:0,class:e.cx(`start`)},e.ptm(`start`)),[C(e.$slots,`start`)],16)):p(``,!0),C(e.$slots,e.$slots.button?`button`:`menubutton`,{id:e.$id,class:t(e.cx(`button`)),toggleCallback:e=>s.menuButtonClick(e)},()=>[e.model&&e.model.length>0?(D(),i(`a`,O({key:0,ref:`menubutton`,role:`button`,tabindex:`0`,class:e.cx(`button`),"aria-haspopup":!!(e.model.length&&e.model.length>0),"aria-expanded":o.mobileActive,"aria-controls":e.$id,"aria-label":e.$primevue.config.locale.aria?.navigation,onClick:n[0]||=e=>s.menuButtonClick(e),onKeydown:n[1]||=e=>s.menuButtonKeydown(e)},{...e.buttonProps,...e.ptm(`button`)}),[C(e.$slots,e.$slots.buttonicon?`buttonicon`:`menubuttonicon`,{},()=>[h(c,T(l(e.ptm(`buttonicon`))),null,16)])],16,q)):p(``,!0)]),h(u,{ref:s.menubarRef,id:e.$id+`_list`,role:`menubar`,items:s.processedItems,templates:e.$slots,root:!0,mobileActive:o.mobileActive,tabindex:`0`,"aria-activedescendant":o.focused?s.focusedItemId:void 0,menuId:e.$id,focusedItemId:o.focused?s.focusedItemId:void 0,activeItemPath:o.activeItemPath,level:0,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,pt:e.pt,unstyled:e.unstyled,onFocus:s.onFocus,onBlur:s.onBlur,onKeydown:s.onKeyDown,onItemClick:s.onItemClick,onItemMouseenter:s.onItemMouseEnter,onItemMousemove:s.onItemMouseMove},null,8,[`id`,`items`,`templates`,`mobileActive`,`aria-activedescendant`,`menuId`,`focusedItemId`,`activeItemPath`,`aria-labelledby`,`aria-label`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`]),e.$slots.end?(D(),i(`div`,O({key:1,class:e.cx(`end`)},e.ptm(`end`)),[C(e.$slots,`end`)],16)):p(``,!0)],16)}var Y=_(K,[[`render`,J]]);export{G as n,F as r,Y as t};