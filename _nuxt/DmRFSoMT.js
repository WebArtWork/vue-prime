import{n as e}from"./hePW80VL.js";import{R as t,V as n,k as r,p as i,u as a}from"./C0jfPRRZ.js";import{r as o,t as s}from"./BEu0NvCe.js";import{t as c}from"./BDNMzG2s.js";var l=o.extend({name:`toolbar`,style:`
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
`,classes:{root:`p-toolbar p-component`,start:`p-toolbar-start`,center:`p-toolbar-center`,end:`p-toolbar-end`}}),u={name:`BaseToolbar`,extends:s,props:{ariaLabelledby:{type:String,default:null}},style:l,provide(){return{$pcToolbar:this,$parentInstance:this}}},d=e({default:()=>h}),f={name:`Toolbar`,extends:u,inheritAttrs:!1},p=[`aria-labelledby`];function m(e,o,s,c,l,u){return t(),i(`div`,r({class:e.cx(`root`),role:`toolbar`,"aria-labelledby":e.ariaLabelledby},e.ptmi(`root`)),[a(`div`,r({class:e.cx(`start`)},e.ptm(`start`)),[n(e.$slots,`start`)],16),a(`div`,r({class:e.cx(`center`)},e.ptm(`center`)),[n(e.$slots,`center`)],16),a(`div`,r({class:e.cx(`end`)},e.ptm(`end`)),[n(e.$slots,`end`)],16)],16,p)}var h=c(f,[[`render`,m]]);export{d as n,l as r,h as t};