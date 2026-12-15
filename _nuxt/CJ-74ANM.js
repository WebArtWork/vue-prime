//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Bt as r,Dt as i,Et as a,Gn as o,Hn as s,Ht as c,Jn as l,Kn as u,Nr as d,Rn as f,St as p,Un as m,Vt as h,Wn as g,Wt as _,X as v,Xt as y,Yn as b,Yt as ee,_ as x,a as S,br as te,c as C,cn as w,dr as T,fn as E,fr as D,hr as O,jn as ne,jr as k,lr as A,m as j,mt as M,nr as N,ot as P,pr as F,sn as I,tt as re,un as L,yr as R}from"#entry";import{t as z}from"./zMEd-X4m.js";import{t as B}from"./Cw3r4-tG.js";import{t as V}from"./Cua2wPMf.js";import{t as H}from"./BIC9gvSc.js";import{t as U}from"./C4jo01SK.js";import{t as W}from"./rKjem17g.js";import{t as G}from"./C9K21Teq.js";import{t as K}from"./5zATjEy1.js";import{t as q}from"./DNhZyKK3.js";import{t as J}from"./CXb2Ka0N.js";import{t as Y}from"./CedwN2Mo.js";import{t as ie}from"./Ew4VkwgB.js";import{t as ae}from"./C8I1R7C6.js";import{t as X}from"./Ci09MI1_.js";import{t as oe}from"./D-dYuZcs.js";var Z=n.extend({name:`multiselect`,style:`
    .p-multiselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('multiselect.background');
        border: 1px solid dt('multiselect.border.color');
        transition:
            background dt('multiselect.transition.duration'),
            color dt('multiselect.transition.duration'),
            border-color dt('multiselect.transition.duration'),
            outline-color dt('multiselect.transition.duration'),
            box-shadow dt('multiselect.transition.duration');
        border-radius: dt('multiselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('multiselect.shadow');
    }

    .p-multiselect:not(.p-disabled):hover {
        border-color: dt('multiselect.hover.border.color');
    }

    .p-multiselect:not(.p-disabled).p-focus {
        border-color: dt('multiselect.focus.border.color');
        box-shadow: dt('multiselect.focus.ring.shadow');
        outline: dt('multiselect.focus.ring.width') dt('multiselect.focus.ring.style') dt('multiselect.focus.ring.color');
        outline-offset: dt('multiselect.focus.ring.offset');
    }

    .p-multiselect.p-variant-filled {
        background: dt('multiselect.filled.background');
    }

    .p-multiselect.p-variant-filled:not(.p-disabled):hover {
        background: dt('multiselect.filled.hover.background');
    }

    .p-multiselect.p-variant-filled.p-focus {
        background: dt('multiselect.filled.focus.background');
    }

    .p-multiselect.p-invalid {
        border-color: dt('multiselect.invalid.border.color');
    }

    .p-multiselect.p-disabled {
        opacity: 1;
        background: dt('multiselect.disabled.background');
    }

    .p-multiselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('multiselect.dropdown.color');
        width: dt('multiselect.dropdown.width');
        border-start-end-radius: dt('multiselect.border.radius');
        border-end-end-radius: dt('multiselect.border.radius');
    }

    .p-multiselect-clear-icon {
        align-self: center;
        color: dt('multiselect.clear.icon.color');
        inset-inline-end: dt('multiselect.dropdown.width');
    }

    .p-multiselect-label-container {
        overflow: hidden;
        flex: 1 1 auto;
        cursor: pointer;
    }

    .p-multiselect-label {
        white-space: nowrap;
        cursor: pointer;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: dt('multiselect.padding.y') dt('multiselect.padding.x');
        color: dt('multiselect.color');
    }

    .p-multiselect-display-chip .p-multiselect-label {
        display: flex;
        align-items: center;
        gap: calc(dt('multiselect.padding.y') / 2);
    }

    .p-multiselect-label.p-placeholder {
        color: dt('multiselect.placeholder.color');
    }

    .p-multiselect.p-invalid .p-multiselect-label.p-placeholder {
        color: dt('multiselect.invalid.placeholder.color');
    }

    .p-multiselect.p-disabled .p-multiselect-label {
        color: dt('multiselect.disabled.color');
    }

    .p-multiselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .p-multiselect-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('multiselect.overlay.background');
        color: dt('multiselect.overlay.color');
        border: 1px solid dt('multiselect.overlay.border.color');
        border-radius: dt('multiselect.overlay.border.radius');
        box-shadow: dt('multiselect.overlay.shadow');
        min-width: 100%;
    }

    .p-multiselect-header {
        display: flex;
        align-items: center;
        padding: dt('multiselect.list.header.padding');
    }

    .p-multiselect-header .p-checkbox {
        margin-inline-end: dt('multiselect.option.gap');
    }

    .p-multiselect-filter-container {
        flex: 1 1 auto;
    }

    .p-multiselect-filter {
        width: 100%;
    }

    .p-multiselect-list-container {
        overflow: auto;
    }

    .p-multiselect-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('multiselect.list.padding');
        display: flex;
        flex-direction: column;
        gap: dt('multiselect.list.gap');
    }

    .p-multiselect-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        gap: dt('multiselect.option.gap');
        padding: dt('multiselect.option.padding');
        border: 0 none;
        color: dt('multiselect.option.color');
        background: transparent;
        transition:
            background dt('multiselect.transition.duration'),
            color dt('multiselect.transition.duration'),
            border-color dt('multiselect.transition.duration'),
            box-shadow dt('multiselect.transition.duration'),
            outline-color dt('multiselect.transition.duration');
        border-radius: dt('multiselect.option.border.radius');
    }

    .p-multiselect-option:not(.p-multiselect-option-selected):not(.p-disabled).p-focus {
        background: dt('multiselect.option.focus.background');
        color: dt('multiselect.option.focus.color');
    }

    .p-multiselect-option:not(.p-multiselect-option-selected):not(.p-disabled):hover {
        background: dt('multiselect.option.focus.background');
        color: dt('multiselect.option.focus.color');
    }

    .p-multiselect-option.p-multiselect-option-selected {
        background: dt('multiselect.option.selected.background');
        color: dt('multiselect.option.selected.color');
    }

    .p-multiselect-option.p-multiselect-option-selected.p-focus {
        background: dt('multiselect.option.selected.focus.background');
        color: dt('multiselect.option.selected.focus.color');
    }

    .p-multiselect-option-group {
        cursor: auto;
        margin: 0;
        padding: dt('multiselect.option.group.padding');
        background: dt('multiselect.option.group.background');
        color: dt('multiselect.option.group.color');
        font-weight: dt('multiselect.option.group.font.weight');
    }

    .p-multiselect-empty-message {
        padding: dt('multiselect.empty.message.padding');
    }

    .p-multiselect-label .p-chip {
        padding-block-start: calc(dt('multiselect.padding.y') / 2);
        padding-block-end: calc(dt('multiselect.padding.y') / 2);
        border-radius: dt('multiselect.chip.border.radius');
    }

    .p-multiselect-label:has(.p-chip) {
        padding: calc(dt('multiselect.padding.y') / 2) calc(dt('multiselect.padding.x') / 2);
    }

    .p-multiselect-fluid {
        display: flex;
        width: 100%;
    }

    .p-multiselect-sm .p-multiselect-label {
        font-size: dt('multiselect.sm.font.size');
        padding-block: dt('multiselect.sm.padding.y');
        padding-inline: dt('multiselect.sm.padding.x');
    }

    .p-multiselect-sm .p-multiselect-dropdown .p-icon {
        font-size: dt('multiselect.sm.font.size');
        width: dt('multiselect.sm.font.size');
        height: dt('multiselect.sm.font.size');
    }

    .p-multiselect-lg .p-multiselect-label {
        font-size: dt('multiselect.lg.font.size');
        padding-block: dt('multiselect.lg.padding.y');
        padding-inline: dt('multiselect.lg.padding.x');
    }

    .p-multiselect-lg .p-multiselect-dropdown .p-icon {
        font-size: dt('multiselect.lg.font.size');
        width: dt('multiselect.lg.font.size');
        height: dt('multiselect.lg.font.size');
    }

    .p-floatlabel-in .p-multiselect-filter {
        padding-block-start: dt('multiselect.padding.y');
        padding-block-end: dt('multiselect.padding.y');
    }
