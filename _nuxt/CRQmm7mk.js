//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Bt as r,Dt as i,Gn as a,Hn as o,Ht as s,Jn as c,Nr as l,Rn as u,St as d,Un as f,Wn as p,Wt as m,X as h,Yn as g,_,br as v,c as y,dr as b,fr as x,hr as S,jn as C,ln as w,lr as T,m as E,mt as D,nr as O,pr as k,s as A,xt as j,yr as M}from"#entry";import{t as N}from"./zMEd-X4m.js";import{t as P}from"./Ew4VkwgB.js";import{t as F}from"./C8I1R7C6.js";var I=n.extend({name:`menu`,style:`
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
`,classes:{root:({props:e})=>[`p-menu p-component`,{"p-menu-overlay":e.popup}],start:`p-menu-start`,list:`p-menu-list`,submenuLabel:`p-menu-submenu-label`,separator:`p-menu-separator`,end:`p-menu-end`,item:({instance:e})=>[`p-menu-item`,{"p-focus":e.id===e.focusedOptionId,"p-disabled":e.disabled()}],itemContent:`p-menu-item-content`,itemLink:`p-menu-item-link`,itemIcon:`p-menu-item-icon`,itemLabel:`p-menu-item-label`}}),L={name:`BaseMenu`,extends:A,props:{popup:{type:Boolean,default:!1},model:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:I,provide(){return{$pcMenu:this,$parentInstance:this}}},R={name:`Menuitem`,hostName:`Menu`,extends:A,inheritAttrs:!1,emits:[`item-click`,`item-mousemove`],props:{item:null,templates:null,id:null,focusedOptionId:null,index:null},methods:{getItemProp(e,t){return e&&e.item?w(e.item[t]):void 0},getPTOptions(e){return this.ptm(e,{context:{item:this.item,index:this.index,focused:this.isItemFocused(),disabled:this.disabled()}})},isItemFocused(){return this.focusedOptionId===this.id},onItemClick(e){let t=this.getItemProp(this.item,`command`);t&&t({originalEvent:e,item:this.item.item}),this.$emit(`item-click`,{originalEvent:e,item:this.item,id:this.id})},onItemMouseMove(e){this.$emit(`item-mousemove`,{originalEvent:e,item:this.item,id:this.id})},visible(){return typeof this.item.visible==`function`?this.item.visible():this.item.visible!==!1},disabled(){return typeof this.item.disabled==`function`?this.item.disabled():this.item.disabled},label(){return typeof this.item.label==`function`?this.item.label():this.item.label},getMenuItemProps(e){return{action:O({class:this.cx(`itemLink`),tabindex:`-1`},this.getPTOptions(`itemLink`)),icon:O({class:[this.cx(`itemIcon`),e.icon]},this.getPTOptions(`itemIcon`)),label:O({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`))}}},computed:{dataP(){return m({focus:this.isItemFocused(),disabled:this.disabled()})}},directives:{ripple:y}},z=[`id`,`aria-label`,`aria-disabled`,`data-p-focused`,`data-p-disabled`,`data-p`],B=[`data-p`],V=[`href`,`target`],H=[`data-p`],U=[`data-p`];function W(e,n,r,i,s,c){let u=y;return c.visible()?(T(),a(`li`,O({key:0,id:r.id,class:[e.cx(`item`),r.item.class],role:`menuitem`,style:r.item.style,"aria-label":c.label(),"aria-disabled":c.disabled(),"data-p-focused":c.isItemFocused(),"data-p-disabled":c.disabled()||!1,"data-p":c.dataP},c.getPTOptions(`item`)),[o(`div`,O({class:e.cx(`itemContent`),onClick:n[0]||=e=>c.onItemClick(e),onMousemove:n[1]||=e=>c.onItemMouseMove(e),"data-p":c.dataP},c.getPTOptions(`itemContent`)),[r.templates.item?r.templates.item?(T(),f(S(r.templates.item),{key:1,item:r.item,label:c.label(),props:c.getMenuItemProps(r.item)},null,8,[`item`,`label`,`props`])):p(``,!0):v((T(),a(`a`,O({key:0,href:r.item.url,class:e.cx(`itemLink`),target:r.item.target,tabindex:`-1`},c.getPTOptions(`itemLink`)),[r.templates.itemicon?(T(),f(S(r.templates.itemicon),{key:0,item:r.item,class:t(e.cx(`itemIcon`))},null,8,[`item`,`class`])):r.item.icon?(T(),a(`span`,O({key:1,class:[e.cx(`itemIcon`),r.item.icon],"data-p":c.dataP},c.getPTOptions(`itemIcon`)),null,16,H)):p(``,!0),o(`span`,O({class:e.cx(`itemLabel`),"data-p":c.dataP},c.getPTOptions(`itemLabel`)),l(c.label()),17,U)],16,V)),[[u]])],16,B)],16,z)):p(``,!0)}var G=_(R,[[`render`,W]]),K=e({default:()=>Q}),q={name:`Menu`,extends:L,inheritAttrs:!1,emits:[`show`,`hide`,`focus`,`blur`],data(){return{overlayVisible:!1,focused:!1,focusedOptionIndex:-1,selectedOptionIndex:-1}},target:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,list:null,mounted(){this.popup||(this.bindResizeListener(),this.bindOutsideClickListener())},beforeUnmount(){this.unbindResizeListener(),this.unbindOutsideClickListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.target=null,this.container&&this.autoZIndex&&N.clear(this.container),this.container=null},methods:{itemClick(e){let t=e.item;this.disabled(t)||(t.command&&t.command(e),this.overlayVisible&&this.hide(),!this.popup&&this.focusedOptionIndex!==e.id&&(this.focusedOptionIndex=e.id))},itemMouseMove(e){this.focused&&(this.focusedOptionIndex=e.id)},onListFocus(e){this.focused=!0,!this.popup&&this.changeFocusedOptionIndex(0),this.$emit(`focus`,e)},onListBlur(e){this.focused=!1,this.focusedOptionIndex=-1,this.$emit(`blur`,e)},onListKeyDown(e){switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Escape`:this.popup&&(i(this.target),this.hide());case`Tab`:this.overlayVisible&&this.hide()}},onArrowDownKey(e){let t=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()},onArrowUpKey(e){if(e.altKey&&this.popup)i(this.target),this.hide(),e.preventDefault();else{let t=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(t),e.preventDefault()}},onHomeKey(e){this.changeFocusedOptionIndex(0),e.preventDefault()},onEndKey(e){this.changeFocusedOptionIndex(j(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`).length-1),e.preventDefault()},onEnterKey(e){let t=s(this.list,`li[id="${this.focusedOptionIndex}"]`),n=t&&s(t,`a[data-pc-section="itemlink"]`);this.popup&&i(this.target),n?n.click():t&&t.click(),e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},findNextOptionIndex(e){let t=[...j(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t+1:0},findPrevOptionIndex(e){let t=[...j(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t-1:0},changeFocusedOptionIndex(e){let t=j(this.container,`li[data-pc-section="item"][data-p-disabled="false"]`),n=e>=t.length?t.length-1:e<0?0:e;n>-1&&(this.focusedOptionIndex=t[n].getAttribute(`id`))},toggle(e,t){this.overlayVisible?this.hide():this.show(e,t)},show(e,t){this.overlayVisible=!0,this.target=t??e.currentTarget},hide(){this.overlayVisible=!1,this.target=null},onEnter(e){D(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.bindOutsideClickListener(),this.bindResizeListener(),this.bindScrollListener(),this.autoZIndex&&N.set(`menu`,e,this.baseZIndex||this.$primevue.config.zIndex.menu),this.popup&&i(this.list),this.$emit(`show`)},onLeave(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindScrollListener(),this.$emit(`hide`)},onAfterLeave(e){this.autoZIndex&&N.clear(e)},alignOverlay(){h(this.container,this.target),r(this.target)>r(this.container)&&(this.container.style.minWidth=r(this.target)+`px`)},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=this.container&&!this.container.contains(e.target),n=!this.target||this.target!==e.target&&!this.target.contains(e.target);this.overlayVisible&&t&&n?this.hide():!this.popup&&t&&n&&(this.focusedOptionIndex=-1)},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new E(this.target,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!d()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},visible(e){return typeof e.visible==`function`?e.visible():e.visible!==!1},disabled(e){return typeof e.disabled==`function`?e.disabled():e.disabled},label(e){return typeof e.label==`function`?e.label():e.label},onOverlayClick(e){P.emit(`overlay-click`,{originalEvent:e,target:this.target})},containerRef(e){this.container=e},listRef(e){this.list=e}},computed:{focusedOptionId(){return this.focusedOptionIndex===-1?null:this.focusedOptionIndex},dataP(){return m({popup:this.popup})}},components:{PVMenuitem:G,Portal:F}},J=[`id`,`data-p`],Y=[`id`,`tabindex`,`aria-activedescendant`,`aria-label`,`aria-labelledby`],X=[`id`];function Z(e,t,n,r,i,s){let d=k(`PVMenuitem`),m=k(`Portal`);return T(),f(m,{appendTo:e.appendTo,disabled:!e.popup},{default:M(()=>[g(C,O({name:`p-anchored-overlay`,onEnter:s.onEnter,onLeave:s.onLeave,onAfterLeave:s.onAfterLeave},e.ptm(`transition`)),{default:M(()=>[!e.popup||i.overlayVisible?(T(),a(`div`,O({key:0,ref:s.containerRef,id:e.$id,class:e.cx(`root`),onClick:t[3]||=(...e)=>s.onOverlayClick&&s.onOverlayClick(...e),"data-p":s.dataP},e.ptmi(`root`)),[e.$slots.start?(T(),a(`div`,O({key:0,class:e.cx(`start`)},e.ptm(`start`)),[x(e.$slots,`start`)],16)):p(``,!0),o(`ul`,O({ref:s.listRef,id:e.$id+`_list`,class:e.cx(`list`),role:`menu`,tabindex:e.tabindex,"aria-activedescendant":i.focused?s.focusedOptionId:void 0,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,onFocus:t[0]||=(...e)=>s.onListFocus&&s.onListFocus(...e),onBlur:t[1]||=(...e)=>s.onListBlur&&s.onListBlur(...e),onKeydown:t[2]||=(...e)=>s.onListKeyDown&&s.onListKeyDown(...e)},e.ptm(`list`)),[(T(!0),a(u,null,b(e.model,(t,n)=>(T(),a(u,{key:s.label(t)+n.toString()},[t.items&&s.visible(t)&&!t.separator?(T(),a(u,{key:0},[t.items?(T(),a(`li`,O({key:0,id:e.$id+`_`+n,class:[e.cx(`submenuLabel`),t.class],role:`none`},{ref_for:!0},e.ptm(`submenuLabel`)),[x(e.$slots,e.$slots.submenulabel?`submenulabel`:`submenuheader`,{item:t},()=>[c(l(s.label(t)),1)])],16,X)):p(``,!0),(T(!0),a(u,null,b(t.items,(r,i)=>(T(),a(u,{key:r.label+n+`_`+i},[s.visible(r)&&!r.separator?(T(),f(d,{key:0,id:e.$id+`_`+n+`_`+i,item:r,templates:e.$slots,focusedOptionId:s.focusedOptionId,unstyled:e.unstyled,onItemClick:s.itemClick,onItemMousemove:s.itemMouseMove,pt:e.pt},null,8,[`id`,`item`,`templates`,`focusedOptionId`,`unstyled`,`onItemClick`,`onItemMousemove`,`pt`])):s.visible(r)&&r.separator?(T(),a(`li`,O({key:`separator`+n+i,class:[e.cx(`separator`),t.class],style:r.style,role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16)):p(``,!0)],64))),128))],64)):s.visible(t)&&t.separator?(T(),a(`li`,O({key:`separator`+n.toString(),class:[e.cx(`separator`),t.class],style:t.style,role:`separator`},{ref_for:!0},e.ptm(`separator`)),null,16)):(T(),f(d,{key:s.label(t)+n.toString(),id:e.$id+`_`+n,item:t,index:n,templates:e.$slots,focusedOptionId:s.focusedOptionId,unstyled:e.unstyled,onItemClick:s.itemClick,onItemMousemove:s.itemMouseMove,pt:e.pt},null,8,[`id`,`item`,`index`,`templates`,`focusedOptionId`,`unstyled`,`onItemClick`,`onItemMousemove`,`pt`]))],64))),128))],16,Y),e.$slots.end?(T(),a(`div`,O({key:1,class:e.cx(`end`)},e.ptm(`end`)),[x(e.$slots,`end`)],16)):p(``,!0)],16,J)):p(``,!0)]),_:3},16,[`onEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`,`disabled`])}var Q=_(q,[[`render`,Z]]);export{K as n,I as r,Q as t};