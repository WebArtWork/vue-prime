import{n as e}from"./hePW80VL.js";import{B as t,R as n,W as r,d as i,f as a,k as o,p as s,r as c,u as l}from"./C0jfPRRZ.js";import{B as u,F as d,It as f,R as p,_ as m,ct as h,mt as g,r as _,t as v}from"./BEu0NvCe.js";import{t as y}from"./CRHlWn3X.js";import{t as b}from"./BDNMzG2s.js";import{t as x}from"./Cioj9n1x.js";import{t as S}from"./CSenir33.js";var C=_.extend({name:`splitter`,style:`
    .p-splitter {
        display: flex;
        flex-wrap: nowrap;
        border: 1px solid dt('splitter.border.color');
        background: dt('splitter.background');
        border-radius: dt('border.radius.md');
        color: dt('splitter.color');
    }

    .p-splitter-vertical {
        flex-direction: column;
    }

    .p-splitter-gutter {
        flex-grow: 0;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
        background: dt('splitter.gutter.background');
    }

    .p-splitter-gutter-handle {
        border-radius: dt('splitter.handle.border.radius');
        background: dt('splitter.handle.background');
        transition:
            outline-color dt('splitter.transition.duration'),
            box-shadow dt('splitter.transition.duration');
        outline-color: transparent;
    }

    .p-splitter-gutter-handle:focus-visible {
        box-shadow: dt('splitter.handle.focus.ring.shadow');
        outline: dt('splitter.handle.focus.ring.width') dt('splitter.handle.focus.ring.style') dt('splitter.handle.focus.ring.color');
        outline-offset: dt('splitter.handle.focus.ring.offset');
    }

    .p-splitter-horizontal.p-splitter-resizing {
        cursor: col-resize;
        user-select: none;
    }

    .p-splitter-vertical.p-splitter-resizing {
        cursor: row-resize;
        user-select: none;
    }

    .p-splitter-horizontal > .p-splitter-gutter > .p-splitter-gutter-handle {
        height: dt('splitter.handle.size');
        width: 100%;
    }

    .p-splitter-vertical > .p-splitter-gutter > .p-splitter-gutter-handle {
        width: dt('splitter.handle.size');
        height: 100%;
    }

    .p-splitter-horizontal > .p-splitter-gutter {
        cursor: col-resize;
    }

    .p-splitter-vertical > .p-splitter-gutter {
        cursor: row-resize;
    }

    .p-splitterpanel {
        flex-grow: 1;
        overflow: hidden;
    }

    .p-splitterpanel-nested {
        display: flex;
    }

    .p-splitterpanel .p-splitter {
        flex-grow: 1;
        min-width: 0;
        min-height: 0;
        border: 0 none;
    }
`,classes:{root:({props:e})=>[`p-splitter p-component`,`p-splitter-`+e.layout],gutter:`p-splitter-gutter`,gutterHandle:`p-splitter-gutter-handle`}}),w={name:`BaseSplitter`,extends:v,props:{layout:{type:String,default:`horizontal`},gutterSize:{type:Number,default:4},stateKey:{type:String,default:null},stateStorage:{type:String,default:`session`},step:{type:Number,default:5}},style:C,provide(){return{$pcSplitter:this,$parentInstance:this}}},T=e({default:()=>j}),E={name:`Splitter`,extends:w,inheritAttrs:!1,emits:[`resizestart`,`resizeend`,`resize`],dragging:!1,mouseMoveListener:null,mouseUpListener:null,touchMoveListener:null,touchEndListener:null,size:null,gutterElement:null,startPos:null,prevPanelElement:null,nextPanelElement:null,nextPanelSize:null,prevPanelSize:null,panelSizes:null,prevPanelIndex:null,timer:null,data(){return{prevSize:null}},mounted(){this.initializePanels()},watch:{panelSizeConfig(){this.initializePanels()}},beforeUnmount(){this.clear(),this.unbindMouseListeners()},methods:{isSplitterPanel(e){return e.type.name===`SplitterPanel`},getPanelSize(e){return(e.props&&f(e.props.size)?e.props.size:null)??100/this.panels.length},initializePanels(){if(this.panels&&this.panels.length){let e=!1;if(this.isStateful()&&(e=this.restoreState()),!e){let e=[...this.$el.children].filter(e=>e.getAttribute(`data-pc-name`)===`splitterpanel`),t=[];this.panels.map((n,r)=>{let i=this.getPanelSize(n);t[r]=i,e[r].style.flexBasis=`calc(`+i+`% - `+(this.panels.length-1)*this.gutterSize+`px)`}),this.panelSizes=t,this.prevSize=parseFloat(t[0]).toFixed(4)}}},onResizeStart(e,t,n){this.gutterElement=e.currentTarget||e.target.parentElement,this.size=this.horizontal?d(this.$el):p(this.$el),n||(this.dragging=!0,this.startPos=this.layout===`horizontal`?e.pageX||e.changedTouches[0].pageX:e.pageY||e.changedTouches[0].pageY),this.prevPanelElement=this.gutterElement.previousElementSibling,this.nextPanelElement=this.gutterElement.nextElementSibling,n?(this.prevPanelSize=this.horizontal?h(this.prevPanelElement,!0):m(this.prevPanelElement,!0),this.nextPanelSize=this.horizontal?h(this.nextPanelElement,!0):m(this.nextPanelElement,!0)):(this.prevPanelSize=100*(this.horizontal?h(this.prevPanelElement,!0):m(this.prevPanelElement,!0))/this.size,this.nextPanelSize=100*(this.horizontal?h(this.nextPanelElement,!0):m(this.nextPanelElement,!0))/this.size),this.prevPanelIndex=t,this.$emit(`resizestart`,{originalEvent:e,sizes:this.panelSizes}),this.$refs.gutter[t].setAttribute(`data-p-gutter-resizing`,!0),this.$el.setAttribute(`data-p-resizing`,!0)},onResize(e,t,n){let r,i,a;n?this.horizontal?(i=100*(this.prevPanelSize+t)/this.size,a=100*(this.nextPanelSize-t)/this.size):(i=100*(this.prevPanelSize-t)/this.size,a=100*(this.nextPanelSize+t)/this.size):(r=this.horizontal?u(this.$el)?(this.startPos-e.pageX)*100/this.size:(e.pageX-this.startPos)*100/this.size:(e.pageY-this.startPos)*100/this.size,i=this.prevPanelSize+r,a=this.nextPanelSize-r),this.validateResize(i,a)||(i=Math.min(Math.max(this.prevPanelMinSize,i),100-this.nextPanelMinSize),a=Math.min(Math.max(this.nextPanelMinSize,a),100-this.prevPanelMinSize)),this.prevPanelElement.style.flexBasis=`calc(`+i+`% - `+(this.panels.length-1)*this.gutterSize+`px)`,this.nextPanelElement.style.flexBasis=`calc(`+a+`% - `+(this.panels.length-1)*this.gutterSize+`px)`,this.panelSizes[this.prevPanelIndex]=i,this.panelSizes[this.prevPanelIndex+1]=a,this.prevSize=parseFloat(i).toFixed(4),this.$emit(`resize`,{originalEvent:e,sizes:this.panelSizes})},onResizeEnd(e){this.isStateful()&&this.saveState(),this.$emit(`resizeend`,{originalEvent:e,sizes:this.panelSizes}),this.$refs.gutter.forEach(e=>e.setAttribute(`data-p-gutter-resizing`,!1)),this.$el.setAttribute(`data-p-resizing`,!1),this.clear()},repeat(e,t,n){this.onResizeStart(e,t,!0),this.onResize(e,n,!0)},setTimer(e,t,n){this.timer||=S(()=>{this.repeat(e,t,n)},40)},clearTimer(){this.timer&&=(clearInterval(this.timer),null)},onGutterKeyUp(){this.clearTimer(),this.onResizeEnd()},onGutterKeyDown(e,t){switch(e.code){case`ArrowLeft`:this.layout===`horizontal`&&this.setTimer(e,t,this.step*-1),e.preventDefault();break;case`ArrowRight`:this.layout===`horizontal`&&this.setTimer(e,t,this.step),e.preventDefault();break;case`ArrowDown`:this.layout===`vertical`&&this.setTimer(e,t,this.step*-1),e.preventDefault();break;case`ArrowUp`:this.layout===`vertical`&&this.setTimer(e,t,this.step),e.preventDefault()}},onGutterMouseDown(e,t){this.onResizeStart(e,t),this.bindMouseListeners()},onGutterTouchStart(e,t){this.onResizeStart(e,t),this.bindTouchListeners(),e.preventDefault()},onGutterTouchMove(e){this.onResize(e),e.preventDefault()},onGutterTouchEnd(e){this.onResizeEnd(e),this.unbindTouchListeners(),e.preventDefault()},bindMouseListeners(){this.mouseMoveListener||(this.mouseMoveListener=e=>this.onResize(e),document.addEventListener(`mousemove`,this.mouseMoveListener)),this.mouseUpListener||(this.mouseUpListener=e=>{this.onResizeEnd(e),this.unbindMouseListeners()},document.addEventListener(`mouseup`,this.mouseUpListener))},bindTouchListeners(){this.touchMoveListener||(this.touchMoveListener=e=>this.onResize(e.changedTouches[0]),document.addEventListener(`touchmove`,this.touchMoveListener)),this.touchEndListener||(this.touchEndListener=e=>{this.resizeEnd(e),this.unbindTouchListeners()},document.addEventListener(`touchend`,this.touchEndListener))},validateResize(e,t){return!(e>100||e<0||t>100||t<0||this.prevPanelMinSize>e||this.nextPanelMinSize>t)},unbindMouseListeners(){this.mouseMoveListener&&=(document.removeEventListener(`mousemove`,this.mouseMoveListener),null),this.mouseUpListener&&=(document.removeEventListener(`mouseup`,this.mouseUpListener),null)},unbindTouchListeners(){this.touchMoveListener&&=(document.removeEventListener(`touchmove`,this.touchMoveListener),null),this.touchEndListener&&=(document.removeEventListener(`touchend`,this.touchEndListener),null)},clear(){this.dragging=!1,this.size=null,this.startPos=null,this.prevPanelElement=null,this.nextPanelElement=null,this.prevPanelSize=null,this.nextPanelSize=null,this.gutterElement=null,this.prevPanelIndex=null},isStateful(){return this.stateKey!=null},getStorage(){switch(this.stateStorage){case`local`:return window.localStorage;case`session`:return window.sessionStorage;default:throw Error(this.stateStorage+` is not a valid value for the state storage, supported values are "local" and "session".`)}},saveState(){g(this.panelSizes)&&this.getStorage().setItem(this.stateKey,JSON.stringify(this.panelSizes))},restoreState(){let e=this.getStorage().getItem(this.stateKey);return e?(this.panelSizes=JSON.parse(e),[...this.$el.children].filter(e=>e.getAttribute(`data-pc-name`)===`splitterpanel`).forEach((e,t)=>{e.style.flexBasis=`calc(`+this.panelSizes[t]+`% - `+(this.panels.length-1)*this.gutterSize+`px)`}),!0):!1},resetState(){this.initializePanels()}},computed:{panels(){let e=[];return this.$slots.default().forEach(t=>{this.isSplitterPanel(t)?e.push(t):t.children instanceof Array&&t.children.forEach(t=>{this.isSplitterPanel(t)&&e.push(t)})}),e},panelSizeConfig(){return this.panels.map(e=>this.getPanelSize(e)).join(`,`)},gutterStyle(){return this.horizontal?{width:this.gutterSize+`px`}:{height:this.gutterSize+`px`}},horizontal(){return this.layout===`horizontal`},getPTOptions(){return{context:{nested:this.$parentInstance?.nestedState}}},prevPanelMinSize(){let e=x(this.panels[this.prevPanelIndex],`minSize`);return this.panels[this.prevPanelIndex].props&&e?e:0},nextPanelMinSize(){let e=x(this.panels[this.prevPanelIndex+1],`minSize`);return this.panels[this.prevPanelIndex+1].props&&e?e:0},dataP(){return y({[this.layout]:this.layout,nested:this.$parentInstance?.nestedState!=null})}}},D=[`data-p`],O=[`onMousedown`,`onTouchstart`,`onTouchmove`,`onTouchend`,`data-p`],k=[`aria-orientation`,`aria-valuenow`,`onKeydown`,`data-p`];function A(e,u,d,f,p,m){return n(),s(`div`,o({class:e.cx(`root`),"data-p-resizing":!1,"data-p":m.dataP},e.ptmi(`root`,m.getPTOptions)),[(n(!0),s(c,null,t(m.panels,(t,d)=>(n(),s(c,{key:d},[(n(),i(r(t),{tabindex:`-1`})),d===m.panels.length-1?a(``,!0):(n(),s(`div`,o({key:0,ref_for:!0,ref:`gutter`,class:e.cx(`gutter`),tabindex:`-1`,onMousedown:e=>m.onGutterMouseDown(e,d),onTouchstart:e=>m.onGutterTouchStart(e,d),onTouchmove:e=>m.onGutterTouchMove(e,d),onTouchend:e=>m.onGutterTouchEnd(e,d),"data-p-gutter-resizing":!1,"data-p":m.dataP},{ref_for:!0},e.ptm(`gutter`)),[l(`div`,o({class:e.cx(`gutterHandle`),role:`separator`,tabindex:`0`,style:[m.gutterStyle],"aria-orientation":e.layout,"aria-valuenow":p.prevSize,onKeyup:u[0]||=(...e)=>m.onGutterKeyUp&&m.onGutterKeyUp(...e),onKeydown:e=>m.onGutterKeyDown(e,d),"data-p":m.dataP},{ref_for:!0},e.ptm(`gutterHandle`)),null,16,k)],16,O))],64))),128))],16,D)}var j=b(E,[[`render`,A]]);export{T as n,C as r,j as t};