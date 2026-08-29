import{n as e}from"./hePW80VL.js";import{H as t,Mt as n,Pt as r,R as i,V as a,W as o,d as s,f as c,k as l,ot as u,p as d,pt as f,q as p,u as m,y as h}from"./C0jfPRRZ.js";import{It as g,it as _,jt as v,k as y,r as b}from"./BEu0NvCe.js";import{t as x}from"./CRHlWn3X.js";import{t as S}from"./Bu2I9Izl.js";import{t as C}from"./BDNMzG2s.js";import{t as w}from"./CLyfc9o4.js";import{t as T}from"./BlP-F_KN.js";import{t as E}from"./6eI_o-hj.js";import{t as D}from"./Dmw1kn33.js";var O=b.extend({name:`inputnumber`,style:`
    .p-inputnumber {
        display: inline-flex;
        position: relative;
    }

    .p-inputnumber-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        cursor: pointer;
        background: dt('inputnumber.button.background');
        color: dt('inputnumber.button.color');
        width: dt('inputnumber.button.width');
        transition:
            background dt('inputnumber.transition.duration'),
            color dt('inputnumber.transition.duration'),
            border-color dt('inputnumber.transition.duration'),
            outline-color dt('inputnumber.transition.duration');
    }

    .p-inputnumber-button:disabled {
        cursor: auto;
    }

    .p-inputnumber-button:not(:disabled):hover {
        background: dt('inputnumber.button.hover.background');
        color: dt('inputnumber.button.hover.color');
    }

    .p-inputnumber-button:not(:disabled):active {
        background: dt('inputnumber.button.active.background');
        color: dt('inputnumber.button.active.color');
    }

    .p-inputnumber-stacked .p-inputnumber-button {
        position: relative;
        flex: 1 1 auto;
        border: 0 none;
    }

    .p-inputnumber-stacked .p-inputnumber-button-group {
        display: flex;
        flex-direction: column;
        position: absolute;
        inset-block-start: 1px;
        inset-inline-end: 1px;
        height: calc(100% - 2px);
        z-index: 1;
    }

    .p-inputnumber-stacked .p-inputnumber-increment-button {
        padding: 0;
        border-start-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-decrement-button {
        padding: 0;
        border-end-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-horizontal .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-increment-button {
        order: 3;
        border-start-end-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        border-inline-start: 0 none;
    }

    .p-inputnumber-horizontal .p-inputnumber-input {
        order: 2;
        border-radius: 0;
    }

    .p-inputnumber-horizontal .p-inputnumber-decrement-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-inline-end: 0 none;
    }

    .p-floatlabel:has(.p-inputnumber-horizontal) label {
        margin-inline-start: dt('inputnumber.button.width');
    }

    .p-inputnumber-vertical {
        flex-direction: column;
    }

    .p-inputnumber-vertical .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
        padding: dt('inputnumber.button.vertical.padding');
    }

    .p-inputnumber-vertical .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-increment-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-start-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-end: 0 none;
    }

    .p-inputnumber-vertical .p-inputnumber-input {
        order: 2;
        border-radius: 0;
        text-align: center;
    }

    .p-inputnumber-vertical .p-inputnumber-decrement-button {
        order: 3;
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-start: 0 none;
    }

    .p-inputnumber-input {
        flex: 1 1 auto;
    }

    .p-inputnumber-fluid {
        width: 100%;
    }

    .p-inputnumber-fluid .p-inputnumber-input {
        width: 1%;
    }

    .p-inputnumber-fluid.p-inputnumber-vertical .p-inputnumber-input {
        width: 100%;
    }

    .p-inputnumber:has(.p-inputtext-sm) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .p-inputnumber:has(.p-inputtext-lg) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .p-inputnumber-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    .p-inputnumber:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-stacked .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-stacked:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + (dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-horizontal .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }
`,classes:{root:({instance:e,props:t})=>[`p-inputnumber p-component p-inputwrapper`,{"p-invalid":e.$invalid,"p-inputwrapper-filled":e.$filled||t.allowEmpty===!1,"p-inputwrapper-focus":e.focused,"p-inputnumber-stacked":t.showButtons&&t.buttonLayout===`stacked`,"p-inputnumber-horizontal":t.showButtons&&t.buttonLayout===`horizontal`,"p-inputnumber-vertical":t.showButtons&&t.buttonLayout===`vertical`,"p-inputnumber-fluid":e.$fluid}],pcInputText:`p-inputnumber-input`,clearIcon:`p-inputnumber-clear-icon`,buttonGroup:`p-inputnumber-button-group`,incrementButton:({instance:e,props:t})=>[`p-inputnumber-button p-inputnumber-increment-button`,{"p-disabled":t.showButtons&&t.max!==null&&e.maxBoundry()}],decrementButton:({instance:e,props:t})=>[`p-inputnumber-button p-inputnumber-decrement-button`,{"p-disabled":t.showButtons&&t.min!==null&&e.minBoundry()}]}}),k={name:`BaseInputNumber`,extends:T,props:{format:{type:Boolean,default:!0},showButtons:{type:Boolean,default:!1},buttonLayout:{type:String,default:`stacked`},incrementButtonClass:{type:String,default:null},decrementButtonClass:{type:String,default:null},incrementButtonIcon:{type:String,default:void 0},incrementIcon:{type:String,default:void 0},decrementButtonIcon:{type:String,default:void 0},decrementIcon:{type:String,default:void 0},locale:{type:String,default:void 0},localeMatcher:{type:String,default:void 0},mode:{type:String,default:`decimal`},prefix:{type:String,default:null},suffix:{type:String,default:null},currency:{type:String,default:void 0},currencyDisplay:{type:String,default:void 0},useGrouping:{type:Boolean,default:!0},minFractionDigits:{type:Number,default:void 0},maxFractionDigits:{type:Number,default:void 0},roundingMode:{type:String,default:`halfExpand`,validator(e){return[`ceil`,`floor`,`expand`,`trunc`,`halfCeil`,`halfFloor`,`halfExpand`,`halfTrunc`,`halfEven`].includes(e)}},min:{type:Number,default:null},max:{type:Number,default:null},step:{type:Number,default:1},allowEmpty:{type:Boolean,default:!0},highlightOnFocus:{type:Boolean,default:!1},showClear:{type:Boolean,default:!1},readonly:{type:Boolean,default:!1},placeholder:{type:String,default:null},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null},required:{type:Boolean,default:!1}},style:O,provide(){return{$pcInputNumber:this,$parentInstance:this}}},A=e({default:()=>z}),j={name:`InputNumber`,extends:k,inheritAttrs:!1,emits:[`input`,`focus`,`blur`],inject:{$pcFluid:{default:null}},numberFormat:null,_numeral:null,_decimal:null,_group:null,_minusSign:null,_currency:null,_suffix:null,_prefix:null,_index:null,groupChar:``,isSpecialChar:null,prefixChar:null,suffixChar:null,timer:null,data(){return{d_modelValue:this.d_value,focused:!1}},watch:{d_value:{immediate:!0,handler(e){this.d_modelValue=e,this.$refs.clearIcon?.$el?.style&&(this.$refs.clearIcon.$el.style.display=v(e)?`none`:`block`)}},locale(e,t){this.updateConstructParser(e,t)},localeMatcher(e,t){this.updateConstructParser(e,t)},mode(e,t){this.updateConstructParser(e,t)},currency(e,t){this.updateConstructParser(e,t)},currencyDisplay(e,t){this.updateConstructParser(e,t)},useGrouping(e,t){this.updateConstructParser(e,t)},minFractionDigits(e,t){this.updateConstructParser(e,t)},maxFractionDigits(e,t){this.updateConstructParser(e,t)},suffix(e,t){this.updateConstructParser(e,t)},prefix(e,t){this.updateConstructParser(e,t)}},created(){this.constructParser()},mounted(){this.$refs.clearIcon?.$el?.style&&(this.$refs.clearIcon.$el.style.display=this.$filled?`block`:`none`)},methods:{getOptions(){return{localeMatcher:this.localeMatcher,style:this.mode,currency:this.currency,currencyDisplay:this.currencyDisplay,useGrouping:this.useGrouping,minimumFractionDigits:this.minFractionDigits,maximumFractionDigits:this.maxFractionDigits,roundingMode:this.roundingMode}},constructParser(){this.numberFormat=new Intl.NumberFormat(this.locale,this.getOptions());let e=[...new Intl.NumberFormat(this.locale,{useGrouping:!1}).format(9876543210)].reverse(),t=new Map(e.map((e,t)=>[e,t]));this._numeral=RegExp(`[${e.join(``)}]`,`g`),this._group=this.getGroupingExpression(),this._minusSign=this.getMinusSignExpression(),this._currency=this.getCurrencyExpression(),this._decimal=this.getDecimalExpression(),this._suffix=this.getSuffixExpression(),this._prefix=this.getPrefixExpression(),this._index=e=>t.get(e)},updateConstructParser(e,t){e!==t&&this.constructParser()},escapeRegExp(e){return e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,`\\$&`)},getDecimalExpression(){let e=new Intl.NumberFormat(this.locale,{...this.getOptions(),useGrouping:!1}),t=e.format(1.1);return t===e.format(1)?RegExp(`[]`,`g`):RegExp(`[${t.replace(this._currency,``).trim().replace(this._numeral,``)}]`,`g`)},getGroupingExpression(){let e=new Intl.NumberFormat(this.locale,{useGrouping:!0});return this.groupChar=e.format(1e6).trim().replace(this._numeral,``).charAt(0),RegExp(`[${this.groupChar}]`,`g`)},getMinusSignExpression(){let e=new Intl.NumberFormat(this.locale,{useGrouping:!1});return RegExp(`[${e.format(-1).trim().replace(this._numeral,``)}]`,`g`)},getCurrencyExpression(){if(this.currency){let e=new Intl.NumberFormat(this.locale,{style:`currency`,currency:this.currency,currencyDisplay:this.currencyDisplay,minimumFractionDigits:0,maximumFractionDigits:0,roundingMode:this.roundingMode});return RegExp(`[${e.format(1).replace(/\s/g,``).replace(this._numeral,``).replace(this._group,``)}]`,`g`)}return RegExp(`[]`,`g`)},getPrefixExpression(){if(this.prefix)this.prefixChar=this.prefix;else{let e=new Intl.NumberFormat(this.locale,{style:this.mode,currency:this.currency,currencyDisplay:this.currencyDisplay});this.prefixChar=e.format(1).split(`1`)[0]}return RegExp(`${this.escapeRegExp(this.prefixChar||``)}`,`g`)},getSuffixExpression(){if(this.suffix)this.suffixChar=this.suffix;else{let e=new Intl.NumberFormat(this.locale,{style:this.mode,currency:this.currency,currencyDisplay:this.currencyDisplay,minimumFractionDigits:0,maximumFractionDigits:0,roundingMode:this.roundingMode});this.suffixChar=e.format(1).split(`1`)[1]}return RegExp(`${this.escapeRegExp(this.suffixChar||``)}`,`g`)},formatValue(e){if(e!=null){if(e===`-`)return e;if(this.format){let t=new Intl.NumberFormat(this.locale,this.getOptions()).format(e);return this.prefix&&(t=this.prefix+t),this.suffix&&(t+=this.suffix),t}return e.toString()}return``},parseValue(e){let t=e.replace(this._suffix,``).replace(this._prefix,``).trim().replace(/\s/g,``).replace(this._currency,``).replace(this._group,``).replace(this._minusSign,`-`).replace(this._decimal,`.`).replace(this._numeral,this._index);if(t){if(t===`-`)return t;let e=+t;return isNaN(e)?null:e}return null},repeat(e,t,n){if(this.readonly)return;let r=t||500;this.clearTimer(),this.timer=setTimeout(()=>{this.repeat(e,40,n)},r),this.spin(e,n)},addWithPrecision(e,t){let n=e.toString(),r=t.toString(),i=n.includes(`.`)?n.split(`.`)[1].length:0,a=r.includes(`.`)?r.split(`.`)[1].length:0,o=10**Math.max(i,a);return Math.round((e+t)*o)/o},spin(e,t){if(this.$refs.input){let n=this.step*t,r=this.parseValue(this.$refs.input.$el.value)||0,i=this.validateValue(this.addWithPrecision(r,n));this.updateInput(i,null,`spin`),this.updateModel(e,i),this.handleOnInput(e,r,i)}},onUpButtonMouseDown(e){this.disabled||(this.$refs.input.$el.focus(),this.repeat(e,null,1),e.preventDefault())},onUpButtonMouseUp(){this.disabled||this.clearTimer()},onUpButtonMouseLeave(){this.disabled||this.clearTimer()},onUpButtonKeyUp(){this.disabled||this.clearTimer()},onUpButtonKeyDown(e){(e.code===`Space`||e.code===`Enter`||e.code===`NumpadEnter`)&&this.repeat(e,null,1)},onDownButtonMouseDown(e){this.disabled||(this.$refs.input.$el.focus(),this.repeat(e,null,-1),e.preventDefault())},onDownButtonMouseUp(){this.disabled||this.clearTimer()},onDownButtonMouseLeave(){this.disabled||this.clearTimer()},onDownButtonKeyUp(){this.disabled||this.clearTimer()},onDownButtonKeyDown(e){(e.code===`Space`||e.code===`Enter`||e.code===`NumpadEnter`)&&this.repeat(e,null,-1)},onUserInput(){this.isSpecialChar&&(this.$refs.input.$el.value=this.lastValue),this.isSpecialChar=!1},onInputKeyDown(e){if(this.readonly||e.isComposing)return;if(e.altKey||e.ctrlKey||e.metaKey){this.isSpecialChar=!0,this.lastValue=this.$refs.input.$el.value;return}this.lastValue=e.target.value;let t=e.target.selectionStart,n=e.target.selectionEnd,r=n-t,i=e.target.value,a=null;switch(e.code||e.key){case`ArrowUp`:this.spin(e,1),e.preventDefault();break;case`ArrowDown`:this.spin(e,-1),e.preventDefault();break;case`ArrowLeft`:if(r>1){let e=this.isNumeralChar(i.charAt(t))?t+1:t+2;this.$refs.input.$el.setSelectionRange(e,e)}else this.isNumeralChar(i.charAt(t-1))||e.preventDefault();break;case`ArrowRight`:if(r>1){let e=n-1;this.$refs.input.$el.setSelectionRange(e,e)}else this.isNumeralChar(i.charAt(t))||e.preventDefault();break;case`Tab`:case`Enter`:case`NumpadEnter`:a=this.validateValue(this.parseValue(i)),this.$refs.input.$el.value=this.formatValue(a),this.$refs.input.$el.setAttribute(`aria-valuenow`,a),this.updateModel(e,a);break;case`Backspace`:if(e.preventDefault(),t===n){t>=i.length&&this.suffixChar!==null&&(t=i.length-this.suffixChar.length,this.$refs.input.$el.setSelectionRange(t,t));let n=i.charAt(t-1),{decimalCharIndex:r,decimalCharIndexWithoutPrefix:o}=this.getDecimalCharIndexes(i);if(this.isNumeralChar(n)){let e=this.getDecimalLength(i);if(this._group.test(n))this._group.lastIndex=0,a=i.slice(0,t-2)+i.slice(t-1);else if(this._decimal.test(n))this._decimal.lastIndex=0,e?this.$refs.input.$el.setSelectionRange(t-1,t-1):a=i.slice(0,t-1)+i.slice(t);else if(r>0&&t>r){let n=this.isDecimalMode()&&(this.minFractionDigits||0)<e?``:`0`;a=i.slice(0,t-1)+n+i.slice(t)}else o===1?(a=i.slice(0,t-1)+`0`+i.slice(t),a=this.parseValue(a)>0?a:``):a=i.slice(0,t-1)+i.slice(t)}this.updateValue(e,a,null,`delete-single`)}else a=this.deleteRange(i,t,n),this.updateValue(e,a,null,`delete-range`);break;case`Delete`:if(e.preventDefault(),t===n){let n=i.charAt(t),{decimalCharIndex:r,decimalCharIndexWithoutPrefix:o}=this.getDecimalCharIndexes(i);if(this.isNumeralChar(n)){let e=this.getDecimalLength(i);if(this._group.test(n))this._group.lastIndex=0,a=i.slice(0,t)+i.slice(t+2);else if(this._decimal.test(n))this._decimal.lastIndex=0,e?this.$refs.input.$el.setSelectionRange(t+1,t+1):a=i.slice(0,t)+i.slice(t+1);else if(r>0&&t>r){let n=this.isDecimalMode()&&(this.minFractionDigits||0)<e?``:`0`;a=i.slice(0,t)+n+i.slice(t+1)}else o===1?(a=i.slice(0,t)+`0`+i.slice(t+1),a=this.parseValue(a)>0?a:``):a=i.slice(0,t)+i.slice(t+1)}this.updateValue(e,a,null,`delete-back-single`)}else a=this.deleteRange(i,t,n),this.updateValue(e,a,null,`delete-range`);break;case`Home`:e.preventDefault(),g(this.min)&&this.updateModel(e,this.min);break;case`End`:e.preventDefault(),g(this.max)&&this.updateModel(e,this.max)}},onInputKeyPress(e){if(this.readonly)return;let t=e.key,n=this.isDecimalSign(t),r=this.isMinusSign(t);e.code!==`Enter`&&e.preventDefault(),(Number(t)>=0&&Number(t)<=9||r||n)&&this.insert(e,t,{isDecimalSign:n,isMinusSign:r})},onPaste(e){if(this.readonly||this.disabled)return;e.preventDefault();let t=(e.clipboardData||window.clipboardData).getData(`Text`);if(!(this.inputId===`integeronly`&&/[^\d-]/.test(t))&&t){let n=this.parseValue(t);n!=null&&this.insert(e,n.toString())}},onClearClick(e){this.updateModel(e,null),this.$refs.input.$el.focus()},allowMinusSign(){return this.min===null||this.min<0},isMinusSign(e){return this._minusSign.test(e)||e===`-`?(this._minusSign.lastIndex=0,!0):!1},isDecimalSign(e){return this.locale?.includes(`fr`)&&[`.`,`,`].includes(e)||this._decimal.test(e)?(this._decimal.lastIndex=0,!0):!1},isDecimalMode(){return this.mode===`decimal`},getDecimalCharIndexes(e){let t=e.search(this._decimal);this._decimal.lastIndex=0;let n=e.replace(this._prefix,``).trim().replace(/\s/g,``).replace(this._currency,``).search(this._decimal);return this._decimal.lastIndex=0,{decimalCharIndex:t,decimalCharIndexWithoutPrefix:n}},getCharIndexes(e){let t=e.search(this._decimal);this._decimal.lastIndex=0;let n=e.search(this._minusSign);this._minusSign.lastIndex=0;let r=e.search(this._suffix);this._suffix.lastIndex=0;let i=e.search(this._currency);return this._currency.lastIndex=0,{decimalCharIndex:t,minusCharIndex:n,suffixCharIndex:r,currencyCharIndex:i}},insert(e,t,n={isDecimalSign:!1,isMinusSign:!1}){let r=t.search(this._minusSign);if(this._minusSign.lastIndex=0,!this.allowMinusSign()&&r!==-1)return;let i=this.$refs.input.$el.selectionStart,a=this.$refs.input.$el.selectionEnd,o=this.$refs.input.$el.value.trim(),{decimalCharIndex:s,minusCharIndex:c,suffixCharIndex:l,currencyCharIndex:u}=this.getCharIndexes(o),d;if(n.isMinusSign){let n=c===-1;(i===0||i===u+1)&&(d=o,(n||a!==0)&&(d=this.insertText(o,t,0,a)),this.updateValue(e,d,t,`insert`))}else if(n.isDecimalSign)s>0&&i===s?this.updateValue(e,o,t,`insert`):(s>i&&s<a||s===-1&&this.maxFractionDigits)&&(d=this.insertText(o,t,i,a),this.updateValue(e,d,t,`insert`));else{let n=this.numberFormat.resolvedOptions().maximumFractionDigits,r=i===a?`insert`:`range-insert`;if(s>0&&i>s){if(i+t.length-(s+1)<=n){let n=u>=i?u-1:l>=i?l:o.length;d=o.slice(0,i)+t+o.slice(i+t.length,n)+o.slice(n),this.updateValue(e,d,t,r)}}else d=this.insertText(o,t,i,a),this.updateValue(e,d,t,r)}},insertText(e,t,n,r){if((t===`.`?t:t.split(`.`)).length===2){let i=e.slice(n,r).search(this._decimal);return this._decimal.lastIndex=0,i>0?e.slice(0,n)+this.formatValue(t)+e.slice(r):this.formatValue(t)||e}return r-n===e.length?this.formatValue(t):n===0?t+e.slice(r):r===e.length?e.slice(0,n)+t:e.slice(0,n)+t+e.slice(r)},deleteRange(e,t,n){let r;return r=n-t===e.length?``:t===0?e.slice(n):n===e.length?e.slice(0,t):e.slice(0,t)+e.slice(n),r},initCursor(){let e=this.$refs.input.$el.selectionStart,t=this.$refs.input.$el.value,n=t.length,r=null,i=(this.prefixChar||``).length;t=t.replace(this._prefix,``),e-=i;let a=t.charAt(e);if(this.isNumeralChar(a))return e+i;let o=e-1;for(;o>=0;){if(a=t.charAt(o),this.isNumeralChar(a)){r=o+i;break}o--}if(r!==null)this.$refs.input.$el.setSelectionRange(r+1,r+1);else{for(o=e;o<n;){if(a=t.charAt(o),this.isNumeralChar(a)){r=o+i;break}o++}r!==null&&this.$refs.input.$el.setSelectionRange(r,r)}return r||0},onInputClick(){let e=this.$refs.input.$el.value;!this.readonly&&e!==y()&&this.initCursor()},isNumeralChar(e){return e.length===1&&(this._numeral.test(e)||this._decimal.test(e)||this._group.test(e)||this._minusSign.test(e))?(this.resetRegex(),!0):!1},resetRegex(){this._numeral.lastIndex=0,this._decimal.lastIndex=0,this._group.lastIndex=0,this._minusSign.lastIndex=0},updateValue(e,t,n,r){let i=this.$refs.input.$el.value,a=null;t!=null&&(a=this.parseValue(t),a=!a&&!this.allowEmpty?0:a,this.updateInput(a,n,r,t),this.handleOnInput(e,i,a))},handleOnInput(e,t,n){this.isValueChanged(t,n)&&(this.$emit(`input`,{originalEvent:e,value:n,formattedValue:t}),this.formField.onInput?.({originalEvent:e,value:n}))},isValueChanged(e,t){return t===null&&e!==null||t!=null&&t!==(typeof e==`string`?this.parseValue(e):e)},validateValue(e){return e===`-`||e==null?null:this.min!=null&&e<this.min?this.min:this.max!=null&&e>this.max?this.max:e},updateInput(e,t,n,r){t||=``;let i=this.$refs.input.$el.value,a=this.formatValue(e),o=i.length;if(a!==r&&(a=this.concatValues(a,r)),o===0){this.$refs.input.$el.value=a,this.$refs.input.$el.setSelectionRange(0,0);let e=this.initCursor()+t.length;this.$refs.input.$el.setSelectionRange(e,e)}else{let e=this.$refs.input.$el.selectionStart,r=this.$refs.input.$el.selectionEnd;this.$refs.input.$el.value=a;let s=a.length;if(n===`range-insert`){let n=this.parseValue((i||``).slice(0,e)),o=(n===null?``:n.toString()).split(``).join(`(${this.groupChar})?`),s=new RegExp(o,`g`);s.test(a);let c=t.split(``).join(`(${this.groupChar})?`),l=new RegExp(c,`g`);l.test(a.slice(s.lastIndex)),r=s.lastIndex+l.lastIndex,this.$refs.input.$el.setSelectionRange(r,r)}else if(s===o)n===`insert`||n===`delete-back-single`?this.$refs.input.$el.setSelectionRange(r+1,r+1):n===`delete-single`?this.$refs.input.$el.setSelectionRange(r-1,r-1):(n===`delete-range`||n===`spin`)&&this.$refs.input.$el.setSelectionRange(r,r);else if(n===`delete-back-single`){let e=i.charAt(r-1),t=i.charAt(r),n=o-s,a=this._group.test(t);a&&n===1?r+=1:!a&&this.isNumeralChar(e)&&(r+=-1*n+1),this._group.lastIndex=0,this.$refs.input.$el.setSelectionRange(r,r)}else if(i===`-`&&n===`insert`){this.$refs.input.$el.setSelectionRange(0,0);let e=this.initCursor()+t.length+1;this.$refs.input.$el.setSelectionRange(e,e)}else r+=s-o,this.$refs.input.$el.setSelectionRange(r,r)}this.$refs.input.$el.setAttribute(`aria-valuenow`,e),this.$refs.clearIcon?.$el?.style&&(this.$refs.clearIcon.$el.style.display=v(a)?`none`:`block`)},concatValues(e,t){if(e&&t){let n=t.search(this._decimal);return this._decimal.lastIndex=0,this.suffixChar?n===-1?e:e.replace(this.suffixChar,``).split(this._decimal)[0]+t.replace(this.suffixChar,``).slice(n)+this.suffixChar:n===-1?e:e.split(this._decimal)[0]+t.slice(n)}return e},getDecimalLength(e){if(e){let t=e.split(this._decimal);if(t.length===2)return t[1].replace(this._suffix,``).trim().replace(/\s/g,``).replace(this._currency,``).length}return 0},updateModel(e,t){this.writeValue(t,e)},onInputFocus(e){this.focused=!0,!this.disabled&&!this.readonly&&this.$refs.input.$el.value!==y()&&this.highlightOnFocus&&e.target.select(),this.$emit(`focus`,e)},onInputBlur(e){this.focused=!1;let t=e.target,n=this.validateValue(this.parseValue(t.value));this.$emit(`blur`,{originalEvent:e,value:t.value}),this.formField.onBlur?.(e),t.value=this.formatValue(n),t.setAttribute(`aria-valuenow`,n),this.updateModel(e,n),!this.disabled&&!this.readonly&&this.highlightOnFocus&&_()},clearTimer(){this.timer&&clearTimeout(this.timer)},maxBoundry(){return this.d_value>=this.max},minBoundry(){return this.d_value<=this.min}},computed:{upButtonListeners(){return{mousedown:e=>this.onUpButtonMouseDown(e),mouseup:e=>this.onUpButtonMouseUp(e),mouseleave:e=>this.onUpButtonMouseLeave(e),keydown:e=>this.onUpButtonKeyDown(e),keyup:e=>this.onUpButtonKeyUp(e)}},downButtonListeners(){return{mousedown:e=>this.onDownButtonMouseDown(e),mouseup:e=>this.onDownButtonMouseUp(e),mouseleave:e=>this.onDownButtonMouseLeave(e),keydown:e=>this.onDownButtonKeyDown(e),keyup:e=>this.onDownButtonKeyUp(e)}},formattedValue(){let e=!this.d_value&&!this.allowEmpty?0:this.d_value;return this.formatValue(e)},getFormatter(){return this.numberFormat},dataP(){return x({invalid:this.$invalid,fluid:this.$fluid,filled:this.$variant===`filled`,[this.size]:this.size,[this.buttonLayout]:this.showButtons&&this.buttonLayout})}},components:{InputText:S,AngleUpIcon:D,AngleDownIcon:E,TimesIcon:w}},M=[`data-p`],N=[`data-p`],P=[`disabled`,`data-p`],F=[`disabled`,`data-p`],I=[`disabled`,`data-p`],L=[`disabled`,`data-p`];function R(e,g,_,v,y,b){let x=S,C=t(`TimesIcon`);return i(),d(`span`,l({class:e.cx(`root`)},e.ptmi(`root`),{"data-p":b.dataP}),[h(x,{ref:`input`,id:e.inputId,name:e.$formName,role:`spinbutton`,class:n([e.cx(`pcInputText`),e.inputClass]),style:r(e.inputStyle),defaultValue:b.formattedValue,"aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":e.d_value,inputmode:e.mode===`decimal`&&!e.minFractionDigits?`numeric`:`decimal`,disabled:e.disabled,readonly:`readonly`in e?e.readonly:f(u),placeholder:e.placeholder,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,required:e.required,size:e.size,invalid:e.invalid,variant:e.variant,onInput:b.onUserInput,onKeydown:b.onInputKeyDown,onKeypress:b.onInputKeyPress,onPaste:b.onPaste,onClick:b.onInputClick,onFocus:b.onInputFocus,onBlur:b.onInputBlur,pt:e.ptm(`pcInputText`),unstyled:e.unstyled,"data-p":b.dataP},null,8,`id.name.class.style.defaultValue.aria-valuemin.aria-valuemax.aria-valuenow.inputmode.disabled.readonly.placeholder.aria-labelledby.aria-label.required.size.invalid.variant.onInput.onKeydown.onKeypress.onPaste.onClick.onFocus.onBlur.pt.unstyled.data-p`.split(`.`)),e.showClear&&e.buttonLayout!==`vertical`?a(e.$slots,`clearicon`,{class:n(e.cx(`clearIcon`)),clearCallback:b.onClearClick},()=>[h(C,l({ref:`clearIcon`,class:[e.cx(`clearIcon`)],onClick:b.onClearClick},e.ptm(`clearIcon`)),null,16,[`class`,`onClick`])],void 0,0):c(``,!0),e.showButtons&&e.buttonLayout===`stacked`?(i(),d(`span`,l({key:1,class:e.cx(`buttonGroup`)},e.ptm(`buttonGroup`),{"data-p":b.dataP}),[a(e.$slots,`incrementbutton`,{listeners:b.upButtonListeners},()=>[m(`button`,l({class:[e.cx(`incrementButton`),e.incrementButtonClass]},p(b.upButtonListeners,!0),{disabled:e.disabled,tabindex:-1,"aria-hidden":`true`,type:`button`},e.ptm(`incrementButton`),{"data-p":b.dataP}),[a(e.$slots,e.$slots.incrementicon?`incrementicon`:`incrementbuttonicon`,{},()=>[(i(),s(o(e.incrementIcon||e.incrementButtonIcon?`span`:`AngleUpIcon`),l({class:[e.incrementIcon,e.incrementButtonIcon]},e.ptm(`incrementIcon`),{"data-pc-section":`incrementicon`}),null,16,[`class`]))])],16,P)]),a(e.$slots,`decrementbutton`,{listeners:b.downButtonListeners},()=>[m(`button`,l({class:[e.cx(`decrementButton`),e.decrementButtonClass]},p(b.downButtonListeners,!0),{disabled:e.disabled,tabindex:-1,"aria-hidden":`true`,type:`button`},e.ptm(`decrementButton`),{"data-p":b.dataP}),[a(e.$slots,e.$slots.decrementicon?`decrementicon`:`decrementbuttonicon`,{},()=>[(i(),s(o(e.decrementIcon||e.decrementButtonIcon?`span`:`AngleDownIcon`),l({class:[e.decrementIcon,e.decrementButtonIcon]},e.ptm(`decrementIcon`),{"data-pc-section":`decrementicon`}),null,16,[`class`]))])],16,F)])],16,N)):c(``,!0),a(e.$slots,`incrementbutton`,{listeners:b.upButtonListeners},()=>[e.showButtons&&e.buttonLayout!==`stacked`?(i(),d(`button`,l({key:0,class:[e.cx(`incrementButton`),e.incrementButtonClass]},p(b.upButtonListeners,!0),{disabled:e.disabled,tabindex:-1,"aria-hidden":`true`,type:`button`},e.ptm(`incrementButton`),{"data-p":b.dataP}),[a(e.$slots,e.$slots.incrementicon?`incrementicon`:`incrementbuttonicon`,{},()=>[(i(),s(o(e.incrementIcon||e.incrementButtonIcon?`span`:`AngleUpIcon`),l({class:[e.incrementIcon,e.incrementButtonIcon]},e.ptm(`incrementIcon`),{"data-pc-section":`incrementicon`}),null,16,[`class`]))])],16,I)):c(``,!0)]),a(e.$slots,`decrementbutton`,{listeners:b.downButtonListeners},()=>[e.showButtons&&e.buttonLayout!==`stacked`?(i(),d(`button`,l({key:0,class:[e.cx(`decrementButton`),e.decrementButtonClass]},p(b.downButtonListeners,!0),{disabled:e.disabled,tabindex:-1,"aria-hidden":`true`,type:`button`},e.ptm(`decrementButton`),{"data-p":b.dataP}),[a(e.$slots,e.$slots.decrementicon?`decrementicon`:`decrementbuttonicon`,{},()=>[(i(),s(o(e.decrementIcon||e.decrementButtonIcon?`span`:`AngleDownIcon`),l({class:[e.decrementIcon,e.decrementButtonIcon]},e.ptm(`decrementIcon`),{"data-pc-section":`decrementicon`}),null,16,[`class`]))])],16,L)):c(``,!0)])],16,M)}var z=C(j,[[`render`,R]]);export{A as n,O as r,z as t};