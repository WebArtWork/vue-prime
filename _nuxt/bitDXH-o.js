//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Bt as r,Gn as i,Hn as a,Ht as o,Jn as s,Ln as c,Nr as l,Rn as u,Un as d,Wn as f,Wt as p,Y as m,Yn as h,_ as g,a as _,br as v,c as y,dr as b,dt as x,fr as S,hr as C,jn as w,lr as T,nr as E,pr as D,rn as O,s as k,un as A,wr as j,xt as M,yr as N}from"#entry";import{t as P}from"./C4jo01SK.js";import{t as F}from"./DNhZyKK3.js";import{t as I}from"./CXb2Ka0N.js";import{t as L}from"./CedwN2Mo.js";import{t as ee}from"./Cua2wPMf.js";import{t as R}from"./BIC9gvSc.js";import{t as z}from"./gw4eq4RD.js";import{t as B}from"./DHPGFLUB.js";import{t as V}from"./C9K21Teq.js";var H=n.extend({name:`tree`,style:`
    .p-tree {
        display: block;
        background: dt('tree.background');
        color: dt('tree.color');
        padding: dt('tree.padding');
        position: relative;
    }

    .p-tree-root-children,
    .p-tree-node-children {
        display: flex;
        list-style-type: none;
        flex-direction: column;
        margin: 0;
        gap: dt('tree.gap');
    }

    .p-tree-root-children {
        padding: 0;
        padding-block-start: dt('tree.gap');
    }

    .p-tree-node-children {
        padding: 0;
        padding-block-start: dt('tree.gap');
        padding-inline-start: dt('tree.indent');
    }

    .p-tree-node {
        padding: 0;
        outline: 0 none;
    }

    .p-tree-node-content {
        border-radius: dt('tree.node.border.radius');
        padding: dt('tree.node.padding');
        display: flex;
        align-items: center;
        outline-color: transparent;
        color: dt('tree.node.color');
        gap: dt('tree.node.gap');
        transition:
            background dt('tree.transition.duration'),
            color dt('tree.transition.duration'),
            outline-color dt('tree.transition.duration'),
            box-shadow dt('tree.transition.duration');
    }

    .p-tree-node-content[data-p-dragging] {
        outline: 1px dashed dt('primary.color');
        outline-offset: -1px;
    }

    .p-tree-node-content[data-pc-section="drag-image"] {
        background: dt('tree.background');
    }

    .p-tree-node:focus-visible > .p-tree-node-content {
        box-shadow: dt('tree.node.focus.ring.shadow');
        outline: dt('tree.node.focus.ring.width') dt('tree.node.focus.ring.style') dt('tree.node.focus.ring.color');
        outline-offset: dt('tree.node.focus.ring.offset');
    }

    .p-tree-node-content.p-tree-node-selectable:not(.p-tree-node-selected):hover {
        background: dt('tree.node.hover.background');
        color: dt('tree.node.hover.color');
    }

    .p-tree-node-content.p-tree-node-selectable:not(.p-tree-node-selected):hover .p-tree-node-icon {
        color: dt('tree.node.icon.hover.color');
    }

    .p-tree-node-content.p-tree-node-selected {
        background: dt('tree.node.selected.background');
        color: dt('tree.node.selected.color');
    }

    .p-tree-node-content.p-tree-node-selected .p-tree-node-toggle-button {
        color: inherit;
    }

    .p-tree-node-content.p-tree-node-dragover {
        background: dt('tree.node.hover.background');
        color: dt('tree.node.hover.color');
    }

    .p-tree-node-content:focus-visible,
    .p-tree-node-content.p-tree-node-contextmenu-selected {
        box-shadow: dt('tree.node.focus.ring.shadow');
        outline: dt('tree.node.focus.ring.width') dt('tree.node.focus.ring.style') dt('tree.node.focus.ring.color');
        outline-offset: dt('tree.node.focus.ring.offset');
    }

    .p-tree-node-drop-point {
		outline: 1px solid dt('primary.color');
	}

    .p-tree-node-toggle-button {
        cursor: pointer;
        user-select: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
        width: dt('tree.node.toggle.button.size');
        height: dt('tree.node.toggle.button.size');
        color: dt('tree.node.toggle.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('tree.node.toggle.button.border.radius');
        transition:
            background dt('tree.transition.duration'),
            color dt('tree.transition.duration'),
            border-color dt('tree.transition.duration'),
            outline-color dt('tree.transition.duration'),
            box-shadow dt('tree.transition.duration');
        outline-color: transparent;
        padding: 0;
    }

    .p-tree-node-toggle-button:enabled:hover {
        background: dt('tree.node.toggle.button.hover.background');
        color: dt('tree.node.toggle.button.hover.color');
    }

    .p-tree-node-content.p-tree-node-selected .p-tree-node-toggle-button:hover {
        background: dt('tree.node.toggle.button.selected.hover.background');
        color: dt('tree.node.toggle.button.selected.hover.color');
    }

    .p-tree-root {
        overflow: auto;
    }

    .p-tree-node-selectable {
        cursor: pointer;
        user-select: none;
    }

    .p-tree-node-leaf > .p-tree-node-content .p-tree-node-toggle-button {
        visibility: hidden;
    }

    .p-tree-node-icon {
        color: dt('tree.node.icon.color');
        transition: color dt('tree.transition.duration');
    }

    .p-tree-node-content.p-tree-node-selected .p-tree-node-icon {
        color: dt('tree.node.icon.selected.color');
    }

    .p-tree-filter {
        margin: dt('tree.filter.margin');
    }

    .p-tree-filter-input {
        width: 100%;
    }

    .p-tree-loading-icon {
        font-size: dt('tree.loading.icon.size');
        width: dt('tree.loading.icon.size');
        height: dt('tree.loading.icon.size');
    }

    .p-tree .p-tree-mask {
        position: absolute;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .p-tree-flex-scrollable {
        display: flex;
        flex: 1;
        height: 100%;
        flex-direction: column;
    }

    .p-tree-flex-scrollable .p-tree-root {
        flex: 1;
    }
`,classes:{root:({props:e,state:t})=>[`p-tree p-component`,{"p-tree-selectable":e.selectionMode!=null,"p-tree-loading":e.loading,"p-tree-flex-scrollable":e.scrollHeight===`flex`,"p-tree-node-dragover":t.dragHover}],mask:`p-tree-mask p-overlay-mask`,loadingIcon:`p-tree-loading-icon`,pcFilterContainer:`p-tree-filter`,pcFilterInput:`p-tree-filter-input`,wrapper:`p-tree-root`,rootChildren:`p-tree-root-children`,node:({instance:e})=>[`p-tree-node`,{"p-tree-node-leaf":e.leaf}],nodeContent:({instance:e})=>[`p-tree-node-content`,e.node.styleClass,{"p-tree-node-selectable":e.selectable,"p-tree-node-selected":e.checkboxMode&&e.$parentInstance.highlightOnSelect?e.checked:e.selected,"p-tree-node-dragover":e.isNodeDropActive}],nodeToggleButton:`p-tree-node-toggle-button`,nodeToggleIcon:`p-tree-node-toggle-icon`,nodeCheckbox:`p-tree-node-checkbox`,nodeIcon:`p-tree-node-icon`,nodeLabel:`p-tree-node-label`,nodeChildren:`p-tree-node-children`,emptyMessage:`p-tree-empty-message`,dropPoint:`p-tree-node-drop-point`}}),U={name:`BaseTree`,extends:k,props:{value:{type:null,default:null},expandedKeys:{type:null,default:null},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null},metaKeySelection:{type:Boolean,default:!1},loading:{type:Boolean,default:!1},loadingIcon:{type:String,default:void 0},loadingMode:{type:String,default:`mask`},filter:{type:Boolean,default:!1},filterBy:{type:[String,Function],default:`label`},filterMode:{type:String,default:`lenient`},filterPlaceholder:{type:String,default:null},filterLocale:{type:String,default:void 0},highlightOnSelect:{type:Boolean,default:!1},scrollHeight:{type:String,default:null},level:{type:Number,default:0},draggableNodes:{type:Boolean,default:null},droppableNodes:{type:Boolean,default:null},draggableScope:{type:[String,Array],default:null},droppableScope:{type:[String,Array],default:null},validateDrop:{type:Boolean,default:!1},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:H,provide(){return{$pcTree:this,$parentInstance:this}}},W=j({isDragging:!1,dragNode:null,dragScope:null}),G=new Set,K=new Set;function q(){return{dragState:W,startDrag:e=>{W.isDragging=!0,W.dragNode=e.node,W.dragScope=e.scope,G.forEach(t=>t(e))},stopDrag:e=>{W.isDragging=!1,W.dragNode=null,W.dragScope=null,K.forEach(t=>t(e))},onDragStart:e=>(G.add(e),()=>G.delete(e)),onDragStop:e=>(K.add(e),()=>K.delete(e))}}var J={name:`TreeNode`,hostName:`Tree`,extends:k,emits:[`node-toggle`,`node-click`,`checkbox-change`,`node-drop`,`value-change`,`node-dragenter`,`node-dragleave`],props:{node:{type:null,default:null},parentNode:{type:null,default:null},rootNodes:{type:Object,default:null},expandedKeys:{type:null,default:null},loadingMode:{type:String,default:`mask`},selectionKeys:{type:null,default:null},selectionMode:{type:String,default:null},templates:{type:null,default:null},level:{type:Number,default:null},draggableScope:{type:[String,Array],default:null},draggableNodes:{type:Boolean,default:null},droppableNodes:{type:Boolean,default:null},validateDrop:{type:Boolean,default:!1},index:null},nodeTouched:!1,toggleClicked:!1,inject:{$pcTree:{default:void 0}},data(){return{isPrevDropPointHovered:!1,isNextDropPointHovered:!1,isNodeDropHovered:!1}},mounted(){this.setAllNodesTabIndexes()},methods:{toggle(){this.$emit(`node-toggle`,this.node),this.toggleClicked=!0},label(e){return typeof e.label==`function`?e.label():e.label},onChildNodeToggle(e){this.$emit(`node-toggle`,e)},getPTOptions(e){return this.ptm(e,{context:{node:this.node,index:this.index,expanded:this.expanded,selected:this.selected,checked:this.checked,partialChecked:this.partialChecked,leaf:this.leaf}})},onClick(e){this.toggleClicked||x(e.target,`[data-pc-section="nodetogglebutton"]`)||x(e.target.parentElement,`[data-pc-section="nodetogglebutton"]`)?this.toggleClicked=!1:(this.isCheckboxSelectionMode()?this.node.selectable!=0&&this.toggleCheckbox():this.$emit(`node-click`,{originalEvent:e,nodeTouched:this.nodeTouched,node:this.node}),this.nodeTouched=!1)},onChildNodeClick(e){this.$emit(`node-click`,e)},onTouchEnd(){this.nodeTouched=!0},onKeyDown(e){if(this.isSameNode(e))switch(e.code){case`Tab`:this.onTabKey(e);break;case`ArrowDown`:this.onArrowDown(e);break;case`ArrowUp`:this.onArrowUp(e);break;case`ArrowRight`:this.onArrowRight(e);break;case`ArrowLeft`:this.onArrowLeft(e);break;case`Enter`:case`NumpadEnter`:case`Space`:this.onEnterKey(e)}},onArrowDown(e){let t=e.target.getAttribute(`data-pc-section`)===`nodetogglebutton`?e.target.closest(`[role="treeitem"]`):e.target,n=t.children[1];if(n)this.focusRowChange(t,n.children[0]);else if(t.nextElementSibling)this.focusRowChange(t,t.nextElementSibling);else{let e=this.findNextSiblingOfAncestor(t);e&&this.focusRowChange(t,e)}e.preventDefault()},onArrowUp(e){let t=e.target;if(t.previousElementSibling)this.focusRowChange(t,t.previousElementSibling,this.findLastVisibleDescendant(t.previousElementSibling));else{let e=this.getParentNodeElement(t);e&&this.focusRowChange(t,e)}e.preventDefault()},onArrowRight(e){this.leaf||this.expanded||(e.currentTarget.tabIndex=-1,this.$emit(`node-toggle`,this.node),this.$nextTick(()=>{this.onArrowDown(e)}))},onArrowLeft(e){let t=o(e.currentTarget,`[data-pc-section="nodetogglebutton"]`);if(this.level===0&&!this.expanded)return!1;if(this.expanded&&!this.leaf)return t.click(),!1;let n=this.findBeforeClickableNode(e.currentTarget);n&&this.focusRowChange(e.currentTarget,n)},onEnterKey(e){this.setTabIndexForSelectionMode(e,this.nodeTouched),this.onClick(e),e.preventDefault()},onTabKey(){this.setAllNodesTabIndexes()},removeNodeFromTree(e,t){return e.reduce((e,n)=>{if(n.key===t.key)return e;if(n.children&&n.children.length>0){let r=this.removeNodeFromTree(n.children,t);e.push({...n,children:r})}else e.push(n);return e},[])},insertNodeInSiblings(e,t,n,r){let i=e.findIndex(e=>e.key===t);return i===-1?e.map(e=>e.children&&e.children.length>0?{...e,children:this.insertNodeInSiblings(e.children,t,n,r)}:e):e.toSpliced(i+r,0,n)},addNodeAsChild(e,t,n){return e.map(e=>e.key===t?{...e,children:[...e.children||[],n]}:e.children&&e.children.length>0?{...e,children:this.addNodeAsChild(e.children,t,n)}:e)},insertNodeOnDrop(){let{dragNode:e,dragNodeIndex:t,dragNodeSubNodes:n,dragDropService:r}=this.$pcTree;if(!this.node||t==null||!e||!n)return null;let i=this.dropPosition,a=this.removeNodeFromTree(this.rootNodes,e);return a=i<0?this.insertNodeInSiblings(a,this.node.key,e,0):i>0?this.insertNodeInSiblings(a,this.node.key,e,1):this.addNodeAsChild(a,this.node.key,e),this.$emit(`value-change`,{nodes:a}),r.stopDrag({node:e,subNodes:a,index:t}),a},onNodeDrop(e){if(this.isDroppable){e.preventDefault(),e.stopPropagation();let{dragNode:t}=this.$pcTree,n=this.dropPosition;if(n!==0||n===0&&this.isNodeDroppable){if(this.validateDrop)this.$emit(`node-drop`,{originalEvent:e,value:this.rootNodes,dragNode:t,dropNode:this.node,dropPosition:n,index:this.index,accept:()=>{let r=this.insertNodeOnDrop();this.$emit(`node-drop`,{originalEvent:e,value:r,dragNode:t,dropNode:this.node,dropPosition:n,index:this.index})}});else{let r=this.insertNodeOnDrop();this.$emit(`node-drop`,{originalEvent:e,value:r,dragNode:t,dropNode:this.node,dropPosition:n,index:this.index})}}this.isPrevDropPointHovered=!1,this.isNextDropPointHovered=!1,this.isNodeDropHovered=!1}},onNodeDragStart(e){if(this.isNodeDraggable){e.dataTransfer.effectAllowed=`all`,e.dataTransfer.setData(`text`,`data`);let t=e.currentTarget,n=t.cloneNode(!0),i=n.querySelector(`[data-pc-section="nodetogglebutton"]`),a=n.querySelector(`[data-pc-name="pcnodecheckbox"]`);t.setAttribute(`data-p-dragging`,`true`),n.style.width=r(t)+`px`,n.style.height=m(t)+`px`,n.setAttribute(`data-pc-section`,`drag-image`),i.style.visibility=`hidden`,a?.remove(),document.body.appendChild(n),e.dataTransfer.setDragImage(n,0,0),setTimeout(()=>document.body.removeChild(n),0),this.$pcTree.dragDropService.startDrag({node:this.node,subNodes:this.subNodes,index:this.index,scope:this.draggableScope})}else e.preventDefault()},onNodeDragOver(e){if(this.isDroppable){e.dataTransfer.dropEffect=`copy`;let t=e.currentTarget.getBoundingClientRect(),n=e.clientY-t.top;this.isPrevDropPointHovered=!1,this.isNextDropPointHovered=!1,this.isNodeDropHovered=!1,n<t.height*.25?this.isPrevDropPointHovered=!0:n>t.height*.75?this.isNextDropPointHovered=!0:this.isNodeDroppable&&(this.isNodeDropHovered=!0)}else e.dataTransfer.dropEffect=`none`;this.droppableNodes&&(e.preventDefault(),e.stopPropagation())},onNodeDragEnter(){this.$emit(`node-dragenter`,{node:this.node})},onNodeDragLeave(){this.$emit(`node-dragleave`,{node:this.node}),this.isPrevDropPointHovered=!1,this.isNextDropPointHovered=!1,this.isNodeDropHovered=!1},onNodeDragEnd(e){e.currentTarget?.removeAttribute(`data-p-dragging`),this.$pcTree.dragDropService.stopDrag({node:this.node,subNodes:this.subNodes,index:this.index})},setAllNodesTabIndexes(){let e=M(this.$refs.currentNode.closest(`[data-pc-section="rootchildren"]`),`[role="treeitem"]`),t=[...e].some(e=>e.getAttribute(`aria-selected`)===`true`||e.getAttribute(`aria-checked`)===`true`);if([...e].forEach(e=>{e.tabIndex=-1}),t){let t=[...e].filter(e=>e.getAttribute(`aria-selected`)===`true`||e.getAttribute(`aria-checked`)===`true`);t[0].tabIndex=0}else[...e][0].tabIndex=0},setTabIndexForSelectionMode(e,t){if(this.selectionMode!==null){let n=[...M(this.$refs.currentNode.parentElement,`[role="treeitem"]`)];e.currentTarget.tabIndex=t===!1?-1:0,n.every(e=>e.tabIndex===-1)&&(n[0].tabIndex=0)}},focusRowChange(e,t,n){e.tabIndex=`-1`,t.tabIndex=`0`,this.focusNode(n||t)},findBeforeClickableNode(e){let t=e.closest(`ul`).closest(`li`);if(t){let n=o(t,`button`);return n&&n.style.visibility!==`hidden`?t:this.findBeforeClickableNode(e.previousElementSibling)}return null},toggleCheckbox(){let e=this.selectionKeys?{...this.selectionKeys}:{},t=!this.checked;this.propagateDown(this.node,t,e),this.$emit(`checkbox-change`,{node:this.node,check:t,selectionKeys:e})},propagateDown(e,t,n){if(t&&e.selectable!=0?n[e.key]={checked:!0,partialChecked:!1}:delete n[e.key],e.children&&e.children.length)for(let r of e.children)this.propagateDown(r,t,n)},propagateUp(e){let t=e.check,n={...e.selectionKeys},r=0,i=!1;for(let e of this.node.children)n[e.key]&&n[e.key].checked?r++:n[e.key]&&n[e.key].partialChecked&&(i=!0);t&&r===this.node.children.length?n[this.node.key]={checked:!0,partialChecked:!1}:(t||delete n[this.node.key],i||r>0&&r!==this.node.children.length?n[this.node.key]={checked:!1,partialChecked:!0}:delete n[this.node.key]),this.$emit(`checkbox-change`,{node:e.node,check:e.check,selectionKeys:n})},onChildCheckboxChange(e){this.$emit(`checkbox-change`,e)},findNextSiblingOfAncestor(e){let t=this.getParentNodeElement(e);return t?t.nextElementSibling?t.nextElementSibling:this.findNextSiblingOfAncestor(t):null},findLastVisibleDescendant(e){let t=e.children[1];if(t){let e=t.children[t.children.length-1];return this.findLastVisibleDescendant(e)}return e},getParentNodeElement(e){let t=e.parentElement.parentElement;return x(t,`role`)===`treeitem`?t:null},focusNode(e){e.focus()},isCheckboxSelectionMode(){return this.selectionMode===`checkbox`},isSameNode(e){return e.currentTarget&&(e.currentTarget.isSameNode(e.target)||e.currentTarget.isSameNode(e.target.closest(`[role="treeitem"]`)))}},computed:{hasChildren(){return this.node.children&&this.node.children.length>0},expanded(){return this.expandedKeys&&this.expandedKeys[this.node.key]===!0},leaf(){return this.node.leaf!==!1&&!(this.node.children&&this.node.children.length)},selectable(){return this.node.selectable!==!1&&this.selectionMode!=null},selected(){return this.selectionMode&&this.selectionKeys?this.selectionKeys[this.node.key]===!0:!1},checkboxMode(){return this.selectionMode===`checkbox`&&this.node.selectable!==!1},checked(){return this.selectionKeys?this.selectionKeys[this.node.key]&&this.selectionKeys[this.node.key].checked:!1},partialChecked(){return this.selectionKeys?this.selectionKeys[this.node.key]&&this.selectionKeys[this.node.key].partialChecked:!1},ariaChecked(){return this.selectionMode===`single`||this.selectionMode===`multiple`?this.selected:void 0},ariaSelected(){return this.checkboxMode?this.checked:void 0},isPrevDropPointActive(){return this.isPrevDropPointHovered&&this.isDroppable},isNextDropPointActive(){return this.isNextDropPointHovered&&this.isDroppable},dropPosition(){return this.isPrevDropPointActive?-1:+!!this.isNextDropPointActive},subNodes(){return this.parentNode?this.parentNode.children:this.rootNodes},isDraggable(){return this.draggableNodes},isDroppable(){return this.droppableNodes&&this.$pcTree.allowNodeDrop(this.node)},isNodeDraggable(){return this.node?.draggable!==!1&&this.isDraggable},isNodeDroppable(){return this.node?.droppable!==!1&&this.isDroppable},isNodeDropActive(){return this.isNodeDropHovered&&this.isNodeDroppable}},components:{Checkbox:V,ChevronDownIcon:R,ChevronRightIcon:z,CheckIcon:ee,MinusIcon:B,SpinnerIcon:_},directives:{ripple:y}},Y=[`aria-label`,`aria-selected`,`aria-expanded`,`aria-setsize`,`aria-posinset`,`aria-level`,`aria-checked`,`tabindex`],X=[`draggable`,`data-p-selected`,`data-p-selectable`],Z=[`data-p-leaf`];function Q(e,n,r,o,p,m){let h=D(`SpinnerIcon`),g=D(`TreeNode`,!0),_=y;return T(),i(`li`,E({ref:`currentNode`,class:e.cx(`node`),role:`treeitem`,"aria-label":m.label(r.node),"aria-selected":m.ariaSelected,"aria-expanded":m.expanded,"aria-setsize":r.node.children?r.node.children.length:0,"aria-posinset":r.index+1,"aria-level":r.level,"aria-checked":m.ariaChecked,tabindex:r.index===0?0:-1,onKeydown:n[14]||=(...e)=>m.onKeyDown&&m.onKeyDown(...e)},m.getPTOptions(`node`)),[m.isPrevDropPointActive?(T(),i(`div`,{key:0,class:t(e.cx(`dropPoint`)),"aria-hidden":`true`},null,2)):f(``,!0),a(`div`,E({class:e.cx(`nodeContent`),style:r.node.style,draggable:m.isDraggable,onClick:n[2]||=(...e)=>m.onClick&&m.onClick(...e),onTouchend:n[3]||=(...e)=>m.onTouchEnd&&m.onTouchEnd(...e),onDragstart:n[4]||=(...e)=>m.onNodeDragStart&&m.onNodeDragStart(...e),onDragover:n[5]||=(...e)=>m.onNodeDragOver&&m.onNodeDragOver(...e),onDragenter:n[6]||=(...e)=>m.onNodeDragEnter&&m.onNodeDragEnter(...e),onDragleave:n[7]||=(...e)=>m.onNodeDragLeave&&m.onNodeDragLeave(...e),onDragend:n[8]||=(...e)=>m.onNodeDragEnd&&m.onNodeDragEnd(...e),onDrop:n[9]||=(...e)=>m.onNodeDrop&&m.onNodeDrop(...e)},m.getPTOptions(`nodeContent`),{"data-p-selected":m.checkboxMode?m.checked:m.selected,"data-p-selectable":m.selectable}),[v((T(),i(`button`,E({type:`button`,class:e.cx(`nodeToggleButton`),onClick:n[0]||=(...e)=>m.toggle&&m.toggle(...e),tabindex:`-1`,"data-p-leaf":m.leaf},m.getPTOptions(`nodeToggleButton`)),[r.node.loading&&r.loadingMode===`icon`?(T(),i(u,{key:0},[r.templates.nodetoggleicon||r.templates.nodetogglericon?(T(),d(C(r.templates.nodetoggleicon||r.templates.nodetogglericon),{key:0,node:r.node,expanded:m.expanded,class:t(e.cx(`nodeToggleIcon`))},null,8,[`node`,`expanded`,`class`])):(T(),d(h,E({key:1,spin:``,class:e.cx(`nodeToggleIcon`)},m.getPTOptions(`nodeToggleIcon`)),null,16,[`class`]))],64)):(T(),i(u,{key:1},[r.templates.nodetoggleicon||r.templates.togglericon?(T(),d(C(r.templates.nodetoggleicon||r.templates.togglericon),{key:0,node:r.node,expanded:m.expanded,class:t(e.cx(`nodeToggleIcon`))},null,8,[`node`,`expanded`,`class`])):m.expanded?(T(),d(C(r.node.expandedIcon?`span`:`ChevronDownIcon`),E({key:1,class:e.cx(`nodeToggleIcon`)},m.getPTOptions(`nodeToggleIcon`)),null,16,[`class`])):(T(),d(C(r.node.collapsedIcon?`span`:`ChevronRightIcon`),E({key:2,class:e.cx(`nodeToggleIcon`)},m.getPTOptions(`nodeToggleIcon`)),null,16,[`class`]))],64))],16,Z)),[[_]]),m.checkboxMode?(T(),d(V,{key:0,defaultValue:m.checked,binary:!0,indeterminate:m.partialChecked,class:t(e.cx(`nodeCheckbox`)),tabindex:-1,unstyled:e.unstyled,pt:m.getPTOptions(`pcNodeCheckbox`),"data-p-partialchecked":m.partialChecked},{icon:N(e=>[r.templates.checkboxicon?(T(),d(C(r.templates.checkboxicon),{key:0,checked:e.checked,partialChecked:m.partialChecked,class:t(e.class)},null,8,[`checked`,`partialChecked`,`class`])):f(``,!0)]),_:1},8,[`defaultValue`,`indeterminate`,`class`,`unstyled`,`pt`,`data-p-partialchecked`])):f(``,!0),r.templates.nodeicon?(T(),d(C(r.templates.nodeicon),E({key:1,node:r.node,class:[e.cx(`nodeIcon`)]},m.getPTOptions(`nodeIcon`)),null,16,[`node`,`class`])):(T(),i(`span`,E({key:2,class:[e.cx(`nodeIcon`),r.node.icon]},m.getPTOptions(`nodeIcon`)),null,16)),a(`span`,E({class:e.cx(`nodeLabel`)},m.getPTOptions(`nodeLabel`),{onKeydown:n[1]||=c(()=>{},[`stop`])}),[r.templates[r.node.type]||r.templates.default?(T(),d(C(r.templates[r.node.type]||r.templates.default),{key:0,node:r.node,expanded:m.expanded,selected:m.checkboxMode?m.checked:m.selected},null,8,[`node`,`expanded`,`selected`])):(T(),i(u,{key:1},[s(l(m.label(r.node)),1)],64))],16)],16,X),m.isNextDropPointActive?(T(),i(`div`,{key:1,class:t(e.cx(`dropPoint`)),"aria-hidden":`true`},null,2)):f(``,!0),m.hasChildren&&m.expanded?(T(),i(`ul`,E({key:2,class:e.cx(`nodeChildren`),role:`group`},e.ptm(`nodeChildren`)),[(T(!0),i(u,null,b(r.node.children,(t,i)=>(T(),d(g,{key:t.key,node:t,parentNode:r.node,rootNodes:r.rootNodes,templates:r.templates,level:r.level+1,index:i,loadingMode:r.loadingMode,expandedKeys:r.expandedKeys,onNodeToggle:m.onChildNodeToggle,onNodeClick:m.onChildNodeClick,selectionMode:r.selectionMode,selectionKeys:r.selectionKeys,onCheckboxChange:m.propagateUp,draggableScope:r.draggableScope,draggableNodes:r.draggableNodes,droppableNodes:r.droppableNodes,validateDrop:r.validateDrop,onNodeDrop:n[10]||=t=>e.$emit(`node-drop`,t),onNodeDragenter:n[11]||=t=>e.$emit(`node-dragenter`,t),onNodeDragleave:n[12]||=t=>e.$emit(`node-dragleave`,t),onValueChange:n[13]||=t=>e.$emit(`value-change`,t),unstyled:e.unstyled,pt:e.pt},null,8,[`node`,`parentNode`,`rootNodes`,`templates`,`level`,`index`,`loadingMode`,`expandedKeys`,`onNodeToggle`,`onNodeClick`,`selectionMode`,`selectionKeys`,`onCheckboxChange`,`draggableScope`,`draggableNodes`,`droppableNodes`,`validateDrop`,`unstyled`,`pt`]))),128))],16)):f(``,!0)],16,Y)}var te=g(J,[[`render`,Q]]),ne=e({default:()=>$}),re={name:`Tree`,extends:U,inheritAttrs:!1,emits:[`node-expand`,`node-collapse`,`update:expandedKeys`,`update:selectionKeys`,`node-select`,`node-unselect`,`filter`,`node-drop`,`node-dragenter`,`node-dragleave`,`update:value`,`drag-enter`,`drag-leave`],data(){return{d_expandedKeys:this.expandedKeys||{},filterValue:null,dragNode:null,dragNodeSubNodes:null,dragNodeIndex:null,dragNodeScope:null,dragHover:null}},inject:{$pcTreeSelect:{default:null}},dragDropService:null,dragStartCleanup:null,dragStopCleanup:null,watch:{expandedKeys(e){this.d_expandedKeys=e},droppableNodes(e){e?this.initDragDropService():this.cleanupDragDropService()}},mounted(){this.droppableNodes&&this.initDragDropService()},beforeUnmount(){this.cleanupDragDropService()},methods:{initDragDropService(){this.dragDropService||(this.dragDropService=q(),this.dragStartCleanup=this.dragDropService.onDragStart(e=>{this.dragNode=e.node,this.dragNodeSubNodes=e.subNodes,this.dragNodeIndex=e.index,this.dragNodeScope=e.scope}),this.dragStopCleanup=this.dragDropService.onDragStop(()=>{this.dragNode=null,this.dragNodeSubNodes=null,this.dragNodeIndex=null,this.dragNodeScope=null,this.dragHover=!1}))},cleanupDragDropService(){this.dragStartCleanup&&=(this.dragStartCleanup(),null),this.dragStopCleanup&&=(this.dragStopCleanup(),null),this.dragDropService=null},onNodeToggle(e){let t=e.key;this.d_expandedKeys[t]?(delete this.d_expandedKeys[t],this.$emit(`node-collapse`,e)):(this.d_expandedKeys[t]=!0,this.$emit(`node-expand`,e)),this.d_expandedKeys={...this.d_expandedKeys},this.$emit(`update:expandedKeys`,this.d_expandedKeys)},onNodeClick(e){if(this.selectionMode!=null&&e.node.selectable!==!1){let t=!e.nodeTouched&&this.metaKeySelection?this.handleSelectionWithMetaKey(e):this.handleSelectionWithoutMetaKey(e);this.$emit(`update:selectionKeys`,t)}},onCheckboxChange(e){this.$emit(`update:selectionKeys`,e.selectionKeys),e.check?this.$emit(`node-select`,e.node):this.$emit(`node-unselect`,e.node)},handleSelectionWithMetaKey(e){let t=e.originalEvent,n=e.node,r=t.metaKey||t.ctrlKey,i=this.isNodeSelected(n),a;return i&&r?(this.isSingleSelectionMode()?a={}:(a={...this.selectionKeys},delete a[n.key]),this.$emit(`node-unselect`,n)):(this.isSingleSelectionMode()?a={}:this.isMultipleSelectionMode()&&(a=r&&this.selectionKeys?{...this.selectionKeys}:{}),a[n.key]=!0,this.$emit(`node-select`,n)),a},handleSelectionWithoutMetaKey(e){let t=e.node,n=this.isNodeSelected(t),r;return this.isSingleSelectionMode()?n?(r={},this.$emit(`node-unselect`,t)):(r={},r[t.key]=!0,this.$emit(`node-select`,t)):n?(r={...this.selectionKeys},delete r[t.key],this.$emit(`node-unselect`,t)):(r=this.selectionKeys?{...this.selectionKeys}:{},r[t.key]=!0,this.$emit(`node-select`,t)),r},isSingleSelectionMode(){return this.selectionMode===`single`},isMultipleSelectionMode(){return this.selectionMode===`multiple`},isNodeSelected(e){return this.selectionMode&&this.selectionKeys?this.selectionKeys[e.key]===!0:!1},isChecked(e){return this.selectionKeys?this.selectionKeys[e.key]&&this.selectionKeys[e.key].checked:!1},isNodeLeaf(e){return e.leaf!==!1&&!(e.children&&e.children.length)},onFilterKeyup(e){(e.code===`Enter`||e.code===`NumpadEnter`)&&e.preventDefault(),this.$emit(`filter`,{originalEvent:e,value:e.target.value,filteredNodes:this.valueToRender})},findFilteredNodes(e,t){if(e){let n=!1;if(e.children){let r=[...e.children];e.children=[];for(let i of r){let r={...i};this.isFilterMatched(r,t)&&(n=!0,e.children.push(r))}}if(n)return!0}},isFilterMatched(e,{searchFields:t,filterText:n,strict:r}){let i=!1;for(let r of t)String(A(e,r)).toLocaleLowerCase(this.filterLocale).indexOf(n)>-1&&(i=!0);return(!i||r&&!this.isNodeLeaf(e))&&(i=this.findFilteredNodes(e,{searchFields:t,filterText:n,strict:r})||i),i},onNodeDrop(e){this.$emit(`node-drop`,e)},onNodeDragEnter(e){this.$emit(`node-dragenter`,e)},onNodeDragLeave(e){this.$emit(`node-dragleave`,e)},onValueChanged(e){this.dragNodeSubNodes.splice(this.dragNodeIndex,1),this.$emit(`update:value`,e.nodes)},isDescendantOf(e,t){if(!e||!e.children)return!1;for(let n of e.children)if(n===t||this.isDescendantOf(n,t))return!0;return!1},allowDrop(e,t,n){return!(!e||!this.isValidDragScope(n)||t&&(e===t||this.isDescendantOf(e,t)))},allowNodeDrop(e){return this.allowDrop(this.dragNode,e,this.dragNodeScope)},hasCommonScope(e,t){if(e===null&&t===null)return!0;if(e===null||t===null)return!1;if(typeof t==`string`){if(typeof e==`string`)return e===t;if(Array.isArray(e))return e.indexOf(t)!==-1}else if(Array.isArray(t)){if(typeof e==`string`)return t.indexOf(e)!==-1;if(Array.isArray(e)){for(let n of e)if(t.indexOf(n)!==-1)return!0;return!1}}return!1},isValidDragScope(e){return this.droppableScope===null||this.hasCommonScope(e,this.droppableScope)},isSameTreeScope(e){return this.hasCommonScope(e,this.draggableScope)},onDragOver(e){this.droppableNodes&&this.allowDrop(this.dragNode,null,this.dragNodeScope)?e.dataTransfer.dropEffect=`copy`:e.dataTransfer.dropEffect=`none`,e.preventDefault()},onDragEnter(e){this.droppableNodes&&this.allowDrop(this.dragNode,null,this.dragNodeScope)&&(this.dragHover=!0,this.$emit(`drag-enter`,{originalEvent:e,value:this.value,dragNode:this.dragNode,dragNodeScope:this.dragNodeScope}))},onDragLeave(e){if(this.droppableNodes){let t=e.currentTarget.getBoundingClientRect();(e.x>=parseInt(t.right)||e.x<=parseInt(t.left)||e.y>=parseInt(t.bottom)||e.y<=parseInt(t.top))&&(this.dragHover=!1),this.$emit(`drag-leave`,{originalEvent:e,value:this.value,dragNode:this.dragNode,dragNodeScope:this.dragNodeScope})}},processTreeDrop(e,t){this.dragNodeSubNodes.splice(t,1);let n=[...this.value||[],e];this.$emit(`update:value`,n),this.dragDropService.stopDrag({node:e})},onDrop(e){if(this.droppableNodes){e.preventDefault();let t=this.dragNode;if(this.allowDrop(t,null,this.dragNodeScope)){let n=this.dragNodeIndex;if(this.isSameTreeScope(this.dragNodeScope)){this.dragDropService.stopDrag({node:t});return}this.validateDrop?this.$emit(`node-drop`,{originalEvent:e,value:this.value,dragNode:t,dropNode:null,index:n,accept:()=>{this.processTreeDrop(t,n)}}):(this.$emit(`node-drop`,{originalEvent:e,value:this.value,dragNode:t,dropNode:null,index:n}),this.processTreeDrop(t,n))}}}},computed:{filteredValue(){let e=[],t=O(this.filterBy)?[this.filterBy]:this.filterBy.split(`,`),n=this.filterValue.trim().toLocaleLowerCase(this.filterLocale),r=this.filterMode===`strict`;for(let i of this.value){let a={...i},o={searchFields:t,filterText:n,strict:r};(r&&(this.findFilteredNodes(a,o)||this.isFilterMatched(a,o))||!r&&(this.isFilterMatched(a,o)||this.findFilteredNodes(a,o)))&&e.push(a)}return e},valueToRender(){return this.filterValue&&this.filterValue.trim().length>0?this.filteredValue:this.value},empty(){return!this.valueToRender||this.valueToRender.length===0},emptyMessageText(){return this.$primevue.config?.locale?.emptyMessage||``},containerDataP(){return p({loading:this.loading,scrollable:this.scrollHeight===`flex`})},wrapperDataP(){return p({scrollable:this.scrollHeight===`flex`})}},components:{TreeNode:te,InputText:L,InputIcon:I,IconField:F,SearchIcon:P,SpinnerIcon:_}},ie=[`data-p`],ae=[`data-p`],oe=[`aria-labelledby`,`aria-label`];function se(e,n,r,o,c,p){let m=D(`SpinnerIcon`),g=D(`SearchIcon`),_=D(`TreeNode`);return T(),i(`div`,E({class:e.cx(`root`),onDragover:n[1]||=(...e)=>p.onDragOver&&p.onDragOver(...e),onDragenter:n[2]||=(...e)=>p.onDragEnter&&p.onDragEnter(...e),onDragleave:n[3]||=(...e)=>p.onDragLeave&&p.onDragLeave(...e),onDrop:n[4]||=(...e)=>p.onDrop&&p.onDrop(...e),"data-p":p.containerDataP},e.ptmi(`root`)),[h(w,{name:`p-overlay-mask`},{default:N(()=>[e.loading&&e.loadingMode===`mask`?(T(),i(`div`,E({key:0,class:e.cx(`mask`)},e.ptm(`mask`)),[S(e.$slots,`loadingicon`,{class:t(e.cx(`loadingIcon`))},()=>[e.loadingIcon?(T(),i(`i`,E({key:0,class:[e.cx(`loadingIcon`),`pi-spin`,e.loadingIcon]},e.ptm(`loadingIcon`)),null,16)):(T(),d(m,E({key:1,spin:``,class:e.cx(`loadingIcon`)},e.ptm(`loadingIcon`)),null,16,[`class`]))])],16)):f(``,!0)]),_:3}),e.filter?(T(),d(F,{key:0,unstyled:e.unstyled,pt:{...e.ptm(`pcFilter`),...e.ptm(`pcFilterContainer`)},class:t(e.cx(`pcFilterContainer`))},{default:N(()=>[h(L,{modelValue:c.filterValue,"onUpdate:modelValue":n[0]||=e=>c.filterValue=e,autocomplete:`off`,class:t(e.cx(`pcFilterInput`)),placeholder:e.filterPlaceholder,unstyled:e.unstyled,onKeyup:p.onFilterKeyup,pt:e.ptm(`pcFilterInput`)},null,8,[`modelValue`,`class`,`placeholder`,`unstyled`,`onKeyup`,`pt`]),h(I,{unstyled:e.unstyled,pt:e.ptm(`pcFilterIconContainer`)},{default:N(()=>[S(e.$slots,e.$slots.filtericon?`filtericon`:`searchicon`,{class:t(e.cx(`filterIcon`))},()=>[h(g,E({class:e.cx(`filterIcon`)},e.ptm(`filterIcon`)),null,16,[`class`])])]),_:3},8,[`unstyled`,`pt`])]),_:3},8,[`unstyled`,`pt`,`class`])):f(``,!0),a(`div`,E({class:e.cx(`wrapper`),style:{maxHeight:e.scrollHeight},"data-p":p.wrapperDataP},e.ptm(`wrapper`)),[S(e.$slots,`header`,{value:e.value,expandedKeys:e.expandedKeys,selectionKeys:e.selectionKeys}),p.empty?p.empty&&!p.$pcTreeSelect?(T(),i(`div`,E({key:1,class:e.cx(`emptyMessage`)},e.ptm(`emptyMessage`)),[S(e.$slots,`empty`,{},()=>[s(l(p.emptyMessageText),1)])],16)):f(``,!0):(T(),i(`ul`,E({key:0,class:e.cx(`rootChildren`),role:`tree`,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel},e.ptm(`rootChildren`)),[(T(!0),i(u,null,b(p.valueToRender,(t,n)=>(T(),d(_,{key:t.key,node:t,rootNodes:p.valueToRender,templates:e.$slots,level:e.level+1,index:n,expandedKeys:c.d_expandedKeys,onNodeToggle:p.onNodeToggle,onNodeClick:p.onNodeClick,selectionMode:e.selectionMode,selectionKeys:e.selectionKeys,onCheckboxChange:p.onCheckboxChange,loadingMode:e.loadingMode,draggableNodes:e.draggableNodes,droppableNodes:e.droppableNodes,draggableScope:e.draggableScope,validateDrop:e.validateDrop,onNodeDrop:p.onNodeDrop,onNodeDragenter:p.onNodeDragEnter,onNodeDragleave:p.onNodeDragLeave,onValueChange:p.onValueChanged,unstyled:e.unstyled,pt:e.pt},null,8,[`node`,`rootNodes`,`templates`,`level`,`index`,`expandedKeys`,`onNodeToggle`,`onNodeClick`,`selectionMode`,`selectionKeys`,`onCheckboxChange`,`loadingMode`,`draggableNodes`,`droppableNodes`,`draggableScope`,`validateDrop`,`onNodeDrop`,`onNodeDragenter`,`onNodeDragleave`,`onValueChange`,`unstyled`,`pt`]))),128))],16,oe)),S(e.$slots,`footer`,{value:e.value,expandedKeys:e.expandedKeys,selectionKeys:e.selectionKeys})],16,ae)],16,ie)}var $=g(re,[[`render`,se]]);export{ne as n,H as r,$ as t};