//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Gn as r,Hn as i,Jn as a,Kn as o,Nr as s,Rn as c,Un as l,Wn as u,_ as d,en as f,fr as p,in as m,lr as h,nr as g,pr as _,s as v,un as y,yr as b}from"#entry";import{t as x}from"./p08I9JAN.js";var S=n.extend({name:`dataview`,style:`
    .p-dataview {
        position: relative;
        display: block;
        border-color: dt('dataview.border.color');
        border-width: dt('dataview.border.width');
        border-style: solid;
        border-radius: dt('dataview.border.radius');
        padding: dt('dataview.padding');
    }

    .p-dataview-header {
        background: dt('dataview.header.background');
        color: dt('dataview.header.color');
        border-color: dt('dataview.header.border.color');
        border-width: dt('dataview.header.border.width');
        border-style: solid;
        padding: dt('dataview.header.padding');
        border-radius: dt('dataview.header.border.radius');
    }

    .p-dataview-content {
        background: dt('dataview.content.background');
        border-color: dt('dataview.content.border.color');
        border-width: dt('dataview.content.border.width');
        border-style: solid;
        color: dt('dataview.content.color');
        padding: dt('dataview.content.padding');
        border-radius: dt('dataview.content.border.radius');
    }

    .p-dataview-footer {
        background: dt('dataview.footer.background');
        color: dt('dataview.footer.color');
        border-color: dt('dataview.footer.border.color');
        border-width: dt('dataview.footer.border.width');
        border-style: solid;
        padding: dt('dataview.footer.padding');
        border-radius: dt('dataview.footer.border.radius');
    }

    .p-dataview-paginator-top {
        border-width: dt('dataview.paginator.top.border.width');
        border-color: dt('dataview.paginator.top.border.color');
        border-style: solid;
    }

    .p-dataview-paginator-bottom {
        border-width: dt('dataview.paginator.bottom.border.width');
        border-color: dt('dataview.paginator.bottom.border.color');
        border-style: solid;
    }

    .p-dataview-loading-overlay {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;
    }
