//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./gw4eq4RD.js";import{t as n}from"./khsdK3sM.js";import{t as r}from"./Ds54Rgh3.js";import{t as i}from"./DPgRrfns.js";import{t as a}from"./CmUEW0Vp.js";import{Ar as o,B as s,Gn as c,Nr as l,Rn as u,Un as d,Wn as f,Yn as p,_ as m,dr as h,fr as g,hr as _,lr as v,nr as y,s as b,yr as x}from"#entry";var S=s.extend({name:`accordion`,style:`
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
`,classes:{root:`p-accordion p-component`}}),C={name:`BaseAccordion`,extends:b,props:{value:{type:[String,Number,Array],default:void 0},multiple:{type:Boolean,default:!1},lazy:{type:Boolean,default:!1},tabindex:{type:Number,default:0},selectOnFocus:{type:Boolean,default:!1},expandIcon:{type:String,default:void 0},collapseIcon:{type:String,default:void 0},activeIndex:{type:[Number,Array],default:null}},style:S,provide(){return{$pcAccordion:this,$parentInstance:this}}},w=e({default:()=>D}),T={name:`Accordion`,extends:C,inheritAttrs:!1,emits:[`update:value`,`update:activeIndex`,`tab-open`,`tab-close`,`tab-click`],data(){return{d_value:this.value}},watch:{value(e){this.d_value=e},activeIndex:{immediate:!0,handler(e){this.hasAccordionTab&&(this.d_value=this.multiple?e?.map(String):e?.toString())}}},methods:{isItemActive(e){return this.multiple?this.d_value?.includes(e):this.d_value===e},updateValue(e){let t=this.isItemActive(e);this.multiple?t?this.d_value=this.d_value.filter(t=>t!==e):this.d_value?this.d_value.push(e):this.d_value=[e]:this.d_value=t?null:e,this.$emit(`update:value`,this.d_value),this.$emit(`update:activeIndex`,this.multiple?this.d_value?.map(Number):Number(this.d_value)),this.$emit(t?`tab-close`:`tab-open`,{originalEvent:void 0,index:Number(e)})},isAccordionTab(e){return e.type.name===`AccordionTab`},getTabProp(e,t){return e.props?e.props[t]:void 0},getKey(e,t){return this.getTabProp(e,`header`)||t},getHeaderPT(e,t){return{root:y({onClick:e=>this.onTabClick(e,t)},this.getTabProp(e,`headerProps`),this.getTabPT(e,`header`,t)),toggleicon:y(this.getTabProp(e,`headeractionprops`),this.getTabPT(e,`headeraction`,t))}},getContentPT(e,t){return{root:y(this.getTabProp(e,`contentProps`),this.getTabPT(e,`toggleablecontent`,t)),transition:this.getTabPT(e,`transition`,t),content:this.getTabPT(e,`content`,t)}},getTabPT(e,t,n){let r=this.tabs.length,i={props:e.props||{},parent:{instance:this,props:this.$props,state:this.$data},context:{index:n,count:r,first:n===0,last:n===r-1,active:this.isItemActive(`${n}`)}};return y(this.ptm(`accordiontab.${t}`,i),this.ptmo(this.getTabProp(e,`pt`),t,i))},onTabClick(e,t){this.$emit(`tab-click`,{originalEvent:e,index:t})}},computed:{tabs(){return this.$slots.default().reduce((e,t)=>(this.isAccordionTab(t)?e.push(t):t.children&&t.children instanceof Array&&t.children.forEach(t=>{this.isAccordionTab(t)&&e.push(t)}),e),[])},hasAccordionTab(){return this.tabs.length}},components:{AccordionPanel:a,AccordionHeader:i,AccordionContent:r,ChevronUpIcon:n,ChevronRightIcon:t}};function E(e,t,n,s,m,b){return v(),c(`div`,y({class:e.cx(`root`)},e.ptmi(`root`)),[b.hasAccordionTab?(v(!0),c(u,{key:0},h(b.tabs,(t,n)=>(v(),d(a,{key:b.getKey(t,n),value:`${n}`,pt:{root:b.getTabPT(t,`root`,n)},disabled:b.getTabProp(t,`disabled`)},{default:x(()=>[p(i,{class:o(b.getTabProp(t,`headerClass`)),pt:b.getHeaderPT(t,n)},{toggleicon:x(r=>[r.active?(v(),d(_(e.$slots.collapseicon?e.$slots.collapseicon:e.collapseIcon?`span`:`ChevronDownIcon`),y({key:0,class:[e.collapseIcon,r.class],"aria-hidden":`true`},{ref_for:!0},b.getTabPT(t,`headericon`,n)),null,16,[`class`])):(v(),d(_(e.$slots.expandicon?e.$slots.expandicon:e.expandIcon?`span`:`ChevronUpIcon`),y({key:1,class:[e.expandIcon,r.class],"aria-hidden":`true`},{ref_for:!0},b.getTabPT(t,`headericon`,n)),null,16,[`class`]))]),default:x(()=>[t.children&&t.children.headericon?(v(),d(_(t.children.headericon),{key:0,isTabActive:b.isItemActive(`${n}`),active:b.isItemActive(`${n}`),index:n},null,8,[`isTabActive`,`active`,`index`])):f(``,!0),t.props&&t.props.header?(v(),c(`span`,y({key:1,ref_for:!0},b.getTabPT(t,`headertitle`,n)),l(t.props.header),17)):f(``,!0),t.children&&t.children.header?(v(),d(_(t.children.header),{key:2})):f(``,!0)]),_:2},1032,[`class`,`pt`]),p(r,{pt:b.getContentPT(t,n)},{default:x(()=>[(v(),d(_(t)))]),_:2},1032,[`pt`])]),_:2},1032,[`value`,`pt`,`disabled`]))),128)):g(e.$slots,`default`,{},void 0,void 0,1)],16)}var D=m(T,[[`render`,E]]);export{w as n,S as r,D as t};