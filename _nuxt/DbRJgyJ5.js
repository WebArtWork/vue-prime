import{n as e}from"./hePW80VL.js";import{$ as t,Ft as n,Mt as r,Q as i,R as a,V as o,W as s,d as c,f as l,k as u,p as d,u as f,y as p}from"./C0jfPRRZ.js";import{s as m,t as h}from"./kMzrGQ2m.js";import{r as g,t as _}from"./BEu0NvCe.js";import{t as v}from"./CRHlWn3X.js";import{t as y}from"./BDNMzG2s.js";import{i as b,t as x}from"#entry";import{t as S}from"./DIU2YFzf.js";import{t as C}from"./BcWOk_pi.js";var w=g.extend({name:`panel`,style:`
    .p-panel {
        display: block;
        border: 1px solid dt('panel.border.color');
        border-radius: dt('panel.border.radius');
        background: dt('panel.background');
        color: dt('panel.color');
    }

    .p-panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: dt('panel.header.padding');
        background: dt('panel.header.background');
        color: dt('panel.header.color');
        border-style: solid;
        border-width: dt('panel.header.border.width');
        border-color: dt('panel.header.border.color');
        border-radius: dt('panel.header.border.radius');
    }

    .p-panel-toggleable .p-panel-header {
        padding: dt('panel.toggleable.header.padding');
    }

    .p-panel-title {
        line-height: 1;
        font-weight: dt('panel.title.font.weight');
    }

    .p-panel-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-panel-content-wrapper {
        min-height: 0;
    }

    .p-panel-content {
        padding: dt('panel.content.padding');
    }

    .p-panel-footer {
        padding: dt('panel.footer.padding');
    }
`,classes:{root:({props:e})=>[`p-panel p-component`,{"p-panel-toggleable":e.toggleable}],header:`p-panel-header`,title:`p-panel-title`,headerActions:`p-panel-header-actions`,pcToggleButton:`p-panel-toggle-button`,contentContainer:`p-panel-content-container`,contentWrapper:`p-panel-content-wrapper`,content:`p-panel-content`,footer:`p-panel-footer`}}),T={name:`BasePanel`,extends:_,props:{header:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:Object,default:()=>({severity:`secondary`,text:!0,rounded:!0})}},style:w,provide(){return{$pcPanel:this,$parentInstance:this}}},E=e({default:()=>N}),D={name:`Panel`,extends:T,inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data(){return{d_collapsed:this.collapsed}},watch:{collapsed(e){this.d_collapsed=e}},methods:{toggle(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.header},dataP(){return v({toggleable:this.toggleable})}},components:{PlusIcon:S,MinusIcon:C,Button:x},directives:{ripple:b}},O=[`data-p`],k=[`data-p`],A=[`id`],j=[`id`,`aria-labelledby`];function M(e,g,_,v,y,b){let S=x;return a(),d(`div`,u({class:e.cx(`root`),"data-p":b.dataP},e.ptmi(`root`)),[f(`div`,u({class:e.cx(`header`),"data-p":b.dataP},e.ptm(`header`)),[o(e.$slots,`header`,{id:e.$id+`_header`,class:r(e.cx(`title`)),collapsed:y.d_collapsed},()=>[e.header?(a(),d(`span`,u({key:0,id:e.$id+`_header`,class:e.cx(`title`)},e.ptm(`title`)),n(e.header),17,A)):l(``,!0)]),f(`div`,u({class:e.cx(`headerActions`)},e.ptm(`headerActions`)),[o(e.$slots,`icons`),e.toggleable?o(e.$slots,`togglebutton`,{collapsed:y.d_collapsed,toggleCallback:e=>b.toggle(e),keydownCallback:e=>b.onKeyDown(e)},()=>[p(S,u({id:e.$id+`_header`,class:e.cx(`pcToggleButton`),"aria-label":b.buttonAriaLabel,"aria-controls":e.$id+`_content`,"aria-expanded":!y.d_collapsed,unstyled:e.unstyled,onClick:g[0]||=e=>b.toggle(e),onKeydown:g[1]||=e=>b.onKeyDown(e)},e.toggleButtonProps,{pt:e.ptm(`pcToggleButton`)}),{icon:i(t=>[o(e.$slots,e.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:y.d_collapsed},()=>[(a(),c(s(y.d_collapsed?`PlusIcon`:`MinusIcon`),u({class:t.class},e.ptm(`pcToggleButton`).icon),null,16,[`class`]))])]),_:3},16,[`id`,`class`,`aria-label`,`aria-controls`,`aria-expanded`,`unstyled`,`pt`])],void 0,0):l(``,!0)],16)],16,k),p(h,u({name:`p-collapsible`},e.ptm(`transition`)),{default:i(()=>[t(f(`div`,u({id:e.$id+`_content`,class:e.cx(`contentContainer`),role:`region`,"aria-labelledby":e.$id+`_header`},e.ptm(`contentContainer`)),[f(`div`,u({class:e.cx(`contentWrapper`)},e.ptm(`contentWrapper`)),[f(`div`,u({class:e.cx(`content`)},e.ptm(`content`)),[o(e.$slots,`default`)],16),e.$slots.footer?(a(),d(`div`,u({key:0,class:e.cx(`footer`)},e.ptm(`footer`)),[o(e.$slots,`footer`)],16)):l(``,!0)],16)],16,j),[[m,!y.d_collapsed]])]),_:3},16)],16,O)}var N=y(D,[[`render`,M]]);export{E as n,w as r,N as t};