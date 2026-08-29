import{n as e}from"./hePW80VL.js";import{H as t,Mt as n,Q as r,R as i,V as a,W as o,d as s,g as c,k as l,p as u,u as d,y as f}from"./C0jfPRRZ.js";import{jt as p,r as m,t as h}from"./BEu0NvCe.js";import{t as g}from"./udnEIBFH.js";import{t as _}from"./BDNMzG2s.js";import{t as v}from"#entry";import{t as y}from"./C9PyEBsS.js";var b=m.extend({name:`splitbutton`,style:`
    .p-splitbutton {
        display: inline-flex;
        position: relative;
        border-radius: dt('splitbutton.border.radius');
    }

    .p-splitbutton-button.p-button {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
        border-inline-end: 0 none;
    }

    .p-splitbutton-button.p-button:focus-visible,
    .p-splitbutton-dropdown.p-button:focus-visible {
        z-index: 1;
    }

    .p-splitbutton-button.p-button:not(:disabled):hover,
    .p-splitbutton-button.p-button:not(:disabled):active {
        border-inline-end: 0 none;
    }

    .p-splitbutton-dropdown.p-button {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }

    .p-splitbutton .p-menu {
        min-width: 100%;
    }

    .p-splitbutton-fluid {
        display: flex;
    }

    .p-splitbutton-rounded .p-splitbutton-dropdown.p-button {
        border-start-end-radius: dt('splitbutton.rounded.border.radius');
        border-end-end-radius: dt('splitbutton.rounded.border.radius');
    }

    .p-splitbutton-rounded .p-splitbutton-button.p-button {
        border-start-start-radius: dt('splitbutton.rounded.border.radius');
        border-end-start-radius: dt('splitbutton.rounded.border.radius');
    }

    .p-splitbutton-raised {
        box-shadow: dt('splitbutton.raised.shadow');
    }
`,classes:{root:({instance:e,props:t})=>[`p-splitbutton p-component`,{"p-splitbutton-raised":t.raised,"p-splitbutton-rounded":t.rounded,"p-splitbutton-fluid":e.hasFluid}],pcButton:`p-splitbutton-button`,pcDropdown:`p-splitbutton-dropdown`}}),x={name:`BaseSplitButton`,extends:h,props:{label:{type:String,default:null},icon:{type:String,default:null},model:{type:Array,default:null},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},appendTo:{type:[String,Object],default:`body`},disabled:{type:Boolean,default:!1},fluid:{type:Boolean,default:null},class:{type:null,default:null},style:{type:null,default:null},buttonProps:{type:null,default:null},menuButtonProps:{type:null,default:null},menuButtonIcon:{type:String,default:void 0},dropdownIcon:{type:String,default:void 0},severity:{type:String,default:null},raised:{type:Boolean,default:!1},rounded:{type:Boolean,default:!1},text:{type:Boolean,default:!1},outlined:{type:Boolean,default:!1},size:{type:String,default:null},plain:{type:Boolean,default:!1}},style:b,provide(){return{$pcSplitButton:this,$parentInstance:this}}},S=e({default:()=>E}),C={name:`SplitButton`,extends:x,inheritAttrs:!1,emits:[`click`],inject:{$pcFluid:{default:null}},data(){return{isExpanded:!1}},mounted(){this.$watch(`$refs.menu.visible`,e=>{this.isExpanded=e})},methods:{onDropdownButtonClick(e){e&&e.preventDefault(),this.$refs.menu.toggle({currentTarget:this.$el,relatedTarget:this.$refs.button.$el}),this.isExpanded=this.$refs.menu.visible},onDropdownKeydown(e){(e.code===`ArrowDown`||e.code===`ArrowUp`)&&(this.onDropdownButtonClick(),e.preventDefault())},onDefaultButtonClick(e){this.isExpanded&&this.$refs.menu.hide(e),this.$emit(`click`,e)}},computed:{containerClass(){return[this.cx(`root`),this.class]},hasFluid(){return p(this.fluid)?!!this.$pcFluid:this.fluid}},components:{PVSButton:v,PVSMenu:g,ChevronDownIcon:y}},w=[`data-p-severity`];function T(e,p,m,h,g,_){let v=t(`PVSButton`),y=t(`PVSMenu`);return i(),u(`div`,l({class:_.containerClass,style:e.style},e.ptmi(`root`),{"data-p-severity":e.severity}),[f(v,l({type:`button`,class:e.cx(`pcButton`),label:e.label,disabled:e.disabled,severity:e.severity,text:e.text,icon:e.icon,outlined:e.outlined,size:e.size,fluid:e.fluid,"aria-label":e.label,onClick:_.onDefaultButtonClick},e.buttonProps,{pt:e.ptm(`pcButton`),unstyled:e.unstyled}),c({default:r(()=>[a(e.$slots,`default`)]),_:2},[e.$slots.icon?{name:`icon`,fn:r(t=>[a(e.$slots,`icon`,{class:n(t.class)},()=>[d(`span`,l({class:[e.icon,t.class]},e.ptm(`pcButton`).icon,{"data-pc-section":`buttonicon`}),null,16)])]),key:`0`}:void 0]),1040,[`class`,`label`,`disabled`,`severity`,`text`,`icon`,`outlined`,`size`,`fluid`,`aria-label`,`onClick`,`pt`,`unstyled`]),f(v,l({ref:`button`,type:`button`,class:e.cx(`pcDropdown`),disabled:e.disabled,"aria-haspopup":`true`,"aria-expanded":g.isExpanded,"aria-controls":g.isExpanded?e.$id+`_overlay`:void 0,onClick:_.onDropdownButtonClick,onKeydown:_.onDropdownKeydown,severity:e.severity,text:e.text,outlined:e.outlined,size:e.size,unstyled:e.unstyled},e.menuButtonProps,{pt:e.ptm(`pcDropdown`)}),{icon:r(t=>[a(e.$slots,e.$slots.dropdownicon?`dropdownicon`:`menubuttonicon`,{class:n(t.class)},()=>[(i(),s(o(e.menuButtonIcon||e.dropdownIcon?`span`:`ChevronDownIcon`),l({class:[e.dropdownIcon||e.menuButtonIcon,t.class]},e.ptm(`pcDropdown`).icon,{"data-pc-section":`menubuttonicon`}),null,16,[`class`]))])]),_:3},16,[`class`,`disabled`,`aria-expanded`,`aria-controls`,`onClick`,`onKeydown`,`severity`,`text`,`outlined`,`size`,`unstyled`,`pt`]),f(y,{ref:`menu`,id:e.$id+`_overlay`,model:e.model,popup:!0,autoZIndex:e.autoZIndex,baseZIndex:e.baseZIndex,appendTo:e.appendTo,unstyled:e.unstyled,pt:e.ptm(`pcMenu`)},c({_:2},[e.$slots.menuitemicon?{name:`itemicon`,fn:r(t=>[a(e.$slots,`menuitemicon`,{item:t.item,class:n(t.class)})]),key:`0`}:void 0,e.$slots.item?{name:`item`,fn:r(t=>[a(e.$slots,`item`,{item:t.item,hasSubmenu:t.hasSubmenu,label:t.label,props:t.props})]),key:`1`}:void 0]),1032,[`id`,`model`,`autoZIndex`,`baseZIndex`,`appendTo`,`unstyled`,`pt`])],16,w)}var E=_(C,[[`render`,T]]);export{S as n,b as r,E as t};