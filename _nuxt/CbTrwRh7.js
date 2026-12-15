//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Gn as r,Hn as i,Nr as a,Wn as o,Wt as s,_ as c,br as l,c as u,fn as d,fr as f,lr as p,nr as m}from"#entry";import{t as h}from"./DG2I0Q2Z.js";var g=n.extend({name:`togglebutton`,style:`
    .p-togglebutton {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        color: dt('togglebutton.color');
        background: dt('togglebutton.background');
        border: 1px solid dt('togglebutton.border.color');
        padding: dt('togglebutton.padding');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
        border-radius: dt('togglebutton.border.radius');
        outline-color: transparent;
        font-weight: dt('togglebutton.font.weight');
    }

    .p-togglebutton-content {
        display: inline-flex;
        flex: 1 1 auto;
        align-items: center;
        justify-content: center;
        gap: dt('togglebutton.gap');
        padding: dt('togglebutton.content.padding');
        background: transparent;
        border-radius: dt('togglebutton.content.border.radius');
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover {
        background: dt('togglebutton.hover.background');
        color: dt('togglebutton.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked {
        background: dt('togglebutton.checked.background');
        border-color: dt('togglebutton.checked.border.color');
        color: dt('togglebutton.checked.color');
    }

    .p-togglebutton-checked .p-togglebutton-content {
        background: dt('togglebutton.content.checked.background');
        box-shadow: dt('togglebutton.content.checked.shadow');
    }

    .p-togglebutton:focus-visible {
        box-shadow: dt('togglebutton.focus.ring.shadow');
        outline: dt('togglebutton.focus.ring.width') dt('togglebutton.focus.ring.style') dt('togglebutton.focus.ring.color');
        outline-offset: dt('togglebutton.focus.ring.offset');
    }

    .p-togglebutton.p-invalid {
        border-color: dt('togglebutton.invalid.border.color');
    }

    .p-togglebutton:disabled {
        opacity: 1;
        cursor: default;
        background: dt('togglebutton.disabled.background');
        border-color: dt('togglebutton.disabled.border.color');
        color: dt('togglebutton.disabled.color');
    }

    .p-togglebutton-label,
    .p-togglebutton-icon {
        position: relative;
        transition: none;
    }

    .p-togglebutton-icon {
        color: dt('togglebutton.icon.color');
    }

    .p-togglebutton:not(:disabled):not(.p-togglebutton-checked):hover .p-togglebutton-icon {
        color: dt('togglebutton.icon.hover.color');
    }

    .p-togglebutton.p-togglebutton-checked .p-togglebutton-icon {
        color: dt('togglebutton.icon.checked.color');
    }

    .p-togglebutton:disabled .p-togglebutton-icon {
        color: dt('togglebutton.icon.disabled.color');
    }

    .p-togglebutton-sm {
        padding: dt('togglebutton.sm.padding');
        font-size: dt('togglebutton.sm.font.size');
    }

    .p-togglebutton-sm .p-togglebutton-content {
        padding: dt('togglebutton.content.sm.padding');
    }

    .p-togglebutton-lg {
        padding: dt('togglebutton.lg.padding');
        font-size: dt('togglebutton.lg.font.size');
    }

    .p-togglebutton-lg .p-togglebutton-content {
        padding: dt('togglebutton.content.lg.padding');
    }

    .p-togglebutton-fluid {
        width: 100%;
    }
`,classes:{root:({instance:e,props:t})=>[`p-togglebutton p-component`,{"p-togglebutton-checked":e.active,"p-invalid":e.$invalid,"p-togglebutton-fluid":t.fluid,"p-togglebutton-sm p-inputfield-sm":t.size===`small`,"p-togglebutton-lg p-inputfield-lg":t.size===`large`}],content:`p-togglebutton-content`,icon:`p-togglebutton-icon`,label:`p-togglebutton-label`}}),_={name:`BaseToggleButton`,extends:h,props:{onIcon:String,offIcon:String,onLabel:{type:String,default:`Yes`},offLabel:{type:String,default:`No`},readonly:{type:Boolean,default:!1},tabindex:{type:Number,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null},size:{type:String,default:null},fluid:{type:Boolean,default:null}},style:g,provide(){return{$pcToggleButton:this,$parentInstance:this}}},v=e({default:()=>C}),y={name:`ToggleButton`,extends:_,inheritAttrs:!1,emits:[`change`],methods:{getPTOptions(e){return(e===`root`?this.ptmi:this.ptm)(e,{context:{active:this.active,disabled:this.disabled}})},onChange(e){!this.disabled&&!this.readonly&&(this.writeValue(!this.d_value,e),this.$emit(`change`,e))},onBlur(e){this.formField.onBlur?.(e)}},computed:{active(){return this.d_value===!0},hasLabel(){return d(this.onLabel)&&d(this.offLabel)},label(){return this.hasLabel?this.d_value?this.onLabel:this.offLabel:`\xA0`},dataP(){return s({checked:this.active,invalid:this.$invalid,[this.size]:this.size})}},directives:{ripple:u}},b=[`tabindex`,`disabled`,`aria-pressed`,`aria-label`,`aria-labelledby`,`data-p-checked`,`data-p-disabled`,`data-p`],x=[`data-p`];function S(e,n,s,c,d,h){let g=u;return l((p(),r(`button`,m({type:`button`,class:e.cx(`root`),tabindex:e.tabindex,disabled:e.disabled,"aria-pressed":e.d_value,onClick:n[0]||=(...e)=>h.onChange&&h.onChange(...e),onBlur:n[1]||=(...e)=>h.onBlur&&h.onBlur(...e)},h.getPTOptions(`root`),{"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"data-p-checked":h.active,"data-p-disabled":e.disabled,"data-p":h.dataP}),[i(`span`,m({class:e.cx(`content`)},h.getPTOptions(`content`),{"data-p":h.dataP}),[f(e.$slots,`default`,{},()=>[f(e.$slots,`icon`,{value:e.d_value,class:t(e.cx(`icon`))},()=>[e.onIcon||e.offIcon?(p(),r(`span`,m({key:0,class:[e.cx(`icon`),e.d_value?e.onIcon:e.offIcon]},h.getPTOptions(`icon`)),null,16)):o(``,!0)]),i(`span`,m({class:e.cx(`label`)},h.getPTOptions(`label`)),a(h.label),17)])],16,x)],16,b)),[[g]])}var C=c(y,[[`render`,S]]);export{v as n,g as r,C as t};