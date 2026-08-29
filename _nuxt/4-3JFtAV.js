import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Nt as o,Q as s,R as c,V as l,W as u,d,f,g as p,k as m,p as h,r as g,u as _,v}from"./C0jfPRRZ.js";import{K as y,r as b,t as x}from"./BEu0NvCe.js";import{t as S}from"./Ml85u6AS.js";import{t as C}from"./BESMw2Ru.js";import{t as w}from"./BDNMzG2s.js";import{i as T}from"#entry";import{t as ee}from"./ChP_GCF_.js";import{n as te,r as E,t as D}from"./D8d5VF_-.js";var O=b.extend({name:`paginator`,style:`
    .p-paginator {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        background: dt('paginator.background');
        color: dt('paginator.color');
        padding: dt('paginator.padding');
        border-radius: dt('paginator.border.radius');
        gap: dt('paginator.gap');
    }

    .p-paginator-content {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: dt('paginator.gap');
    }

    .p-paginator-content-start {
        margin-inline-end: auto;
    }

    .p-paginator-content-end {
        margin-inline-start: auto;
    }

    .p-paginator-page,
    .p-paginator-next,
    .p-paginator-last,
    .p-paginator-first,
    .p-paginator-prev {
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        user-select: none;
        overflow: hidden;
        position: relative;
        background: dt('paginator.nav.button.background');
        border: 0 none;
        color: dt('paginator.nav.button.color');
        min-width: dt('paginator.nav.button.width');
        height: dt('paginator.nav.button.height');
        transition:
            background dt('paginator.transition.duration'),
            color dt('paginator.transition.duration'),
            outline-color dt('paginator.transition.duration'),
            box-shadow dt('paginator.transition.duration');
        border-radius: dt('paginator.nav.button.border.radius');
        padding: 0;
        margin: 0;
    }

    .p-paginator-page:focus-visible,
    .p-paginator-next:focus-visible,
    .p-paginator-last:focus-visible,
    .p-paginator-first:focus-visible,
    .p-paginator-prev:focus-visible {
        box-shadow: dt('paginator.nav.button.focus.ring.shadow');
        outline: dt('paginator.nav.button.focus.ring.width') dt('paginator.nav.button.focus.ring.style') dt('paginator.nav.button.focus.ring.color');
        outline-offset: dt('paginator.nav.button.focus.ring.offset');
    }

    .p-paginator-page:not(.p-disabled):not(.p-paginator-page-selected):hover,
    .p-paginator-first:not(.p-disabled):hover,
    .p-paginator-prev:not(.p-disabled):hover,
    .p-paginator-next:not(.p-disabled):hover,
    .p-paginator-last:not(.p-disabled):hover {
        background: dt('paginator.nav.button.hover.background');
        color: dt('paginator.nav.button.hover.color');
    }

    .p-paginator-page.p-paginator-page-selected {
        background: dt('paginator.nav.button.selected.background');
        color: dt('paginator.nav.button.selected.color');
    }

    .p-paginator-current {
        color: dt('paginator.current.page.report.color');
    }

    .p-paginator-pages {
        display: flex;
        align-items: center;
        gap: dt('paginator.gap');
    }

    .p-paginator-jtp-input .p-inputtext {
        max-width: dt('paginator.jump.to.page.input.max.width');
    }

    .p-paginator-first:dir(rtl),
    .p-paginator-prev:dir(rtl),
    .p-paginator-next:dir(rtl),
    .p-paginator-last:dir(rtl) {
        transform: rotate(180deg);
    }
`,classes:{paginator:({instance:e,key:t})=>[`p-paginator p-component`,{"p-paginator-default":!e.hasBreakpoints(),[`p-paginator-${t}`]:e.hasBreakpoints()}],content:`p-paginator-content`,contentStart:`p-paginator-content-start`,contentEnd:`p-paginator-content-end`,first:({instance:e})=>[`p-paginator-first`,{"p-disabled":e.$attrs.disabled}],firstIcon:`p-paginator-first-icon`,prev:({instance:e})=>[`p-paginator-prev`,{"p-disabled":e.$attrs.disabled}],prevIcon:`p-paginator-prev-icon`,next:({instance:e})=>[`p-paginator-next`,{"p-disabled":e.$attrs.disabled}],nextIcon:`p-paginator-next-icon`,last:({instance:e})=>[`p-paginator-last`,{"p-disabled":e.$attrs.disabled}],lastIcon:`p-paginator-last-icon`,pages:`p-paginator-pages`,page:({props:e,pageLink:t})=>[`p-paginator-page`,{"p-paginator-page-selected":t-1===e.page}],current:`p-paginator-current`,pcRowPerPageDropdown:`p-paginator-rpp-dropdown`,pcJumpToPageDropdown:`p-paginator-jtp-dropdown`,pcJumpToPageInputText:`p-paginator-jtp-input`}}),k={name:`BasePaginator`,extends:x,props:{totalRecords:{type:Number,default:0},rows:{type:Number,default:0},first:{type:Number,default:0},pageLinkSize:{type:Number,default:5},rowsPerPageOptions:{type:Array,default:null},template:{type:[Object,String],default:`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`},currentPageReportTemplate:{type:null,default:`({currentPage} of {totalPages})`},alwaysShow:{type:Boolean,default:!0}},style:O,provide(){return{$pcPaginator:this,$parentInstance:this}}},A={name:`CurrentPageReport`,hostName:`Paginator`,extends:x,props:{pageCount:{type:Number,default:0},currentPage:{type:Number,default:0},page:{type:Number,default:0},first:{type:Number,default:0},rows:{type:Number,default:0},totalRecords:{type:Number,default:0},template:{type:String,default:`({currentPage} of {totalPages})`}},computed:{text(){return this.template.replace(`{currentPage}`,this.currentPage).replace(`{totalPages}`,this.pageCount).replace(`{first}`,this.pageCount>0?this.first+1:0).replace(`{last}`,Math.min(this.first+this.rows,this.totalRecords)).replace(`{rows}`,this.rows).replace(`{totalRecords}`,this.totalRecords)}}};function j(e,t,n,i,a,o){return c(),h(`span`,m({class:e.cx(`current`)},e.ptm(`current`)),r(o.text),17)}var M=w(A,[[`render`,j]]),N={name:`FirstPageLink`,hostName:`Paginator`,extends:x,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleDoubleLeftIcon:E},directives:{ripple:T}};function P(e,n,r,i,a,o){let s=T;return t((c(),h(`button`,m({class:e.cx(`first`),type:`button`},o.getPTOptions(`first`),{"data-pc-group-section":`pagebutton`}),[(c(),d(u(r.template||`AngleDoubleLeftIcon`),m({class:e.cx(`firstIcon`)},o.getPTOptions(`firstIcon`)),null,16,[`class`]))],16)),[[s]])}var F=w(N,[[`render`,P]]),I={name:`JumpToPageDropdown`,hostName:`Paginator`,extends:x,emits:[`page-change`],props:{page:Number,pageCount:Number,disabled:Boolean,templates:null},methods:{onChange(e){this.$emit(`page-change`,e)}},computed:{pageOptions(){let e=[];for(let t=0;t<this.pageCount;t++)e.push({label:String(t+1),value:t});return e}},components:{JTPSelect:C}};function L(e,t,n,r,o,l){let f=i(`JTPSelect`);return c(),d(f,{modelValue:n.page,options:l.pageOptions,optionLabel:`label`,optionValue:`value`,"onUpdate:modelValue":t[0]||=e=>l.onChange(e),class:a(e.cx(`pcJumpToPageDropdown`)),disabled:n.disabled,unstyled:e.unstyled,pt:e.ptm(`pcJumpToPageDropdown`),"data-pc-group-section":`pagedropdown`},p({_:2},[n.templates.jumptopagedropdownicon?{name:`dropdownicon`,fn:s(e=>[(c(),d(u(n.templates.jumptopagedropdownicon),{class:a(e.class)},null,8,[`class`]))]),key:`0`}:void 0]),1032,[`modelValue`,`options`,`class`,`disabled`,`unstyled`,`pt`])}var R=w(I,[[`render`,L]]),z={name:`JumpToPageInput`,hostName:`Paginator`,extends:x,inheritAttrs:!1,emits:[`page-change`],props:{page:Number,pageCount:Number,disabled:Boolean},data(){return{d_page:this.page}},watch:{page(e){this.d_page=e}},methods:{onChange(e){e!==this.page&&(this.d_page=e,this.$emit(`page-change`,e-1))}},computed:{inputArialabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.jumpToPageInputLabel:void 0}},components:{JTPInput:S}};function B(e,t,n,r,o,s){let l=i(`JTPInput`);return c(),d(l,{ref:`jtpInput`,modelValue:o.d_page,class:a(e.cx(`pcJumpToPageInputText`)),"aria-label":s.inputArialabel,disabled:n.disabled,"onUpdate:modelValue":s.onChange,unstyled:e.unstyled,pt:e.ptm(`pcJumpToPageInputText`)},null,8,[`modelValue`,`class`,`aria-label`,`disabled`,`onUpdate:modelValue`,`unstyled`,`pt`])}var V=w(z,[[`render`,B]]),ne={name:`LastPageLink`,hostName:`Paginator`,extends:x,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleDoubleRightIcon:te},directives:{ripple:T}};function H(e,n,r,i,a,o){let s=T;return t((c(),h(`button`,m({class:e.cx(`last`),type:`button`},o.getPTOptions(`last`),{"data-pc-group-section":`pagebutton`}),[(c(),d(u(r.template||`AngleDoubleRightIcon`),m({class:e.cx(`lastIcon`)},o.getPTOptions(`lastIcon`)),null,16,[`class`]))],16)),[[s]])}var U=w(ne,[[`render`,H]]),W={name:`NextPageLink`,hostName:`Paginator`,extends:x,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleRightIcon:ee},directives:{ripple:T}};function G(e,n,r,i,a,o){let s=T;return t((c(),h(`button`,m({class:e.cx(`next`),type:`button`},o.getPTOptions(`next`),{"data-pc-group-section":`pagebutton`}),[(c(),d(u(r.template||`AngleRightIcon`),m({class:e.cx(`nextIcon`)},o.getPTOptions(`nextIcon`)),null,16,[`class`]))],16)),[[s]])}var K=w(W,[[`render`,G]]),q={name:`PageLinks`,hostName:`Paginator`,extends:x,inheritAttrs:!1,emits:[`click`],props:{value:Array,page:Number},methods:{getPTOptions(e,t){return this.ptm(t,{context:{active:e===this.page}})},onPageLinkClick(e,t){this.$emit(`click`,{originalEvent:e,value:t})},ariaPageLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},directives:{ripple:T}},J=[`aria-label`,`aria-current`,`onClick`,`data-p-active`];function Y(e,i,a,o,s,l){let u=T;return c(),h(`span`,m({class:e.cx(`pages`)},e.ptm(`pages`)),[(c(!0),h(g,null,n(a.value,n=>t((c(),h(`button`,m({key:n,class:e.cx(`page`,{pageLink:n}),type:`button`,"aria-label":l.ariaPageLabel(n),"aria-current":n-1===a.page?`page`:void 0,onClick:e=>l.onPageLinkClick(e,n)},{ref_for:!0},l.getPTOptions(n-1,`page`),{"data-p-active":n-1===a.page}),[v(r(n),1)],16,J)),[[u]])),128))],16)}var X=w(q,[[`render`,Y]]),Z={name:`PrevPageLink`,hostName:`Paginator`,extends:x,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleLeftIcon:D},directives:{ripple:T}};function re(e,n,r,i,a,o){let s=T;return t((c(),h(`button`,m({class:e.cx(`prev`),type:`button`},o.getPTOptions(`prev`),{"data-pc-group-section":`pagebutton`}),[(c(),d(u(r.template||`AngleLeftIcon`),m({class:e.cx(`prevIcon`)},o.getPTOptions(`prevIcon`)),null,16,[`class`]))],16)),[[s]])}var ie=w(Z,[[`render`,re]]),ae={name:`RowsPerPageDropdown`,hostName:`Paginator`,extends:x,emits:[`rows-change`],props:{options:Array,rows:Number,disabled:Boolean,templates:null},methods:{onChange(e){this.$emit(`rows-change`,e)}},computed:{rowsOptions(){let e=[];if(this.options)for(let t=0;t<this.options.length;t++)e.push({label:String(this.options[t]),value:this.options[t]});return e}},components:{RPPSelect:C}};function oe(e,t,n,r,o,l){let f=i(`RPPSelect`);return c(),d(f,{modelValue:n.rows,options:l.rowsOptions,optionLabel:`label`,optionValue:`value`,"onUpdate:modelValue":t[0]||=e=>l.onChange(e),class:a(e.cx(`pcRowPerPageDropdown`)),disabled:n.disabled,unstyled:e.unstyled,pt:e.ptm(`pcRowPerPageDropdown`),"data-pc-group-section":`pagedropdown`},p({_:2},[n.templates.rowsperpagedropdownicon?{name:`dropdownicon`,fn:s(e=>[(c(),d(u(n.templates.rowsperpagedropdownicon),{class:a(e.class)},null,8,[`class`]))]),key:`0`}:void 0]),1032,[`modelValue`,`options`,`class`,`disabled`,`unstyled`,`pt`])}var se=w(ae,[[`render`,oe]]),Q=e({default:()=>$}),ce={name:`Paginator`,extends:k,inheritAttrs:!1,emits:[`update:first`,`update:rows`,`page`],data(){return{d_first:this.first,d_rows:this.rows}},watch:{first(e){this.d_first=e},rows(e){this.d_rows=e},totalRecords(e){this.page>0&&e&&this.d_first>=e&&this.changePage(this.pageCount-1)}},mounted(){this.createStyle()},methods:{changePage(e){let t=this.pageCount;if(e>=0&&e<t){this.d_first=this.d_rows*e;let n={page:e,first:this.d_first,rows:this.d_rows,pageCount:t};this.$emit(`update:first`,this.d_first),this.$emit(`update:rows`,this.d_rows),this.$emit(`page`,n)}},changePageToFirst(e){this.isFirstPage||this.changePage(0),e.preventDefault()},changePageToPrev(e){this.changePage(this.page-1),e.preventDefault()},changePageLink(e){this.changePage(e.value-1),e.originalEvent.preventDefault()},changePageToNext(e){this.changePage(this.page+1),e.preventDefault()},changePageToLast(e){this.isLastPage||this.changePage(this.pageCount-1),e.preventDefault()},onRowChange(e){this.d_rows=e,this.changePage(this.page)},createStyle(){if(this.hasBreakpoints()&&!this.isUnstyled){this.styleElement=document.createElement(`style`),this.styleElement.type=`text/css`,y(this.styleElement,`nonce`,this.$primevue?.config?.csp?.nonce),document.body.appendChild(this.styleElement);let e=``,t=Object.keys(this.template),n={};t.sort((e,t)=>parseInt(e)-parseInt(t)).forEach(e=>{n[e]=this.template[e]});for(let[t,[r]]of Object.entries(Object.entries(n))){let i,a;a=r!=="default"&&typeof Object.keys(n)[t-1]==`string`?Number(Object.keys(n)[t-1].slice(0,-2))+1+`px`:Object.keys(n)[t-1],i=Object.entries(n)[t-1]?`and (min-width:${a})`:``,e+=r==="default"?`
                            @media screen ${i} {
                                .p-paginator[${this.$attrSelector}],
                                    display: flex;
                                }
                            }
                        `:`
.p-paginator-${r} {
    display: none;
}
@media screen ${i} and (max-width: ${r}) {
    .p-paginator-${r} {
        display: flex;
    }

    .p-paginator-default{
        display: none;
    }
}
                    `}this.styleElement.innerHTML=e}},hasBreakpoints(){return typeof this.template==`object`},getAriaLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria[e]:void 0}},computed:{templateItems(){let e={};if(this.hasBreakpoints()){e=this.template,e.default||(e.default=`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`);for(let t in e)e[t]=this.template[t].split(` `).map(e=>e.trim());return e}return e.default=this.template.split(` `).map(e=>e.trim()),e},page(){return Math.floor(this.d_first/this.d_rows)},pageCount(){return Math.ceil(this.totalRecords/this.d_rows)},isFirstPage(){return this.page===0},isLastPage(){return this.page===this.pageCount-1},calculatePageLinkBoundaries(){let e=this.pageCount,t=Math.min(this.pageLinkSize,e),n=Math.max(0,Math.ceil(this.page-t/2)),r=Math.min(e-1,n+t-1),i=this.pageLinkSize-(r-n+1);return n=Math.max(0,n-i),[n,r]},pageLinks(){let e=[],t=this.calculatePageLinkBoundaries,n=t[0],r=t[1];for(var i=n;i<=r;i++)e.push(i+1);return e},currentState(){return{page:this.page,first:this.d_first,rows:this.d_rows}},empty(){return this.pageCount===0},currentPage(){return this.pageCount>0?this.page+1:0},last(){return Math.min(this.d_first+this.rows,this.totalRecords)}},components:{CurrentPageReport:M,FirstPageLink:F,LastPageLink:U,NextPageLink:K,PageLinks:X,PrevPageLink:ie,RowsPerPageDropdown:se,JumpToPageDropdown:R,JumpToPageInput:V}};function le(e,t,r,a,s,u){let p=i(`FirstPageLink`),v=i(`PrevPageLink`),y=i(`NextPageLink`),b=i(`LastPageLink`),x=i(`PageLinks`),S=i(`CurrentPageReport`),C=i(`RowsPerPageDropdown`),w=i(`JumpToPageDropdown`),T=i(`JumpToPageInput`);return e.alwaysShow||u.pageLinks&&u.pageLinks.length>1?(c(),h(`nav`,o(m({key:0},e.ptmi(`paginatorContainer`))),[(c(!0),h(g,null,n(u.templateItems,(r,i)=>(c(),h(`div`,m({key:i,ref_for:!0,ref:`paginator`,class:e.cx(`paginator`,{key:i})},{ref_for:!0},e.ptm(`root`)),[e.$slots.container?l(e.$slots,`container`,{first:s.d_first+1,last:u.last,rows:s.d_rows,page:u.page,pageCount:u.pageCount,pageLinks:u.pageLinks,totalRecords:e.totalRecords,firstPageCallback:u.changePageToFirst,lastPageCallback:u.changePageToLast,prevPageCallback:u.changePageToPrev,nextPageCallback:u.changePageToNext,rowChangeCallback:u.onRowChange,changePageCallback:u.changePage},void 0,void 0,0):(c(),h(g,{key:1},[e.$slots.start?(c(),h(`div`,m({key:0,class:e.cx(`contentStart`)},{ref_for:!0},e.ptm(`contentStart`)),[l(e.$slots,`start`,{state:u.currentState})],16)):f(``,!0),_(`div`,m({class:e.cx(`content`)},{ref_for:!0},e.ptm(`content`)),[(c(!0),h(g,null,n(r,n=>(c(),h(g,{key:n},[n===`FirstPageLink`?(c(),d(p,{key:0,"aria-label":u.getAriaLabel(`firstPageLabel`),template:e.$slots.firsticon||e.$slots.firstpagelinkicon,onClick:t[0]||=e=>u.changePageToFirst(e),disabled:u.isFirstPage||u.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`PrevPageLink`?(c(),d(v,{key:1,"aria-label":u.getAriaLabel(`prevPageLabel`),template:e.$slots.previcon||e.$slots.prevpagelinkicon,onClick:t[1]||=e=>u.changePageToPrev(e),disabled:u.isFirstPage||u.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`NextPageLink`?(c(),d(y,{key:2,"aria-label":u.getAriaLabel(`nextPageLabel`),template:e.$slots.nexticon||e.$slots.nextpagelinkicon,onClick:t[2]||=e=>u.changePageToNext(e),disabled:u.isLastPage||u.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`LastPageLink`?(c(),d(b,{key:3,"aria-label":u.getAriaLabel(`lastPageLabel`),template:e.$slots.lasticon||e.$slots.lastpagelinkicon,onClick:t[3]||=e=>u.changePageToLast(e),disabled:u.isLastPage||u.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`PageLinks`?(c(),d(x,{key:4,"aria-label":u.getAriaLabel(`pageLabel`),value:u.pageLinks,page:u.page,onClick:t[4]||=e=>u.changePageLink(e),unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`value`,`page`,`unstyled`,`pt`])):n===`CurrentPageReport`?(c(),d(S,{key:5,"aria-live":`polite`,template:e.currentPageReportTemplate,currentPage:u.currentPage,page:u.page,pageCount:u.pageCount,first:s.d_first,rows:s.d_rows,totalRecords:e.totalRecords,unstyled:e.unstyled,pt:e.pt},null,8,[`template`,`currentPage`,`page`,`pageCount`,`first`,`rows`,`totalRecords`,`unstyled`,`pt`])):n===`RowsPerPageDropdown`&&e.rowsPerPageOptions?(c(),d(C,{key:6,"aria-label":u.getAriaLabel(`rowsPerPageLabel`),rows:s.d_rows,options:e.rowsPerPageOptions,onRowsChange:t[5]||=e=>u.onRowChange(e),disabled:u.empty,templates:e.$slots,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`rows`,`options`,`disabled`,`templates`,`unstyled`,`pt`])):n===`JumpToPageDropdown`?(c(),d(w,{key:7,"aria-label":u.getAriaLabel(`jumpToPageDropdownLabel`),page:u.page,pageCount:u.pageCount,onPageChange:t[6]||=e=>u.changePage(e),disabled:u.empty,templates:e.$slots,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`page`,`pageCount`,`disabled`,`templates`,`unstyled`,`pt`])):n===`JumpToPageInput`?(c(),d(T,{key:8,page:u.currentPage,onPageChange:t[7]||=e=>u.changePage(e),disabled:u.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`page`,`disabled`,`unstyled`,`pt`])):f(``,!0)],64))),128))],16),e.$slots.end?(c(),h(`div`,m({key:1,class:e.cx(`contentEnd`)},{ref_for:!0},e.ptm(`contentEnd`)),[l(e.$slots,`end`,{state:u.currentState})],16)):f(``,!0)],64))],16))),128))],16)):f(``,!0)}var $=w(ce,[[`render`,le]]);export{Q as n,O as r,$ as t};