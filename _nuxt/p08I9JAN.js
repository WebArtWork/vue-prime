//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Gn as r,Hn as i,Jn as a,Kn as o,Nr as s,Rn as c,Un as l,Wn as u,_ as d,br as f,c as p,dr as m,fr as h,hr as g,jr as ee,lr as _,nr as v,pr as y,s as b,wt as x,yr as S}from"#entry";import{n as C,r as w,t as T}from"./CsWMYv-F.js";import{t as E}from"./Djgj69vt.js";import{t as te}from"./CMcMFhnp.js";import{t as D}from"./C9TngOAc.js";var O=n.extend({name:`paginator`,style:`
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
`,classes:{paginator:({instance:e,key:t})=>[`p-paginator p-component`,{"p-paginator-default":!e.hasBreakpoints(),[`p-paginator-${t}`]:e.hasBreakpoints()}],content:`p-paginator-content`,contentStart:`p-paginator-content-start`,contentEnd:`p-paginator-content-end`,first:({instance:e})=>[`p-paginator-first`,{"p-disabled":e.$attrs.disabled}],firstIcon:`p-paginator-first-icon`,prev:({instance:e})=>[`p-paginator-prev`,{"p-disabled":e.$attrs.disabled}],prevIcon:`p-paginator-prev-icon`,next:({instance:e})=>[`p-paginator-next`,{"p-disabled":e.$attrs.disabled}],nextIcon:`p-paginator-next-icon`,last:({instance:e})=>[`p-paginator-last`,{"p-disabled":e.$attrs.disabled}],lastIcon:`p-paginator-last-icon`,pages:`p-paginator-pages`,page:({props:e,pageLink:t})=>[`p-paginator-page`,{"p-paginator-page-selected":t-1===e.page}],current:`p-paginator-current`,pcRowPerPageDropdown:`p-paginator-rpp-dropdown`,pcJumpToPageDropdown:`p-paginator-jtp-dropdown`,pcJumpToPageInputText:`p-paginator-jtp-input`}}),k={name:`BasePaginator`,extends:b,props:{totalRecords:{type:Number,default:0},rows:{type:Number,default:0},first:{type:Number,default:0},pageLinkSize:{type:Number,default:5},rowsPerPageOptions:{type:Array,default:null},template:{type:[Object,String],default:`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`},currentPageReportTemplate:{type:null,default:`({currentPage} of {totalPages})`},alwaysShow:{type:Boolean,default:!0}},style:O,provide(){return{$pcPaginator:this,$parentInstance:this}}},A={name:`CurrentPageReport`,hostName:`Paginator`,extends:b,props:{pageCount:{type:Number,default:0},currentPage:{type:Number,default:0},page:{type:Number,default:0},first:{type:Number,default:0},rows:{type:Number,default:0},totalRecords:{type:Number,default:0},template:{type:String,default:`({currentPage} of {totalPages})`}},computed:{text(){return this.template.replace(`{currentPage}`,this.currentPage).replace(`{totalPages}`,this.pageCount).replace(`{first}`,this.pageCount>0?this.first+1:0).replace(`{last}`,Math.min(this.first+this.rows,this.totalRecords)).replace(`{rows}`,this.rows).replace(`{totalRecords}`,this.totalRecords)}}};function j(e,t,n,i,a,o){return _(),r(`span`,v({class:e.cx(`current`)},e.ptm(`current`)),s(o.text),17)}var M=d(A,[[`render`,j]]),N={name:`FirstPageLink`,hostName:`Paginator`,extends:b,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleDoubleLeftIcon:w},directives:{ripple:p}};function P(e,t,n,i,a,o){let s=p;return f((_(),r(`button`,v({class:e.cx(`first`),type:`button`},o.getPTOptions(`first`),{"data-pc-group-section":`pagebutton`}),[(_(),l(g(n.template||`AngleDoubleLeftIcon`),v({class:e.cx(`firstIcon`)},o.getPTOptions(`firstIcon`)),null,16,[`class`]))],16)),[[s]])}var F=d(N,[[`render`,P]]),I={name:`JumpToPageDropdown`,hostName:`Paginator`,extends:b,emits:[`page-change`],props:{page:Number,pageCount:Number,disabled:Boolean,templates:null},methods:{onChange(e){this.$emit(`page-change`,e)}},computed:{pageOptions(){let e=[];for(let t=0;t<this.pageCount;t++)e.push({label:String(t+1),value:t});return e}},components:{JTPSelect:E}};function L(e,n,r,i,a,s){let c=y(`JTPSelect`);return _(),l(c,{modelValue:r.page,options:s.pageOptions,optionLabel:`label`,optionValue:`value`,"onUpdate:modelValue":n[0]||=e=>s.onChange(e),class:t(e.cx(`pcJumpToPageDropdown`)),disabled:r.disabled,unstyled:e.unstyled,pt:e.ptm(`pcJumpToPageDropdown`),"data-pc-group-section":`pagedropdown`},o({_:2},[r.templates.jumptopagedropdownicon?{name:`dropdownicon`,fn:S(e=>[(_(),l(g(r.templates.jumptopagedropdownicon),{class:t(e.class)},null,8,[`class`]))]),key:`0`}:void 0]),1032,[`modelValue`,`options`,`class`,`disabled`,`unstyled`,`pt`])}var R=d(I,[[`render`,L]]),z={name:`JumpToPageInput`,hostName:`Paginator`,extends:b,inheritAttrs:!1,emits:[`page-change`],props:{page:Number,pageCount:Number,disabled:Boolean},data(){return{d_page:this.page}},watch:{page(e){this.d_page=e}},methods:{onChange(e){e!==this.page&&(this.d_page=e,this.$emit(`page-change`,e-1))}},computed:{inputArialabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.jumpToPageInputLabel:void 0}},components:{JTPInput:te}};function B(e,n,r,i,a,o){let s=y(`JTPInput`);return _(),l(s,{ref:`jtpInput`,modelValue:a.d_page,class:t(e.cx(`pcJumpToPageInputText`)),"aria-label":o.inputArialabel,disabled:r.disabled,"onUpdate:modelValue":o.onChange,unstyled:e.unstyled,pt:e.ptm(`pcJumpToPageInputText`)},null,8,[`modelValue`,`class`,`aria-label`,`disabled`,`onUpdate:modelValue`,`unstyled`,`pt`])}var V=d(z,[[`render`,B]]),H={name:`LastPageLink`,hostName:`Paginator`,extends:b,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleDoubleRightIcon:C},directives:{ripple:p}};function ne(e,t,n,i,a,o){let s=p;return f((_(),r(`button`,v({class:e.cx(`last`),type:`button`},o.getPTOptions(`last`),{"data-pc-group-section":`pagebutton`}),[(_(),l(g(n.template||`AngleDoubleRightIcon`),v({class:e.cx(`lastIcon`)},o.getPTOptions(`lastIcon`)),null,16,[`class`]))],16)),[[s]])}var U=d(H,[[`render`,ne]]),W={name:`NextPageLink`,hostName:`Paginator`,extends:b,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleRightIcon:D},directives:{ripple:p}};function G(e,t,n,i,a,o){let s=p;return f((_(),r(`button`,v({class:e.cx(`next`),type:`button`},o.getPTOptions(`next`),{"data-pc-group-section":`pagebutton`}),[(_(),l(g(n.template||`AngleRightIcon`),v({class:e.cx(`nextIcon`)},o.getPTOptions(`nextIcon`)),null,16,[`class`]))],16)),[[s]])}var K=d(W,[[`render`,G]]),q={name:`PageLinks`,hostName:`Paginator`,extends:b,inheritAttrs:!1,emits:[`click`],props:{value:Array,page:Number},methods:{getPTOptions(e,t){return this.ptm(t,{context:{active:e===this.page}})},onPageLinkClick(e,t){this.$emit(`click`,{originalEvent:e,value:t})},ariaPageLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.pageLabel.replace(/{page}/g,e):void 0}},directives:{ripple:p}},J=[`aria-label`,`aria-current`,`onClick`,`data-p-active`];function Y(e,t,n,i,o,l){let u=p;return _(),r(`span`,v({class:e.cx(`pages`)},e.ptm(`pages`)),[(_(!0),r(c,null,m(n.value,t=>f((_(),r(`button`,v({key:t,class:e.cx(`page`,{pageLink:t}),type:`button`,"aria-label":l.ariaPageLabel(t),"aria-current":t-1===n.page?`page`:void 0,onClick:e=>l.onPageLinkClick(e,t)},{ref_for:!0},l.getPTOptions(t-1,`page`),{"data-p-active":t-1===n.page}),[a(s(t),1)],16,J)),[[u]])),128))],16)}var X=d(q,[[`render`,Y]]),Z={name:`PrevPageLink`,hostName:`Paginator`,extends:b,props:{template:{type:Function,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{disabled:this.$attrs.disabled}})}},components:{AngleLeftIcon:T},directives:{ripple:p}};function re(e,t,n,i,a,o){let s=p;return f((_(),r(`button`,v({class:e.cx(`prev`),type:`button`},o.getPTOptions(`prev`),{"data-pc-group-section":`pagebutton`}),[(_(),l(g(n.template||`AngleLeftIcon`),v({class:e.cx(`prevIcon`)},o.getPTOptions(`prevIcon`)),null,16,[`class`]))],16)),[[s]])}var ie=d(Z,[[`render`,re]]),ae={name:`RowsPerPageDropdown`,hostName:`Paginator`,extends:b,emits:[`rows-change`],props:{options:Array,rows:Number,disabled:Boolean,templates:null},methods:{onChange(e){this.$emit(`rows-change`,e)}},computed:{rowsOptions(){let e=[];if(this.options)for(let t=0;t<this.options.length;t++)e.push({label:String(this.options[t]),value:this.options[t]});return e}},components:{RPPSelect:E}};function oe(e,n,r,i,a,s){let c=y(`RPPSelect`);return _(),l(c,{modelValue:r.rows,options:s.rowsOptions,optionLabel:`label`,optionValue:`value`,"onUpdate:modelValue":n[0]||=e=>s.onChange(e),class:t(e.cx(`pcRowPerPageDropdown`)),disabled:r.disabled,unstyled:e.unstyled,pt:e.ptm(`pcRowPerPageDropdown`),"data-pc-group-section":`pagedropdown`},o({_:2},[r.templates.rowsperpagedropdownicon?{name:`dropdownicon`,fn:S(e=>[(_(),l(g(r.templates.rowsperpagedropdownicon),{class:t(e.class)},null,8,[`class`]))]),key:`0`}:void 0]),1032,[`modelValue`,`options`,`class`,`disabled`,`unstyled`,`pt`])}var se=d(ae,[[`render`,oe]]),Q=e({default:()=>$}),ce={name:`Paginator`,extends:k,inheritAttrs:!1,emits:[`update:first`,`update:rows`,`page`],data(){return{d_first:this.first,d_rows:this.rows}},watch:{first(e){this.d_first=e},rows(e){this.d_rows=e},totalRecords(e){this.page>0&&e&&this.d_first>=e&&this.changePage(this.pageCount-1)}},mounted(){this.createStyle()},methods:{changePage(e){let t=this.pageCount;if(e>=0&&e<t){this.d_first=this.d_rows*e;let n={page:e,first:this.d_first,rows:this.d_rows,pageCount:t};this.$emit(`update:first`,this.d_first),this.$emit(`update:rows`,this.d_rows),this.$emit(`page`,n)}},changePageToFirst(e){this.isFirstPage||this.changePage(0),e.preventDefault()},changePageToPrev(e){this.changePage(this.page-1),e.preventDefault()},changePageLink(e){this.changePage(e.value-1),e.originalEvent.preventDefault()},changePageToNext(e){this.changePage(this.page+1),e.preventDefault()},changePageToLast(e){this.isLastPage||this.changePage(this.pageCount-1),e.preventDefault()},onRowChange(e){this.d_rows=e,this.changePage(this.page)},createStyle(){if(this.hasBreakpoints()&&!this.isUnstyled){this.styleElement=document.createElement(`style`),this.styleElement.type=`text/css`,x(this.styleElement,`nonce`,this.$primevue?.config?.csp?.nonce),document.body.appendChild(this.styleElement);let e=``,t=Object.keys(this.template),n={};t.sort((e,t)=>parseInt(e)-parseInt(t)).forEach(e=>{n[e]=this.template[e]});for(let[t,[r]]of Object.entries(Object.entries(n))){let i,a;a=r!=="default"&&typeof Object.keys(n)[t-1]==`string`?Number(Object.keys(n)[t-1].slice(0,-2))+1+`px`:Object.keys(n)[t-1],i=Object.entries(n)[t-1]?`and (min-width:${a})`:``,e+=r==="default"?`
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
                    `}this.styleElement.innerHTML=e}},hasBreakpoints(){return typeof this.template==`object`},getAriaLabel(e){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria[e]:void 0}},computed:{templateItems(){let e={};if(this.hasBreakpoints()){e=this.template,e.default||(e.default=`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`);for(let t in e)e[t]=this.template[t].split(` `).map(e=>e.trim());return e}return e.default=this.template.split(` `).map(e=>e.trim()),e},page(){return Math.floor(this.d_first/this.d_rows)},pageCount(){return Math.ceil(this.totalRecords/this.d_rows)},isFirstPage(){return this.page===0},isLastPage(){return this.page===this.pageCount-1},calculatePageLinkBoundaries(){let e=this.pageCount,t=Math.min(this.pageLinkSize,e),n=Math.max(0,Math.ceil(this.page-t/2)),r=Math.min(e-1,n+t-1),i=this.pageLinkSize-(r-n+1);return n=Math.max(0,n-i),[n,r]},pageLinks(){let e=[],t=this.calculatePageLinkBoundaries,n=t[0],r=t[1];for(var i=n;i<=r;i++)e.push(i+1);return e},currentState(){return{page:this.page,first:this.d_first,rows:this.d_rows}},empty(){return this.pageCount===0},currentPage(){return this.pageCount>0?this.page+1:0},last(){return Math.min(this.d_first+this.rows,this.totalRecords)}},components:{CurrentPageReport:M,FirstPageLink:F,LastPageLink:U,NextPageLink:K,PageLinks:X,PrevPageLink:ie,RowsPerPageDropdown:se,JumpToPageDropdown:R,JumpToPageInput:V}};function le(e,t,n,a,o,s){let d=y(`FirstPageLink`),f=y(`PrevPageLink`),p=y(`NextPageLink`),g=y(`LastPageLink`),b=y(`PageLinks`),x=y(`CurrentPageReport`),S=y(`RowsPerPageDropdown`),C=y(`JumpToPageDropdown`),w=y(`JumpToPageInput`);return e.alwaysShow||s.pageLinks&&s.pageLinks.length>1?(_(),r(`nav`,ee(v({key:0},e.ptmi(`paginatorContainer`))),[(_(!0),r(c,null,m(s.templateItems,(n,a)=>(_(),r(`div`,v({key:a,ref_for:!0,ref:`paginator`,class:e.cx(`paginator`,{key:a})},{ref_for:!0},e.ptm(`root`)),[e.$slots.container?h(e.$slots,`container`,{first:o.d_first+1,last:s.last,rows:o.d_rows,page:s.page,pageCount:s.pageCount,pageLinks:s.pageLinks,totalRecords:e.totalRecords,firstPageCallback:s.changePageToFirst,lastPageCallback:s.changePageToLast,prevPageCallback:s.changePageToPrev,nextPageCallback:s.changePageToNext,rowChangeCallback:s.onRowChange,changePageCallback:s.changePage},void 0,void 0,0):(_(),r(c,{key:1},[e.$slots.start?(_(),r(`div`,v({key:0,class:e.cx(`contentStart`)},{ref_for:!0},e.ptm(`contentStart`)),[h(e.$slots,`start`,{state:s.currentState})],16)):u(``,!0),i(`div`,v({class:e.cx(`content`)},{ref_for:!0},e.ptm(`content`)),[(_(!0),r(c,null,m(n,n=>(_(),r(c,{key:n},[n===`FirstPageLink`?(_(),l(d,{key:0,"aria-label":s.getAriaLabel(`firstPageLabel`),template:e.$slots.firsticon||e.$slots.firstpagelinkicon,onClick:t[0]||=e=>s.changePageToFirst(e),disabled:s.isFirstPage||s.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`PrevPageLink`?(_(),l(f,{key:1,"aria-label":s.getAriaLabel(`prevPageLabel`),template:e.$slots.previcon||e.$slots.prevpagelinkicon,onClick:t[1]||=e=>s.changePageToPrev(e),disabled:s.isFirstPage||s.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`NextPageLink`?(_(),l(p,{key:2,"aria-label":s.getAriaLabel(`nextPageLabel`),template:e.$slots.nexticon||e.$slots.nextpagelinkicon,onClick:t[2]||=e=>s.changePageToNext(e),disabled:s.isLastPage||s.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`LastPageLink`?(_(),l(g,{key:3,"aria-label":s.getAriaLabel(`lastPageLabel`),template:e.$slots.lasticon||e.$slots.lastpagelinkicon,onClick:t[3]||=e=>s.changePageToLast(e),disabled:s.isLastPage||s.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`template`,`disabled`,`unstyled`,`pt`])):n===`PageLinks`?(_(),l(b,{key:4,"aria-label":s.getAriaLabel(`pageLabel`),value:s.pageLinks,page:s.page,onClick:t[4]||=e=>s.changePageLink(e),unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`value`,`page`,`unstyled`,`pt`])):n===`CurrentPageReport`?(_(),l(x,{key:5,"aria-live":`polite`,template:e.currentPageReportTemplate,currentPage:s.currentPage,page:s.page,pageCount:s.pageCount,first:o.d_first,rows:o.d_rows,totalRecords:e.totalRecords,unstyled:e.unstyled,pt:e.pt},null,8,[`template`,`currentPage`,`page`,`pageCount`,`first`,`rows`,`totalRecords`,`unstyled`,`pt`])):n===`RowsPerPageDropdown`&&e.rowsPerPageOptions?(_(),l(S,{key:6,"aria-label":s.getAriaLabel(`rowsPerPageLabel`),rows:o.d_rows,options:e.rowsPerPageOptions,onRowsChange:t[5]||=e=>s.onRowChange(e),disabled:s.empty,templates:e.$slots,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`rows`,`options`,`disabled`,`templates`,`unstyled`,`pt`])):n===`JumpToPageDropdown`?(_(),l(C,{key:7,"aria-label":s.getAriaLabel(`jumpToPageDropdownLabel`),page:s.page,pageCount:s.pageCount,onPageChange:t[6]||=e=>s.changePage(e),disabled:s.empty,templates:e.$slots,unstyled:e.unstyled,pt:e.pt},null,8,[`aria-label`,`page`,`pageCount`,`disabled`,`templates`,`unstyled`,`pt`])):n===`JumpToPageInput`?(_(),l(w,{key:8,page:s.currentPage,onPageChange:t[7]||=e=>s.changePage(e),disabled:s.empty,unstyled:e.unstyled,pt:e.pt},null,8,[`page`,`disabled`,`unstyled`,`pt`])):u(``,!0)],64))),128))],16),e.$slots.end?(_(),r(`div`,v({key:1,class:e.cx(`contentEnd`)},{ref_for:!0},e.ptm(`contentEnd`)),[h(e.$slots,`end`,{state:s.currentState})],16)):u(``,!0)],64))],16))),128))],16)):u(``,!0)}var $=d(ce,[[`render`,le]]);export{Q as n,O as r,$ as t};