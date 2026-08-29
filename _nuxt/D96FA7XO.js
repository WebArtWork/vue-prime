import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Q as o,R as s,V as c,W as l,d as u,f as d,k as f,p,r as m,u as h,y as g}from"./C0jfPRRZ.js";import{s as _,t as v}from"./kMzrGQ2m.js";import{At as y,It as b,Mt as x,N as S,Y as C,_t as w,jt as T,r as E,t as D,ut as O,xt as k}from"./BEu0NvCe.js";import{t as A}from"./BDNMzG2s.js";import{i as j}from"#entry";import{t as M}from"./C9PyEBsS.js";import{t as N}from"./B8lfV0MI.js";var P=E.extend({name:`panelmenu`,style:`
    .p-panelmenu {
        display: flex;
        flex-direction: column;
        gap: dt('panelmenu.gap');
    }

    .p-panelmenu-panel {
        background: dt('panelmenu.panel.background');
        border-width: dt('panelmenu.panel.border.width');
        border-style: solid;
        border-color: dt('panelmenu.panel.border.color');
        color: dt('panelmenu.panel.color');
        border-radius: dt('panelmenu.panel.border.radius');
        padding: dt('panelmenu.panel.padding');
    }

    .p-panelmenu-panel:first-child {
        border-width: dt('panelmenu.panel.first.border.width');
        border-start-start-radius: dt('panelmenu.panel.first.top.border.radius');
        border-start-end-radius: dt('panelmenu.panel.first.top.border.radius');
    }

    .p-panelmenu-panel:last-child {
        border-width: dt('panelmenu.panel.last.border.width');
        border-end-start-radius: dt('panelmenu.panel.last.bottom.border.radius');
        border-end-end-radius: dt('panelmenu.panel.last.bottom.border.radius');
    }

    .p-panelmenu-header {
        outline: 0 none;
    }

    .p-panelmenu-header-content {
        border-radius: dt('panelmenu.item.border.radius');
        transition:
            background dt('panelmenu.transition.duration'),
            color dt('panelmenu.transition.duration'),
            outline-color dt('panelmenu.transition.duration'),
            box-shadow dt('panelmenu.transition.duration');
        outline-color: transparent;
        color: dt('panelmenu.item.color');
    }

    .p-panelmenu-header-link {
        display: flex;
        gap: dt('panelmenu.item.gap');
        padding: dt('panelmenu.item.padding');
        align-items: center;
        user-select: none;
        cursor: pointer;
        position: relative;
        text-decoration: none;
        color: inherit;
    }

    .p-panelmenu-header-icon,
    .p-panelmenu-item-icon {
        color: dt('panelmenu.item.icon.color');
    }

    .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.color');
    }

    .p-panelmenu-submenu-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-panelmenu-header:not(.p-disabled):focus-visible .p-panelmenu-header-content {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled):focus-visible .p-panelmenu-header-content .p-panelmenu-header-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled):focus-visible .p-panelmenu-header-content .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled) .p-panelmenu-header-content:hover {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled) .p-panelmenu-header-content:hover .p-panelmenu-header-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .p-panelmenu-header:not(.p-disabled) .p-panelmenu-header-content:hover .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-submenu {
        margin: 0;
        padding: 0 0 0 dt('panelmenu.submenu.indent');
        outline: 0;
        list-style: none;
    }

    .p-panelmenu-submenu:dir(rtl) {
        padding: 0 dt('panelmenu.submenu.indent') 0 0;
    }

    .p-panelmenu-item-link {
        display: flex;
        gap: dt('panelmenu.item.gap');
        padding: dt('panelmenu.item.padding');
        align-items: center;
        user-select: none;
        cursor: pointer;
        text-decoration: none;
        color: inherit;
        position: relative;
        overflow: hidden;
    }

    .p-panelmenu-item-label {
        line-height: 1;
    }

    .p-panelmenu-item-content {
        border-radius: dt('panelmenu.item.border.radius');
        transition:
            background dt('panelmenu.transition.duration'),
            color dt('panelmenu.transition.duration'),
            outline-color dt('panelmenu.transition.duration'),
            box-shadow dt('panelmenu.transition.duration');
        color: dt('panelmenu.item.color');
        outline-color: transparent;
    }

    .p-panelmenu-item.p-focus > .p-panelmenu-item-content {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-item.p-focus > .p-panelmenu-item-content .p-panelmenu-item-icon {
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-item.p-focus > .p-panelmenu-item-content .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-item:not(.p-disabled) > .p-panelmenu-item-content:hover {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .p-panelmenu-item:not(.p-disabled) > .p-panelmenu-item-content:hover .p-panelmenu-item-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .p-panelmenu-item:not(.p-disabled) > .p-panelmenu-item-content:hover .p-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .p-panelmenu-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-panelmenu-content-wrapper {
        min-height: 0;
    }
`,classes:{root:`p-panelmenu p-component`,panel:`p-panelmenu-panel`,header:({instance:e,item:t})=>[`p-panelmenu-header`,{"p-panelmenu-header-active":e.isItemActive(t)&&!!t.items,"p-disabled":e.isItemDisabled(t)}],headerContent:`p-panelmenu-header-content`,headerLink:`p-panelmenu-header-link`,headerIcon:`p-panelmenu-header-icon`,headerLabel:`p-panelmenu-header-label`,contentContainer:`p-panelmenu-content-container`,contentWrapper:`p-panelmenu-content-wrapper`,content:`p-panelmenu-content`,rootList:`p-panelmenu-root-list`,item:({instance:e,processedItem:t})=>[`p-panelmenu-item`,{"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-panelmenu-item-content`,itemLink:`p-panelmenu-item-link`,itemIcon:`p-panelmenu-item-icon`,itemLabel:`p-panelmenu-item-label`,submenuIcon:`p-panelmenu-submenu-icon`,submenu:`p-panelmenu-submenu`,separator:`p-menuitem-separator`}}),F={name:`BasePanelMenu`,extends:D,props:{model:{type:Array,default:null},expandedKeys:{type:Object,default:null},multiple:{type:Boolean,default:!1},tabindex:{type:Number,default:0}},style:P,provide(){return{$pcPanelMenu:this,$parentInstance:this}}},I={name:`PanelMenuSub`,hostName:`PanelMenu`,extends:D,emits:[`item-toggle`,`item-mousemove`],props:{panelId:{type:String,default:null},focusedItemId:{type:String,default:null},items:{type:Array,default:null},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:-1}},methods:{getItemId(e){return`${this.panelId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?x(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getPTOptions(e,t,n){return this.ptm(e,{context:{item:t.item,index:n,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t)}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return b(e.items)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-toggle`,{processedItem:t,expanded:!this.isItemActive(t)})},onItemToggle(e){this.$emit(`item-toggle`,e)},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length},getAriaPosInset(e){return e-this.items.slice(0,e).filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`)).length+1},getMenuItemProps(e,t){return{action:f({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(`itemLink`,e,t)),icon:f({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`itemIcon`,e,t)),label:f({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,t)),submenuicon:f({class:this.cx(`submenuIcon`)},this.getPTOptions(`submenuicon`,e,t))}}},components:{ChevronRightIcon:N,ChevronDownIcon:M},directives:{ripple:j}},L=[`tabindex`],R=[`id`,`aria-label`,`aria-expanded`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-focused`,`data-p-disabled`],z=[`onClick`,`onMousemove`],B=[`href`,`target`];function V(e,c,y,b,x,S){let C=i(`PanelMenuSub`,!0),w=j;return s(),p(`ul`,{class:a(e.cx(`submenu`)),tabindex:y.tabindex},[(s(!0),p(m,null,n(y.items,(n,i)=>(s(),p(m,{key:S.getItemKey(n)},[S.isItemVisible(n)&&!S.getItemProp(n,`separator`)?(s(),p(`li`,f({key:0,id:S.getItemId(n),class:[e.cx(`item`,{processedItem:n}),S.getItemProp(n,`class`)],style:S.getItemProp(n,`style`),role:`treeitem`,"aria-label":S.getItemLabel(n),"aria-expanded":S.isItemGroup(n)?S.isItemActive(n):void 0,"aria-level":y.level+1,"aria-setsize":S.getAriaSetSize(),"aria-posinset":S.getAriaPosInset(i)},{ref_for:!0},S.getPTOptions(`item`,n,i),{"data-p-focused":S.isItemFocused(n),"data-p-disabled":S.isItemDisabled(n)}),[h(`div`,f({class:e.cx(`itemContent`),onClick:e=>S.onItemClick(e,n),onMousemove:e=>S.onItemMouseMove(e,n)},{ref_for:!0},S.getPTOptions(`itemContent`,n,i)),[y.templates.item?(s(),u(l(y.templates.item),{key:1,item:n.item,root:!1,active:S.isItemActive(n),hasSubmenu:S.isItemGroup(n),label:S.getItemLabel(n),props:S.getMenuItemProps(n,i)},null,8,[`item`,`active`,`hasSubmenu`,`label`,`props`])):t((s(),p(`a`,f({key:0,href:S.getItemProp(n,`url`),class:e.cx(`itemLink`),target:S.getItemProp(n,`target`),tabindex:`-1`},{ref_for:!0},S.getPTOptions(`itemLink`,n,i)),[S.isItemGroup(n)?(s(),p(m,{key:0},[y.templates.submenuicon?(s(),u(l(y.templates.submenuicon),f({key:0,class:e.cx(`submenuIcon`),active:S.isItemActive(n)},{ref_for:!0},S.getPTOptions(`submenuIcon`,n,i)),null,16,[`class`,`active`])):(s(),u(l(S.isItemActive(n)?`ChevronDownIcon`:`ChevronRightIcon`),f({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},S.getPTOptions(`submenuIcon`,n,i)),null,16,[`class`]))],64)):d(``,!0),y.templates.itemicon?(s(),u(l(y.templates.itemicon),{key:1,item:n.item,class:a(e.cx(`itemIcon`))},null,8,[`item`,`class`])):S.getItemProp(n,`icon`)?(s(),p(`span`,f({key:2,class:[e.cx(`itemIcon`),S.getItemProp(n,`icon`)]},{ref_for:!0},S.getPTOptions(`itemIcon`,n,i)),null,16)):d(``,!0),h(`span`,f({class:e.cx(`itemLabel`)},{ref_for:!0},S.getPTOptions(`itemLabel`,n,i)),r(S.getItemLabel(n)),17)],16,B)),[[w]])],16,z),g(v,f({name:`p-collapsible`},{ref_for:!0},e.ptm(`transition`)),{default:o(()=>[t(h(`div`,f({class:e.cx(`contentContainer`)},{ref_for:!0},e.ptm(`contentContainer`)),[h(`div`,f({class:e.cx(`contentWrapper`)},{ref_for:!0},e.ptm(`contentWrapper`)),[S.isItemVisible(n)&&S.isItemGroup(n)?(s(),u(C,f({key:0,id:S.getItemId(n)+`_list`,role:`group`,panelId:y.panelId,focusedItemId:y.focusedItemId,items:n.items,level:y.level+1,templates:y.templates,activeItemPath:y.activeItemPath,onItemToggle:S.onItemToggle,onItemMousemove:c[0]||=t=>e.$emit(`item-mousemove`,t),pt:e.pt,unstyled:e.unstyled},{ref_for:!0},e.ptm(`submenu`)),null,16,[`id`,`panelId`,`focusedItemId`,`items`,`level`,`templates`,`activeItemPath`,`onItemToggle`,`pt`,`unstyled`])):d(``,!0)],16)],16),[[_,S.isItemActive(n)]])]),_:2},1040)],16,R)):d(``,!0),S.isItemVisible(n)&&S.getItemProp(n,`separator`)?(s(),p(`li`,f({key:1,style:S.getItemProp(n,`style`),class:[e.cx(`separator`),S.getItemProp(n,`class`)],role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16)):d(``,!0)],64))),128))],10,L)}var H={name:`PanelMenuList`,hostName:`PanelMenu`,extends:D,emits:[`item-toggle`,`header-focus`],props:{panelId:{type:String,default:null},items:{type:Array,default:null},templates:{type:Object,default:null},expandedKeys:{type:Object,default:null}},searchTimeout:null,searchValue:null,data(){return{focused:!1,focusedItem:null,activeItemPath:[]}},watch:{expandedKeys(e){this.autoUpdateActiveItemPath(e)}},created(){this.autoUpdateActiveItemPath(this.expandedKeys)},methods:{getItemProp(e,t){return e&&e.item?x(e.item[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.parentKey)},isItemGroup(e){return b(e.items)},onFocus(e){this.focused=!0,this.focusedItem=this.focusedItem||(this.isElementInPanel(e,e.relatedTarget)?this.findFirstItem():this.findLastItem())},onBlur(){this.focused=!1,this.focusedItem=null,this.searchValue=``},onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:case`Tab`:case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&w(e.key)&&this.searchItems(e,e.key)}},onArrowDownKey(e){let t=b(this.focusedItem)?this.findNextItem(this.focusedItem):this.findFirstItem();this.changeFocusedItem({originalEvent:e,processedItem:t,focusOnNext:!0}),e.preventDefault()},onArrowUpKey(e){let t=b(this.focusedItem)?this.findPrevItem(this.focusedItem):this.findLastItem();this.changeFocusedItem({originalEvent:e,processedItem:t,selfCheck:!0}),e.preventDefault()},onArrowLeftKey(e){b(this.focusedItem)&&(this.activeItemPath.some(e=>e.key===this.focusedItem.key)?this.activeItemPath=this.activeItemPath.filter(e=>e.key!==this.focusedItem.key):this.focusedItem=b(this.focusedItem.parent)?this.focusedItem.parent:this.focusedItem,e.preventDefault())},onArrowRightKey(e){b(this.focusedItem)&&(this.isItemGroup(this.focusedItem)&&(this.activeItemPath.some(e=>e.key===this.focusedItem.key)?this.onArrowDownKey(e):(this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItem.parentKey),this.activeItemPath.push(this.focusedItem))),e.preventDefault())},onHomeKey(e){this.changeFocusedItem({originalEvent:e,processedItem:this.findFirstItem(),allowHeaderFocus:!1}),e.preventDefault()},onEndKey(e){this.changeFocusedItem({originalEvent:e,processedItem:this.findLastItem(),focusOnNext:!0,allowHeaderFocus:!1}),e.preventDefault()},onEnterKey(e){if(b(this.focusedItem)){let e=O(this.$el,`li[id="${`${this.focusedItemId}`}"]`),t=e&&(O(e,`[data-pc-section="itemlink"]`)||O(e,`a,button`));t?t.click():e&&e.click()}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onItemToggle(e){let{processedItem:t,expanded:n}=e;this.expandedKeys?this.$emit(`item-toggle`,{item:t.item,expanded:n}):(this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==t.parentKey),n&&this.activeItemPath.push(t)),this.focusedItem=t,C(this.$el)},onItemMouseMove(e){this.focused&&(this.focusedItem=e.processedItem)},isElementInPanel(e,t){let n=e.currentTarget.closest(`[data-pc-section="panel"]`);return n&&n.contains(t)},isItemMatched(e){return this.isValidItem(e)&&this.getItemLabel(e)?.toLocaleLowerCase(this.searchLocale).startsWith(this.searchValue.toLocaleLowerCase(this.searchLocale))},isVisibleItem(e){return!!e&&(e.level===0||this.isItemActive(e))&&this.isItemVisible(e)},isValidItem(e){return!!e&&!this.isItemDisabled(e)&&!this.getItemProp(e,`separator`)},findFirstItem(){return this.visibleItems.find(e=>this.isValidItem(e))},findLastItem(){return k(this.visibleItems,e=>this.isValidItem(e))},findNextItem(e){let t=this.visibleItems.findIndex(t=>t.key===e.key);return(t<this.visibleItems.length-1?this.visibleItems.slice(t+1).find(e=>this.isValidItem(e)):void 0)||e},findPrevItem(e){let t=this.visibleItems.findIndex(t=>t.key===e.key);return(t>0?k(this.visibleItems.slice(0,t),e=>this.isValidItem(e)):void 0)||e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=null,r=!1;if(b(this.focusedItem)){let e=this.visibleItems.findIndex(e=>e.key===this.focusedItem.key);n=this.visibleItems.slice(e).find(e=>this.isItemMatched(e)),n=T(n)?this.visibleItems.slice(0,e).find(e=>this.isItemMatched(e)):n}else n=this.visibleItems.find(e=>this.isItemMatched(e));return b(n)&&(r=!0),T(n)&&T(this.focusedItem)&&(n=this.findFirstItem()),b(n)&&this.changeFocusedItem({originalEvent:e,processedItem:n,allowHeaderFocus:!1}),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItem(e){let{originalEvent:t,processedItem:n,focusOnNext:r,selfCheck:i,allowHeaderFocus:a=!0}=e;b(this.focusedItem)&&this.focusedItem.key!==n.key?(this.focusedItem=n,this.scrollInView()):a&&this.$emit(`header-focus`,{originalEvent:t,focusOnNext:r,selfCheck:i})},scrollInView(){let e=O(this.$el,`li[id="${`${this.focusedItemId}`}"]`);e&&e.scrollIntoView&&e.scrollIntoView({block:`nearest`,inline:`start`})},autoUpdateActiveItemPath(e){this.activeItemPath=Object.entries(e||{}).reduce((e,[t,n])=>{if(n){let n=this.findProcessedItemByItemKey(t);n&&e.push(n)}return e},[])},findProcessedItemByItemKey(e,t,n=0){if(t||=n===0&&this.processedItems,!t)return null;for(let r=0;r<t.length;r++){let i=t[r];if(this.getItemProp(i,`key`)===e)return i;let a=this.findProcessedItemByItemKey(e,i.items,n+1);if(a)return a}},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},flatItems(e,t=[]){return e&&e.forEach(e=>{this.isVisibleItem(e)&&(t.push(e),this.flatItems(e.items,t))}),t}},computed:{processedItems(){return this.createProcessedItems(this.items||[])},visibleItems(){return this.flatItems(this.processedItems)},focusedItemId(){return b(this.focusedItem)?`${this.panelId}_${this.focusedItem.key}`:null}},components:{PanelMenuSub:A(I,[[`render`,V]])}};function U(e,t,n,r,a,o){let c=i(`PanelMenuSub`);return s(),u(c,f({id:n.panelId+`_list`,class:e.cx(`rootList`),role:`tree`,tabindex:-1,"aria-activedescendant":a.focused?o.focusedItemId:void 0,panelId:n.panelId,focusedItemId:a.focused?o.focusedItemId:void 0,items:o.processedItems,templates:n.templates,activeItemPath:a.activeItemPath,onFocus:o.onFocus,onBlur:o.onBlur,onKeydown:o.onKeyDown,onItemToggle:o.onItemToggle,onItemMousemove:o.onItemMouseMove,pt:e.pt,unstyled:e.unstyled},e.ptm(`rootList`)),null,16,[`id`,`class`,`aria-activedescendant`,`panelId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`onFocus`,`onBlur`,`onKeydown`,`onItemToggle`,`onItemMousemove`,`pt`,`unstyled`])}var W=A(H,[[`render`,U]]),G=e({default:()=>Q}),K={name:`PanelMenu`,extends:F,inheritAttrs:!1,emits:[`update:expandedKeys`,`panel-open`,`panel-close`],data(){return{activeItem:null,activeItems:[]}},methods:{getItemProp(e,t){return e?x(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getPTOptions(e,t,n){return this.ptm(e,{context:{index:n,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t)}})},isItemActive(e){return this.expandedKeys?this.expandedKeys[this.getItemProp(e,`key`)]:this.multiple?this.activeItems.some(t=>y(e,t)):y(e,this.activeItem)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return y(e,this.activeItem)},isItemGroup(e){return b(e.items)},getPanelId(e){return`${this.$id}_${e}`},getPanelKey(e){return this.getPanelId(e)},getHeaderId(e){return`${this.getPanelId(e)}_header`},getContentId(e){return`${this.getPanelId(e)}_content`},onHeaderClick(e,t){if(this.isItemDisabled(t)){e.preventDefault();return}t.command&&t.command({originalEvent:e,item:t}),this.changeActiveItem(e,t),C(e.currentTarget)},onHeaderKeyDown(e,t){switch(e.code){case`ArrowDown`:this.onHeaderArrowDownKey(e);break;case`ArrowUp`:this.onHeaderArrowUpKey(e);break;case`Home`:this.onHeaderHomeKey(e);break;case`End`:this.onHeaderEndKey(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onHeaderEnterKey(e,t)}},onHeaderArrowDownKey(e){let t=S(e.currentTarget,`data-p-active`)===!0?O(e.currentTarget.nextElementSibling,`[data-pc-section="rootlist"]`):null;t?C(t):this.updateFocusedHeader({originalEvent:e,focusOnNext:!0}),e.preventDefault()},onHeaderArrowUpKey(e){let t=this.findPrevHeader(e.currentTarget.parentElement)||this.findLastHeader(),n=S(t,`data-p-active`)===!0?O(t.nextElementSibling,`[data-pc-section="rootlist"]`):null;n?C(n):this.updateFocusedHeader({originalEvent:e,focusOnNext:!1}),e.preventDefault()},onHeaderHomeKey(e){this.changeFocusedHeader(e,this.findFirstHeader()),e.preventDefault()},onHeaderEndKey(e){this.changeFocusedHeader(e,this.findLastHeader()),e.preventDefault()},onHeaderEnterKey(e,t){let n=O(e.currentTarget,`[data-pc-section="headerlink"]`);n?n.click():this.onHeaderClick(e,t),e.preventDefault()},findNextHeader(e,t=!1){let n=t?e:e.nextElementSibling,r=O(n,`[data-pc-section="header"]`);return r?S(r,`data-p-disabled`)?this.findNextHeader(r.parentElement):r:null},findPrevHeader(e,t=!1){let n=t?e:e.previousElementSibling,r=O(n,`[data-pc-section="header"]`);return r?S(r,`data-p-disabled`)?this.findPrevHeader(r.parentElement):r:null},findFirstHeader(){return this.findNextHeader(this.$el.firstElementChild,!0)},findLastHeader(){return this.findPrevHeader(this.$el.lastElementChild,!0)},updateFocusedHeader(e){let{originalEvent:t,focusOnNext:n,selfCheck:r}=e,i=t.currentTarget.closest(`[data-pc-section="panel"]`),a=r?O(i,`[data-pc-section="header"]`):n?this.findNextHeader(i):this.findPrevHeader(i);a?this.changeFocusedHeader(t,a):n?this.onHeaderHomeKey(t):this.onHeaderEndKey(t)},changeActiveItem(e,t,n=!1){if(!this.isItemDisabled(t)){let r=this.isItemActive(t),i=r?`panel-close`:`panel-open`;this.activeItem=n?t:this.activeItem&&y(t,this.activeItem)?null:t,this.multiple&&(this.activeItems.some(e=>y(t,e))?this.activeItems=this.activeItems.filter(e=>!y(t,e)):this.activeItems.push(t)),this.changeExpandedKeys({item:t,expanded:!r}),this.$emit(i,{originalEvent:e,item:t})}},changeExpandedKeys({item:e,expanded:t=!1}){if(this.expandedKeys){let n={...this.expandedKeys};t?n[e.key]=!0:delete n[e.key],this.$emit(`update:expandedKeys`,n)}},changeFocusedHeader(e,t){t&&C(t)},getMenuItemProps(e,t){return{icon:f({class:[this.cx(`headerIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`headerIcon`,e,t)),label:f({class:this.cx(`headerLabel`)},this.getPTOptions(`headerLabel`,e,t))}}},components:{PanelMenuList:W,ChevronRightIcon:N,ChevronDownIcon:M}},q=[`id`],J=[`id`,`tabindex`,`aria-label`,`aria-expanded`,`aria-controls`,`aria-disabled`,`onClick`,`onKeydown`,`data-p-active`,`data-p-disabled`],Y=[`href`],X=[`id`,`aria-labelledby`];function Z(e,y,b,x,S,C){let w=i(`PanelMenuList`);return s(),p(`div`,f({id:e.$id,class:e.cx(`root`)},e.ptmi(`root`)),[(s(!0),p(m,null,n(e.model,(n,i)=>(s(),p(m,{key:C.getPanelKey(i)},[C.isItemVisible(n)?(s(),p(`div`,f({key:0,style:C.getItemProp(n,`style`),class:[e.cx(`panel`),C.getItemProp(n,`class`)]},{ref_for:!0},e.ptm(`panel`)),[h(`div`,f({id:C.getHeaderId(i),class:[e.cx(`header`,{item:n}),C.getItemProp(n,`headerClass`)],tabindex:C.isItemDisabled(n)?-1:e.tabindex,role:`button`,"aria-label":C.getItemLabel(n),"aria-expanded":C.isItemActive(n),"aria-controls":C.getContentId(i),"aria-disabled":C.isItemDisabled(n),onClick:e=>C.onHeaderClick(e,n),onKeydown:e=>C.onHeaderKeyDown(e,n)},{ref_for:!0},C.getPTOptions(`header`,n,i),{"data-p-active":C.isItemActive(n),"data-p-disabled":C.isItemDisabled(n)}),[h(`div`,f({class:e.cx(`headerContent`)},{ref_for:!0},C.getPTOptions(`headerContent`,n,i)),[e.$slots.item?(s(),u(l(e.$slots.item),{key:1,item:n,root:!0,active:C.isItemActive(n),hasSubmenu:C.isItemGroup(n),label:C.getItemLabel(n),props:C.getMenuItemProps(n,i)},null,8,[`item`,`active`,`hasSubmenu`,`label`,`props`])):(s(),p(`a`,f({key:0,href:C.getItemProp(n,`url`),class:e.cx(`headerLink`),tabindex:-1},{ref_for:!0},C.getPTOptions(`headerLink`,n,i)),[C.getItemProp(n,`items`)?c(e.$slots,`submenuicon`,{active:C.isItemActive(n)},()=>[(s(),u(l(C.isItemActive(n)?`ChevronDownIcon`:`ChevronRightIcon`),f({class:e.cx(`submenuIcon`)},{ref_for:!0},C.getPTOptions(`submenuIcon`,n,i)),null,16,[`class`]))],void 0,0):d(``,!0),e.$slots.headericon?(s(),u(l(e.$slots.headericon),{key:1,item:n,class:a([e.cx(`headerIcon`),C.getItemProp(n,`icon`)])},null,8,[`item`,`class`])):C.getItemProp(n,`icon`)?(s(),p(`span`,f({key:2,class:[e.cx(`headerIcon`),C.getItemProp(n,`icon`)]},{ref_for:!0},C.getPTOptions(`headerIcon`,n,i)),null,16)):d(``,!0),h(`span`,f({class:e.cx(`headerLabel`)},{ref_for:!0},C.getPTOptions(`headerLabel`,n,i)),r(C.getItemLabel(n)),17)],16,Y))],16)],16,J),g(v,f({name:`p-collapsible`},{ref_for:!0},e.ptm(`transition`)),{default:o(()=>[t(h(`div`,f({id:C.getContentId(i),class:e.cx(`contentContainer`),role:`region`,"aria-labelledby":C.getHeaderId(i)},{ref_for:!0},e.ptm(`contentContainer`)),[h(`div`,f({class:e.cx(`contentWrapper`)},{ref_for:!0},e.ptm(`contentWrapper`)),[C.getItemProp(n,`items`)?(s(),p(`div`,f({key:0,class:e.cx(`content`)},{ref_for:!0},e.ptm(`content`)),[g(w,{panelId:C.getPanelId(i),items:C.getItemProp(n,`items`),templates:e.$slots,expandedKeys:e.expandedKeys,onItemToggle:C.changeExpandedKeys,onHeaderFocus:C.updateFocusedHeader,pt:e.pt,unstyled:e.unstyled},null,8,[`panelId`,`items`,`templates`,`expandedKeys`,`onItemToggle`,`onHeaderFocus`,`pt`,`unstyled`])],16)):d(``,!0)],16)],16,X),[[_,C.isItemActive(n)]])]),_:2},1040)],16)):d(``,!0)],64))),128))],16,q)}var Q=A(K,[[`render`,Z]]);export{G as n,P as r,Q as t};