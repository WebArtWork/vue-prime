import{n as e}from"./hePW80VL.js";import{R as t,k as n,p as r}from"./C0jfPRRZ.js";import{r as i}from"./BEu0NvCe.js";import{t as a}from"./CRHlWn3X.js";import{t as o}from"./BDNMzG2s.js";import{t as s}from"./BlP-F_KN.js";var c=i.extend({name:`textarea`,style:`
    .p-textarea {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('textarea.color');
        background: dt('textarea.background');
        padding-block: dt('textarea.padding.y');
        padding-inline: dt('textarea.padding.x');
        border: 1px solid dt('textarea.border.color');
        transition:
            background dt('textarea.transition.duration'),
            color dt('textarea.transition.duration'),
            border-color dt('textarea.transition.duration'),
            outline-color dt('textarea.transition.duration'),
            box-shadow dt('textarea.transition.duration');
        appearance: none;
        border-radius: dt('textarea.border.radius');
        outline-color: transparent;
        box-shadow: dt('textarea.shadow');
    }

    .p-textarea:enabled:hover {
        border-color: dt('textarea.hover.border.color');
    }

    .p-textarea:enabled:focus {
        border-color: dt('textarea.focus.border.color');
        box-shadow: dt('textarea.focus.ring.shadow');
        outline: dt('textarea.focus.ring.width') dt('textarea.focus.ring.style') dt('textarea.focus.ring.color');
        outline-offset: dt('textarea.focus.ring.offset');
    }

    .p-textarea.p-invalid {
        border-color: dt('textarea.invalid.border.color');
    }

    .p-textarea.p-variant-filled {
        background: dt('textarea.filled.background');
    }

    .p-textarea.p-variant-filled:enabled:hover {
        background: dt('textarea.filled.hover.background');
    }

    .p-textarea.p-variant-filled:enabled:focus {
        background: dt('textarea.filled.focus.background');
    }

    .p-textarea:disabled {
        opacity: 1;
        background: dt('textarea.disabled.background');
        color: dt('textarea.disabled.color');
    }

    .p-textarea::placeholder {
        color: dt('textarea.placeholder.color');
    }

    .p-textarea.p-invalid::placeholder {
        color: dt('textarea.invalid.placeholder.color');
    }

    .p-textarea-fluid {
        width: 100%;
    }

    .p-textarea-resizable {
        overflow: hidden;
        resize: none;
    }

    .p-textarea-sm {
        font-size: dt('textarea.sm.font.size');
        padding-block: dt('textarea.sm.padding.y');
        padding-inline: dt('textarea.sm.padding.x');
    }

    .p-textarea-lg {
        font-size: dt('textarea.lg.font.size');
        padding-block: dt('textarea.lg.padding.y');
        padding-inline: dt('textarea.lg.padding.x');
    }
`,classes:{root:({instance:e,props:t})=>[`p-textarea p-component`,{"p-filled":e.$filled,"p-textarea-resizable ":t.autoResize,"p-textarea-sm p-inputfield-sm":t.size===`small`,"p-textarea-lg p-inputfield-lg":t.size===`large`,"p-invalid":e.$invalid,"p-variant-filled":e.$variant===`filled`,"p-textarea-fluid":e.$fluid}]}}),l={name:`BaseTextarea`,extends:s,props:{autoResize:Boolean},style:c,provide(){return{$pcTextarea:this,$parentInstance:this}}},u=e({default:()=>m}),d={name:`Textarea`,extends:l,inheritAttrs:!1,observer:null,mounted(){this.autoResize&&(this.observer=new ResizeObserver(()=>{requestAnimationFrame(()=>{this.resize()})}),this.observer.observe(this.$el))},updated(){this.autoResize&&this.resize()},beforeUnmount(){this.observer&&this.observer.disconnect()},methods:{resize(){if(!this.$el.offsetParent)return;let e=this.$el.style.height,t=parseInt(e)||0,n=this.$el.scrollHeight;t&&n<t?(this.$el.style.height=`auto`,this.$el.style.height=`${this.$el.scrollHeight}px`):(!t||n>t)&&(this.$el.style.height=`${n}px`)},onInput(e){this.autoResize&&this.resize(),this.writeValue(e.target.value,e)}},computed:{attrs(){return n(this.ptmi(`root`,{context:{filled:this.$filled,disabled:this.disabled}}),this.formField)},dataP(){return a({invalid:this.$invalid,fluid:this.$fluid,filled:this.$variant===`filled`,[this.size]:this.size})}}},f=[`value`,`name`,`disabled`,`aria-invalid`,`data-p`];function p(e,i,a,o,s,c){return t(),r(`textarea`,n({class:e.cx(`root`),value:e.d_value,name:e.name,disabled:e.disabled,"aria-invalid":e.invalid||void 0,"data-p":c.dataP,onInput:i[0]||=(...e)=>c.onInput&&c.onInput(...e)},c.attrs),null,16,f)}var m=o(d,[[`render`,p]]);export{u as n,c as r,m as t};