import{n as e}from"./hePW80VL.js";import{B as t,Ft as n,Mt as r,Q as i,R as a,V as o,W as s,d as c,f as l,k as u,p as d,r as f,y as p}from"./C0jfPRRZ.js";import{r as m,t as h}from"./BEu0NvCe.js";import{t as g}from"./BDNMzG2s.js";import{t as _}from"./DtbMz8G-.js";import{t as v}from"./BbzrSm_K.js";import{t as y}from"./SgxSXEne.js";import{t as b}from"./BlFShyAb.js";import{t as x}from"./B8lfV0MI.js";var S=m.extend({name:`accordion`,style:`
    .p-accordionpanel {
        display: flex;
        flex-direction: column;
        border-style: solid;
        border-width: dt('accordion.panel.border.width');
        border-color: dt('accordion.panel.border.color');
    }

    .p-accordionheader {
        all: unset;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: dt('accordion.header.padding');
        color: dt('accordion.header.color');
        background: dt('accordion.header.background');
        border-style: solid;
        border-width: dt('accordion.header.border.width');
        border-color: dt('accordion.header.border.color');
        font-weight: dt('accordion.header.font.weight');
        border-radius: dt('accordion.header.border.radius');
        transition:
            background dt('accordion.transition.duration'),
            color dt('accordion.transition.duration'),
            outline-color dt('accordion.transition.duration'),
            box-shadow dt('accordion.transition.duration');
        outline-color: transparent;
    }

    .p-accordionpanel:first-child > .p-accordionheader {
        border-width: dt('accordion.header.first.border.width');
        border-start-start-radius: dt('accordion.header.first.top.border.radius');
        border-start-end-radius: dt('accordion.header.first.top.border.radius');
    }

    .p-accordionpanel:last-child > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.bottom.border.radius');
    }

    .p-accordionpanel:last-child.p-accordionpanel-active > .p-accordionheader {
        border-end-start-radius: dt('accordion.header.last.active.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.active.bottom.border.radius');
    }

    .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.color');
    }

    .p-accordionpanel:not(.p-disabled) .p-accordionheader:focus-visible {
        box-shadow: dt('accordion.header.focus.ring.shadow');
        outline: dt('accordion.header.focus.ring.width') dt('accordion.header.focus.ring.style') dt('accordion.header.focus.ring.color');
        outline-offset: dt('accordion.header.focus.ring.offset');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) > .p-accordionheader:hover {
        background: dt('accordion.header.hover.background');
        color: dt('accordion.header.hover.color');
    }

    .p-accordionpanel:not(.p-accordionpanel-active):not(.p-disabled) .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader {
        background: dt('accordion.header.active.background');
        color: dt('accordion.header.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover {
        background: dt('accordion.header.active.hover.background');
        color: dt('accordion.header.active.hover.color');
    }

    .p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader:hover .p-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.hover.color');
    }

    .p-accordioncontent {
        display: grid;
        grid-template-rows: 1fr;
    }

    .p-accordioncontent-wrapper {
        min-height: 0;
    }

    .p-accordioncontent-content {
        border-style: solid;
        border-width: dt('accordion.content.border.width');
        border-color: dt('accordion.content.border.color');
        background-color: dt('accordion.content.background');
        color: dt('accordion.content.color');
        padding: dt('accordion.content.padding');
    }
`,classes:{root:`p-accordion p-component`}}),C={name:`BaseAccordion`,extends:h,props:{value:{type:[String,Number,Array],default:void 0},multiple:{type:Boolean,default:!1},lazy:{type:Boolean,default:!1},tabindex:{type:Number,default:0},selectOnFocus:{type:Boolean,default:!1},expandIcon:{type:String,default:void 0},collapseIcon:{type:String,default:void 0},activeIndex:{type:[Number,Array],default:null}},style:S,provide(){return{$pcAccordion:this,$parentInstance:this}}},w=e({default:()=>D}),T={name:`Accordion`,extends:C,inheritAttrs:!1,emits:[`update:value`,`update:activeIndex`,`tab-open`,`tab-close`,`tab-click`],data(){return{d_value:this.value}},watch:{value(e){this.d_value=e},activeIndex:{immediate:!0,handler(e){this.hasAccordionTab&&(this.d_value=this.multiple?e?.map(String):e?.toString())}}},methods:{isItemActive(e){return this.multiple?this.d_value?.includes(e):this.d_value===e},updateValue(e){let t=this.isItemActive(e);this.multiple?t?this.d_value=this.d_value.filter(t=>t!==e):this.d_value?this.d_value.push(e):this.d_value=[e]:this.d_value=t?null:e,this.$emit(`update:value`,this.d_value),this.$emit(`update:activeIndex`,this.multiple?this.d_value?.map(Number):Number(this.d_value)),this.$emit(t?`tab-close`:`tab-open`,{originalEvent:void 0,index:Number(e)})},isAccordionTab(e){return e.type.name===`AccordionTab`},getTabProp(e,t){return e.props?e.props[t]:void 0},getKey(e,t){return this.getTabProp(e,`header`)||t},getHeaderPT(e,t){return{root:u({onClick:e=>this.onTabClick(e,t)},this.getTabProp(e,`headerProps`),this.getTabPT(e,`header`,t)),toggleicon:u(this.getTabProp(e,`headeractionprops`),this.getTabPT(e,`headeraction`,t))}},getContentPT(e,t){return{root:u(this.getTabProp(e,`contentProps`),this.getTabPT(e,`toggleablecontent`,t)),transition:this.getTabPT(e,`transition`,t),content:this.getTabPT(e,`content`,t)}},getTabPT(e,t,n){let r=this.tabs.length,i={props:e.props||{},parent:{instance:this,props:this.$props,state:this.$data},context:{index:n,count:r,first:n===0,last:n===r-1,active:this.isItemActive(`${n}`)}};return u(this.ptm(`accordiontab.${t}`,i),this.ptmo(this.getTabProp(e,`pt`),t,i))},onTabClick(e,t){this.$emit(`tab-click`,{originalEvent:e,index:t})}},computed:{tabs(){return this.$slots.default().reduce((e,t)=>(this.isAccordionTab(t)?e.push(t):t.children&&t.children instanceof Array&&t.children.forEach(t=>{this.isAccordionTab(t)&&e.push(t)}),e),[])},hasAccordionTab(){return this.tabs.length}},components:{AccordionPanel:_,AccordionHeader:b,AccordionContent:v,ChevronUpIcon:y,ChevronRightIcon:x}};function E(e,m,h,g,y,x){let S=b,C=v,w=_;return a(),d(`div`,u({class:e.cx(`root`)},e.ptmi(`root`)),[x.hasAccordionTab?(a(!0),d(f,{key:0},t(x.tabs,(t,o)=>(a(),c(w,{key:x.getKey(t,o),value:`${o}`,pt:{root:x.getTabPT(t,`root`,o)},disabled:x.getTabProp(t,`disabled`)},{default:i(()=>[p(S,{class:r(x.getTabProp(t,`headerClass`)),pt:x.getHeaderPT(t,o)},{toggleicon:i(n=>[n.active?(a(),c(s(e.$slots.collapseicon?e.$slots.collapseicon:e.collapseIcon?`span`:`ChevronDownIcon`),u({key:0,class:[e.collapseIcon,n.class],"aria-hidden":`true`},{ref_for:!0},x.getTabPT(t,`headericon`,o)),null,16,[`class`])):(a(),c(s(e.$slots.expandicon?e.$slots.expandicon:e.expandIcon?`span`:`ChevronUpIcon`),u({key:1,class:[e.expandIcon,n.class],"aria-hidden":`true`},{ref_for:!0},x.getTabPT(t,`headericon`,o)),null,16,[`class`]))]),default:i(()=>[t.children&&t.children.headericon?(a(),c(s(t.children.headericon),{key:0,isTabActive:x.isItemActive(`${o}`),active:x.isItemActive(`${o}`),index:o},null,8,[`isTabActive`,`active`,`index`])):l(``,!0),t.props&&t.props.header?(a(),d(`span`,u({key:1,ref_for:!0},x.getTabPT(t,`headertitle`,o)),n(t.props.header),17)):l(``,!0),t.children&&t.children.header?(a(),c(s(t.children.header),{key:2})):l(``,!0)]),_:2},1032,[`class`,`pt`]),p(C,{pt:x.getContentPT(t,o)},{default:i(()=>[(a(),c(s(t)))]),_:2},1032,[`pt`])]),_:2},1032,[`value`,`pt`,`disabled`]))),128)):o(e.$slots,`default`,{},void 0,void 0,1)],16)}var D=g(T,[[`render`,E]]);export{w as n,S as r,D as t};