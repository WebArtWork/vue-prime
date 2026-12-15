//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Hn as r,_ as i,fr as a,lr as o,nr as s,s as c}from"#entry";var l=t.extend({name:`toolbar`,style:`
    .p-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        padding: dt('toolbar.padding');
        background: dt('toolbar.background');
        border: 1px solid dt('toolbar.border.color');
        color: dt('toolbar.color');
        border-radius: dt('toolbar.border.radius');
        gap: dt('toolbar.gap');
    }

    .p-toolbar-start,
    .p-toolbar-center,
    .p-toolbar-end {
        display: flex;
        align-items: center;
    }
`,classes:{root:`p-toolbar p-component`,start:`p-toolbar-start`,center:`p-toolbar-center`,end:`p-toolbar-end`}}),u={name:`BaseToolbar`,extends:c,props:{ariaLabelledby:{type:String,default:null}},style:l,provide(){return{$pcToolbar:this,$parentInstance:this}}},d=e({default:()=>h}),f={name:`Toolbar`,extends:u,inheritAttrs:!1},p=[`aria-labelledby`];function m(e,t,i,c,l,u){return o(),n(`div`,s({class:e.cx(`root`),role:`toolbar`,"aria-labelledby":e.ariaLabelledby},e.ptmi(`root`)),[r(`div`,s({class:e.cx(`start`)},e.ptm(`start`)),[a(e.$slots,`start`)],16),r(`div`,s({class:e.cx(`center`)},e.ptm(`center`)),[a(e.$slots,`center`)],16),r(`div`,s({class:e.cx(`end`)},e.ptm(`end`)),[a(e.$slots,`end`)],16)],16,p)}var h=i(f,[[`render`,m]]);export{d as n,l as r,h as t};