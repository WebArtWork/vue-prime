import{n as e}from"./hePW80VL.js";import{R as t,V as n,k as r,p as i}from"./C0jfPRRZ.js";import{V as a,b as o,r as s,t as c,z as l}from"./BEu0NvCe.js";import{t as u}from"./cO8iUN-n.js";import{t as d}from"./BDNMzG2s.js";import{n as f,t as p}from"./DGInVCeY.js";var m=s.extend({name:`blockui`,style:`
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
`,classes:{root:`p-blockui`}}),h={name:`BaseBlockUI`,extends:c,props:{blocked:{type:Boolean,default:!1},fullScreen:{type:Boolean,default:!1},baseZIndex:{type:Number,default:0},autoZIndex:{type:Boolean,default:!0}},style:m,provide(){return{$pcBlockUI:this,$parentInstance:this}}},g=e({default:()=>b}),_={name:`BlockUI`,extends:h,inheritAttrs:!1,emits:[`block`,`unblock`],mask:null,data(){return{isBlocked:!1}},watch:{blocked(e){e===!0?this.block():this.unblock()}},mounted(){this.blocked&&this.block()},methods:{block(){let e=`p-blockui-mask p-overlay-mask p-overlay-mask-enter-active`;this.fullScreen?(e+=` p-blockui-mask-document`,this.mask=l(`div`,{style:{position:`fixed`,top:`0`,left:`0`,width:`100%`,height:`100%`},class:!this.isUnstyled&&e,"p-bind":this.ptm(`mask`)}),document.body.appendChild(this.mask),p(),document.activeElement.blur()):(this.mask=l(`div`,{style:{position:`absolute`,top:`0`,left:`0`,width:`100%`,height:`100%`},class:!this.isUnstyled&&e,"p-bind":this.ptm(`mask`)}),this.$refs.container.appendChild(this.mask)),this.autoZIndex&&u.set(`modal`,this.mask,this.baseZIndex||this.$primevue.config.zIndex.modal),this.isBlocked=!0,this.$emit(`block`)},unblock(){if(this.mask){!this.isUnstyled&&a(this.mask,`p-overlay-mask-leave-active`);let e=()=>{clearTimeout(t),this.mask.removeEventListener(`animationend`,e),this.mask.removeEventListener(`webkitAnimationEnd`,e)},t=setTimeout(()=>{this.removeMask()},300);o(this.mask)>0&&(this.mask.addEventListener(`animationend`,e),this.mask.addEventListener(`webkitAnimationEnd`,e))}else this.removeMask()},removeMask(){u.clear(this.mask),this.fullScreen?(document.body.removeChild(this.mask),f()):this.$refs.container?.removeChild(this.mask),this.isBlocked=!1,this.$emit(`unblock`)}}},v=[`aria-busy`];function y(e,a,o,s,c,l){return t(),i(`div`,r({ref:`container`,class:e.cx(`root`),"aria-busy":c.isBlocked},e.ptmi(`root`)),[n(e.$slots,`default`)],16,v)}var b=d(_,[[`render`,y]]);export{g as n,m as r,b as t};