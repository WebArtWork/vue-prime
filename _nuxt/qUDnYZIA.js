import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Nt as o,Pt as s,R as c,V as l,W as u,d,f,k as p,p as m,r as h,u as g,w as _,y as v}from"./C0jfPRRZ.js";import{It as y,Mt as b,W as x,Y as S,_t as C,jt as w,r as T,t as E,ut as D,vt as O}from"./BEu0NvCe.js";import{t as k}from"./cO8iUN-n.js";import{t as A}from"./BDNMzG2s.js";import{i as j}from"#entry";import{t as M}from"./ChP_GCF_.js";import{t as N}from"./6eI_o-hj.js";import{t as P}from"./DV0EX1k5.js";var F=T.extend({name:`megamenu`,style:`
    .p-megamenu {
        position: relative;
        display: flex;
        align-items: center;
        background: dt('megamenu.background');
        border: 1px solid dt('megamenu.border.color');
        border-radius: dt('megamenu.border.radius');
        color: dt('megamenu.color');
        gap: dt('megamenu.gap');
    }

    .p-megamenu-start,
    .p-megamenu-end {
        display: flex;
        align-items: center;
    }

    .p-megamenu-root-list {
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: dt('megamenu.gap');
    }

    .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content {
        border-radius: dt('megamenu.base.item.border.radius');
    }

    .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content > .p-megamenu-item-link {
        padding: dt('megamenu.base.item.padding');
    }

    .p-megamenu-item-content {
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration');
        border-radius: dt('megamenu.item.border.radius');
        color: dt('megamenu.item.color');
    }

    .p-megamenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('megamenu.item.padding');
        gap: dt('megamenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .p-megamenu-item-label {
        line-height: 1;
    }

    .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.color');
    }

    .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.color');
        font-size: dt('megamenu.submenu.icon.size');
        width: dt('megamenu.submenu.icon.size');
        height: dt('megamenu.submenu.icon.size');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .p-megamenu-item.p-focus > .p-megamenu-item-content .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .p-megamenu-item:not(.p-disabled) > .p-megamenu-item-content:hover .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .p-megamenu-item-active > .p-megamenu-item-content {
        color: dt('megamenu.item.active.color');
        background: dt('megamenu.item.active.background');
    }

    .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-item-icon {
        color: dt('megamenu.item.icon.active.color');
    }

    .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.active.color');
    }

    .p-megamenu-overlay {
        display: none;
        position: absolute;
        width: auto;
        z-index: 1;
        left: 0;
        min-width: 100%;
        padding: dt('megamenu.overlay.padding');
        background: dt('megamenu.overlay.background');
        color: dt('megamenu.overlay.color');
        border: 1px solid dt('megamenu.overlay.border.color');
        border-radius: dt('megamenu.overlay.border.radius');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .p-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay {
        display: block;
    }

    .p-megamenu-submenu {
        margin: 0;
        list-style: none;
        padding: dt('megamenu.submenu.padding');
        min-width: 12.5rem;
        display: flex;
        flex-direction: column;
        gap: dt('megamenu.submenu.gap');
    }

    .p-megamenu-submenu-label {
        padding: dt('megamenu.submenu.label.padding');
        color: dt('megamenu.submenu.label.color');
        font-weight: dt('megamenu.submenu.label.font.weight');
        background: dt('megamenu.submenu.label.background');
    }

    .p-megamenu-separator {
        border-block-start: 1px solid dt('megamenu.separator.border.color');
    }

    .p-megamenu-horizontal {
        align-items: center;
        padding: dt('megamenu.horizontal.orientation.padding');
    }

    .p-megamenu-horizontal .p-megamenu-root-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: dt('megamenu.horizontal.orientation.gap');
    }

    .p-megamenu-horizontal .p-megamenu-end {
        margin-left: auto;
        align-self: center;
    }

    .p-megamenu-horizontal .p-megamenu-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-megamenu-vertical {
        display: inline-flex;
        min-width: 12.5rem;
        flex-direction: column;
        align-items: stretch;
        padding: dt('megamenu.vertical.orientation.padding');
    }

    .p-megamenu-vertical .p-megamenu-root-list {
        align-items: stretch;
        flex-direction: column;
        gap: dt('megamenu.vertical.orientation.gap');
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay {
        left: 100%;
        top: 0;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 100%;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon {
        margin-left: auto;
    }

    .p-megamenu-vertical .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
        transform: rotate(180deg);
    }

    .p-megamenu-grid {
        display: flex;
    }

    .p-megamenu-col-2,
    .p-megamenu-col-3,
    .p-megamenu-col-4,
    .p-megamenu-col-6,
    .p-megamenu-col-12 {
        flex: 0 0 auto;
        padding: dt('megamenu.overlay.gap');
    }

    .p-megamenu-col-2 {
        width: 16.6667%;
    }

    .p-megamenu-col-3 {
        width: 25%;
    }

    .p-megamenu-col-4 {
        width: 33.3333%;
    }

    .p-megamenu-col-6 {
        width: 50%;
    }

    .p-megamenu-col-12 {
        width: 100%;
    }

    .p-megamenu-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('megamenu.mobile.button.size');
        height: dt('megamenu.mobile.button.size');
        position: relative;
        color: dt('megamenu.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('megamenu.mobile.button.border.radius');
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration'),
            outline-color dt('megamenu.transition.duration'),
            box-shadow dt('megamenu.transition.duration');
        outline-color: transparent;
    }

    .p-megamenu-button:hover {
        color: dt('megamenu.mobile.button.hover.color');
        background: dt('megamenu.mobile.button.hover.background');
    }

    .p-megamenu-button:focus-visible {
        box-shadow: dt('megamenu.mobile.button.focus.ring.shadow');
        outline: dt('megamenu.mobile.button.focus.ring.width') dt('megamenu.mobile.button.focus.ring.style') dt('megamenu.mobile.button.focus.ring.color');
        outline-offset: dt('megamenu.mobile.button.focus.ring.offset');
    }

    .p-megamenu-mobile {
        display: flex;
    }

    .p-megamenu-mobile .p-megamenu-button {
        display: flex;
    }

    .p-megamenu-mobile .p-megamenu-root-list {
        position: absolute;
        display: none;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        width: 100%;
        padding: dt('megamenu.submenu.padding');
        gap: dt('megamenu.submenu.gap');
        background: dt('megamenu.overlay.background');
        border: 1px solid dt('megamenu.overlay.border.color');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .p-megamenu-mobile .p-megamenu-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .p-megamenu-mobile-active .p-megamenu-root-list {
        display: block;
    }

    .p-megamenu-mobile .p-megamenu-root-list .p-megamenu-item {
        width: 100%;
        position: static;
    }

    .p-megamenu-mobile .p-megamenu-overlay {
        position: static;
        border: 0 none;
        border-radius: 0;
        box-shadow: none;
    }

    .p-megamenu-mobile .p-megamenu-grid {
        flex-wrap: wrap;
        overflow: auto;
        max-height: 90%;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item > .p-megamenu-item-content .p-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .p-megamenu-mobile .p-megamenu-root-list > .p-megamenu-item-active > .p-megamenu-item-content .p-megamenu-submenu-icon {
        transform: rotate(-180deg);
    }
`,classes:{root:({instance:e})=>[`p-megamenu p-component`,{"p-megamenu-mobile":e.queryMatches,"p-megamenu-mobile-active":e.mobileActive,"p-megamenu-horizontal":e.horizontal,"p-megamenu-vertical":e.vertical}],start:`p-megamenu-start`,button:`p-megamenu-button`,rootList:`p-megamenu-root-list`,submenuLabel:({instance:e,processedItem:t})=>[`p-megamenu-submenu-label`,{"p-disabled":e.isItemDisabled(t)}],item:({instance:e,processedItem:t})=>[`p-megamenu-item`,{"p-megamenu-item-active":e.isItemActive(t),"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-megamenu-item-content`,itemLink:`p-megamenu-item-link`,itemIcon:`p-megamenu-item-icon`,itemLabel:`p-megamenu-item-label`,submenuIcon:`p-megamenu-submenu-icon`,overlay:`p-megamenu-overlay`,grid:`p-megamenu-grid`,column:({instance:e,processedItem:t})=>{let n=e.isItemGroup(t)?t.items.length:0,r;if(e.$parentInstance.queryMatches)r=`p-megamenu-col-12`;else switch(n){case 2:r=`p-megamenu-col-6`;break;case 3:r=`p-megamenu-col-4`;break;case 4:r=`p-megamenu-col-3`;break;case 6:r=`p-megamenu-col-2`;break;default:r=`p-megamenu-col-12`}return r},submenu:`p-megamenu-submenu`,separator:`p-megamenu-separator`,end:`p-megamenu-end`},inlineStyles:{rootList:({props:e})=>({"max-height":e.scrollHeight,overflow:`auto`})}}),I={name:`BaseMegaMenu`,extends:E,props:{model:{type:Array,default:null},orientation:{type:String,default:`horizontal`},breakpoint:{type:String,default:`960px`},disabled:{type:Boolean,default:!1},tabindex:{type:Number,default:0},scrollHeight:{type:String,default:`20rem`},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:F,provide(){return{$pcMegaMenu:this,$parentInstance:this}}},L={name:`MegaMenuSub`,hostName:`MegaMenu`,extends:E,emits:[`item-click`,`item-mouseenter`],props:{menuId:{type:String,default:null},focusedItemId:{type:String,default:null},horizontal:{type:Boolean,default:!1},submenu:{type:Object,default:null},mobileActive:{type:Boolean,default:!1},items:{type:Array,default:null},level:{type:Number,default:0},templates:{type:Object,default:null},activeItem:{type:Object,default:null},tabindex:{type:Number,default:0}},methods:{getSubListId(e){return`${this.getItemId(e)}_list`},getSubListKey(e){return this.getSubListId(e)},getItemId(e){return`${this.menuId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?b(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getPTOptions(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e)}})},isItemActive(e){return y(this.activeItem)?this.activeItem.key===e.key:!1},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return y(e.items)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-click`,{originalEvent:e,processedItem:t,isFocus:!0})},onItemMouseEnter(e,t){this.$emit(`item-mouseenter`,{originalEvent:e,processedItem:t})},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length},getAriaPosInset(e){return e-this.items.slice(0,e).filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`)).length+1},getMenuItemProps(e,t){return{action:p({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(e,t,`itemLink`)),icon:p({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(e,t,`itemIcon`)),label:p({class:this.cx(`label`)},this.getPTOptions(e,t,`label`)),submenuicon:p({class:this.cx(`submenuIcon`)},this.getPTOptions(e,t,`submenuIcon`))}}},components:{AngleRightIcon:M,AngleDownIcon:N},directives:{ripple:j}},R=[`tabindex`],z=[`id`,`aria-label`,`aria-disabled`,`aria-expanded`,`aria-haspopup`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-active`,`data-p-focused`,`data-p-disabled`],B=[`onClick`,`onMouseenter`],V=[`href`,`target`],H=[`id`];function U(e,o,l,_,v,y){let b=i(`MegaMenuSub`,!0),x=j;return c(),m(`ul`,p({class:l.level===0?e.cx(`rootList`):e.cx(`submenu`),tabindex:l.tabindex},l.level===0?e.ptm(`rootList`):e.ptm(`submenu`)),[l.submenu?(c(),m(`li`,p({key:0,class:[e.cx(`submenuLabel`,{submenu:l.submenu}),y.getItemProp(l.submenu,`class`)],style:y.getItemProp(l.submenu,`style`),role:`presentation`},e.ptm(`submenuLabel`)),r(y.getItemLabel(l.submenu)),17)):f(``,!0),(c(!0),m(h,null,n(l.items,(i,_)=>(c(),m(h,{key:y.getItemKey(i)},[y.isItemVisible(i)&&!y.getItemProp(i,`separator`)?(c(),m(`li`,p({key:0,id:y.getItemId(i),style:y.getItemProp(i,`style`),class:[e.cx(`item`,{processedItem:i}),y.getItemProp(i,`class`)],role:`menuitem`,"aria-label":y.getItemLabel(i),"aria-disabled":y.isItemDisabled(i)||void 0,"aria-expanded":y.isItemGroup(i)?y.isItemActive(i):void 0,"aria-haspopup":y.isItemGroup(i)&&!y.getItemProp(i,`to`)?`menu`:void 0,"aria-level":l.level+1,"aria-setsize":y.getAriaSetSize(),"aria-posinset":y.getAriaPosInset(_)},{ref_for:!0},y.getPTOptions(i,_,`item`),{"data-p-active":y.isItemActive(i),"data-p-focused":y.isItemFocused(i),"data-p-disabled":y.isItemDisabled(i)}),[g(`div`,p({class:e.cx(`itemContent`),onClick:e=>y.onItemClick(e,i),onMouseenter:e=>y.onItemMouseEnter(e,i)},{ref_for:!0},y.getPTOptions(i,_,`itemContent`)),[l.templates.item?(c(),d(u(l.templates.item),{key:1,item:i.item,hasSubmenu:y.isItemGroup(i),label:y.getItemLabel(i),props:y.getMenuItemProps(i,_)},null,8,[`item`,`hasSubmenu`,`label`,`props`])):t((c(),m(`a`,p({key:0,href:y.getItemProp(i,`url`),class:e.cx(`itemLink`),target:y.getItemProp(i,`target`),tabindex:`-1`},{ref_for:!0},y.getPTOptions(i,_,`itemLink`)),[l.templates.itemicon?(c(),d(u(l.templates.itemicon),{key:0,item:i.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):y.getItemProp(i,`icon`)?(c(),m(`span`,p({key:1,class:[e.cx(`itemIcon`),y.getItemProp(i,`icon`)]},{ref_for:!0},y.getPTOptions(i,_,`itemIcon`)),null,16)):f(``,!0),g(`span`,p({class:e.cx(`itemLabel`)},{ref_for:!0},y.getPTOptions(i,_,`itemLabel`)),r(y.getItemLabel(i)),17),y.isItemGroup(i)?(c(),m(h,{key:2},[l.templates.submenuicon?(c(),d(u(l.templates.submenuicon),p({key:0,active:y.isItemActive(i),class:e.cx(`submenuIcon`)},{ref_for:!0},y.getPTOptions(i,_,`submenuIcon`)),null,16,[`active`,`class`])):(c(),d(u(l.horizontal||l.mobileActive?`AngleDownIcon`:`AngleRightIcon`),p({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},y.getPTOptions(i,_,`submenuIcon`)),null,16,[`class`]))],64)):f(``,!0)],16,V)),[[x]])],16,B),y.isItemVisible(i)&&y.isItemGroup(i)?(c(),m(`div`,p({key:0,class:e.cx(`overlay`)},{ref_for:!0},e.ptm(`overlay`)),[g(`div`,p({class:e.cx(`grid`)},{ref_for:!0},e.ptm(`grid`)),[(c(!0),m(h,null,n(i.items,t=>(c(),m(`div`,p({key:y.getItemKey(t),class:e.cx(`column`,{processedItem:i})},{ref_for:!0},e.ptm(`column`)),[(c(!0),m(h,null,n(t,t=>(c(),d(b,{key:y.getSubListKey(t),id:y.getSubListId(t),style:s(e.sx(`submenu`,!0,{processedItem:i})),role:`menu`,menuId:l.menuId,focusedItemId:l.focusedItemId,submenu:t,items:t.items,templates:l.templates,level:l.level+1,mobileActive:l.mobileActive,pt:e.pt,unstyled:e.unstyled,onItemClick:o[0]||=t=>e.$emit(`item-click`,t),onItemMouseenter:o[1]||=t=>e.$emit(`item-mouseenter`,t)},null,8,[`id`,`style`,`menuId`,`focusedItemId`,`submenu`,`items`,`templates`,`level`,`mobileActive`,`pt`,`unstyled`]))),128))],16))),128))],16)],16)):f(``,!0)],16,z)):f(``,!0),y.isItemVisible(i)&&y.getItemProp(i,`separator`)?(c(),m(`li`,p({key:1,id:y.getItemId(i),class:[e.cx(`separator`),y.getItemProp(i,`class`)],style:y.getItemProp(i,`style`),role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16,H)):f(``,!0)],64))),128))],16,R)}var W=A(L,[[`render`,U]]),G=e({default:()=>X}),K={name:`MegaMenu`,extends:I,inheritAttrs:!1,emits:[`focus`,`blur`],outsideClickListener:null,resizeListener:null,matchMediaListener:null,container:null,menubar:null,searchTimeout:null,searchValue:null,data(){return{mobileActive:!1,focused:!1,focusedItemInfo:{index:-1,key:``,parentKey:``},activeItem:null,dirty:!1,query:null,queryMatches:!1}},watch:{activeItem(e){y(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())}},mounted(){this.bindMatchMediaListener()},beforeUnmount(){this.mobileActive=!1,this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener()},methods:{getItemProp(e,t){return e?b(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemGroup(e){return y(this.getItemProp(e,`items`))},isItemSeparator(e){return this.getItemProp(e,`separator`)},getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0},isProccessedItemGroup(e){return e&&y(e.items)},toggle(e){this.mobileActive?(this.mobileActive=!1,k.clear(this.menubar),this.hide()):(this.mobileActive=!0,k.set(`menu`,this.menubar,this.$primevue.config.zIndex.menu),setTimeout(()=>{this.show()},1)),this.bindOutsideClickListener(),e.preventDefault()},show(){this.focusedItemInfo={index:this.findFirstFocusedItemIndex(),level:0,parentKey:``},S(this.menubar)},hide(e,t){this.mobileActive&&(this.mobileActive=!1,setTimeout(()=>{S(this.$refs.menubutton,{preventScroll:!0})},1)),this.activeItem=null,this.focusedItemInfo={index:-1,key:``,parentKey:``},t&&S(this.menubar),this.dirty=!1},onFocus(e){if(this.focused=!0,this.focusedItemInfo.index===-1){let e=this.findFirstFocusedItemIndex(),t=this.findVisibleItem(e);this.focusedItemInfo={index:e,key:t.key,parentKey:t.parentKey}}this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedItemInfo={index:-1,key:``,parentKey:``},this.searchValue=``,this.dirty=!1,this.$emit(`blur`,e)},onKeyDown(e){if(this.disabled){e.preventDefault();return}let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&C(e.key)&&this.searchItems(e,e.key)}},onItemChange(e){let{processedItem:t,isFocus:n}=e;if(w(t))return;let{index:r,key:i,parentKey:a,items:o}=t,s=y(o);s&&(this.activeItem=t),this.focusedItemInfo={index:r,key:i,parentKey:a},s&&(this.dirty=!0),n&&S(this.menubar)},onItemClick(e){let{originalEvent:t,processedItem:n}=e,r=this.isProccessedItemGroup(n),i=w(n.parent);if(this.isSelected(n)){let{index:e,key:t,parentKey:r}=n;this.activeItem=null,this.focusedItemInfo={index:e,key:t,parentKey:r},this.dirty=!i,this.mobileActive||S(this.menubar,{preventScroll:!0})}else r?this.onItemChange(e):this.hide(t)},onItemMouseEnter(e){!this.mobileActive&&this.dirty&&this.onItemChange(e)},menuButtonClick(e){this.toggle(e)},menuButtonKeydown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&this.menuButtonClick(e)},onArrowDownKey(e){if(this.horizontal){if(y(this.activeItem)&&this.activeItem.key===this.focusedItemInfo.key)this.focusedItemInfo={index:-1,key:``,parentKey:this.activeItem.key};else{let t=this.findVisibleItem(this.focusedItemInfo.index);this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,key:t.key,parentKey:t.parentKey},this.searchValue=``)}}let t=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,t),e.preventDefault()},onArrowUpKey(e){if(e.altKey&&this.horizontal){if(this.focusedItemInfo.index!==-1){let t=this.findVisibleItem(this.focusedItemInfo.index);!this.isProccessedItemGroup(t)&&y(this.activeItem)&&(this.focusedItemInfo.index===0?(this.focusedItemInfo={index:this.activeItem.index,key:this.activeItem.key,parentKey:this.activeItem.parentKey},this.activeItem=null):this.changeFocusedItemInfo(e,this.findFirstItemIndex()))}e.preventDefault()}else{let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,t),e.preventDefault()}},onArrowLeftKey(e){let t=this.findVisibleItem(this.focusedItemInfo.index);if(this.isProccessedItemGroup(t)){if(this.horizontal){let t=this.focusedItemInfo.index===-1?this.findLastFocusedItemIndex():this.findPrevItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,t)}}else{this.vertical&&y(this.activeItem)&&t.columnIndex===0&&(this.focusedItemInfo={index:this.activeItem.index,key:this.activeItem.key,parentKey:this.activeItem.parentKey},this.activeItem=null);let n=t.columnIndex-1,r=this.visibleItems.findIndex(e=>e.columnIndex===n);r!==-1&&this.changeFocusedItemInfo(e,r)}e.preventDefault()},onArrowRightKey(e){let t=this.findVisibleItem(this.focusedItemInfo.index);if(this.isProccessedItemGroup(t)){if(this.vertical){if(y(this.activeItem)&&this.activeItem.key===t.key)this.focusedItemInfo={index:-1,key:``,parentKey:this.activeItem.key};else{let t=this.findVisibleItem(this.focusedItemInfo.index);this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo={index:-1,key:t.key,parentKey:t.parentKey},this.searchValue=``)}}let n=this.focusedItemInfo.index===-1?this.findFirstFocusedItemIndex():this.findNextItemIndex(this.focusedItemInfo.index);this.changeFocusedItemInfo(e,n)}else{let n=t.columnIndex+1,r=this.visibleItems.findIndex(e=>e.columnIndex===n);r!==-1&&this.changeFocusedItemInfo(e,r)}e.preventDefault()},onHomeKey(e){this.changeFocusedItemInfo(e,this.findFirstItemIndex()),e.preventDefault()},onEndKey(e){this.changeFocusedItemInfo(e,this.findLastItemIndex()),e.preventDefault()},onEnterKey(e){if(this.focusedItemInfo.index!==-1){let t=D(this.menubar,`li[id="${`${this.focusedItemId}`}"]`),n=t&&D(t,`a[data-pc-section="itemlink"]`);n?n.click():t&&t.click();let r=this.visibleItems[this.focusedItemInfo.index];!this.isProccessedItemGroup(r)&&this.changeFocusedItemInfo(e,this.findFirstFocusedItemIndex())}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){y(this.activeItem)&&(this.focusedItemInfo={index:this.activeItem.index,key:this.activeItem.key},this.activeItem=null),e.preventDefault()},onTabKey(e){if(this.focusedItemInfo.index!==-1){let t=this.findVisibleItem(this.focusedItemInfo.index);!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!(this.target&&(this.target===e.target||this.target.contains(e.target)));t&&n&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindResizeListener(){this.resizeListener||(this.resizeListener=e=>{x()||this.hide(e,!0),this.mobileActive=!1},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches,this.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e)?.toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())},isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)},isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)},isSelected(e){return y(this.activeItem)?this.activeItem.key===e.key:!1},findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))},findLastItemIndex(){return O(this.visibleItems,e=>this.isValidItem(e))},findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(e=>this.isValidItem(e)):-1;return t>-1?t+e+1:e},findPrevItemIndex(e){let t=e>0?O(this.visibleItems.slice(0,e),e=>this.isValidItem(e)):-1;return t>-1?t:e},findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))},findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e},findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e},findVisibleItem(e){return y(this.visibleItems)?this.visibleItems[e]:null},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return this.focusedItemInfo.index===-1?n=this.visibleItems.findIndex(e=>this.isItemMatched(e)):(n=this.visibleItems.slice(this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo.index).findIndex(e=>this.isItemMatched(e)):n+this.focusedItemInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedItemInfo.index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemInfo(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItemInfo(e,t){let n=this.findVisibleItem(t);this.focusedItemInfo.index=t,this.focusedItemInfo.key=y(n)?n.key:``,this.scrollInView()},scrollInView(e=-1){let t=e===-1?this.focusedItemId:`${this.$id}_${e}`,n;n=t===null&&this.queryMatches?this.$refs.menubutton:D(this.menubar,`li[id="${t}"]`),n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`})},createProcessedItems(e,t=0,n={},r=``,i){let a=[];return e&&e.forEach((e,o)=>{let s=(r===``?``:r+`_`)+(i===void 0?``:i+`_`)+o,c={item:e,index:o,level:t,key:s,parent:n,parentKey:r,columnIndex:i===void 0?n.columnIndex===void 0?o:n.columnIndex:i};c.items=t===0&&e.items&&e.items.length>0?e.items.map((e,n)=>this.createProcessedItems(e,t+1,c,s,n)):this.createProcessedItems(e.items,t+1,c,s),a.push(c)}),a},containerRef(e){this.container=e},menubarRef(e){this.menubar=e?e.$el:void 0}},computed:{processedItems(){return this.createProcessedItems(this.model||[])},visibleItems(){let e=y(this.activeItem)?this.activeItem:null;return e&&e.key===this.focusedItemInfo.parentKey?e.items.reduce((e,t)=>(t.forEach(t=>{t.items.forEach(t=>{e.push(t)})}),e),[]):this.processedItems},horizontal(){return this.orientation===`horizontal`},vertical(){return this.orientation===`vertical`},focusedItemId(){return y(this.focusedItemInfo.key)?`${this.$id}_${this.focusedItemInfo.key}`:null}},components:{MegaMenuSub:W,BarsIcon:P}},q=[`id`],J=[`aria-haspopup`,`aria-expanded`,`aria-controls`,`aria-label`];function Y(e,t,n,r,u,d){let h=i(`BarsIcon`),g=i(`MegaMenuSub`);return c(),m(`div`,p({ref:d.containerRef,id:e.$id,class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.start?(c(),m(`div`,p({key:0,class:e.cx(`start`)},e.ptm(`start`)),[l(e.$slots,`start`)],16)):f(``,!0),l(e.$slots,e.$slots.button?`button`:`menubutton`,{id:e.$id,class:a(e.cx(`button`)),toggleCallback:e=>d.menuButtonClick(e)},()=>[e.model&&e.model.length>0?(c(),m(`a`,p({key:0,ref:`menubutton`,role:`button`,tabindex:`0`,class:e.cx(`button`),"aria-haspopup":!!(e.model.length&&e.model.length>0),"aria-expanded":u.mobileActive,"aria-controls":e.$id,"aria-label":e.$primevue.config.locale.aria?.navigation,onClick:t[0]||=e=>d.menuButtonClick(e),onKeydown:t[1]||=e=>d.menuButtonKeydown(e)},e.ptm(`button`)),[l(e.$slots,e.$slots.buttonicon?`buttonicon`:`menubuttonicon`,{},()=>[v(h,o(_(e.ptm(`buttonIcon`))),null,16)])],16,J)):f(``,!0)]),v(g,{ref:d.menubarRef,id:e.$id+`_list`,tabindex:e.disabled?-1:e.tabindex,role:`menubar`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-disabled":e.disabled||void 0,"aria-orientation":e.orientation,"aria-activedescendant":u.focused?d.focusedItemId:void 0,menuId:e.$id,focusedItemId:u.focused?d.focusedItemId:void 0,items:d.processedItems,horizontal:d.horizontal,templates:e.$slots,activeItem:u.activeItem,mobileActive:u.mobileActive,level:0,style:s(e.sx(`rootList`)),pt:e.pt,unstyled:e.unstyled,onFocus:d.onFocus,onBlur:d.onBlur,onKeydown:d.onKeyDown,onItemClick:d.onItemClick,onItemMouseenter:d.onItemMouseEnter},null,8,[`id`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-disabled`,`aria-orientation`,`aria-activedescendant`,`menuId`,`focusedItemId`,`items`,`horizontal`,`templates`,`activeItem`,`mobileActive`,`style`,`pt`,`unstyled`,`onFocus`,`onBlur`,`onKeydown`,`onItemClick`,`onItemMouseenter`]),e.$slots.end?(c(),m(`div`,p({key:1,class:e.cx(`end`)},e.ptm(`end`)),[l(e.$slots,`end`)],16)):f(``,!0)],16,q)}var X=A(K,[[`render`,Y]]);export{G as n,F as r,X as t};