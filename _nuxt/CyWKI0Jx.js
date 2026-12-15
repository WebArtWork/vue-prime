//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Bt as r,Dt as i,Et as a,Gn as o,Hn as s,Ht as c,Jn as l,Kn as u,Ln as d,Nr as f,Rn as p,St as m,Un as h,Vt as g,Wn as _,X as v,Yn as y,_ as b,c as x,cn as S,dr as C,fn as w,fr as T,hr as E,jn as D,lr as O,m as k,mt as A,nr as j,ot as M,pr as N,tt as P,xt as F,yr as I}from"#entry";import{t as L}from"./zMEd-X4m.js";import{t as R}from"./BIC9gvSc.js";import{t as z}from"./rKjem17g.js";import{t as B}from"./5zATjEy1.js";import{t as V}from"./Ew4VkwgB.js";import{t as H}from"./C8I1R7C6.js";import{t as U}from"./bitDXH-o.js";import{t as W}from"./D-dYuZcs.js";var G=n.extend({name:`treeselect`,style:`
    .p-treeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('treeselect.background');
        border: 1px solid dt('treeselect.border.color');
        transition:
            background dt('treeselect.transition.duration'),
            color dt('treeselect.transition.duration'),
            border-color dt('treeselect.transition.duration'),
            outline-color dt('treeselect.transition.duration'),
            box-shadow dt('treeselect.transition.duration');
        border-radius: dt('treeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('treeselect.shadow');
    }

    .p-treeselect:not(.p-disabled):hover {
        border-color: dt('treeselect.hover.border.color');
    }

    .p-treeselect:not(.p-disabled).p-focus {
        border-color: dt('treeselect.focus.border.color');
        box-shadow: dt('treeselect.focus.ring.shadow');
        outline: dt('treeselect.focus.ring.width') dt('treeselect.focus.ring.style') dt('treeselect.focus.ring.color');
        outline-offset: dt('treeselect.focus.ring.offset');
    }

    .p-treeselect.p-variant-filled {
        background: dt('treeselect.filled.background');
    }

    .p-treeselect.p-variant-filled:not(.p-disabled):hover {
        background: dt('treeselect.filled.hover.background');
    }

    .p-treeselect.p-variant-filled.p-focus {
        background: dt('treeselect.filled.focus.background');
    }

    .p-treeselect.p-invalid {
        border-color: dt('treeselect.invalid.border.color');
    }

    .p-treeselect.p-disabled {
        opacity: 1;
        background: dt('treeselect.disabled.background');
    }

    .p-treeselect-clear-icon {
        align-self: center;
        color: dt('treeselect.clear.icon.color');
        inset-inline-end: dt('treeselect.dropdown.width');
    }

    .p-treeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('treeselect.dropdown.color');
        width: dt('treeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .p-treeselect-label-container {
        overflow: hidden;
        flex: 1 1 auto;
        cursor: pointer;
    }

    .p-treeselect-label {
        display: flex;
        align-items: center;
        gap: calc(dt('treeselect.padding.y') / 2);
        white-space: nowrap;
        cursor: pointer;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: dt('treeselect.padding.y') dt('treeselect.padding.x');
        color: dt('treeselect.color');
    }

    .p-treeselect-label.p-placeholder {
        color: dt('treeselect.placeholder.color');
    }

    .p-treeselect.p-invalid .p-treeselect-label.p-placeholder {
        color: dt('treeselect.invalid.placeholder.color');
    }

    .p-treeselect:has(.p-select-clear-icon) .p-treeselect-label {
        padding-inline-end: dt('treeselect.padding.x');
    }

    .p-treeselect.p-disabled .p-treeselect-label {
        color: dt('treeselect.disabled.color');
    }

    .p-treeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .p-treeselect-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('treeselect.overlay.background');
        color: dt('treeselect.overlay.color');
        border: 1px solid dt('treeselect.overlay.border.color');
        border-radius: dt('treeselect.overlay.border.radius');
        box-shadow: dt('treeselect.overlay.shadow');
        overflow: hidden;
        min-width: 100%;
        will-change: transform;
    }

    .p-treeselect-tree-container {
        overflow: auto;
    }

    .p-treeselect-empty-message {
        padding: dt('treeselect.empty.message.padding');
        background: transparent;
    }

    .p-treeselect-fluid {
        display: flex;
    }

    .p-treeselect-overlay .p-tree {
        padding: dt('treeselect.tree.padding');
    }

    .p-treeselect-overlay .p-tree-loading {
        min-height: 3rem;
    }

    .p-treeselect-label .p-chip {
        padding-block-start: calc(dt('treeselect.padding.y') / 2);
        padding-block-end: calc(dt('treeselect.padding.y') / 2);
        border-radius: dt('treeselect.chip.border.radius');
    }

    .p-treeselect-label:has(.p-chip) {
        padding: calc(dt('treeselect.padding.y') / 2) calc(dt('treeselect.padding.x') / 2);
    }

    .p-treeselect-sm .p-treeselect-label {
        font-size: dt('treeselect.sm.font.size');
        padding-block: dt('treeselect.sm.padding.y');
        padding-inline: dt('treeselect.sm.padding.x');
    }

    .p-treeselect-sm .p-treeselect-dropdown .p-icon {
        font-size: dt('treeselect.sm.font.size');
        width: dt('treeselect.sm.font.size');
        height: dt('treeselect.sm.font.size');
    }

    .p-treeselect-lg .p-treeselect-label {
        font-size: dt('treeselect.lg.font.size');
        padding-block: dt('treeselect.lg.padding.y');
        padding-inline: dt('treeselect.lg.padding.x');
    }

    .p-treeselect-lg .p-treeselect-dropdown .p-icon {
        font-size: dt('treeselect.lg.font.size');
        width: dt('treeselect.lg.font.size');
        height: dt('treeselect.lg.font.size');
    }