`,classes:{root:({instance:e,props:t})=>[`p-multiselect p-component p-inputwrapper`,{"p-multiselect-display-chip":t.display===`chip`,"p-disabled":t.disabled,"p-invalid":e.$invalid,"p-variant-filled":e.$variant===`filled`,"p-focus":e.focused,"p-inputwrapper-filled":e.$filled,"p-inputwrapper-focus":e.focused||e.overlayVisible,"p-multiselect-open":e.overlayVisible,"p-multiselect-fluid":e.$fluid,"p-multiselect-sm p-inputfield-sm":t.size===`small`,"p-multiselect-lg p-inputfield-lg":t.size===`large`}],labelContainer:`p-multiselect-label-container`,label:({instance:e,props:t})=>[`p-multiselect-label`,{"p-placeholder":e.label===t.placeholder,"p-multiselect-label-empty":!t.placeholder&&!e.$filled}],clearIcon:`p-multiselect-clear-icon`,chipItem:`p-multiselect-chip-item`,pcChip:`p-multiselect-chip`,chipIcon:`p-multiselect-chip-icon`,dropdown:`p-multiselect-dropdown`,loadingIcon:`p-multiselect-loading-icon`,dropdownIcon:`p-multiselect-dropdown-icon`,overlay:`p-multiselect-overlay p-component`,header:`p-multiselect-header`,pcFilterContainer:`p-multiselect-filter-container`,pcFilter:`p-multiselect-filter`,listContainer:`p-multiselect-list-container`,list:`p-multiselect-list`,optionGroup:`p-multiselect-option-group`,option:({instance:e,option:t,index:n,getItemOptions:r,props:i})=>[`p-multiselect-option`,{"p-multiselect-option-selected":e.isSelected(t)&&i.highlightOnSelect,"p-focus":e.focusedOptionIndex===e.getOptionIndex(n,r),"p-disabled":e.isOptionDisabled(t)}],emptyMessage:`p-multiselect-empty-message`},inlineStyles:{root:({props:e})=>({position:e.appendTo===`self`?`relative`:void 0})}}),se={name:`BaseMultiSelect`,extends:oe,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,optionGroupLabel:null,optionGroupChildren:null,scrollHeight:{type:String,default:`14rem`},placeholder:String,inputId:{type:String,default:null},panelClass:{type:String,default:null},panelStyle:{type:null,default:null},overlayClass:{type:String,default:null},overlayStyle:{type:null,default:null},dataKey:null,showClear:{type:Boolean,default:!1},clearIcon:{type:String,default:void 0},resetFilterOnClear:{type:Boolean,default:!1},filter:Boolean,filterPlaceholder:String,filterLocale:String,filterMatchMode:{type:String,default:`contains`},filterFields:{type:Array,default:null},appendTo:{type:[String,Object],default:`body`},display:{type:String,default:`comma`},selectedItemsLabel:{type:String,default:null},maxSelectedLabels:{type:Number,default:null},selectionLimit:{type:Number,default:null},showToggleAll:{type:Boolean,default:!0},loading:{type:Boolean,default:!1},checkboxIcon:{type:String,default:void 0},dropdownIcon:{type:String,default:void 0},filterIcon:{type:String,default:void 0},loadingIcon:{type:String,default:void 0},removeTokenIcon:{type:String,default:void 0},chipIcon:{type:String,default:void 0},selectAll:{type:Boolean,default:null},resetFilterOnHide:{type:Boolean,default:!1},virtualScrollerOptions:{type:Object,default:null},autoOptionFocus:{type:Boolean,default:!1},autoFilterFocus:{type:Boolean,default:!1},focusOnHover:{type:Boolean,default:!0},highlightOnSelect:{type:Boolean,default:!1},filterMessage:{type:String,default:null},selectionMessage:{type:String,default:null},emptySelectionMessage:{type:String,default:null},emptyFilterMessage:{type:String,default:null},emptyMessage:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabel:{type:String,default:null},ariaLabelledby:{type:String,default:null}},style:Z,provide(){return{$pcMultiSelect:this,$parentInstance:this}}},ce=e({default:()=>$}),le={name:`MultiSelect`,extends:se,inheritAttrs:!1,emits:[`change`,`focus`,`blur`,`before-show`,`before-hide`,`show`,`hide`,`filter`,`selectall-change`],inject:{$pcFluid:{default:null}},outsideClickListener:null,scrollHandler:null,resizeListener:null,overlay:null,list:null,virtualScroller:null,startRangeIndex:-1,searchTimeout:null,searchValue:``,selectOnFocus:!1,data(){return{clicked:!1,focused:!1,focusedOptionIndex:-1,filterValue:null,overlayVisible:!1}},watch:{options(){this.autoUpdateModel()}},mounted(){this.autoUpdateModel()},beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.overlay&&=(z.clear(this.overlay),null)},methods:{getOptionIndex(e,t){return this.virtualScrollerDisabled?e:t&&t(e).index},getOptionLabel(e){return this.optionLabel?L(e,this.optionLabel):e},getOptionValue(e){return this.optionValue?L(e,this.optionValue):e},getOptionRenderKey(e,t){return this.dataKey?L(e,this.dataKey):this.getOptionLabel(e)+`_${t}`},getHeaderCheckboxPTOptions(e){return this.ptm(e,{context:{selected:this.allSelected}})},getCheckboxPTOptions(e,t,n,r){return this.ptm(r,{context:{selected:this.isSelected(e),focused:this.focusedOptionIndex===this.getOptionIndex(n,t),disabled:this.isOptionDisabled(e)}})},isOptionDisabled(e){return this.maxSelectionLimitReached&&!this.isSelected(e)?!0:this.optionDisabled?L(e,this.optionDisabled):!1},isOptionGroup(e){return!!(this.optionGroupLabel&&e.optionGroup&&e.group)},getOptionGroupLabel(e){return L(e,this.optionGroupLabel)},getOptionGroupChildren(e){return L(e,this.optionGroupChildren)},getAriaPosInset(e){return(this.optionGroupLabel?e-this.visibleOptions.slice(0,e).filter(e=>this.isOptionGroup(e)).length:e)+1},show(e){this.$emit(`before-show`),this.overlayVisible=!0,this.focusedOptionIndex=this.focusedOptionIndex===-1?this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.findSelectedOptionIndex():this.focusedOptionIndex,e&&i(this.$refs.focusInput)},hide(e){let t=()=>{this.$emit(`before-hide`),this.overlayVisible=!1,this.clicked=!1,this.focusedOptionIndex=-1,this.searchValue=``,this.resetFilterOnHide&&(this.filterValue=null),e&&i(this.$refs.focusInput)};setTimeout(()=>{t()},0)},onFocus(e){this.disabled||(this.focused=!0,this.overlayVisible&&(this.focusedOptionIndex=this.focusedOptionIndex===-1?this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.findSelectedOptionIndex():this.focusedOptionIndex,!this.autoFilterFocus&&this.scrollInView(this.focusedOptionIndex)),this.$emit(`focus`,e))},onBlur(e){this.clicked=!1,this.focused=!1,this.focusedOptionIndex=-1,this.searchValue=``,this.$emit(`blur`,e),this.formField.onBlur?.()},onKeyDown(e){if(this.disabled){e.preventDefault();return}let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`PageDown`:this.onPageDownKey(e);break;case`PageUp`:this.onPageUpKey(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`ShiftLeft`:case`ShiftRight`:this.onShiftKey(e);break;default:if(e.code===`KeyA`&&t){let t=this.visibleOptions.filter(e=>this.isValidOption(e)).map(e=>this.getOptionValue(e));this.updateModel(e,t),e.preventDefault();break}!t&&ee(e.key)&&(!this.overlayVisible&&this.show(),this.searchOptions(e),e.preventDefault())}this.clicked=!1},onContainerClick(e){this.disabled||this.loading||e.target.tagName===`INPUT`||e.target.getAttribute(`data-pc-section`)===`clearicon`||e.target.closest(`[data-pc-section="clearicon"]`)||(this.overlay&&this.overlay.contains(e.target)||(this.overlayVisible?this.hide(!0):this.show(!0)),this.clicked=!0)},onClearClick(e){this.updateModel(e,[]),this.resetFilterOnClear&&(this.filterValue=null)},onFirstHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?h(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;i(t)},onLastHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?P(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;i(t)},onOptionSelect(e,t,n=-1,r=!1){if(this.disabled||this.isOptionDisabled(t))return;let a=this.isSelected(t),o=null;o=a?this.d_value.filter(e=>!I(e,this.getOptionValue(t),this.equalityKey)):[...this.d_value||[],this.getOptionValue(t)],this.updateModel(e,o),n!==-1&&(this.focusedOptionIndex=n),r&&i(this.$refs.focusInput)},onOptionMouseMove(e,t){this.focusOnHover&&this.changeFocusedOptionIndex(e,t)},onOptionSelectRange(e,t=-1,n=-1){if(t===-1&&(t=this.findNearestSelectedOptionIndex(n,!0)),n===-1&&(n=this.findNearestSelectedOptionIndex(t)),t!==-1&&n!==-1){let r=Math.min(t,n),i=Math.max(t,n),a=this.visibleOptions.slice(r,i+1).filter(e=>this.isValidOption(e)).map(e=>this.getOptionValue(e));this.updateModel(e,a)}},onFilterChange(e){let t=e.target.value;this.filterValue=t,this.focusedOptionIndex=-1,this.$emit(`filter`,{originalEvent:e,value:t}),!this.virtualScrollerDisabled&&this.virtualScroller.scrollToIndex(0)},onFilterKeyDown(e){switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e,!0);break;case`ArrowLeft`:case`ArrowRight`:this.onArrowLeftKey(e,!0);break;case`Home`:this.onHomeKey(e,!0);break;case`End`:this.onEndKey(e,!0);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e,!0)}},onFilterBlur(){this.focusedOptionIndex=-1},onFilterUpdated(){this.overlayVisible&&this.alignOverlay()},onOverlayClick(e){ie.emit(`overlay-click`,{originalEvent:e,target:this.$el})},onOverlayKeyDown(e){e.code===`Escape`&&this.onEscapeKey(e)},onArrowDownKey(e){if(!this.overlayVisible)this.show();else{let t=this.focusedOptionIndex===-1?this.clicked?this.findFirstOptionIndex():this.findFirstFocusedOptionIndex():this.findNextOptionIndex(this.focusedOptionIndex);e.shiftKey&&this.onOptionSelectRange(e,this.startRangeIndex,t),this.changeFocusedOptionIndex(e,t)}e.preventDefault()},onArrowUpKey(e,t=!1){if(e.altKey&&!t)this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide(),e.preventDefault();else{let t=this.focusedOptionIndex===-1?this.clicked?this.findLastOptionIndex():this.findLastFocusedOptionIndex():this.findPrevOptionIndex(this.focusedOptionIndex);e.shiftKey&&this.onOptionSelectRange(e,t,this.startRangeIndex),this.changeFocusedOptionIndex(e,t),!this.overlayVisible&&this.show(),e.preventDefault()}},onArrowLeftKey(e,t=!1){t&&(this.focusedOptionIndex=-1)},onHomeKey(e,t=!1){if(t){let t=e.currentTarget;e.shiftKey?t.setSelectionRange(0,e.target.selectionStart):(t.setSelectionRange(0,0),this.focusedOptionIndex=-1)}else{let t=e.metaKey||e.ctrlKey,n=this.findFirstOptionIndex();e.shiftKey&&t&&this.onOptionSelectRange(e,n,this.startRangeIndex),this.changeFocusedOptionIndex(e,n),!this.overlayVisible&&this.show()}e.preventDefault()},onEndKey(e,t=!1){if(t){let t=e.currentTarget;if(e.shiftKey)t.setSelectionRange(e.target.selectionStart,t.value.length);else{let e=t.value.length;t.setSelectionRange(e,e),this.focusedOptionIndex=-1}}else{let t=e.metaKey||e.ctrlKey,n=this.findLastOptionIndex();e.shiftKey&&t&&this.onOptionSelectRange(e,this.startRangeIndex,n),this.changeFocusedOptionIndex(e,n),!this.overlayVisible&&this.show()}e.preventDefault()},onPageUpKey(e){this.scrollInView(0),e.preventDefault()},onPageDownKey(e){this.scrollInView(this.visibleOptions.length-1),e.preventDefault()},onEnterKey(e){this.overlayVisible?this.focusedOptionIndex!==-1&&(e.shiftKey?this.onOptionSelectRange(e,this.focusedOptionIndex):this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex])):(this.focusedOptionIndex=-1,this.onArrowDownKey(e)),e.preventDefault()},onEscapeKey(e){this.overlayVisible&&(this.hide(!0),e.stopPropagation()),e.preventDefault()},onTabKey(e,t=!1){t||(this.overlayVisible&&this.hasFocusableElements()?(i(e.shiftKey?this.$refs.lastHiddenFocusableElementOnOverlay:this.$refs.firstHiddenFocusableElementOnOverlay),e.preventDefault()):(this.focusedOptionIndex!==-1&&this.onOptionSelect(e,this.visibleOptions[this.focusedOptionIndex]),this.overlayVisible&&this.hide(this.filter)))},onShiftKey(){this.startRangeIndex=this.focusedOptionIndex},onOverlayEnter(e){z.set(`overlay`,e,this.$primevue.config.zIndex.overlay),M(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.scrollInView(),this.autoFilterFocus&&i(this.$refs.filterInput.$el),this.autoUpdateModel(),this.$attrSelector&&e.setAttribute(this.$attrSelector,``)},onOverlayAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit(`show`)},onOverlayLeave(e){e.style.pointerEvents=`none`,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit(`hide`),this.overlay=null},onOverlayAfterLeave(e){z.clear(e)},alignOverlay(){this.appendTo===`self`?re(this.overlay,this.$el):(this.overlay.style.minWidth=r(this.$el)+`px`,v(this.overlay,this.$el))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{this.overlayVisible&&this.isOutsideClicked(e)&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new j(this.$refs.container,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!p()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},isOutsideClicked(e){return!(this.$el.isSameNode(e.target)||this.$el.contains(e.target)||this.overlay&&this.overlay.contains(e.target))},getLabelByValue(e){let t=(this.optionGroupLabel?this.flatOptions(this.options):this.options||[]).find(t=>!this.isOptionGroup(t)&&I(this.getOptionValue(t),e,this.equalityKey));return this.getOptionLabel(t)},getSelectedItemsLabel(){let e=/{(.*?)}/,t=this.selectedItemsLabel||this.$primevue.config.locale.selectionMessage;return e.test(t)?t.replace(t.match(e)[0],this.d_value.length+``):t},onToggleAll(e){if(this.selectAll!==null)this.$emit(`selectall-change`,{originalEvent:e,checked:!this.allSelected});else{let t=this.allSelected?[]:this.visibleOptions.filter(e=>this.isValidOption(e)).map(e=>this.getOptionValue(e));this.updateModel(e,t)}},removeOption(e,t){e.stopPropagation();let n=this.d_value.filter(e=>!I(e,t,this.equalityKey));this.updateModel(e,n)},clearFilter(){this.filterValue=null},hasFocusableElements(){return a(this.overlay,`:not([data-p-hidden-focusable="true"])`).length>0},isOptionMatched(e){return this.isValidOption(e)&&typeof this.getOptionLabel(e)==`string`&&this.getOptionLabel(e)?.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale))},isValidOption(e){return E(e)&&!(this.isOptionDisabled(e)||this.isOptionGroup(e))},isValidSelectedOption(e){return this.isValidOption(e)&&this.isSelected(e)},isEquals(e,t){return I(e,t,this.equalityKey)},isSelected(e){let t=this.getOptionValue(e);return(this.d_value||[]).some(e=>this.isEquals(e,t))},findFirstOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidOption(e))},findLastOptionIndex(){return y(this.visibleOptions,e=>this.isValidOption(e))},findNextOptionIndex(e){let t=e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(e=>this.isValidOption(e)):-1;return t>-1?t+e+1:e},findPrevOptionIndex(e){let t=e>0?y(this.visibleOptions.slice(0,e),e=>this.isValidOption(e)):-1;return t>-1?t:e},findSelectedOptionIndex(){if(this.$filled)for(let e=this.d_value.length-1;e>=0;e--){let t=this.d_value[e],n=this.visibleOptions.findIndex(e=>this.isValidSelectedOption(e)&&this.isEquals(t,this.getOptionValue(e)));if(n>-1)return n}return-1},findFirstSelectedOptionIndex(){return this.$filled?this.visibleOptions.findIndex(e=>this.isValidSelectedOption(e)):-1},findLastSelectedOptionIndex(){return this.$filled?y(this.visibleOptions,e=>this.isValidSelectedOption(e)):-1},findNextSelectedOptionIndex(e){let t=this.$filled&&e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(e=>this.isValidSelectedOption(e)):-1;return t>-1?t+e+1:-1},findPrevSelectedOptionIndex(e){let t=this.$filled&&e>0?y(this.visibleOptions.slice(0,e),e=>this.isValidSelectedOption(e)):-1;return t>-1?t:-1},findNearestSelectedOptionIndex(e,t=!1){let n=-1;return this.$filled&&(t?(n=this.findPrevSelectedOptionIndex(e),n=n===-1?this.findNextSelectedOptionIndex(e):n):(n=this.findNextSelectedOptionIndex(e),n=n===-1?this.findPrevSelectedOptionIndex(e):n)),n>-1?n:e},findFirstFocusedOptionIndex(){let e=this.findFirstSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e},findLastFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e},searchOptions(e){this.searchValue=(this.searchValue||``)+e.key;let t=-1;E(this.searchValue)&&(this.focusedOptionIndex===-1?t=this.visibleOptions.findIndex(e=>this.isOptionMatched(e)):(t=this.visibleOptions.slice(this.focusedOptionIndex).findIndex(e=>this.isOptionMatched(e)),t=t===-1?this.visibleOptions.slice(0,this.focusedOptionIndex).findIndex(e=>this.isOptionMatched(e)):t+this.focusedOptionIndex),t===-1&&this.focusedOptionIndex===-1&&(t=this.findFirstFocusedOptionIndex()),t!==-1&&this.changeFocusedOptionIndex(e,t)),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500)},changeFocusedOptionIndex(e,t){this.focusedOptionIndex!==t&&(this.focusedOptionIndex=t,this.scrollInView(),this.selectOnFocus&&this.onOptionSelect(e,this.visibleOptions[t]))},scrollInView(e=-1){this.$nextTick(()=>{let t=e===-1?this.focusedOptionId:`${this.$id}_${e}`,n=c(this.list,`li[id="${t}"]`);n?n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`}):this.virtualScrollerDisabled||this.virtualScroller&&this.virtualScroller.scrollToIndex(e===-1?this.focusedOptionIndex:e)})},autoUpdateModel(){if(this.autoOptionFocus&&(this.focusedOptionIndex=this.findFirstFocusedOptionIndex()),this.selectOnFocus&&this.autoOptionFocus&&!this.$filled){let e=this.getOptionValue(this.visibleOptions[this.focusedOptionIndex]);this.updateModel(null,[e])}},updateModel(e,t){this.writeValue(t,e),this.$emit(`change`,{originalEvent:e,value:t})},flatOptions(e){return(e||[]).reduce((e,t,n)=>{let r=this.getOptionGroupChildren(t);return r&&Array.isArray(r)?(e.push({optionGroup:t,group:!0,index:n}),r.forEach(t=>e.push(t))):e.push(t),e},[])},overlayRef(e){this.overlay=e},listRef(e,t){this.list=e,t&&t(e)},virtualScrollerRef(e){this.virtualScroller=e}},computed:{visibleOptions(){let e=this.optionGroupLabel?this.flatOptions(this.options):this.options||[];if(this.filterValue){let t=B.filter(e,this.searchFields,this.filterValue,this.filterMatchMode,this.filterLocale);if(this.optionGroupLabel){let e=this.options||[],n=[];return e.forEach(e=>{let r=this.getOptionGroupChildren(e).filter(e=>t.includes(e));r.length>0&&n.push({...e,[typeof this.optionGroupChildren==`string`?this.optionGroupChildren:`items`]:[...r]})}),this.flatOptions(n)}return t}return e},label(){let e;if(this.d_value&&this.d_value.length){if(this.loading&&(!this.options||this.options.length===0))e=this.placeholder;else if(E(this.maxSelectedLabels)&&this.d_value.length>this.maxSelectedLabels)return this.getSelectedItemsLabel();else{e=``;for(let t=0;t<this.d_value.length;t++)t!==0&&(e+=`, `),e+=this.getLabelByValue(this.d_value[t])}}else e=this.placeholder;return e},chipSelectedItems(){return E(this.maxSelectedLabels)&&this.d_value&&this.d_value.length>this.maxSelectedLabels},allSelected(){return this.selectAll===null?E(this.visibleOptions)&&this.visibleOptions.every(e=>this.isOptionGroup(e)||this.isOptionDisabled(e)||this.isSelected(e)):this.selectAll},hasSelectedOption(){return this.$filled},equalityKey(){return this.optionValue?null:this.dataKey},searchFields(){return this.filterFields||[this.optionLabel]},maxSelectionLimitReached(){return this.selectionLimit&&this.d_value&&this.d_value.length===this.selectionLimit},filterResultMessageText(){return E(this.visibleOptions)?this.filterMessageText.replaceAll(`{0}`,this.visibleOptions.length):this.emptyFilterMessageText},filterMessageText(){return this.filterMessage||this.$primevue.config.locale.searchMessage||``},emptyFilterMessageText(){return this.emptyFilterMessage||this.$primevue.config.locale.emptySearchMessage||this.$primevue.config.locale.emptyFilterMessage||``},emptyMessageText(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage||``},selectionMessageText(){return this.selectionMessage||this.$primevue.config.locale.selectionMessage||``},emptySelectionMessageText(){return this.emptySelectionMessage||this.$primevue.config.locale.emptySelectionMessage||``},selectedMessageText(){return this.$filled?this.selectionMessageText.replaceAll(`{0}`,this.d_value.length):this.emptySelectionMessageText},focusedOptionId(){return this.focusedOptionIndex===-1?null:`${this.$id}_${this.focusedOptionIndex}`},ariaSetSize(){return this.visibleOptions.filter(e=>!this.isOptionGroup(e)).length},toggleAllAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria[this.allSelected?`selectAll`:`unselectAll`]:void 0},listAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.listLabel:void 0},virtualScrollerDisabled(){return!this.virtualScrollerOptions},hasFluid(){return w(this.fluid)?!!this.$pcFluid:this.fluid},isClearIconVisible(){return this.showClear&&this.d_value&&this.d_value.length&&this.d_value!=null&&E(this.options)&&!this.disabled&&!this.loading},containerDataP(){return _({invalid:this.$invalid,disabled:this.disabled,focus:this.focused,fluid:this.$fluid,filled:this.$variant===`filled`,[this.size]:this.size})},labelDataP(){return _({placeholder:this.label===this.placeholder,clearable:this.showClear,disabled:this.disabled,[this.size]:this.size,"has-chip":this.display===`chip`&&this.d_value&&this.d_value.length&&(!this.maxSelectedLabels||this.d_value.length<=this.maxSelectedLabels),empty:!this.placeholder&&!this.$filled})},dropdownIconDataP(){return _({[this.size]:this.size})},overlayDataP(){return _({[`portal-`+this.appendTo]:`portal-`+this.appendTo})}},directives:{ripple:C},components:{InputText:Y,Checkbox:G,VirtualScroller:X,Portal:ae,Chip:K,IconField:q,InputIcon:J,TimesIcon:W,SearchIcon:U,ChevronDownIcon:H,SpinnerIcon:S,CheckIcon:V}},ue=[`data-p`],Q=[`id`,`disabled`,`placeholder`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-invalid`],de=[`data-p`],fe={key:1},pe=[`data-p`],me=[`id`,`aria-label`],he=[`id`],ge=[`id`,`aria-label`,`aria-selected`,`aria-disabled`,`aria-setsize`,`aria-posinset`,`onClick`,`onMousemove`,`data-p-selected`,`data-p-focused`,`data-p-disabled`];function _e(e,n,r,i,a,c){let p=F(`SpinnerIcon`),h=F(`SearchIcon`),_=F(`Portal`),v=C;return A(),o(`div`,N({ref:`container`,class:e.cx(`root`),style:e.sx(`root`),onClick:n[7]||=(...e)=>c.onContainerClick&&c.onContainerClick(...e),"data-p":c.containerDataP},e.ptmi(`root`)),[s(`div`,N({class:`p-hidden-accessible`},e.ptm(`hiddenInputContainer`),{"data-p-hidden-accessible":!0}),[s(`input`,N({ref:`focusInput`,id:e.inputId,type:`text`,readonly:``,disabled:e.disabled,placeholder:e.placeholder,tabindex:e.disabled?-1:e.tabindex,role:`combobox`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`listbox`,"aria-expanded":a.overlayVisible,"aria-controls":a.overlayVisible?e.$id+`_list`:void 0,"aria-activedescendant":a.focused?c.focusedOptionId:void 0,"aria-invalid":e.invalid||void 0,onFocus:n[0]||=(...e)=>c.onFocus&&c.onFocus(...e),onBlur:n[1]||=(...e)=>c.onBlur&&c.onBlur(...e),onKeydown:n[2]||=(...e)=>c.onKeyDown&&c.onKeyDown(...e)},e.ptm(`hiddenInput`)),null,16,Q)],16),s(`div`,N({class:e.cx(`labelContainer`)},e.ptm(`labelContainer`)),[s(`div`,N({class:e.cx(`label`),"data-p":c.labelDataP},e.ptm(`label`)),[D(e.$slots,`value`,{value:e.d_value,placeholder:e.placeholder},()=>[e.display===`comma`?(A(),o(f,{key:0},[l(d(c.label||`empty`),1)],64)):e.display===`chip`?(A(),o(f,{key:1},[e.loading&&(!e.options||e.options.length===0)?(A(),o(f,{key:0},[l(d(e.placeholder||`empty`),1)],64)):c.chipSelectedItems?(A(),o(`span`,fe,d(c.label),1)):(A(!0),o(f,{key:2},T(e.d_value,(n,r)=>(A(),o(`span`,N({key:`chip-${c.getLabelByValue(n)}_${r}`,class:e.cx(`chipItem`)},{ref_for:!0},e.ptm(`chipItem`)),[D(e.$slots,`chip`,{value:n,removeCallback:e=>c.removeOption(e,n)},()=>[b(K,{class:t(e.cx(`pcChip`)),label:c.getLabelByValue(n),removeIcon:e.chipIcon||e.removeTokenIcon,removable:``,unstyled:e.unstyled,onRemove:e=>c.removeOption(e,n),pt:e.ptm(`pcChip`)},{removeicon:R(()=>[D(e.$slots,e.$slots.chipicon?`chipicon`:`removetokenicon`,{class:t(e.cx(`chipIcon`)),item:n,removeCallback:e=>c.removeOption(e,n)})]),_:2},1032,[`class`,`label`,`removeIcon`,`unstyled`,`onRemove`,`pt`])])],16))),128)),!e.d_value||e.d_value.length===0?(A(),o(f,{key:3},[l(d(e.placeholder||`empty`),1)],64)):g(``,!0)],64)):g(``,!0)])],16,de)],16),c.isClearIconVisible?D(e.$slots,`clearicon`,{class:t(e.cx(`clearIcon`)),clearCallback:c.onClearClick},()=>[(A(),m(O(e.clearIcon?`i`:`TimesIcon`),N({ref:`clearIcon`,class:[e.cx(`clearIcon`),e.clearIcon],onClick:c.onClearClick},e.ptm(`clearIcon`),{"data-pc-section":`clearicon`}),null,16,[`class`,`onClick`]))],void 0,0):g(``,!0),s(`div`,N({class:e.cx(`dropdown`)},e.ptm(`dropdown`)),[e.loading?D(e.$slots,`loadingicon`,{class:t(e.cx(`loadingIcon`))},()=>[e.loadingIcon?(A(),o(`span`,N({key:0,class:[e.cx(`loadingIcon`),`pi-spin`,e.loadingIcon],"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16)):(A(),m(p,N({key:1,class:e.cx(`loadingIcon`),spin:``,"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16,[`class`]))],void 0,0):D(e.$slots,`dropdownicon`,{class:t(e.cx(`dropdownIcon`))},()=>[(A(),m(O(e.dropdownIcon?`span`:`ChevronDownIcon`),N({class:[e.cx(`dropdownIcon`),e.dropdownIcon],"aria-hidden":`true`,"data-p":c.dropdownIconDataP},e.ptm(`dropdownIcon`)),null,16,[`class`,`data-p`]))],void 0,1)],16),b(_,{appendTo:e.appendTo},{default:R(()=>[b(ne,N({name:`p-anchored-overlay`,onEnter:c.onOverlayEnter,onAfterEnter:c.onOverlayAfterEnter,onLeave:c.onOverlayLeave,onAfterLeave:c.onOverlayAfterLeave},e.ptm(`transition`)),{default:R(()=>[a.overlayVisible?(A(),o(`div`,N({key:0,ref:c.overlayRef,style:[e.panelStyle,e.overlayStyle],class:[e.cx(`overlay`),e.panelClass,e.overlayClass],onClick:n[5]||=(...e)=>c.onOverlayClick&&c.onOverlayClick(...e),onKeydown:n[6]||=(...e)=>c.onOverlayKeyDown&&c.onOverlayKeyDown(...e),"data-p":c.overlayDataP},e.ptm(`overlay`)),[s(`span`,N({ref:`firstHiddenFocusableElementOnOverlay`,role:`presentation`,"aria-hidden":`true`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:n[3]||=(...e)=>c.onFirstHiddenFocus&&c.onFirstHiddenFocus(...e)},e.ptm(`hiddenFirstFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16),D(e.$slots,`header`,{value:e.d_value,options:c.visibleOptions}),e.showToggleAll&&e.selectionLimit==null||e.filter?(A(),o(`div`,N({key:0,class:e.cx(`header`)},e.ptm(`header`)),[e.showToggleAll&&e.selectionLimit==null?(A(),m(G,{key:0,modelValue:c.allSelected,binary:!0,disabled:e.disabled,variant:e.variant,"aria-label":c.toggleAllAriaLabel,onChange:c.onToggleAll,unstyled:e.unstyled,pt:c.getHeaderCheckboxPTOptions(`pcHeaderCheckbox`),formControl:{novalidate:!0}},{icon:R(n=>[e.$slots.headercheckboxicon?(A(),m(O(e.$slots.headercheckboxicon),{key:0,checked:n.checked,class:t(n.class)},null,8,[`checked`,`class`])):n.checked?(A(),m(O(e.checkboxIcon?`span`:`CheckIcon`),N({key:1,class:[n.class,{[e.checkboxIcon]:n.checked}]},c.getHeaderCheckboxPTOptions(`pcHeaderCheckbox.icon`)),null,16,[`class`])):g(``,!0)]),_:1},8,[`modelValue`,`disabled`,`variant`,`aria-label`,`onChange`,`unstyled`,`pt`])):g(``,!0),e.filter?(A(),m(q,{key:1,class:t(e.cx(`pcFilterContainer`)),unstyled:e.unstyled,pt:e.ptm(`pcFilterContainer`)},{default:R(()=>[b(Y,{ref:`filterInput`,value:a.filterValue,onVnodeMounted:c.onFilterUpdated,onVnodeUpdated:c.onFilterUpdated,class:t(e.cx(`pcFilter`)),placeholder:e.filterPlaceholder,disabled:e.disabled,variant:e.variant,unstyled:e.unstyled,role:`searchbox`,autocomplete:`off`,"aria-owns":e.$id+`_list`,"aria-activedescendant":c.focusedOptionId,onKeydown:c.onFilterKeyDown,onBlur:c.onFilterBlur,onInput:c.onFilterChange,pt:e.ptm(`pcFilter`),formControl:{novalidate:!0}},null,8,[`value`,`onVnodeMounted`,`onVnodeUpdated`,`class`,`placeholder`,`disabled`,`variant`,`unstyled`,`aria-owns`,`aria-activedescendant`,`onKeydown`,`onBlur`,`onInput`,`pt`]),b(J,{unstyled:e.unstyled,pt:e.ptm(`pcFilterIconContainer`)},{default:R(()=>[D(e.$slots,`filtericon`,{},()=>[e.filterIcon?(A(),o(`span`,N({key:0,class:e.filterIcon},e.ptm(`filterIcon`)),null,16)):(A(),m(h,k(N({key:1},e.ptm(`filterIcon`))),null,16))])]),_:3},8,[`unstyled`,`pt`])]),_:3},8,[`class`,`unstyled`,`pt`])):g(``,!0),e.filter?(A(),o(`span`,N({key:2,role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenFilterResult`),{"data-p-hidden-accessible":!0}),d(c.filterResultMessageText),17)):g(``,!0)],16)):g(``,!0),s(`div`,N({class:e.cx(`listContainer`),style:{"max-height":c.virtualScrollerDisabled?e.scrollHeight:``}},e.ptm(`listContainer`)),[b(X,N({ref:c.virtualScrollerRef},e.virtualScrollerOptions,{items:c.visibleOptions,style:{height:e.scrollHeight},tabindex:-1,disabled:c.virtualScrollerDisabled,pt:e.ptm(`virtualScroller`)}),u({content:R(({styleClass:n,contentRef:r,items:i,getItemOptions:u,contentStyle:p,itemSize:h})=>[s(`ul`,N({ref:e=>c.listRef(e,r),id:e.$id+`_list`,class:[e.cx(`list`),n],style:p,role:`listbox`,"aria-multiselectable":`true`,"aria-label":c.listAriaLabel},e.ptm(`list`)),[(A(!0),o(f,null,T(i,(n,r)=>(A(),o(f,{key:c.getOptionRenderKey(n,c.getOptionIndex(r,u))},[c.isOptionGroup(n)?(A(),o(`li`,N({key:0,id:e.$id+`_`+c.getOptionIndex(r,u),style:{height:h?h+`px`:void 0},class:e.cx(`optionGroup`),role:`option`},{ref_for:!0},e.ptm(`optionGroup`)),[D(e.$slots,`optiongroup`,{option:n.optionGroup,index:c.getOptionIndex(r,u)},()=>[l(d(c.getOptionGroupLabel(n.optionGroup)),1)])],16,he)):te((A(),o(`li`,N({key:1,id:e.$id+`_`+c.getOptionIndex(r,u),style:{height:h?h+`px`:void 0},class:e.cx(`option`,{option:n,index:r,getItemOptions:u}),role:`option`,"aria-label":c.getOptionLabel(n),"aria-selected":c.isSelected(n),"aria-disabled":c.isOptionDisabled(n),"aria-setsize":c.ariaSetSize,"aria-posinset":c.getAriaPosInset(c.getOptionIndex(r,u)),onClick:e=>c.onOptionSelect(e,n,c.getOptionIndex(r,u),!0),onMousemove:e=>c.onOptionMouseMove(e,c.getOptionIndex(r,u))},{ref_for:!0},c.getCheckboxPTOptions(n,u,r,`option`),{"data-p-selected":c.isSelected(n),"data-p-focused":a.focusedOptionIndex===c.getOptionIndex(r,u),"data-p-disabled":c.isOptionDisabled(n)}),[b(G,{defaultValue:c.isSelected(n),binary:!0,tabindex:-1,variant:e.variant,unstyled:e.unstyled,pt:c.getCheckboxPTOptions(n,u,r,`pcOptionCheckbox`),formControl:{novalidate:!0}},{icon:R(i=>[e.$slots.optioncheckboxicon||e.$slots.itemcheckboxicon?(A(),m(O(e.$slots.optioncheckboxicon||e.$slots.itemcheckboxicon),{key:0,checked:i.checked,class:t(i.class)},null,8,[`checked`,`class`])):i.checked?(A(),m(O(e.checkboxIcon?`span`:`CheckIcon`),N({key:1,class:[i.class,{[e.checkboxIcon]:i.checked}]},{ref_for:!0},c.getCheckboxPTOptions(n,u,r,`pcOptionCheckbox.icon`)),null,16,[`class`])):g(``,!0)]),_:2},1032,[`defaultValue`,`variant`,`unstyled`,`pt`]),D(e.$slots,`option`,{option:n,selected:c.isSelected(n),index:c.getOptionIndex(r,u)},()=>[s(`span`,N({ref_for:!0},e.ptm(`optionLabel`)),d(c.getOptionLabel(n)),17)])],16,ge)),[[v]])],64))),128)),a.filterValue&&(!i||i&&i.length===0)?(A(),o(`li`,N({key:0,class:e.cx(`emptyMessage`),role:`option`},e.ptm(`emptyMessage`)),[D(e.$slots,`emptyfilter`,{},()=>[l(d(c.emptyFilterMessageText),1)])],16)):!e.options||e.options&&e.options.length===0?(A(),o(`li`,N({key:1,class:e.cx(`emptyMessage`),role:`option`},e.ptm(`emptyMessage`)),[D(e.$slots,`empty`,{},()=>[l(d(c.emptyMessageText),1)])],16)):g(``,!0)],16,me)]),_:2},[e.$slots.loader?{name:`loader`,fn:R(({options:t})=>[D(e.$slots,`loader`,{options:t})]),key:`0`}:void 0]),1040,[`items`,`style`,`disabled`,`pt`])],16),D(e.$slots,`footer`,{value:e.d_value,options:c.visibleOptions}),!e.options||e.options&&e.options.length===0?(A(),o(`span`,N({key:1,role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenEmptyMessage`),{"data-p-hidden-accessible":!0}),d(c.emptyMessageText),17)):g(``,!0),s(`span`,N({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenSelectedMessage`),{"data-p-hidden-accessible":!0}),d(c.selectedMessageText),17),s(`span`,N({ref:`lastHiddenFocusableElementOnOverlay`,role:`presentation`,"aria-hidden":`true`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:n[4]||=(...e)=>c.onLastHiddenFocus&&c.onLastHiddenFocus(...e)},e.ptm(`hiddenLastFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16)],16,pe)):g(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])],16,ue)}var $=x(le,[[`render`,_e]]);export{ce as n,Z as r,$ as t};