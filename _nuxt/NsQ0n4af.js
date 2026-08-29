import{n as e}from"./hePW80VL.js";import{B as t,Ft as n,Q as r,R as i,V as a,d as o,g as s,k as c,p as l,r as u,u as d}from"./C0jfPRRZ.js";import{At as f,Pt as p,r as m}from"./BEu0NvCe.js";import{t as h}from"./CRHlWn3X.js";import{t as g}from"./XAFs8w6_.js";import{t as _}from"./BDNMzG2s.js";import{i as v}from"#entry";import{t as y}from"./BivimFW1.js";var b=m.extend({name:`selectbutton`,style:`
    .p-selectbutton {
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        outline-color: transparent;
        border-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton {
        border-radius: 0;
        border-width: 1px 1px 1px 0;
    }

    .p-selectbutton .p-togglebutton:focus-visible {
        position: relative;
        z-index: 1;
    }

    .p-selectbutton .p-togglebutton:first-child {
        border-inline-start-width: 1px;
        border-start-start-radius: dt('selectbutton.border.radius');
        border-end-start-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton .p-togglebutton:last-child {
        border-start-end-radius: dt('selectbutton.border.radius');
        border-end-end-radius: dt('selectbutton.border.radius');
    }

    .p-selectbutton.p-invalid {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }

    .p-selectbutton-fluid {
        width: 100%;
    }
    
    .p-selectbutton-fluid .p-togglebutton {
        flex: 1 1 0;
    }
`,classes:{root:({props:e,instance:t})=>[`p-selectbutton p-component`,{"p-invalid":t.$invalid,"p-selectbutton-fluid":e.fluid}]}}),x={name:`BaseSelectButton`,extends:y,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,multiple:Boolean,allowEmpty:{type:Boolean,default:!0},dataKey:null,ariaLabelledby:{type:String,default:null},size:{type:String,default:null},fluid:{type:Boolean,default:null}},style:b,provide(){return{$pcSelectButton:this,$parentInstance:this}}},S=e({default:()=>E}),C={name:`SelectButton`,extends:x,inheritAttrs:!1,emits:[`change`],methods:{getOptionLabel(e){return this.optionLabel?p(e,this.optionLabel):e},getOptionValue(e){return this.optionValue?p(e,this.optionValue):e},getOptionRenderKey(e){return this.dataKey?p(e,this.dataKey):this.getOptionLabel(e)},isOptionDisabled(e){return this.optionDisabled?p(e,this.optionDisabled):!1},isOptionReadonly(e){if(this.allowEmpty)return!1;let t=this.isSelected(e);return this.multiple?t&&this.d_value.length===1:t},onOptionSelect(e,t,n){if(this.disabled||this.isOptionDisabled(t)||this.isOptionReadonly(t))return;let r=this.isSelected(t),i=this.getOptionValue(t),a;if(this.multiple){if(r){if(a=this.d_value.filter(e=>!f(e,i,this.equalityKey)),!this.allowEmpty&&a.length===0)return}else a=this.d_value?[...this.d_value,i]:[i]}else{if(r&&!this.allowEmpty)return;a=r?null:i}this.writeValue(a,e),this.$emit(`change`,{originalEvent:e,value:a})},isSelected(e){let t=!1,n=this.getOptionValue(e);if(this.multiple){if(this.d_value){for(let e of this.d_value)if(f(e,n,this.equalityKey)){t=!0;break}}}else t=f(this.d_value,n,this.equalityKey);return t}},computed:{equalityKey(){return this.optionValue?null:this.dataKey},dataP(){return h({invalid:this.$invalid})}},directives:{ripple:v},components:{ToggleButton:g}},w=[`aria-labelledby`,`data-p`];function T(e,f,p,m,h,_){let v=g;return i(),l(`div`,c({class:e.cx(`root`),role:`group`,"aria-labelledby":e.ariaLabelledby},e.ptmi(`root`),{"data-p":_.dataP}),[(i(!0),l(u,null,t(e.options,(t,l)=>(i(),o(v,{key:_.getOptionRenderKey(t),modelValue:_.isSelected(t),onLabel:_.getOptionLabel(t),offLabel:_.getOptionLabel(t),disabled:e.disabled||_.isOptionDisabled(t),unstyled:e.unstyled,size:e.size,readonly:_.isOptionReadonly(t),onChange:e=>_.onOptionSelect(e,t,l),pt:e.ptm(`pcToggleButton`)},s({_:2},[e.$slots.option?{name:`default`,fn:r(()=>[a(e.$slots,`option`,{option:t,index:l},()=>[d(`span`,c({ref_for:!0},e.ptm(`pcToggleButton`).label),n(_.getOptionLabel(t)),17)])]),key:`0`}:void 0]),1032,[`modelValue`,`onLabel`,`offLabel`,`disabled`,`unstyled`,`size`,`readonly`,`onChange`,`pt`]))),128))],16,w)}var E=_(C,[[`render`,T]]);export{S as n,b as r,E as t};