import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,R as i,V as a,W as o,d as s,f as c,k as l,p as u,r as d,u as f}from"./C0jfPRRZ.js";import{s as p}from"./kMzrGQ2m.js";import{E as m,F as h,N as g,Y as _,r as v,t as y,ut as b}from"./BEu0NvCe.js";import{t as x}from"./BDNMzG2s.js";import{i as S}from"#entry";import{t as C}from"./B8lfV0MI.js";import{t as w}from"./BO7CJUI5.js";var T=v.extend({name:`tabview`,style:`
    .p-tabview-tablist-container {
        position: relative;
    }

    .p-tabview-scrollable > .p-tabview-tablist-container {
        overflow: hidden;
    }

    .p-tabview-tablist-scroll-container {
        overflow-x: auto;
        overflow-y: hidden;
        scroll-behavior: smooth;
        scrollbar-width: none;
        overscroll-behavior: contain auto;
    }

    .p-tabview-tablist-scroll-container::-webkit-scrollbar {
        display: none;
    }

    .p-tabview-tablist {
        display: flex;
        margin: 0;
        padding: 0;
        list-style-type: none;
        flex: 1 1 auto;
        background: dt('tabview.tab.list.background');
        border: 1px solid dt('tabview.tab.list.border.color');
        border-width: 0 0 1px 0;
        position: relative;
    }

    .p-tabview-tab-header {
        cursor: pointer;
        user-select: none;
        display: flex;
        align-items: center;
        text-decoration: none;
        position: relative;
        overflow: hidden;
        border-style: solid;
        border-width: 0 0 1px 0;
        border-color: transparent transparent dt('tabview.tab.border.color') transparent;
        color: dt('tabview.tab.color');
        padding: 1rem 1.125rem;
        font-weight: 600;
        border-top-right-radius: dt('border.radius.md');
        border-top-left-radius: dt('border.radius.md');
        transition:
            color dt('tabview.transition.duration'),
            outline-color dt('tabview.transition.duration');
        margin: 0 0 -1px 0;
        outline-color: transparent;
    }

    .p-tabview-tablist-item:not(.p-disabled) .p-tabview-tab-header:focus-visible {
        outline: dt('focus.ring.width') dt('focus.ring.style') dt('focus.ring.color');
        outline-offset: -1px;
    }

    .p-tabview-tablist-item:not(.p-highlight):not(.p-disabled):hover > .p-tabview-tab-header {
        color: dt('tabview.tab.hover.color');
    }

    .p-tabview-tablist-item.p-highlight > .p-tabview-tab-header {
        color: dt('tabview.tab.active.color');
    }

    .p-tabview-tab-title {
        line-height: 1;
        white-space: nowrap;
    }

    .p-tabview-next-button,
    .p-tabview-prev-button {
        position: absolute;
        top: 0;
        margin: 0;
        padding: 0;
        z-index: 2;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('tabview.nav.button.background');
        color: dt('tabview.nav.button.color');
        width: 2.5rem;
        border-radius: 0;
        outline-color: transparent;
        transition:
            color dt('tabview.transition.duration'),
            outline-color dt('tabview.transition.duration');
        box-shadow: dt('tabview.nav.button.shadow');
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .p-tabview-next-button:focus-visible,
    .p-tabview-prev-button:focus-visible {
        outline: dt('focus.ring.width') dt('focus.ring.style') dt('focus.ring.color');
        outline-offset: dt('focus.ring.offset');
    }

    .p-tabview-next-button:hover,
    .p-tabview-prev-button:hover {
        color: dt('tabview.nav.button.hover.color');
    }

    .p-tabview-prev-button {
        left: 0;
    }

    .p-tabview-next-button {
        right: 0;
    }

    .p-tabview-panels {
        background: dt('tabview.tab.panel.background');
        color: dt('tabview.tab.panel.color');
        padding: 0.875rem 1.125rem 1.125rem 1.125rem;
    }

    .p-tabview-ink-bar {
        z-index: 1;
        display: block;
        position: absolute;
        bottom: -1px;
        height: 1px;
        background: dt('tabview.tab.active.border.color');
        transition: 250ms cubic-bezier(0.35, 0, 0.25, 1);
    }
`,classes:{root:({props:e})=>[`p-tabview p-component`,{"p-tabview-scrollable":e.scrollable}],navContainer:`p-tabview-tablist-container`,prevButton:`p-tabview-prev-button`,navContent:`p-tabview-tablist-scroll-container`,nav:`p-tabview-tablist`,tab:{header:({instance:e,tab:t,index:n})=>[`p-tabview-tablist-item`,e.getTabProp(t,`headerClass`),{"p-tabview-tablist-item-active":e.d_activeIndex===n,"p-disabled":e.getTabProp(t,`disabled`)}],headerAction:`p-tabview-tab-header`,headerTitle:`p-tabview-tab-title`,content:({instance:e,tab:t})=>[`p-tabview-panel`,e.getTabProp(t,`contentClass`)]},inkbar:`p-tabview-ink-bar`,nextButton:`p-tabview-next-button`,panelContainer:`p-tabview-panels`}}),E={name:`BaseTabView`,extends:y,props:{activeIndex:{type:Number,default:0},lazy:{type:Boolean,default:!1},scrollable:{type:Boolean,default:!1},tabindex:{type:Number,default:0},selectOnFocus:{type:Boolean,default:!1},prevButtonProps:{type:null,default:null},nextButtonProps:{type:null,default:null},prevIcon:{type:String,default:void 0},nextIcon:{type:String,default:void 0}},style:T,provide(){return{$pcTabs:void 0,$pcTabView:this,$parentInstance:this}}},D=e({default:()=>F}),O={name:`TabView`,extends:E,inheritAttrs:!1,emits:[`update:activeIndex`,`tab-change`,`tab-click`],data(){return{d_activeIndex:this.activeIndex,isPrevButtonDisabled:!0,isNextButtonDisabled:!1}},watch:{activeIndex(e){this.d_activeIndex=e,this.scrollInView({index:e})}},mounted(){console.warn(`Deprecated since v4. Use Tabs component instead.`),this.updateInkBar(),this.scrollable&&this.updateButtonState()},updated(){this.updateInkBar(),this.scrollable&&this.updateButtonState()},methods:{isTabPanel(e){return e.type.name===`TabPanel`},isTabActive(e){return this.d_activeIndex===e},getTabProp(e,t){return e.props?e.props[t]:void 0},getKey(e,t){return this.getTabProp(e,`header`)||t},getTabHeaderActionId(e){return`${this.$id}_${e}_header_action`},getTabContentId(e){return`${this.$id}_${e}_content`},getTabPT(e,t,n){let r=this.tabs.length,i={props:e.props,parent:{instance:this,props:this.$props,state:this.$data},context:{index:n,count:r,first:n===0,last:n===r-1,active:this.isTabActive(n)}};return l(this.ptm(`tabpanel.${t}`,{tabpanel:i}),this.ptm(`tabpanel.${t}`,i),this.ptmo(this.getTabProp(e,`pt`),t,i))},onScroll(e){this.scrollable&&this.updateButtonState(),e.preventDefault()},onPrevButtonClick(){let e=this.$refs.content,t=h(e),n=e.scrollLeft-t;e.scrollLeft=n<=0?0:n},onNextButtonClick(){let e=this.$refs.content,t=h(e)-this.getVisibleButtonWidths(),n=e.scrollLeft+t,r=e.scrollWidth-t;e.scrollLeft=n>=r?r:n},onTabClick(e,t,n){this.changeActiveIndex(e,t,n),this.$emit(`tab-click`,{originalEvent:e,index:n})},onTabKeyDown(e,t,n){switch(e.code){case`ArrowLeft`:this.onTabArrowLeftKey(e);break;case`ArrowRight`:this.onTabArrowRightKey(e);break;case`Home`:this.onTabHomeKey(e);break;case`End`:this.onTabEndKey(e);break;case`PageDown`:this.onPageDownKey(e);break;case`PageUp`:this.onPageUpKey(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onTabEnterKey(e,t,n)}},onTabArrowRightKey(e){let t=this.findNextHeaderAction(e.target.parentElement);t?this.changeFocusedTab(e,t):this.onTabHomeKey(e),e.preventDefault()},onTabArrowLeftKey(e){let t=this.findPrevHeaderAction(e.target.parentElement);t?this.changeFocusedTab(e,t):this.onTabEndKey(e),e.preventDefault()},onTabHomeKey(e){let t=this.findFirstHeaderAction();this.changeFocusedTab(e,t),e.preventDefault()},onTabEndKey(e){let t=this.findLastHeaderAction();this.changeFocusedTab(e,t),e.preventDefault()},onPageDownKey(e){this.scrollInView({index:this.$refs.nav.children.length-2}),e.preventDefault()},onPageUpKey(e){this.scrollInView({index:0}),e.preventDefault()},onTabEnterKey(e,t,n){this.changeActiveIndex(e,t,n),e.preventDefault()},findNextHeaderAction(e,t=!1){let n=t?e:e.nextElementSibling;return n?g(n,`data-p-disabled`)||g(n,`data-pc-section`)===`inkbar`?this.findNextHeaderAction(n):b(n,`[data-pc-section="headeraction"]`):null},findPrevHeaderAction(e,t=!1){let n=t?e:e.previousElementSibling;return n?g(n,`data-p-disabled`)||g(n,`data-pc-section`)===`inkbar`?this.findPrevHeaderAction(n):b(n,`[data-pc-section="headeraction"]`):null},findFirstHeaderAction(){return this.findNextHeaderAction(this.$refs.nav.firstElementChild,!0)},findLastHeaderAction(){return this.findPrevHeaderAction(this.$refs.nav.lastElementChild,!0)},changeActiveIndex(e,t,n){!this.getTabProp(t,`disabled`)&&this.d_activeIndex!==n&&(this.d_activeIndex=n,this.$emit(`update:activeIndex`,n),this.$emit(`tab-change`,{originalEvent:e,index:n}),this.scrollInView({index:n}))},changeFocusedTab(e,t){if(t&&(_(t),this.scrollInView({element:t}),this.selectOnFocus)){let n=parseInt(t.parentElement.dataset.pcIndex,10),r=this.tabs[n];this.changeActiveIndex(e,r,n)}},scrollInView({element:e,index:t=-1}){let n=e||this.$refs.nav.children[t];n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`})},updateInkBar(){let e=this.$refs.nav.children[this.d_activeIndex];this.$refs.inkbar.style.width=h(e)+`px`,this.$refs.inkbar.style.left=m(e).left-m(this.$refs.nav).left+`px`},updateButtonState(){let e=this.$refs.content,{scrollLeft:t,scrollWidth:n}=e,r=h(e);this.isPrevButtonDisabled=t===0,this.isNextButtonDisabled=parseInt(t)===n-r},getVisibleButtonWidths(){let{prevBtn:e,nextBtn:t}=this.$refs;return[e,t].reduce((e,t)=>t?e+h(t):e,0)}},computed:{tabs(){return this.$slots.default().reduce((e,t)=>(this.isTabPanel(t)?e.push(t):t.children&&t.children instanceof Array&&t.children.forEach(t=>{this.isTabPanel(t)&&e.push(t)}),e),[])},prevButtonAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.previous:void 0},nextButtonAriaLabel(){return this.$primevue.config.locale.aria?this.$primevue.config.locale.aria.next:void 0}},directives:{ripple:S},components:{ChevronLeftIcon:w,ChevronRightIcon:C}},k=[`tabindex`,`aria-label`],A=[`data-p-active`,`data-p-disabled`,`data-pc-index`],j=[`id`,`tabindex`,`aria-disabled`,`aria-selected`,`aria-controls`,`onClick`,`onKeydown`],M=[`tabindex`,`aria-label`],N=[`id`,`aria-labelledby`,`data-pc-index`,`data-p-active`];function P(e,m,h,g,_,v){let y=S;return i(),u(`div`,l({class:e.cx(`root`),role:`tablist`},e.ptmi(`root`)),[f(`div`,l({class:e.cx(`navContainer`)},e.ptm(`navContainer`)),[e.scrollable&&!_.isPrevButtonDisabled?t((i(),u(`button`,l({key:0,ref:`prevBtn`,type:`button`,class:e.cx(`prevButton`),tabindex:e.tabindex,"aria-label":v.prevButtonAriaLabel,onClick:m[0]||=(...e)=>v.onPrevButtonClick&&v.onPrevButtonClick(...e)},{...e.prevButtonProps,...e.ptm(`prevButton`)},{"data-pc-group-section":`navbutton`}),[a(e.$slots,`previcon`,{},()=>[(i(),s(o(e.prevIcon?`span`:`ChevronLeftIcon`),l({"aria-hidden":`true`,class:e.prevIcon},e.ptm(`prevIcon`)),null,16,[`class`]))])],16,k)),[[y]]):c(``,!0),f(`div`,l({ref:`content`,class:e.cx(`navContent`),onScroll:m[1]||=(...e)=>v.onScroll&&v.onScroll(...e)},e.ptm(`navContent`)),[f(`ul`,l({ref:`nav`,class:e.cx(`nav`)},e.ptm(`nav`)),[(i(!0),u(d,null,n(v.tabs,(n,a)=>(i(),u(`li`,l({key:v.getKey(n,a),style:v.getTabProp(n,`headerStyle`),class:e.cx(`tab.header`,{tab:n,index:a}),role:`presentation`},{ref_for:!0},{...v.getTabProp(n,`headerProps`),...v.getTabPT(n,`root`,a),...v.getTabPT(n,`header`,a)},{"data-pc-name":`tabpanel`,"data-p-active":_.d_activeIndex===a,"data-p-disabled":v.getTabProp(n,`disabled`),"data-pc-index":a}),[t((i(),u(`a`,l({id:v.getTabHeaderActionId(a),class:e.cx(`tab.headerAction`),tabindex:v.getTabProp(n,`disabled`)||!v.isTabActive(a)?-1:e.tabindex,role:`tab`,"aria-disabled":v.getTabProp(n,`disabled`),"aria-selected":v.isTabActive(a),"aria-controls":v.getTabContentId(a),onClick:e=>v.onTabClick(e,n,a),onKeydown:e=>v.onTabKeyDown(e,n,a)},{ref_for:!0},{...v.getTabProp(n,`headerActionProps`),...v.getTabPT(n,`headerAction`,a)}),[n.props&&n.props.header?(i(),u(`span`,l({key:0,class:e.cx(`tab.headerTitle`)},{ref_for:!0},v.getTabPT(n,`headerTitle`,a)),r(n.props.header),17)):c(``,!0),n.children&&n.children.header?(i(),s(o(n.children.header),{key:1})):c(``,!0)],16,j)),[[y]])],16,A))),128)),f(`li`,l({ref:`inkbar`,class:e.cx(`inkbar`),role:`presentation`,"aria-hidden":`true`},e.ptm(`inkbar`)),null,16)],16)],16),e.scrollable&&!_.isNextButtonDisabled?t((i(),u(`button`,l({key:1,ref:`nextBtn`,type:`button`,class:e.cx(`nextButton`),tabindex:e.tabindex,"aria-label":v.nextButtonAriaLabel,onClick:m[2]||=(...e)=>v.onNextButtonClick&&v.onNextButtonClick(...e)},{...e.nextButtonProps,...e.ptm(`nextButton`)},{"data-pc-group-section":`navbutton`}),[a(e.$slots,`nexticon`,{},()=>[(i(),s(o(e.nextIcon?`span`:`ChevronRightIcon`),l({"aria-hidden":`true`,class:e.nextIcon},e.ptm(`nextIcon`)),null,16,[`class`]))])],16,M)),[[y]]):c(``,!0)],16),f(`div`,l({class:e.cx(`panelContainer`)},e.ptm(`panelContainer`)),[(i(!0),u(d,null,n(v.tabs,(n,r)=>(i(),u(d,{key:v.getKey(n,r)},[!e.lazy||v.isTabActive(r)?t((i(),u(`div`,l({key:0,id:v.getTabContentId(r),style:v.getTabProp(n,`contentStyle`),class:e.cx(`tab.content`,{tab:n}),role:`tabpanel`,"aria-labelledby":v.getTabHeaderActionId(r)},{ref_for:!0},{...v.getTabProp(n,`contentProps`),...v.getTabPT(n,`root`,r),...v.getTabPT(n,`content`,r)},{"data-pc-name":`tabpanel`,"data-pc-index":r,"data-p-active":_.d_activeIndex===r}),[(i(),s(o(n)))],16,N)),[[p,e.lazy?!0:v.isTabActive(r)]]):c(``,!0)],64))),128))],16)],16)}var F=x(O,[[`render`,P]]);export{D as n,T as r,F as t};