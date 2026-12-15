//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./gw4eq4RD.js";import{Ar as n,B as r,Gn as i,Hn as a,Nr as o,Rn as s,Un as c,Wn as l,Yn as u,_ as d,dr as f,fr as p,hr as m,lr as h,nr as g,pr as _,s as v}from"#entry";var y=r.extend({name:`breadcrumb`,style:`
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
`,classes:{root:`p-breadcrumb p-component`,list:`p-breadcrumb-list`,homeItem:`p-breadcrumb-home-item`,separator:`p-breadcrumb-separator`,separatorIcon:`p-breadcrumb-separator-icon`,item:({instance:e})=>[`p-breadcrumb-item`,{"p-disabled":e.disabled()}],itemLink:`p-breadcrumb-item-link`,itemIcon:`p-breadcrumb-item-icon`,itemLabel:`p-breadcrumb-item-label`}}),b={name:`BaseBreadcrumb`,extends:v,props:{model:{type:Array,default:null},home:{type:null,default:null}},style:y,provide(){return{$pcBreadcrumb:this,$parentInstance:this}}},x={name:`BreadcrumbItem`,hostName:`Breadcrumb`,extends:v,props:{item:null,templates:null,index:null},methods:{onClick(e){this.item.command&&this.item.command({originalEvent:e,item:this.item})},visible(){return typeof this.item.visible==`function`?this.item.visible():this.item.visible!==!1},disabled(){return typeof this.item.disabled==`function`?this.item.disabled():this.item.disabled},label(){return typeof this.item.label==`function`?this.item.label():this.item.label},isCurrentUrl(){let{to:e,url:t}=this.item,n=typeof window<`u`?window.location.pathname:``;return e===n||t===n?`page`:void 0}},computed:{ptmOptions(){return{context:{item:this.item,index:this.index}}},getMenuItemProps(){return{action:g({class:this.cx(`itemLink`),"aria-current":this.isCurrentUrl(),onClick:e=>this.onClick(e)},this.ptm(`itemLink`,this.ptmOptions)),icon:g({class:[this.cx(`icon`),this.item.icon]},this.ptm(`icon`,this.ptmOptions)),label:g({class:this.cx(`label`)},this.ptm(`label`,this.ptmOptions))}}}},S=[`href`,`target`,`aria-current`];function C(e,t,r,a,s,u){return u.visible()?(h(),i(`li`,g({key:0,class:[e.cx(`item`),r.item.class]},e.ptm(`item`,u.ptmOptions)),[r.templates.item?(h(),c(m(r.templates.item),{key:1,item:r.item,label:u.label(),props:u.getMenuItemProps},null,8,[`item`,`label`,`props`])):(h(),i(`a`,g({key:0,href:r.item.url||`#`,class:e.cx(`itemLink`),target:r.item.target,"aria-current":u.isCurrentUrl(),onClick:t[0]||=(...e)=>u.onClick&&u.onClick(...e)},e.ptm(`itemLink`,u.ptmOptions)),[r.templates&&r.templates.itemicon?(h(),c(m(r.templates.itemicon),{key:0,item:r.item,class:n(e.cx(`itemIcon`,u.ptmOptions))},null,8,[`item`,`class`])):r.item.icon?(h(),i(`span`,g({key:1,class:[e.cx(`itemIcon`),r.item.icon]},e.ptm(`itemIcon`,u.ptmOptions)),null,16)):l(``,!0),r.item.label?(h(),i(`span`,g({key:2,class:e.cx(`itemLabel`)},e.ptm(`itemLabel`,u.ptmOptions)),o(u.label()),17)):l(``,!0)],16,S))],16)):l(``,!0)}var w=d(x,[[`render`,C]]),T=e({default:()=>O}),E={name:`Breadcrumb`,extends:b,inheritAttrs:!1,components:{BreadcrumbItem:w,ChevronRightIcon:t}};function D(e,t,n,r,o,d){let m=_(`BreadcrumbItem`),v=_(`ChevronRightIcon`);return h(),i(`nav`,g({class:e.cx(`root`)},e.ptmi(`root`)),[a(`ol`,g({class:e.cx(`list`)},e.ptm(`list`)),[e.home?(h(),c(m,g({key:0,item:e.home,class:e.cx(`homeItem`),templates:e.$slots,pt:e.pt,unstyled:e.unstyled},e.ptm(`homeItem`)),null,16,[`item`,`class`,`templates`,`pt`,`unstyled`])):l(``,!0),(h(!0),i(s,null,f(e.model,(t,n)=>(h(),i(s,{key:t.label+`_`+n},[e.home||n!==0?(h(),i(`li`,g({key:0,class:e.cx(`separator`)},{ref_for:!0},e.ptm(`separator`)),[p(e.$slots,`separator`,{},()=>[u(v,g({"aria-hidden":`true`,class:e.cx(`separatorIcon`)},{ref_for:!0},e.ptm(`separatorIcon`)),null,16,[`class`])])],16)):l(``,!0),u(m,{item:t,index:n,templates:e.$slots,pt:e.pt,unstyled:e.unstyled},null,8,[`item`,`index`,`templates`,`pt`,`unstyled`])],64))),128))],16)],16)}var O=d(E,[[`render`,D]]);export{T as n,y as r,O as t};