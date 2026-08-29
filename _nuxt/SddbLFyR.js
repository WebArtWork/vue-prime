import{n as e}from"./hePW80VL.js";import{H as t,Mt as n,R as r,V as i,d as a,f as o,k as s,ot as c,p as l,pt as u,u as d}from"./C0jfPRRZ.js";import{At as f,Ft as p,r as m}from"./BEu0NvCe.js";import{t as h}from"./CRHlWn3X.js";import{t as g}from"./BDNMzG2s.js";import{t as _}from"./BlP-F_KN.js";import{t as v}from"./BcWOk_pi.js";import{t as y}from"./CffzIS4s.js";var b=m.extend({name:`checkbox`,style:`
    .p-checkbox {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('checkbox.width');
        height: dt('checkbox.height');
    }

    .p-checkbox-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        inset-block-start: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border: 1px solid transparent;
        border-radius: dt('checkbox.border.radius');
    }

    .p-checkbox-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: dt('checkbox.border.radius');
        border: 1px solid dt('checkbox.border.color');
        background: dt('checkbox.background');
        width: dt('checkbox.width');
        height: dt('checkbox.height');
        transition:
            background dt('checkbox.transition.duration'),
            color dt('checkbox.transition.duration'),
            border-color dt('checkbox.transition.duration'),
            box-shadow dt('checkbox.transition.duration'),
            outline-color dt('checkbox.transition.duration');
        outline-color: transparent;
        box-shadow: dt('checkbox.shadow');
    }

    .p-checkbox-icon {
        transition-duration: dt('checkbox.transition.duration');
        color: dt('checkbox.icon.color');
        font-size: dt('checkbox.icon.size');
        width: dt('checkbox.icon.size');
        height: dt('checkbox.icon.size');
    }

    .p-checkbox:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        border-color: dt('checkbox.hover.border.color');
    }

    .p-checkbox-checked .p-checkbox-box {
        border-color: dt('checkbox.checked.border.color');
        background: dt('checkbox.checked.background');
    }

    .p-checkbox-checked .p-checkbox-icon {
        color: dt('checkbox.icon.checked.color');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        background: dt('checkbox.checked.hover.background');
        border-color: dt('checkbox.checked.hover.border.color');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-icon {
        color: dt('checkbox.icon.checked.hover.color');
    }

    .p-checkbox:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
        border-color: dt('checkbox.focus.border.color');
        box-shadow: dt('checkbox.focus.ring.shadow');
        outline: dt('checkbox.focus.ring.width') dt('checkbox.focus.ring.style') dt('checkbox.focus.ring.color');
        outline-offset: dt('checkbox.focus.ring.offset');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
        border-color: dt('checkbox.checked.focus.border.color');
    }

    .p-checkbox.p-invalid > .p-checkbox-box {
        border-color: dt('checkbox.invalid.border.color');
    }

    .p-checkbox.p-variant-filled .p-checkbox-box {
        background: dt('checkbox.filled.background');
    }

    .p-checkbox-checked.p-variant-filled .p-checkbox-box {
        background: dt('checkbox.checked.background');
    }

    .p-checkbox-checked.p-variant-filled:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        background: dt('checkbox.checked.hover.background');
    }

    .p-checkbox.p-disabled {
        opacity: 1;
    }

    .p-checkbox.p-disabled .p-checkbox-box {
        background: dt('checkbox.disabled.background');
        border-color: dt('checkbox.checked.disabled.border.color');
    }

    .p-checkbox.p-disabled .p-checkbox-box .p-checkbox-icon {
        color: dt('checkbox.icon.disabled.color');
    }

    .p-checkbox-sm,
    .p-checkbox-sm .p-checkbox-box {
        width: dt('checkbox.sm.width');
        height: dt('checkbox.sm.height');
    }

    .p-checkbox-sm .p-checkbox-icon {
        font-size: dt('checkbox.icon.sm.size');
        width: dt('checkbox.icon.sm.size');
        height: dt('checkbox.icon.sm.size');
    }

    .p-checkbox-lg,
    .p-checkbox-lg .p-checkbox-box {
        width: dt('checkbox.lg.width');
        height: dt('checkbox.lg.height');
    }

    .p-checkbox-lg .p-checkbox-icon {
        font-size: dt('checkbox.icon.lg.size');
        width: dt('checkbox.icon.lg.size');
        height: dt('checkbox.icon.lg.size');
    }
`,classes:{root:({instance:e,props:t})=>[`p-checkbox p-component`,{"p-checkbox-checked":e.checked,"p-disabled":t.disabled,"p-invalid":e.$pcCheckboxGroup?e.$pcCheckboxGroup.$invalid:e.$invalid,"p-variant-filled":e.$variant===`filled`,"p-checkbox-sm p-inputfield-sm":t.size===`small`,"p-checkbox-lg p-inputfield-lg":t.size===`large`}],box:`p-checkbox-box`,input:`p-checkbox-input`,icon:`p-checkbox-icon`}}),x={name:`BaseCheckbox`,extends:_,props:{value:null,binary:Boolean,indeterminate:{type:Boolean,default:!1},trueValue:{type:null,default:!0},falseValue:{type:null,default:!1},readonly:{type:Boolean,default:!1},required:{type:Boolean,default:!1},tabindex:{type:Number,default:null},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:b,provide(){return{$pcCheckbox:this,$parentInstance:this}}},S=e({default:()=>O}),C={name:`Checkbox`,extends:x,inheritAttrs:!1,emits:[`change`,`focus`,`blur`,`update:indeterminate`],inject:{$pcCheckboxGroup:{default:void 0}},data(){return{d_indeterminate:this.indeterminate}},watch:{indeterminate(e){this.d_indeterminate=e,this.updateIndeterminate()}},mounted(){this.updateIndeterminate()},updated(){this.updateIndeterminate()},methods:{getPTOptions(e){return(e===`root`?this.ptmi:this.ptm)(e,{context:{checked:this.checked,indeterminate:this.d_indeterminate,disabled:this.disabled}})},onChange(e){if(!this.disabled&&!this.readonly){let t=this.$pcCheckboxGroup?this.$pcCheckboxGroup.d_value:this.d_value,n;n=this.binary?this.d_indeterminate?this.trueValue:this.checked?this.falseValue:this.trueValue:this.checked||this.d_indeterminate?t.filter(e=>!f(e,this.value)):t?[...t,this.value]:[this.value],this.d_indeterminate&&(this.d_indeterminate=!1,this.$emit(`update:indeterminate`,this.d_indeterminate)),this.$pcCheckboxGroup?this.$pcCheckboxGroup.writeValue(n,e):this.writeValue(n,e),this.$emit(`change`,e)}},onFocus(e){this.$emit(`focus`,e)},onBlur(e){this.$emit(`blur`,e),this.formField.onBlur?.(e)},updateIndeterminate(){this.$refs.input&&(this.$refs.input.indeterminate=this.d_indeterminate)}},computed:{groupName(){return this.$pcCheckboxGroup?this.$pcCheckboxGroup.groupName:this.$formName},checked(){let e=this.$pcCheckboxGroup?this.$pcCheckboxGroup.d_value:this.d_value;return this.d_indeterminate?!1:this.binary?e===this.trueValue:p(this.value,e)},dataP(){return h({invalid:this.$invalid,checked:this.checked,disabled:this.disabled,filled:this.$variant===`filled`,[this.size]:this.size})}},components:{CheckIcon:y,MinusIcon:v}},w=[`data-p-checked`,`data-p-indeterminate`,`data-p-disabled`,`data-p`],T=[`id`,`value`,`name`,`checked`,`tabindex`,`disabled`,`readonly`,`required`,`aria-labelledby`,`aria-label`,`aria-invalid`],E=[`data-p`];function D(e,f,p,m,h,g){let _=t(`CheckIcon`),v=t(`MinusIcon`);return r(),l(`div`,s({class:e.cx(`root`)},g.getPTOptions(`root`),{"data-p-checked":g.checked,"data-p-indeterminate":h.d_indeterminate||void 0,"data-p-disabled":e.disabled,"data-p":g.dataP}),[d(`input`,s({ref:`input`,id:e.inputId,type:`checkbox`,class:[e.cx(`input`),e.inputClass],style:e.inputStyle,value:e.value,name:g.groupName,checked:g.checked,tabindex:e.tabindex,disabled:e.disabled,readonly:`readonly`in e?e.readonly:u(c),required:e.required,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-invalid":e.invalid||void 0,onFocus:f[0]||=(...e)=>g.onFocus&&g.onFocus(...e),onBlur:f[1]||=(...e)=>g.onBlur&&g.onBlur(...e),onChange:f[2]||=(...e)=>g.onChange&&g.onChange(...e)},g.getPTOptions(`input`)),null,16,T),d(`div`,s({class:e.cx(`box`)},g.getPTOptions(`box`),{"data-p":g.dataP}),[i(e.$slots,`icon`,{checked:g.checked,indeterminate:h.d_indeterminate,class:n(e.cx(`icon`)),dataP:g.dataP},()=>[g.checked?(r(),a(_,s({key:0,class:e.cx(`icon`)},g.getPTOptions(`icon`),{"data-p":g.dataP}),null,16,[`class`,`data-p`])):h.d_indeterminate?(r(),a(v,s({key:1,class:e.cx(`icon`)},g.getPTOptions(`icon`),{"data-p":g.dataP}),null,16,[`class`,`data-p`])):o(``,!0)])],16,E)],16,w)}var O=g(C,[[`render`,D]]);export{S as n,b as r,O as t};