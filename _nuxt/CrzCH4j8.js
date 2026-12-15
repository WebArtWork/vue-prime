//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Bt as r,Dt as i,Gn as a,Hn as o,Ht as s,Jn as c,Kn as l,Mr as u,Nr as d,Rn as f,St as p,Un as m,Wn as h,Wt as g,X as _,Xt as v,Yn as y,_ as b,a as x,br as S,c as C,cn as w,dr as T,fn as E,fr as D,hr as O,jn as k,lr as A,m as j,mt as M,nr as N,pr as P,sn as ee,tt as te,un as F,yr as I}from"#entry";import{t as L}from"./zMEd-X4m.js";import{t as R}from"./BIC9gvSc.js";import{t as z}from"./rKjem17g.js";import{t as B}from"./5zATjEy1.js";import{t as V}from"./CedwN2Mo.js";import{t as H}from"./Ew4VkwgB.js";import{t as U}from"./C8I1R7C6.js";import{t as W}from"./Ci09MI1_.js";import{t as G}from"./D-dYuZcs.js";var K=n.extend({name:`autocomplete`,style:`
    .p-autocomplete {
        display: inline-flex;
    }

    .p-autocomplete-loader {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        inset-inline-end: dt('autocomplete.padding.x');
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-loader {
        inset-inline-end: calc(dt('autocomplete.dropdown.width') + dt('autocomplete.padding.x'));
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-input {
        flex: 1 1 auto;
        width: 1%;
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-input,
    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-input-multiple {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .p-autocomplete-dropdown {
        cursor: pointer;
        display: inline-flex;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        width: dt('autocomplete.dropdown.width');
        border-start-end-radius: dt('autocomplete.dropdown.border.radius');
        border-end-end-radius: dt('autocomplete.dropdown.border.radius');
        background: dt('autocomplete.dropdown.background');
        border: 1px solid dt('autocomplete.dropdown.border.color');
        border-inline-start: 0 none;
        color: dt('autocomplete.dropdown.color');
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration'),
            outline-color dt('autocomplete.transition.duration'),
            box-shadow dt('autocomplete.transition.duration');
        outline-color: transparent;
    }

    .p-autocomplete-dropdown:not(:disabled):hover {
        background: dt('autocomplete.dropdown.hover.background');
        border-color: dt('autocomplete.dropdown.hover.border.color');
        color: dt('autocomplete.dropdown.hover.color');
    }

    .p-autocomplete-dropdown:not(:disabled):active {
        background: dt('autocomplete.dropdown.active.background');
        border-color: dt('autocomplete.dropdown.active.border.color');
        color: dt('autocomplete.dropdown.active.color');
    }

    .p-autocomplete-dropdown:focus-visible {
        box-shadow: dt('autocomplete.dropdown.focus.ring.shadow');
        outline: dt('autocomplete.dropdown.focus.ring.width') dt('autocomplete.dropdown.focus.ring.style') dt('autocomplete.dropdown.focus.ring.color');
        outline-offset: dt('autocomplete.dropdown.focus.ring.offset');
    }

    .p-autocomplete-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('autocomplete.overlay.background');
        color: dt('autocomplete.overlay.color');
        border: 1px solid dt('autocomplete.overlay.border.color');
        border-radius: dt('autocomplete.overlay.border.radius');
        box-shadow: dt('autocomplete.overlay.shadow');
        min-width: 100%;
    }

    .p-autocomplete-list-container {
        overflow: auto;
    }

    .p-autocomplete-list {
        margin: 0;
        list-style-type: none;
        display: flex;
        flex-direction: column;
        gap: dt('autocomplete.list.gap');
        padding: dt('autocomplete.list.padding');
    }

    .p-autocomplete-option {
        cursor: pointer;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('autocomplete.option.padding');
        border: 0 none;
        color: dt('autocomplete.option.color');
        background: transparent;
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration');
        border-radius: dt('autocomplete.option.border.radius');
    }

    .p-autocomplete-option:not(.p-autocomplete-option-selected):not(.p-disabled).p-focus {
        background: dt('autocomplete.option.focus.background');
        color: dt('autocomplete.option.focus.color');
    }

    .p-autocomplete-option:not(.p-autocomplete-option-selected):not(.p-disabled):hover {
        background: dt('autocomplete.option.focus.background');
        color: dt('autocomplete.option.focus.color');
    }

    .p-autocomplete-option-selected {
        background: dt('autocomplete.option.selected.background');
        color: dt('autocomplete.option.selected.color');
    }

    .p-autocomplete-option-selected.p-focus {
        background: dt('autocomplete.option.selected.focus.background');
        color: dt('autocomplete.option.selected.focus.color');
    }

    .p-autocomplete-option-group {
        margin: 0;
        padding: dt('autocomplete.option.group.padding');
        color: dt('autocomplete.option.group.color');
        background: dt('autocomplete.option.group.background');
        font-weight: dt('autocomplete.option.group.font.weight');
    }

    .p-autocomplete-input-multiple {
        margin: 0;
        list-style-type: none;
        cursor: text;
        overflow: hidden;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        padding: calc(dt('autocomplete.padding.y') / 2) dt('autocomplete.padding.x');
        gap: calc(dt('autocomplete.padding.y') / 2);
        color: dt('autocomplete.color');
        background: dt('autocomplete.background');
        border: 1px solid dt('autocomplete.border.color');
        border-radius: dt('autocomplete.border.radius');
        width: 100%;
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration'),
            outline-color dt('autocomplete.transition.duration'),
            box-shadow dt('autocomplete.transition.duration');
        outline-color: transparent;
        box-shadow: dt('autocomplete.shadow');
    }

    .p-autocomplete-input-multiple.p-disabled {
        opacity: 1;
        background: dt('autocomplete.disabled.background');
        color: dt('autocomplete.disabled.color');
    }

    .p-autocomplete-input-multiple:not(.p-disabled):hover {
        border-color: dt('autocomplete.hover.border.color');
    }

    .p-autocomplete.p-focus .p-autocomplete-input-multiple:not(.p-disabled) {
        border-color: dt('autocomplete.focus.border.color');
        box-shadow: dt('autocomplete.focus.ring.shadow');
        outline: dt('autocomplete.focus.ring.width') dt('autocomplete.focus.ring.style') dt('autocomplete.focus.ring.color');
        outline-offset: dt('autocomplete.focus.ring.offset');
    }

    .p-autocomplete.p-invalid .p-autocomplete-input-multiple {
        border-color: dt('autocomplete.invalid.border.color');
    }

    .p-variant-filled.p-autocomplete-input-multiple {
        background: dt('autocomplete.filled.background');
    }

    .p-autocomplete-input-multiple.p-variant-filled:not(.p-disabled):hover {
        background: dt('autocomplete.filled.hover.background');
    }

    .p-autocomplete.p-focus .p-autocomplete-input-multiple.p-variant-filled:not(.p-disabled) {
        background: dt('autocomplete.filled.focus.background');
    }

    .p-autocomplete-chip.p-chip {
        padding-block-start: calc(dt('autocomplete.padding.y') / 2);
        padding-block-end: calc(dt('autocomplete.padding.y') / 2);
        border-radius: dt('autocomplete.chip.border.radius');
    }

    .p-autocomplete-input-multiple:has(.p-autocomplete-chip) {
        padding-inline-start: calc(dt('autocomplete.padding.y') / 2);
        padding-inline-end: calc(dt('autocomplete.padding.y') / 2);
    }

    .p-autocomplete-chip-item.p-focus .p-autocomplete-chip {
        background: dt('autocomplete.chip.focus.background');
        color: dt('autocomplete.chip.focus.color');
    }

    .p-autocomplete-input-chip {
        flex: 1 1 auto;
        display: inline-flex;
        padding-block-start: calc(dt('autocomplete.padding.y') / 2);
        padding-block-end: calc(dt('autocomplete.padding.y') / 2);
    }

    .p-autocomplete-input-chip input {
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

    .p-autocomplete-input-chip input::placeholder {
        color: dt('autocomplete.placeholder.color');
    }

    .p-autocomplete.p-invalid .p-autocomplete-input-chip input::placeholder {
        color: dt('autocomplete.invalid.placeholder.color');
    }

    .p-autocomplete-empty-message {
        padding: dt('autocomplete.empty.message.padding');
    }

    .p-autocomplete-fluid {
        display: flex;
    }

    .p-autocomplete-fluid:has(.p-autocomplete-dropdown) .p-autocomplete-input {
        width: 1%;
    }

    .p-autocomplete:has(.p-inputtext-sm) .p-autocomplete-dropdown {
        width: dt('autocomplete.dropdown.sm.width');
    }

    .p-autocomplete:has(.p-inputtext-sm) .p-autocomplete-dropdown .p-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .p-autocomplete:has(.p-inputtext-lg) .p-autocomplete-dropdown {
        width: dt('autocomplete.dropdown.lg.width');
    }

    .p-autocomplete:has(.p-inputtext-lg) .p-autocomplete-dropdown .p-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .p-autocomplete-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        color: dt('form.field.icon.color');
        inset-inline-end: dt('autocomplete.padding.x');
    }

    .p-autocomplete:has(.p-autocomplete-dropdown) .p-autocomplete-clear-icon {
        inset-inline-end: calc(dt('autocomplete.padding.x') + dt('autocomplete.dropdown.width'));
    }

    .p-autocomplete:has(.p-autocomplete-clear-icon) .p-autocomplete-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputgroup .p-autocomplete-dropdown {
        border-radius: 0;
    }

    .p-inputgroup > .p-autocomplete:last-child:has(.p-autocomplete-dropdown) > .p-autocomplete-input {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .p-inputgroup > .p-autocomplete:last-child .p-autocomplete-dropdown {
        border-start-end-radius: dt('autocomplete.dropdown.border.radius');
        border-end-end-radius: dt('autocomplete.dropdown.border.radius');
    }
`,classes:{root:({instance:e})=>[`p-autocomplete p-component p-inputwrapper`,{"p-invalid":e.$invalid,"p-focus":e.focused,"p-inputwrapper-filled":e.$filled||E(e.inputValue),"p-inputwrapper-focus":e.focused,"p-autocomplete-open":e.overlayVisible,"p-autocomplete-fluid":e.$fluid,"p-autocomplete-clearable":e.isClearIconVisible}],pcInputText:`p-autocomplete-input`,inputMultiple:({instance:e,props:t})=>[`p-autocomplete-input-multiple`,{"p-variant-filled":e.$variant===`filled`,"p-disabled":t.disabled}],clearIcon:`p-autocomplete-clear-icon`,chipItem:({instance:e,i:t})=>[`p-autocomplete-chip-item`,{"p-focus":e.focusedMultipleOptionIndex===t}],pcChip:`p-autocomplete-chip`,chipIcon:`p-autocomplete-chip-icon`,inputChip:`p-autocomplete-input-chip`,loader:`p-autocomplete-loader`,dropdown:`p-autocomplete-dropdown`,overlay:`p-autocomplete-overlay p-component`,listContainer:`p-autocomplete-list-container`,list:`p-autocomplete-list`,optionGroup:`p-autocomplete-option-group`,option:({instance:e,option:t,i:n,getItemOptions:r})=>[`p-autocomplete-option`,{"p-autocomplete-option-selected":e.isSelected(t),"p-focus":e.focusedOptionIndex===e.getOptionIndex(n,r),"p-disabled":e.isOptionDisabled(t)}],emptyMessage:`p-autocomplete-empty-message`},inlineStyles:{root:{position:`relative`}}}),q={name:`BaseAutoComplete`,extends:G,props:{suggestions:{type:Array,default:null},optionLabel:null,optionDisabled:null,optionGroupLabel:null,optionGroupChildren:null,scrollHeight:{type:String,default:`14rem`},dropdown:{type:Boolean,default:!1},dropdownMode:{type:String,default:`blank`},multiple:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},placeholder:{type:String,default:null},dataKey:{type:String,default:null},minLength:{type:Number,default:1},delay:{type:Number,default:300},appendTo:{type:[String,Object],default:`body`},forceSelection:{type:Boolean,default:!1},completeOnFocus:{type:Boolean,default:!1},showClear:{type:Boolean,default:!1},inputId:{type:String,default:null},inputStyle:{type:Object,default:null},inputClass:{type:[String,Object],default:null},panelStyle:{type:Object,default:null},panelClass:{type:[String,Object],default:null},overlayStyle:{type:Object,default:null},overlayClass:{type:[String,Object],default:null},dropdownIcon:{type:String,default:null},dropdownClass:{type:[String,Object],default:null},loader:{type:String,default:null},loadingIcon:{type:String,default:null},removeTokenIcon:{type:String,default:null},chipIcon:{type:String,default:null},virtualScrollerOptions:{type:Object,default:null},autoOptionFocus:{type:Boolean,default:!1},selectOnFocus:{type:Boolean,default:!1},focusOnHover:{type:Boolean,default:!0},searchLocale:{type:String,default:void 0},searchMessage:{type:String,default:null},selectionMessage:{type:String,default:null},emptySelectionMessage:{type:String,default:null},emptySearchMessage:{type:String,default:null},showEmptyMessage:{type:Boolean,default:!0},tabindex:{type:Number,default:0},typeahead:{type:Boolean,default:!0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:K,provide(){return{$pcAutoComplete:this,$parentInstance:this}}},J=e({default:()=>$}),Y={name:`AutoComplete`,extends:q,inheritAttrs:!1,emits:[`change`,`focus`,`blur`,`item-select`,`item-unselect`,`option-select`,`option-unselect`,`dropdown-click`,`clear`,`complete`,`before-show`,`before-hide`,`show`,`hide`],inject:{$pcFluid:{default:null}},outsideClickListener:null,resizeListener:null,scrollHandler:null,overlay:null,virtualScroller:null,searchTimeout:null,dirty:!1,startRangeIndex:-1,data(){return{clicked:!1,focused:!1,focusedOptionIndex:-1,focusedMultipleOptionIndex:-1,overlayVisible:!1,searching:!1}},watch:{suggestions(){this.searching&&(this.show(),this.focusedOptionIndex=this.overlayVisible&&this.autoOptionFocus?this.findFirstFocusedOptionIndex():-1,this.searching=!1,!this.showEmptyMessage&&this.visibleOptions.length===0&&this.hide()),this.autoUpdateModel()}},mounted(){this.autoUpdateModel()},updated(){this.overlayVisible&&this.alignOverlay()},beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.overlay&&=(L.clear(this.overlay),null)},methods:{getOptionIndex(e,t){return this.virtualScrollerDisabled?e:t&&t(e).index},getOptionLabel(e){return this.optionLabel?F(e,this.optionLabel):e},getOptionValue(e){return e},getOptionRenderKey(e,t){return(this.dataKey?F(e,this.dataKey):this.getOptionLabel(e))+`_`+t},getPTOptions(e,t,n,r){return this.ptm(r,{context:{option:e,index:n,selected:this.isSelected(e),focused:this.focusedOptionIndex===this.getOptionIndex(n,t),disabled:this.isOptionDisabled(e)}})},isOptionDisabled(e){return this.optionDisabled?F(e,this.optionDisabled):!1},isOptionGroup(e){return this.optionGroupLabel&&e.optionGroup&&e.group},getOptionGroupLabel(e){return F(e,this.optionGroupLabel)},getOptionGroupChildren(e){return F(e,this.optionGroupChildren)},getAriaPosInset(e){return(this.optionGroupLabel?e-this.visibleOptions.slice(0,e).filter(e=>this.isOptionGroup(e)).length:e)+1},show(e){this.$emit(`before-show`),this.dirty=!0,this.overlayVisible=!0,this.focusedOptionIndex=this.focusedOptionIndex===-1?this.autoOptionFocus?this.findFirstFocusedOptionIndex():-1:this.focusedOptionIndex,e&&i(this.multiple?this.$refs.focusInput:this.$refs.focusInput.$el)},hide(e){let t=()=>{this.$emit(`before-hide`),this.dirty=e,this.overlayVisible=!1,this.clicked=!1,this.focusedOptionIndex=-1,e&&i(this.multiple?this.$refs.focusInput:this.$refs.focusInput?.$el)};setTimeout(()=>{t()},0)},onFocus(e){this.disabled||(!this.dirty&&this.completeOnFocus&&this.search(e,e.target.value,`focus`),this.dirty=!0,this.focused=!0,this.overlayVisible&&(this.focusedOptionIndex=this.focusedOptionIndex===-1?this.overlayVisible&&this.autoOptionFocus?this.findFirstFocusedOptionIndex():-1:this.focusedOptionIndex,this.scrollInView(this.focusedOptionIndex)),this.$emit(`focus`,e))},onBlur(e){this.dirty=!1,this.focused=!1,this.focusedOptionIndex=-1,this.$emit(`blur`,e),this.formField.onBlur?.()},onKeyDown(e){if(this.disabled)e.preventDefault();else{switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`PageDown`:this.onPageDownKey(e);break;case`PageUp`:this.onPageUpKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`ShiftLeft`:case`ShiftRight`:this.onShiftKey(e);break;case`Backspace`:this.onBackspaceKey(e)}this.clicked=!1}},onInput(e){if(this.typeahead){this.searchTimeout&&clearTimeout(this.searchTimeout);let t=e.target.value;this.multiple||this.updateModel(e,t),t.length===0?(this.searching=!1,this.hide(),this.$emit(`clear`)):t.length>=this.minLength?(this.focusedOptionIndex=-1,this.searchTimeout=setTimeout(()=>{this.search(e,t,`input`)},this.delay)):(this.searching=!1,this.hide())}},onChange(e){if(this.forceSelection){let t=!1;if(this.visibleOptions&&!this.multiple){let n=this.multiple?this.$refs.focusInput.value:this.$refs.focusInput?.$el?.value,r=this.visibleOptions.find(e=>this.isOptionMatched(e,n||``));r!==void 0&&(t=!0,!this.isSelected(r)&&this.onOptionSelect(e,r))}if(!t){if(this.multiple)this.$refs.focusInput.value=``;else{let e=this.$refs.focusInput?.$el;e&&(e.value=``)}this.$emit(`clear`),!this.multiple&&this.updateModel(e,null)}}},onMultipleContainerFocus(){this.disabled||(this.focused=!0)},onMultipleContainerBlur(){this.focusedMultipleOptionIndex=-1,this.focused=!1},onMultipleContainerKeyDown(e){if(this.disabled)e.preventDefault();else switch(e.code){case`ArrowLeft`:this.onArrowLeftKeyOnMultiple(e);break;case`ArrowRight`:this.onArrowRightKeyOnMultiple(e);break;case`Backspace`:this.onBackspaceKeyOnMultiple(e)}},onContainerClick(e){this.clicked=!0,this.disabled||this.searching||this.loading||this.isDropdownClicked(e)||this.overlay&&this.overlay.contains(e.target)||i(this.multiple?this.$refs.focusInput:this.$refs.focusInput.$el)},onDropdownClick(e){let t;if(this.overlayVisible)this.hide(!0);else{let n=this.multiple?this.$refs.focusInput:this.$refs.focusInput.$el;i(n),t=n.value,this.dropdownMode===`blank`?this.search(e,``,`dropdown`):this.dropdownMode===`current`&&this.search(e,t,`dropdown`)}this.$emit(`dropdown-click`,{originalEvent:e,query:t})},onOptionSelect(e,t,n=!0){let r=this.getOptionValue(t);this.multiple?(this.$refs.focusInput.value=``,this.isSelected(t)||this.updateModel(e,[...this.d_value||[],r])):this.updateModel(e,r),this.$emit(`item-select`,{originalEvent:e,value:t}),this.$emit(`option-select`,{originalEvent:e,value:t}),n&&this.hide(!0)},onOptionMouseMove(e,t){this.focusOnHover&&this.changeFocusedOptionIndex(e,t)},onOptionSelectRange(e,t=-1,n=-1){if(t===-1&&(t=this.findNearestSelectedOptionIndex(n,!0)),n===-1&&(n=this.findNearestSelectedOptionIndex(t)),t!==-1&&n!==-1){let r=Math.min(t,n),i=Math.max(t,n),a=this.visibleOptions.slice(r,i+1).filter(e=>this.isValidOption(e)).filter(e=>!this.isSelected(e)).map(e=>this.getOptionValue(e));this.updateModel(e,[...this.d_value||[],...a])}},onClearClick(e){this.updateModel(e,null),this.$emit(`clear`)},onOverlayClick(e){H.emit(`overlay-click`,{originalEvent:e,target:this.$el})},onOverlayKeyDown(e){e.code===`Escape`&&this.onEscapeKey(e)},onArrowDownKey(e){if(!this.overlayVisible)return;let t=this.focusedOptionIndex===-1?this.clicked?this.findFirstOptionIndex():this.findFirstFocusedOptionIndex():this.findNextOptionIndex(this.focusedOptionIndex);this.multiple&&e.shiftKey&&this.onOptionSelectRange(e,this.startRangeIndex,t),this.changeFocusedOptionIndex(e,t),e.preventDefault()},onArrowUpKey(e){if(this.overlayVisible){if(e.altKey)this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide(),e.preventDefault();else{let t=this.focusedOptionIndex===-1?this.clicked?this.findLastOptionIndex():this.findLastFocusedOptionIndex():this.findPrevOptionIndex(this.focusedOptionIndex);this.multiple&&e.shiftKey&&this.onOptionSelectRange(e,t,this.startRangeIndex),this.changeFocusedOptionIndex(e,t),e.preventDefault()}}},onArrowLeftKey(e){let t=e.currentTarget;this.focusedOptionIndex=-1,this.multiple&&(w(t.value)&&this.$filled?(i(this.$refs.multiContainer),this.focusedMultipleOptionIndex=this.d_value.length):e.stopPropagation())},onArrowRightKey(e){this.focusedOptionIndex=-1,this.multiple&&e.stopPropagation()},onHomeKey(e){let{currentTarget:t}=e,n=t.value.length,r=e.metaKey||e.ctrlKey,i=this.findFirstOptionIndex();this.multiple&&e.shiftKey&&r&&this.onOptionSelectRange(e,i,this.startRangeIndex),t.setSelectionRange(0,e.shiftKey?n:0),this.focusedOptionIndex=-1,e.preventDefault()},onEndKey(e){let{currentTarget:t}=e,n=t.value.length,r=e.metaKey||e.ctrlKey,i=this.findLastOptionIndex();this.multiple&&e.shiftKey&&r&&this.onOptionSelectRange(e,this.startRangeIndex,i),t.setSelectionRange(e.shiftKey?0:n,n),this.focusedOptionIndex=-1,e.preventDefault()},onPageUpKey(e){this.scrollInView(0),e.preventDefault()},onPageDownKey(e){this.scrollInView(this.visibleOptions.length-1),e.preventDefault()},onEnterKey(e){this.typeahead?this.overlayVisible?(this.focusedOptionIndex!==-1&&(this.multiple&&e.shiftKey?this.onOptionSelectRange(e,this.focusedOptionIndex):this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),e.preventDefault()),this.hide()):(this.focusedOptionIndex=-1,this.onArrowDownKey(e)):this.multiple&&(e.target.value.trim()&&(this.updateModel(e,[...this.d_value||[],e.target.value.trim()]),this.$refs.focusInput.value=``),e.preventDefault())},onSpaceKey(e){!this.autoOptionFocus&&this.focusedOptionIndex!==-1&&this.onEnterKey(e)},onEscapeKey(e){this.overlayVisible&&this.hide(!0),e.preventDefault()},onTabKey(e){this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide()},onShiftKey(){this.startRangeIndex=this.focusedOptionIndex},onBackspaceKey(e){if(this.multiple){if(E(this.d_value)&&!this.$refs.focusInput.value){let t=this.d_value[this.d_value.length-1],n=this.d_value.slice(0,-1);this.writeValue(n,e),this.$emit(`item-unselect`,{originalEvent:e,value:t}),this.$emit(`option-unselect`,{originalEvent:e,value:t})}e.stopPropagation()}},onArrowLeftKeyOnMultiple(){this.focusedMultipleOptionIndex=this.focusedMultipleOptionIndex<1?0:this.focusedMultipleOptionIndex-1},onArrowRightKeyOnMultiple(){this.focusedMultipleOptionIndex++,this.focusedMultipleOptionIndex>this.d_value.length-1&&(this.focusedMultipleOptionIndex=-1,i(this.$refs.focusInput))},onBackspaceKeyOnMultiple(e){this.focusedMultipleOptionIndex!==-1&&this.removeOption(e,this.focusedMultipleOptionIndex)},onOverlayEnter(e){L.set(`overlay`,e,this.$primevue.config.zIndex.overlay),M(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.$attrSelector&&e.setAttribute(this.$attrSelector,``)},onOverlayAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit(`show`)},onOverlayLeave(e){e.style.pointerEvents=`none`,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit(`hide`),this.overlay=null},onOverlayAfterLeave(e){L.clear(e)},alignOverlay(){let e=this.multiple?this.$refs.multiContainer:this.$refs.focusInput.$el;this.appendTo===`self`?te(this.overlay,e):(this.overlay.style.minWidth=r(e)+`px`,_(this.overlay,e))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{this.overlayVisible&&this.overlay&&this.isOutsideClicked(e)&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new j(this.$refs.container,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!p()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},isOutsideClicked(e){return!this.overlay.contains(e.target)&&!this.isInputClicked(e)&&!this.isDropdownClicked(e)},isInputClicked(e){return this.multiple?e.target===this.$refs.multiContainer||this.$refs.multiContainer.contains(e.target):e.target===this.$refs.focusInput.$el},isDropdownClicked(e){return this.$refs.dropdownButton?e.target===this.$refs.dropdownButton||this.$refs.dropdownButton.contains(e.target):!1},isOptionMatched(e,t){return this.isValidOption(e)&&this.getOptionLabel(e)?.toLocaleLowerCase(this.searchLocale)===t.toLocaleLowerCase(this.searchLocale)},isValidOption(e){return E(e)&&!(this.isOptionDisabled(e)||this.isOptionGroup(e))},isValidSelectedOption(e){return this.isValidOption(e)&&this.isSelected(e)},isEquals(e,t){return ee(e,t,this.equalityKey)},isSelected(e){let t=this.getOptionValue(e);return this.multiple?(this.d_value||[]).some(e=>this.isEquals(e,t)):this.isEquals(this.d_value,this.getOptionValue(e))},findFirstOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidOption(e))},findLastOptionIndex(){return v(this.visibleOptions,e=>this.isValidOption(e))},findNextOptionIndex(e){let t=e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(e=>this.isValidOption(e)):-1;return t>-1?t+e+1:e},findPrevOptionIndex(e){let t=e>0?v(this.visibleOptions.slice(0,e),e=>this.isValidOption(e)):-1;return t>-1?t:e},findSelectedOptionIndex(){return this.$filled?this.visibleOptions.findIndex(e=>this.isValidSelectedOption(e)):-1},findFirstFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e},findLastFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e},search(e,t,n){t!=null&&(n!==`input`||t.trim().length!==0)&&(this.searching=!0,this.$emit(`complete`,{originalEvent:e,query:t}))},removeOption(e,t){let n=this.d_value[t],r=this.d_value.filter((e,n)=>n!==t).map(e=>this.getOptionValue(e));this.updateModel(e,r),this.$emit(`item-unselect`,{originalEvent:e,value:n}),this.$emit(`option-unselect`,{originalEvent:e,value:n}),this.dirty=!0,i(this.multiple?this.$refs.focusInput:this.$refs.focusInput.$el)},changeFocusedOptionIndex(e,t){this.focusedOptionIndex!==t&&(this.focusedOptionIndex=t,this.scrollInView(),this.selectOnFocus&&this.onOptionSelect(e,this.visibleOptions[t],!1))},scrollInView(e=-1){this.$nextTick(()=>{let t=e===-1?this.focusedOptionId:`${this.$id}_${e}`,n=s(this.list,`li[id="${t}"]`);n?n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`}):this.virtualScrollerDisabled||this.virtualScroller&&this.virtualScroller.scrollToIndex(e===-1?this.focusedOptionIndex:e)})},autoUpdateModel(){this.selectOnFocus&&this.autoOptionFocus&&!this.$filled&&(this.focusedOptionIndex=this.findFirstFocusedOptionIndex(),this.onOptionSelect(null,this.visibleOptions[this.focusedOptionIndex],!1))},updateModel(e,t){this.writeValue(t,e),this.$emit(`change`,{originalEvent:e,value:t})},flatOptions(e){return(e||[]).reduce((e,t,n)=>{e.push({optionGroup:t,group:!0,index:n});let r=this.getOptionGroupChildren(t);return r&&r.forEach(t=>e.push(t)),e},[])},overlayRef(e){this.overlay=e},listRef(e,t){this.list=e,t&&t(e)},virtualScrollerRef(e){this.virtualScroller=e},findNextSelectedOptionIndex(e){let t=this.$filled&&e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(e=>this.isValidSelectedOption(e)):-1;return t>-1?t+e+1:-1},findPrevSelectedOptionIndex(e){let t=this.$filled&&e>0?v(this.visibleOptions.slice(0,e),e=>this.isValidSelectedOption(e)):-1;return t>-1?t:-1},findNearestSelectedOptionIndex(e,t=!1){let n=-1;return this.$filled&&(t?(n=this.findPrevSelectedOptionIndex(e),n=n===-1?this.findNextSelectedOptionIndex(e):n):(n=this.findNextSelectedOptionIndex(e),n=n===-1?this.findPrevSelectedOptionIndex(e):n)),n>-1?n:e}},computed:{visibleOptions(){return this.optionGroupLabel?this.flatOptions(this.suggestions):this.suggestions||[]},inputValue(){return this.$filled?typeof this.d_value==`object`?this.getOptionLabel(this.d_value)??this.d_value:this.d_value:``},hasSelectedOption(){return this.$filled},equalityKey(){return this.dataKey},searchResultMessageText(){return E(this.visibleOptions)&&this.overlayVisible?this.searchMessageText.replaceAll(`{0}`,this.visibleOptions.length):this.emptySearchMessageText},searchMessageText(){return this.searchMessage||this.$primevue.config.locale.searchMessage||``},emptySearchMessageText(){return this.emptySearchMessage||this.$primevue.config.locale.emptySearchMessage||``},selectionMessageText(){return this.selectionMessage||this.$primevue.config.locale.selectionMessage||``},emptySelectionMessageText(){return this.emptySelectionMessage||this.$primevue.config.locale.emptySelectionMessage||``},selectedMessageText(){return this.$filled?this.selectionMessageText.replaceAll(`{0}`,this.multiple?this.d_value.length:`1`):this.emptySelectionMessageText},listAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.listLabel:void 0},focusedOptionId(){return this.focusedOptionIndex===-1?null:`${this.$id}_${this.focusedOptionIndex}`},focusedMultipleOptionId(){return this.focusedMultipleOptionIndex===-1?null:`${this.$id}_multiple_option_${this.focusedMultipleOptionIndex}`},isClearIconVisible(){return this.showClear&&this.$filled&&!this.disabled&&!this.loading},ariaSetSize(){return this.visibleOptions.filter(e=>!this.isOptionGroup(e)).length},virtualScrollerDisabled(){return!this.virtualScrollerOptions},panelId(){return this.$id+`_panel`},containerDataP(){return g({fluid:this.$fluid})},overlayDataP(){return g({[`portal-`+this.appendTo]:`portal-`+this.appendTo})},inputMultipleDataP(){return g({invalid:this.$invalid,disabled:this.disabled,focus:this.focused,fluid:this.$fluid,filled:this.$variant===`filled`,empty:!this.$filled,[this.size]:this.size})}},components:{InputText:V,VirtualScroller:W,Portal:U,Chip:B,ChevronDownIcon:R,SpinnerIcon:x,TimesIcon:z},directives:{ripple:C}},X=[`data-p`],Z=[`aria-activedescendant`,`data-p-has-dropdown`,`data-p`],ne=[`id`,`aria-label`,`aria-setsize`,`aria-posinset`],re=[`id`,`placeholder`,`tabindex`,`disabled`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-invalid`],ie=[`data-p-has-dropdown`],ae=[`disabled`,`aria-expanded`,`aria-controls`],oe=[`id`,`data-p`],se=[`id`,`aria-label`],Q=[`id`],ce=[`id`,`aria-label`,`aria-selected`,`aria-disabled`,`aria-setsize`,`aria-posinset`,`onClick`,`onMousemove`,`data-p-selected`,`data-p-focused`,`data-p-disabled`];function le(e,n,r,i,s,p){let g=P(`TimesIcon`),_=P(`SpinnerIcon`),v=P(`Portal`),b=C;return A(),a(`div`,N({ref:`container`,class:e.cx(`root`),style:e.sx(`root`),onClick:n[11]||=(...e)=>p.onContainerClick&&p.onContainerClick(...e),"data-p":p.containerDataP},e.ptmi(`root`)),[e.multiple?h(``,!0):(A(),m(V,{key:0,ref:`focusInput`,id:e.inputId,type:`text`,name:e.$formName,class:t([e.cx(`pcInputText`),e.inputClass]),style:u(e.inputStyle),defaultValue:p.inputValue,placeholder:e.placeholder,tabindex:e.disabled?-1:e.tabindex,fluid:e.$fluid,disabled:e.disabled,size:e.size,invalid:e.invalid,variant:e.variant,autocomplete:`off`,role:`combobox`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`listbox`,"aria-autocomplete":`list`,"aria-expanded":s.overlayVisible,"aria-controls":s.overlayVisible?p.panelId:void 0,"aria-activedescendant":s.focused?p.focusedOptionId:void 0,onFocus:p.onFocus,onBlur:p.onBlur,onKeydown:p.onKeyDown,onInput:p.onInput,onChange:p.onChange,unstyled:e.unstyled,"data-p-has-dropdown":e.dropdown,pt:e.ptm(`pcInputText`)},null,8,[`id`,`name`,`class`,`style`,`defaultValue`,`placeholder`,`tabindex`,`fluid`,`disabled`,`size`,`invalid`,`variant`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`onFocus`,`onBlur`,`onKeydown`,`onInput`,`onChange`,`unstyled`,`data-p-has-dropdown`,`pt`])),p.isClearIconVisible?D(e.$slots,`clearicon`,{class:t(e.cx(`clearIcon`)),clearCallback:p.onClearClick},()=>[y(g,N({class:[e.cx(`clearIcon`)],onClick:p.onClearClick},e.ptm(`clearIcon`)),null,16,[`class`,`onClick`])],void 0,1):h(``,!0),e.multiple?(A(),a(`ul`,N({key:2,ref:`multiContainer`,class:e.cx(`inputMultiple`),tabindex:`-1`,role:`listbox`,"aria-orientation":`horizontal`,"aria-activedescendant":s.focused?p.focusedMultipleOptionId:void 0,onFocus:n[5]||=(...e)=>p.onMultipleContainerFocus&&p.onMultipleContainerFocus(...e),onBlur:n[6]||=(...e)=>p.onMultipleContainerBlur&&p.onMultipleContainerBlur(...e),onKeydown:n[7]||=(...e)=>p.onMultipleContainerKeyDown&&p.onMultipleContainerKeyDown(...e),"data-p-has-dropdown":e.dropdown,"data-p":p.inputMultipleDataP},e.ptm(`inputMultiple`)),[(A(!0),a(f,null,T(e.d_value,(n,r)=>(A(),a(`li`,N({key:`${r}_${p.getOptionLabel(n)}`,id:e.$id+`_multiple_option_`+r,class:e.cx(`chipItem`,{i:r}),role:`option`,"aria-label":p.getOptionLabel(n),"aria-selected":!0,"aria-setsize":e.d_value.length,"aria-posinset":r+1},{ref_for:!0},e.ptm(`chipItem`)),[D(e.$slots,`chip`,N({class:e.cx(`pcChip`),value:n,index:r,removeCallback:e=>p.removeOption(e,r)},{ref_for:!0},e.ptm(`pcChip`)),()=>[y(B,{class:t(e.cx(`pcChip`)),label:p.getOptionLabel(n),removeIcon:e.chipIcon||e.removeTokenIcon,removable:``,unstyled:e.unstyled,onRemove:e=>p.removeOption(e,r),"data-p-focused":s.focusedMultipleOptionIndex===r,pt:e.ptm(`pcChip`)},{removeicon:I(()=>[D(e.$slots,e.$slots.chipicon?`chipicon`:`removetokenicon`,{class:t(e.cx(`chipIcon`)),index:r,removeCallback:e=>p.removeOption(e,r)})]),_:2},1032,[`class`,`label`,`removeIcon`,`unstyled`,`onRemove`,`data-p-focused`,`pt`])])],16,ne))),128)),o(`li`,N({class:e.cx(`inputChip`),role:`option`},e.ptm(`inputChip`)),[o(`input`,N({ref:`focusInput`,id:e.inputId,type:`text`,style:e.inputStyle,class:e.inputClass,placeholder:e.placeholder,tabindex:e.disabled?-1:e.tabindex,disabled:e.disabled,autocomplete:`off`,role:`combobox`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`listbox`,"aria-autocomplete":`list`,"aria-expanded":s.overlayVisible,"aria-controls":e.$id+`_list`,"aria-activedescendant":s.focused?p.focusedOptionId:void 0,"aria-invalid":e.invalid||void 0,onFocus:n[0]||=(...e)=>p.onFocus&&p.onFocus(...e),onBlur:n[1]||=(...e)=>p.onBlur&&p.onBlur(...e),onKeydown:n[2]||=(...e)=>p.onKeyDown&&p.onKeyDown(...e),onInput:n[3]||=(...e)=>p.onInput&&p.onInput(...e),onChange:n[4]||=(...e)=>p.onChange&&p.onChange(...e)},e.ptm(`input`)),null,16,re)],16)],16,Z)):h(``,!0),s.searching||e.loading?D(e.$slots,e.$slots.loader?`loader`:`loadingicon`,{class:t(e.cx(`loader`))},()=>[e.loader||e.loadingIcon?(A(),a(`i`,N({key:0,class:[`pi-spin`,e.cx(`loader`),e.loader,e.loadingIcon],"aria-hidden":`true`,"data-p-has-dropdown":e.dropdown},e.ptm(`loader`)),null,16,ie)):e.loading?(A(),m(_,N({key:1,class:e.cx(`loader`),spin:``,"aria-hidden":`true`,"data-p-has-dropdown":e.dropdown},e.ptm(`loader`)),null,16,[`class`,`data-p-has-dropdown`])):h(``,!0)],void 0,3):h(``,!0),D(e.$slots,e.$slots.dropdown?`dropdown`:`dropdownbutton`,{toggleCallback:e=>p.onDropdownClick(e)},()=>[e.dropdown?(A(),a(`button`,N({key:0,ref:`dropdownButton`,type:`button`,class:[e.cx(`dropdown`),e.dropdownClass],disabled:e.disabled,"aria-haspopup":`listbox`,"aria-expanded":s.overlayVisible,"aria-controls":p.panelId,onClick:n[8]||=(...e)=>p.onDropdownClick&&p.onDropdownClick(...e)},e.ptm(`dropdown`)),[D(e.$slots,`dropdownicon`,{class:t(e.dropdownIcon)},()=>[(A(),m(O(e.dropdownIcon?`span`:`ChevronDownIcon`),N({class:e.dropdownIcon},e.ptm(`dropdownIcon`)),null,16,[`class`]))])],16,ae)):h(``,!0)]),e.typeahead?(A(),a(`span`,N({key:4,role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenSearchResult`),{"data-p-hidden-accessible":!0}),d(p.searchResultMessageText),17)):h(``,!0),y(v,{appendTo:e.appendTo},{default:I(()=>[y(k,N({name:`p-anchored-overlay`,onEnter:p.onOverlayEnter,onAfterEnter:p.onOverlayAfterEnter,onLeave:p.onOverlayLeave,onAfterLeave:p.onOverlayAfterLeave},e.ptm(`transition`)),{default:I(()=>[s.overlayVisible?(A(),a(`div`,N({key:0,ref:p.overlayRef,id:p.panelId,class:[e.cx(`overlay`),e.panelClass,e.overlayClass],style:{...e.panelStyle,...e.overlayStyle},onClick:n[9]||=(...e)=>p.onOverlayClick&&p.onOverlayClick(...e),onKeydown:n[10]||=(...e)=>p.onOverlayKeyDown&&p.onOverlayKeyDown(...e),"data-p":p.overlayDataP},e.ptm(`overlay`)),[D(e.$slots,`header`,{value:e.d_value,suggestions:p.visibleOptions}),o(`div`,N({class:e.cx(`listContainer`),style:{"max-height":p.virtualScrollerDisabled?e.scrollHeight:``}},e.ptm(`listContainer`)),[y(W,N({ref:p.virtualScrollerRef},e.virtualScrollerOptions,{style:{height:e.scrollHeight},items:p.visibleOptions,tabindex:-1,disabled:p.virtualScrollerDisabled,pt:e.ptm(`virtualScroller`)}),l({content:I(({styleClass:t,contentRef:n,items:r,getItemOptions:i,contentStyle:l,itemSize:u})=>[o(`ul`,N({ref:e=>p.listRef(e,n),id:e.$id+`_list`,class:[e.cx(`list`),t],style:l,role:`listbox`,"aria-label":p.listAriaLabel},e.ptm(`list`)),[(A(!0),a(f,null,T(r,(t,n)=>(A(),a(f,{key:p.getOptionRenderKey(t,p.getOptionIndex(n,i))},[p.isOptionGroup(t)?(A(),a(`li`,N({key:0,id:e.$id+`_`+p.getOptionIndex(n,i),style:{height:u?u+`px`:void 0},class:e.cx(`optionGroup`),role:`option`},{ref_for:!0},e.ptm(`optionGroup`)),[D(e.$slots,`optiongroup`,{option:t.optionGroup,index:p.getOptionIndex(n,i)},()=>[c(d(p.getOptionGroupLabel(t.optionGroup)),1)])],16,Q)):S((A(),a(`li`,N({key:1,id:e.$id+`_`+p.getOptionIndex(n,i),style:{height:u?u+`px`:void 0},class:e.cx(`option`,{option:t,i:n,getItemOptions:i}),role:`option`,"aria-label":p.getOptionLabel(t),"aria-selected":p.isSelected(t),"aria-disabled":p.isOptionDisabled(t),"aria-setsize":p.ariaSetSize,"aria-posinset":p.getAriaPosInset(p.getOptionIndex(n,i)),onClick:e=>p.onOptionSelect(e,t),onMousemove:e=>p.onOptionMouseMove(e,p.getOptionIndex(n,i)),"data-p-selected":p.isSelected(t),"data-p-focused":s.focusedOptionIndex===p.getOptionIndex(n,i),"data-p-disabled":p.isOptionDisabled(t)},{ref_for:!0},p.getPTOptions(t,i,n,`option`)),[D(e.$slots,`option`,{option:t,index:p.getOptionIndex(n,i)},()=>[c(d(p.getOptionLabel(t)),1)])],16,ce)),[[b]])],64))),128)),e.showEmptyMessage&&(!r||r&&r.length===0)?(A(),a(`li`,N({key:0,class:e.cx(`emptyMessage`),role:`option`},e.ptm(`emptyMessage`)),[D(e.$slots,`empty`,{},()=>[c(d(p.searchResultMessageText),1)])],16)):h(``,!0)],16,se)]),_:2},[e.$slots.loader?{name:`loader`,fn:I(({options:t})=>[D(e.$slots,`loader`,{options:t})]),key:`0`}:void 0]),1040,[`style`,`items`,`disabled`,`pt`])],16),D(e.$slots,`footer`,{value:e.d_value,suggestions:p.visibleOptions}),o(`span`,N({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenSelectedMessage`),{"data-p-hidden-accessible":!0}),d(p.selectedMessageText),17)],16,oe)):h(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])],16,X)}var $=b(Y,[[`render`,le]]);export{J as n,K as r,$ as t};