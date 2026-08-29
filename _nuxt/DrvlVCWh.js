import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,Mt as i,R as a,W as o,d as s,f as c,k as l,p as u,r as d,u as f}from"./C0jfPRRZ.js";import{E as p,F as m,N as h,U as g,r as _,t as v,ut as y}from"./BEu0NvCe.js";import{t as b}from"./BDNMzG2s.js";import{i as x}from"#entry";var S=_.extend({name:`tabmenu`,style:`
    .p-tabmenu {
        overflow-x: auto;
    }

    .p-tabmenu-tablist {
        display: flex;
        margin: 0;
        padding: 0;
        list-style-type: none;
        background: dt('tabmenu.tablist.background');
        border-style: solid;
        border-color: dt('tabmenu.tablist.border.color');
        border-width: dt('tabmenu.tablist.border.width');
        position: relative;
    }

    .p-tabmenu-item-link {
        cursor: pointer;
        user-select: none;
        display: flex;
        align-items: center;
        text-decoration: none;
        position: relative;
        overflow: hidden;
        background: dt('tabmenu.item.background');
        border-style: solid;
        border-width: dt('tabmenu.item.border.width');
        border-color: dt('tabmenu.item.border.color');
        color: dt('tabmenu.item.color');
        padding: dt('tabmenu.item.padding');
        font-weight: dt('tabmenu.item.font.weight');
        transition:
            background dt('tabmenu.transition.duration'),
            border-color dt('tabmenu.transition.duration'),
            color dt('tabmenu.transition.duration'),
            outline-color dt('tabmenu.transition.duration'),
            box-shadow dt('tabmenu.transition.duration');
        margin: dt('tabmenu.item.margin');
        outline-color: transparent;
        gap: dt('tabmenu.item.gap');
    }

    .p-tabmenu-item-link:focus-visible {
        z-index: 1;
        box-shadow: dt('tabmenu.item.focus.ring.shadow');
        outline: dt('tabmenu.item.focus.ring.width') dt('tabmenu.item.focus.ring.style') dt('tabmenu.item.focus.ring.color');
        outline-offset: dt('tabmenu.item.focus.ring.offset');
    }

    .p-tabmenu-item-icon {
        color: dt('tabmenu.item.icon.color');
        transition:
            background dt('tabmenu.transition.duration'),
            border-color dt('tabmenu.transition.duration'),
            color dt('tabmenu.transition.duration'),
            outline-color dt('tabmenu.transition.duration'),
            box-shadow dt('tabmenu.transition.duration');
    }

    .p-tabmenu-item-label {
        line-height: 1;
    }

    .p-tabmenu-item:not(.p-tabmenu-item-active):not(.p-disabled):hover .p-tabmenu-item-link {
        background: dt('tabmenu.item.hover.background');
        border-color: dt('tabmenu.item.hover.border.color');
        color: dt('tabmenu.item.hover.color');
    }

    .p-tabmenu-item:not(.p-tabmenu-item-active):not(.p-disabled):hover .p-tabmenu-item-icon {
        color: dt('tabmenu.item.icon.hover.color');
    }

    .p-tabmenu-item-active .p-tabmenu-item-link {
        background: dt('tabmenu.item.active.background');
        border-color: dt('tabmenu.item.active.border.color');
        color: dt('tabmenu.item.active.color');
    }

    .p-tabmenu-item-active .p-tabmenu-item-icon {
        color: dt('tabmenu.item.icon.active.color');
    }

    .p-tabmenu-active-bar {
        z-index: 1;
        display: block;
        position: absolute;
        bottom: dt('tabmenu.active.bar.bottom');
        height: dt('tabmenu.active.bar.height');
        background: dt('tabmenu.active.bar.background');
        transition: 250ms cubic-bezier(0.35, 0, 0.25, 1);
    }

    .p-tabmenu::-webkit-scrollbar {
        display: none;
    }
`,classes:{root:`p-tabmenu p-component`,tablist:`p-tabmenu-tablist`,item:({instance:e,index:t,item:n})=>[`p-tabmenu-item`,{"p-tabmenu-item-active":e.d_activeIndex===t,"p-disabled":e.disabled(n)}],itemLink:`p-tabmenu-item-link`,itemIcon:`p-tabmenu-item-icon`,itemLabel:`p-tabmenu-item-label`,activeBar:`p-tabmenu-active-bar`}}),C={name:`BaseTabMenu`,extends:v,props:{model:{type:Array,default:null},activeIndex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:S,provide(){return{$pcTabMenu:this,$parentInstance:this}}},w=e({default:()=>A}),T={name:`TabMenu`,extends:C,inheritAttrs:!1,emits:[`update:activeIndex`,`tab-change`],data(){return{d_activeIndex:this.activeIndex}},watch:{activeIndex:{flush:`post`,handler(e){this.d_activeIndex=e,this.updateInkBar()}}},mounted(){this.$nextTick(()=>{this.updateInkBar()});let e=this.findActiveItem();e&&(e.tabIndex=`0`)},updated(){this.updateInkBar()},methods:{getPTOptions(e,t,n){return this.ptm(e,{context:{item:t,index:n}})},onItemClick(e,t,n){if(this.disabled(t)){e.preventDefault();return}t.command&&t.command({originalEvent:e,item:t}),n!==this.d_activeIndex&&(this.d_activeIndex=n,this.$emit(`update:activeIndex`,this.d_activeIndex)),this.$emit(`tab-change`,{originalEvent:e,index:n})},onKeydownItem(e,t,n){switch(e.code){case`ArrowRight`:this.navigateToNextItem(e.target),e.preventDefault();break;case`ArrowLeft`:this.navigateToPrevItem(e.target),e.preventDefault();break;case`Home`:this.navigateToFirstItem(e.target),e.preventDefault();break;case`End`:this.navigateToLastItem(e.target),e.preventDefault();break;case`Space`:case`NumpadEnter`:case`Enter`:this.onItemClick(e,t,n),e.preventDefault();break;case`Tab`:this.onTabKey()}},navigateToNextItem(e){let t=this.findNextItem(e);t&&this.setFocusToMenuitem(e,t)},navigateToPrevItem(e){let t=this.findPrevItem(e);t&&this.setFocusToMenuitem(e,t)},navigateToFirstItem(e){let t=this.findFirstItem(e);t&&this.setFocusToMenuitem(e,t)},navigateToLastItem(e){let t=this.findLastItem(e);t&&this.setFocusToMenuitem(e,t)},findNextItem(e){let t=e.parentElement.nextElementSibling;return t?h(t,`data-p-disabled`)===!0?this.findNextItem(t.children[0]):t.children[0]:null},findPrevItem(e){let t=e.parentElement.previousElementSibling;return t?h(t,`data-p-disabled`)===!0?this.findPrevItem(t.children[0]):t.children[0]:null},findFirstItem(){let e=y(this.$refs.nav,`[data-pc-section="item"][data-p-disabled="false"]`);return e?e.children[0]:null},findLastItem(){let e=g(this.$refs.nav,`[data-pc-section="item"][data-p-disabled="false"]`);return e?e[e.length-1].children[0]:null},findActiveItem(){let e=y(this.$refs.nav,`[data-pc-section="item"][data-p-disabled="false"][data-p-active="true"]`);return e?e.children[0]:null},setFocusToMenuitem(e,t){e.tabIndex=`-1`,t.tabIndex=`0`,t.focus()},onTabKey(){let e=y(this.$refs.nav,`[data-pc-section="item"][data-p-disabled="false"][data-p-active="true"]`),t=y(this.$refs.nav,`[data-pc-section="itemlink"][tabindex="0"]`);t!==e.children[0]&&(e&&(e.children[0].tabIndex=`0`),t.tabIndex=`-1`)},visible(e){return typeof e.visible==`function`?e.visible():e.visible!==!1},disabled(e){return typeof e.disabled==`function`?e.disabled():e.disabled===!0},label(e){return typeof e.label==`function`?e.label():e.label},updateInkBar(){let e=this.$refs.nav.children,t=!1;for(let n=0;n<e.length;n++){let r=e[n];h(r,`data-p-active`)&&(this.$refs.inkbar.style.width=m(r)+`px`,this.$refs.inkbar.style.left=p(r).left-p(this.$refs.nav).left+`px`,t=!0)}t||(this.$refs.inkbar.style.width=`0px`,this.$refs.inkbar.style.left=`0px`)},getMenuItemProps(e,t){return{action:l({class:this.cx(`itemLink`),tabindex:-1,onClick:n=>this.onItemClick(n,e,t),onKeyDown:n=>this.onKeydownItem(n,e,t)},this.getPTOptions(`itemLink`,e,t)),icon:l({class:[this.cx(`itemIcon`),e.icon]},this.getPTOptions(`itemIcon`,e,t)),label:l({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,t))}}},directives:{ripple:x}},E=[`aria-labelledby`,`aria-label`],D=[`onClick`,`onKeydown`,`data-p-active`,`data-p-disabled`],O=[`href`,`target`,`aria-label`,`aria-disabled`];function k(e,p,m,h,g,_){let v=x;return a(),u(`div`,l({class:e.cx(`root`)},e.ptmi(`root`)),[f(`ul`,l({ref:`nav`,class:e.cx(`tablist`),role:`menubar`,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel},e.ptm(`tablist`)),[(a(!0),u(d,null,n(e.model,(n,p)=>(a(),u(d,{key:_.label(n)+`_`+p.toString()},[_.visible(n)?(a(),u(`li`,l({key:0,ref_for:!0,ref:`tab`,class:[e.cx(`item`,{item:n,index:p}),n.class],role:`presentation`,onClick:e=>_.onItemClick(e,n,p),onKeydown:e=>_.onKeydownItem(e,n,p)},{ref_for:!0},_.getPTOptions(`item`,n,p),{"data-p-active":g.d_activeIndex===p,"data-p-disabled":_.disabled(n)}),[e.$slots.item?(a(),s(o(e.$slots.item),{key:1,item:n,index:p,active:p===g.d_activeIndex,label:_.label(n),props:_.getMenuItemProps(n,p)},null,8,[`item`,`index`,`active`,`label`,`props`])):t((a(),u(`a`,l({key:0,ref_for:!0,ref:`tabLink`,role:`menuitem`,href:n.url,class:e.cx(`itemLink`),target:n.target,"aria-label":_.label(n),"aria-disabled":_.disabled(n),tabindex:-1},{ref_for:!0},_.getPTOptions(`itemLink`,n,p)),[e.$slots.itemicon?(a(),s(o(e.$slots.itemicon),{key:0,item:n,class:i(e.cx(`itemIcon`))},null,8,[`item`,`class`])):n.icon?(a(),u(`span`,l({key:1,class:[e.cx(`itemIcon`),n.icon]},{ref_for:!0},_.getPTOptions(`itemIcon`,n,p)),null,16)):c(``,!0),f(`span`,l({class:e.cx(`itemLabel`)},{ref_for:!0},_.getPTOptions(`itemLabel`,n,p)),r(_.label(n)),17)],16,O)),[[v]])],16,D)):c(``,!0)],64))),128)),f(`li`,l({ref:`inkbar`,role:`none`,class:e.cx(`activeBar`)},e.ptm(`activeBar`)),null,16)],16,E)],16)}var A=b(T,[[`render`,k]]);export{w as n,S as r,A as t};