//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Gn as r,Hn as i,Kn as a,Un as o,Yn as s,_ as c,cn as l,fr as u,hr as d,lr as f,nr as p,pr as m,s as h,t as g,yr as _}from"#entry";import{t as v}from"./BIC9gvSc.js";import{t as y}from"./C_MEEEMI.js";var b=n.extend({name:`splitbutton`,style:`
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
`,classes:{root:({instance:e,props:t})=>[`p-splitbutton p-component`,{"p-splitbutton-raised":t.raised,"p-splitbutton-rounded":t.rounded,"p-splitbutton-fluid":e.hasFluid}],pcButton:`p-splitbutton-button`,pcDropdown:`p-splitbutton-dropdown`}}),x={name:`BaseSplitButton`,extends:h,props:{label:{type:String,default:null},icon:{type:String,default:null},model:{type:Array,default:null},autoZIndex:{type:Boolean,default:!0},baseZIndex:{type:Number,default:0},appendTo:{type:[String,Object],default:`body`},disabled:{type:Boolean,default:!1},fluid:{type:Boolean,default:null},class:{type:null,default:null},style:{type:null,default:null},buttonProps:{type:null,default:null},menuButtonProps:{type:null,default:null},menuButtonIcon:{type:String,default:void 0},dropdownIcon:{type:String,default:void 0},severity:{type:String,default:null},raised:{type:Boolean,default:!1},rounded:{type:Boolean,default:!1},text:{type:Boolean,default:!1},outlined:{type:Boolean,default:!1},size:{type:String,default:null},plain:{type:Boolean,default:!1}},style:b,provide(){return{$pcSplitButton:this,$parentInstance:this}}},S=e({default:()=>E}),C={name:`SplitButton`,extends:x,inheritAttrs:!1,emits:[`click`],inject:{$pcFluid:{default:null}},data(){return{isExpanded:!1}},mounted(){this.$watch(`$refs.menu.visible`,e=>{this.isExpanded=e})},methods:{onDropdownButtonClick(e){e&&e.preventDefault(),this.$refs.menu.toggle({currentTarget:this.$el,relatedTarget:this.$refs.button.$el}),this.isExpanded=this.$refs.menu.visible},onDropdownKeydown(e){(e.code===`ArrowDown`||e.code===`ArrowUp`)&&(this.onDropdownButtonClick(),e.preventDefault())},onDefaultButtonClick(e){this.isExpanded&&this.$refs.menu.hide(e),this.$emit(`click`,e)}},computed:{containerClass(){return[this.cx(`root`),this.class]},hasFluid(){return l(this.fluid)?!!this.$pcFluid:this.fluid}},components:{PVSButton:g,PVSMenu:y,ChevronDownIcon:v}},w=[`data-p-severity`];function T(e,n,c,l,h,g){let v=m(`PVSButton`),y=m(`PVSMenu`);return f(),r(`div`,p({class:g.containerClass,style:e.style},e.ptmi(`root`),{"data-p-severity":e.severity}),[s(v,p({type:`button`,class:e.cx(`pcButton`),label:e.label,disabled:e.disabled,severity:e.severity,text:e.text,icon:e.icon,outlined:e.outlined,size:e.size,fluid:e.fluid,"aria-label":e.label,onClick:g.onDefaultButtonClick},e.buttonProps,{pt:e.ptm(`pcButton`),unstyled:e.unstyled}),a({default:_(()=>[u(e.$slots,`default`)]),_:2},[e.$slots.icon?{name:`icon`,fn:_(n=>[u(e.$slots,`icon`,{class:t(n.class)},()=>[i(`span`,p({class:[e.icon,n.class]},e.ptm(`pcButton`).icon,{"data-pc-section":`buttonicon`}),null,16)])]),key:`0`}:void 0]),1040,[`class`,`label`,`disabled`,`severity`,`text`,`icon`,`outlined`,`size`,`fluid`,`aria-label`,`onClick`,`pt`,`unstyled`]),s(v,p({ref:`button`,type:`button`,class:e.cx(`pcDropdown`),disabled:e.disabled,"aria-haspopup":`true`,"aria-expanded":h.isExpanded,"aria-controls":h.isExpanded?e.$id+`_overlay`:void 0,onClick:g.onDropdownButtonClick,onKeydown:g.onDropdownKeydown,severity:e.severity,text:e.text,outlined:e.outlined,size:e.size,unstyled:e.unstyled},e.menuButtonProps,{pt:e.ptm(`pcDropdown`)}),{icon:_(n=>[u(e.$slots,e.$slots.dropdownicon?`dropdownicon`:`menubuttonicon`,{class:t(n.class)},()=>[(f(),o(d(e.menuButtonIcon||e.dropdownIcon?`span`:`ChevronDownIcon`),p({class:[e.dropdownIcon||e.menuButtonIcon,n.class]},e.ptm(`pcDropdown`).icon,{"data-pc-section":`menubuttonicon`}),null,16,[`class`]))])]),_:3},16,[`class`,`disabled`,`aria-expanded`,`aria-controls`,`onClick`,`onKeydown`,`severity`,`text`,`outlined`,`size`,`unstyled`,`pt`]),s(y,{ref:`menu`,id:e.$id+`_overlay`,model:e.model,popup:!0,autoZIndex:e.autoZIndex,baseZIndex:e.baseZIndex,appendTo:e.appendTo,unstyled:e.unstyled,pt:e.ptm(`pcMenu`)},a({_:2},[e.$slots.menuitemicon?{name:`itemicon`,fn:_(n=>[u(e.$slots,`menuitemicon`,{item:n.item,class:t(n.class)})]),key:`0`}:void 0,e.$slots.item?{name:`item`,fn:_(t=>[u(e.$slots,`item`,{item:t.item,hasSubmenu:t.hasSubmenu,label:t.label,props:t.props})]),key:`1`}:void 0]),1032,[`id`,`model`,`autoZIndex`,`baseZIndex`,`appendTo`,`unstyled`,`pt`])],16,w)}var E=c(C,[[`render`,T]]);export{S as n,b as r,E as t};