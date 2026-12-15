//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{$t as t,Ar as n,B as r,Dt as i,Fn as a,Gn as o,Hn as s,Ht as c,Nr as l,Rn as u,Un as d,Wn as f,Yn as p,Yt as m,_ as h,br as g,c as _,cn as v,dr as y,dt as b,fn as x,fr as S,hr as C,jn as w,ln as T,lr as E,nr as D,pr as O,s as k,sn as A,yr as j}from"#entry";import{t as M}from"./BIC9gvSc.js";import{t as N}from"./gw4eq4RD.js";var P=r.extend({name:`panelmenu`,style:`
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
`,classes:{root:`p-panelmenu p-component`,panel:`p-panelmenu-panel`,header:({instance:e,item:t})=>[`p-panelmenu-header`,{"p-panelmenu-header-active":e.isItemActive(t)&&!!t.items,"p-disabled":e.isItemDisabled(t)}],headerContent:`p-panelmenu-header-content`,headerLink:`p-panelmenu-header-link`,headerIcon:`p-panelmenu-header-icon`,headerLabel:`p-panelmenu-header-label`,contentContainer:`p-panelmenu-content-container`,contentWrapper:`p-panelmenu-content-wrapper`,content:`p-panelmenu-content`,rootList:`p-panelmenu-root-list`,item:({instance:e,processedItem:t})=>[`p-panelmenu-item`,{"p-focus":e.isItemFocused(t),"p-disabled":e.isItemDisabled(t)}],itemContent:`p-panelmenu-item-content`,itemLink:`p-panelmenu-item-link`,itemIcon:`p-panelmenu-item-icon`,itemLabel:`p-panelmenu-item-label`,submenuIcon:`p-panelmenu-submenu-icon`,submenu:`p-panelmenu-submenu`,separator:`p-menuitem-separator`}}),F={name:`BasePanelMenu`,extends:k,props:{model:{type:Array,default:null},expandedKeys:{type:Object,default:null},multiple:{type:Boolean,default:!1},tabindex:{type:Number,default:0}},style:P,provide(){return{$pcPanelMenu:this,$parentInstance:this}}},I={name:`PanelMenuSub`,hostName:`PanelMenu`,extends:k,emits:[`item-toggle`,`item-mousemove`],props:{panelId:{type:String,default:null},focusedItemId:{type:String,default:null},items:{type:Array,default:null},level:{type:Number,default:0},templates:{type:Object,default:null},activeItemPath:{type:Object,default:null},tabindex:{type:Number,default:-1}},methods:{getItemId(e){return`${this.panelId}_${e.key}`},getItemKey(e){return this.getItemId(e)},getItemProp(e,t,n){return e&&e.item?T(e.item[t],n):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getPTOptions(e,t,n){return this.ptm(e,{context:{item:t.item,index:n,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t)}})},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.key)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return this.focusedItemId===this.getItemId(e)},isItemGroup(e){return x(e.items)},onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.$emit(`item-toggle`,{processedItem:t,expanded:!this.isItemActive(t)})},onItemToggle(e){this.$emit(`item-toggle`,e)},onItemMouseMove(e,t){this.$emit(`item-mousemove`,{originalEvent:e,processedItem:t})},getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length},getAriaPosInset(e){return e-this.items.slice(0,e).filter(e=>this.isItemVisible(e)&&this.getItemProp(e,`separator`)).length+1},getMenuItemProps(e,t){return{action:D({class:this.cx(`itemLink`),tabindex:-1},this.getPTOptions(`itemLink`,e,t)),icon:D({class:[this.cx(`itemIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`itemIcon`,e,t)),label:D({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,t)),submenuicon:D({class:this.cx(`submenuIcon`)},this.getPTOptions(`submenuicon`,e,t))}}},components:{ChevronRightIcon:N,ChevronDownIcon:M},directives:{ripple:_}},L=[`tabindex`],R=[`id`,`aria-label`,`aria-expanded`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-focused`,`data-p-disabled`],z=[`onClick`,`onMousemove`],B=[`href`,`target`];function V(e,t,r,i,c,m){let h=O(`PanelMenuSub`,!0),v=_;return E(),o(`ul`,{class:n(e.cx(`submenu`)),tabindex:r.tabindex},[(E(!0),o(u,null,y(r.items,(i,c)=>(E(),o(u,{key:m.getItemKey(i)},[m.isItemVisible(i)&&!m.getItemProp(i,`separator`)?(E(),o(`li`,D({key:0,id:m.getItemId(i),class:[e.cx(`item`,{processedItem:i}),m.getItemProp(i,`class`)],style:m.getItemProp(i,`style`),role:`treeitem`,"aria-label":m.getItemLabel(i),"aria-expanded":m.isItemGroup(i)?m.isItemActive(i):void 0,"aria-level":r.level+1,"aria-setsize":m.getAriaSetSize(),"aria-posinset":m.getAriaPosInset(c)},{ref_for:!0},m.getPTOptions(`item`,i,c),{"data-p-focused":m.isItemFocused(i),"data-p-disabled":m.isItemDisabled(i)}),[s(`div`,D({class:e.cx(`itemContent`),onClick:e=>m.onItemClick(e,i),onMousemove:e=>m.onItemMouseMove(e,i)},{ref_for:!0},m.getPTOptions(`itemContent`,i,c)),[r.templates.item?(E(),d(C(r.templates.item),{key:1,item:i.item,root:!1,active:m.isItemActive(i),hasSubmenu:m.isItemGroup(i),label:m.getItemLabel(i),props:m.getMenuItemProps(i,c)},null,8,[`item`,`active`,`hasSubmenu`,`label`,`props`])):g((E(),o(`a`,D({key:0,href:m.getItemProp(i,`url`),class:e.cx(`itemLink`),target:m.getItemProp(i,`target`),tabindex:`-1`},{ref_for:!0},m.getPTOptions(`itemLink`,i,c)),[m.isItemGroup(i)?(E(),o(u,{key:0},[r.templates.submenuicon?(E(),d(C(r.templates.submenuicon),D({key:0,class:e.cx(`submenuIcon`),active:m.isItemActive(i)},{ref_for:!0},m.getPTOptions(`submenuIcon`,i,c)),null,16,[`class`,`active`])):(E(),d(C(m.isItemActive(i)?`ChevronDownIcon`:`ChevronRightIcon`),D({key:1,class:e.cx(`submenuIcon`)},{ref_for:!0},m.getPTOptions(`submenuIcon`,i,c)),null,16,[`class`]))],64)):f(``,!0),r.templates.itemicon?(E(),d(C(r.templates.itemicon),{key:1,item:i.item,class:n(e.cx(`itemIcon`))},null,8,[`item`,`class`])):m.getItemProp(i,`icon`)?(E(),o(`span`,D({key:2,class:[e.cx(`itemIcon`),m.getItemProp(i,`icon`)]},{ref_for:!0},m.getPTOptions(`itemIcon`,i,c)),null,16)):f(``,!0),s(`span`,D({class:e.cx(`itemLabel`)},{ref_for:!0},m.getPTOptions(`itemLabel`,i,c)),l(m.getItemLabel(i)),17)],16,B)),[[v]])],16,z),p(w,D({name:`p-collapsible`},{ref_for:!0},e.ptm(`transition`),{persisted:``}),{default:j(()=>[g(s(`div`,D({class:e.cx(`contentContainer`)},{ref_for:!0},e.ptm(`contentContainer`)),[s(`div`,D({class:e.cx(`contentWrapper`)},{ref_for:!0},e.ptm(`contentWrapper`)),[m.isItemVisible(i)&&m.isItemGroup(i)?(E(),d(h,D({key:0,id:m.getItemId(i)+`_list`,role:`group`,panelId:r.panelId,focusedItemId:r.focusedItemId,items:i.items,level:r.level+1,templates:r.templates,activeItemPath:r.activeItemPath,onItemToggle:m.onItemToggle,onItemMousemove:t[0]||=t=>e.$emit(`item-mousemove`,t),pt:e.pt,unstyled:e.unstyled},{ref_for:!0},e.ptm(`submenu`)),null,16,[`id`,`panelId`,`focusedItemId`,`items`,`level`,`templates`,`activeItemPath`,`onItemToggle`,`pt`,`unstyled`])):f(``,!0)],16)],16),[[a,m.isItemActive(i)]])]),_:2},1040)],16,R)):f(``,!0),m.isItemVisible(i)&&m.getItemProp(i,`separator`)?(E(),o(`li`,D({key:1,style:m.getItemProp(i,`style`),class:[e.cx(`separator`),m.getItemProp(i,`class`)],role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16)):f(``,!0)],64))),128))],10,L)}var H={name:`PanelMenuList`,hostName:`PanelMenu`,extends:k,emits:[`item-toggle`,`header-focus`],props:{panelId:{type:String,default:null},items:{type:Array,default:null},templates:{type:Object,default:null},expandedKeys:{type:Object,default:null}},searchTimeout:null,searchValue:null,data(){return{focused:!1,focusedItem:null,activeItemPath:[]}},watch:{expandedKeys(e){this.autoUpdateActiveItemPath(e)}},created(){this.autoUpdateActiveItemPath(this.expandedKeys)},methods:{getItemProp(e,t){return e&&e.item?T(e.item[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemActive(e){return this.activeItemPath.some(t=>t.key===e.parentKey)},isItemGroup(e){return x(e.items)},onFocus(e){this.focused=!0,this.focusedItem=this.focusedItem||(this.isElementInPanel(e,e.relatedTarget)?this.findFirstItem():this.findLastItem())},onBlur(){this.focused=!1,this.focusedItem=null,this.searchValue=``},onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:case`Tab`:case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&m(e.key)&&this.searchItems(e,e.key)}},onArrowDownKey(e){let t=x(this.focusedItem)?this.findNextItem(this.focusedItem):this.findFirstItem();this.changeFocusedItem({originalEvent:e,processedItem:t,focusOnNext:!0}),e.preventDefault()},onArrowUpKey(e){let t=x(this.focusedItem)?this.findPrevItem(this.focusedItem):this.findLastItem();this.changeFocusedItem({originalEvent:e,processedItem:t,selfCheck:!0}),e.preventDefault()},onArrowLeftKey(e){x(this.focusedItem)&&(this.activeItemPath.some(e=>e.key===this.focusedItem.key)?this.activeItemPath=this.activeItemPath.filter(e=>e.key!==this.focusedItem.key):this.focusedItem=x(this.focusedItem.parent)?this.focusedItem.parent:this.focusedItem,e.preventDefault())},onArrowRightKey(e){x(this.focusedItem)&&(this.isItemGroup(this.focusedItem)&&(this.activeItemPath.some(e=>e.key===this.focusedItem.key)?this.onArrowDownKey(e):(this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==this.focusedItem.parentKey),this.activeItemPath.push(this.focusedItem))),e.preventDefault())},onHomeKey(e){this.changeFocusedItem({originalEvent:e,processedItem:this.findFirstItem(),allowHeaderFocus:!1}),e.preventDefault()},onEndKey(e){this.changeFocusedItem({originalEvent:e,processedItem:this.findLastItem(),focusOnNext:!0,allowHeaderFocus:!1}),e.preventDefault()},onEnterKey(e){if(x(this.focusedItem)){let e=c(this.$el,`li[id="${this.focusedItemId}"]`),t=e&&(c(e,`[data-pc-section="itemlink"]`)||c(e,`a,button`));t?t.click():e&&e.click()}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onItemToggle(e){let{processedItem:t,expanded:n}=e;this.expandedKeys?this.$emit(`item-toggle`,{item:t.item,expanded:n}):(this.activeItemPath=this.activeItemPath.filter(e=>e.parentKey!==t.parentKey),n&&this.activeItemPath.push(t)),this.focusedItem=t,i(this.$el)},onItemMouseMove(e){this.focused&&(this.focusedItem=e.processedItem)},isElementInPanel(e,t){let n=e.currentTarget.closest(`[data-pc-section="panel"]`);return n&&n.contains(t)},isItemMatched(e){return this.isValidItem(e)&&this.getItemLabel(e)?.toLocaleLowerCase(this.searchLocale).startsWith(this.searchValue.toLocaleLowerCase(this.searchLocale))},isVisibleItem(e){return!!e&&(e.level===0||this.isItemActive(e))&&this.isItemVisible(e)},isValidItem(e){return!!e&&!this.isItemDisabled(e)&&!this.getItemProp(e,`separator`)},findFirstItem(){return this.visibleItems.find(e=>this.isValidItem(e))},findLastItem(){return t(this.visibleItems,e=>this.isValidItem(e))},findNextItem(e){let t=this.visibleItems.findIndex(t=>t.key===e.key);return(t<this.visibleItems.length-1?this.visibleItems.slice(t+1).find(e=>this.isValidItem(e)):void 0)||e},findPrevItem(e){let n=this.visibleItems.findIndex(t=>t.key===e.key);return(n>0?t(this.visibleItems.slice(0,n),e=>this.isValidItem(e)):void 0)||e},searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=null,r=!1;if(x(this.focusedItem)){let e=this.visibleItems.findIndex(e=>e.key===this.focusedItem.key);n=this.visibleItems.slice(e).find(e=>this.isItemMatched(e)),n=v(n)?this.visibleItems.slice(0,e).find(e=>this.isItemMatched(e)):n}else n=this.visibleItems.find(e=>this.isItemMatched(e));return x(n)&&(r=!0),v(n)&&v(this.focusedItem)&&(n=this.findFirstItem()),x(n)&&this.changeFocusedItem({originalEvent:e,processedItem:n,allowHeaderFocus:!1}),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedItem(e){let{originalEvent:t,processedItem:n,focusOnNext:r,selfCheck:i,allowHeaderFocus:a=!0}=e;x(this.focusedItem)&&this.focusedItem.key!==n.key?(this.focusedItem=n,this.scrollInView()):a&&this.$emit(`header-focus`,{originalEvent:t,focusOnNext:r,selfCheck:i})},scrollInView(){let e=c(this.$el,`li[id="${this.focusedItemId}"]`);e&&e.scrollIntoView&&e.scrollIntoView({block:`nearest`,inline:`start`})},autoUpdateActiveItemPath(e){this.activeItemPath=Object.entries(e||{}).reduce((e,[t,n])=>{if(n){let n=this.findProcessedItemByItemKey(t);n&&e.push(n)}return e},[])},findProcessedItemByItemKey(e,t,n=0){if(t||=n===0&&this.processedItems,!t)return null;for(let r=0;r<t.length;r++){let i=t[r];if(this.getItemProp(i,`key`)===e)return i;let a=this.findProcessedItemByItemKey(e,i.items,n+1);if(a)return a}},createProcessedItems(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={item:e,index:a,level:t,key:o,parent:n,parentKey:r};s.items=this.createProcessedItems(e.items,t+1,s,o),i.push(s)}),i},flatItems(e,t=[]){return e&&e.forEach(e=>{this.isVisibleItem(e)&&(t.push(e),this.flatItems(e.items,t))}),t}},computed:{processedItems(){return this.createProcessedItems(this.items||[])},visibleItems(){return this.flatItems(this.processedItems)},focusedItemId(){return x(this.focusedItem)?`${this.panelId}_${this.focusedItem.key}`:null}},components:{PanelMenuSub:h(I,[[`render`,V]])}};function U(e,t,n,r,i,a){let o=O(`PanelMenuSub`);return E(),d(o,D({id:n.panelId+`_list`,class:e.cx(`rootList`),role:`tree`,tabindex:-1,"aria-activedescendant":i.focused?a.focusedItemId:void 0,panelId:n.panelId,focusedItemId:i.focused?a.focusedItemId:void 0,items:a.processedItems,templates:n.templates,activeItemPath:i.activeItemPath,onFocus:a.onFocus,onBlur:a.onBlur,onKeydown:a.onKeyDown,onItemToggle:a.onItemToggle,onItemMousemove:a.onItemMouseMove,pt:e.pt,unstyled:e.unstyled},e.ptm(`rootList`)),null,16,[`id`,`class`,`aria-activedescendant`,`panelId`,`focusedItemId`,`items`,`templates`,`activeItemPath`,`onFocus`,`onBlur`,`onKeydown`,`onItemToggle`,`onItemMousemove`,`pt`,`unstyled`])}var W=h(H,[[`render`,U]]),G=e({default:()=>Q}),K={name:`PanelMenu`,extends:F,inheritAttrs:!1,emits:[`update:expandedKeys`,`panel-open`,`panel-close`],data(){return{activeItem:null,activeItems:[]}},methods:{getItemProp(e,t){return e?T(e[t]):void 0},getItemLabel(e){return this.getItemProp(e,`label`)},getPTOptions(e,t,n){return this.ptm(e,{context:{index:n,active:this.isItemActive(t),focused:this.isItemFocused(t),disabled:this.isItemDisabled(t)}})},isItemActive(e){return this.expandedKeys?this.expandedKeys[this.getItemProp(e,`key`)]:this.multiple?this.activeItems.some(t=>A(e,t)):A(e,this.activeItem)},isItemVisible(e){return this.getItemProp(e,`visible`)!==!1},isItemDisabled(e){return this.getItemProp(e,`disabled`)},isItemFocused(e){return A(e,this.activeItem)},isItemGroup(e){return x(e.items)},getPanelId(e){return`${this.$id}_${e}`},getPanelKey(e){return this.getPanelId(e)},getHeaderId(e){return`${this.getPanelId(e)}_header`},getContentId(e){return`${this.getPanelId(e)}_content`},onHeaderClick(e,t){this.isItemDisabled(t)?e.preventDefault():(t.command&&t.command({originalEvent:e,item:t}),this.changeActiveItem(e,t),i(e.currentTarget))},onHeaderKeyDown(e,t){switch(e.code){case`ArrowDown`:this.onHeaderArrowDownKey(e);break;case`ArrowUp`:this.onHeaderArrowUpKey(e);break;case`Home`:this.onHeaderHomeKey(e);break;case`End`:this.onHeaderEndKey(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onHeaderEnterKey(e,t)}},onHeaderArrowDownKey(e){let t=b(e.currentTarget,`data-p-active`)===!0?c(e.currentTarget.nextElementSibling,`[data-pc-section="rootlist"]`):null;t?i(t):this.updateFocusedHeader({originalEvent:e,focusOnNext:!0}),e.preventDefault()},onHeaderArrowUpKey(e){let t=this.findPrevHeader(e.currentTarget.parentElement)||this.findLastHeader(),n=b(t,`data-p-active`)===!0?c(t.nextElementSibling,`[data-pc-section="rootlist"]`):null;n?i(n):this.updateFocusedHeader({originalEvent:e,focusOnNext:!1}),e.preventDefault()},onHeaderHomeKey(e){this.changeFocusedHeader(e,this.findFirstHeader()),e.preventDefault()},onHeaderEndKey(e){this.changeFocusedHeader(e,this.findLastHeader()),e.preventDefault()},onHeaderEnterKey(e,t){let n=c(e.currentTarget,`[data-pc-section="headerlink"]`);n?n.click():this.onHeaderClick(e,t),e.preventDefault()},findNextHeader(e,t=!1){let n=t?e:e.nextElementSibling,r=c(n,`[data-pc-section="header"]`);return r?b(r,`data-p-disabled`)?this.findNextHeader(r.parentElement):r:null},findPrevHeader(e,t=!1){let n=t?e:e.previousElementSibling,r=c(n,`[data-pc-section="header"]`);return r?b(r,`data-p-disabled`)?this.findPrevHeader(r.parentElement):r:null},findFirstHeader(){return this.findNextHeader(this.$el.firstElementChild,!0)},findLastHeader(){return this.findPrevHeader(this.$el.lastElementChild,!0)},updateFocusedHeader(e){let{originalEvent:t,focusOnNext:n,selfCheck:r}=e,i=t.currentTarget.closest(`[data-pc-section="panel"]`),a=r?c(i,`[data-pc-section="header"]`):n?this.findNextHeader(i):this.findPrevHeader(i);a?this.changeFocusedHeader(t,a):n?this.onHeaderHomeKey(t):this.onHeaderEndKey(t)},changeActiveItem(e,t,n=!1){if(!this.isItemDisabled(t)){let r=this.isItemActive(t),i=r?`panel-close`:`panel-open`;this.activeItem=n?t:this.activeItem&&A(t,this.activeItem)?null:t,this.multiple&&(this.activeItems.some(e=>A(t,e))?this.activeItems=this.activeItems.filter(e=>!A(t,e)):this.activeItems.push(t)),this.changeExpandedKeys({item:t,expanded:!r}),this.$emit(i,{originalEvent:e,item:t})}},changeExpandedKeys({item:e,expanded:t=!1}){if(this.expandedKeys){let n={...this.expandedKeys};t?n[e.key]=!0:delete n[e.key],this.$emit(`update:expandedKeys`,n)}},changeFocusedHeader(e,t){t&&i(t)},getMenuItemProps(e,t){return{icon:D({class:[this.cx(`headerIcon`),this.getItemProp(e,`icon`)]},this.getPTOptions(`headerIcon`,e,t)),label:D({class:this.cx(`headerLabel`)},this.getPTOptions(`headerLabel`,e,t))}}},components:{PanelMenuList:W,ChevronRightIcon:N,ChevronDownIcon:M}},q=[`id`],J=[`id`,`tabindex`,`aria-label`,`aria-expanded`,`aria-controls`,`aria-disabled`,`onClick`,`onKeydown`,`data-p-active`,`data-p-disabled`],Y=[`href`],X=[`id`,`aria-labelledby`];function Z(e,t,r,i,c,m){let h=O(`PanelMenuList`);return E(),o(`div`,D({id:e.$id,class:e.cx(`root`)},e.ptmi(`root`)),[(E(!0),o(u,null,y(e.model,(t,r)=>(E(),o(u,{key:m.getPanelKey(r)},[m.isItemVisible(t)?(E(),o(`div`,D({key:0,style:m.getItemProp(t,`style`),class:[e.cx(`panel`),m.getItemProp(t,`class`)]},{ref_for:!0},e.ptm(`panel`)),[s(`div`,D({id:m.getHeaderId(r),class:[e.cx(`header`,{item:t}),m.getItemProp(t,`headerClass`)],tabindex:m.isItemDisabled(t)?-1:e.tabindex,role:`button`,"aria-label":m.getItemLabel(t),"aria-expanded":m.isItemActive(t),"aria-controls":m.getContentId(r),"aria-disabled":m.isItemDisabled(t),onClick:e=>m.onHeaderClick(e,t),onKeydown:e=>m.onHeaderKeyDown(e,t)},{ref_for:!0},m.getPTOptions(`header`,t,r),{"data-p-active":m.isItemActive(t),"data-p-disabled":m.isItemDisabled(t)}),[s(`div`,D({class:e.cx(`headerContent`)},{ref_for:!0},m.getPTOptions(`headerContent`,t,r)),[e.$slots.item?(E(),d(C(e.$slots.item),{key:1,item:t,root:!0,active:m.isItemActive(t),hasSubmenu:m.isItemGroup(t),label:m.getItemLabel(t),props:m.getMenuItemProps(t,r)},null,8,[`item`,`active`,`hasSubmenu`,`label`,`props`])):(E(),o(`a`,D({key:0,href:m.getItemProp(t,`url`),class:e.cx(`headerLink`),tabindex:-1},{ref_for:!0},m.getPTOptions(`headerLink`,t,r)),[m.getItemProp(t,`items`)?S(e.$slots,`submenuicon`,{active:m.isItemActive(t)},()=>[(E(),d(C(m.isItemActive(t)?`ChevronDownIcon`:`ChevronRightIcon`),D({class:e.cx(`submenuIcon`)},{ref_for:!0},m.getPTOptions(`submenuIcon`,t,r)),null,16,[`class`]))],void 0,0):f(``,!0),e.$slots.headericon?(E(),d(C(e.$slots.headericon),{key:1,item:t,class:n([e.cx(`headerIcon`),m.getItemProp(t,`icon`)])},null,8,[`item`,`class`])):m.getItemProp(t,`icon`)?(E(),o(`span`,D({key:2,class:[e.cx(`headerIcon`),m.getItemProp(t,`icon`)]},{ref_for:!0},m.getPTOptions(`headerIcon`,t,r)),null,16)):f(``,!0),s(`span`,D({class:e.cx(`headerLabel`)},{ref_for:!0},m.getPTOptions(`headerLabel`,t,r)),l(m.getItemLabel(t)),17)],16,Y))],16)],16,J),p(w,D({name:`p-collapsible`},{ref_for:!0},e.ptm(`transition`),{persisted:``}),{default:j(()=>[g(s(`div`,D({id:m.getContentId(r),class:e.cx(`contentContainer`),role:`region`,"aria-labelledby":m.getHeaderId(r)},{ref_for:!0},e.ptm(`contentContainer`)),[s(`div`,D({class:e.cx(`contentWrapper`)},{ref_for:!0},e.ptm(`contentWrapper`)),[m.getItemProp(t,`items`)?(E(),o(`div`,D({key:0,class:e.cx(`content`)},{ref_for:!0},e.ptm(`content`)),[p(h,{panelId:m.getPanelId(r),items:m.getItemProp(t,`items`),templates:e.$slots,expandedKeys:e.expandedKeys,onItemToggle:m.changeExpandedKeys,onHeaderFocus:m.updateFocusedHeader,pt:e.pt,unstyled:e.unstyled},null,8,[`panelId`,`items`,`templates`,`expandedKeys`,`onItemToggle`,`onHeaderFocus`,`pt`,`unstyled`])],16)):f(``,!0)],16)],16,X),[[a,m.isItemActive(t)]])]),_:2},1040)],16)):f(``,!0)],64))),128))],16,q)}var Q=h(K,[[`render`,Z]]);export{G as n,P as r,Q as t};