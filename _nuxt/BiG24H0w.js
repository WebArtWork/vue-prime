//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Fn as r,Gn as i,Hn as a,Nr as o,Un as s,Wn as c,Wt as l,Yn as u,_ as d,br as f,c as p,fr as m,hr as h,jn as g,lr as _,nr as v,s as y,t as b,yr as x}from"#entry";import{t as S}from"./DHPGFLUB.js";import{t as C}from"./CaIsQGuz.js";var w=n.extend({name:`panel`,style:`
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
`,classes:{root:({props:e})=>[`p-panel p-component`,{"p-panel-toggleable":e.toggleable}],header:`p-panel-header`,title:`p-panel-title`,headerActions:`p-panel-header-actions`,pcToggleButton:`p-panel-toggle-button`,contentContainer:`p-panel-content-container`,contentWrapper:`p-panel-content-wrapper`,content:`p-panel-content`,footer:`p-panel-footer`}}),T={name:`BasePanel`,extends:y,props:{header:String,toggleable:Boolean,collapsed:Boolean,toggleButtonProps:{type:Object,default:()=>({severity:`secondary`,text:!0,rounded:!0})}},style:w,provide(){return{$pcPanel:this,$parentInstance:this}}},E=e({default:()=>N}),D={name:`Panel`,extends:T,inheritAttrs:!1,emits:[`update:collapsed`,`toggle`],data(){return{d_collapsed:this.collapsed}},watch:{collapsed(e){this.d_collapsed=e}},methods:{toggle(e){this.d_collapsed=!this.d_collapsed,this.$emit(`update:collapsed`,this.d_collapsed),this.$emit(`toggle`,{originalEvent:e,value:this.d_collapsed})},onKeyDown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggle(e),e.preventDefault())}},computed:{buttonAriaLabel(){return this.toggleButtonProps&&this.toggleButtonProps.ariaLabel?this.toggleButtonProps.ariaLabel:this.header},dataP(){return l({toggleable:this.toggleable})}},components:{PlusIcon:C,MinusIcon:S,Button:b},directives:{ripple:p}},O=[`data-p`],k=[`data-p`],A=[`id`],j=[`id`,`aria-labelledby`];function M(e,n,l,d,p,y){return _(),i(`div`,v({class:e.cx(`root`),"data-p":y.dataP},e.ptmi(`root`)),[a(`div`,v({class:e.cx(`header`),"data-p":y.dataP},e.ptm(`header`)),[m(e.$slots,`header`,{id:e.$id+`_header`,class:t(e.cx(`title`)),collapsed:p.d_collapsed},()=>[e.header?(_(),i(`span`,v({key:0,id:e.$id+`_header`,class:e.cx(`title`)},e.ptm(`title`)),o(e.header),17,A)):c(``,!0)]),a(`div`,v({class:e.cx(`headerActions`)},e.ptm(`headerActions`)),[m(e.$slots,`icons`),e.toggleable?m(e.$slots,`togglebutton`,{collapsed:p.d_collapsed,toggleCallback:e=>y.toggle(e),keydownCallback:e=>y.onKeyDown(e)},()=>[u(b,v({id:e.$id+`_header`,class:e.cx(`pcToggleButton`),"aria-label":y.buttonAriaLabel,"aria-controls":e.$id+`_content`,"aria-expanded":!p.d_collapsed,unstyled:e.unstyled,onClick:n[0]||=e=>y.toggle(e),onKeydown:n[1]||=e=>y.onKeyDown(e)},e.toggleButtonProps,{pt:e.ptm(`pcToggleButton`)}),{icon:x(t=>[m(e.$slots,e.$slots.toggleicon?`toggleicon`:`togglericon`,{collapsed:p.d_collapsed},()=>[(_(),s(h(p.d_collapsed?`PlusIcon`:`MinusIcon`),v({class:t.class},e.ptm(`pcToggleButton`).icon),null,16,[`class`]))])]),_:3},16,[`id`,`class`,`aria-label`,`aria-controls`,`aria-expanded`,`unstyled`,`pt`])],void 0,0):c(``,!0)],16)],16,k),u(g,v({name:`p-collapsible`},e.ptm(`transition`),{persisted:``}),{default:x(()=>[f(a(`div`,v({id:e.$id+`_content`,class:e.cx(`contentContainer`),role:`region`,"aria-labelledby":e.$id+`_header`},e.ptm(`contentContainer`)),[a(`div`,v({class:e.cx(`contentWrapper`)},e.ptm(`contentWrapper`)),[a(`div`,v({class:e.cx(`content`)},e.ptm(`content`)),[m(e.$slots,`default`)],16),e.$slots.footer?(_(),i(`div`,v({key:0,class:e.cx(`footer`)},e.ptm(`footer`)),[m(e.$slots,`footer`)],16)):c(``,!0)],16)],16,j),[[r,!p.d_collapsed]])]),_:3},16)],16,O)}var N=d(D,[[`render`,M]]);export{E as n,w as r,N as t};