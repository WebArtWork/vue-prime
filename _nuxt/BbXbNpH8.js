//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Un as r,Wn as i,_ as a,fr as o,hr as s,jn as c,lr as l,nr as u,q as d,s as f,t as p,yr as m}from"#entry";import{t as h}from"./zMEd-X4m.js";import{t as g}from"./khsdK3sM.js";var _=n.extend({name:`scrolltop`,style:`
    .p-scrolltop.p-button {
        position: fixed !important;
        inset-block-end: 20px;
        inset-inline-end: 20px;
    }

    .p-scrolltop-sticky.p-button {
        position: sticky !important;
        display: flex;
        margin-inline-start: auto;
    }

    .p-scrolltop-enter-from {
        opacity: 0;
    }

    .p-scrolltop-enter-active {
        transition: opacity 300ms;
    }

    .p-scrolltop-leave-to {
        opacity: 0;
    }

    .p-scrolltop-leave-active {
        transition: opacity 300ms;
    }
`,classes:{root:({props:e})=>[`p-scrolltop`,{"p-scrolltop-sticky":e.target!==`window`}],icon:`p-scrolltop-icon`}}),v={name:`BaseScrollTop`,extends:f,props:{target:{type:String,default:`window`},threshold:{type:Number,default:400},icon:{type:String,default:void 0},behavior:{type:String,default:`smooth`},buttonProps:{type:Object,default:()=>({rounded:!0})}},style:_,provide(){return{$pcScrollTop:this,$parentInstance:this}}},y=e({default:()=>S}),b={name:`ScrollTop`,extends:v,inheritAttrs:!1,scrollListener:null,container:null,data(){return{visible:!1}},mounted(){this.target===`window`?this.bindDocumentScrollListener():this.target===`parent`&&this.bindParentScrollListener()},beforeUnmount(){this.target===`window`?this.unbindDocumentScrollListener():this.target===`parent`&&this.unbindParentScrollListener(),this.container&&(h.clear(this.container),this.overlay=null)},methods:{onClick(){(this.target===`window`?window:this.$el.parentElement).scroll({top:0,behavior:this.behavior})},checkVisibility(e){this.visible=e>this.threshold},bindParentScrollListener(){this.scrollListener=()=>{this.checkVisibility(this.$el.parentElement.scrollTop)},this.$el.parentElement.addEventListener(`scroll`,this.scrollListener)},bindDocumentScrollListener(){this.scrollListener=()=>{this.checkVisibility(d())},window.addEventListener(`scroll`,this.scrollListener)},unbindParentScrollListener(){this.scrollListener&&=(this.$el.parentElement.removeEventListener(`scroll`,this.scrollListener),null)},unbindDocumentScrollListener(){this.scrollListener&&=(window.removeEventListener(`scroll`,this.scrollListener),null)},onEnter(e){h.set(`overlay`,e,this.$primevue.config.zIndex.overlay)},onAfterLeave(e){h.clear(e)},containerRef(e){this.container=e?e.$el:void 0}},computed:{scrollTopAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.scrollTop:void 0}},components:{ChevronUpIcon:g,Button:p}};function x(e,n,a,d,f,h){return l(),r(c,u({name:`p-scrolltop`,appear:``,onEnter:h.onEnter,onAfterLeave:h.onAfterLeave},e.ptm(`transition`)),{default:m(()=>[f.visible?(l(),r(p,u({key:0,ref:h.containerRef,class:e.cx(`root`),onClick:h.onClick,"aria-label":h.scrollTopAriaLabel,unstyled:e.unstyled},e.buttonProps,{pt:e.ptm(`root`)}),{icon:m(n=>[o(e.$slots,`icon`,{class:t(e.cx(`icon`))},()=>[(l(),r(s(e.icon?`span`:`ChevronUpIcon`),u({class:[e.cx(`icon`),e.icon,n.class]},e.ptm(`root`).icon,{"data-pc-section":`icon`}),null,16,[`class`]))])]),_:3},16,[`class`,`onClick`,`aria-label`,`unstyled`,`pt`])):i(``,!0)]),_:3},16,[`onEnter`,`onAfterLeave`])}var S=a(b,[[`render`,x]]);export{y as n,_ as r,S as t};