import{n as e}from"./hePW80VL.js";import{$ as t,Ft as n,Mt as r,Q as i,R as a,V as o,W as s,d as c,f as l,k as u,p as d,u as f,y as p}from"./C0jfPRRZ.js";import{s as m,t as h}from"./kMzrGQ2m.js";import{r as g,t as _}from"./BEu0NvCe.js";import{t as v}from"./CRHlWn3X.js";import{t as y}from"./BDNMzG2s.js";import{i as b}from"#entry";import{t as x}from"./DIU2YFzf.js";import{t as S}from"./BcWOk_pi.js";var C=g.extend({name:`fieldset`,style:`
    .p-fieldset {
        background: dt('fieldset.background');
        border: 1px solid dt('fieldset.border.color');
        border-radius: dt('fieldset.border.radius');
        color: dt('fieldset.color');
        padding: dt('fieldset.padding');
        margin: 0;
    }

    .p-fieldset-legend {
        background: dt('fieldset.legend.background');
        border-radius: dt('fieldset.legend.border.radius');
        border-width: dt('fieldset.legend.border.width');
        border-style: solid;
        border-color: dt('fieldset.legend.border.color');
        color: dt('fieldset.legend.color');
        padding: dt('fieldset.legend.padding');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend {
        padding: 0;
    }

    .p-fieldset-toggle-button {
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        text-decoration: none;
        display: flex;
        gap: dt('fieldset.legend.gap');
        align-items: center;
        justify-content: center;
        padding: dt('fieldset.legend.padding');
        background: transparent;
        border: 0 none;
        border-radius: dt('fieldset.legend.border.radius');
        transition:
            background dt('fieldset.transition.duration'),
            color dt('fieldset.transition.duration'),
            outline-color dt('fieldset.transition.duration'),
            box-shadow dt('fieldset.transition.duration');
        outline-color: transparent;
    }

    .p-fieldset-legend-label {
        font-weight: dt('fieldset.legend.font.weight');
    }

    .p-fieldset-toggle-button:focus-visible {
        box-shadow: dt('fieldset.legend.focus.ring.shadow');
        outline: dt('fieldset.legend.focus.ring.width') dt('fieldset.legend.focus.ring.style') dt('fieldset.legend.focus.ring.color');
        outline-offset: dt('fieldset.legend.focus.ring.offset');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover {
        color: dt('fieldset.legend.hover.color');
        background: dt('fieldset.legend.hover.background');
    }

    .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.color');
        transition: color dt('fieldset.transition.duration');
    }

    .p-fieldset-toggleable > .p-fieldset-legend:hover .p-fieldset-toggle-icon {
        color: dt('fieldset.toggle.icon.hover.color');
    }

    .p-fieldset-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-fieldset-content-wrapper {
        min-height: 0;
    }

    .p-fieldset-content {
        padding: dt('fieldset.content.padding');
    }
`,classes:{root:({props:e})=>[`p-fieldset p-component`,{"p-fieldset-toggleable":e.toggleable}],legend:`p-fieldset-legend`,legendLabel:`p-fieldset-legend-label`,toggleButton:`p-fieldset-toggle-button`,toggleIcon:`p-fieldset-toggle-icon`,contentContainer:`p-fieldset-content-container`,contentWrapper:`p-fieldset-content-wrapper`,content:`p-fieldset-content`}}),w={name:`BaseFieldset`,extends:_,props:{legend:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:null,default:null}},style:C,provide(){return{$pcFieldset:this,$parentInstance:this}}},T=e({default:()=>N}),E={name:`Fieldset`,extends:w,inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data(){return{d_collapsed:this.collapsed}},watch:{collapsed(e){this.d_collapsed=e}},methods:{toggle(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.legend},dataP(){return v({toggleable:this.toggleable})}},directives:{ripple:b},components:{PlusIcon:x,MinusIcon:S}},D=[`data-p`],O=[`data-p`],k=[`id`],A=[`id`,`aria-controls`,`aria-expanded`,`aria-label`],j=[`id`,`aria-labelledby`];function M(e,g,_,v,y,x){let S=b;return a(),d(`fieldset`,u({class:e.cx(`root`),"data-p":x.dataP},e.ptmi(`root`)),[f(`legend`,u({class:e.cx(`legend`),"data-p":x.dataP},e.ptm(`legend`)),[o(e.$slots,`legend`,{toggleCallback:x.toggle},()=>[e.toggleable?l(``,!0):(a(),d(`span`,u({key:0,id:e.$id+`_header`,class:e.cx(`legendLabel`)},e.ptm(`legendLabel`)),n(e.legend),17,k)),e.toggleable?t((a(),d(`button`,u({key:1,id:e.$id+`_header`,type:`button`,"aria-controls":e.$id+`_content`,"aria-expanded":!y.d_collapsed,"aria-label":x.buttonAriaLabel,class:e.cx(`toggleButton`),onClick:g[0]||=(...e)=>x.toggle&&x.toggle(...e),onKeydown:g[1]||=(...e)=>x.onKeyDown&&x.onKeyDown(...e)},{...e.toggleButtonProps,...e.ptm(`toggleButton`)}),[o(e.$slots,e.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:y.d_collapsed,class:r(e.cx(`toggleIcon`))},()=>[(a(),c(s(y.d_collapsed?`PlusIcon`:`MinusIcon`),u({class:e.cx(`toggleIcon`)},e.ptm(`toggleIcon`)),null,16,[`class`]))]),f(`span`,u({class:e.cx(`legendLabel`)},e.ptm(`legendLabel`)),n(e.legend),17)],16,A)),[[S]]):l(``,!0)])],16,O),p(h,u({name:`p-collapsible`},e.ptm(`transition`)),{default:i(()=>[t(f(`div`,u({id:e.$id+`_content`,class:e.cx(`contentContainer`),role:`region`,"aria-labelledby":e.$id+`_header`},e.ptm(`contentContainer`)),[f(`div`,u({class:e.cx(`contentWrapper`)},e.ptm(`contentWrapper`)),[f(`div`,u({class:e.cx(`content`)},e.ptm(`content`)),[o(e.$slots,`default`)],16)],16)],16,j),[[m,!y.d_collapsed]])]),_:3},16)],16,D)}var N=y(E,[[`render`,M]]);export{T as n,C as r,N as t};