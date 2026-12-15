//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Ct as n,Gn as r,Hn as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,dr as d,hr as f,jr as p,lr as m,nr as h,pr as g,s as _}from"#entry";import{t as v}from"./BIC9gvSc.js";import{t as y}from"./khsdK3sM.js";var b=t.extend({name:`organizationchart`,style:`
    .p-organizationchart-table {
        border-spacing: 0;
        border-collapse: separate;
        margin: 0 auto;
    }

    .p-organizationchart-table > tbody > tr > td {
        text-align: center;
        vertical-align: top;
        padding: 0 dt('organizationchart.gutter');
    }

    .p-organizationchart-node {
        display: inline-block;
        position: relative;
        border: 1px solid dt('organizationchart.node.border.color');
        background: dt('organizationchart.node.background');
        color: dt('organizationchart.node.color');
        padding: dt('organizationchart.node.padding');
        border-radius: dt('organizationchart.node.border.radius');
        transition:
            background dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node:has(.p-organizationchart-node-toggle-button) {
        padding: dt('organizationchart.node.toggleable.padding');
    }

    .p-organizationchart-node.p-organizationchart-node-selectable:not(.p-organizationchart-node-selected):hover {
        background: dt('organizationchart.node.hover.background');
        color: dt('organizationchart.node.hover.color');
    }

    .p-organizationchart-node-selected {
        background: dt('organizationchart.node.selected.background');
        color: dt('organizationchart.node.selected.color');
    }

    .p-organizationchart-node-toggle-button {
        position: absolute;
        inset-block-end: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        margin-inline-start: calc(-1 * calc(dt('organizationchart.node.toggle.button.size') / 2));
        z-index: 2;
        inset-inline-start: 50%;
        user-select: none;
        cursor: pointer;
        width: dt('organizationchart.node.toggle.button.size');
        height: dt('organizationchart.node.toggle.button.size');
        text-decoration: none;
        background: dt('organizationchart.node.toggle.button.background');
        color: dt('organizationchart.node.toggle.button.color');
        border-radius: dt('organizationchart.node.toggle.button.border.radius');
        border: 1px solid dt('organizationchart.node.toggle.button.border.color');
        display: inline-flex;
        justify-content: center;
        align-items: center;
        outline-color: transparent;
        transition:
            background dt('organizationchart.transition.duration'),
            color dt('organizationchart.transition.duration'),
            border-color dt('organizationchart.transition.duration'),
            outline-color dt('organizationchart.transition.duration'),
            box-shadow dt('organizationchart.transition.duration');
    }

    .p-organizationchart-node-toggle-button:hover {
        background: dt('organizationchart.node.toggle.button.hover.background');
        color: dt('organizationchart.node.toggle.button.hover.color');
    }

    .p-organizationchart-node-toggle-button:focus-visible {
        box-shadow: dt('organizationchart.node.toggle.button.focus.ring.shadow');
        outline: dt('organizationchart.node.toggle.button.focus.ring.width') dt('organizationchart.node.toggle.button.focus.ring.style') dt('organizationchart.node.toggle.button.focus.ring.color');
        outline-offset: dt('organizationchart.node.toggle.button.focus.ring.offset');
    }

    .p-organizationchart-node-toggle-button-icon {
        position: relative;
        inset-block-start: 1px;
    }

    .p-organizationchart-connector-down {
        margin: 0 auto;
        height: dt('organizationchart.connector.height');
        width: 1px;
        background: dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-right {
        border-radius: 0;
    }

    .p-organizationchart-connector-left {
        border-radius: 0;
        border-inline-end: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-connector-top {
        border-block-start: 1px solid dt('organizationchart.connector.color');
    }

    .p-organizationchart-node-selectable {
        cursor: pointer;
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-left) {
        border-inline-end: 0 none;
    }

    .p-organizationchart-connectors :nth-last-child(1 of .p-organizationchart-connector-left) {
        border-start-end-radius: dt('organizationchart.connector.border.radius');
    }

    .p-organizationchart-connectors :nth-child(1 of .p-organizationchart-connector-right) {
        border-inline-start: 1px solid dt('organizationchart.connector.color');
        border-start-start-radius: dt('organizationchart.connector.border.radius');
    }
`,classes:{root:`p-organizationchart p-component`,table:`p-organizationchart-table`,node:({instance:e})=>[`p-organizationchart-node`,{"p-organizationchart-node-selectable":e.selectable,"p-organizationchart-node-selected":e.selected}],nodeToggleButton:({instance:e})=>[`p-organizationchart-node-toggle-button`,{"p-disabled":!e.selectable}],nodeToggleButtonIcon:`p-organizationchart-node-toggle-button-icon`,connectors:`p-organizationchart-connectors`,connectorDown:`p-organizationchart-connector-down`,connectorLeft:({index:e})=>[`p-organizationchart-connector-left`,{"p-organizationchart-connector-top":e!==0}],connectorRight:({props:e,index:t})=>[`p-organizationchart-connector-right`,{"p-organizationchart-connector-top":t!==e.node.children.length-1}],nodeChildren:`p-organizationchart-node-children`}}),x={name:`BaseOrganizationChart`,extends:_,props:{value:{type:null,default:null},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null},collapsible:{type:Boolean,default:!1},collapsedKeys:{type:null,default:null}},style:b,provide(){return{$pcOrganizationChart:this,$parentInstance:this}}},S={name:`OrganizationChartNode`,hostName:`OrganizationChart`,extends:_,emits:[`node-click`,`node-toggle`],props:{node:{type:null,default:null},templates:{type:null,default:null},collapsible:{type:Boolean,default:!1},collapsedKeys:{type:null,default:null},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null}},methods:{getPTOptions(e){return this.ptm(e,{context:{expanded:this.expanded,selectable:this.selectable,selected:this.selected,toggleable:this.toggleable,active:this.selected}})},getNodeOptions(e,t){return this.ptm(t,{context:{lineTop:e}})},onNodeClick(e){n(e.target,`data-pc-section`,`nodetogglebutton`)||n(e.target,`data-pc-section`,`nodetogglebuttonicon`)||this.selectionMode&&this.$emit(`node-click`,this.node)},onChildNodeClick(e){this.$emit(`node-click`,e)},toggleNode(){this.$emit(`node-toggle`,this.node)},onChildNodeToggle(e){this.$emit(`node-toggle`,e)},onKeydown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&(this.toggleNode(),e.preventDefault())}},computed:{leaf(){return this.node.leaf!==!1&&!(this.node.children&&this.node.children.length)},colspan(){return this.node.children&&this.node.children.length?this.node.children.length*2:null},childStyle(){return{visibility:!this.leaf&&this.expanded?`inherit`:`hidden`}},expanded(){return this.collapsedKeys[this.node.key]===void 0},selectable(){return this.selectionMode&&this.node.selectable!==!1},selected(){return this.selectable&&this.selectionKeys&&this.selectionKeys[this.node.key]===!0},toggleable(){return this.collapsible&&this.node.collapsible!==!1&&!this.leaf}},components:{ChevronDownIcon:v,ChevronUpIcon:y}},C=[`colspan`],w=[`colspan`],T=[`colspan`];function E(e,t,n,u,_,v){let y=g(`OrganizationChartNode`,!0);return m(),r(`table`,h({class:e.cx(`table`)},e.ptm(`table`)),[i(`tbody`,p(a(e.ptm(`body`))),[n.node?(m(),r(`tr`,p(h({key:0},e.ptm(`row`))),[i(`td`,h({colspan:v.colspan},e.ptm(`cell`)),[i(`div`,h({class:[e.cx(`node`),n.node.styleClass],onClick:t[2]||=(...e)=>v.onNodeClick&&v.onNodeClick(...e)},v.getPTOptions(`node`)),[(m(),s(f(n.templates[n.node.type]||n.templates.default),{node:n.node},null,8,[`node`])),v.toggleable?(m(),r(`a`,h({key:0,tabindex:`0`,class:e.cx(`nodeToggleButton`),onClick:t[0]||=(...e)=>v.toggleNode&&v.toggleNode(...e),onKeydown:t[1]||=(...e)=>v.onKeydown&&v.onKeydown(...e)},v.getPTOptions(`nodeToggleButton`)),[n.templates.toggleicon||n.templates.togglericon?(m(),s(f(n.templates.toggleicon||n.templates.togglericon),h({key:0,expanded:v.expanded,class:e.cx(`nodeToggleButtonIcon`)},v.getPTOptions(`nodeToggleButtonIcon`)),null,16,[`expanded`,`class`])):(m(),s(f(v.expanded?`ChevronDownIcon`:`ChevronUpIcon`),h({key:1,class:e.cx(`nodeToggleButtonIcon`)},v.getPTOptions(`nodeToggleButtonIcon`)),null,16,[`class`]))],16)):c(``,!0)],16)],16,C)],16)):c(``,!0),i(`tr`,h({style:v.childStyle,class:e.cx(`connectors`)},e.ptm(`connectors`)),[i(`td`,h({colspan:v.colspan},e.ptm(`lineCell`)),[i(`div`,h({class:e.cx(`connectorDown`)},e.ptm(`connectorDown`)),null,16)],16,w)],16),i(`tr`,h({style:v.childStyle,class:e.cx(`connectors`)},e.ptm(`connectors`)),[n.node.children&&n.node.children.length===1?(m(),r(`td`,h({key:0,colspan:v.colspan},e.ptm(`lineCell`)),[i(`div`,h({class:e.cx(`connectorDown`)},e.ptm(`connectorDown`)),null,16)],16,T)):c(``,!0),n.node.children&&n.node.children.length>1?(m(!0),r(o,{key:1},d(n.node.children,(t,a)=>(m(),r(o,{key:t.key},[i(`td`,h({class:e.cx(`connectorLeft`,{index:a})},{ref_for:!0},v.getNodeOptions(a!==0,`connectorLeft`)),`\xA0`,16),i(`td`,h({class:e.cx(`connectorRight`,{index:a})},{ref_for:!0},v.getNodeOptions(a!==n.node.children.length-1,`connectorRight`)),`\xA0`,16)],64))),128)):c(``,!0)],16),i(`tr`,h({style:v.childStyle,class:e.cx(`nodeChildren`)},e.ptm(`nodeChildren`)),[(m(!0),r(o,null,d(n.node.children,t=>(m(),r(`td`,h({key:t.key,colspan:`2`},{ref_for:!0},e.ptm(`nodeCell`)),[l(y,{node:t,templates:n.templates,collapsedKeys:n.collapsedKeys,onNodeToggle:v.onChildNodeToggle,collapsible:n.collapsible,selectionMode:n.selectionMode,selectionKeys:n.selectionKeys,onNodeClick:v.onChildNodeClick,pt:e.pt,unstyled:e.unstyled},null,8,[`node`,`templates`,`collapsedKeys`,`onNodeToggle`,`collapsible`,`selectionMode`,`selectionKeys`,`onNodeClick`,`pt`,`unstyled`])],16))),128))],16)],16)],16)}var D=u(S,[[`render`,E]]),O=e({default:()=>j}),k={name:`OrganizationChart`,extends:x,inheritAttrs:!1,emits:[`node-unselect`,`node-select`,`update:selectionKeys`,`node-expand`,`node-collapse`,`update:collapsedKeys`],data(){return{d_collapsedKeys:this.collapsedKeys||{}}},watch:{collapsedKeys(e){this.d_collapsedKeys=e}},methods:{onNodeClick(e){let t=e.key;if(this.selectionMode){let n=this.selectionKeys?{...this.selectionKeys}:{};n[t]?(delete n[t],this.$emit(`node-unselect`,e)):(this.selectionMode===`single`&&(n={}),n[t]=!0,this.$emit(`node-select`,e)),this.$emit(`update:selectionKeys`,n)}},onNodeToggle(e){let t=e.key;this.d_collapsedKeys[t]?(delete this.d_collapsedKeys[t],this.$emit(`node-expand`,e)):(this.d_collapsedKeys[t]=!0,this.$emit(`node-collapse`,e)),this.d_collapsedKeys={...this.d_collapsedKeys},this.$emit(`update:collapsedKeys`,this.d_collapsedKeys)}},components:{OrganizationChartNode:D}};function A(e,t,n,i,a,o){let s=g(`OrganizationChartNode`);return m(),r(`div`,h({class:e.cx(`root`)},e.ptmi(`root`)),[l(s,{node:e.value,templates:e.$slots,onNodeToggle:o.onNodeToggle,collapsedKeys:a.d_collapsedKeys,collapsible:e.collapsible,onNodeClick:o.onNodeClick,selectionMode:e.selectionMode,selectionKeys:e.selectionKeys,pt:e.pt,unstyled:e.unstyled},null,8,[`node`,`templates`,`onNodeToggle`,`collapsedKeys`,`collapsible`,`onNodeClick`,`selectionMode`,`selectionKeys`,`pt`,`unstyled`])],16)}var j=u(k,[[`render`,A]]);export{O as n,b as r,j as t};