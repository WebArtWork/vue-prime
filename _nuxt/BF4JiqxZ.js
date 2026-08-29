import{n as e}from"./hePW80VL.js";import{R as t,V as n,f as r,k as i,p as a}from"./C0jfPRRZ.js";import{r as o,t as s}from"./BEu0NvCe.js";import{t as c}from"./CRHlWn3X.js";import{t as l}from"./BDNMzG2s.js";var u=o.extend({name:`divider`,style:`
    .p-divider-horizontal {
        display: flex;
        width: 100%;
        position: relative;
        align-items: center;
        margin: dt('divider.horizontal.margin');
        padding: dt('divider.horizontal.padding');
    }

    .p-divider-horizontal:before {
        position: absolute;
        display: block;
        inset-block-start: 50%;
        inset-inline-start: 0;
        width: 100%;
        content: '';
        border-block-start: 1px solid dt('divider.border.color');
    }

    .p-divider-horizontal .p-divider-content {
        padding: dt('divider.horizontal.content.padding');
    }

    .p-divider-vertical {
        min-height: 100%;
        display: flex;
        position: relative;
        justify-content: center;
        margin: dt('divider.vertical.margin');
        padding: dt('divider.vertical.padding');
    }

    .p-divider-vertical:before {
        position: absolute;
        display: block;
        inset-block-start: 0;
        inset-inline-start: 50%;
        height: 100%;
        content: '';
        border-inline-start: 1px solid dt('divider.border.color');
    }

    .p-divider.p-divider-vertical .p-divider-content {
        padding: dt('divider.vertical.content.padding');
    }

    .p-divider-content {
        z-index: 1;
        background: dt('divider.content.background');
        color: dt('divider.content.color');
    }

    .p-divider-solid.p-divider-horizontal:before {
        border-block-start-style: solid;
    }

    .p-divider-solid.p-divider-vertical:before {
        border-inline-start-style: solid;
    }

    .p-divider-dashed.p-divider-horizontal:before {
        border-block-start-style: dashed;
    }

    .p-divider-dashed.p-divider-vertical:before {
        border-inline-start-style: dashed;
    }

    .p-divider-dotted.p-divider-horizontal:before {
        border-block-start-style: dotted;
    }

    .p-divider-dotted.p-divider-vertical:before {
        border-inline-start-style: dotted;
    }

    .p-divider-left:dir(rtl),
    .p-divider-right:dir(rtl) {
        flex-direction: row-reverse;
    }
`,classes:{root:({props:e})=>[`p-divider p-component`,`p-divider-`+e.layout,`p-divider-`+e.type,{"p-divider-left":e.layout===`horizontal`&&(!e.align||e.align===`left`)},{"p-divider-center":e.layout===`horizontal`&&e.align===`center`},{"p-divider-right":e.layout===`horizontal`&&e.align===`right`},{"p-divider-top":e.layout===`vertical`&&e.align===`top`},{"p-divider-center":e.layout===`vertical`&&(!e.align||e.align===`center`)},{"p-divider-bottom":e.layout===`vertical`&&e.align===`bottom`}],content:`p-divider-content`},inlineStyles:{root:({props:e})=>({justifyContent:e.layout===`horizontal`?e.align===`center`||e.align===null?`center`:e.align===`left`?`flex-start`:e.align===`right`?`flex-end`:null:null,alignItems:e.layout===`vertical`?e.align===`center`||e.align===null?`center`:e.align===`top`?`flex-start`:e.align===`bottom`?`flex-end`:null:null})}}),d={name:`BaseDivider`,extends:s,props:{align:{type:String,default:null},layout:{type:String,default:`horizontal`},type:{type:String,default:`solid`}},style:u,provide(){return{$pcDivider:this,$parentInstance:this}}},f=e({default:()=>_}),p={name:`Divider`,extends:d,inheritAttrs:!1,computed:{dataP(){return c({[this.align]:this.align,[this.layout]:this.layout,[this.type]:this.type})}}},m=[`aria-orientation`,`data-p`],h=[`data-p`];function g(e,o,s,c,l,u){return t(),a(`div`,i({class:e.cx(`root`),style:e.sx(`root`),role:`separator`,"aria-orientation":e.layout,"data-p":u.dataP},e.ptmi(`root`)),[e.$slots.default?(t(),a(`div`,i({key:0,class:e.cx(`content`),"data-p":u.dataP},e.ptm(`content`)),[n(e.$slots,`default`)],16,h)):r(``,!0)],16,m)}var _=l(p,[[`render`,g]]);export{f as n,u as r,_ as t};