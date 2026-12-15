//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{t}from"./ZK_P3ndf.js";import{B as n,Bt as r,Gn as i,Hn as a,Rn as o,Un as s,Wn as c,Wt as l,Y as u,_ as d,dr as f,f as p,fn as m,gt as h,hr as g,lr as _,nr as v,pt as y,qt as b,s as x,vt as S}from"#entry";var C=n.extend({name:`splitter`,style:`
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
`,classes:{root:({props:e})=>[`p-splitter p-component`,`p-splitter-`+e.layout],gutter:`p-splitter-gutter`,gutterHandle:`p-splitter-gutter-handle`}}),w={name:`BaseSplitter`,extends:x,props:{layout:{type:String,default:`horizontal`},gutterSize:{type:Number,default:4},stateKey:{type:String,default:null},stateStorage:{type:String,default:`session`},step:{type:Number,default:5}},style:C,provide(){return{$pcSplitter:this,$parentInstance:this}}},T=e({default:()=>j}),E={name:`Splitter`,extends:w,inheritAttrs:!1,emits:[`resizestart`,`resizeend`,`resize`],dragging:!1,mouseMoveListener:null,mouseUpListener:null,touchMoveListener:null,touchEndListener:null,size:null,gutterElement:null,startPos:null,prevPanelElement:null,nextPanelElement:null,nextPanelSize:null,prevPanelSize:null,panelSizes:null,prevPanelIndex:null,timer:null,data(){return{prevSize:null}},mounted(){this.initializePanels()},watch:{panelSizeConfig(){this.initializePanels()}},beforeUnmount(){this.clear(),this.unbindMouseListeners()},methods:{isSplitterPanel(e){return e.type.name===`SplitterPanel`},getPanelSize(e){return(e.props&&m(e.props.size)?e.props.size:null)??100/this.panels.length},initializePanels(){if(this.panels&&this.panels.length){let e=!1;if(this.isStateful()&&(e=this.restoreState()),!e){let e=[...this.$el.children].filter(e=>e.getAttribute(`data-pc-name`)===`splitterpanel`),t=[];this.panels.map((n,r)=>{let i=this.getPanelSize(n);t[r]=i,e[r].style.flexBasis=`calc(`+i+`% - `+(this.panels.length-1)*this.gutterSize+`px)`}),this.panelSizes=t,this.prevSize=parseFloat(t[0]).toFixed(4)}}},onResizeStart(e,t,n){this.gutterElement=e.currentTarget||e.target.parentElement,this.size=this.horizontal?y(this.$el):h(this.$el),n||(this.dragging=!0,this.startPos=this.layout===`horizontal`?e.pageX||e.changedTouches[0].pageX:e.pageY||e.changedTouches[0].pageY),this.prevPanelElement=this.gutterElement.previousElementSibling,this.nextPanelElement=this.gutterElement.nextElementSibling,n?(this.prevPanelSize=this.horizontal?r(this.prevPanelElement,!0):u(this.prevPanelElement,!0),this.nextPanelSize=this.horizontal?r(this.nextPanelElement,!0):u(this.nextPanelElement,!0)):(this.prevPanelSize=100*(this.horizontal?r(this.prevPanelElement,!0):u(this.prevPanelElement,!0))/this.size,this.nextPanelSize=100*(this.horizontal?r(this.nextPanelElement,!0):u(this.nextPanelElement,!0))/this.size),this.prevPanelIndex=t,this.$emit(`resizestart`,{originalEvent:e,sizes:this.panelSizes}),this.$refs.gutter[t].setAttribute(`data-p-gutter-resizing`,!0),this.$el.setAttribute(`data-p-resizing`,!0)},onResize(e,t,n){let r,i,a;n?this.horizontal?(i=100*(this.prevPanelSize+t)/this.size,a=100*(this.nextPanelSize-t)/this.size):(i=100*(this.prevPanelSize-t)/this.size,a=100*(this.nextPanelSize+t)/this.size):(r=this.horizontal?S(this.$el)?(this.startPos-e.pageX)*100/this.size:(e.pageX-this.startPos)*100/this.size:(e.pageY-this.startPos)*100/this.size,i=this.prevPanelSize+r,a=this.nextPanelSize-r),this.validateResize(i,a)||(i=Math.min(Math.max(this.prevPanelMinSize,i),100-this.nextPanelMinSize),a=Math.min(Math.max(this.nextPanelMinSize,a),100-this.prevPanelMinSize)),this.prevPanelElement.style.flexBasis=`calc(`+i+`% - `+(this.panels.length-1)*this.gutterSize+`px)`,this.nextPanelElement.style.flexBasis=`calc(`+a+`% - `+(this.panels.length-1)*this.gutterSize+`px)`,this.panelSizes[this.prevPanelIndex]=i,this.panelSizes[this.prevPanelIndex+1]=a,this.prevSize=parseFloat(i).toFixed(4),this.$emit(`resize`,{originalEvent:e,sizes:this.panelSizes})},onResizeEnd(e){this.isStateful()&&this.saveState(),this.$emit(`resizeend`,{originalEvent:e,sizes:this.panelSizes}),this.$refs.gutter.forEach(e=>e.setAttribute(`data-p-gutter-resizing`,!1)),this.$el.setAttribute(`data-p-resizing`,!1),this.clear()},repeat(e,t,n){this.onResizeStart(e,t,!0),this.onResize(e,n,!0)},setTimer(e,n,r){this.timer||=t(()=>{this.repeat(e,n,r)},40)},clearTimer(){this.timer&&=(clearInterval(this.timer),null)},onGutterKeyUp(){this.clearTimer(),this.onResizeEnd()},onGutterKeyDown(e,t){switch(e.code){case`ArrowLeft`:this.layout===`horizontal`&&this.setTimer(e,t,this.step*-1),e.preventDefault();break;case`ArrowRight`:this.layout===`horizontal`&&this.setTimer(e,t,this.step),e.preventDefault();break;case`ArrowDown`:this.layout===`vertical`&&this.setTimer(e,t,this.step*-1),e.preventDefault();break;case`ArrowUp`:this.layout===`vertical`&&this.setTimer(e,t,this.step),e.preventDefault()}},onGutterMouseDown(e,t){this.onResizeStart(e,t),this.bindMouseListeners()},onGutterTouchStart(e,t){this.onResizeStart(e,t),this.bindTouchListeners(),e.preventDefault()},onGutterTouchMove(e){this.onResize(e),e.preventDefault()},onGutterTouchEnd(e){this.onResizeEnd(e),this.unbindTouchListeners(),e.preventDefault()},bindMouseListeners(){this.mouseMoveListener||(this.mouseMoveListener=e=>this.onResize(e),document.addEventListener(`mousemove`,this.mouseMoveListener)),this.mouseUpListener||(this.mouseUpListener=e=>{this.onResizeEnd(e),this.unbindMouseListeners()},document.addEventListener(`mouseup`,this.mouseUpListener))},bindTouchListeners(){this.touchMoveListener||(this.touchMoveListener=e=>this.onResize(e.changedTouches[0]),document.addEventListener(`touchmove`,this.touchMoveListener)),this.touchEndListener||(this.touchEndListener=e=>{this.resizeEnd(e),this.unbindTouchListeners()},document.addEventListener(`touchend`,this.touchEndListener))},validateResize(e,t){return!(e>100||e<0||t>100||t<0||this.prevPanelMinSize>e||this.nextPanelMinSize>t)},unbindMouseListeners(){this.mouseMoveListener&&=(document.removeEventListener(`mousemove`,this.mouseMoveListener),null),this.mouseUpListener&&=(document.removeEventListener(`mouseup`,this.mouseUpListener),null)},unbindTouchListeners(){this.touchMoveListener&&=(document.removeEventListener(`touchmove`,this.touchMoveListener),null),this.touchEndListener&&=(document.removeEventListener(`touchend`,this.touchEndListener),null)},clear(){this.dragging=!1,this.size=null,this.startPos=null,this.prevPanelElement=null,this.nextPanelElement=null,this.prevPanelSize=null,this.nextPanelSize=null,this.gutterElement=null,this.prevPanelIndex=null},isStateful(){return this.stateKey!=null},getStorage(){switch(this.stateStorage){case`local`:return window.localStorage;case`session`:return window.sessionStorage;default:throw Error(this.stateStorage+` is not a valid value for the state storage, supported values are "local" and "session".`)}},saveState(){b(this.panelSizes)&&this.getStorage().setItem(this.stateKey,JSON.stringify(this.panelSizes))},restoreState(){let e=this.getStorage().getItem(this.stateKey);return e?(this.panelSizes=JSON.parse(e),[...this.$el.children].filter(e=>e.getAttribute(`data-pc-name`)===`splitterpanel`).forEach((e,t)=>{e.style.flexBasis=`calc(`+this.panelSizes[t]+`% - `+(this.panels.length-1)*this.gutterSize+`px)`}),!0):!1},resetState(){this.initializePanels()}},computed:{panels(){let e=[];return this.$slots.default().forEach(t=>{this.isSplitterPanel(t)?e.push(t):t.children instanceof Array&&t.children.forEach(t=>{this.isSplitterPanel(t)&&e.push(t)})}),e},panelSizeConfig(){return this.panels.map(e=>this.getPanelSize(e)).join(`,`)},gutterStyle(){return this.horizontal?{width:this.gutterSize+`px`}:{height:this.gutterSize+`px`}},horizontal(){return this.layout===`horizontal`},getPTOptions(){return{context:{nested:this.$parentInstance?.nestedState}}},prevPanelMinSize(){let e=p(this.panels[this.prevPanelIndex],`minSize`);return this.panels[this.prevPanelIndex].props&&e?e:0},nextPanelMinSize(){let e=p(this.panels[this.prevPanelIndex+1],`minSize`);return this.panels[this.prevPanelIndex+1].props&&e?e:0},dataP(){return l({[this.layout]:this.layout,nested:this.$parentInstance?.nestedState!=null})}}},D=[`data-p`],O=[`onMousedown`,`onTouchstart`,`onTouchmove`,`onTouchend`,`data-p`],k=[`aria-orientation`,`aria-valuenow`,`onKeydown`,`data-p`];function A(e,t,n,r,l,u){return _(),i(`div`,v({class:e.cx(`root`),"data-p-resizing":!1,"data-p":u.dataP},e.ptmi(`root`,u.getPTOptions)),[(_(!0),i(o,null,f(u.panels,(n,r)=>(_(),i(o,{key:r},[(_(),s(g(n),{tabindex:`-1`})),r===u.panels.length-1?c(``,!0):(_(),i(`div`,v({key:0,ref_for:!0,ref:`gutter`,class:e.cx(`gutter`),tabindex:`-1`,onMousedown:e=>u.onGutterMouseDown(e,r),onTouchstart:e=>u.onGutterTouchStart(e,r),onTouchmove:e=>u.onGutterTouchMove(e,r),onTouchend:e=>u.onGutterTouchEnd(e,r),"data-p-gutter-resizing":!1,"data-p":u.dataP},{ref_for:!0},e.ptm(`gutter`)),[a(`div`,v({class:e.cx(`gutterHandle`),role:`separator`,tabindex:`0`,style:[u.gutterStyle],"aria-orientation":e.layout,"aria-valuenow":l.prevSize,onKeyup:t[0]||=(...e)=>u.onGutterKeyUp&&u.onGutterKeyUp(...e),onKeydown:e=>u.onGutterKeyDown(e,r),"data-p":u.dataP},{ref_for:!0},e.ptm(`gutterHandle`)),null,16,k)],16,O))],64))),128))],16,D)}var j=d(E,[[`render`,A]]);export{T as n,C as r,j as t};