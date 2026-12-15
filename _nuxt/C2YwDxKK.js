//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./Cua2wPMf.js";import{n,t as r}from"./JCmv2b4g.js";import{t as i}from"./UmDfQUUY.js";import{B as a,Gn as o,Un as s,Wn as c,_ as l,fr as u,hr as d,lr as f,nr as p,s as m}from"#entry";var h=a.extend({name:`inlinemessage`,style:`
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
`,classes:{root:({props:e,instance:t})=>[`p-inlinemessage p-component p-inlinemessage-`+e.severity,{"p-inlinemessage-icon-only":!t.$slots.default}],icon:({props:e})=>[`p-inlinemessage-icon`,e.icon],text:`p-inlinemessage-text`}}),g={name:`BaseInlineMessage`,extends:m,props:{severity:{type:String,default:`error`},icon:{type:String,default:void 0}},style:h,provide(){return{$pcInlineMessage:this,$parentInstance:this}}},_=e({default:()=>b}),v={name:`InlineMessage`,extends:g,inheritAttrs:!1,timeout:null,data(){return{visible:!0}},mounted(){this.sticky||setTimeout(()=>{this.visible=!1},this.life)},computed:{iconComponent(){return{info:r,success:t,warn:n,error:i}[this.severity]}}};function y(e,t,n,r,i,a){return f(),o(`div`,p({role:`alert`,"aria-live":`assertive`,"aria-atomic":`true`,class:e.cx(`root`)},e.ptmi(`root`)),[u(e.$slots,`icon`,{},()=>[(f(),s(d(e.icon?`span`:a.iconComponent),p({class:e.cx(`icon`)},e.ptm(`icon`)),null,16,[`class`]))]),e.$slots.default?(f(),o(`div`,p({key:0,class:e.cx(`text`)},e.ptm(`text`)),[u(e.$slots,`default`)],16)):c(``,!0)],16)}var b=l(v,[[`render`,y]]);export{_ as n,h as r,b as t};