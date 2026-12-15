//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Gn as r,Hn as i,Ht as a,Rn as o,Un as s,Yn as c,_ as l,br as u,c as d,dr as f,hr as p,ln as m,lr as h,nr as g,pr as _,s as v,xt as y}from"#entry";import{t as b}from"./CGZUWGkM.js";var x=n.extend({name:`dock`,style:`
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
`,classes:{root:({instance:e,props:t})=>[`p-dock p-component`,`p-dock-${t.position}`,{"p-dock-mobile":e.queryMatches}],listContainer:`p-dock-list-container`,list:`p-dock-list`,item:({instance:e,processedItem:t,id:n})=>[`p-dock-item`,{"p-focus":e.isItemActive(n),"p-disabled":e.disabled(t)}],itemContent:`p-dock-item-content`,itemLink:`p-dock-item-link`,itemIcon:`p-dock-item-icon`}}),S={name:`BaseDock`,extends:v,props:{position:{type:String,default:`bottom`},model:null,class:null,style:null,tooltipOptions:null,menuId:{type:String,default:null},tabindex:{type:Number,default:0},breakpoint:{type:String,default:`960px`},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:x,provide(){return{$pcDock:this,$parentInstance:this}}},C={name:`DockSub`,hostName:`Dock`,extends:v,emits:[`focus`,`blur`],props:{position:{type:String,default:`bottom`},model:{type:Array,default:null},templates:{type:null,default:null},tooltipOptions:null,menuId:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},data(){return{currentIndex:-3,focused:!1,focusedOptionIndex:-1}},methods:{getItemId(e){return`${this.idx}_${e}`},getItemProp(e,t){return e&&e.item?m(e.item[t]):void 0},getPTOptions(e,t,n){return this.ptm(e,{context:{index:n,item:t,active:this.isItemActive(this.getItemId(n))}})},isSameMenuItem(e){return e.currentTarget&&(e.currentTarget.isSameNode(e.target)||e.currentTarget.isSameNode(e.target.closest(`[data-pc-section="item"]`)))},isItemActive(e){return e===this.focusedOptionIndex},onListMouseLeave(){this.currentIndex=-3},onItemMouseEnter(e){this.currentIndex=e},onItemClick(e,t){if(this.isSameMenuItem(e)){let n=this.getItemProp(t,`command`);n&&n({originalEvent:e,item:t.item})}},onListFocus(e){this.focused=!0,this.changeFocusedOptionIndex(0),this.$emit(`focus`,e)},onListBlur(e){this.focused=!1,this.focusedOptionIndex=-1,this.$emit(`blur`,e)},onListKeyDown(e){switch(e.code){case`ArrowDown`:(this.position===`left`||this.position===`right`)&&this.onArrowDownKey(),e.preventDefault();break;case`ArrowUp`:(this.position===`left`||this.position===`right`)&&this.onArrowUpKey(),e.preventDefault();break;case`ArrowRight`:(this.position===`top`||this.position===`bottom`)&&this.onArrowDownKey(),e.preventDefault();break;case`ArrowLeft`:(this.position===`top`||this.position===`bottom`)&&this.onArrowUpKey(),e.preventDefault();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`Enter`:case`NumpadEnter`:case`Space`:this.onSpaceKey(e),e.preventDefault()}},onArrowDownKey(){let e=this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e)},onArrowUpKey(){let e=this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e)},onHomeKey(){this.changeFocusedOptionIndex(0)},onEndKey(){this.changeFocusedOptionIndex(y(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`).length-1)},onSpaceKey(){let e=a(this.$refs.list,`li[id="${this.focusedOptionIndex}"]`),t=e&&a(e,`[data-pc-section="itemlink"]`);t?t.click():e&&e.click()},findNextOptionIndex(e){let t=[...y(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t+1:0},findPrevOptionIndex(e){let t=[...y(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`)].findIndex(t=>t.id===e);return t>-1?t-1:0},changeFocusedOptionIndex(e){let t=y(this.$refs.list,`li[data-pc-section="item"][data-p-disabled="false"]`),n=e>=t.length?t.length-1:e<0?0:e;this.focusedOptionIndex=t[n].getAttribute(`id`)},disabled(e){return typeof e.disabled==`function`?e.disabled():e.disabled},getMenuItemProps(e,t){return{action:g({tabindex:-1,class:this.cx(`itemLink`)},this.getPTOptions(`itemLink`,e,t)),icon:g({class:[this.cx(`itemIcon`),e.icon]},this.getPTOptions(`itemIcon`,e,t))}}},computed:{focusedOptionId(){return this.focusedOptionIndex===-1?null:this.focusedOptionIndex},idx(){return this.menuId||this.$id}},directives:{ripple:d,tooltip:b}},w=[`id`,`aria-orientation`,`aria-activedescendant`,`tabindex`,`aria-label`,`aria-labelledby`],T=[`id`,`aria-label`,`aria-disabled`,`onClick`,`onMouseenter`,`data-p-focused`,`data-p-disabled`],E=[`href`,`target`];function D(e,n,a,c,l,m){let _=d,v=b;return h(),r(`div`,g({class:e.cx(`listContainer`)},e.ptm(`listContainer`)),[i(`ul`,g({ref:`list`,id:m.idx,class:e.cx(`list`),role:`menu`,"aria-orientation":a.position===`bottom`||a.position===`top`?`horizontal`:`vertical`,"aria-activedescendant":l.focused?m.focusedOptionId:void 0,tabindex:a.tabindex,"aria-label":a.ariaLabel,"aria-labelledby":a.ariaLabelledby,onFocus:n[0]||=(...e)=>m.onListFocus&&m.onListFocus(...e),onBlur:n[1]||=(...e)=>m.onListBlur&&m.onListBlur(...e),onKeydown:n[2]||=(...e)=>m.onListKeyDown&&m.onListKeyDown(...e),onMouseleave:n[3]||=(...e)=>m.onListMouseLeave&&m.onListMouseLeave(...e)},e.ptm(`list`)),[(h(!0),r(o,null,f(a.model,(n,o)=>(h(),r(`li`,g({key:o,id:m.getItemId(o),class:e.cx(`item`,{processedItem:n,id:m.getItemId(o)}),role:`menuitem`,"aria-label":n.label,"aria-disabled":m.disabled(n),onClick:e=>m.onItemClick(e,n),onMouseenter:e=>m.onItemMouseEnter(o)},{ref_for:!0},m.getPTOptions(`item`,n,o),{"data-p-focused":m.isItemActive(m.getItemId(o)),"data-p-disabled":m.disabled(n)||!1}),[i(`div`,g({class:e.cx(`itemContent`)},{ref_for:!0},m.getPTOptions(`itemContent`,n,o)),[a.templates.item?(h(),s(p(a.templates.item),{key:1,item:n,index:o,label:n.label,props:m.getMenuItemProps(n,o)},null,8,[`item`,`index`,`label`,`props`])):u((h(),r(`a`,g({key:0,href:n.url,class:e.cx(`itemLink`),target:n.target,tabindex:`-1`},{ref_for:!0},m.getPTOptions(`itemLink`,n,o)),[!a.templates.icon&&!a.templates.itemicon?u((h(),r(`span`,g({key:0,class:[e.cx(`itemIcon`),n.icon]},{ref_for:!0},m.getPTOptions(`itemIcon`,n,o)),null,16)),[[_]]):(h(),s(p(a.templates.icon||a.templates.itemicon),{key:1,item:n,class:t(e.cx(`itemIcon`))},null,8,[`item`,`class`]))],16,E)),[[v,{value:n.label,disabled:!a.tooltipOptions},a.tooltipOptions]])],16)],16,T))),128))],16,w)],16)}var O=l(C,[[`render`,D]]),k=e({default:()=>M}),A={name:`Dock`,extends:S,inheritAttrs:!1,matchMediaListener:null,data(){return{query:null,queryMatches:!1}},mounted(){this.bindMatchMediaListener()},beforeUnmount(){this.unbindMatchMediaListener()},methods:{bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches,this.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)}},computed:{containerClass(){return[this.class,this.cx(`root`)]}},components:{DockSub:O}};function j(e,t,n,i,a,o){let s=_(`DockSub`);return h(),r(`div`,g({class:o.containerClass,style:e.style},e.ptmi(`root`)),[c(s,{model:e.model,templates:e.$slots,tooltipOptions:e.tooltipOptions,position:e.position,menuId:e.menuId,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,tabindex:e.tabindex,pt:e.pt,unstyled:e.unstyled},null,8,[`model`,`templates`,`tooltipOptions`,`position`,`menuId`,`aria-label`,`aria-labelledby`,`tabindex`,`pt`,`unstyled`])],16)}var M=l(A,[[`render`,j]]);export{k as n,x as r,M as t};