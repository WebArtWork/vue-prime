//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Gn as r,Rn as i,St as a,Tr as o,Yn as s,_ as c,dr as l,fr as u,kr as d,lr as f,nr as p,pr as m}from"#entry";import{t as h}from"./CedwN2Mo.js";import{t as g}from"./D-dYuZcs.js";var _=n.extend({name:`inputotp`,style:`
    .p-inputotp {
        display: flex;
        align-items: center;
        gap: dt('inputotp.gap');
    }

    .p-inputotp-input {
        text-align: center;
        width: dt('inputotp.input.width');
    }

    .p-inputotp-input.p-inputtext-sm {
        text-align: center;
        width: dt('inputotp.input.sm.width');
    }

    .p-inputotp-input.p-inputtext-lg {
        text-align: center;
        width: dt('inputotp.input.lg.width');
    }
`,classes:{root:`p-inputotp p-component`,pcInputText:`p-inputotp-input`}}),v={name:`BaseInputOtp`,extends:g,props:{readonly:{type:Boolean,default:!1},tabindex:{type:Number,default:null},length:{type:Number,default:4},mask:{type:Boolean,default:!1},integerOnly:{type:Boolean,default:!1}},style:_,provide(){return{$pcInputOtp:this,$parentInstance:this}}},y=e({default:()=>S}),b={name:`InputOtp`,extends:v,inheritAttrs:!1,emits:[`change`,`focus`,`blur`],data(){return{tokens:[]}},watch:{modelValue:{immediate:!0,handler(e){this.tokens=e?e.split(``):Array(this.length)}}},methods:{getTemplateAttrs(e){return{value:this.tokens[e]}},getTemplateEvents(e){return{input:t=>this.onInput(t,e),keydown:e=>this.onKeyDown(e),focus:e=>this.onFocus(e),blur:e=>this.onBlur(e),paste:e=>this.onPaste(e)}},onInput(e,t){this.tokens[t]=e.target.value,this.updateModel(e),e.inputType===`deleteContentBackward`?this.moveToPrev(e):(e.inputType===`insertText`||e.inputType===`deleteContentForward`||a()&&e instanceof CustomEvent)&&this.moveToNext(e)},updateModel(e){let t=this.tokens.join(``);this.writeValue(t,e),this.$emit(`change`,{originalEvent:e,value:t})},moveToPrev(e){let t=this.findPrevInput(e.target);t&&(t.focus(),t.select())},moveToNext(e){let t=this.findNextInput(e.target);t&&(t.focus(),t.select())},findNextInput(e){let t=e.nextElementSibling;if(t)return t.nodeName===`INPUT`?t:this.findNextInput(t)},findPrevInput(e){let t=e.previousElementSibling;if(t)return t.nodeName===`INPUT`?t:this.findPrevInput(t)},onFocus(e){e.target.select(),this.$emit(`focus`,e)},onBlur(e){this.$emit(`blur`,e)},onClick(e){setTimeout(()=>e.target.select(),1)},onKeyDown(e){if(!(e.ctrlKey||e.metaKey))switch(e.key){case`ArrowLeft`:this.moveToPrev(e),e.preventDefault();break;case`ArrowUp`:case`ArrowDown`:e.preventDefault();break;case`Backspace`:e.target.value.length===0&&(this.moveToPrev(e),e.preventDefault());break;case`ArrowRight`:this.moveToNext(e),e.preventDefault();break;case`Enter`:case`Tab`:break;default:let t=e.target,n=t.selectionStart!==t.selectionEnd,r=this.tokens.join(``).length>=this.length;(this.integerOnly&&!/^[0-9]$/.test(e.key)||r&&e.key!==`Delete`&&!n)&&e.preventDefault()}},onPaste(e){if(this.readonly||this.disabled)return;let t=e.clipboardData.getData(`text`);if(t.length){let n=t.substring(0,this.length);this.integerOnly&&isNaN(n)||(this.tokens=n.split(``),this.updateModel(e))}e.preventDefault()}},computed:{inputMode(){return this.integerOnly?`numeric`:`text`},inputType(){return this.mask?`password`:`text`}},components:{OtpInputText:h}};function x(e,n,a,c,h,g){let _=m(`OtpInputText`);return f(),r(`div`,p({class:e.cx(`root`)},e.ptmi(`root`)),[(f(!0),r(i,null,l(e.length,r=>u(e.$slots,`default`,{events:g.getTemplateEvents(r-1),attrs:g.getTemplateAttrs(r-1),index:r},()=>[s(_,{value:h.tokens[r-1],type:g.inputType,class:t(e.cx(`pcInputText`)),name:e.$formName?e.$formName+`_`+(r-1):void 0,inputmode:g.inputMode,variant:e.variant,readonly:`readonly`in e?e.readonly:d(o),disabled:e.disabled,size:e.size,invalid:e.invalid,tabindex:e.tabindex,unstyled:e.unstyled,onInput:e=>g.onInput(e,r-1),onFocus:n[0]||=e=>g.onFocus(e),onBlur:n[1]||=e=>g.onBlur(e),onPaste:n[2]||=e=>g.onPaste(e),onKeydown:n[3]||=e=>g.onKeyDown(e),onClick:n[4]||=e=>g.onClick(e),pt:e.ptm(`pcInputText`)},null,8,[`value`,`type`,`class`,`name`,`inputmode`,`variant`,`readonly`,`disabled`,`size`,`invalid`,`tabindex`,`unstyled`,`onInput`,`pt`])],void 0,r)),128))],16)}var S=c(b,[[`render`,x]]);export{y as n,_ as r,S as t};