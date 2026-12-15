//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Bt as r,Dt as i,Gn as a,Hn as o,Ht as s,Jn as c,Nr as l,Rn as u,St as d,Un as f,Wn as p,X as m,Xt as h,Yn as g,Yt as ee,_,a as v,br as y,c as b,cn as x,dr as S,fn as C,fr as w,hr as T,jn as E,lr as D,m as O,mt as k,nn as A,nr as j,pr as M,s as N,sn as P,tt as F,un as I,yr as L}from"#entry";import{t as R}from"./zMEd-X4m.js";import{t as z}from"./C9TngOAc.js";import{t as B}from"./BIC9gvSc.js";import{t as V}from"./rKjem17g.js";import{t as H}from"./Ew4VkwgB.js";import{t as U}from"./C8I1R7C6.js";import{t as W}from"./D-dYuZcs.js";var G=n.extend({name:`cascadeselect`,style:`
    .p-cascadeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('cascadeselect.background');
        border: 1px solid dt('cascadeselect.border.color');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration');
        border-radius: dt('cascadeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('cascadeselect.shadow');
    }

    .p-cascadeselect:not(.p-disabled):hover {
        border-color: dt('cascadeselect.hover.border.color');
    }

    .p-cascadeselect:not(.p-disabled).p-focus {
        border-color: dt('cascadeselect.focus.border.color');
        box-shadow: dt('cascadeselect.focus.ring.shadow');
        outline: dt('cascadeselect.focus.ring.width') dt('cascadeselect.focus.ring.style') dt('cascadeselect.focus.ring.color');
        outline-offset: dt('cascadeselect.focus.ring.offset');
    }

    .p-cascadeselect.p-variant-filled {
        background: dt('cascadeselect.filled.background');
    }

    .p-cascadeselect.p-variant-filled:not(.p-disabled):hover {
        background: dt('cascadeselect.filled.hover.background');
    }

    .p-cascadeselect.p-variant-filled.p-focus {
        background: dt('cascadeselect.filled.focus.background');
    }

    .p-cascadeselect.p-invalid {
        border-color: dt('cascadeselect.invalid.border.color');
    }

    .p-cascadeselect.p-disabled {
        opacity: 1;
        background: dt('cascadeselect.disabled.background');
    }

    .p-cascadeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('cascadeselect.dropdown.color');
        width: dt('cascadeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .p-cascadeselect-clear-icon {
        align-self: center;
        color: dt('cascadeselect.clear.icon.color');
        inset-inline-end: dt('cascadeselect.dropdown.width');
    }

    .p-cascadeselect-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        text-overflow: ellipsis;
        cursor: pointer;
        padding: dt('cascadeselect.padding.y') dt('cascadeselect.padding.x');
        background: transparent;
        border: 0 none;
        outline: 0 none;
    }

    .p-cascadeselect-label.p-placeholder {
        color: dt('cascadeselect.placeholder.color');
    }

    .p-cascadeselect.p-invalid .p-cascadeselect-label.p-placeholder {
        color: dt('cascadeselect.invalid.placeholder.color');
    }

    .p-cascadeselect.p-disabled .p-cascadeselect-label {
        color: dt('cascadeselect.disabled.color');
    }

    .p-cascadeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .p-cascadeselect-overlay {
        background: dt('cascadeselect.overlay.background');
        color: dt('cascadeselect.overlay.color');
        border: 1px solid dt('cascadeselect.overlay.border.color');
        border-radius: dt('cascadeselect.overlay.border.radius');
        box-shadow: dt('cascadeselect.overlay.shadow');
    }

    .p-cascadeselect .p-cascadeselect-overlay {
        min-width: 100%;
    }

    .p-cascadeselect-option-list {
        display: none;
        min-width: 100%;
        position: absolute;
        z-index: 1;
    }

    .p-cascadeselect-list {
        min-width: 100%;
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('cascadeselect.list.padding');
        display: flex;
        flex-direction: column;
        gap: dt('cascadeselect.list.gap');
    }

    .p-cascadeselect-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        border: 0 none;
        color: dt('cascadeselect.option.color');
        background: transparent;
        border-radius: dt('cascadeselect.option.border.radius');
    }

    .p-cascadeselect-option-active {
        overflow: visible;
    }

    .p-cascadeselect-option-active > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled).p-focus > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled):hover > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled).p-focus > .p-cascadeselect-option-content > .p-cascadeselect-group-icon-container > .p-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .p-cascadeselect-option:not(.p-cascadeselect-option-selected):not(.p-disabled):hover > .p-cascadeselect-option-content > .p-cascadeselect-group-icon-container > .p-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .p-cascadeselect-option-selected > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.background');
        color: dt('cascadeselect.option.selected.color');
    }

    .p-cascadeselect-option-selected.p-focus > .p-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.focus.background');
        color: dt('cascadeselect.option.selected.focus.color');
    }

    .p-cascadeselect-option-active > .p-cascadeselect-option-list {
        inset-inline-start: 100%;
        inset-block-start: 0;
    }

    .p-cascadeselect-option-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        overflow: hidden;
        position: relative;
        padding: dt('cascadeselect.option.padding');
        border-radius: dt('cascadeselect.option.border.radius');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration');
    }

    .p-cascadeselect-group-icon {
        font-size: dt('cascadeselect.option.icon.size');
        width: dt('cascadeselect.option.icon.size');
        height: dt('cascadeselect.option.icon.size');
        color: dt('cascadeselect.option.icon.color');
    }

    .p-cascadeselect-group-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-option-list {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-group-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .p-cascadeselect-mobile-active .p-cascadeselect-option-active > .p-cascadeselect-option-content .p-cascadeselect-group-icon {
        transform: rotate(-90deg);
    }

    .p-cascadeselect-sm .p-cascadeselect-label {
        font-size: dt('cascadeselect.sm.font.size');
        padding-block: dt('cascadeselect.sm.padding.y');
        padding-inline: dt('cascadeselect.sm.padding.x');
    }

    .p-cascadeselect-sm .p-cascadeselect-dropdown .p-icon {
        font-size: dt('cascadeselect.sm.font.size');
        width: dt('cascadeselect.sm.font.size');
        height: dt('cascadeselect.sm.font.size');
    }

    .p-cascadeselect-lg .p-cascadeselect-label {
        font-size: dt('cascadeselect.lg.font.size');
        padding-block: dt('cascadeselect.lg.padding.y');
        padding-inline: dt('cascadeselect.lg.padding.x');
    }

    .p-cascadeselect-lg .p-cascadeselect-dropdown .p-icon {
        font-size: dt('cascadeselect.lg.font.size');
        width: dt('cascadeselect.lg.font.size');
        height: dt('cascadeselect.lg.font.size');
    }

    .p-cascadeselect-fluid {
        display: flex;
    }

    .p-cascadeselect-fluid .p-cascadeselect-label {
        width: 1%;
    }

    .p-cascadeselect-fluid .p-cascadeselect-overlay .p-cascadeselect-overlay {
         min-width: 12.5rem;
    }
`,classes:{root:({instance:e,props:t})=>[`p-cascadeselect p-component p-inputwrapper`,{"p-cascadeselect-mobile":e.queryMatches,"p-disabled":t.disabled,"p-invalid":e.$invalid,"p-variant-filled":e.$variant===`filled`,"p-focus":e.focused,"p-inputwrapper-filled":e.$filled,"p-inputwrapper-focus":e.focused||e.overlayVisible,"p-cascadeselect-open":e.overlayVisible,"p-cascadeselect-fluid":e.$fluid,"p-cascadeselect-sm p-inputfield-sm":t.size===`small`,"p-cascadeselect-lg p-inputfield-lg":t.size===`large`}],label:({instance:e,props:t})=>[`p-cascadeselect-label`,{"p-placeholder":e.label===t.placeholder,"p-cascadeselect-label-empty":!e.$slots.value&&(e.label===`p-emptylabel`||e.label?.length===0)}],clearIcon:`p-cascadeselect-clear-icon`,dropdown:`p-cascadeselect-dropdown`,loadingIcon:`p-cascadeselect-loading-icon`,dropdownIcon:`p-cascadeselect-dropdown-icon`,overlay:({instance:e})=>[`p-cascadeselect-overlay p-component`,{"p-cascadeselect-mobile-active":e.queryMatches}],listContainer:`p-cascadeselect-list-container`,list:`p-cascadeselect-list`,option:({instance:e,processedOption:t})=>[`p-cascadeselect-option`,{"p-cascadeselect-option-active":e.isOptionActive(t),"p-cascadeselect-option-selected":e.isOptionSelected(t),"p-focus":e.isOptionFocused(t),"p-disabled":e.isOptionDisabled(t)}],optionContent:`p-cascadeselect-option-content`,optionText:`p-cascadeselect-option-text`,groupIconContainer:`p-cascadeselect-group-icon-container`,groupIcon:`p-cascadeselect-group-icon`,optionList:`p-cascadeselect-overlay p-cascadeselect-option-list`},inlineStyles:{root:({props:e})=>({position:e.appendTo===`self`?`relative`:void 0})}}),K={name:`BaseCascadeSelect`,extends:W,props:{options:Array,optionLabel:null,optionValue:null,optionDisabled:null,optionGroupLabel:null,optionGroupChildren:null,placeholder:String,breakpoint:{type:String,default:`960px`},dataKey:null,showClear:{type:Boolean,default:!1},clearIcon:{type:String,default:void 0},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},inputProps:{type:null,default:null},panelClass:{type:[String,Object],default:null},panelStyle:{type:Object,default:null},panelProps:{type:null,default:null},overlayClass:{type:[String,Object],default:null},overlayStyle:{type:Object,default:null},overlayProps:{type:null,default:null},appendTo:{type:[String,Object],default:`body`},loading:{type:Boolean,default:!1},dropdownIcon:{type:String,default:void 0},loadingIcon:{type:String,default:void 0},optionGroupIcon:{type:String,default:void 0},autoOptionFocus:{type:Boolean,default:!1},selectOnFocus:{type:Boolean,default:!1},focusOnHover:{type:Boolean,default:!0},searchLocale:{type:String,default:void 0},searchMessage:{type:String,default:null},selectionMessage:{type:String,default:null},emptySelectionMessage:{type:String,default:null},emptySearchMessage:{type:String,default:null},emptyMessage:{type:String,default:null},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:G,provide(){return{$pcCascadeSelect:this,$parentInstance:this}}},q={name:`CascadeSelectSub`,hostName:`CascadeSelect`,extends:N,emits:[`option-change`,`option-focus-change`,`option-focus-enter-change`],container:null,props:{selectId:String,focusedOptionId:String,options:Array,optionLabel:String|Function,optionValue:String,optionDisabled:null,optionGroupIcon:String,optionGroupLabel:String,optionGroupChildren:{type:[String,Array],default:null},activeOptionPath:Array,level:Number,templates:null,value:null},methods:{getOptionId(e){return`${this.selectId}_${e.key}`},getOptionLabel(e){return this.optionLabel?I(e.option,this.optionLabel):e.option},getOptionValue(e){return this.optionValue?I(e.option,this.optionValue):e.option},getPTOptions(e,t,n){return this.ptm(n,{context:{option:e,index:t,level:this.level,optionGroup:this.isOptionGroup(e),active:this.isOptionActive(e),focused:this.isOptionFocused(e),disabled:this.isOptionDisabled(e)}})},isOptionDisabled(e){return this.optionDisabled?I(e.option,this.optionDisabled):!1},getOptionGroupLabel(e){return this.optionGroupLabel?I(e.option,this.optionGroupLabel):null},getOptionGroupChildren(e){return e.children},isOptionGroup(e){return C(e.children)},isOptionSelected(e){return P(this.value,e?.option)},isOptionActive(e){return this.activeOptionPath&&this.activeOptionPath.some(t=>t.key===e.key)},isOptionFocused(e){return this.focusedOptionId===this.getOptionId(e)},getOptionLabelToRender(e){return this.isOptionGroup(e)?this.getOptionGroupLabel(e):this.getOptionLabel(e)},onOptionClick(e,t){this.$emit(`option-change`,{originalEvent:e,processedOption:t,isFocus:!0})},onOptionMouseEnter(e,t){this.$emit(`option-focus-enter-change`,{originalEvent:e,processedOption:t})},onOptionMouseMove(e,t){this.$emit(`option-focus-change`,{originalEvent:e,processedOption:t})},containerRef(e){this.container=e},listAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.listLabel:void 0}},directives:{ripple:b},components:{AngleRightIcon:z}},J=[`id`,`aria-label`,`aria-selected`,`aria-expanded`,`aria-level`,`aria-setsize`,`aria-posinset`,`data-p-option-group`,`data-p-active`,`data-p-focus`,`data-p-disabled`],Y=[`onClick`,`onMouseenter`,`onMousemove`];function X(e,n,r,i,o,s){let c=M(`AngleRightIcon`),d=M(`CascadeSelectSub`,!0),m=b;return D(),a(`ul`,j({ref:s.containerRef,class:e.cx(`list`)},r.level===0?e.ptm(`list`):e.ptm(`optionList`)),[(D(!0),a(u,null,S(r.options,(i,o)=>(D(),a(`li`,j({key:s.getOptionLabelToRender(i),id:s.getOptionId(i),class:e.cx(`option`,{processedOption:i}),role:`treeitem`,"aria-label":s.getOptionLabelToRender(i),"aria-selected":s.isOptionGroup(i)?void 0:s.isOptionSelected(i),"aria-expanded":s.isOptionGroup(i)?s.isOptionActive(i):void 0,"aria-level":r.level+1,"aria-setsize":r.options.length,"aria-posinset":o+1},{ref_for:!0},s.getPTOptions(i,o,`option`),{"data-p-option-group":s.isOptionGroup(i),"data-p-active":s.isOptionActive(i),"data-p-focus":s.isOptionFocused(i),"data-p-disabled":s.isOptionDisabled(i)}),[y((D(),a(`div`,j({class:e.cx(`optionContent`),onClick:e=>s.onOptionClick(e,i),onMouseenter:e=>s.onOptionMouseEnter(e,i),onMousemove:e=>s.onOptionMouseMove(e,i)},{ref_for:!0},s.getPTOptions(i,o,`optionContent`)),[r.templates.option?(D(),f(T(r.templates.option),{key:0,option:i.option,selected:!s.isOptionGroup(i)&&s.isOptionSelected(i)},null,8,[`option`,`selected`])):(D(),a(`span`,j({key:1,class:e.cx(`optionText`)},{ref_for:!0},s.getPTOptions(i,o,`optionText`)),l(s.getOptionLabelToRender(i)),17)),s.isOptionGroup(i)?(D(),a(`span`,{key:2,class:t(e.cx(`groupIconContainer`))},[r.templates.optiongroupicon?(D(),f(T(r.templates.optiongroupicon),{key:0,class:t(e.cx(`groupIcon`))},null,8,[`class`])):r.optionGroupIcon?(D(),a(`span`,j({key:1,class:[e.cx(`groupIcon`),r.optionGroupIcon],"aria-hidden":`true`},{ref_for:!0},s.getPTOptions(i,o,`groupIcon`)),null,16)):(D(),f(c,j({key:2,class:e.cx(`groupIcon`),"aria-hidden":`true`},{ref_for:!0},s.getPTOptions(i,o,`groupIcon`)),null,16,[`class`]))],2)):p(``,!0)],16,Y)),[[m]]),s.isOptionGroup(i)&&s.isOptionActive(i)?(D(),f(d,{key:0,role:`group`,class:t(e.cx(`optionList`)),selectId:r.selectId,focusedOptionId:r.focusedOptionId,options:s.getOptionGroupChildren(i),activeOptionPath:r.activeOptionPath,level:r.level+1,templates:r.templates,optionLabel:r.optionLabel,optionValue:r.optionValue,optionDisabled:r.optionDisabled,optionGroupIcon:r.optionGroupIcon,optionGroupLabel:r.optionGroupLabel,optionGroupChildren:r.optionGroupChildren,value:r.value,onOptionChange:n[0]||=t=>e.$emit(`option-change`,t),onOptionFocusChange:n[1]||=t=>e.$emit(`option-focus-change`,t),onOptionFocusEnterChange:n[2]||=t=>e.$emit(`option-focus-enter-change`,t),pt:e.pt,unstyled:e.unstyled},null,8,[`class`,`selectId`,`focusedOptionId`,`options`,`activeOptionPath`,`level`,`templates`,`optionLabel`,`optionValue`,`optionDisabled`,`optionGroupIcon`,`optionGroupLabel`,`optionGroupChildren`,`value`,`pt`,`unstyled`])):p(``,!0)],16,J))),128))],16)}var Z=_(q,[[`render`,X]]),Q=e({default:()=>$}),te={name:`CascadeSelect`,extends:K,inheritAttrs:!1,emits:[`change`,`focus`,`blur`,`click`,`group-change`,`before-show`,`before-hide`,`hide`,`show`],outsideClickListener:null,matchMediaListener:null,scrollHandler:null,resizeListener:null,overlay:null,searchTimeout:null,searchValue:null,data(){return{clicked:!1,focused:!1,focusedOptionInfo:{index:-1,level:0,parentKey:``},activeOptionPath:[],overlayVisible:!1,dirty:!1,mobileActive:!1,query:null,queryMatches:!1}},watch:{options(){this.autoUpdateModel()}},mounted(){this.autoUpdateModel(),this.bindMatchMediaListener()},beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.overlay&&=(R.clear(this.overlay),null),this.mobileActive&&=!1},methods:{getOptionLabel(e){return this.optionLabel?I(e,this.optionLabel):e},getOptionValue(e){return this.optionValue?I(e,this.optionValue):e},isOptionDisabled(e){return this.optionDisabled?I(e,this.optionDisabled):!1},getOptionGroupLabel(e){return this.optionGroupLabel?I(e,this.optionGroupLabel):null},getOptionGroupChildren(e,t){return A(this.optionGroupChildren)?I(e,this.optionGroupChildren):I(e,this.optionGroupChildren[t])},isOptionGroup(e,t){return Object.prototype.hasOwnProperty.call(e,this.optionGroupChildren[t])},getProccessedOptionLabel(e={}){return this.isProccessedOptionGroup(e)?this.getOptionGroupLabel(e.option,e.level):this.getOptionLabel(e.option)},isProccessedOptionGroup(e){return C(e?.children)},show(e){if(this.$emit(`before-show`),this.overlayVisible=!0,this.activeOptionPath=this.$filled?this.findOptionPathByValue(this.d_value):this.activeOptionPath,this.$filled&&C(this.activeOptionPath)){let e=this.activeOptionPath[this.activeOptionPath.length-1];this.focusedOptionInfo={index:e.index,level:e.level,parentKey:e.parentKey}}else this.focusedOptionInfo={index:this.autoOptionFocus?this.findFirstFocusedOptionIndex():this.findSelectedOptionIndex(),level:0,parentKey:``};e&&i(this.$refs.focusInput)},hide(e){let t=()=>{this.$emit(`before-hide`),this.overlayVisible=!1,this.clicked=!1,this.activeOptionPath=[],this.focusedOptionInfo={index:-1,level:0,parentKey:``},e&&i(this.$refs.focusInput)};setTimeout(()=>{t()},0)},onFocus(e){this.disabled||(this.focused=!0,this.$emit(`focus`,e))},onBlur(e){this.focused=!1,this.focusedOptionInfo={index:-1,level:0,parentKey:``},this.searchValue=``,this.$emit(`blur`,e),this.formField.onBlur?.()},onKeyDown(e){if(this.disabled||this.loading){e.preventDefault();return}let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&ee(e.key)&&(!this.overlayVisible&&this.show(),this.searchOptions(e,e.key))}this.clicked=!1},onOptionChange(e){let{processedOption:t,type:n}=e;if(x(t))return;let{index:r,key:i,level:a,parentKey:o,children:s}=t,c=C(s),l=this.activeOptionPath?this.activeOptionPath.filter(e=>e.parentKey!==o&&e.parentKey!==i):[];this.focusedOptionInfo={index:r,level:a,parentKey:o},n==`hover`&&this.queryMatches||(c&&l.push(t),this.activeOptionPath=l)},onOptionClick(e){let{originalEvent:t,processedOption:n,isFocus:r,isHide:a,preventSelection:o}=e,{index:s,key:c,level:l,parentKey:u}=n,d=this.isProccessedOptionGroup(n);if(this.isSelected(n))this.activeOptionPath=this.activeOptionPath.filter(e=>c!==e.key&&c.startsWith(e.key)),this.focusedOptionInfo={index:s,level:l,parentKey:u};else if(d)this.onOptionChange(e),this.onOptionGroupSelect(t,n);else{let e=this.activeOptionPath.filter(e=>e.parentKey!==u);e.push(n),this.focusedOptionInfo={index:s,level:l,parentKey:u},o&&n?.children.length===0||(this.activeOptionPath=e,this.onOptionSelect(t,n,a))}r&&i(this.$refs.focusInput)},onOptionMouseEnter(e){this.focusOnHover&&(e.processedOption.level===0&&(this.dirty=!0),this.dirty||!this.dirty&&C(this.d_value)?this.onOptionChange({...e,type:`hover`}):!this.dirty&&e.processedOption.level===0&&this.onOptionClick({...e,type:`hover`}))},onOptionMouseMove(e){this.focused&&this.focusOnHover&&this.changeFocusedOptionIndex(e,e.processedOption.index)},onOptionSelect(e,t,n=!0){let r=this.getOptionValue(t?.option);this.activeOptionPath.forEach(e=>e.selected=!0),this.updateModel(e,r),n&&this.hide(!0)},onOptionGroupSelect(e,t){this.dirty=!0,this.$emit(`group-change`,{originalEvent:e,value:t.option})},onContainerClick(e){this.disabled||this.loading||e.target.getAttribute(`data-pc-section`)===`clearicon`||e.target.closest(`[data-pc-section="clearicon"]`)||(this.overlay&&this.overlay.contains(e.target)||(this.overlayVisible?this.hide():this.show(),i(this.$refs.focusInput)),this.clicked=!0,this.$emit(`click`,e))},onClearClick(e){this.updateModel(e,null)},onOverlayClick(e){H.emit(`overlay-click`,{originalEvent:e,target:this.$el})},onOverlayKeyDown(e){e.code===`Escape`&&this.onEscapeKey(e)},onArrowDownKey(e){if(!this.overlayVisible)this.show();else{let t=this.focusedOptionInfo.index===-1?this.clicked?this.findFirstOptionIndex():this.findFirstFocusedOptionIndex():this.findNextOptionIndex(this.focusedOptionInfo.index);this.changeFocusedOptionIndex(e,t,!0)}e.preventDefault()},onArrowUpKey(e){if(e.altKey){if(this.focusedOptionInfo.index!==-1){let t=this.visibleOptions[this.focusedOptionInfo.index];!this.isProccessedOptionGroup(t)&&this.onOptionChange({originalEvent:e,processedOption:t})}this.overlayVisible&&this.hide(),e.preventDefault()}else{let t=this.focusedOptionInfo.index===-1?this.clicked?this.findLastOptionIndex():this.findLastFocusedOptionIndex():this.findPrevOptionIndex(this.focusedOptionInfo.index);this.changeFocusedOptionIndex(e,t,!0),!this.overlayVisible&&this.show(),e.preventDefault()}},onArrowLeftKey(e){if(this.overlayVisible){let t=this.visibleOptions[this.focusedOptionInfo.index],n=this.activeOptionPath.find(e=>e.key===t?.parentKey),r=this.focusedOptionInfo.parentKey===``||n&&n.key===this.focusedOptionInfo.parentKey,i=x(t?.parent);r&&(this.activeOptionPath=this.activeOptionPath.filter(e=>e.parentKey!==this.focusedOptionInfo.parentKey)),i||(this.focusedOptionInfo={index:-1,parentKey:n?n.parentKey:``},this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()}},onArrowRightKey(e){if(this.overlayVisible){let t=this.visibleOptions[this.focusedOptionInfo.index];this.isProccessedOptionGroup(t)&&(this.activeOptionPath.some(e=>t?.key===e.key)?(this.focusedOptionInfo={index:-1,parentKey:t?.key},this.searchValue=``,this.onArrowDownKey(e)):this.onOptionChange({originalEvent:e,processedOption:t})),e.preventDefault()}},onHomeKey(e){this.changeFocusedOptionIndex(e,this.findFirstOptionIndex()),!this.overlayVisible&&this.show(),e.preventDefault()},onEndKey(e){this.changeFocusedOptionIndex(e,this.findLastOptionIndex()),!this.overlayVisible&&this.show(),e.preventDefault()},onEnterKey(e){if(!this.overlayVisible)this.focusedOptionInfo.index,this.onArrowDownKey(e);else if(this.focusedOptionInfo.index!==-1){let t=this.visibleOptions[this.focusedOptionInfo.index],n=this.isProccessedOptionGroup(t);this.onOptionClick({originalEvent:e,processedOption:t,preventSelection:!1}),!n&&this.hide()}e.preventDefault()},onSpaceKey(e){this.onEnterKey(e)},onEscapeKey(e){this.overlayVisible&&this.hide(!0),e.preventDefault()},onTabKey(e){if(this.focusedOptionInfo.index!==-1){let t=this.visibleOptions[this.focusedOptionInfo.index];!this.isProccessedOptionGroup(t)&&this.onOptionChange({originalEvent:e,processedOption:t})}this.overlayVisible&&this.hide()},onOverlayEnter(e){R.set(`overlay`,e,this.$primevue.config.zIndex.overlay),k(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.scrollInView(),this.$attrSelector&&e.setAttribute(this.$attrSelector,``)},onOverlayAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.$emit(`show`)},onOverlayLeave(e){e.style.pointerEvents=`none`,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit(`hide`),this.overlay=null,this.dirty=!1},onOverlayAfterLeave(e){R.clear(e)},alignOverlay(){this.appendTo===`self`?F(this.overlay,this.$el):(this.overlay.style.minWidth=r(this.$el)+`px`,m(this.overlay,this.$el))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{this.overlayVisible&&this.overlay&&!this.$el.contains(e.target)&&!this.overlay.contains(e.target)&&this.hide()},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new O(this.$refs.container,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!d()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},bindMatchMediaListener(){if(!this.matchMediaListener){let e=matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches=e.matches,this.matchMediaListener=()=>{this.queryMatches=e.matches,this.mobileActive=!1},this.query.addEventListener(`change`,this.matchMediaListener)}},unbindMatchMediaListener(){this.matchMediaListener&&=(this.query.removeEventListener(`change`,this.matchMediaListener),null)},isOptionMatched(e){return this.isValidOption(e)&&this.getProccessedOptionLabel(e)?.toLocaleLowerCase(this.searchLocale).startsWith(this.searchValue.toLocaleLowerCase(this.searchLocale))},isValidOption(e){return C(e)&&!this.isOptionDisabled(e.option)},isValidSelectedOption(e){return this.isValidOption(e)&&this.isSelected(e)},isSelected(e){return this.activeOptionPath&&this.activeOptionPath.some(t=>t.key===e.key)},findFirstOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidOption(e))},findLastOptionIndex(){return h(this.visibleOptions,e=>this.isValidOption(e))},findNextOptionIndex(e){let t=e<this.visibleOptions.length-1?this.visibleOptions.slice(e+1).findIndex(e=>this.isValidOption(e)):-1;return t>-1?t+e+1:e},findPrevOptionIndex(e){let t=e>0?h(this.visibleOptions.slice(0,e),e=>this.isValidOption(e)):-1;return t>-1?t:e},findSelectedOptionIndex(){return this.visibleOptions.findIndex(e=>this.isValidSelectedOption(e))},findFirstFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findFirstOptionIndex():e},findLastFocusedOptionIndex(){let e=this.findSelectedOptionIndex();return e<0?this.findLastOptionIndex():e},findOptionPathByValue(e,t,n=0){if(t||=n===0&&this.processedOptions,!t)return null;if(x(e))return[];for(let r=0;r<t.length;r++){let i=t[r];if(P(e,this.getOptionValue(i.option),this.equalityKey))return[i];let a=this.findOptionPathByValue(e,i.children,n+1);if(a)return a.unshift(i),a}},searchOptions(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,r=!1;return C(this.searchValue)&&(this.focusedOptionInfo.index===-1?n=this.visibleOptions.findIndex(e=>this.isOptionMatched(e)):(n=this.visibleOptions.slice(this.focusedOptionInfo.index).findIndex(e=>this.isOptionMatched(e)),n=n===-1?this.visibleOptions.slice(0,this.focusedOptionInfo.index).findIndex(e=>this.isOptionMatched(e)):n+this.focusedOptionInfo.index),n!==-1&&(r=!0),n===-1&&this.focusedOptionInfo.index===-1&&(n=this.findFirstFocusedOptionIndex()),n!==-1&&this.changeFocusedOptionIndex(e,n)),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),r},changeFocusedOptionIndex(e,t,n){this.focusedOptionInfo.index!==t&&(this.focusedOptionInfo.index=t,this.scrollInView(),this.focusOnHover&&this.onOptionClick({originalEvent:e,processedOption:this.visibleOptions[t],isHide:!1,preventSelection:n}),this.selectOnFocus&&this.onOptionChange({originalEvent:e,processedOption:this.visibleOptions[t],isHide:!1}))},scrollInView(e=-1){this.$nextTick(()=>{let t=e===-1?this.focusedOptionId:`${this.$id}_${e}`,n=s(this.list,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`start`})})},autoUpdateModel(){this.selectOnFocus&&this.autoOptionFocus&&!this.$filled&&(this.focusedOptionInfo.index=this.findFirstFocusedOptionIndex(),this.onOptionChange({processedOption:this.visibleOptions[this.focusedOptionInfo.index],isHide:!1}),!this.overlayVisible&&(this.focusedOptionInfo={index:-1,level:0,parentKey:``}))},updateModel(e,t){this.writeValue(t,e),this.$emit(`change`,{originalEvent:e,value:t})},createProcessedOptions(e,t=0,n={},r=``){let i=[];return e&&e.forEach((e,a)=>{let o=(r===``?``:r+`_`)+a,s={option:e,index:a,level:t,key:o,parent:n,parentKey:r};s.children=this.createProcessedOptions(this.getOptionGroupChildren(e,t),t+1,s,o),i.push(s)}),i},overlayRef(e){this.overlay=e}},computed:{hasSelectedOption(){return this.$filled},label(){let e=this.placeholder||`p-emptylabel`;if(this.$filled){let t=this.findOptionPathByValue(this.d_value),n=C(t)?t[t.length-1]:null;return n?this.getOptionLabel(n.option):e}return e},processedOptions(){return this.createProcessedOptions(this.options||[])},visibleOptions(){let e=this.activeOptionPath&&this.activeOptionPath.find(e=>e.key===this.focusedOptionInfo.parentKey);return e?e.children:this.processedOptions},equalityKey(){return this.optionValue?null:this.dataKey},searchResultMessageText(){return C(this.visibleOptions)?this.searchMessageText.replaceAll(`{0}`,this.visibleOptions.length):this.emptySearchMessageText},searchMessageText(){return this.searchMessage||this.$primevue.config.locale.searchMessage||``},emptySearchMessageText(){return this.emptySearchMessage||this.$primevue.config.locale.emptySearchMessage||``},emptyMessageText(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage||``},selectionMessageText(){return this.selectionMessage||this.$primevue.config.locale.selectionMessage||``},emptySelectionMessageText(){return this.emptySelectionMessage||this.$primevue.config.locale.emptySelectionMessage||``},selectedMessageText(){return this.$filled?this.selectionMessageText.replaceAll(`{0}`,`1`):this.emptySelectionMessageText},focusedOptionId(){return this.focusedOptionInfo.index===-1?null:`${this.$id}${C(this.focusedOptionInfo.parentKey)?`_`+this.focusedOptionInfo.parentKey:``}_${this.focusedOptionInfo.index}`},isClearIconVisible(){return this.showClear&&this.d_value!=null&&C(this.options)&&!this.disabled&&!this.loading}},components:{CascadeSelectSub:Z,Portal:U,ChevronDownIcon:B,SpinnerIcon:v,AngleRightIcon:z,TimesIcon:V}},ne=[`id`,`disabled`,`placeholder`,`tabindex`,`aria-label`,`aria-labelledby`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-invalid`];function re(e,n,r,i,s,u){let d=M(`SpinnerIcon`),m=M(`CascadeSelectSub`),h=M(`Portal`);return D(),a(`div`,j({ref:`container`,class:e.cx(`root`),style:e.sx(`root`),onClick:n[5]||=e=>u.onContainerClick(e)},e.ptmi(`root`)),[o(`div`,j({class:`p-hidden-accessible`},e.ptm(`hiddenInputContainer`),{"data-p-hidden-accessible":!0}),[o(`input`,j({ref:`focusInput`,id:e.inputId,type:`text`,class:e.inputClass,style:e.inputStyle,readonly:``,disabled:e.disabled,placeholder:e.placeholder,tabindex:e.disabled?-1:e.tabindex,role:`combobox`,"aria-label":e.ariaLabel,"aria-labelledby":e.ariaLabelledby,"aria-haspopup":`tree`,"aria-expanded":s.overlayVisible,"aria-controls":s.overlayVisible?e.$id+`_tree`:void 0,"aria-activedescendant":s.focused?u.focusedOptionId:void 0,"aria-invalid":e.invalid||void 0,onFocus:n[0]||=(...e)=>u.onFocus&&u.onFocus(...e),onBlur:n[1]||=(...e)=>u.onBlur&&u.onBlur(...e),onKeydown:n[2]||=(...e)=>u.onKeyDown&&u.onKeyDown(...e)},{...e.inputProps,...e.ptm(`hiddenInput`)}),null,16,ne)],16),o(`span`,j({class:e.cx(`label`)},e.ptm(`label`)),[w(e.$slots,`value`,{value:e.d_value,placeholder:e.placeholder},()=>[c(l(u.label),1)])],16),u.isClearIconVisible?w(e.$slots,`clearicon`,{class:t(e.cx(`clearIcon`)),clearCallback:u.onClearClick},()=>[(D(),f(T(e.clearIcon?`i`:`TimesIcon`),j({ref:`clearIcon`,class:[e.cx(`clearIcon`),e.clearIcon],onClick:u.onClearClick},e.ptm(`clearIcon`),{"data-pc-section":`clearicon`}),null,16,[`class`,`onClick`]))],void 0,0):p(``,!0),o(`div`,j({class:e.cx(`dropdown`),role:`button`,tabindex:`-1`},e.ptm(`dropdown`)),[e.loading?w(e.$slots,`loadingicon`,{class:t(e.cx(`loadingIcon`))},()=>[e.loadingIcon?(D(),a(`span`,j({key:0,class:[e.cx(`loadingIcon`),`pi-spin`,e.loadingIcon],"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16)):(D(),f(d,j({key:1,class:e.cx(`loadingIcon`),spin:``,"aria-hidden":`true`},e.ptm(`loadingIcon`)),null,16,[`class`]))],void 0,0):w(e.$slots,`dropdownicon`,{class:t(e.cx(`dropdownIcon`))},()=>[(D(),f(T(e.dropdownIcon?`span`:`ChevronDownIcon`),j({class:[e.cx(`dropdownIcon`),e.dropdownIcon],"aria-hidden":`true`},e.ptm(`dropdownIcon`)),null,16,[`class`]))],void 0,1)],16),o(`span`,j({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenSearchResult`),{"data-p-hidden-accessible":!0}),l(u.searchResultMessageText),17),g(h,{appendTo:e.appendTo},{default:L(()=>[g(E,j({name:`p-anchored-overlay`,onEnter:u.onOverlayEnter,onAfterEnter:u.onOverlayAfterEnter,onLeave:u.onOverlayLeave,onAfterLeave:u.onOverlayAfterLeave},e.ptm(`transition`)),{default:L(()=>[s.overlayVisible?(D(),a(`div`,j({key:0,ref:u.overlayRef,class:[e.cx(`overlay`),e.panelClass,e.overlayClass],style:[e.panelStyle,e.overlayStyle],onClick:n[3]||=(...e)=>u.onOverlayClick&&u.onOverlayClick(...e),onKeydown:n[4]||=(...e)=>u.onOverlayKeyDown&&u.onOverlayKeyDown(...e)},{...e.panelProps,...e.overlayProps,...e.ptm(`overlay`)}),[w(e.$slots,`header`,{value:e.d_value,options:e.options}),o(`div`,j({class:e.cx(`listContainer`)},e.ptm(`listContainer`)),[g(m,{id:e.$id+`_tree`,role:`tree`,"aria-orientation":`horizontal`,selectId:e.$id,focusedOptionId:s.focused?u.focusedOptionId:void 0,options:u.processedOptions,activeOptionPath:s.activeOptionPath,level:0,templates:e.$slots,optionLabel:e.optionLabel,optionValue:e.optionValue,optionDisabled:e.optionDisabled,optionGroupIcon:e.optionGroupIcon,optionGroupLabel:e.optionGroupLabel,optionGroupChildren:e.optionGroupChildren,value:e.d_value,onOptionChange:u.onOptionClick,onOptionFocusChange:u.onOptionMouseMove,onOptionFocusEnterChange:u.onOptionMouseEnter,pt:e.pt,unstyled:e.unstyled},null,8,[`id`,`selectId`,`focusedOptionId`,`options`,`activeOptionPath`,`templates`,`optionLabel`,`optionValue`,`optionDisabled`,`optionGroupIcon`,`optionGroupLabel`,`optionGroupChildren`,`value`,`onOptionChange`,`onOptionFocusChange`,`onOptionFocusEnterChange`,`pt`,`unstyled`])],16),o(`span`,j({role:`status`,"aria-live":`polite`,class:`p-hidden-accessible`},e.ptm(`hiddenSelectedMessage`),{"data-p-hidden-accessible":!0}),l(u.selectedMessageText),17),w(e.$slots,`footer`,{value:e.d_value,options:e.options})],16)):p(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])],16)}var $=_(te,[[`render`,re]]);export{Q as n,G as r,$ as t};