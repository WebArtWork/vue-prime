import{n as e}from"./hePW80VL.js";import{R as t,V as n,k as r,p as i}from"./C0jfPRRZ.js";import{c as a}from"./kMzrGQ2m.js";import{r as o,t as s}from"./BEu0NvCe.js";import{t as c}from"./BDNMzG2s.js";var l=o.extend({name:`inplace`,style:`
    .p-inplace-display {
        display: inline-block;
        cursor: pointer;
        border: 1px solid transparent;
        padding: dt('inplace.padding');
        border-radius: dt('inplace.border.radius');
        transition:
            background dt('inplace.transition.duration'),
            color dt('inplace.transition.duration'),
            outline-color dt('inplace.transition.duration'),
            box-shadow dt('inplace.transition.duration');
        outline-color: transparent;
    }

    .p-inplace-display:not(.p-disabled):hover {
        background: dt('inplace.display.hover.background');
        color: dt('inplace.display.hover.color');
    }

    .p-inplace-display:focus-visible {
        box-shadow: dt('inplace.focus.ring.shadow');
        outline: dt('inplace.focus.ring.width') dt('inplace.focus.ring.style') dt('inplace.focus.ring.color');
        outline-offset: dt('inplace.focus.ring.offset');
    }

    .p-inplace-content {
        display: block;
    }
`,classes:{root:`p-inplace p-component`,display:({props:e})=>[`p-inplace-display`,{"p-disabled":e.disabled}],content:`p-inplace-content`}}),u={name:`BaseInplace`,extends:s,props:{active:{type:Boolean,default:!1},disabled:{type:Boolean,default:!1},displayProps:{type:null,default:null}},style:l,provide(){return{$pcInplace:this,$parentInstance:this}}},d=e({default:()=>h}),f={name:`Inplace`,extends:u,inheritAttrs:!1,emits:[`open`,`close`,`update:active`],data(){return{d_active:this.active}},watch:{active(e){this.d_active=e}},methods:{open(e){this.disabled||(this.d_active=!0,this.$emit(`open`,e),this.$emit(`update:active`,!0))},close(e){this.d_active=!1,this.$emit(`close`,e),this.$emit(`update:active`,!1),setTimeout(()=>{this.$refs.display.focus()},0)}}},p=[`tabindex`,`data-p-disabled`];function m(e,o,s,c,l,u){return t(),i(`div`,r({class:e.cx(`root`),"aria-live":`polite`},e.ptmi(`root`)),[l.d_active?(t(),i(`div`,r({key:1,class:e.cx(`content`)},e.ptm(`content`)),[n(e.$slots,`content`,{closeCallback:u.close})],16)):(t(),i(`div`,r({key:0,ref:`display`,class:e.cx(`display`),tabindex:e.$attrs.tabindex||`0`,role:`button`,onClick:o[0]||=(...e)=>u.open&&u.open(...e),onKeydown:o[1]||=a((...e)=>u.open&&u.open(...e),[`enter`]),"data-p-disabled":e.disabled},{...e.displayProps,...e.ptm(`display`)}),[n(e.$slots,`display`)],16,p))],16)}var h=c(f,[[`render`,m]]);export{d as n,l as r,h as t};