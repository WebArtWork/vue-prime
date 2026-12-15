//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,At as n,B as r,Bt as i,Dt as a,Et as o,Gn as s,Hn as c,Ht as l,J as u,Jn as d,Kn as f,Ln as p,Nr as m,Rn as h,St as g,Un as _,Vt as v,Wn as y,Wt as b,X as x,Xt as S,Yn as C,Yt as w,_ as ee,a as T,br as E,c as D,dr as te,fn as O,fr as k,hr as A,jn as j,jr as M,lr as N,m as ne,mt as re,nr as P,ot as ie,pr as F,sn as I,tt as L,un as R,yr as z}from"#entry";import{t as B}from"./zMEd-X4m.js";import{t as V}from"./Cw3r4-tG.js";import{t as H}from"./QJY0UMOn.js";import{t as U}from"./Cua2wPMf.js";import{t as W}from"./BIC9gvSc.js";import{t as G}from"./C4jo01SK.js";import{t as K}from"./rKjem17g.js";import{t as q}from"./DNhZyKK3.js";import{t as J}from"./CXb2Ka0N.js";import{t as Y}from"./CedwN2Mo.js";import{t as ae}from"./Ew4VkwgB.js";import{t as oe}from"./C8I1R7C6.js";import{t as X}from"./Ci09MI1_.js";import{t as se}from"./D-dYuZcs.js";var Z=r.extend({name:`select`,style:`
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
`,classes:{root:({instance:e,props:t,state:n})=>[`p-select p-component p-inputwrapper`,{"p-disabled":t.disabled,"p-invalid":e.$invalid,"p-variant-filled":e.$variant===`filled`,"p-focus":n.focused,"p-inputwrapper-filled":e.$filled,"p-inputwrapper-focus":n.focused||n.overlayVisible,"p-select-open":n.overlayVisible,"p-select-fluid":e.$fluid,"p-select-sm p-inputfield-sm":t.size===`small`,"p-select-lg p-inputfield-lg":t.size===`large`}],label:({instance:e,props:t})=>[`p-select-label`,{"p-placeholder":!t.editable&&e.label===t.placeholder,"p-select-label-empty":!t.editable&&!e.$slots.value&&(e.label===`p-emptylabel`||e.label?.length===0)}],clearIcon:`p-select-clear-icon`,dropdown:`p-select-dropdown`,loadingicon:`p-select-loading-icon`,dropdownIcon:`p-select-dropdown-icon`,overlay:`p-select-overlay p-component`,header:`p-select-header`,pcFilter:`p-select-filter`,listContainer:`p-select-list-container`,list:`p-select-list`,optionGroup:`p-select-option-group`,optionGroupLabel:`p-select-option-group-label`,option:({instance:e,props:t,state:n,option:r,focusedOption:i})=>[`p-select-option`,{"p-select-option-selected":e.isSelected(r)&&t.highlightOnSelect,"p-focus":n.focusedOptionIndex===i,"p-disabled":e.isOptionDisabled(r)}],optionLabel:`p-select-option-label`,optionCheckIcon:`p-select-option-check-icon`,optionBlankIcon:`p-select-option-blank-icon`,emptyMessage:`p-select-empty-message`}}),ce={name:`BaseSelect`,extends:se,props:{options:Array,optionLabel:[String,Function],optionValue:[String,Function],optionDisabled:[String,Function],optionGroupLabel:[String,Function],optionGroupChildren:[String,Function],scrollHeight:{type:String,default:`14rem`},filter:Boolean,filterPlaceholder:String,filterLocale:String,filterMatchMode:{type:String,default:`contains`},filterFields:{type:Array,default:null},editable:Boolean,placeholder:{type:String,default:null},dataKey:null,showClear:{type:Boolean,default:!1},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},labelId:{type:String,default:null},labelClass:{type:[String,Object],default:null},labelStyle:{type:Object,default:null},panelClass:{type:[String,Object],default:null},overlayStyle:{type:Object,default:null},overlayClass:{type:[String,Object],default:null},panelStyle:{type:Object,default:null},appendTo:{type:[String,Object],default:`body`},loading:{type:Boolean,default:!1},clearIcon:{type:String,default:void 0},dropdownIcon:{type:String,default:void 0},filterIcon:{type:String,default:void 0},loadingIcon:{type:String,default:void 0},resetFilterOnHide:{type:Boolean,default:!1},resetFilterOnClear:{type:Boolean,default:!1},virtualScrollerOptions:{type:Object,default:null},autoOptionFocus:{type:Boolean,default:!1},autoFilterFocus:{type:Boolean,default:!1},selectOnFocus:{type:Boolean,default:!1},focusOnHover:{type:Boolean,default:!0},highlightOnSelect:{type:Boolean,default:!0},checkmark:{type:Boolean,default:!1},filterMessage:{type:String,default:null},selectionMessage:{type:String,default:null},emptySelectionMessage:{type:String,default:null},emptyFilterMessage:{type:String,default:null},emptyMessage:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:Z,provide(){return{$pcSelect:this,$parentInstance:this}}},le=e({default:()=>$}),ue={name:`Select`,extends:ce,inheritAttrs:!1,emits:[`change`,`focus`,`blur`,`before-show`,`before-hide`,`show`,`hide`,`filter`],outsideClickListener:null,scrollHandler:null,resizeListener:null,labelClickListener:null,matchMediaOrientationListener:null,overlay:null,list:null,virtualScroller:null,searchTimeout:null,searchValue:null,isModelValueChanged:!1,data(){return{clicked:!1,focused:!1,focusedOptionIndex:-1,filterValue:null,overlayVisible:!1,queryOrientation:null}},watch:{modelValue(){this.isModelValueChanged=!0},options(){this.autoUpdateModel()}},mounted(){this.autoUpdateModel(),this.bindLabelClickListener(),this.bindMatchMediaOrientationListener()},updated(){this.overlayVisible&&this.isModelValueChanged&&this.scrollInView(this.findSelectedOptionIndex()),this.isModelValueChanged=!1},beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindLabelClickListener(),this.unbindMatchMediaOrientationListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.overlay&&=(B.clear(this.overlay),null)},methods:{getOptionIndex(e,t){return this.virtualScrollerDisabled?e:t&&t(e).index},getOptionLabel(e){return this.optionLabel?R(e,this.optionLabel):e},getOptionValue(e){return this.optionValue?R(e,this.optionValue):e},getOptionRenderKey(e,t){return(this.dataKey?R(e,this.dataKey):this.getOptionLabel(e))+`_`+t},getPTItemOptions(e,t,n,r){return this.ptm(r,{context:{option:e,index:n,selected:this.isSelected(e),focused:this.focusedOptionIndex===this.getOptionIndex(n,t),disabled:this.isOptionDisabled(e)}})},isOptionDisabled(e){return this.optionDisabled?R(e,this.optionDisabled):!1},isOptionGroup(e){return this.optionGroupLabel&&e.optionGroup&&e.group},getOptionGroupLabel(e){return R(e,this.optionGroupLabel)},getOptionGroupChildren(e){return R(e,this.optionGroupChildren)},getAriaPosInset(e){return(this.optionGroupLabel?e-this.visibleOptions.slice(0,e).filter(e=>this.isOptionGroup(e)).length:e)+1},show(e){this.$emit(`before-show`),this.overlayVisible=!0,this.focusedOptionIndex=this.focusedOptionIndex===-1?this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.editable?-1:this.findSelectedOptionIndex():this.focusedOptionIndex,e&&a(this.$refs.focusInput)},hide(e){let t=()=>{this.$emit(`before-hide`),this.overlayVisible=!1,this.clicked=!1,this.focusedOptionIndex=-1,this.searchValue=``,this.resetFilterOnHide&&(this.filterValue=null),e&&a(this.$refs.focusInput)};setTimeout(()=>{t()},0)},onFocus(e){this.disabled||(this.focused=!0,this.overlayVisible&&(this.focusedOptionIndex=this.focusedOptionIndex===-1?this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.editable?-1:this.findSelectedOptionIndex():this.focusedOptionIndex,this.scrollInView(this.focusedOptionIndex)),this.$emit(`focus`,e))},onBlur(e){setTimeout(()=>{this.focused=!1,this.focusedOptionIndex=-1,this.searchValue=``,this.$emit(`blur`,e),this.formField.onBlur?.(e)},100)},onKeyDown(e){if(this.disabled){e.preventDefault();return}if(u())switch(e.code){case`Backspace`:this.onBackspaceKey(e,this.editable);break;case`Enter`:case`NumpadDecimal`:this.onEnterKey(e);break;default:e.preventDefault();return}let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e,this.editable);break;case`ArrowLeft`:case`ArrowRight`:this.onArrowLeftKey(e,this.editable);break;case`Home`:this.onHomeKey(e,this.editable);break;case`End`:this.onEndKey(e,this.editable);break;case`PageDown`:this.onPageDownKey(e);break;case`PageUp`:this.onPageUpKey(e);break;case`Space`:this.onSpaceKey(e,this.editable);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`Backspace`:this.onBackspaceKey(e,this.editable);break;case`ShiftLeft`:case`ShiftRight`:break;default:!t&&w(e.key)&&(!this.overlayVisible&&this.show(),!this.editable&&this.searchOptions(e,e.key),this.filter&&this.$nextTick(()=>{this.$refs.filterInput&&a(this.$refs.filterInput.$el)}))}this.clicked=!1},onEditableInput(e){let t=e.target.value;this.searchValue=``,!this.searchOptions(e,t)&&(this.focusedOptionIndex=-1),this.updateModel(e,t),!this.overlayVisible&&O(t)&&this.show()},onContainerClick(e){this.disabled||this.loading||e.target.tagName===`INPUT`||e.target.getAttribute(`data-pc-section`)===`clearicon`||e.target.closest(`[data-pc-section="clearicon"]`)||(this.overlay&&this.overlay.contains(e.target)||(this.overlayVisible?this.hide(!0):this.show(!0)),this.clicked=!0)},onClearClick(e){this.updateModel(e,null),this.resetFilterOnClear&&(this.filterValue=null)},onFirstHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?v(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;a(t)},onLastHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?ie(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;a(t)},onOptionSelect(e,t,n=!0){if(!this.overlayVisible)return;let r=this.getOptionValue(t);this.updateModel(e,r),n&&this.hide(!0)},onOptionMouseMove(e,t){this.focusOnHover&&this.changeFocusedOptionIndex(e,t)},onFilterChange(e){let t=e.target.value;this.filterValue=t,this.focusedOptionIndex=-1,this.$emit(`filter`,{originalEvent:e,value:t}),!this.virtualScrollerDisabled&&this.virtualScroller.scrollToIndex(0)},onFilterKeyDown(e){if(!e.isComposing)switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e,!0);break;case`ArrowLeft`:case`ArrowRight`:this.onArrowLeftKey(e,!0);break;case`Home`:this.onHomeKey(e,!0);break;case`End`:this.onEndKey(e,!0);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e)}},onFilterBlur(){this.focusedOptionIndex=-1},onFilterUpdated(){this.overlayVisible&&this.alignOverlay()},onOverlayClick(e){ae.emit(`overlay-click`,{originalEvent:e,target:this.$el})},onOverlayKeyDown(e){e.code===`Escape`&&this.onEscapeKey(e)},onArrowDownKey(e){if(!this.overlayVisible)this.show(),this.editable&&this.changeFocusedOptionIndex(e,this.findSelectedOptionIndex());else{let t=this.focusedOptionIndex===-1?this.clicked?this.findFirstOptionIndex():this.findFirstFocusedOptionIndex():this.findNextOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e,t)}e.preventDefault()},onArrowUpKey(e,t=!1){if(e.altKey&&!t)this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide(),e.preventDefault();else{let t=this.focusedOptionIndex===-1?this.clicked?this.findLastOptionIndex():this.findLastFocusedOptionIndex():this.findPrevOptionIndex(this.focusedOptionIndex);this.changeFocusedOptionIndex(e,t),!this.overlayVisible&&this.show(),e.preventDefault()}},onArrowLeftKey(e,t=!1){t&&(this.focusedOptionIndex=-1)},onHomeKey(e,t=!1){if(t){let t=e.currentTarget;e.shiftKey?t.setSelectionRange(0,e.target.selectionStart):(t.setSelectionRange(0,0),this.focusedOptionIndex=-1)}else this.changeFocusedOptionIndex(e,this.findFirstOptionIndex()),!this.overlayVisible&&this.show();e.preventDefault()},onEndKey(e,t=!1){if(t){let t=e.currentTarget;if(e.shiftKey)t.setSelectionRange(e.target.selectionStart,t.value.length);else{let e=t.value.length;t.setSelectionRange(e,e),this.focusedOptionIndex=-1}}else this.changeFocusedOptionIndex(e,this.findLastOptionIndex()),!this.overlayVisible&&this.show();e.preventDefault()},onPageUpKey(e){this.scrollInView(0),e.preventDefault()},onPageDownKey(e){this.scrollInView(this.visibleOptions.length-1),e.preventDefault()},onEnterKey(e){this.overlayVisible?(this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.hide(!0)):(this.focusedOptionIndex=-1,this.onArrowDownKey(e)),e.preventDefault()},onSpaceKey(e,t=!1){!t&&this.onEnterKey(e)},onEscapeKey(e){this.overlayVisible&&this.hide(!0),e.preventDefault(),e.stopPropagation()},onTabKey(e,t=!1){t||(this.overlayVisible&&this.hasFocusableElements()?(a(this.$refs.firstHiddenFocusableElementOnOverlay),e.preventDefault()):(this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide(this.filter)))},onBackspaceKey(e,t=!1){t&&!this.overlayVisible&&this.show()},onOverlayEnter(e){B.set(`overlay`,e,this.$primevue.config.zIndex.overlay),re(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.scrollInView(),this.$attrSelector&&e.setAttribute(this.$attrSelector,``),setTimeout(()=>{this.autoFilterFocus&&this.filter&&a(this.$refs.filterInput.$el),this.autoUpdateModel()},1)},onOverlayAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit(`show`)},onOverlayLeave(e){e.style.pointerEvents=`none`,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.autoFilterFocus&&this.filter&&!this.editable&&this.$nextTick(()=>{this.$refs.filterInput&&a(this.$refs.filterInput.$el)}),this.$emit(`hide`),this.overlay=null},onOverlayAfterLeave(e){B.clear(e)},alignOverlay(){this.appendTo===`self`?L(this.overlay,this.$el):this.overlay&&(this.overlay.style.minWidth=i(this.$el)+`px`,x(this.overlay,this.$el))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{let t=e.composedPath();this.overlayVisible&&this.overlay&&!t.includes(this.$el)&&!t.includes(this.overlay)&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new ne(this.$refs.container,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!g()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindLabelClickListener(){if(!this.editable&&!this.labelClickListener){let e=document.querySelector(`label[for="${this.labelId}"]`);e&&n(e)&&(this.labelClickListener=()=>{a(this.$refs.focusInput)},e.addEventListener(`click`,this.labelClickListener))}},unbindLabelClickListener(){if(this.labelClickListener){let e=document.querySelector(`label[for="${this.labelId}"]`);e&&n(e)&&e.removeEventListener(`click`,this.labelClickListener)}},bindMatchMediaOrientationListener(){if(!this.matchMediaOrientationListener){let e=matchMedia(`(orientation: portrait)`);this.queryOrientation=e,this.matchMediaOrientationListener=()=>{this.alignOverlay()},this.queryOrientation.addEventListener(`change`,this.matchMediaOrientationListener)}},unbindMatchMediaOrientationListener(){this.matchMediaOrientationListener&&=(this.queryOrientation.removeEventListener(`change`,this.matchMediaOrientationListener),this.queryOrientation=null,null)},hasFocusableElements(){return o(this.overlay,`:not([data-p-hidden-focusable="true"])`).length>0},isOptionExactMatched(e){return this.isValidOption(e)&&typeof this.getOptionLabel(e)==`string`&&this.getOptionLabel(e)?.toLocaleLowerCase(this.filterLocale)==this.searchValue.toLocaleLowerCase(this.filterLocale)},isOptionStartsWith(e){return this.isValidOption(e)&&typeof this.getOptionLabel(e)==`string`&&this.getOptionLabel(e)?.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale))},isValidOption(e){return O(e)&&!(this.isOptionDisabled(e)||this.isOptionGroup(e))},isValidSelectedOption(e){return this.isValidOption(e)&&this.isSelected(e)},isSelected(e){return I(this.d_value,this.getOptionValue(e),this.equalityKey)},findFirstOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidOption(e))},findLastOptionIndex(){return S(this.visibleOptions,e=>this.isValidOption(e))},findNextOptionIndex(e){let t=e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(e=>this.isValidOption(e)):-1;return t>-1?t+e+1:e},findPrevOptionIndex(e){let t=e>0?S(this.visibleOptions.slice(0,e),e=>this.isValidOption(e)):-1;return t>-1?t:e},findSelectedOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidSelectedOption(e))},findFirstFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e},findLastFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e},searchOptions(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return O(this.searchValue)&&(n=this.visibleOptions.findIndex(e=>this.isOptionExactMatched(e)),n===-1&&(n=this.visibleOptions.findIndex(e=>this.isOptionStartsWith(e))),n!==-1&&(r=!0),n===-1&&this.focusedOptionIndex===-1&&(n=this.findFirstFocusedOptionIndex()),n!==-1&&this.changeFocusedOptionIndex(e,n)),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedOptionIndex(e,t){this.focusedOptionIndex!==t&&(this.focusedOptionIndex=t,this.scrollInView(),this.selectOnFocus&&this.onOptionSelect(e,this.visibleOptions[t],!1))},scrollInView(e=-1){this.$nextTick(()=>{let t=e===-1?this.focusedOptionId:`${this.$id}_${e}`,n=l(this.list,`li[id="${t}"]`);n?n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`}):this.virtualScrollerDisabled||this.virtualScroller&&this.virtualScroller.scrollToIndex(e===-1?this.focusedOptionIndex:e)})},autoUpdateModel(){this.autoOptionFocus&&(this.focusedOptionIndex=this.findFirstFocusedOptionIndex()),this.selectOnFocus&&this.autoOptionFocus&&!this.$filled&&this.onOptionSelect(null,this.visibleOptions[this.focusedOptionIndex],!1)},updateModel(e,t){this.writeValue(t,e),this.$emit(`change`,{originalEvent:e,value:t})},flatOptions(e){return(e||[]).reduce((e,t,n)=>{e.push({optionGroup:t,group:!0,index:n});let r=this.getOptionGroupChildren(t);return r&&r.forEach(t=>e.push(t)),e},[])},overlayRef(e){this.overlay=e},listRef(e,t){this.list=e,t&&t(e)},virtualScrollerRef(e){this.virtualScroller=e}},computed:{visibleOptions(){let e=this.optionGroupLabel?this.flatOptions(this.options):this.options||[];if(this.filterValue){let t=V.filter(e,this.searchFields,this.filterValue,this.filterMatchMode,this.filterLocale);if(this.optionGroupLabel){let e=this.options||[],n=[];return e.forEach(e=>{let r=this.getOptionGroupChildren(e).filter(e=>t.includes(e));r.length>0&&n.push({...e,[typeof this.optionGroupChildren==`string`?this.optionGroupChildren:`items`]:[...r]})}),this.flatOptions(n)}return t}return e},hasSelectedOption(){return this.$filled},label(){let e=this.findSelectedOptionIndex();return e===-1?this.placeholder||`p-emptylabel`:this.getOptionLabel(this.visibleOptions[e])},editableInputValue(){let e=this.findSelectedOptionIndex();return e===-1?this.d_value||``:this.getOptionLabel(this.visibleOptions[e])},equalityKey(){return this.optionValue?null:this.dataKey},searchFields(){return this.filterFields||[this.optionLabel]},filterResultMessageText(){return O(this.visibleOptions)?this.filterMessageText.replaceAll(`{0}`,this.visibleOptions.length):this.emptyFilterMessageText},filterMessageText(){return this.filterMessage||this.$primevue.config.locale.searchMessage||``},emptyFilterMessageText(){return this.emptyFilterMessage||this.$primevue.config.locale.emptySearchMessage||this.$primevue.config.locale.emptyFilterMessage||``},emptyMessageText(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage||``},selectionMessageText(){return this.selectionMessage||this.$primevue.config.locale.selectionMessage||``},emptySelectionMessageText(){return this.emptySelectionMessage||this.$primevue.config.locale.emptySelectionMessage||``},selectedMessageText(){return this.$filled?this.selectionMessageText.replaceAll(`{0}`,`1`):this.emptySelectionMessageText},focusedOptionId(){return this.focusedOptionIndex===-1?null:`${this.$id}_${this.focusedOptionIndex}`},ariaSetSize(){return this.visibleOptions.filter(e=>!this.isOptionGroup(e)).length},isClearIconVisible(){return this.showClear&&this.d_value!=null&&!this.disabled&&!this.loading},virtualScrollerDisabled(){return!this.virtualScrollerOptions},containerDataP(){return b({invalid:this.$invalid,disabled:this.disabled,focus:this.focused,fluid:this.$fluid,filled:this.$variant===`filled`,[this.size]:this.size})},labelDataP(){return b({placeholder:!this.editable&&this.label===this.placeholder,clearable:this.showClear,disabled:this.disabled,editable:this.editable,[this.size]:this.size,empty:!this.editable&&!this.$slots.value&&(this.label===`p-emptylabel`||this.label.length===0)})},dropdownIconDataP(){return b({[this.size]:this.size})},overlayDataP(){return b({[`portal-`+this.appendTo]:`portal-`+this.appendTo})}},directives:{ripple:D},components:{InputText:Y,VirtualScroller:X,Portal:oe,InputIcon:J,IconField:q,TimesIcon:K,ChevronDownIcon:W,SpinnerIcon:T,SearchIcon:G,CheckIcon:U,BlankIcon:H}},de=[`id`,`data-p`],Q=[`name`,`id`,`value`,`placeholder`,`tabindex`,`disabled`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-invalid`,`data-p`],fe=[`name`,`id`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-invalid`,`aria-disabled`,`data-p`],pe=[`data-p`],me=[`id`],he=[`id`],ge=[`id`,`aria-label`,`aria-selected`,`aria-disabled`,`aria-setsize`,`aria-posinset`,`onMousedown`,`onMousemove`,`data-p-selected`,`data-p-focused`,`data-p-disabled`];function _e(e,n,r,i,a,o){let l=F(`SpinnerIcon`),u=F(`SearchIcon`),g=F(`CheckIcon`),v=F(`BlankIcon`),b=F(`Portal`),x=D;return N(),s(`div`,P({ref:`container`,id:e.$id,class:e.cx(`root`),onClick:n[12]||=(...e)=>o.onContainerClick&&o.onContainerClick(...e),"data-p":o.containerDataP},e.ptmi(`root`)),[e.editable?(N(),s(`input`,P({key:0,ref:`focusInput`,name:e.name,id:e.labelId||e.inputId,type:`text`,class:[e.cx(`label`),e.inputClass,e.labelClass],style:[e.inputStyle,e.labelStyle],value:o.editableInputValue,placeholder:e.placeholder,tabindex:e.disabled?-1:e.tabindex,disabled:e.disabled,autocomplete:`off`,role:`combobox`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`listbox`,"aria-expanded":a.overlayVisible,"aria-controls":a.overlayVisible?e.$id+`_list`:void 0,"aria-activedescendant":a.focused?o.focusedOptionId:void 0,"aria-invalid":e.invalid||void 0,onFocus:n[0]||=(...e)=>o.onFocus&&o.onFocus(...e),onBlur:n[1]||=(...e)=>o.onBlur&&o.onBlur(...e),onKeydown:n[2]||=(...e)=>o.onKeyDown&&o.onKeyDown(...e),onInput:n[3]||=(...e)=>o.onEditableInput&&o.onEditableInput(...e),"data-p":o.labelDataP},e.ptm(`label`)),null,16,Q)):(N(),s(`span`,P({key:1,ref:`focusInput`,name:e.name,id:e.labelId||e.inputId,class:[e.cx(`label`),e.inputClass,e.labelClass],style:[e.inputStyle,e.labelStyle],tabindex:e.disabled?-1:e.tabindex,role:`combobox`,"aria-label":e.ariaLabel||(o.label===`p-emptylabel`?void 0:o.label),"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`listbox`,"aria-expanded":a.overlayVisible,"aria-controls":e.$id+`_list`,"aria-activedescendant":a.focused?o.focusedOptionId:void 0,"aria-invalid":e.invalid||void 0,"aria-disabled":e.disabled,onFocus:n[4]||=(...e)=>o.onFocus&&o.onFocus(...e),onBlur:n[5]||=(...e)=>o.onBlur&&o.onBlur(...e),onKeydown:n[6]||=(...e)=>o.onKeyDown&&o.onKeyDown(...e),"data-p":o.labelDataP},e.ptm(`label`)),[k(e.$slots,`value`,{value:e.d_value,placeholder:e.placeholder},()=>[d(m(o.label===`p-emptylabel`?`\xA0`:o.label??`empty`),1)])],16,fe)),o.isClearIconVisible?k(e.$slots,`clearicon`,{class:t(e.cx(`clearIcon`)),clearCallback:o.onClearClick},()=>[(N(),_(A(e.clearIcon?`i`:`TimesIcon`),P({ref:`clearIcon`,class:[e.cx(`clearIcon`),e.clearIcon],onClick:o.onClearClick},e.ptm(`clearIcon`),{"data-pc-section":`clearicon`}),null,16,[`class`,`onClick`]))],void 0,2):y(``,!0),c(`div`,P({class:e.cx(`dropdown`)},e.ptm(`dropdown`)),[e.loading?k(e.$slots,`loadingicon`,{class:t(e.cx(`loadingIcon`))},()=>[e.loadingIcon?(N(),s(`span`,P({key:0,class:[e.cx(`loadingIcon`),`pi-spin`,e.loadingIcon],"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16)):(N(),_(l,P({key:1,class:e.cx(`loadingIcon`),spin:``,"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16,[`class`]))],void 0,0):k(e.$slots,`dropdownicon`,{class:t(e.cx(`dropdownIcon`))},()=>[(N(),_(A(e.dropdownIcon?`span`:`ChevronDownIcon`),P({class:[e.cx(`dropdownIcon`),e.dropdownIcon],"aria-hidden":`true`,"data-p":o.dropdownIconDataP},e.ptm(`dropdownIcon`)),null,16,[`class`,`data-p`]))],void 0,1)],16),C(b,{appendTo:e.appendTo},{default:z(()=>[C(j,P({name:`p-anchored-overlay`,onEnter:o.onOverlayEnter,onAfterEnter:o.onOverlayAfterEnter,onLeave:o.onOverlayLeave,onAfterLeave:o.onOverlayAfterLeave},e.ptm(`transition`)),{default:z(()=>[a.overlayVisible?(N(),s(`div`,P({key:0,ref:o.overlayRef,class:[e.cx(`overlay`),e.panelClass,e.overlayClass],style:[e.panelStyle,e.overlayStyle],onClick:n[10]||=(...e)=>o.onOverlayClick&&o.onOverlayClick(...e),onKeydown:n[11]||=(...e)=>o.onOverlayKeyDown&&o.onOverlayKeyDown(...e),"data-p":o.overlayDataP},e.ptm(`overlay`)),[c(`span`,P({ref:`firstHiddenFocusableElementOnOverlay`,role:`presentation`,"aria-hidden":`true`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:n[7]||=(...e)=>o.onFirstHiddenFocus&&o.onFirstHiddenFocus(...e)},e.ptm(`hiddenFirstFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16),k(e.$slots,`header`,{value:e.d_value,options:o.visibleOptions}),e.filter?(N(),s(`div`,P({key:0,class:e.cx(`header`)},e.ptm(`header`)),[C(q,{unstyled:e.unstyled,pt:e.ptm(`pcFilterContainer`)},{default:z(()=>[C(Y,{ref:`filterInput`,type:`text`,value:a.filterValue,onVnodeMounted:o.onFilterUpdated,onVnodeUpdated:o.onFilterUpdated,class:t(e.cx(`pcFilter`)),placeholder:e.filterPlaceholder,variant:e.variant,unstyled:e.unstyled,role:`searchbox`,autocomplete:`off`,"aria-owns":e.$id+`_list`,"aria-activedescendant":o.focusedOptionId,onKeydown:o.onFilterKeyDown,onBlur:o.onFilterBlur,onInput:o.onFilterChange,pt:e.ptm(`pcFilter`),formControl:{novalidate:!0}},null,8,[`value`,`onVnodeMounted`,`onVnodeUpdated`,`class`,`placeholder`,`variant`,`unstyled`,`aria-owns`,`aria-activedescendant`,`onKeydown`,`onBlur`,`onInput`,`pt`]),C(J,{unstyled:e.unstyled,pt:e.ptm(`pcFilterIconContainer`)},{default:z(()=>[k(e.$slots,`filtericon`,{},()=>[e.filterIcon?(N(),s(`span`,P({key:0,class:e.filterIcon},e.ptm(`filterIcon`)),null,16)):(N(),_(u,M(P({key:1},e.ptm(`filterIcon`))),null,16))])]),_:3},8,[`unstyled`,`pt`])]),_:3},8,[`unstyled`,`pt`]),c(`span`,P({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenFilterResult`),{"data-p-hidden-accessible":!0}),m(o.filterResultMessageText),17)],16)):y(``,!0),c(`div`,P({class:e.cx(`listContainer`),style:{"max-height":o.virtualScrollerDisabled?e.scrollHeight:``}},e.ptm(`listContainer`)),[C(X,P({ref:o.virtualScrollerRef},e.virtualScrollerOptions,{items:o.visibleOptions,style:{height:e.scrollHeight},tabindex:-1,disabled:o.virtualScrollerDisabled,pt:e.ptm(`virtualScroller`)}),f({content:z(({styleClass:t,contentRef:r,items:i,getItemOptions:l,contentStyle:u,itemSize:f})=>[c(`ul`,P({ref:e=>o.listRef(e,r),id:e.$id+`_list`,class:[e.cx(`list`),t],style:u,role:`listbox`},e.ptm(`list`)),[(N(!0),s(h,null,te(i,(t,r)=>(N(),s(h,{key:o.getOptionRenderKey(t,o.getOptionIndex(r,l))},[o.isOptionGroup(t)?(N(),s(`li`,P({key:0,id:e.$id+`_`+o.getOptionIndex(r,l),style:{height:f?f+`px`:void 0},class:e.cx(`optionGroup`),role:`option`},{ref_for:!0},e.ptm(`optionGroup`)),[k(e.$slots,`optiongroup`,{option:t.optionGroup,index:o.getOptionIndex(r,l)},()=>[c(`span`,P({class:e.cx(`optionGroupLabel`)},{ref_for:!0},e.ptm(`optionGroupLabel`)),m(o.getOptionGroupLabel(t.optionGroup)),17)])],16,he)):E((N(),s(`li`,P({key:1,id:e.$id+`_`+o.getOptionIndex(r,l),class:e.cx(`option`,{option:t,focusedOption:o.getOptionIndex(r,l)}),style:{height:f?f+`px`:void 0},role:`option`,"aria-label":o.getOptionLabel(t),"aria-selected":o.isSelected(t),"aria-disabled":o.isOptionDisabled(t),"aria-setsize":o.ariaSetSize,"aria-posinset":o.getAriaPosInset(o.getOptionIndex(r,l)),onMousedown:e=>o.onOptionSelect(e,t),onMousemove:e=>o.onOptionMouseMove(e,o.getOptionIndex(r,l)),onClick:n[8]||=p(()=>{},[`stop`]),"data-p-selected":!e.checkmark&&o.isSelected(t),"data-p-focused":a.focusedOptionIndex===o.getOptionIndex(r,l),"data-p-disabled":o.isOptionDisabled(t)},{ref_for:!0},o.getPTItemOptions(t,l,r,`option`)),[e.checkmark?(N(),s(h,{key:0},[o.isSelected(t)?(N(),_(g,P({key:0,class:e.cx(`optionCheckIcon`)},{ref_for:!0},e.ptm(`optionCheckIcon`)),null,16,[`class`])):(N(),_(v,P({key:1,class:e.cx(`optionBlankIcon`)},{ref_for:!0},e.ptm(`optionBlankIcon`)),null,16,[`class`]))],64)):y(``,!0),k(e.$slots,`option`,{option:t,selected:o.isSelected(t),index:o.getOptionIndex(r,l)},()=>[c(`span`,P({class:e.cx(`optionLabel`)},{ref_for:!0},e.ptm(`optionLabel`)),m(o.getOptionLabel(t)),17)])],16,ge)),[[x]])],64))),128)),a.filterValue&&(!i||i&&i.length===0)?(N(),s(`li`,P({key:0,class:e.cx(`emptyMessage`),role:`option`},e.ptm(`emptyMessage`),{"data-p-hidden-accessible":!0}),[k(e.$slots,`emptyfilter`,{},()=>[d(m(o.emptyFilterMessageText),1)])],16)):!e.options||e.options&&e.options.length===0?(N(),s(`li`,P({key:1,class:e.cx(`emptyMessage`),role:`option`},e.ptm(`emptyMessage`),{"data-p-hidden-accessible":!0}),[k(e.$slots,`empty`,{},()=>[d(m(o.emptyMessageText),1)])],16)):y(``,!0)],16,me)]),_:2},[e.$slots.loader?{name:`loader`,fn:z(({options:t})=>[k(e.$slots,`loader`,{options:t})]),key:`0`}:void 0]),1040,[`items`,`style`,`disabled`,`pt`])],16),k(e.$slots,`footer`,{value:e.d_value,options:o.visibleOptions}),!e.options||e.options&&e.options.length===0?(N(),s(`span`,P({key:1,role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenEmptyMessage`),{"data-p-hidden-accessible":!0}),m(o.emptyMessageText),17)):y(``,!0),c(`span`,P({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenSelectedMessage`),{"data-p-hidden-accessible":!0}),m(o.selectedMessageText),17),c(`span`,P({ref:`lastHiddenFocusableElementOnOverlay`,role:`presentation`,"aria-hidden":`true`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:n[9]||=(...e)=>o.onLastHiddenFocus&&o.onLastHiddenFocus(...e)},e.ptm(`hiddenLastFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16)],16,pe)):y(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])],16,de)}var $=ee(ue,[[`render`,_e]]);export{le as n,Z as r,$ as t};