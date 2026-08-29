import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Nt as o,Pt as s,R as c,V as l,W as u,d,f,k as p,p as m,r as h,u as g,w as _,y as v}from"./C0jfPRRZ.js";import{It as y,Mt as b,W as x,Y as S,_t as C,jt as w,r as T,t as E,ut as D,vt as O}from"./BEu0NvCe.js";import{t as k}from"./cO8iUN-n.js";import{t as A}from"./BDNMzG2s.js";import{i as j}from"#entry";import{t as M}from"./ChP_GCF_.js";import{t as N}from"./6eI_o-hj.js";import{t as P}from"./DV0EX1k5.js";var F=T.extend({name:`menubar`,style:`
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
`,classes:{root:({instance:e})=>[`p-menubar p-component`,{"p-menubar-mobile":e.queryMatches,"p-menubar-mobile-active":e.mobileActive}],start:`p-menubar-start`,button:`p-menubar-button`,rootList:`p-menubar-root-list`,item:({instance:e,processedItem:t})=>[`p-menubar-item`,{"p-menubar-item-active":e.isItemActive(t),"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-menubar-item-content`,itemLink:`p-menubar-item-link`,itemIcon:`p-menubar-item-icon`,itemLabel:`p-menubar-item-label`,submenuIcon:`p-menubar-submenu-icon`,submenu:`p-menubar-submenu`,separator:`p-menubar-separator`,end:`p-menubar-end`},inlineStyles:{submenu:({instance:e,processedItem:t})=>({display:e.isItemActive(t)?`flex`:`none`})}}),I={name:`BaseMenubar`,extends:E,props:{model:{type:Array,default:null},buttonProps:{type:null,default:null},breakpoint:{type:String,default:`960px`},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:F,provide(){return{$pcMenubar:this,$parentInstance:this}}},L={name:`MenubarSub`,hostName:`Menubar`,extends:E,emits:[`item-mouseenter`,`item-click`,`item-mousemove`],props:{items:{type:Array,default:null},root:{type:Boolean,default:!1},popup:{type:Boolean,default:!1},mobileActive:{type:Boolean,default:!1},templates:{type:Object,default:null},level:{type:Number,default:0},menuId:{type:String,default:null},focusedItemId:{type:String,default:null},activeItemPath:{type:Object,default:null}},list:null,methods:{getItemId(e){return`${this.menuId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?b(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getItemLabelId(e){return`${this.menuId}_${e.key}_label`},getPTOptions(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e),level:this.level}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return y(e.items)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaPosInset(e){return e-this.calculateAriaSetSize.slice(0,e).length+1},getMenuItemProps(e,t){return{action:p({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(e,t,`itemLink`)),icon:p({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(e,t,`itemIcon`)),label:p({class:this.cx(`itemLabel`)},this.getPTOptions(e,t,`itemLabel`)),submenuicon:p({class:this.cx(`submenuIcon`)},this.getPTOptions(e,t,`submenuIcon`))}}},computed:{calculateAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`))},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length}},components:{AngleRightIcon:M,AngleDownIcon:N},directives:{ripple:j}},R=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],z=[`onClick`,`onMouseenter`,`onMousemove`],B=[`href`,`target`],V=[`id`],H=[`id`];function U(e,o,l,_,v,y){let b=i(`MenubarSub`,!0),x=j;return c(),m(`ul`,p({class:l.level===0?e.cx(`rootList`):e.cx(`submenu`)},l.level===0?e.ptm(`rootList`):e.ptm(`submenu`)),[(c(!0),m(h,null,n(l.items,(n,i)=>(c(),m(h,{key:y.getItemKey(n)},[y.isItemVisible(n)&&!y.getItemProp(n,`separator`)?(c(),m(`li`,p({key:0,id:y.getItemId(n),style:y.getItemProp(n,`style`),class:[e.cx(`item`,{processedItem:n}),y.getItemProp(n,`class`)],role:`menuitem`,"aria-label":y.getItemLabel(n),"aria-disabled":y.isItemDisabled(n)||void 0,"aria-expanded":y.isItemGroup(n)?y.isItemActive(n):void 0,"aria-haspopup":y.isItemGroup(n)&&!y.getItemProp(n,`to`)?`menu`:void 0,"aria-setsize":y.getAriaSetSize,"aria-posinset":y.getAriaPosInset(i)},{ref_for:!0},y.getPTOptions(n,i,`item`),{"data-p-active":y.isItemActive(n),"data-p-focused":y.isItemFocused(n),"data-p-disabled":y.isItemDisabled(n)}),[g(`div`,p({class:e.cx(`itemContent`),onClick:e=>y.onItemClick(e,n),onMouseenter:e=>y.onItemMouseEnter(e,n),onMousemove:e=>y.onItemMouseMove(e,n)},{ref_for:!0},y.getPTOptions(n,i,`itemContent`)),[l.templates.item?(c(),d(u(l.templates.item),{key:1,item:n.item,root:l.root,hasSubmenu:!!y.getItemProp(n,`items`),label:y.getItemLabel(n),props:y.getMenuItemProps(n,i)},null,8,[`item`,`root`,`hasSubmenu`,`label`,`props`])):t((c(),m(`a`,p({key:0,href:y.getItemProp(n,`url`),class:e.cx(`itemLink`),target:y.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},y.getPTOptions(n,i,`itemLink`)),[l.templates.itemicon?(c(),d(u(l.templates.itemicon),{key:0,item:n.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):y.getItemProp(n,`icon`)?(c(),m(`span`,p({key:1,class:[e.cx(`itemIcon`),y.getItemProp(n,`icon`)]},{ref_for:!0},y.getPTOptions(n,i,`itemIcon`)),null,16)):f(``,!0),g(`span`,p({id:y.getItemLabelId(n),class:e.cx(`itemLabel`)},{ref_for:!0},y.getPTOptions(n,i,`itemLabel`)),r(y.getItemLabel(n)),17,V),y.getItemProp(n,`items`)?(c(),m(h,{key:2},[l.templates.submenuicon?(c(),d(u(l.templates.submenuicon),{key:0,root:l.root,active:y.isItemActive(n),class:a(e.cx(`submenuIcon`))},null,8,[`root`,`active`,`class`])):(c(),d(u(l.root?`AngleDownIcon`:`AngleRightIcon`),p({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},y.getPTOptions(n,i,`submenuIcon`)),null,16,[`class`]))],64)):f(``,!0)],16,B)),[[x]])],16,z),y.isItemVisible(n)&&y.isItemGroup(n)?(c(),d(b,{key:0,id:y.getItemId(n)+`_list`,menuId:l.menuId,role:`menu`,style:s(e.sx(`submenu`,!0,{processedItem:n})),focusedItemId:l.focusedItemId,items:n.items,mobileActive:l.mobileActive,activeItemPath:l.activeItemPath,templates:l.templates,level:l.level+1,"aria-labelledby":y.getItemLabelId(n),pt:e.pt,unstyled:e.unstyled,onItemClick:o[0]||=t=>e.$emit(`item-click`,t),onItemMouseenter:o[1]||=t=>e.$emit(`item-mouseenter`,t),onItemMousemove:o[2]||=t=>e.$emit(`item-mousemove`,t)},null,8,[`id`,`menuId`,`style`,`focusedItemId`,`items`,`mobileActive`,`activeItemPath`,`templates`,`level`,`aria-labelledby`,`pt`,`unstyled`])):f(``,!0)],16,R)):f(``,!0),y.isItemVisible(n)&&y.getItemProp(n,`separator`)?(c(),m(`li`,p({key:1,id:y.getItemId(n),class:[e.cx(`separator`),y.getItemProp(n,`class`)],style:y.getItemProp(n,`style`),role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,H)):f(``,!0)],64))),128))],16)}var W=A(L,[[`render`,U]]),G=e({default:()=>Y}),K={name:`Menubar`,extends:I,inheritAttrs:!1,emits:[`focus`,`blur`],matchMediaListener:null,data(){return{mobileActive:!1,focused:!1,focusedItemInfo:{index:-1,level:0,parentKey:``},activeItemPath:[],dirty:!1,query:null,queryMatches:!1}},watch:{activeItemPath(e){y(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())}},outsideClickListener:null,container:null,menubar:null,mounted(){this.bindMatchMediaListener()},beforeUnmount(){this.mobileActive=!1,this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener(),this.container&&k.clear(this.container),this.container=null},methods:{getItemProp(e,t){return e?b(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup(e){return y(this.getItemProp(e,`items`))},isItemSeparator(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup(e){return e&&y(e.items)},toggle(e){this.mobileActive?(this.mobileActive=!1,k.clear(this.menubar),this.hide()):(this.mobileActive=!0,k.set(`menu`,this.menubar,this.$primevue.config.zIndex.menu),setTimeout(()=>{this.show()},1)),this.bindOutsideClickListener(),e.preventDefault()},show(){S(this.menubar)},hide(e,t){this.mobileActive&&(this.mobileActive=!1,setTimeout(()=>{S(this.$refs.menubutton)},0)),this.activeItemPath=[],this.focusedItemInfo={index:-1,level:0,parentKey:``},t&&S(this.menubar),this.dirty=!1},onFocus(e){this.focused=!0,this.focusedItemInfo=this.focusedItemInfo.index===-1?{index:this.findFirstFocusedItemIndex(),level:0,parentKey:``}:this.focusedItemInfo,this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedItemInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.dirty=!1,this.$emit(`blur`,e)},onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&C(e.key)&&this.searchItems(e,e.key)}},onItemChange(e,t){let{processedItem:n,isFocus:r}=e;if(w(n))return;let{index:i,key:a,level:o,parentKey:s,items:c}=n,l=y(c),u=this.activeItemPath.filter(e=>e.parentKey!==s&&e.parentKey!==a);l&&u.push(n),this.focusedItemInfo={index:i,level:o,parentKey:s},l&&(this.dirty=!0),r&&S(this.menubar),!(t===`hover`&&this.queryMatches)&&(this.activeItemPath=u)},onItemClick(e){let{originalEvent:t,processedItem:n}=e,r=this.isProccessedItemGroup(n),i=w(n.parent);if(this.isSelected(n)){let{index:e,key:t,level:r,parentKey:a}=n;this.activeItemPath=this.activeItemPath.filter(e=>t!==e.key&&t.startsWith(e.key)),this.focusedItemInfo={index:e,level:r,parentKey:a},this.dirty=!i,S(this.menubar)}else if(r)this.onItemChange(e);else{let e=i?n:this.activeItemPath.find(e=>e.parentKey===``);this.hide(t),this.changeFocusedItemIndex(t,e?e.index:-1),this.mobileActive=!1,S(this.menubar)}},onItemMouseEnter(e){this.dirty&&this.onItemChange(e,`hover`)},onItemMouseMove(e){this.focused&&this.changeFocusedItemIndex(e,e.processedItem.index)},menuButtonClick(e){this.toggle(e)},menuButtonKeydown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&this.menuButtonClick(e)},onArrowDownKey(e){let t=this.visibleItems[this.focusedItemInfo.index];if(t&&w(t.parent))this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.onArrowRightKey(e));else{let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t)}e.preventDefault()},onArrowUpKey(e){let t=this.visibleItems[this.focusedItemInfo.index];if(w(t.parent)){if(this.isProccessedItemGroup(t)){this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key};let n=this.findLastItemIndex();this.changeFocusedItemIndex(e,n)}}else{let n=this.activeItemPath.find(e=>e.key===t.parentKey);if(this.focusedItemInfo.index===0)this.focusedItemInfo={index:-1,parentKey:n?n.parentKey:``},this.searchValue=``,this.onArrowLeftKey(e),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey);else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t)}}e.preventDefault()},onArrowLeftKey(e){let t=this.visibleItems[this.focusedItemInfo.index],n=t?this.activeItemPath.find(e=>e.key===t.parentKey):null;if(n)this.onItemChange({originalEvent:e,processedItem:n}),this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItemInfo.parentKey),e.preventDefault();else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onArrowRightKey(e){let t=this.visibleItems[this.focusedItemInfo.index];if(t&&this.activeItemPath.find(e=>e.key===t.parentKey))this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,parentKey:t.key},this.onArrowDownKey(e));else{let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemIndex(e,t),e.preventDefault()}},onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey(e){if(this.focusedItemInfo.index!==-1){let e=D(this.menubar,`li[id="${`${this.focusedItemId}`}"]`),t=e&&D(e,`a[data-pc-section="itemlink"]`);t?t.click():e&&e.click();let n=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(n)&&(this.focusedItemInfo.index=this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){if(this.focusedItemInfo.level!==0){let t=this.focusedItemInfo;this.hide(e,!1),this.focusedItemInfo={index:Number(t.parentKey.split(`_`)[0]),level:0,parentKey:``}}e.preventDefault()},onTabKey(e){if(this.focusedItemInfo.index!==-1){let t=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!(this.target&&(this.target===e.target||this.target.contains(e.target)));t&&n&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener(){this.resizeListener||(this.resizeListener=e=>{x()||this.hide(e,!0),this.mobileActive=!1},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches,this.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected(e){return this.activeItemPath.some(t=>t.key===e.key)},findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))},findLastItemIndex(){return O(this.visibleItems,e=>this.isValidItem(e))},findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(e=>this.isValidItem(e)):-1;return t>-1?t+e+1:e},findPrevItemIndex(e){let t=e>0?O(this.visibleItems.slice(0,e),e=>this.isValidItem(e)):-1;return t>-1?t:e},findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))},findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return this.focusedItemInfo.index===-1?n=this.visibleItems.findIndex(e=>this.isItemMatched(e)):(n=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)):n+this.focusedItemInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedItemInfo.index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItemIndex(e,t){this.focusedItemInfo.index!==t&&(this.focusedItemInfo.index=t,this.scrollInView())},scrollInView(e=-1){let t=e===-1?this.focusedItemId:`${this.$id}_${e}`,n=D(this.menubar,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},containerRef(e){this.container=e},menubarRef(e){this.menubar=e?e.$el:void 0}},computed:{processedItems(){return this.createProcessedItems(this.model||[])},visibleItems(){let e=this.activeItemPath.find(e=>e.key===this.focusedItemInfo.parentKey);return e?e.items:this.processedItems},focusedItemId(){return this.focusedItemInfo.index===-1?null:`${this.$id}${y(this.focusedItemInfo.parentKey)?`_`+this.focusedItemInfo.parentKey:``}_${this.focusedItemInfo.index}`}},components:{MenubarSub:W,BarsIcon:P}},q=[`aria-haspopup`,`aria-expanded`,`aria-controls`,`aria-label`];function J(e,t,n,r,s,u){let d=i(`BarsIcon`),h=i(`MenubarSub`);return c(),m(`div`,p({ref:u.containerRef,class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.start?(c(),m(`div`,p({key:0,class:e.cx(`start`)},e.ptm(`start`)),[l(e.$slots,`start`)],16)):f(``,!0),l(e.$slots,e.$slots.button?`button`:`menubutton`,{id:e.$id,class:a(e.cx(`button`)),toggleCallback:e=>u.menuButtonClick(e)},()=>[e.model&&e.model.length>0?(c(),m(`a`,p({key:0,ref:`menubutton`,role:`button`,tabindex:`0`,class:e.cx(`button`),"aria-haspopup":!!(e.model.length&&e.model.length>0),"aria-expanded":s.mobileActive,"aria-controls":e.$id,"aria-label":e.$primevue.config.locale.aria?.navigation,onClick:t[0]||=e=>u.menuButtonClick(e),onKeydown:t[1]||=e=>u.menuButtonKeydown(e)},{...e.buttonProps,...e.ptm(`button`)}),[l(e.$slots,e.$slots.buttonicon?`buttonicon`:`menubuttonicon`,{},()=>[v(d,o(_(e.ptm(`buttonicon`))),null,16)])],16,q)):f(``,!0)]),v(h,{ref:u.menubarRef,id:e.$id+`_list`,role:`menubar`,items:u.processedItems,templates:e.$slots,root:!0,mobileActive:s.mobileActive,tabindex:`0`,"aria-activedescendant":s.focused?u.focusedItemId:void 0,menuId:e.$id,focusedItemId:s.focused?u.focusedItemId:void 0,activeItemPath:s.activeItemPath,level:0,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,pt:e.pt,unstyled:e.unstyled,onFocus:u.onFocus,onBlur:u.onBlur,onKeydown:u.onKeyDown,onItemClick:u.onItemClick,onItemMouseenter:u.onItemMouseEnter,onItemMousemove:u.onItemMouseMove},null,8,[`id`,`items`,`templates`,`mobileActive`,`aria-activedescendant`,`menuId`,`focusedItemId`,`activeItemPath`,`aria-labelledby`,`aria-label`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`,`onItemMousemove`]),e.$slots.end?(c(),m(`div`,p({key:1,class:e.cx(`end`)},e.ptm(`end`)),[l(e.$slots,`end`)],16)):f(``,!0)],16)}var Y=A(K,[[`render`,J]]);export{G as n,F as r,Y as t};