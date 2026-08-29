import{n as e}from"./hePW80VL.js";import{B as t,Ft as n,H as r,Mt as i,R as a,V as o,W as s,d as c,f as l,k as u,p as d,r as f,u as p,y as m}from"./C0jfPRRZ.js";import{r as h,t as g}from"./BEu0NvCe.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"./B8lfV0MI.js";var y=h.extend({name:`breadcrumb`,style:`
    .p-breadcrumb {
        background: dt('breadcrumb.background');
        padding: dt('breadcrumb.padding');
        overflow-x: auto;
    }

    .p-breadcrumb-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        display: flex;
        align-items: center;
        flex-wrap: nowrap;
        gap: dt('breadcrumb.gap');
    }

    .p-breadcrumb-separator {
        display: flex;
        align-items: center;
        color: dt('breadcrumb.separator.color');
    }

    .p-breadcrumb-separator-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-breadcrumb::-webkit-scrollbar {
        display: none;
    }

    .p-breadcrumb-item-link {
        text-decoration: none;
        display: flex;
        align-items: center;
        gap: dt('breadcrumb.item.gap');
        transition:
            background dt('breadcrumb.transition.duration'),
            color dt('breadcrumb.transition.duration'),
            outline-color dt('breadcrumb.transition.duration'),
            box-shadow dt('breadcrumb.transition.duration');
        border-radius: dt('breadcrumb.item.border.radius');
        outline-color: transparent;
        color: dt('breadcrumb.item.color');
    }

    .p-breadcrumb-item-link:focus-visible {
        box-shadow: dt('breadcrumb.item.focus.ring.shadow');
        outline: dt('breadcrumb.item.focus.ring.width') dt('breadcrumb.item.focus.ring.style') dt('breadcrumb.item.focus.ring.color');
        outline-offset: dt('breadcrumb.item.focus.ring.offset');
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-label {
        color: dt('breadcrumb.item.hover.color');
    }

    .p-breadcrumb-item-label {
        transition: inherit;
    }

    .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.color');
        transition: inherit;
    }

    .p-breadcrumb-item-link:hover .p-breadcrumb-item-icon {
        color: dt('breadcrumb.item.icon.hover.color');
    }
`,classes:{root:`p-breadcrumb p-component`,list:`p-breadcrumb-list`,homeItem:`p-breadcrumb-home-item`,separator:`p-breadcrumb-separator`,separatorIcon:`p-breadcrumb-separator-icon`,item:({instance:e})=>[`p-breadcrumb-item`,{"p-disabled":e.disabled()}],itemLink:`p-breadcrumb-item-link`,itemIcon:`p-breadcrumb-item-icon`,itemLabel:`p-breadcrumb-item-label`}}),b={name:`BaseBreadcrumb`,extends:g,props:{model:{type:Array,default:null},home:{type:null,default:null}},style:y,provide(){return{$pcBreadcrumb:this,$parentInstance:this}}},x={name:`BreadcrumbItem`,hostName:`Breadcrumb`,extends:g,props:{item:null,templates:null,index:null},methods:{onClick(e){this.item.command&&this.item.command({originalEvent:e,item:this.item})},visible(){return typeof this.item.visible==`function`?this.item.visible():this.item.visible!==!1},disabled(){return typeof this.item.disabled==`function`?this.item.disabled():this.item.disabled},label(){return typeof this.item.label==`function`?this.item.label():this.item.label},isCurrentUrl(){let{to:e,url:t}=this.item,n=typeof window<`u`?window.location.pathname:``;return e===n||t===n?`page`:void 0}},computed:{ptmOptions(){return{context:{item:this.item,index:this.index}}},getMenuItemProps(){return{action:u({class:this.cx(`itemLink`),"aria-current":this.isCurrentUrl(),onClick:e=>this.onClick(e)},this.ptm(`itemLink`,this.ptmOptions)),icon:u({class:[this.cx(`icon`),this.item.icon]},this.ptm(`icon`,this.ptmOptions)),label:u({class:this.cx(`label`)},this.ptm(`label`,this.ptmOptions))}}}},S=[`href`,`target`,`aria-current`];function C(e,t,r,o,f,p){return p.visible()?(a(),d(`li`,u({key:0,class:[e.cx(`item`),r.item.class]},e.ptm(`item`,p.ptmOptions)),[r.templates.item?(a(),c(s(r.templates.item),{key:1,item:r.item,label:p.label(),props:p.getMenuItemProps},null,8,[`item`,`label`,`props`])):(a(),d(`a`,u({key:0,href:r.item.url||`#`,class:e.cx(`itemLink`),target:r.item.target,"aria-current":p.isCurrentUrl(),onClick:t[0]||=(...e)=>p.onClick&&p.onClick(...e)},e.ptm(`itemLink`,p.ptmOptions)),[r.templates&&r.templates.itemicon?(a(),c(s(r.templates.itemicon),{key:0,item:r.item,class:i(e.cx(`itemIcon`,p.ptmOptions))},null,8,[`item`,`class`])):r.item.icon?(a(),d(`span`,u({key:1,class:[e.cx(`itemIcon`),r.item.icon]},e.ptm(`itemIcon`,p.ptmOptions)),null,16)):l(``,!0),r.item.label?(a(),d(`span`,u({key:2,class:e.cx(`itemLabel`)},e.ptm(`itemLabel`,p.ptmOptions)),n(p.label()),17)):l(``,!0)],16,S))],16)):l(``,!0)}var w=_(x,[[`render`,C]]),T=e({default:()=>O}),E={name:`Breadcrumb`,extends:b,inheritAttrs:!1,components:{BreadcrumbItem:w,ChevronRightIcon:v}};function D(e,n,i,s,h,g){let _=r(`BreadcrumbItem`),v=r(`ChevronRightIcon`);return a(),d(`nav`,u({class:e.cx(`root`)},e.ptmi(`root`)),[p(`ol`,u({class:e.cx(`list`)},e.ptm(`list`)),[e.home?(a(),c(_,u({key:0,item:e.home,class:e.cx(`homeItem`),templates:e.$slots,pt:e.pt,unstyled:e.unstyled},e.ptm(`homeItem`)),null,16,[`item`,`class`,`templates`,`pt`,`unstyled`])):l(``,!0),(a(!0),d(f,null,t(e.model,(t,n)=>(a(),d(f,{key:t.label+`_`+n},[e.home||n!==0?(a(),d(`li`,u({key:0,class:e.cx(`separator`)},{ref_for:!0},e.ptm(`separator`)),[o(e.$slots,`separator`,{},()=>[m(v,u({"aria-hidden":`true`,class:e.cx(`separatorIcon`)},{ref_for:!0},e.ptm(`separatorIcon`)),null,16,[`class`])])],16)):l(``,!0),m(_,{item:t,index:n,templates:e.$slots,pt:e.pt,unstyled:e.unstyled},null,8,[`item`,`index`,`templates`,`pt`,`unstyled`])],64))),128))],16)],16)}var O=_(E,[[`render`,D]]);export{T as n,y as r,O as t};