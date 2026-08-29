import{n as e}from"./hePW80VL.js";import{B as t,Ft as n,R as r,W as i,d as a,f as o,k as s,p as c,r as l,u}from"./C0jfPRRZ.js";import{U as d,r as f,t as p,ut as m}from"./BEu0NvCe.js";import{t as h}from"./BDNMzG2s.js";var g=f.extend({name:`steps`,style:`
    .p-steps {
        position: relative;
    }

    .p-steps-list {
        padding: 0;
        margin: 0;
        list-style-type: none;
        display: flex;
    }

    .p-steps-item {
        position: relative;
        display: flex;
        justify-content: center;
        flex: 1 1 auto;
    }

    .p-steps-item.p-disabled,
    .p-steps-item.p-disabled * {
        opacity: 1;
        pointer-events: auto;
        user-select: auto;
        cursor: auto;
    }

    .p-steps-item:before {
        content: ' ';
        border-top: 2px solid dt('steps.separator.background');
        width: 100%;
        top: 50%;
        left: 0;
        display: block;
        position: absolute;
        margin-top: calc(-1rem + 1px);
    }

    .p-steps-item:first-child::before {
        width: calc(50% + 1rem);
        transform: translateX(100%);
    }

    .p-steps-item:last-child::before {
        width: 50%;
    }

    .p-steps-item-link {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        overflow: hidden;
        text-decoration: none;
        transition:
            outline-color dt('steps.transition.duration'),
            box-shadow dt('steps.transition.duration');
        border-radius: dt('steps.item.link.border.radius');
        outline-color: transparent;
        gap: dt('steps.item.link.gap');
    }

    .p-steps-item-link:not(.p-disabled):focus-visible {
        box-shadow: dt('steps.item.link.focus.ring.shadow');
        outline: dt('steps.item.link.focus.ring.width') dt('steps.item.link.focus.ring.style') dt('steps.item.link.focus.ring.color');
        outline-offset: dt('steps.item.link.focus.ring.offset');
    }

    .p-steps-item-label {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 100%;
        color: dt('steps.item.label.color');
        display: block;
        font-weight: dt('steps.item.label.font.weight');
    }

    .p-steps-item-number {
        display: flex;
        align-items: center;
        justify-content: center;
        color: dt('steps.item.number.color');
        border: 2px solid dt('steps.item.number.border.color');
        background: dt('steps.item.number.background');
        min-width: dt('steps.item.number.size');
        height: dt('steps.item.number.size');
        line-height: dt('steps.item.number.size');
        font-size: dt('steps.item.number.font.size');
        z-index: 1;
        border-radius: dt('steps.item.number.border.radius');
        position: relative;
        font-weight: dt('steps.item.number.font.weight');
    }

    .p-steps-item-number::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('steps.item.number.border.radius');
        box-shadow: dt('steps.item.number.shadow');
    }

    .p-steps:not(.p-readonly) .p-steps-item {
        cursor: pointer;
    }

    .p-steps-item-active .p-steps-item-number {
        background: dt('steps.item.number.active.background');
        border-color: dt('steps.item.number.active.border.color');
        color: dt('steps.item.number.active.color');
    }

    .p-steps-item-active .p-steps-item-label {
        color: dt('steps.item.label.active.color');
    }
`,classes:{root:({props:e})=>[`p-steps p-component`,{"p-readonly":e.readonly}],list:`p-steps-list`,item:({instance:e,item:t,index:n})=>[`p-steps-item`,{"p-steps-item-active":e.isActive(n),"p-disabled":e.isItemDisabled(t,n)}],itemLink:`p-steps-item-link`,itemNumber:`p-steps-item-number`,itemLabel:`p-steps-item-label`}}),_={name:`BaseSteps`,extends:p,props:{id:{type:String},model:{type:Array,default:null},readonly:{type:Boolean,default:!0},activeStep:{type:Number,default:0}},style:g,provide(){return{$pcSteps:this,$parentInstance:this}}},v=e({default:()=>C}),y={name:`Steps`,extends:_,inheritAttrs:!1,emits:[`update:activeStep`,`step-change`],data(){return{d_activeStep:this.activeStep}},watch:{activeStep(e){this.d_activeStep=e}},mounted(){let e=this.findFirstItem();e&&(e.tabIndex=`0`)},methods:{getPTOptions(e,t,n){return this.ptm(e,{context:{item:t,index:n,active:this.isActive(n),disabled:this.isItemDisabled(t,n)}})},onItemClick(e,t,n){if(this.disabled(t)||this.readonly){e.preventDefault();return}t.command&&t.command({originalEvent:e,item:t}),n!==this.d_activeStep&&(this.d_activeStep=n,this.$emit(`update:activeStep`,this.d_activeStep)),this.$emit(`step-change`,{originalEvent:e,index:n})},onItemKeydown(e,t){switch(e.code){case`ArrowRight`:this.navigateToNextItem(e.target),e.preventDefault();break;case`ArrowLeft`:this.navigateToPrevItem(e.target),e.preventDefault();break;case`Home`:this.navigateToFirstItem(e.target),e.preventDefault();break;case`End`:this.navigateToLastItem(e.target),e.preventDefault();break;case`Tab`:break;case`Enter`:case`NumpadEnter`:case`Space`:this.onItemClick(e,t),e.preventDefault()}},navigateToNextItem(e){let t=this.findNextItem(e);t&&this.setFocusToMenuitem(e,t)},navigateToPrevItem(e){let t=this.findPrevItem(e);t&&this.setFocusToMenuitem(e,t)},navigateToFirstItem(e){let t=this.findFirstItem(e);t&&this.setFocusToMenuitem(e,t)},navigateToLastItem(e){let t=this.findLastItem(e);t&&this.setFocusToMenuitem(e,t)},findNextItem(e){let t=e.parentElement.nextElementSibling;return t?t.children[0]:null},findPrevItem(e){let t=e.parentElement.previousElementSibling;return t?t.children[0]:null},findFirstItem(){let e=m(this.$refs.list,`[data-pc-section="item"]`);return e?e.children[0]:null},findLastItem(){let e=d(this.$refs.list,`[data-pc-section="item"]`);return e?e[e.length-1].children[0]:null},setFocusToMenuitem(e,t){e.tabIndex=`-1`,t.tabIndex=`0`,t.focus()},isActive(e){return e===this.d_activeStep},isItemDisabled(e,t){return this.disabled(e)||this.readonly&&!this.isActive(t)},visible(e){return typeof e.visible==`function`?e.visible():e.visible!==!1},disabled(e){return typeof e.disabled==`function`?e.disabled():e.disabled},label(e){return typeof e.label==`function`?e.label():e.label},getMenuItemProps(e,t){return{action:s({class:this.cx(`itemLink`),onClick:t=>this.onItemClick(t,e),onKeyDown:t=>this.onItemKeydown(t,e)},this.getPTOptions(`itemLink`,e,t)),step:s({class:this.cx(`itemNumber`)},this.getPTOptions(`itemNumber`,e,t)),label:s({class:this.cx(`itemLabel`)},this.getPTOptions(`itemLabel`,e,t))}}}},b=[`id`],x=[`aria-current`,`onClick`,`onKeydown`,`data-p-active`,`data-p-disabled`];function S(e,d,f,p,m,h){return r(),c(`nav`,s({id:e.id,class:e.cx(`root`)},e.ptmi(`root`)),[u(`ol`,s({ref:`list`,class:e.cx(`list`)},e.ptm(`list`)),[(r(!0),c(l,null,t(e.model,(t,d)=>(r(),c(l,{key:h.label(t)+`_`+d.toString()},[h.visible(t)?(r(),c(`li`,s({key:0,class:[e.cx(`item`,{item:t,index:d}),t.class],style:t.style,"aria-current":h.isActive(d)?`step`:void 0,onClick:e=>h.onItemClick(e,t,d),onKeydown:e=>h.onItemKeydown(e,t,d)},{ref_for:!0},h.getPTOptions(`item`,t,d),{"data-p-active":h.isActive(d),"data-p-disabled":h.isItemDisabled(t,d)}),[e.$slots.item?(r(),a(i(e.$slots.item),{key:1,item:t,index:d,active:d===m.d_activeStep,label:h.label(t),props:h.getMenuItemProps(t,d)},null,8,[`item`,`index`,`active`,`label`,`props`])):(r(),c(`span`,s({key:0,class:e.cx(`itemLink`)},{ref_for:!0},h.getPTOptions(`itemLink`,t,d)),[u(`span`,s({class:e.cx(`itemNumber`)},{ref_for:!0},h.getPTOptions(`itemNumber`,t,d)),n(d+1),17),u(`span`,s({class:e.cx(`itemLabel`)},{ref_for:!0},h.getPTOptions(`itemLabel`,t,d)),n(h.label(t)),17)],16))],16,x)):o(``,!0)],64))),128))],16)],16,b)}var C=h(y,[[`render`,S]]);export{v as n,g as r,C as t};