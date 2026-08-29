import{$ as e,L as t,M as n,N as r,P as i,V as a,W as o,_ as s,ct as c,et as l,jt as u,m as d,nt as f,r as p,ut as m,z as h}from"./BEu0NvCe.js";import{t as g}from"./C5STy1Vp.js";import{t as _}from"./cO8iUN-n.js";import{t as v}from"./BgZlRjQZ.js";import{t as y}from"./CzBJl0gT.js";var b=p.extend({name:`tooltip-directive`,style:`
    .p-tooltip {
        position: absolute;
        display: none;
        max-width: dt('tooltip.max.width');
    }

    .p-tooltip-right,
    .p-tooltip-left {
        padding: 0 dt('tooltip.gutter');
    }

    .p-tooltip-top,
    .p-tooltip-bottom {
        padding: dt('tooltip.gutter') 0;
    }

    .p-tooltip-text {
        white-space: pre-line;
        word-break: break-word;
        background: dt('tooltip.background');
        color: dt('tooltip.color');
        padding: dt('tooltip.padding');
        box-shadow: dt('tooltip.shadow');
        border-radius: dt('tooltip.border.radius');
    }

    .p-tooltip-arrow {
        position: absolute;
        width: 0;
        height: 0;
        border-color: transparent;
        border-style: solid;
    }

    .p-tooltip-right .p-tooltip-arrow {
        margin-top: calc(-1 * dt('tooltip.gutter'));
        border-width: dt('tooltip.gutter') dt('tooltip.gutter') dt('tooltip.gutter') 0;
        border-right-color: dt('tooltip.background');
    }

    .p-tooltip-left .p-tooltip-arrow {
        margin-top: calc(-1 * dt('tooltip.gutter'));
        border-width: dt('tooltip.gutter') 0 dt('tooltip.gutter') dt('tooltip.gutter');
        border-left-color: dt('tooltip.background');
    }

    .p-tooltip-top .p-tooltip-arrow {
        margin-left: calc(-1 * dt('tooltip.gutter'));
        border-width: dt('tooltip.gutter') dt('tooltip.gutter') 0 dt('tooltip.gutter');
        border-top-color: dt('tooltip.background');
        border-bottom-color: dt('tooltip.background');
    }

    .p-tooltip-bottom .p-tooltip-arrow {
        margin-left: calc(-1 * dt('tooltip.gutter'));
        border-width: 0 dt('tooltip.gutter') dt('tooltip.gutter') dt('tooltip.gutter');
        border-top-color: dt('tooltip.background');
        border-bottom-color: dt('tooltip.background');
    }
`,classes:{root:`p-tooltip p-component`,arrow:`p-tooltip-arrow`,text:`p-tooltip-text`}}),x=v.extend({style:b}).extend(`tooltip`,{beforeMount(e,t){let n=this.getTarget(e);if(n.$_ptooltipModifiers=this.getModifiers(t),t.value){if(typeof t.value==`string`)n.$_ptooltipValue=t.value,n.$_ptooltipDisabled=!1,n.$_ptooltipEscape=!0,n.$_ptooltipClass=null,n.$_ptooltipFitContent=!0,n.$_ptooltipIdAttr=g(`pv_id`)+`_tooltip`,n.$_ptooltipShowDelay=0,n.$_ptooltipHideDelay=0,n.$_ptooltipAutoHide=!0;else if(typeof t.value==`object`&&t.value){if(u(t.value.value)||t.value.value.trim()===``)return;n.$_ptooltipValue=t.value.value,n.$_ptooltipDisabled=!!t.value.disabled===t.value.disabled&&t.value.disabled,n.$_ptooltipEscape=!!t.value.escape!==t.value.escape||t.value.escape,n.$_ptooltipClass=t.value.class||``,n.$_ptooltipFitContent=!!t.value.fitContent!==t.value.fitContent||t.value.fitContent,n.$_ptooltipIdAttr=t.value.id||g(`pv_id`)+`_tooltip`,n.$_ptooltipShowDelay=t.value.showDelay||0,n.$_ptooltipHideDelay=t.value.hideDelay||0,n.$_ptooltipAutoHide=!!t.value.autoHide!==t.value.autoHide||t.value.autoHide}n.$_ptooltipZIndex=t.instance.$primevue?.config?.zIndex?.tooltip,this.bindEvents(n,t),e.setAttribute(`data-pd-tooltip`,!0)}},updated(e,t){let n=this.getTarget(e);if(n.$_ptooltipModifiers=this.getModifiers(t),this.unbindEvents(n),t.value){if(typeof t.value==`string`)n.$_ptooltipValue=t.value,n.$_ptooltipDisabled=!1,n.$_ptooltipEscape=!0,n.$_ptooltipClass=null,n.$_ptooltipIdAttr=n.$_ptooltipIdAttr||g(`pv_id`)+`_tooltip`,n.$_ptooltipShowDelay=0,n.$_ptooltipHideDelay=0,n.$_ptooltipAutoHide=!0,this.bindEvents(n,t);else if(typeof t.value==`object`&&t.value){if(u(t.value.value)||t.value.value.trim()===``){this.unbindEvents(n,t);return}n.$_ptooltipValue=t.value.value,n.$_ptooltipDisabled=!!t.value.disabled===t.value.disabled&&t.value.disabled,n.$_ptooltipEscape=!!t.value.escape!==t.value.escape||t.value.escape,n.$_ptooltipClass=t.value.class||``,n.$_ptooltipFitContent=!!t.value.fitContent!==t.value.fitContent||t.value.fitContent,n.$_ptooltipIdAttr=t.value.id||n.$_ptooltipIdAttr||g(`pv_id`)+`_tooltip`,n.$_ptooltipShowDelay=t.value.showDelay||0,n.$_ptooltipHideDelay=t.value.hideDelay||0,n.$_ptooltipAutoHide=!!t.value.autoHide!==t.value.autoHide||t.value.autoHide,this.bindEvents(n,t)}}},unmounted(e,t){let n=this.getTarget(e);this.hide(e,0),this.remove(n),this.unbindEvents(n,t),n.$_ptooltipScrollHandler&&=(n.$_ptooltipScrollHandler.destroy(),null)},methods:{bindEvents(e,t){e.$_ptooltipModifiers.focus?(e.$_ptooltipFocusEvent=e=>this.onFocus(e,t),e.$_ptooltipBlurEvent=this.onBlur.bind(this),e.addEventListener(`focus`,e.$_ptooltipFocusEvent),e.addEventListener(`blur`,e.$_ptooltipBlurEvent)):(e.$_ptooltipMouseEnterEvent=e=>this.onMouseEnter(e,t),e.$_ptooltipMouseLeaveEvent=this.onMouseLeave.bind(this),e.$_ptooltipClickEvent=this.onClick.bind(this),e.addEventListener(`mouseenter`,e.$_ptooltipMouseEnterEvent),e.addEventListener(`mouseleave`,e.$_ptooltipMouseLeaveEvent),e.addEventListener(`click`,e.$_ptooltipClickEvent)),e.$_ptooltipKeydownEvent=this.onKeydown.bind(this),e.addEventListener(`keydown`,e.$_ptooltipKeydownEvent),e.$_pWindowResizeEvent=this.onWindowResize.bind(this,e)},unbindEvents(e){e.$_ptooltipModifiers.focus?(e.removeEventListener(`focus`,e.$_ptooltipFocusEvent),e.$_ptooltipFocusEvent=null,e.removeEventListener(`blur`,e.$_ptooltipBlurEvent),e.$_ptooltipBlurEvent=null):(e.removeEventListener(`mouseenter`,e.$_ptooltipMouseEnterEvent),e.$_ptooltipMouseEnterEvent=null,e.removeEventListener(`mouseleave`,e.$_ptooltipMouseLeaveEvent),e.$_ptooltipMouseLeaveEvent=null,e.removeEventListener(`click`,e.$_ptooltipClickEvent),e.$_ptooltipClickEvent=null),e.removeEventListener(`keydown`,e.$_ptooltipKeydownEvent),window.removeEventListener(`resize`,e.$_pWindowResizeEvent),e.$_ptooltipId&&this.remove(e)},bindScrollListener(e){e.$_ptooltipScrollHandler||=new y(e,()=>{this.hide(e)}),e.$_ptooltipScrollHandler.bindScrollListener()},unbindScrollListener(e){e.$_ptooltipScrollHandler&&e.$_ptooltipScrollHandler.unbindScrollListener()},onMouseEnter(e,t){let n=e.currentTarget,r=n.$_ptooltipShowDelay;this.show(n,t,r)},onMouseLeave(e){let t=e.currentTarget,n=t.$_ptooltipHideDelay;(t.$_ptooltipAutoHide||r(e.target,`data-pc-name`)!==`tooltip`&&r(e.target,`data-pc-section`)!==`arrow`&&r(e.target,`data-pc-section`)!==`text`&&r(e.relatedTarget,`data-pc-name`)!==`tooltip`&&r(e.relatedTarget,`data-pc-section`)!==`arrow`&&r(e.relatedTarget,`data-pc-section`)!==`text`)&&this.hide(t,n)},onFocus(e,t){let n=e.currentTarget,r=n.$_ptooltipShowDelay;this.show(n,t,r)},onBlur(e){let t=e.currentTarget,n=t.$_ptooltipHideDelay;this.hide(t,n)},onClick(e){let t=e.currentTarget,n=t.$_ptooltipHideDelay;this.hide(t,n)},onKeydown(e){let t=e.currentTarget.$_ptooltipHideDelay;e.code===`Escape`&&this.hide(e.currentTarget,t)},onWindowResize(e){o()||this.hide(e),window.removeEventListener(`resize`,e.$_pWindowResizeEvent)},tooltipActions(e,n){if(e.$_ptooltipDisabled||!t(e)||!e.$_ptooltipPendingShow)return;e.$_ptooltipPendingShow=!1,this.remove(e);let r=this.create(e,n);this.align(e),!this.isUnstyled()&&l(r,250);let i=this;window.addEventListener(`resize`,e.$_pWindowResizeEvent),r.addEventListener(`mouseleave`,function t(){i.hide(e),r.removeEventListener(`mouseleave`,t),e.removeEventListener(`mouseenter`,e.$_ptooltipMouseEnterEvent),setTimeout(()=>e.addEventListener(`mouseenter`,e.$_ptooltipMouseEnterEvent),50)}),this.bindScrollListener(e),_.set(`tooltip`,r,e.$_ptooltipZIndex)},show(e,t,n){clearTimeout(e.$_ptooltipShowTimer),clearTimeout(e.$_ptooltipHideTimer),n===void 0?(this.tooltipActions(e,t),e.$_ptooltipPendingShow=!1):(e.$_ptooltipShowTimer=setTimeout(()=>this.tooltipActions(e,t),n),e.$_ptooltipPendingShow=!0)},tooltipRemoval(e){this.remove(e),this.unbindScrollListener(e),window.removeEventListener(`resize`,e.$_pWindowResizeEvent)},hide(e,t){clearTimeout(e.$_ptooltipShowTimer),clearTimeout(e.$_ptooltipHideTimer),e.$_ptooltipPendingShow=!1,t===void 0?this.tooltipRemoval(e):e.$_ptooltipHideTimer=setTimeout(()=>this.tooltipRemoval(e),t)},getTooltipElement(e){return document.getElementById(e.$_ptooltipId)},getArrowElement(e){let t=this.getTooltipElement(e);return m(t,`[data-pc-section="arrow"]`)},create(e){let t=e.$_ptooltipModifiers,n=h(`div`,{class:!this.isUnstyled()&&this.cx(`arrow`),"p-bind":this.ptm(`arrow`,{context:t})}),r=h(`div`,{class:!this.isUnstyled()&&this.cx(`text`),"p-bind":this.ptm(`text`,{context:t})});e.$_ptooltipEscape?(r.innerHTML=``,r.appendChild(document.createTextNode(e.$_ptooltipValue))):r.innerHTML=e.$_ptooltipValue;let i=h(`div`,{id:e.$_ptooltipIdAttr,role:`tooltip`,style:{display:`inline-block`,width:e.$_ptooltipFitContent?`fit-content`:void 0,pointerEvents:!this.isUnstyled()&&e.$_ptooltipAutoHide&&`none`},class:[!this.isUnstyled()&&this.cx(`root`),e.$_ptooltipClass],[this.$attrSelector]:``,"p-bind":this.ptm(`root`,{context:t})},n,r);return document.body.appendChild(i),e.$_ptooltipId=i.id,this.$el=i,i},remove(e){if(e){let t=this.getTooltipElement(e);t&&t.parentElement&&(_.clear(t),document.body.removeChild(t)),e.$_ptooltipId=null}},align(e){let t=e.$_ptooltipModifiers;t.top?(this.alignTop(e),this.isOutOfBounds(e)&&(this.alignBottom(e),this.isOutOfBounds(e)&&this.alignTop(e))):t.left?(this.alignLeft(e),this.isOutOfBounds(e)&&(this.alignRight(e),this.isOutOfBounds(e)&&(this.alignTop(e),this.isOutOfBounds(e)&&(this.alignBottom(e),this.isOutOfBounds(e)&&this.alignLeft(e))))):t.bottom?(this.alignBottom(e),this.isOutOfBounds(e)&&(this.alignTop(e),this.isOutOfBounds(e)&&this.alignBottom(e))):(this.alignRight(e),this.isOutOfBounds(e)&&(this.alignLeft(e),this.isOutOfBounds(e)&&(this.alignTop(e),this.isOutOfBounds(e)&&(this.alignBottom(e),this.isOutOfBounds(e)&&this.alignRight(e)))))},getHostOffset(e){let t=e.getBoundingClientRect();return{left:t.left+f(),top:t.top+d()}},alignRight(e){this.preAlign(e,`right`);let t=this.getTooltipElement(e),n=this.getArrowElement(e),r=this.getHostOffset(e),i=r.left+c(e),a=r.top+(s(e)-s(t))/2;t.style.left=i+`px`,t.style.top=a+`px`,n.style.top=`50%`,n.style.right=null,n.style.bottom=null,n.style.left=`0`},alignLeft(e){this.preAlign(e,`left`);let t=this.getTooltipElement(e),n=this.getArrowElement(e),r=this.getHostOffset(e),i=r.left-c(t),a=r.top+(s(e)-s(t))/2;t.style.left=i+`px`,t.style.top=a+`px`,n.style.top=`50%`,n.style.right=`0`,n.style.bottom=null,n.style.left=null},alignTop(t){this.preAlign(t,`top`);let n=this.getTooltipElement(t),r=this.getArrowElement(t),i=c(n),a=c(t),{width:o}=e(),l=this.getHostOffset(t),u=l.left+(a-i)/2,d=l.top-s(n);u<0?u=0:u+i>o&&(u=Math.floor(l.left+a-i)),n.style.left=u+`px`,n.style.top=d+`px`;let f=l.left-this.getHostOffset(n).left+a/2;r.style.top=null,r.style.right=null,r.style.bottom=`0`,r.style.left=f+`px`},alignBottom(t){this.preAlign(t,`bottom`);let n=this.getTooltipElement(t),r=this.getArrowElement(t),i=c(n),a=c(t),{width:o}=e(),l=this.getHostOffset(t),u=l.left+(a-i)/2,d=l.top+s(t);u<0?u=0:u+i>o&&(u=Math.floor(l.left+a-i)),n.style.left=u+`px`,n.style.top=d+`px`;let f=l.left-this.getHostOffset(n).left+a/2;r.style.top=`0`,r.style.right=null,r.style.bottom=null,r.style.left=f+`px`},preAlign(e,t){let r=this.getTooltipElement(e);r.style.left=`-999px`,r.style.top=`-999px`,n(r,`p-tooltip-${r.$_ptooltipPosition}`),!this.isUnstyled()&&a(r,`p-tooltip-${t}`),r.$_ptooltipPosition=t,r.setAttribute(`data-p-position`,t)},isOutOfBounds(t){let n=this.getTooltipElement(t),r=n.getBoundingClientRect(),i=r.top,a=r.left,o=c(n),l=s(n),u=e();return a+o>u.width||a<0||i<0||i+l>u.height},getTarget(e){return i(e,`p-inputwrapper`)?m(e,`input`)??e:e},getModifiers(e){return e.modifiers&&Object.keys(e.modifiers).length?e.modifiers:e.arg&&typeof e.arg==`object`?Object.entries(e.arg).reduce((e,[t,n])=>((t===`event`||t===`position`)&&(e[n]=!0),e),{}):{}}}});export{b as n,x as t};