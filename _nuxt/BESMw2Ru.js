import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,H as i,Mt as a,Nt as o,Q as s,R as c,V as l,W as u,d,f,g as p,k as m,p as h,r as g,u as _,v,y}from"./C0jfPRRZ.js";import{l as b,t as x}from"./kMzrGQ2m.js";import{At as S,C as ee,I as C,It as w,J as T,O as E,Pt as D,Q as O,W as k,Y as A,_t as j,ct as M,h as N,lt as P,r as F,ut as te,v as I,vt as L}from"./BEu0NvCe.js";import{t as R}from"./CRHlWn3X.js";import{t as z}from"./cO8iUN-n.js";import{t as ne}from"./DwgFFX--.js";import{t as B}from"./5-WTSFJy.js";import{t as V}from"./Bu2I9Izl.js";import{t as H}from"./CZ_EQnud.js";import{t as U}from"./BDNMzG2s.js";import{t as W}from"./CzBJl0gT.js";import{i as G,r as K}from"#entry";import{t as q}from"./DS1UU9PA.js";import{t as J}from"./CRWdF_gF.js";import{t as Y}from"./CLyfc9o4.js";import{t as X}from"./BlP-F_KN.js";import{t as re}from"./C9PyEBsS.js";import{t as ie}from"./CffzIS4s.js";import{t as Z}from"./B8sfRYd1.js";import{t as ae}from"./C635RgNs.js";import{t as oe}from"./BdG_faz4.js";var Q=F.extend({name:`select`,style:`
    .p-select {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('select.background');
        border: 1px solid dt('select.border.color');
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            outline-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration');
        border-radius: dt('select.border.radius');
        outline-color: transparent;
        box-shadow: dt('select.shadow');
    }

    .p-select:not(.p-disabled):hover {
        border-color: dt('select.hover.border.color');
    }

    .p-select:not(.p-disabled).p-focus {
        border-color: dt('select.focus.border.color');
        box-shadow: dt('select.focus.ring.shadow');
        outline: dt('select.focus.ring.width') dt('select.focus.ring.style') dt('select.focus.ring.color');
        outline-offset: dt('select.focus.ring.offset');
    }

    .p-select.p-variant-filled {
        background: dt('select.filled.background');
    }

    .p-select.p-variant-filled:not(.p-disabled):hover {
        background: dt('select.filled.hover.background');
    }

    .p-select.p-variant-filled:not(.p-disabled).p-focus {
        background: dt('select.filled.focus.background');
    }

    .p-select.p-invalid {
        border-color: dt('select.invalid.border.color');
    }

    .p-select.p-disabled {
        opacity: 1;
        background: dt('select.disabled.background');
    }

    .p-select-clear-icon {
        align-self: center;
        color: dt('select.clear.icon.color');
        inset-inline-end: dt('select.dropdown.width');
    }

    .p-select-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('select.dropdown.color');
        width: dt('select.dropdown.width');
        border-start-end-radius: dt('select.border.radius');
        border-end-end-radius: dt('select.border.radius');
    }

    .p-select-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        padding: dt('select.padding.y') dt('select.padding.x');
        text-overflow: ellipsis;
        cursor: pointer;
        color: dt('select.color');
        background: transparent;
        border: 0 none;
        outline: 0 none;
        font-size: 1rem;
    }

    .p-select-label.p-placeholder {
        color: dt('select.placeholder.color');
    }

    .p-select.p-invalid .p-select-label.p-placeholder {
        color: dt('select.invalid.placeholder.color');
    }

    .p-select.p-disabled .p-select-label {
        color: dt('select.disabled.color');
    }

    .p-select-label-empty {
        overflow: hidden;
        opacity: 0;
    }

    input.p-select-label {
        cursor: default;
    }

    .p-select-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('select.overlay.background');
        color: dt('select.overlay.color');
        border: 1px solid dt('select.overlay.border.color');
        border-radius: dt('select.overlay.border.radius');
        box-shadow: dt('select.overlay.shadow');
        min-width: 100%;
        transform-origin: inherit;
        will-change: transform;
    }

    .p-select-header {
        padding: dt('select.list.header.padding');
    }

    .p-select-filter {
        width: 100%;
    }

    .p-select-list-container {
        overflow: auto;
    }

    .p-select-option-group {
        cursor: auto;
        margin: 0;
        padding: dt('select.option.group.padding');
        background: dt('select.option.group.background');
        color: dt('select.option.group.color');
        font-weight: dt('select.option.group.font.weight');
    }

    .p-select-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('select.list.padding');
        gap: dt('select.list.gap');
        display: flex;
        flex-direction: column;
    }

    .p-select-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('select.option.padding');
        border: 0 none;
        color: dt('select.option.color');
        background: transparent;
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration'),
            outline-color dt('select.transition.duration');
        border-radius: dt('select.option.border.radius');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled).p-focus {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled):hover {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option.p-select-option-selected {
        background: dt('select.option.selected.background');
        color: dt('select.option.selected.color');
    }

    .p-select-option.p-select-option-selected.p-focus {
        background: dt('select.option.selected.focus.background');
        color: dt('select.option.selected.focus.color');
    }
   
    .p-select-option-blank-icon {
        flex-shrink: 0;
    }

    .p-select-option-check-icon {
        position: relative;
        flex-shrink: 0;
        margin-inline-start: dt('select.checkmark.gutter.start');
        margin-inline-end: dt('select.checkmark.gutter.end');
        color: dt('select.checkmark.color');
    }

    .p-select-empty-message {
        padding: dt('select.empty.message.padding');
    }

    .p-select-fluid {
        display: flex;
        width: 100%;
    }

    .p-select-sm .p-select-label {
        font-size: dt('select.sm.font.size');
        padding-block: dt('select.sm.padding.y');
        padding-inline: dt('select.sm.padding.x');
    }

    .p-select-sm .p-select-dropdown .p-icon {
        font-size: dt('select.sm.font.size');
        width: dt('select.sm.font.size');
        height: dt('select.sm.font.size');
    }

    .p-select-lg .p-select-label {
        font-size: dt('select.lg.font.size');
        padding-block: dt('select.lg.padding.y');
        padding-inline: dt('select.lg.padding.x');
    }

    .p-select-lg .p-select-dropdown .p-icon {
        font-size: dt('select.lg.font.size');
        width: dt('select.lg.font.size');
        height: dt('select.lg.font.size');
    }

    .p-floatlabel-in .p-select-filter {
        padding-block-start: dt('select.padding.y');
        padding-block-end: dt('select.padding.y');
    }
`,classes:{root:({instance:e,props:t,state:n})=>[`p-select p-component p-inputwrapper`,{"p-disabled":t.disabled,"p-invalid":e.$invalid,"p-variant-filled":e.$variant===`filled`,"p-focus":n.focused,"p-inputwrapper-filled":e.$filled,"p-inputwrapper-focus":n.focused||n.overlayVisible,"p-select-open":n.overlayVisible,"p-select-fluid":e.$fluid,"p-select-sm p-inputfield-sm":t.size===`small`,"p-select-lg p-inputfield-lg":t.size===`large`}],label:({instance:e,props:t})=>[`p-select-label`,{"p-placeholder":!t.editable&&e.label===t.placeholder,"p-select-label-empty":!t.editable&&!e.$slots.value&&(e.label===`p-emptylabel`||e.label?.length===0)}],clearIcon:`p-select-clear-icon`,dropdown:`p-select-dropdown`,loadingicon:`p-select-loading-icon`,dropdownIcon:`p-select-dropdown-icon`,overlay:`p-select-overlay p-component`,header:`p-select-header`,pcFilter:`p-select-filter`,listContainer:`p-select-list-container`,list:`p-select-list`,optionGroup:`p-select-option-group`,optionGroupLabel:`p-select-option-group-label`,option:({instance:e,props:t,state:n,option:r,focusedOption:i})=>[`p-select-option`,{"p-select-option-selected":e.isSelected(r)&&t.highlightOnSelect,"p-focus":n.focusedOptionIndex===i,"p-disabled":e.isOptionDisabled(r)}],optionLabel:`p-select-option-label`,optionCheckIcon:`p-select-option-check-icon`,optionBlankIcon:`p-select-option-blank-icon`,emptyMessage:`p-select-empty-message`}}),se={name:`BaseSelect`,extends:X,props:{options:Array,optionLabel:[String,Function],optionValue:[String,Function],optionDisabled:[String,Function],optionGroupLabel:[String,Function],optionGroupChildren:[String,Function],scrollHeight:{type:String,default:`14rem`},filter:Boolean,filterPlaceholder:String,filterLocale:String,filterMatchMode:{type:String,default:`contains`},filterFields:{type:Array,default:null},editable:Boolean,placeholder:{type:String,default:null},dataKey:null,showClear:{type:Boolean,default:!1},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},labelId:{type:String,default:null},labelClass:{type:[String,Object],default:null},labelStyle:{type:Object,default:null},panelClass:{type:[String,Object],default:null},overlayStyle:{type:Object,default:null},overlayClass:{type:[String,Object],default:null},panelStyle:{type:Object,default:null},appendTo:{type:[String,Object],default:`body`},loading:{type:Boolean,default:!1},clearIcon:{type:String,default:void 0},dropdownIcon:{type:String,default:void 0},filterIcon:{type:String,default:void 0},loadingIcon:{type:String,default:void 0},resetFilterOnHide:{type:Boolean,default:!1},resetFilterOnClear:{type:Boolean,default:!1},virtualScrollerOptions:{type:Object,default:null},autoOptionFocus:{type:Boolean,default:!1},autoFilterFocus:{type:Boolean,default:!1},selectOnFocus:{type:Boolean,default:!1},focusOnHover:{type:Boolean,default:!0},highlightOnSelect:{type:Boolean,default:!0},checkmark:{type:Boolean,default:!1},filterMessage:{type:String,default:null},selectionMessage:{type:String,default:null},emptySelectionMessage:{type:String,default:null},emptyFilterMessage:{type:String,default:null},emptyMessage:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:Q,provide(){return{$pcSelect:this,$parentInstance:this}}},ce=e({default:()=>$}),le={name:`Select`,extends:se,inheritAttrs:!1,emits:[`change`,`focus`,`blur`,`before-show`,`before-hide`,`show`,`hide`,`filter`],outsideClickListener:null,scrollHandler:null,resizeListener:null,labelClickListener:null,matchMediaOrientationListener:null,overlay:null,list:null,virtualScroller:null,searchTimeout:null,searchValue:null,isModelValueChanged:!1,data(){return{clicked:!1,focused:!1,focusedOptionIndex:-1,filterValue:null,overlayVisible:!1,queryOrientation:null}},watch:{modelValue(){this.isModelValueChanged=!0},options(){this.autoUpdateModel()}},mounted(){this.autoUpdateModel(),this.bindLabelClickListener(),this.bindMatchMediaOrientationListener()},updated(){this.overlayVisible&&this.isModelValueChanged&&this.scrollInView(this.findSelectedOptionIndex()),this.isModelValueChanged=!1},beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindLabelClickListener(),this.unbindMatchMediaOrientationListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.overlay&&=(z.clear(this.overlay),null)},methods:{getOptionIndex(e,t){return this.virtualScrollerDisabled?e:t&&t(e).index},getOptionLabel(e){return this.optionLabel?D(e,this.optionLabel):e},getOptionValue(e){return this.optionValue?D(e,this.optionValue):e},getOptionRenderKey(e,t){return(this.dataKey?D(e,this.dataKey):this.getOptionLabel(e))+`_`+t},getPTItemOptions(e,t,n,r){return this.ptm(r,{context:{option:e,index:n,selected:this.isSelected(e),focused:this.focusedOptionIndex===this.getOptionIndex(n,t),disabled:this.isOptionDisabled(e)}})},isOptionDisabled(e){return this.optionDisabled?D(e,this.optionDisabled):!1},isOptionGroup(e){return this.optionGroupLabel&&e.optionGroup&&e.group},getOptionGroupLabel(e){return D(e,this.optionGroupLabel)},getOptionGroupChildren(e){return D(e,this.optionGroupChildren)},getAriaPosInset(e){return(this.optionGroupLabel?e-this.visibleOptions.slice(0,e).filter(e=>this.isOptionGroup(e)).length:e)+1},show(e){this.$emit(`before-show`),this.overlayVisible=!0,this.focusedOptionIndex=this.focusedOptionIndex===-1?this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.editable?-1:this.findSelectedOptionIndex():this.focusedOptionIndex,e&&A(this.$refs.focusInput)},hide(e){let t=()=>{this.$emit(`before-hide`),this.overlayVisible=!1,this.clicked=!1,this.focusedOptionIndex=-1,this.searchValue=``,this.resetFilterOnHide&&(this.filterValue=null),e&&A(this.$refs.focusInput)};setTimeout(()=>{t()},0)},onFocus(e){this.disabled||(this.focused=!0,this.overlayVisible&&(this.focusedOptionIndex=this.focusedOptionIndex===-1?this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.editable?-1:this.findSelectedOptionIndex():this.focusedOptionIndex,this.scrollInView(this.focusedOptionIndex)),this.$emit(`focus`,e))},onBlur(e){setTimeout(()=>{this.focused=!1,this.focusedOptionIndex=-1,this.searchValue=``,this.$emit(`blur`,e),this.formField.onBlur?.(e)},100)},onKeyDown(e){if(this.disabled){e.preventDefault();return}if(N())switch(e.code){case`Backspace`:this.onBackspaceKey(e,this.editable);break;case`Enter`:case`NumpadDecimal`:this.onEnterKey(e);break;default:e.preventDefault();return}let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e,this.editable);break;case`ArrowLeft`:case`ArrowRight`:this.onArrowLeftKey(e,this.editable);break;case`Home`:this.onHomeKey(e,this.editable);break;case`End`:this.onEndKey(e,this.editable);break;case`PageDown`:this.onPageDownKey(e);break;case`PageUp`:this.onPageUpKey(e);break;case`Space`:this.onSpaceKey(e,this.editable);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`Backspace`:this.onBackspaceKey(e,this.editable);break;case`ShiftLeft`:case`ShiftRight`:break;default:!t&&j(e.key)&&(!this.overlayVisible&&this.show(),!this.editable&&this.searchOptions(e,e.key),this.filter&&this.$nextTick(()=>{this.$refs.filterInput&&A(this.$refs.filterInput.$el)}))}this.clicked=!1},onEditableInput(e){let t=e.target.value;this.searchValue=``,!this.searchOptions(e,t)&&(this.focusedOptionIndex=-1),this.updateModel(e,t),!this.overlayVisible&&w(t)&&this.show()},onContainerClick(e){this.disabled||this.loading||e.target.tagName===`INPUT`||e.target.getAttribute(`data-pc-section`)===`clearicon`||e.target.closest(`[data-pc-section="clearicon"]`)||((!this.overlay||!this.overlay.contains(e.target))&&(this.overlayVisible?this.hide(!0):this.show(!0)),this.clicked=!0)},onClearClick(e){this.updateModel(e,null),this.resetFilterOnClear&&(this.filterValue=null)},onFirstHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?P(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;A(t)},onLastHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?E(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;A(t)},onOptionSelect(e,t,n=!0){if(!this.overlayVisible)return;let r=this.getOptionValue(t);this.updateModel(e,r),n&&this.hide(!0)},onOptionMouseMove(e,t){this.focusOnHover&&this.changeFocusedOptionIndex(e,t)},onFilterChange(e){let t=e.target.value;this.filterValue=t,this.focusedOptionIndex=-1,this.$emit(`filter`,{originalEvent:e,value:t}),!this.virtualScrollerDisabled&&this.virtualScroller.scrollToIndex(0)},onFilterKeyDown(e){if(!e.isComposing)switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e,!0);break;case`ArrowLeft`:case`ArrowRight`:this.onArrowLeftKey(e,!0);break;case`Home`:this.onHomeKey(e,!0);break;case`End`:this.onEndKey(e,!0);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e)}},onFilterBlur(){this.focusedOptionIndex=-1},onFilterUpdated(){this.overlayVisible&&this.alignOverlay()},onOverlayClick(e){q.emit(`overlay-click`,{originalEvent:e,target:this.$el})},onOverlayKeyDown(e){e.code===`Escape`&&this.onEscapeKey(e)},onArrowDownKey(e){if(!this.overlayVisible)this.show(),this.editable&&this.changeFocusedOptionIndex(e,this.findSelectedOptionIndex());else{let t=this.focusedOptionIndex===-1?this.clicked?this.findFirstOptionIndex():this.findFirstFocusedOptionIndex():this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e,t)}e.preventDefault()},onArrowUpKey(e,t=!1){if(e.altKey&&!t)this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide(),e.preventDefault();else{let t=this.focusedOptionIndex===-1?this.clicked?this.findLastOptionIndex():this.findLastFocusedOptionIndex():this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e,t),!this.overlayVisible&&this.show(),e.preventDefault()}},onArrowLeftKey(e,t=!1){t&&(this.focusedOptionIndex=-1)},onHomeKey(e,t=!1){if(t){let t=e.currentTarget;e.shiftKey?t.setSelectionRange(0,e.target.selectionStart):(t.setSelectionRange(0,0),this.focusedOptionIndex=-1)}else this.changeFocusedOptionIndex(e,this.findFirstOptionIndex()),!this.overlayVisible&&this.show();e.preventDefault()},onEndKey(e,t=!1){if(t){let t=e.currentTarget;if(e.shiftKey)t.setSelectionRange(e.target.selectionStart,t.value.length);else{let e=t.value.length;t.setSelectionRange(e,e),this.focusedOptionIndex=-1}}else this.changeFocusedOptionIndex(e,this.findLastOptionIndex()),!this.overlayVisible&&this.show();e.preventDefault()},onPageUpKey(e){this.scrollInView(0),e.preventDefault()},onPageDownKey(e){this.scrollInView(this.visibleOptions.length-1),e.preventDefault()},onEnterKey(e){this.overlayVisible?(this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.hide(!0)):(this.focusedOptionIndex=-1,this.onArrowDownKey(e)),e.preventDefault()},onSpaceKey(e,t=!1){!t&&this.onEnterKey(e)},onEscapeKey(e){this.overlayVisible&&this.hide(!0),e.preventDefault(),e.stopPropagation()},onTabKey(e,t=!1){t||(this.overlayVisible&&this.hasFocusableElements()?(A(this.$refs.firstHiddenFocusableElementOnOverlay),e.preventDefault()):(this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide(this.filter)))},onBackspaceKey(e,t=!1){t&&!this.overlayVisible&&this.show()},onOverlayEnter(e){z.set(`overlay`,e,this.$primevue.config.zIndex.overlay),C(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.scrollInView(),this.$attrSelector&&e.setAttribute(this.$attrSelector,``),setTimeout(()=>{this.autoFilterFocus&&this.filter&&A(this.$refs.filterInput.$el),this.autoUpdateModel()},1)},onOverlayAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit(`show`)},onOverlayLeave(e){e.style.pointerEvents=`none`,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.autoFilterFocus&&this.filter&&!this.editable&&this.$nextTick(()=>{this.$refs.filterInput&&A(this.$refs.filterInput.$el)}),this.$emit(`hide`),this.overlay=null},onOverlayAfterLeave(e){z.clear(e)},alignOverlay(){this.appendTo===`self`?ee(this.overlay,this.$el):this.overlay&&(this.overlay.style.minWidth=M(this.$el)+`px`,I(this.overlay,this.$el))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=e.composedPath();this.overlayVisible&&this.overlay&&!t.includes(this.$el)&&!t.includes(this.overlay)&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new W(this.$refs.container,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!k()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindLabelClickListener(){if(!this.editable&&!this.labelClickListener){let e=document.querySelector(`label[for="${this.labelId}"]`);e&&O(e)&&(this.labelClickListener=()=>{A(this.$refs.focusInput)},e.addEventListener(`click`,this.labelClickListener))}},unbindLabelClickListener(){if(this.labelClickListener){let e=document.querySelector(`label[for="${this.labelId}"]`);e&&O(e)&&e.removeEventListener(`click`,this.labelClickListener)}},bindMatchMediaOrientationListener(){if(!this.matchMediaOrientationListener){let e=matchMedia(`(orientation: portrait)`);this.queryOrientation=e,this.matchMediaOrientationListener=()=>{this.alignOverlay()},this.queryOrientation.addEventListener(`change`,this.matchMediaOrientationListener)}},unbindMatchMediaOrientationListener(){this.matchMediaOrientationListener&&=(this.queryOrientation.removeEventListener(`change`,this.matchMediaOrientationListener),this.queryOrientation=null,null)},hasFocusableElements(){return T(this.overlay,`:not([data-p-hidden-focusable="true"])`).length>0},isOptionExactMatched(e){return this.isValidOption(e)&&typeof this.getOptionLabel(e)==`string`&&this.getOptionLabel(e)?.toLocaleLowerCase(this.filterLocale)==this.searchValue.toLocaleLowerCase(this.filterLocale)},isOptionStartsWith(e){return this.isValidOption(e)&&typeof this.getOptionLabel(e)==`string`&&this.getOptionLabel(e)?.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale))},isValidOption(e){return w(e)&&!(this.isOptionDisabled(e)||this.isOptionGroup(e))},isValidSelectedOption(e){return this.isValidOption(e)&&this.isSelected(e)},isSelected(e){return S(this.d_value,this.getOptionValue(e),this.equalityKey)},findFirstOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidOption(e))},findLastOptionIndex(){return L(this.visibleOptions,e=>this.isValidOption(e))},findNextOptionIndex(e){let t=e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(e=>this.isValidOption(e)):-1;return t>-1?t+e+1:e},findPrevOptionIndex(e){let t=e>0?L(this.visibleOptions.slice(0,e),e=>this.isValidOption(e)):-1;return t>-1?t:e},findSelectedOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidSelectedOption(e))},findFirstFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e},findLastFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e},searchOptions(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return w(this.searchValue)&&(n=this.visibleOptions.findIndex(e=>this.isOptionExactMatched(e)),n===-1&&(n=this.visibleOptions.findIndex(e=>this.isOptionStartsWith(e))),n!==-1&&(r=!0),n===-1&&this.focusedOptionIndex===-1&&(n=this.findFirstFocusedOptionIndex()),n!==-1&&this.changeFocusedOptionIndex(e,n)),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedOptionIndex(e,t){this.focusedOptionIndex!==t&&(this.focusedOptionIndex=t,this.scrollInView(),this.selectOnFocus&&this.onOptionSelect(e,this.visibleOptions[t],!1))},scrollInView(e=-1){this.$nextTick(()=>{let t=e===-1?this.focusedOptionId:`${this.$id}_${e}`,n=te(this.list,`li[id="${t}"]`);n?n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`}):this.virtualScrollerDisabled||this.virtualScroller&&this.virtualScroller.scrollToIndex(e===-1?this.focusedOptionIndex:e)})},autoUpdateModel(){this.autoOptionFocus&&(this.focusedOptionIndex=this.findFirstFocusedOptionIndex()),this.selectOnFocus&&this.autoOptionFocus&&!this.$filled&&this.onOptionSelect(null,this.visibleOptions[this.focusedOptionIndex],!1)},updateModel(e,t){this.writeValue(t,e),this.$emit(`change`,{originalEvent:e,value:t})},flatOptions(e){return(e||[]).reduce((e,t,n)=>{e.push({optionGroup:t,group:!0,index:n});let r=this.getOptionGroupChildren(t);return r&&r.forEach(t=>e.push(t)),e},[])},overlayRef(e){this.overlay=e},listRef(e,t){this.list=e,t&&t(e)},virtualScrollerRef(e){this.virtualScroller=e}},computed:{visibleOptions(){let e=this.optionGroupLabel?this.flatOptions(this.options):this.options||[];if(this.filterValue){let t=ne.filter(e,this.searchFields,this.filterValue,this.filterMatchMode,this.filterLocale);if(this.optionGroupLabel){let e=this.options||[],n=[];return e.forEach(e=>{let r=this.getOptionGroupChildren(e).filter(e=>t.includes(e));r.length>0&&n.push({...e,[typeof this.optionGroupChildren==`string`?this.optionGroupChildren:`items`]:[...r]})}),this.flatOptions(n)}return t}return e},hasSelectedOption(){return this.$filled},label(){let e=this.findSelectedOptionIndex();return e===-1?this.placeholder||`p-emptylabel`:this.getOptionLabel(this.visibleOptions[e])},editableInputValue(){let e=this.findSelectedOptionIndex();return e===-1?this.d_value||``:this.getOptionLabel(this.visibleOptions[e])},equalityKey(){return this.optionValue?null:this.dataKey},searchFields(){return this.filterFields||[this.optionLabel]},filterResultMessageText(){return w(this.visibleOptions)?this.filterMessageText.replaceAll(`{0}`,this.visibleOptions.length):this.emptyFilterMessageText},filterMessageText(){return this.filterMessage||this.$primevue.config.locale.searchMessage||``},emptyFilterMessageText(){return this.emptyFilterMessage||this.$primevue.config.locale.emptySearchMessage||this.$primevue.config.locale.emptyFilterMessage||``},emptyMessageText(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage||``},selectionMessageText(){return this.selectionMessage||this.$primevue.config.locale.selectionMessage||``},emptySelectionMessageText(){return this.emptySelectionMessage||this.$primevue.config.locale.emptySelectionMessage||``},selectedMessageText(){return this.$filled?this.selectionMessageText.replaceAll(`{0}`,`1`):this.emptySelectionMessageText},focusedOptionId(){return this.focusedOptionIndex===-1?null:`${this.$id}_${this.focusedOptionIndex}`},ariaSetSize(){return this.visibleOptions.filter(e=>!this.isOptionGroup(e)).length},isClearIconVisible(){return this.showClear&&this.d_value!=null&&!this.disabled&&!this.loading},virtualScrollerDisabled(){return!this.virtualScrollerOptions},containerDataP(){return R({invalid:this.$invalid,disabled:this.disabled,focus:this.focused,fluid:this.$fluid,filled:this.$variant===`filled`,[this.size]:this.size})},labelDataP(){return R({placeholder:!this.editable&&this.label===this.placeholder,clearable:this.showClear,disabled:this.disabled,editable:this.editable,[this.size]:this.size,empty:!this.editable&&!this.$slots.value&&(this.label===`p-emptylabel`||this.label.length===0)})},dropdownIconDataP(){return R({[this.size]:this.size})},overlayDataP(){return R({[`portal-`+this.appendTo]:`portal-`+this.appendTo})}},directives:{ripple:G},components:{InputText:V,VirtualScroller:H,Portal:J,InputIcon:Z,IconField:B,TimesIcon:Y,ChevronDownIcon:re,SpinnerIcon:K,SearchIcon:oe,CheckIcon:ie,BlankIcon:ae}},ue=[`id`,`data-p`],de=[`name`,`id`,`value`,`placeholder`,`tabindex`,`disabled`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-invalid`,`data-p`],fe=[`name`,`id`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-invalid`,`aria-disabled`,`data-p`],pe=[`data-p`],me=[`id`],he=[`id`],ge=[`id`,`aria-label`,`aria-selected`,`aria-disabled`,`aria-setsize`,`aria-posinset`,`onMousedown`,`onMousemove`,`data-p-selected`,`data-p-focused`,`data-p-disabled`];function _e(e,S,ee,C,w,T){let E=i(`SpinnerIcon`),D=V,O=i(`SearchIcon`),k=Z,A=B,j=i(`CheckIcon`),M=i(`BlankIcon`),N=H,P=i(`Portal`),F=G;return c(),h(`div`,m({ref:`container`,id:e.$id,class:e.cx(`root`),onClick:S[12]||=(...e)=>T.onContainerClick&&T.onContainerClick(...e),"data-p":T.containerDataP},e.ptmi(`root`)),[e.editable?(c(),h(`input`,m({key:0,ref:`focusInput`,name:e.name,id:e.labelId||e.inputId,type:`text`,class:[e.cx(`label`),e.inputClass,e.labelClass],style:[e.inputStyle,e.labelStyle],value:T.editableInputValue,placeholder:e.placeholder,tabindex:e.disabled?-1:e.tabindex,disabled:e.disabled,autocomplete:`off`,role:`combobox`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`listbox`,"aria-expanded":w.overlayVisible,"aria-controls":w.overlayVisible?e.$id+`_list`:void 0,"aria-activedescendant":w.focused?T.focusedOptionId:void 0,"aria-invalid":e.invalid||void 0,onFocus:S[0]||=(...e)=>T.onFocus&&T.onFocus(...e),onBlur:S[1]||=(...e)=>T.onBlur&&T.onBlur(...e),onKeydown:S[2]||=(...e)=>T.onKeyDown&&T.onKeyDown(...e),onInput:S[3]||=(...e)=>T.onEditableInput&&T.onEditableInput(...e),"data-p":T.labelDataP},e.ptm(`label`)),null,16,de)):(c(),h(`span`,m({key:1,ref:`focusInput`,name:e.name,id:e.labelId||e.inputId,class:[e.cx(`label`),e.inputClass,e.labelClass],style:[e.inputStyle,e.labelStyle],tabindex:e.disabled?-1:e.tabindex,role:`combobox`,"aria-label":e.ariaLabel||(T.label===`p-emptylabel`?void 0:T.label),"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`listbox`,"aria-expanded":w.overlayVisible,"aria-controls":e.$id+`_list`,"aria-activedescendant":w.focused?T.focusedOptionId:void 0,"aria-invalid":e.invalid||void 0,"aria-disabled":e.disabled,onFocus:S[4]||=(...e)=>T.onFocus&&T.onFocus(...e),onBlur:S[5]||=(...e)=>T.onBlur&&T.onBlur(...e),onKeydown:S[6]||=(...e)=>T.onKeyDown&&T.onKeyDown(...e),"data-p":T.labelDataP},e.ptm(`label`)),[l(e.$slots,`value`,{value:e.d_value,placeholder:e.placeholder},()=>[v(r(T.label===`p-emptylabel`?`\xA0`:T.label??`empty`),1)])],16,fe)),T.isClearIconVisible?l(e.$slots,`clearicon`,{class:a(e.cx(`clearIcon`)),clearCallback:T.onClearClick},()=>[(c(),d(u(e.clearIcon?`i`:`TimesIcon`),m({ref:`clearIcon`,class:[e.cx(`clearIcon`),e.clearIcon],onClick:T.onClearClick},e.ptm(`clearIcon`),{"data-pc-section":`clearicon`}),null,16,[`class`,`onClick`]))],void 0,2):f(``,!0),_(`div`,m({class:e.cx(`dropdown`)},e.ptm(`dropdown`)),[e.loading?l(e.$slots,`loadingicon`,{class:a(e.cx(`loadingIcon`))},()=>[e.loadingIcon?(c(),h(`span`,m({key:0,class:[e.cx(`loadingIcon`),`pi-spin`,e.loadingIcon],"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16)):(c(),d(E,m({key:1,class:e.cx(`loadingIcon`),spin:``,"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16,[`class`]))],void 0,0):l(e.$slots,`dropdownicon`,{class:a(e.cx(`dropdownIcon`))},()=>[(c(),d(u(e.dropdownIcon?`span`:`ChevronDownIcon`),m({class:[e.cx(`dropdownIcon`),e.dropdownIcon],"aria-hidden":`true`,"data-p":T.dropdownIconDataP},e.ptm(`dropdownIcon`)),null,16,[`class`,`data-p`]))],void 0,1)],16),y(P,{appendTo:e.appendTo},{default:s(()=>[y(x,m({name:`p-anchored-overlay`,onEnter:T.onOverlayEnter,onAfterEnter:T.onOverlayAfterEnter,onLeave:T.onOverlayLeave,onAfterLeave:T.onOverlayAfterLeave},e.ptm(`transition`)),{default:s(()=>[w.overlayVisible?(c(),h(`div`,m({key:0,ref:T.overlayRef,class:[e.cx(`overlay`),e.panelClass,e.overlayClass],style:[e.panelStyle,e.overlayStyle],onClick:S[10]||=(...e)=>T.onOverlayClick&&T.onOverlayClick(...e),onKeydown:S[11]||=(...e)=>T.onOverlayKeyDown&&T.onOverlayKeyDown(...e),"data-p":T.overlayDataP},e.ptm(`overlay`)),[_(`span`,m({ref:`firstHiddenFocusableElementOnOverlay`,role:`presentation`,"aria-hidden":`true`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:S[7]||=(...e)=>T.onFirstHiddenFocus&&T.onFirstHiddenFocus(...e)},e.ptm(`hiddenFirstFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16),l(e.$slots,`header`,{value:e.d_value,options:T.visibleOptions}),e.filter?(c(),h(`div`,m({key:0,class:e.cx(`header`)},e.ptm(`header`)),[y(A,{unstyled:e.unstyled,pt:e.ptm(`pcFilterContainer`)},{default:s(()=>[y(D,{ref:`filterInput`,type:`text`,value:w.filterValue,onVnodeMounted:T.onFilterUpdated,onVnodeUpdated:T.onFilterUpdated,class:a(e.cx(`pcFilter`)),placeholder:e.filterPlaceholder,variant:e.variant,unstyled:e.unstyled,role:`searchbox`,autocomplete:`off`,"aria-owns":e.$id+`_list`,"aria-activedescendant":T.focusedOptionId,onKeydown:T.onFilterKeyDown,onBlur:T.onFilterBlur,onInput:T.onFilterChange,pt:e.ptm(`pcFilter`),formControl:{novalidate:!0}},null,8,[`value`,`onVnodeMounted`,`onVnodeUpdated`,`class`,`placeholder`,`variant`,`unstyled`,`aria-owns`,`aria-activedescendant`,`onKeydown`,`onBlur`,`onInput`,`pt`]),y(k,{unstyled:e.unstyled,pt:e.ptm(`pcFilterIconContainer`)},{default:s(()=>[l(e.$slots,`filtericon`,{},()=>[e.filterIcon?(c(),h(`span`,m({key:0,class:e.filterIcon},e.ptm(`filterIcon`)),null,16)):(c(),d(O,o(m({key:1},e.ptm(`filterIcon`))),null,16))])]),_:3},8,[`unstyled`,`pt`])]),_:3},8,[`unstyled`,`pt`]),_(`span`,m({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenFilterResult`),{"data-p-hidden-accessible":!0}),r(T.filterResultMessageText),17)],16)):f(``,!0),_(`div`,m({class:e.cx(`listContainer`),style:{"max-height":T.virtualScrollerDisabled?e.scrollHeight:``}},e.ptm(`listContainer`)),[y(N,m({ref:T.virtualScrollerRef},e.virtualScrollerOptions,{items:T.visibleOptions,style:{height:e.scrollHeight},tabindex:-1,disabled:T.virtualScrollerDisabled,pt:e.ptm(`virtualScroller`)}),p({content:s(({styleClass:i,contentRef:a,items:o,getItemOptions:s,contentStyle:u,itemSize:p})=>[_(`ul`,m({ref:e=>T.listRef(e,a),id:e.$id+`_list`,class:[e.cx(`list`),i],style:u,role:`listbox`},e.ptm(`list`)),[(c(!0),h(g,null,n(o,(n,i)=>(c(),h(g,{key:T.getOptionRenderKey(n,T.getOptionIndex(i,s))},[T.isOptionGroup(n)?(c(),h(`li`,m({key:0,id:e.$id+`_`+T.getOptionIndex(i,s),style:{height:p?p+`px`:void 0},class:e.cx(`optionGroup`),role:`option`},{ref_for:!0},e.ptm(`optionGroup`)),[l(e.$slots,`optiongroup`,{option:n.optionGroup,index:T.getOptionIndex(i,s)},()=>[_(`span`,m({class:e.cx(`optionGroupLabel`)},{ref_for:!0},e.ptm(`optionGroupLabel`)),r(T.getOptionGroupLabel(n.optionGroup)),17)])],16,he)):t((c(),h(`li`,m({key:1,id:e.$id+`_`+T.getOptionIndex(i,s),class:e.cx(`option`,{option:n,focusedOption:T.getOptionIndex(i,s)}),style:{height:p?p+`px`:void 0},role:`option`,"aria-label":T.getOptionLabel(n),"aria-selected":T.isSelected(n),"aria-disabled":T.isOptionDisabled(n),"aria-setsize":T.ariaSetSize,"aria-posinset":T.getAriaPosInset(T.getOptionIndex(i,s)),onMousedown:e=>T.onOptionSelect(e,n),onMousemove:e=>T.onOptionMouseMove(e,T.getOptionIndex(i,s)),onClick:S[8]||=b(()=>{},[`stop`]),"data-p-selected":!e.checkmark&&T.isSelected(n),"data-p-focused":w.focusedOptionIndex===T.getOptionIndex(i,s),"data-p-disabled":T.isOptionDisabled(n)},{ref_for:!0},T.getPTItemOptions(n,s,i,`option`)),[e.checkmark?(c(),h(g,{key:0},[T.isSelected(n)?(c(),d(j,m({key:0,class:e.cx(`optionCheckIcon`)},{ref_for:!0},e.ptm(`optionCheckIcon`)),null,16,[`class`])):(c(),d(M,m({key:1,class:e.cx(`optionBlankIcon`)},{ref_for:!0},e.ptm(`optionBlankIcon`)),null,16,[`class`]))],64)):f(``,!0),l(e.$slots,`option`,{option:n,selected:T.isSelected(n),index:T.getOptionIndex(i,s)},()=>[_(`span`,m({class:e.cx(`optionLabel`)},{ref_for:!0},e.ptm(`optionLabel`)),r(T.getOptionLabel(n)),17)])],16,ge)),[[F]])],64))),128)),w.filterValue&&(!o||o&&o.length===0)?(c(),h(`li`,m({key:0,class:e.cx(`emptyMessage`),role:`option`},e.ptm(`emptyMessage`),{"data-p-hidden-accessible":!0}),[l(e.$slots,`emptyfilter`,{},()=>[v(r(T.emptyFilterMessageText),1)])],16)):!e.options||e.options&&e.options.length===0?(c(),h(`li`,m({key:1,class:e.cx(`emptyMessage`),role:`option`},e.ptm(`emptyMessage`),{"data-p-hidden-accessible":!0}),[l(e.$slots,`empty`,{},()=>[v(r(T.emptyMessageText),1)])],16)):f(``,!0)],16,me)]),_:2},[e.$slots.loader?{name:`loader`,fn:s(({options:t})=>[l(e.$slots,`loader`,{options:t})]),key:`0`}:void 0]),1040,[`items`,`style`,`disabled`,`pt`])],16),l(e.$slots,`footer`,{value:e.d_value,options:T.visibleOptions}),!e.options||e.options&&e.options.length===0?(c(),h(`span`,m({key:1,role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenEmptyMessage`),{"data-p-hidden-accessible":!0}),r(T.emptyMessageText),17)):f(``,!0),_(`span`,m({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenSelectedMessage`),{"data-p-hidden-accessible":!0}),r(T.selectedMessageText),17),_(`span`,m({ref:`lastHiddenFocusableElementOnOverlay`,role:`presentation`,"aria-hidden":`true`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:S[9]||=(...e)=>T.onLastHiddenFocus&&T.onLastHiddenFocus(...e)},e.ptm(`hiddenLastFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16)],16,pe)):f(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])],16,ue)}var $=U(le,[[`render`,_e]]);export{ce as n,Q as r,$ as t};