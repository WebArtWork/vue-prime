import{n as e}from"./hePW80VL.js";import{Mt as t,Q as n,R as r,V as i,W as a,d as o,f as s,k as c}from"./C0jfPRRZ.js";import{t as l}from"./kMzrGQ2m.js";import{m as u,r as d,t as f}from"./BEu0NvCe.js";import{t as p}from"./cO8iUN-n.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{t as g}from"./SgxSXEne.js";var _=d.extend({name:`scrolltop`,style:`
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
`,classes:{root:({props:e})=>[`p-scrolltop`,{"p-scrolltop-sticky":e.target!==`window`}],icon:`p-scrolltop-icon`}}),v={name:`BaseScrollTop`,extends:f,props:{target:{type:String,default:`window`},threshold:{type:Number,default:400},icon:{type:String,default:void 0},behavior:{type:String,default:`smooth`},buttonProps:{type:Object,default:()=>({rounded:!0})}},style:_,provide(){return{$pcScrollTop:this,$parentInstance:this}}},y=e({default:()=>S}),b={name:`ScrollTop`,extends:v,inheritAttrs:!1,scrollListener:null,container:null,data(){return{visible:!1}},mounted(){this.target===`window`?this.bindDocumentScrollListener():this.target===`parent`&&this.bindParentScrollListener()},beforeUnmount(){this.target===`window`?this.unbindDocumentScrollListener():this.target===`parent`&&this.unbindParentScrollListener(),this.container&&(p.clear(this.container),this.overlay=null)},methods:{onClick(){(this.target===`window`?window:this.$el.parentElement).scroll({top:0,behavior:this.behavior})},checkVisibility(e){this.visible=e>this.threshold},bindParentScrollListener(){this.scrollListener=()=>{this.checkVisibility(this.$el.parentElement.scrollTop)},this.$el.parentElement.addEventListener(`scroll`,this.scrollListener)},bindDocumentScrollListener(){this.scrollListener=()=>{this.checkVisibility(u())},window.addEventListener(`scroll`,this.scrollListener)},unbindParentScrollListener(){this.scrollListener&&=(this.$el.parentElement.removeEventListener(`scroll`,this.scrollListener),null)},unbindDocumentScrollListener(){this.scrollListener&&=(window.removeEventListener(`scroll`,this.scrollListener),null)},onEnter(e){p.set(`overlay`,e,this.$primevue.config.zIndex.overlay)},onAfterLeave(e){p.clear(e)},containerRef(e){this.container=e?e.$el:void 0}},computed:{scrollTopAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.scrollTop:void 0}},components:{ChevronUpIcon:g,Button:h}};function x(e,u,d,f,p,m){let g=h;return r(),o(l,c({name:`p-scrolltop`,appear:``,onEnter:m.onEnter,onAfterLeave:m.onAfterLeave},e.ptm(`transition`)),{default:n(()=>[p.visible?(r(),o(g,c({key:0,ref:m.containerRef,class:e.cx(`root`),onClick:m.onClick,"aria-label":m.scrollTopAriaLabel,unstyled:e.unstyled},e.buttonProps,{pt:e.ptm(`root`)}),{icon:n(n=>[i(e.$slots,`icon`,{class:t(e.cx(`icon`))},()=>[(r(),o(a(e.icon?`span`:`ChevronUpIcon`),c({class:[e.cx(`icon`),e.icon,n.class]},e.ptm(`root`).icon,{"data-pc-section":`icon`}),null,16,[`class`]))])]),_:3},16,[`class`,`onClick`,`aria-label`,`unstyled`,`pt`])):s(``,!0)]),_:3},16,[`onEnter`,`onAfterLeave`])}var S=m(b,[[`render`,x]]);export{y as n,_ as r,S as t};