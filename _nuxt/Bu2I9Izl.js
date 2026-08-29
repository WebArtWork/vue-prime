import{n as e}from"./hePW80VL.js";import{R as t,k as n,p as r}from"./C0jfPRRZ.js";import{r as i}from"./BEu0NvCe.js";import{t as a}from"./CRHlWn3X.js";import{t as o}from"./BDNMzG2s.js";import{t as s}from"./BlP-F_KN.js";var c=i.extend({name:`inputtext`,style:`
    .p-inputtext {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('inputtext.color');
        background: dt('inputtext.background');
        padding-block: dt('inputtext.padding.y');
        padding-inline: dt('inputtext.padding.x');
        border: 1px solid dt('inputtext.border.color');
        transition:
            background dt('inputtext.transition.duration'),
            color dt('inputtext.transition.duration'),
            border-color dt('inputtext.transition.duration'),
            outline-color dt('inputtext.transition.duration'),
            box-shadow dt('inputtext.transition.duration');
        appearance: none;
        border-radius: dt('inputtext.border.radius');
        outline-color: transparent;
        box-shadow: dt('inputtext.shadow');
    }

    .p-inputtext:enabled:hover {
        border-color: dt('inputtext.hover.border.color');
    }

    .p-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
        box-shadow: dt('inputtext.focus.ring.shadow');
        outline: dt('inputtext.focus.ring.width') dt('inputtext.focus.ring.style') dt('inputtext.focus.ring.color');
        outline-offset: dt('inputtext.focus.ring.offset');
    }

    .p-inputtext.p-invalid {
        border-color: dt('inputtext.invalid.border.color');
    }

    .p-inputtext.p-variant-filled {
        background: dt('inputtext.filled.background');
    }

    .p-inputtext.p-variant-filled:enabled:hover {
        background: dt('inputtext.filled.hover.background');
    }

    .p-inputtext.p-variant-filled:enabled:focus {
        background: dt('inputtext.filled.focus.background');
    }

    .p-inputtext:disabled {
        opacity: 1;
        background: dt('inputtext.disabled.background');
        color: dt('inputtext.disabled.color');
    }

    .p-inputtext::placeholder {
        color: dt('inputtext.placeholder.color');
    }

    .p-inputtext.p-invalid::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }

    .p-inputtext-sm {
        font-size: dt('inputtext.sm.font.size');
        padding-block: dt('inputtext.sm.padding.y');
        padding-inline: dt('inputtext.sm.padding.x');
    }

    .p-inputtext-lg {
        font-size: dt('inputtext.lg.font.size');
        padding-block: dt('inputtext.lg.padding.y');
        padding-inline: dt('inputtext.lg.padding.x');
    }

    .p-inputtext-fluid {
        width: 100%;
    }
`,classes:{root:({instance:e,props:t})=>[`p-inputtext p-component`,{"p-filled":e.$filled,"p-inputtext-sm p-inputfield-sm":t.size===`small`,"p-inputtext-lg p-inputfield-lg":t.size===`large`,"p-invalid":e.$invalid,"p-variant-filled":e.$variant===`filled`,"p-inputtext-fluid":e.$fluid}]}}),l={name:`BaseInputText`,extends:s,style:c,provide(){return{$pcInputText:this,$parentInstance:this}}},u=e({default:()=>m}),d={name:`InputText`,extends:l,inheritAttrs:!1,methods:{onInput(e){this.writeValue(e.target.value,e)}},computed:{attrs(){return n(this.ptmi(`root`,{context:{filled:this.$filled,disabled:this.disabled}}),this.formField)},dataP(){return a({invalid:this.$invalid,fluid:this.$fluid,filled:this.$variant===`filled`,[this.size]:this.size})}}},f=[`value`,`name`,`disabled`,`aria-invalid`,`data-p`];function p(e,i,a,o,s,c){return t(),r(`input`,n({type:`text`,class:e.cx(`root`),value:e.d_value,name:e.name,disabled:e.disabled,"aria-invalid":e.$invalid||void 0,"data-p":c.dataP,onInput:i[0]||=(...e)=>c.onInput&&c.onInput(...e)},c.attrs),null,16,f)}var m=o(d,[[`render`,p]]);export{u as n,c as r,m as t};