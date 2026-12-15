//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Hn as r,Kn as i,Nr as a,Rn as o,Un as s,Wt as c,_ as l,c as u,dr as d,fr as f,lr as p,nr as m,sn as h,un as g,yr as _}from"#entry";import{t as v}from"./CbTrwRh7.js";import{t as y}from"./DG2I0Q2Z.js";var b=t.extend({name:`selectbutton`,style:`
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
`,classes:{root:({props:e,instance:t})=>[`p-selectbutton p-component`,{"p-invalid":t.$invalid,"p-selectbutton-fluid":e.fluid}]}}),x={name:`BaseSelectButton`,extends:y,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,multiple:Boolean,allowEmpty:{type:Boolean,default:!0},dataKey:null,ariaLabelledby:{type:String,default:null},size:{type:String,default:null},fluid:{type:Boolean,default:null}},style:b,provide(){return{$pcSelectButton:this,$parentInstance:this}}},S=e({default:()=>E}),C={name:`SelectButton`,extends:x,inheritAttrs:!1,emits:[`change`],methods:{getOptionLabel(e){return this.optionLabel?g(e,this.optionLabel):e},getOptionValue(e){return this.optionValue?g(e,this.optionValue):e},getOptionRenderKey(e){return this.dataKey?g(e,this.dataKey):this.getOptionLabel(e)},isOptionDisabled(e){return this.optionDisabled?g(e,this.optionDisabled):!1},isOptionReadonly(e){if(this.allowEmpty)return!1;let t=this.isSelected(e);return this.multiple?t&&this.d_value.length===1:t},onOptionSelect(e,t,n){if(this.disabled||this.isOptionDisabled(t)||this.isOptionReadonly(t))return;let r=this.isSelected(t),i=this.getOptionValue(t),a;if(this.multiple){if(r){if(a=this.d_value.filter(e=>!h(e,i,this.equalityKey)),!this.allowEmpty&&a.length===0)return}else a=this.d_value?[...this.d_value,i]:[i]}else{if(r&&!this.allowEmpty)return;a=r?null:i}this.writeValue(a,e),this.$emit(`change`,{originalEvent:e,value:a})},isSelected(e){let t=!1,n=this.getOptionValue(e);if(this.multiple){if(this.d_value){for(let e of this.d_value)if(h(e,n,this.equalityKey)){t=!0;break}}}else t=h(this.d_value,n,this.equalityKey);return t}},computed:{equalityKey(){return this.optionValue?null:this.dataKey},dataP(){return c({invalid:this.$invalid})}},directives:{ripple:u},components:{ToggleButton:v}},w=[`aria-labelledby`,`data-p`];function T(e,t,c,l,u,h){return p(),n(`div`,m({class:e.cx(`root`),role:`group`,"aria-labelledby":e.ariaLabelledby},e.ptmi(`root`),{"data-p":h.dataP}),[(p(!0),n(o,null,d(e.options,(t,n)=>(p(),s(v,{key:h.getOptionRenderKey(t),modelValue:h.isSelected(t),onLabel:h.getOptionLabel(t),offLabel:h.getOptionLabel(t),disabled:e.disabled||h.isOptionDisabled(t),unstyled:e.unstyled,size:e.size,readonly:h.isOptionReadonly(t),onChange:e=>h.onOptionSelect(e,t,n),pt:e.ptm(`pcToggleButton`)},i({_:2},[e.$slots.option?{name:`default`,fn:_(()=>[f(e.$slots,`option`,{option:t,index:n},()=>[r(`span`,m({ref_for:!0},e.ptm(`pcToggleButton`).label),a(h.getOptionLabel(t)),17)])]),key:`0`}:void 0]),1032,[`modelValue`,`onLabel`,`offLabel`,`disabled`,`unstyled`,`size`,`readonly`,`onChange`,`pt`]))),128))],16,w)}var E=l(C,[[`render`,T]]);export{S as n,b as r,E as t};