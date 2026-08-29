import{n as e}from"./hePW80VL.js";import{B as t,Mt as n,Q as r,R as i,V as a,k as o,p as s,r as c,u as l,y as u}from"./C0jfPRRZ.js";import{r as d,t as f}from"./BEu0NvCe.js";import{t as p}from"./ChSK8FXx.js";import{t as m}from"./BDNMzG2s.js";var h=d.extend({name:`inputchips`,style:`
    .p-inputchips {
        display: inline-flex;
    }

    .p-inputchips-input {
        margin: 0;
        list-style-type: none;
        cursor: text;
        overflow: hidden;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        padding: calc(dt('inputchips.padding.y') / 2) dt('inputchips.padding.x');
        gap: calc(dt('inputchips.padding.y') / 2);
        color: dt('inputchips.color');
        background: dt('inputchips.background');
        border: 1px solid dt('inputchips.border.color');
        border-radius: dt('inputchips.border.radius');
        width: 100%;
        transition:
            background dt('inputchips.transition.duration'),
            color dt('inputchips.transition.duration'),
            border-color dt('inputchips.transition.duration'),
            outline-color dt('inputchips.transition.duration'),
            box-shadow dt('inputchips.transition.duration');
        outline-color: transparent;
        box-shadow: dt('inputchips.shadow');
    }

    .p-inputchips:not(.p-disabled):hover .p-inputchips-input {
        border-color: dt('inputchips.hover.border.color');
    }

    .p-inputchips:not(.p-disabled).p-focus .p-inputchips-input {
        border-color: dt('inputchips.focus.border.color');
        box-shadow: dt('inputchips.focus.ring.shadow');
        outline: dt('inputchips.focus.ring.width') dt('inputchips.focus.ring.style') dt('inputchips.focus.ring.color');
        outline-offset: dt('inputchips.focus.ring.offset');
    }

    .p-inputchips.p-invalid .p-inputchips-input {
        border-color: dt('inputchips.invalid.border.color');
    }

    .p-variant-filled.p-inputchips-input {
        background: dt('inputchips.filled.background');
    }

    .p-inputchips:not(.p-disabled).p-focus .p-variant-filled.p-inputchips-input {
        background: dt('inputchips.filled.focus.background');
    }

    .p-inputchips.p-disabled .p-inputchips-input {
        opacity: 1;
        background: dt('inputchips.disabled.background');
        color: dt('inputchips.disabled.color');
    }

    .p-inputchips-chip.p-chip {
        padding-top: calc(dt('inputchips.padding.y') / 2);
        padding-bottom: calc(dt('inputchips.padding.y') / 2);
        border-radius: dt('inputchips.chip.border.radius');
        transition:
            background dt('inputchips.transition.duration'),
            color dt('inputchips.transition.duration');
    }

    .p-inputchips-chip-item.p-focus .p-inputchips-chip {
        background: dt('inputchips.chip.focus.background');
        color: dt('inputchips.chip.focus.color');
    }

    .p-inputchips-input:has(.p-inputchips-chip) {
        padding-left: calc(dt('inputchips.padding.y') / 2);
        padding-right: calc(dt('inputchips.padding.y') / 2);
    }

    .p-inputchips-input-item {
        flex: 1 1 auto;
        display: inline-flex;
        padding-top: calc(dt('inputchips.padding.y') / 2);
        padding-bottom: calc(dt('inputchips.padding.y') / 2);
    }

    .p-inputchips-input-item input {
        border: 0 none;
        outline: 0 none;
        background: transparent;
        margin: 0;
        padding: 0;
        box-shadow: none;
        border-radius: 0;
        width: 100%;
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: inherit;
    }

    .p-inputchips-input-item input::placeholder {
        color: dt('inputchips.placeholder.color');
    }
`,classes:{root:({instance:e,props:t})=>[`p-inputchips p-component p-inputwrapper`,{"p-disabled":t.disabled,"p-invalid":t.invalid,"p-focus":e.focused,"p-inputwrapper-filled":t.modelValue&&t.modelValue.length||e.inputValue&&e.inputValue.length,"p-inputwrapper-focus":e.focused}],input:({props:e,instance:t})=>[`p-inputchips-input`,{"p-variant-filled":e.variant?e.variant===`filled`:t.$primevue.config.inputStyle===`filled`||t.$primevue.config.inputVariant===`filled`}],chipItem:({state:e,index:t})=>[`p-inputchips-chip-item`,{"p-focus":e.focusedIndex===t}],pcChip:`p-inputchips-chip`,chipIcon:`p-inputchips-chip-icon`,inputItem:`p-inputchips-input-item`}}),g={name:`BaseInputChips`,extends:f,props:{modelValue:{type:Array,default:null},max:{type:Number,default:null},separator:{type:[String,Object],default:null},addOnBlur:{type:Boolean,default:null},allowDuplicate:{type:Boolean,default:!0},placeholder:{type:String,default:null},variant:{type:String,default:null},invalid:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},inputProps:{type:null,default:null},removeTokenIcon:{type:String,default:void 0},chipIcon:{type:String,default:void 0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:h,provide(){return{$pcInputChips:this,$parentInstance:this}}},_=e({default:()=>C}),v={name:`InputChips`,extends:g,inheritAttrs:!1,emits:[`update:modelValue`,`add`,`remove`,`focus`,`blur`],data(){return{inputValue:null,focused:!1,focusedIndex:null}},mounted(){console.warn(`Deprecated since v4. Use AutoComplete component instead with its typeahead property.`)},methods:{onWrapperClick(){this.$refs.input.focus()},onInput(e){this.inputValue=e.target.value,this.focusedIndex=null},onFocus(e){this.focused=!0,this.focusedIndex=null,this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.focusedIndex=null,this.addOnBlur&&this.addItem(e,e.target.value,!1),this.$emit(`blur`,e)},onKeyDown(e){let t=e.target.value;switch(e.code){case`Backspace`:t.length===0&&this.modelValue&&this.modelValue.length>0&&(this.focusedIndex===null?this.removeItem(e,this.modelValue.length-1):this.removeItem(e,this.focusedIndex));break;case`Enter`:case`NumpadEnter`:t&&t.trim().length&&!this.maxedOut&&this.addItem(e,t,!0);break;case`ArrowLeft`:t.length===0&&this.modelValue&&this.modelValue.length>0&&this.$refs.container.focus();break;case`ArrowRight`:e.stopPropagation();break;default:this.separator&&(this.separator===e.key||e.key.match(this.separator))&&this.addItem(e,t,!0)}},onPaste(e){if(this.separator){let t=this.separator.replace(`\\n`,`
`).replace(`\\r`,`\r`).replace(`\\t`,`	`),n=(e.clipboardData||window.clipboardData).getData(`Text`);if(n){let r=this.modelValue||[],i=n.split(t);i=i.filter(e=>this.allowDuplicate||r.indexOf(e)===-1),r=[...r,...i],this.updateModel(e,r,!0)}}},onContainerFocus(){this.focused=!0},onContainerBlur(){this.focusedIndex=-1,this.focused=!1},onContainerKeyDown(e){switch(e.code){case`ArrowLeft`:this.onArrowLeftKeyOn(e);break;case`ArrowRight`:this.onArrowRightKeyOn(e);break;case`Backspace`:this.onBackspaceKeyOn(e)}},onArrowLeftKeyOn(){this.inputValue.length===0&&this.modelValue&&this.modelValue.length>0&&(this.focusedIndex=this.focusedIndex===null?this.modelValue.length-1:this.focusedIndex-1,this.focusedIndex<0&&(this.focusedIndex=0))},onArrowRightKeyOn(){this.inputValue.length===0&&this.modelValue&&this.modelValue.length>0&&(this.focusedIndex===this.modelValue.length-1?(this.focusedIndex=null,this.$refs.input.focus()):this.focusedIndex++)},onBackspaceKeyOn(e){this.focusedIndex!==null&&this.removeItem(e,this.focusedIndex)},updateModel(e,t,n){this.$emit(`update:modelValue`,t),this.$emit(`add`,{originalEvent:e,value:t}),this.$refs.input.value=``,this.inputValue=``,setTimeout(()=>{this.maxedOut&&(this.focused=!1)},0),n&&e.preventDefault()},addItem(e,t,n){if(t&&t.trim().length){let r=this.modelValue?[...this.modelValue]:[];(this.allowDuplicate||r.indexOf(t)===-1)&&(r.push(t),this.updateModel(e,r,n))}},removeItem(e,t){if(this.disabled)return;let n=[...this.modelValue],r=n.splice(t,1);this.focusedIndex=null,this.$refs.input.focus(),this.$emit(`update:modelValue`,n),this.$emit(`remove`,{originalEvent:e,value:r})}},computed:{maxedOut(){return this.max&&this.modelValue&&this.max===this.modelValue.length},focusedOptionId(){return this.focusedIndex===null?null:`${this.$id}_inputchips_item_${this.focusedIndex}`}},components:{Chip:p}},y=[`aria-labelledby`,`aria-label`,`aria-activedescendant`],b=[`id`,`aria-label`,`aria-setsize`,`aria-posinset`,`data-p-focused`],x=[`id`,`disabled`,`placeholder`,`aria-invalid`];function S(e,d,f,m,h,g){let _=p;return i(),s(`div`,o({class:e.cx(`root`)},e.ptmi(`root`)),[l(`ul`,o({ref:`container`,class:e.cx(`input`),tabindex:`-1`,role:`listbox`,"aria-orientation":`horizontal`,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-activedescendant":h.focused?g.focusedOptionId:void 0,onClick:d[5]||=e=>g.onWrapperClick(),onFocus:d[6]||=(...e)=>g.onContainerFocus&&g.onContainerFocus(...e),onBlur:d[7]||=(...e)=>g.onContainerBlur&&g.onContainerBlur(...e),onKeydown:d[8]||=(...e)=>g.onContainerKeyDown&&g.onContainerKeyDown(...e)},e.ptm(`input`)),[(i(!0),s(c,null,t(e.modelValue,(t,c)=>(i(),s(`li`,o({key:`${c}_${t}`,id:e.$id+`_inputchips_item_`+c,role:`option`,class:e.cx(`chipItem`,{index:c}),"aria-label":t,"aria-selected":!0,"aria-setsize":e.modelValue.length,"aria-posinset":c+1},{ref_for:!0},e.ptm(`chipItem`),{"data-p-focused":h.focusedIndex===c}),[a(e.$slots,`chip`,{class:n(e.cx(`pcChip`)),index:c,value:t,removeCallback:t=>e.removeOption(t,c)},()=>[u(_,{class:n(e.cx(`pcChip`)),label:t,removeIcon:e.chipIcon||e.removeTokenIcon,removable:``,unstyled:e.unstyled,onRemove:e=>g.removeItem(e,c),pt:e.ptm(`pcChip`)},{removeicon:r(()=>[a(e.$slots,e.$slots.chipicon?`chipicon`:`removetokenicon`,{class:n(e.cx(`chipIcon`)),index:c,removeCallback:e=>g.removeItem(e,c)})]),_:2},1032,[`class`,`label`,`removeIcon`,`unstyled`,`onRemove`,`pt`])])],16,b))),128)),l(`li`,o({class:e.cx(`inputItem`),role:`option`},e.ptm(`inputItem`)),[l(`input`,o({ref:`input`,id:e.inputId,type:`text`,class:e.inputClass,style:e.inputStyle,disabled:e.disabled||g.maxedOut,placeholder:e.placeholder,"aria-invalid":e.invalid||void 0,onFocus:d[0]||=e=>g.onFocus(e),onBlur:d[1]||=e=>g.onBlur(e),onInput:d[2]||=(...e)=>g.onInput&&g.onInput(...e),onKeydown:d[3]||=e=>g.onKeyDown(e),onPaste:d[4]||=e=>g.onPaste(e)},{...e.inputProps,...e.ptm(`inputItemField`)}),null,16,x)],16)],16,y)],16)}var C=m(v,[[`render`,S]]);export{_ as n,h as r,C as t};