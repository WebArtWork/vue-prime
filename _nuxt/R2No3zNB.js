//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Fn as r,Gn as i,Hn as a,Nr as o,Un as s,Wn as c,Wt as l,Yn as u,_ as d,br as f,c as p,fr as m,hr as h,jn as g,lr as _,nr as v,s as y,yr as b}from"#entry";import{t as x}from"./DHPGFLUB.js";import{t as S}from"./CaIsQGuz.js";var C=n.extend({name:`fieldset`,style:`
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
`,classes:{root:({props:e})=>[`p-fieldset p-component`,{"p-fieldset-toggleable":e.toggleable}],legend:`p-fieldset-legend`,legendLabel:`p-fieldset-legend-label`,toggleButton:`p-fieldset-toggle-button`,toggleIcon:`p-fieldset-toggle-icon`,contentContainer:`p-fieldset-content-container`,contentWrapper:`p-fieldset-content-wrapper`,content:`p-fieldset-content`}}),w={name:`BaseFieldset`,extends:y,props:{legend:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:null,default:null}},style:C,provide(){return{$pcFieldset:this,$parentInstance:this}}},T=e({default:()=>N}),E={name:`Fieldset`,extends:w,inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data(){return{d_collapsed:this.collapsed}},watch:{collapsed(e){this.d_collapsed=e}},methods:{toggle(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.legend},dataP(){return l({toggleable:this.toggleable})}},directives:{ripple:p},components:{PlusIcon:S,MinusIcon:x}},D=[`data-p`],O=[`data-p`],k=[`id`],A=[`id`,`aria-controls`,`aria-expanded`,`aria-label`],j=[`id`,`aria-labelledby`];function M(e,n,l,d,y,x){let S=p;return _(),i(`fieldset`,v({class:e.cx(`root`),"data-p":x.dataP},e.ptmi(`root`)),[a(`legend`,v({class:e.cx(`legend`),"data-p":x.dataP},e.ptm(`legend`)),[m(e.$slots,`legend`,{toggleCallback:x.toggle},()=>[e.toggleable?c(``,!0):(_(),i(`span`,v({key:0,id:e.$id+`_header`,class:e.cx(`legendLabel`)},e.ptm(`legendLabel`)),o(e.legend),17,k)),e.toggleable?f((_(),i(`button`,v({key:1,id:e.$id+`_header`,type:`button`,"aria-controls":e.$id+`_content`,"aria-expanded":!y.d_collapsed,"aria-label":x.buttonAriaLabel,class:e.cx(`toggleButton`),onClick:n[0]||=(...e)=>x.toggle&&x.toggle(...e),onKeydown:n[1]||=(...e)=>x.onKeyDown&&x.onKeyDown(...e)},{...e.toggleButtonProps,...e.ptm(`toggleButton`)}),[m(e.$slots,e.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:y.d_collapsed,class:t(e.cx(`toggleIcon`))},()=>[(_(),s(h(y.d_collapsed?`PlusIcon`:`MinusIcon`),v({class:e.cx(`toggleIcon`)},e.ptm(`toggleIcon`)),null,16,[`class`]))]),a(`span`,v({class:e.cx(`legendLabel`)},e.ptm(`legendLabel`)),o(e.legend),17)],16,A)),[[S]]):c(``,!0)])],16,O),u(g,v({name:`p-collapsible`},e.ptm(`transition`),{persisted:``}),{default:b(()=>[f(a(`div`,v({id:e.$id+`_content`,class:e.cx(`contentContainer`),role:`region`,"aria-labelledby":e.$id+`_header`},e.ptm(`contentContainer`)),[a(`div`,v({class:e.cx(`contentWrapper`)},e.ptm(`contentWrapper`)),[a(`div`,v({class:e.cx(`content`)},e.ptm(`content`)),[m(e.$slots,`default`)],16)],16)],16,j),[[r,!y.d_collapsed]])]),_:3},16)],16,D)}var N=d(E,[[`render`,M]]);export{T as n,C as r,N as t};