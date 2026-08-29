import{n as e}from"./hePW80VL.js";import{$ as t,B as n,H as r,Mt as i,R as a,W as o,d as s,k as c,p as l,r as u,u as d,y as f}from"./C0jfPRRZ.js";import{Mt as p,U as m,r as h,t as g,ut as _}from"./BEu0NvCe.js";import{t as v}from"./B3y-1iNV.js";import{t as y}from"./BDNMzG2s.js";import{i as b}from"#entry";var x=h.extend({name:`dock`,style:`
    .p-dock {
        position: absolute;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        pointer-events: none;
    }

    .p-dock-list-container {
        display: flex;
        pointer-events: auto;
        background: dt('dock.background');
        border: 1px solid dt('dock.border.color');
        padding: dt('dock.padding');
        border-radius: dt('dock.border.radius');
    }

    .p-dock-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: center;
        outline: 0 none;
    }

    .p-dock-item {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        will-change: transform;
        padding: dt('dock.item.padding');
        border-radius: dt('dock.item.border.radius');
    }

    .p-dock-item.p-focus {
        box-shadow: dt('dock.item.focus.ring.shadow');
        outline: dt('dock.item.focus.ring.width') dt('dock.item.focus.ring.style') dt('dock.item.focus.ring.color');
        outline-offset: dt('dock.item.focus.ring.offset');
    }

    .p-dock-item-link {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        cursor: default;
        width: dt('dock.item.size');
        height: dt('dock.item.size');
    }

    .p-dock-top {
        left: 0;
        top: 0;
        width: 100%;
    }

    .p-dock-bottom {
        left: 0;
        bottom: 0;
        width: 100%;
    }

    .p-dock-right {
        right: 0;
        top: 0;
        height: 100%;
    }

    .p-dock-right .p-dock-list {
        flex-direction: column;
    }

    .p-dock-left {
        left: 0;
        top: 0;
        height: 100%;
    }

    .p-dock-left .p-dock-list {
        flex-direction: column;
    }

    .p-dock-mobile.p-dock-top .p-dock-list-container,
    .p-dock-mobile.p-dock-bottom .p-dock-list-container {
        overflow-x: auto;
        width: 100%;
    }

    .p-dock-mobile.p-dock-top .p-dock-list-container .p-dock-list,
    .p-dock-mobile.p-dock-bottom .p-dock-list-container .p-dock-list {
        margin: 0 auto;
    }

    .p-dock-mobile.p-dock-left .p-dock-list-container,
    .p-dock-mobile.p-dock-right .p-dock-list-container {
        overflow-y: auto;
        height: 100%;
    }

    .p-dock-mobile.p-dock-left .p-dock-list-container .p-dock-list,
    .p-dock-mobile.p-dock-right .p-dock-list-container .p-dock-list {
        margin: auto 0;
    }

    .p-dock-mobile .p-dock-list .p-dock-item {
        transform: none;
        margin: 0;
    }
`,classes:{root:({instance:e,props:t})=>[`p-dock p-component`,`p-dock-${t.position}`,{"p-dock-mobile":e.queryMatches}],listContainer:`p-dock-list-container`,list:`p-dock-list`,item:({instance:e,processedItem:t,id:n})=>[`p-dock-item`,{"p-focus":e.isItemActive(n),"p-disabled":e.disabled(t)}],itemContent:`p-dock-item-content`,itemLink:`p-dock-item-link`,itemIcon:`p-dock-item-icon`}}),S={name:`BaseDock`,extends:g,props:{position:{type:String,default:`bottom`},model:null,class:null,style:null,tooltipOptions:null,menuId:{type:String,default:null},tabindex:{type:Number,default:0},breakpoint:{type:String,default:`960px`},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:x,provide(){return{$pcDock:this,$parentInstance:this}}},C={name:`DockSub`,hostName:`Dock`,extends:g,emits:[`focus`,`blur`],props:{position:{type:String,default:`bottom`},model:{type:Array,default:null},templates:{type:null,default:null},tooltipOptions:null,menuId:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},data(){return{currentIndex:-3,focused:!1,focusedOptionIndex:-1}},methods:{getItemId(e){return`${this.idx}_${e}`},getItemProp(e,t){return e&&e.item?p(e.item[t]):void 0},getPTOptions(e,t,n){return this.ptm(e,{context:{index:n,item:t,active:this.isItemActive(this.getItemId(n))}})},isSameMenuItem(e){return e.currentTarget&&(e.currentTarget.isSameNode(e.target)||e.currentTarget.isSameNode(e.target.closest(`[data-pc-section="item"]`)))},isItemActive(e){return e===this.focusedOptionIndex},onListMouseLeave(){this.currentIndex=-3},onItemMouseEnter(e){this.currentIndex=e},onItemClick(e,t){if(this.isSameMenuItem(e)){let n=this.getItemProp(t,`command`);n&&n({originalEvent:e,item:t.item})}},onListFocus(e){this.focused=!0,this.changeFocusedOptionIndex(0),this.$emit(`focus`,e)},onListBlur(e){this.focused=!1,this.focusedOptionIndex=-1,this.$emit(`blur`,e)},onListKeyDown(e){switch(e.code){case`ArrowDown`:(this.position===`left`||this.position===`right`)&&this.onArrowDownKey(),e.preventDefault();break;case`ArrowUp`:(this.position===`left`||this.position===`right`)&&this.onArrowUpKey(),e.preventDefault();break;case`ArrowRight`:(this.position===`top`||this.position===`bottom`)&&this.onArrowDownKey(),e.preventDefault();break;case`ArrowLeft`:(this.position===`top`||this.position===`bottom`)&&this.onArrowUpKey(),e.preventDefault();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`Enter`:case`NumpadEnter`:case`Space`:this.onSpaceKey(e),e.preventDefault()}},onArrowDownKey(){let e=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e)},onArrowUpKey(){let e=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e)},onHomeKey(){this.changeFocusedOptionIndex(0)},onEndKey(){this.changeFocusedOptionIndex(m(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`).length-1)},onSpaceKey(){let e=_(this.$refs.list,`li[id="${`${this.focusedOptionIndex}`}"]`),t=e&&_(e,`[data-pc-section="itemlink"]`);t?t.click():e&&e.click()},findNextOptionIndex(e){let t=[...m(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t+1:0},findPrevOptionIndex(e){let t=[...m(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t-1:0},changeFocusedOptionIndex(e){let t=m(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`),n=e>=t.length?t.length-1:e<0?0:e;this.focusedOptionIndex=t[n].getAttribute(`id`)},disabled(e){return typeof e.disabled==`function`?e.disabled():e.disabled},getMenuItemProps(e,t){return{action:c({tabindex:-1,class:this.cx(`itemLink`)},this.getPTOptions(`itemLink`,e,t)),icon:c({class:[this.cx(`itemIcon`),e.icon]},this.getPTOptions(`itemIcon`,e,t))}}},computed:{focusedOptionId(){return this.focusedOptionIndex===-1?null:this.focusedOptionIndex},idx(){return this.menuId||this.$id}},directives:{ripple:b,tooltip:v}},w=[`id`,`aria-orientation`,`aria-activedescendant`,`tabindex`,`aria-label`,`aria-labelledby`],T=[`id`,`aria-label`,`aria-disabled`,`onClick`,`onMouseenter`,`data-p-focused`,`data-p-disabled`],E=[`href`,`target`];function D(e,r,f,p,m,h){let g=b,_=v;return a(),l(`div`,c({class:e.cx(`listContainer`)},e.ptm(`listContainer`)),[d(`ul`,c({ref:`list`,id:h.idx,class:e.cx(`list`),role:`menu`,"aria-orientation":f.position===`bottom`||f.position===`top`?`horizontal`:`vertical`,"aria-activedescendant":m.focused?h.focusedOptionId:void 0,tabindex:f.tabindex,"aria-label":f.ariaLabel,"aria-labelledby":f.ariaLabelledby,onFocus:r[0]||=(...e)=>h.onListFocus&&h.onListFocus(...e),onBlur:r[1]||=(...e)=>h.onListBlur&&h.onListBlur(...e),onKeydown:r[2]||=(...e)=>h.onListKeyDown&&h.onListKeyDown(...e),onMouseleave:r[3]||=(...e)=>h.onListMouseLeave&&h.onListMouseLeave(...e)},e.ptm(`list`)),[(a(!0),l(u,null,n(f.model,(n,r)=>(a(),l(`li`,c({key:r,id:h.getItemId(r),class:e.cx(`item`,{processedItem:n,id:h.getItemId(r)}),role:`menuitem`,"aria-label":n.label,"aria-disabled":h.disabled(n),onClick:e=>h.onItemClick(e,n),onMouseenter:e=>h.onItemMouseEnter(r)},{ref_for:!0},h.getPTOptions(`item`,n,r),{"data-p-focused":h.isItemActive(h.getItemId(r)),"data-p-disabled":h.disabled(n)||!1}),[d(`div`,c({class:e.cx(`itemContent`)},{ref_for:!0},h.getPTOptions(`itemContent`,n,r)),[f.templates.item?(a(),s(o(f.templates.item),{key:1,item:n,index:r,label:n.label,props:h.getMenuItemProps(n,r)},null,8,[`item`,`index`,`label`,`props`])):t((a(),l(`a`,c({key:0,href:n.url,class:e.cx(`itemLink`),target:n.target,tabindex:`-1`},{ref_for:!0},h.getPTOptions(`itemLink`,n,r)),[!f.templates.icon&&!f.templates.itemicon?t((a(),l(`span`,c({key:0,class:[e.cx(`itemIcon`),n.icon]},{ref_for:!0},h.getPTOptions(`itemIcon`,n,r)),null,16)),[[g]]):(a(),s(o(f.templates.icon||f.templates.itemicon),{key:1,item:n,class:i(e.cx(`itemIcon`))},null,8,[`item`,`class`]))],16,E)),[[_,{value:n.label,disabled:!f.tooltipOptions},f.tooltipOptions]])],16)],16,T))),128))],16,w)],16)}var O=y(C,[[`render`,D]]),k=e({default:()=>M}),A={name:`Dock`,extends:S,inheritAttrs:!1,matchMediaListener:null,data(){return{query:null,queryMatches:!1}},mounted(){this.bindMatchMediaListener()},beforeUnmount(){this.unbindMatchMediaListener()},methods:{bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches,this.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)}},computed:{containerClass(){return[this.class,this.cx(`root`)]}},components:{DockSub:O}};function j(e,t,n,i,o,s){let u=r(`DockSub`);return a(),l(`div`,c({class:s.containerClass,style:e.style},e.ptmi(`root`)),[f(u,{model:e.model,templates:e.$slots,tooltipOptions:e.tooltipOptions,position:e.position,menuId:e.menuId,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,tabindex:e.tabindex,pt:e.pt,unstyled:e.unstyled},null,8,[`model`,`templates`,`tooltipOptions`,`position`,`menuId`,`aria-label`,`aria-labelledby`,`tabindex`,`pt`,`unstyled`])],16)}var M=y(A,[[`render`,j]]);export{k as n,x as r,M as t};