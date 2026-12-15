//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Q as r,_ as i,_t as a,fr as o,lr as s,nr as c,s as l,yt as u}from"#entry";import{t as d}from"./zMEd-X4m.js";import{n as f,t as p}from"./D04DGCc0.js";var m=t.extend({name:`blockui`,style:`
    .p-blockui {
        position: relative;
    }

    .p-blockui-mask {
        border-radius: dt('blockui.border.radius');
    }

    .p-blockui-mask.p-overlay-mask {
        position: absolute;
    }

    .p-blockui-mask-document.p-overlay-mask {
        position: fixed;
    }
`,classes:{root:`p-blockui`}}),h={name:`BaseBlockUI`,extends:l,props:{blocked:{type:Boolean,default:!1},fullScreen:{type:Boolean,default:!1},baseZIndex:{type:Number,default:0},autoZIndex:{type:Boolean,default:!0}},style:m,provide(){return{$pcBlockUI:this,$parentInstance:this}}},g=e({default:()=>b}),_={name:`BlockUI`,extends:h,inheritAttrs:!1,emits:[`block`,`unblock`],mask:null,data(){return{isBlocked:!1}},watch:{blocked(e){e===!0?this.block():this.unblock()}},mounted(){this.blocked&&this.block()},methods:{block(){let e=`p-blockui-mask p-overlay-mask p-overlay-mask-enter-active`;this.fullScreen?(e+=` p-blockui-mask-document`,this.mask=a(`div`,{style:{position:`fixed`,top:`0`,left:`0`,width:`100%`,height:`100%`},class:!this.isUnstyled&&e,"p-bind":this.ptm(`mask`)}),document.body.appendChild(this.mask),p(),document.activeElement.blur()):(this.mask=a(`div`,{style:{position:`absolute`,top:`0`,left:`0`,width:`100%`,height:`100%`},class:!this.isUnstyled&&e,"p-bind":this.ptm(`mask`)}),this.$refs.container.appendChild(this.mask)),this.autoZIndex&&d.set(`modal`,this.mask,this.baseZIndex||this.$primevue.config.zIndex.modal),this.isBlocked=!0,this.$emit(`block`)},unblock(){if(this.mask){!this.isUnstyled&&u(this.mask,`p-overlay-mask-leave-active`);let e=()=>{clearTimeout(t),this.mask.removeEventListener(`animationend`,e),this.mask.removeEventListener(`webkitAnimationEnd`,e)},t=setTimeout(()=>{this.removeMask()},300);r(this.mask)>0&&(this.mask.addEventListener(`animationend`,e),this.mask.addEventListener(`webkitAnimationEnd`,e))}else this.removeMask()},removeMask(){d.clear(this.mask),this.fullScreen?(document.body.removeChild(this.mask),f()):this.$refs.container?.removeChild(this.mask),this.isBlocked=!1,this.$emit(`unblock`)}}},v=[`aria-busy`];function y(e,t,r,i,a,l){return s(),n(`div`,c({ref:`container`,class:e.cx(`root`),"aria-busy":a.isBlocked},e.ptmi(`root`)),[o(e.$slots,`default`)],16,v)}var b=i(_,[[`render`,y]]);export{g as n,m as r,b as t};