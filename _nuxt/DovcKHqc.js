import{n as e}from"./hePW80VL.js";import{R as t,V as n,W as r,d as i,f as a,k as o,p as s}from"./C0jfPRRZ.js";import{r as c,t as l}from"./BEu0NvCe.js";import{t as u}from"./BDNMzG2s.js";import{t as d}from"./CC5hJ6D7.js";import{t as f}from"./CffzIS4s.js";import{n as p,t as m}from"./jgcYemW9.js";var h=c.extend({name:`inlinemessage`,style:`
    .p-inlinemessage {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: dt('inlinemessage.padding');
        border-radius: dt('inlinemessage.border.radius');
        gap: dt('inlinemessage.gap');
    }

    .p-inlinemessage-text {
        font-weight: dt('inlinemessage.text.font.weight');
    }

    .p-inlinemessage-icon {
        flex-shrink: 0;
        font-size: dt('inlinemessage.icon.size');
        width: dt('inlinemessage.icon.size');
        height: dt('inlinemessage.icon.size');
    }

    .p-inlinemessage-icon-only .p-inlinemessage-text {
        visibility: hidden;
        width: 0;
    }

    .p-inlinemessage-info {
        background: dt('inlinemessage.info.background');
        border: 1px solid dt('inlinemessage.info.border.color');
        color: dt('inlinemessage.info.color');
        box-shadow: dt('inlinemessage.info.shadow');
    }

    .p-inlinemessage-info .p-inlinemessage-icon {
        color: dt('inlinemessage.info.color');
    }

    .p-inlinemessage-success {
        background: dt('inlinemessage.success.background');
        border: 1px solid dt('inlinemessage.success.border.color');
        color: dt('inlinemessage.success.color');
        box-shadow: dt('inlinemessage.success.shadow');
    }

    .p-inlinemessage-success .p-inlinemessage-icon {
        color: dt('inlinemessage.success.color');
    }

    .p-inlinemessage-warn {
        background: dt('inlinemessage.warn.background');
        border: 1px solid dt('inlinemessage.warn.border.color');
        color: dt('inlinemessage.warn.color');
        box-shadow: dt('inlinemessage.warn.shadow');
    }

    .p-inlinemessage-warn .p-inlinemessage-icon {
        color: dt('inlinemessage.warn.color');
    }

    .p-inlinemessage-error {
        background: dt('inlinemessage.error.background');
        border: 1px solid dt('inlinemessage.error.border.color');
        color: dt('inlinemessage.error.color');
        box-shadow: dt('inlinemessage.error.shadow');
    }

    .p-inlinemessage-error .p-inlinemessage-icon {
        color: dt('inlinemessage.error.color');
    }

    .p-inlinemessage-secondary {
        background: dt('inlinemessage.secondary.background');
        border: 1px solid dt('inlinemessage.secondary.border.color');
        color: dt('inlinemessage.secondary.color');
        box-shadow: dt('inlinemessage.secondary.shadow');
    }

    .p-inlinemessage-secondary .p-inlinemessage-icon {
        color: dt('inlinemessage.secondary.color');
    }

    .p-inlinemessage-contrast {
        background: dt('inlinemessage.contrast.background');
        border: 1px solid dt('inlinemessage.contrast.border.color');
        color: dt('inlinemessage.contrast.color');
        box-shadow: dt('inlinemessage.contrast.shadow');
    }

    .p-inlinemessage-contrast .p-inlinemessage-icon {
        color: dt('inlinemessage.contrast.color');
    }
`,classes:{root:({props:e,instance:t})=>[`p-inlinemessage p-component p-inlinemessage-`+e.severity,{"p-inlinemessage-icon-only":!t.$slots.default}],icon:({props:e})=>[`p-inlinemessage-icon`,e.icon],text:`p-inlinemessage-text`}}),g={name:`BaseInlineMessage`,extends:l,props:{severity:{type:String,default:`error`},icon:{type:String,default:void 0}},style:h,provide(){return{$pcInlineMessage:this,$parentInstance:this}}},_=e({default:()=>b}),v={name:`InlineMessage`,extends:g,inheritAttrs:!1,timeout:null,data(){return{visible:!0}},mounted(){this.sticky||setTimeout(()=>{this.visible=!1},this.life)},computed:{iconComponent(){return{info:m,success:f,warn:p,error:d}[this.severity]}}};function y(e,c,l,u,d,f){return t(),s(`div`,o({role:`alert`,"aria-live":`assertive`,"aria-atomic":`true`,class:e.cx(`root`)},e.ptmi(`root`)),[n(e.$slots,`icon`,{},()=>[(t(),i(r(e.icon?`span`:f.iconComponent),o({class:e.cx(`icon`)},e.ptm(`icon`)),null,16,[`class`]))]),e.$slots.default?(t(),s(`div`,o({key:0,class:e.cx(`text`)},e.ptm(`text`)),[n(e.$slots,`default`)],16)):a(``,!0)],16)}var b=u(v,[[`render`,y]]);export{_ as n,h as r,b as t};