`,classes:{root:({props:e})=>[`p-dataview p-component`,{"p-dataview-list":e.layout===`list`,"p-dataview-grid":e.layout===`grid`}],header:`p-dataview-header`,pcPaginator:({position:e})=>`p-dataview-paginator-`+e,content:`p-dataview-content`,emptyMessage:`p-dataview-empty-message`,footer:`p-dataview-footer`}}),C={name:`BaseDataView`,extends:v,props:{value:{type:Array,default:null},layout:{type:String,default:`list`},rows:{type:Number,default:0},first:{type:Number,default:0},totalRecords:{type:Number,default:0},paginator:{type:Boolean,default:!1},paginatorPosition:{type:String,default:`bottom`},alwaysShowPaginator:{type:Boolean,default:!0},paginatorTemplate:{type:String,default:`FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown`},pageLinkSize:{type:Number,default:5},rowsPerPageOptions:{type:Array,default:null},currentPageReportTemplate:{type:String,default:`({currentPage} of {totalPages})`},sortField:{type:[String,Function],default:null},sortOrder:{type:Number,default:null},lazy:{type:Boolean,default:!1},dataKey:{type:String,default:null}},style:S,provide(){return{$pcDataView:this,$parentInstance:this}}},w=e({default:()=>D}),T={name:`DataView`,extends:C,inheritAttrs:!1,emits:[`update:first`,`update:rows`,`page`],data(){return{d_first:this.first,d_rows:this.rows}},watch:{first(e){this.d_first=e},rows(e){this.d_rows=e},sortField(){this.resetPage()},sortOrder(){this.resetPage()}},methods:{getKey(e,t){return this.dataKey?y(e,this.dataKey):t},onPage(e){this.d_first=e.first,this.d_rows=e.rows,this.$emit(`update:first`,this.d_first),this.$emit(`update:rows`,this.d_rows),this.$emit(`page`,e)},sort(){if(this.value){let e=[...this.value],t=f();return e.sort((e,n)=>{let r=y(e,this.sortField),i=y(n,this.sortField);return m(r,i,this.sortOrder,t)}),e}return null},resetPage(){this.d_first=0,this.$emit(`update:first`,this.d_first)}},computed:{getTotalRecords(){return this.totalRecords?this.totalRecords:this.value?this.value.length:0},empty(){return!this.value||this.value.length===0},emptyMessageText(){return this.$primevue.config?.locale?.emptyMessage||``},paginatorTop(){return this.paginator&&(this.paginatorPosition!==`bottom`||this.paginatorPosition===`both`)},paginatorBottom(){return this.paginator&&(this.paginatorPosition!==`top`||this.paginatorPosition===`both`)},items(){if(this.value&&this.value.length){let e=this.value;if(e&&e.length&&this.sortField&&(e=this.sort()),this.paginator){let t=this.lazy?0:this.d_first;return e.slice(t,t+this.d_rows)}return e}return null}},components:{DVPaginator:x}};function E(e,n,d,f,m,v){let y=_(`DVPaginator`);return h(),r(`div`,g({class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.header?(h(),r(`div`,g({key:0,class:e.cx(`header`)},e.ptm(`header`)),[p(e.$slots,`header`)],16)):u(``,!0),v.paginatorTop?(h(),l(y,{key:1,rows:m.d_rows,first:m.d_first,totalRecords:v.getTotalRecords,pageLinkSize:e.pageLinkSize,template:e.paginatorTemplate,rowsPerPageOptions:e.rowsPerPageOptions,currentPageReportTemplate:e.currentPageReportTemplate,class:t(e.cx(`pcPaginator`,{position:`top`})),alwaysShow:e.alwaysShowPaginator,onPage:n[0]||=e=>v.onPage(e),unstyled:e.unstyled,pt:e.ptm(`pcPaginator`)},o({_:2},[e.$slots.paginatorcontainer?{name:`container`,fn:b(t=>[p(e.$slots,`paginatorcontainer`,{first:t.first,last:t.last,rows:t.rows,page:t.page,pageCount:t.pageCount,pageLinks:t.pageLinks,totalRecords:t.totalRecords,firstPageCallback:t.firstPageCallback,lastPageCallback:t.lastPageCallback,prevPageCallback:t.prevPageCallback,nextPageCallback:t.nextPageCallback,rowChangeCallback:t.rowChangeCallback,changePageCallback:t.changePageCallback})]),key:`0`}:void 0,e.$slots.paginatorstart?{name:`start`,fn:b(()=>[p(e.$slots,`paginatorstart`)]),key:`1`}:void 0,e.$slots.paginatorend?{name:`end`,fn:b(()=>[p(e.$slots,`paginatorend`)]),key:`2`}:void 0]),1032,[`rows`,`first`,`totalRecords`,`pageLinkSize`,`template`,`rowsPerPageOptions`,`currentPageReportTemplate`,`class`,`alwaysShow`,`unstyled`,`pt`])):u(``,!0),i(`div`,g({class:e.cx(`content`)},e.ptm(`content`)),[v.empty?(h(),r(`div`,g({key:1,class:e.cx(`emptyMessage`)},e.ptm(`emptyMessage`)),[p(e.$slots,`empty`,{layout:e.layout},()=>[a(s(v.emptyMessageText),1)])],16)):(h(),r(c,{key:0},[e.$slots.list&&e.layout===`list`?p(e.$slots,`list`,{items:v.items},void 0,void 0,0):u(``,!0),e.$slots.grid&&e.layout===`grid`?p(e.$slots,`grid`,{items:v.items},void 0,void 0,1):u(``,!0)],64))],16),v.paginatorBottom?(h(),l(y,{key:2,rows:m.d_rows,first:m.d_first,totalRecords:v.getTotalRecords,pageLinkSize:e.pageLinkSize,template:e.paginatorTemplate,rowsPerPageOptions:e.rowsPerPageOptions,currentPageReportTemplate:e.currentPageReportTemplate,class:t(e.cx(`pcPaginator`,{position:`bottom`})),alwaysShow:e.alwaysShowPaginator,onPage:n[1]||=e=>v.onPage(e),unstyled:e.unstyled,pt:e.ptm(`pcPaginator`)},o({_:2},[e.$slots.paginatorcontainer?{name:`container`,fn:b(t=>[p(e.$slots,`paginatorcontainer`,{first:t.first,last:t.last,rows:t.rows,page:t.page,pageCount:t.pageCount,pageLinks:t.pageLinks,totalRecords:t.totalRecords,firstPageCallback:t.firstPageCallback,lastPageCallback:t.lastPageCallback,prevPageCallback:t.prevPageCallback,nextPageCallback:t.nextPageCallback,rowChangeCallback:t.rowChangeCallback,changePageCallback:t.changePageCallback})]),key:`0`}:void 0,e.$slots.paginatorstart?{name:`start`,fn:b(()=>[p(e.$slots,`paginatorstart`)]),key:`1`}:void 0,e.$slots.paginatorend?{name:`end`,fn:b(()=>[p(e.$slots,`paginatorend`)]),key:`2`}:void 0]),1032,[`rows`,`first`,`totalRecords`,`pageLinkSize`,`template`,`rowsPerPageOptions`,`currentPageReportTemplate`,`class`,`alwaysShow`,`unstyled`,`pt`])):u(``,!0),e.$slots.footer?(h(),r(`div`,g({key:3,class:e.cx(`footer`)},e.ptm(`footer`)),[p(e.$slots,`footer`)],16)):u(``,!0)],16)}var D=d(T,[[`render`,E]]);export{w as n,S as r,D as t};