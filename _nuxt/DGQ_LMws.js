import{n as e}from"./hePW80VL.js";import{R as t,V as n,k as r,p as i,y as a}from"./C0jfPRRZ.js";import{r as o}from"./BEu0NvCe.js";import{t as s}from"./BhBxdMxe.js";import{t as c}from"./BDNMzG2s.js";var l=o.extend({name:`overlaybadge`,style:`
    .p-overlaybadge {
        position: relative;
    }

    .p-overlaybadge .p-badge {
        position: absolute;
        inset-block-start: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
        outline-width: dt('overlaybadge.outline.width');
        outline-style: solid;
        outline-color: dt('overlaybadge.outline.color');
    }

    .p-overlaybadge .p-badge:dir(rtl) {
        transform: translate(-50%, -50%);
    }
`,classes:{root:`p-overlaybadge`}}),u={name:`OverlayBadge`,extends:s,style:l,provide(){return{$pcOverlayBadge:this,$parentInstance:this}}},d=e({default:()=>m}),f={name:`OverlayBadge`,extends:u,inheritAttrs:!1,components:{Badge:s}};function p(e,o,c,l,u,d){let f=s;return t(),i(`div`,r({class:e.cx(`root`)},e.ptmi(`root`)),[n(e.$slots,`default`),a(f,r(e.$props,{pt:e.ptm(`pcBadge`)}),null,16,[`pt`])],16)}var m=c(f,[[`render`,p]]);export{d as n,l as r,m as t};