//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Yn as r,_ as i,fr as a,lr as o,nr as s,r as c}from"#entry";var l=t.extend({name:`overlaybadge`,style:`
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
`,classes:{root:`p-overlaybadge`}}),u={name:`OverlayBadge`,extends:c,style:l,provide(){return{$pcOverlayBadge:this,$parentInstance:this}}},d=e({default:()=>m}),f={name:`OverlayBadge`,extends:u,inheritAttrs:!1,components:{Badge:c}};function p(e,t,i,l,u,d){return o(),n(`div`,s({class:e.cx(`root`)},e.ptmi(`root`)),[a(e.$slots,`default`),r(c,s(e.$props,{pt:e.ptm(`pcBadge`)}),null,16,[`pt`])],16)}var m=i(f,[[`render`,p]]);export{d as n,l as r,m as t};