`,classes:{root:({instance:e,props:t})=>[`p-treeselect p-component p-inputwrapper`,{"p-treeselect-display-chip":t.display===`chip`,"p-disabled":t.disabled,"p-invalid":e.$invalid,"p-focus":e.focused,"p-variant-filled":e.$variant===`filled`,"p-inputwrapper-filled":e.$filled,"p-inputwrapper-focus":e.focused||e.overlayVisible,"p-treeselect-open":e.overlayVisible,"p-treeselect-fluid":e.$fluid,"p-treeselect-sm p-inputfield-sm":t.size===`small`,"p-treeselect-lg p-inputfield-lg":t.size===`large`}],labelContainer:`p-treeselect-label-container`,label:({instance:e,props:t})=>[`p-treeselect-label`,{"p-placeholder":e.label===t.placeholder,"p-treeselect-label-empty":!t.placeholder&&e.emptyValue}],clearIcon:`p-treeselect-clear-icon`,chip:`p-treeselect-chip-item`,pcChip:`p-treeselect-chip`,dropdown:`p-treeselect-dropdown`,dropdownIcon:`p-treeselect-dropdown-icon`,panel:`p-treeselect-overlay p-component`,treeContainer:`p-treeselect-tree-container`,emptyMessage:`p-treeselect-empty-message`},inlineStyles:{root:({props:e})=>({position:e.appendTo===`self`?`relative`:void 0})}}),K={name:`BaseTreeSelect`,extends:W,props:{options:Array,scrollHeight:{type:String,default:`20rem`},placeholder:{type:String,default:null},tabindex:{type:Number,default:null},selectionMode:{type:String,default:`single`},selectedItemsLabel:{type:String,default:null},maxSelectedLabels:{type:Number,default:null},appendTo:{type:[String,Object],default:`body`},emptyMessage:{type:String,default:null},display:{type:String,default:`comma`},metaKeySelection:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},loadingIcon:{type:String,default:void 0},loadingMode:{type:String,default:`mask`},showClear:{type:Boolean,default:!1},clearIcon:{type:String,default:void 0},filter:{type:Boolean,default:!1},filterBy:{type:[String,Function],default:`label`},filterMode:{type:String,default:`lenient`},filterPlaceholder:{type:String,default:null},filterLocale:{type:String,default:void 0},inputId:{type:String,default:null},inputClass:{type:[String,Object],default:null},inputStyle:{type:Object,default:null},inputProps:{type:null,default:null},panelClass:{type:[String,Object],default:null},panelProps:{type:null,default:null},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null},expandedKeys:{type:null,default:null}},style:G,provide(){return{$pcTreeSelect:this,$parentInstance:this}}},q=e({default:()=>$}),J={name:`TreeSelect`,extends:K,inheritAttrs:!1,emits:[`before-show`,`before-hide`,`change`,`show`,`hide`,`node-select`,`node-unselect`,`node-expand`,`node-collapse`,`filter`,`focus`,`blur`,`update:expandedKeys`],inject:{$pcFluid:{default:null}},data(){return{focused:!1,overlayVisible:!1,d_expandedKeys:this.expandedKeys||{}}},watch:{modelValue:{handler:function(){this.selfChange||this.updateTreeState(),this.selfChange=!1},immediate:!0},options(){this.updateTreeState()},expandedKeys(e){this.d_expandedKeys=e}},outsideClickListener:null,resizeListener:null,scrollHandler:null,overlay:null,selfChange:!1,selfClick:!1,beforeUnmount(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.scrollHandler&&=(this.scrollHandler.destroy(),null),this.overlay&&=(L.clear(this.overlay),null)},mounted(){this.updateTreeState()},methods:{show(){this.$emit(`before-show`),this.overlayVisible=!0},hide(){this.$emit(`before-hide`),this.overlayVisible=!1,this.$refs.focusInput.focus()},onFocus(e){this.focused=!0,this.$emit(`focus`,e)},onBlur(e){this.focused=!1,this.$emit(`blur`,e),this.formField.onBlur?.()},onClick(e){this.disabled||e.target.tagName===`INPUT`||e.target.getAttribute(`data-pc-section`)===`clearicon`||e.target.closest(`[data-pc-section="clearicon"]`)||this.overlay&&this.overlay.contains(e.target)||(this.overlayVisible?this.hide():this.show(),i(this.$refs.focusInput))},onClearClick(){this.onSelectionChange(null)},onSelectionChange(e){this.selfChange=!0,this.writeValue(e),this.$emit(`change`,e)},onNodeSelect(e){this.$emit(`node-select`,e),this.selectionMode===`single`&&this.hide()},onNodeUnselect(e){this.$emit(`node-unselect`,e)},onNodeToggle(e){this.d_expandedKeys=e,this.$emit(`update:expandedKeys`,this.d_expandedKeys)},getSelectedItemsLabel(){let e=/{(.*?)}/,t=this.selectedItemsLabel||this.$primevue.config.locale.selectionMessage;return e.test(t)?t.replace(t.match(e)[0],Object.keys(this.d_value).length+``):t},onFirstHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?g(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;i(t)},onLastHiddenFocus(e){let t=e.relatedTarget===this.$refs.focusInput?M(this.overlay,`:not([data-p-hidden-focusable="true"])`):this.$refs.focusInput;i(t)},onKeyDown(e){switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`Space`:case`Enter`:case`NumpadEnter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e)}},onArrowDownKey(e){this.overlayVisible||(this.show(),this.$nextTick(()=>{let e=[...F(this.$refs.tree.$el,`[data-pc-section="treeitem"]`)].find(e=>e.getAttribute(`tabindex`)===`0`);i(e)}),e.preventDefault())},onEnterKey(e){this.overlayVisible?this.hide():this.onArrowDownKey(e),e.preventDefault()},onEscapeKey(e){this.overlayVisible&&(this.hide(),e.preventDefault())},onTabKey(e,t=!1){t||this.overlayVisible&&this.hasFocusableElements()&&(i(this.$refs.firstHiddenFocusableElementOnOverlay),e.preventDefault())},hasFocusableElements(){return a(this.overlay,`:not([data-p-hidden-focusable="true"])`).length>0},onOverlayEnter(e){L.set(`overlay`,e,this.$primevue.config.zIndex.overlay),A(e,{position:`absolute`,top:`0`}),this.alignOverlay(),this.focus(),this.$attrSelector&&e.setAttribute(this.$attrSelector,``)},onOverlayAfterEnter(){this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),this.scrollValueInView(),this.$emit(`show`)},onOverlayLeave(){this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener(),this.$emit(`hide`),this.overlay=null},onOverlayAfterLeave(e){L.clear(e)},focus(){let e=a(this.overlay);e&&e.length>0&&e[0].focus()},alignOverlay(){this.appendTo===`self`?P(this.overlay,this.$el):(this.overlay.style.minWidth=r(this.$el)+`px`,v(this.overlay,this.$el))},bindOutsideClickListener(){this.outsideClickListener||(this.outsideClickListener=e=>{this.overlayVisible&&!this.selfClick&&this.isOutsideClicked(e)&&this.hide(),this.selfClick=!1},document.addEventListener(`click`,this.outsideClickListener,!0))},unbindOutsideClickListener(){this.outsideClickListener&&=(document.removeEventListener(`click`,this.outsideClickListener,!0),null)},bindScrollListener(){this.scrollHandler||=new k(this.$refs.container,()=>{this.overlayVisible&&this.hide()}),this.scrollHandler.bindScrollListener()},unbindScrollListener(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener(){this.resizeListener||(this.resizeListener=()=>{this.overlayVisible&&!m()&&this.hide()},window.addEventListener(`resize`,this.resizeListener))},unbindResizeListener(){this.resizeListener&&=(window.removeEventListener(`resize`,this.resizeListener),null)},isOutsideClicked(e){return!(this.$el.isSameNode(e.target)||this.$el.contains(e.target)||this.overlay&&this.overlay.contains(e.target))},overlayRef(e){this.overlay=e},onOverlayClick(e){V.emit(`overlay-click`,{originalEvent:e,target:this.$el}),this.selfClick=!0},onOverlayKeydown(e){e.code===`Escape`&&this.hide()},fillNodeMap(e,t){t[e.key]=e,e.children&&e.children.length>0&&e.children.forEach(e=>this.fillNodeMap(e,t))},isSelected(e,t){return this.selectionMode===`checkbox`?t[e?.key]&&t[e?.key].checked:t[e?.key]},updateTreeState(){let e={...this.d_value};e&&this.options&&this.options.length>0&&this.updateTreeBranchState(null,null,e)},updateTreeBranchState(e,t,n){if(e){if(this.isSelected(e,n)&&(this.expandPath(t),delete n[e.key]),Object.keys(n).length&&e.children)for(let r of e.children)t.push(e.key),this.updateTreeBranchState(r,t,n)}else for(let e of this.options)this.updateTreeBranchState(e,[],n)},expandPath(e){if(e.length>0){for(let t of e)this.d_expandedKeys[t]=!0;this.d_expandedKeys={...this.d_expandedKeys},this.$emit(`update:expandedKeys`,this.d_expandedKeys)}},scrollValueInView(){if(this.overlay){let e=c(this.overlay,`[data-p-selected="true"]`);e&&e.scrollIntoView({block:`nearest`,inline:`start`})}}},computed:{nodeMap(){let e={};return this.options?.forEach(t=>this.fillNodeMap(t,e)),e},selectedNodes(){let e=[];return this.d_value&&this.options&&this.options.length>0&&Object.keys(this.d_value).forEach(t=>{let n=this.nodeMap[t];this.isSelected(n,this.d_value)&&e.push(n)}),e},label(){let e=this.selectedNodes;return e.length?w(this.maxSelectedLabels)&&e.length>this.maxSelectedLabels?this.getSelectedItemsLabel():e.map(e=>e.label).join(`, `):this.placeholder},chipSelectedItems(){return w(this.maxSelectedLabels)&&this.d_value&&Object.keys(this.d_value).length>this.maxSelectedLabels},emptyMessageText(){return this.emptyMessage||this.$primevue.config.locale.emptyMessage},emptyValue(){return!this.$filled},emptyOptions(){return!this.options||this.options.length===0},listId(){return this.$id+`_list`},hasFluid(){return S(this.fluid)?!!this.$pcFluid:this.fluid},isClearIconVisible(){return this.showClear&&this.d_value!=null&&w(this.options)&&!this.disabled&&!this.loading}},components:{TSTree:U,Chip:B,Portal:H,ChevronDownIcon:R,TimesIcon:z},directives:{ripple:x}},Y=[`id`,`disabled`,`tabindex`,`aria-labelledby`,`aria-label`,`aria-expanded`,`aria-controls`],X={key:0},Z=[`aria-expanded`];function Q(e,n,r,i,a,c){let m=N(`TSTree`),g=N(`Portal`);return O(),o(`div`,j({ref:`container`,class:e.cx(`root`),style:e.sx(`root`),onClick:n[11]||=(...e)=>c.onClick&&c.onClick(...e)},e.ptmi(`root`)),[s(`div`,j({class:`p-hidden-accessible`},e.ptm(`hiddenInputContainer`),{"data-p-hidden-accessible":!0}),[s(`input`,j({ref:`focusInput`,id:e.inputId,type:`text`,role:`combobox`,class:e.inputClass,style:e.inputStyle,readonly:``,disabled:e.disabled,tabindex:e.disabled?-1:e.tabindex,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-haspopup":`tree`,"aria-expanded":a.overlayVisible,"aria-controls":a.overlayVisible?c.listId:void 0,onFocus:n[0]||=e=>c.onFocus(e),onBlur:n[1]||=e=>c.onBlur(e),onKeydown:n[2]||=e=>c.onKeyDown(e)},{...e.inputProps,...e.ptm(`hiddenInput`)}),null,16,Y)],16),s(`div`,j({class:e.cx(`labelContainer`)},e.ptm(`labelContainer`)),[s(`div`,j({class:e.cx(`label`)},e.ptm(`label`)),[T(e.$slots,`value`,{value:c.selectedNodes,placeholder:e.placeholder},()=>[e.display===`comma`?(O(),o(p,{key:0},[l(f(c.label||`empty`),1)],64)):e.display===`chip`?(O(),o(p,{key:1},[c.chipSelectedItems?(O(),o(`span`,X,f(c.label),1)):(O(),o(p,{key:1},[(O(!0),o(p,null,C(c.selectedNodes,n=>(O(),o(`div`,j({key:n.key,class:e.cx(`chipItem`)},{ref_for:!0},e.ptm(`chipItem`)),[y(B,{class:t(e.cx(`pcChip`)),label:n.label,unstyled:e.unstyled,pt:e.ptm(`pcChip`)},null,8,[`class`,`label`,`unstyled`,`pt`])],16))),128)),c.emptyValue?(O(),o(p,{key:0},[l(f(e.placeholder||`empty`),1)],64)):_(``,!0)],64))],64)):_(``,!0)])],16)],16),c.isClearIconVisible?T(e.$slots,`clearicon`,{class:t(e.cx(`clearIcon`)),clearCallback:c.onClearClick},()=>[(O(),h(E(e.clearIcon?`i`:`TimesIcon`),j({ref:`clearIcon`,class:[e.cx(`clearIcon`),e.clearIcon],onClick:c.onClearClick},e.ptm(`clearIcon`),{"data-pc-section":`clearicon`}),null,16,[`class`,`onClick`]))],void 0,0):_(``,!0),s(`div`,j({class:e.cx(`dropdown`),role:`button`,"aria-haspopup":`tree`,"aria-expanded":a.overlayVisible},e.ptm(`dropdown`)),[T(e.$slots,e.$slots.dropdownicon?`dropdownicon`:`triggericon`,{class:t(e.cx(`dropdownIcon`))},()=>[(O(),h(E(`ChevronDownIcon`),j({class:e.cx(`dropdownIcon`)},e.ptm(`dropdownIcon`)),null,16,[`class`]))])],16,Z),y(g,{appendTo:e.appendTo},{default:I(()=>[y(D,j({name:`p-anchored-overlay`,onEnter:c.onOverlayEnter,onAfterEnter:c.onOverlayAfterEnter,onLeave:c.onOverlayLeave,onAfterLeave:c.onOverlayAfterLeave},e.ptm(`transition`)),{default:I(()=>[a.overlayVisible?(O(),o(`div`,j({key:0,ref:c.overlayRef,onClick:n[9]||=(...e)=>c.onOverlayClick&&c.onOverlayClick(...e),class:[e.cx(`panel`),e.panelClass],onKeydown:n[10]||=(...e)=>c.onOverlayKeydown&&c.onOverlayKeydown(...e)},{...e.panelProps,...e.ptm(`panel`)}),[s(`span`,j({ref:`firstHiddenFocusableElementOnOverlay`,role:`presentation`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:n[3]||=(...e)=>c.onFirstHiddenFocus&&c.onFirstHiddenFocus(...e)},e.ptm(`hiddenFirstFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16),T(e.$slots,`header`,{value:e.d_value,options:e.options}),s(`div`,j({class:e.cx(`treeContainer`),style:{"max-height":e.scrollHeight}},e.ptm(`treeContainer`)),[e.options&&e.options.length>0?(O(),h(m,{key:0,ref:`tree`,id:c.listId,value:e.options,selectionMode:e.selectionMode,loading:e.loading,loadingIcon:e.loadingIcon,loadingMode:e.loadingMode,filter:e.filter,filterBy:e.filterBy,filterMode:e.filterMode,filterPlaceholder:e.filterPlaceholder,filterLocale:e.filterLocale,"onUpdate:selectionKeys":c.onSelectionChange,selectionKeys:e.d_value,expandedKeys:a.d_expandedKeys,"onUpdate:expandedKeys":c.onNodeToggle,metaKeySelection:e.metaKeySelection,onNodeExpand:n[4]||=t=>e.$emit(`node-expand`,t),onNodeCollapse:n[5]||=t=>e.$emit(`node-collapse`,t),onNodeSelect:c.onNodeSelect,onNodeUnselect:c.onNodeUnselect,onFilter:n[6]||=t=>e.$emit(`filter`,t),onClick:n[7]||=d(()=>{},[`stop`]),level:0,unstyled:e.unstyled,pt:e.ptm(`pcTree`)},u({_:2},[e.$slots.option?{name:`default`,fn:I(t=>[T(e.$slots,`option`,{node:t.node,expanded:t.expanded,selected:t.selected})]),key:`0`}:void 0,e.$slots.itemtoggleicon?{name:`toggleicon`,fn:I(n=>[T(e.$slots,`itemtoggleicon`,{node:n.node,expanded:n.expanded,class:t(n.class)})]),key:`1`}:e.$slots.itemtogglericon?{name:`togglericon`,fn:I(n=>[T(e.$slots,`itemtogglericon`,{node:n.node,expanded:n.expanded,class:t(n.class)})]),key:`2`}:void 0,e.$slots.itemcheckboxicon?{name:`checkboxicon`,fn:I(n=>[T(e.$slots,`itemcheckboxicon`,{checked:n.checked,partialChecked:n.partialChecked,class:t(n.class)})]),key:`3`}:void 0]),1032,[`id`,`value`,`selectionMode`,`loading`,`loadingIcon`,`loadingMode`,`filter`,`filterBy`,`filterMode`,`filterPlaceholder`,`filterLocale`,`onUpdate:selectionKeys`,`selectionKeys`,`expandedKeys`,`onUpdate:expandedKeys`,`metaKeySelection`,`onNodeSelect`,`onNodeUnselect`,`unstyled`,`pt`])):_(``,!0),c.emptyOptions&&!e.loading?(O(),o(`div`,j({key:1,class:e.cx(`emptyMessage`)},e.ptm(`emptyMessage`)),[T(e.$slots,`empty`,{},()=>[l(f(c.emptyMessageText),1)])],16)):_(``,!0)],16),T(e.$slots,`footer`,{value:e.d_value,options:e.options}),s(`span`,j({ref:`lastHiddenFocusableElementOnOverlay`,role:`presentation`,class:`p-hidden-accessible p-hidden-focusable`,tabindex:0,onFocus:n[8]||=(...e)=>c.onLastHiddenFocus&&c.onLastHiddenFocus(...e)},e.ptm(`hiddenLastFocusableEl`),{"data-p-hidden-accessible":!0,"data-p-hidden-focusable":!0}),null,16)],16)):_(``,!0)]),_:3},16,[`onEnter`,`onAfterEnter`,`onLeave`,`onAfterLeave`])]),_:3},8,[`appendTo`])],16)}var $=b(J,[[`render`,Q]]);export{q as n,G as r,$ as t};