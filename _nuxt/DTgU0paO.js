import{n as e}from"./hePW80VL.js";import{R as t,V as n,k as r,p as i,u as a}from"./C0jfPRRZ.js";import{M as o,R as s,V as c,r as l,t as u}from"./BEu0NvCe.js";import{t as d}from"./BDNMzG2s.js";var f=l.extend({name:`scrollpanel`,style:`
    .p-scrollpanel-content-container {
        overflow: hidden;
        width: 100%;
        height: 100%;
        position: relative;
        z-index: 1;
        float: left;
    }

    .p-scrollpanel-content {
        height: calc(100% + calc(2 * dt('scrollpanel.bar.size')));
        width: calc(100% + calc(2 * dt('scrollpanel.bar.size')));
        padding-inline: 0 calc(2 * dt('scrollpanel.bar.size'));
        padding-block: 0 calc(2 * dt('scrollpanel.bar.size'));
        position: relative;
        overflow: auto;
        box-sizing: border-box;
        scrollbar-width: none;
    }

    .p-scrollpanel-content::-webkit-scrollbar {
        display: none;
    }

    .p-scrollpanel-bar {
        position: relative;
        border-radius: dt('scrollpanel.bar.border.radius');
        z-index: 2;
        cursor: pointer;
        opacity: 0;
        outline-color: transparent;
        background: dt('scrollpanel.bar.background');
        border: 0 none;
        transition:
            outline-color dt('scrollpanel.transition.duration'),
            opacity dt('scrollpanel.transition.duration');
    }

    .p-scrollpanel-bar:focus-visible {
        box-shadow: dt('scrollpanel.bar.focus.ring.shadow');
        outline: dt('scrollpanel.barfocus.ring.width') dt('scrollpanel.bar.focus.ring.style') dt('scrollpanel.bar.focus.ring.color');
        outline-offset: dt('scrollpanel.barfocus.ring.offset');
    }

    .p-scrollpanel-bar-y {
        width: dt('scrollpanel.bar.size');
        inset-block-start: 0;
    }

    .p-scrollpanel-bar-x {
        height: dt('scrollpanel.bar.size');
        inset-block-end: 0;
    }

    .p-scrollpanel-hidden {
        visibility: hidden;
    }

    .p-scrollpanel:hover .p-scrollpanel-bar,
    .p-scrollpanel:active .p-scrollpanel-bar {
        opacity: 1;
    }

    .p-scrollpanel-grabbed {
        user-select: none;
    }
`,classes:{root:`p-scrollpanel p-component`,contentContainer:`p-scrollpanel-content-container`,content:`p-scrollpanel-content`,barX:`p-scrollpanel-bar p-scrollpanel-bar-x`,barY:`p-scrollpanel-bar p-scrollpanel-bar-y`}}),p={name:`BaseScrollPanel`,extends:u,props:{step:{type:Number,default:5}},style:f,provide(){return{$pcScrollPanel:this,$parentInstance:this}}},m=e({default:()=>b}),h={name:`ScrollPanel`,extends:p,inheritAttrs:!1,initialized:!1,documentResizeListener:null,documentMouseMoveListener:null,documentMouseUpListener:null,frame:null,scrollXRatio:null,scrollYRatio:null,isXBarClicked:!1,isYBarClicked:!1,lastPageX:null,lastPageY:null,timer:null,outsideClickListener:null,data(){return{orientation:`vertical`,lastScrollTop:0,lastScrollLeft:0}},mounted(){this.$el.offsetParent&&this.initialize()},updated(){!this.initialized&&this.$el.offsetParent&&this.initialize()},beforeUnmount(){this.unbindDocumentResizeListener(),this.frame&&window.cancelAnimationFrame(this.frame)},methods:{initialize(){this.moveBar(),this.bindDocumentResizeListener(),this.calculateContainerHeight()},calculateContainerHeight(){let e=getComputedStyle(this.$el),t=getComputedStyle(this.$refs.xBar),n=s(this.$el)-parseInt(t.height,10);e[`max-height`]!==`none`&&n===0&&(this.$refs.content.offsetHeight+parseInt(t.height,10)>parseInt(e[`max-height`],10)?this.$el.style.height=e[`max-height`]:this.$el.style.height=this.$refs.content.offsetHeight+parseFloat(e.paddingTop)+parseFloat(e.paddingBottom)+parseFloat(e.borderTopWidth)+parseFloat(e.borderBottomWidth)+`px`)},moveBar(){if(this.$refs.content){let e=this.$refs.content.scrollWidth,t=this.$refs.content.clientWidth,n=(this.$el.clientHeight-this.$refs.xBar.clientHeight)*-1;this.scrollXRatio=t/e;let r=this.$refs.content.scrollHeight,i=this.$refs.content.clientHeight,a=(this.$el.clientWidth-this.$refs.yBar.clientWidth)*-1;this.scrollYRatio=i/r;let s=Math.max(this.scrollXRatio*100,10),l=Math.max(this.scrollYRatio*100,10);this.frame=this.requestAnimationFrame(()=>{this.$refs.xBar&&(this.scrollXRatio>=1?(this.$refs.xBar.setAttribute(`data-p-scrollpanel-hidden`,`true`),!this.isUnstyled&&c(this.$refs.xBar,`p-scrollpanel-hidden`)):(this.$refs.xBar.setAttribute(`data-p-scrollpanel-hidden`,`false`),!this.isUnstyled&&o(this.$refs.xBar,`p-scrollpanel-hidden`),this.$refs.xBar.style.cssText=`width:`+s+`%; inset-inline-start:`+Math.abs(this.$refs.content.scrollLeft)/(e-t)*(100-s)+`%;bottom:`+n+`px;`)),this.$refs.yBar&&(this.scrollYRatio>=1?(this.$refs.yBar.setAttribute(`data-p-scrollpanel-hidden`,`true`),!this.isUnstyled&&c(this.$refs.yBar,`p-scrollpanel-hidden`)):(this.$refs.yBar.setAttribute(`data-p-scrollpanel-hidden`,`false`),!this.isUnstyled&&o(this.$refs.yBar,`p-scrollpanel-hidden`),this.$refs.yBar.style.cssText=`height:`+l+`%; top: calc(`+this.$refs.content.scrollTop/(r-i)*(100-l)+`% - `+this.$refs.xBar.clientHeight+`px); inset-inline-end:`+a+`px;`))})}},onYBarMouseDown(e){this.isYBarClicked=!0,this.$refs.yBar.focus(),this.lastPageY=e.pageY,this.$refs.yBar.setAttribute(`data-p-scrollpanel-grabbed`,`true`),!this.isUnstyled&&c(this.$refs.yBar,`p-scrollpanel-grabbed`),document.body.setAttribute(`data-p-scrollpanel-grabbed`,`true`),!this.isUnstyled&&c(document.body,`p-scrollpanel-grabbed`),this.bindDocumentMouseListeners(),e.preventDefault()},onXBarMouseDown(e){this.isXBarClicked=!0,this.$refs.xBar.focus(),this.lastPageX=e.pageX,this.$refs.yBar.setAttribute(`data-p-scrollpanel-grabbed`,`false`),!this.isUnstyled&&c(this.$refs.xBar,`p-scrollpanel-grabbed`),document.body.setAttribute(`data-p-scrollpanel-grabbed`,`false`),!this.isUnstyled&&c(document.body,`p-scrollpanel-grabbed`),this.bindDocumentMouseListeners(),e.preventDefault()},onScroll(e){this.lastScrollLeft===e.target.scrollLeft?this.lastScrollTop!==e.target.scrollTop&&(this.lastScrollTop=e.target.scrollTop,this.orientation=`vertical`):(this.lastScrollLeft=e.target.scrollLeft,this.orientation=`horizontal`),this.moveBar()},onKeyDown(e){if(this.orientation===`vertical`)switch(e.code){case`ArrowDown`:this.setTimer(`scrollTop`,this.step),e.preventDefault();break;case`ArrowUp`:this.setTimer(`scrollTop`,this.step*-1),e.preventDefault();break;case`ArrowLeft`:case`ArrowRight`:e.preventDefault()}else if(this.orientation===`horizontal`)switch(e.code){case`ArrowRight`:this.setTimer(`scrollLeft`,this.step),e.preventDefault();break;case`ArrowLeft`:this.setTimer(`scrollLeft`,this.step*-1),e.preventDefault();break;case`ArrowDown`:case`ArrowUp`:e.preventDefault()}},onKeyUp(){this.clearTimer()},repeat(e,t){this.$refs.content[e]+=t,this.moveBar()},setTimer(e,t){this.clearTimer(),this.timer=setTimeout(()=>{this.repeat(e,t)},40)},clearTimer(){this.timer&&clearTimeout(this.timer)},onDocumentMouseMove(e){this.isXBarClicked?this.onMouseMoveForXBar(e):(this.isYBarClicked||this.onMouseMoveForXBar(e),this.onMouseMoveForYBar(e))},onMouseMoveForXBar(e){let t=e.pageX-this.lastPageX;this.lastPageX=e.pageX,this.frame=this.requestAnimationFrame(()=>{this.$refs.content.scrollLeft+=t/this.scrollXRatio})},onMouseMoveForYBar(e){let t=e.pageY-this.lastPageY;this.lastPageY=e.pageY,this.frame=this.requestAnimationFrame(()=>{this.$refs.content.scrollTop+=t/this.scrollYRatio})},onFocus(e){this.$refs.xBar.isSameNode(e.target)?this.orientation=`horizontal`:this.$refs.yBar.isSameNode(e.target)&&(this.orientation=`vertical`)},onBlur(){this.orientation===`horizontal`&&(this.orientation=`vertical`)},onDocumentMouseUp(){this.$refs.yBar.setAttribute(`data-p-scrollpanel-grabbed`,`false`),!this.isUnstyled&&o(this.$refs.yBar,`p-scrollpanel-grabbed`),this.$refs.xBar.setAttribute(`data-p-scrollpanel-grabbed`,`false`),!this.isUnstyled&&o(this.$refs.xBar,`p-scrollpanel-grabbed`),document.body.setAttribute(`data-p-scrollpanel-grabbed`,`false`),!this.isUnstyled&&o(document.body,`p-scrollpanel-grabbed`),this.unbindDocumentMouseListeners(),this.isXBarClicked=!1,this.isYBarClicked=!1},requestAnimationFrame(e){return(window.requestAnimationFrame||this.timeoutFrame)(e)},refresh(){this.moveBar()},scrollTop(e){let t=this.$refs.content.scrollHeight-this.$refs.content.clientHeight;e=e>t?t:e>0?e:0,this.$refs.content.scrollTop=e},timeoutFrame(e){setTimeout(e,0)},bindDocumentMouseListeners(){this.documentMouseMoveListener||(this.documentMouseMoveListener=e=>{this.onDocumentMouseMove(e)},document.addEventListener(`mousemove`,this.documentMouseMoveListener)),this.documentMouseUpListener||(this.documentMouseUpListener=e=>{this.onDocumentMouseUp(e)},document.addEventListener(`mouseup`,this.documentMouseUpListener))},unbindDocumentMouseListeners(){this.documentMouseMoveListener&&=(document.removeEventListener(`mousemove`,this.documentMouseMoveListener),null),this.documentMouseUpListener&&=(document.removeEventListener(`mouseup`,this.documentMouseUpListener),null)},bindDocumentResizeListener(){this.documentResizeListener||(this.documentResizeListener=()=>{this.moveBar()},window.addEventListener(`resize`,this.documentResizeListener))},unbindDocumentResizeListener(){this.documentResizeListener&&=(window.removeEventListener(`resize`,this.documentResizeListener),null)}},computed:{contentId(){return this.$id+`_content`}}},g=[`id`],_=[`aria-controls`,`aria-valuenow`],v=[`aria-controls`,`aria-valuenow`];function y(e,o,s,c,l,u){return t(),i(`div`,r({class:e.cx(`root`)},e.ptmi(`root`)),[a(`div`,r({class:e.cx(`contentContainer`)},e.ptm(`contentContainer`)),[a(`div`,r({ref:`content`,id:u.contentId,class:e.cx(`content`),onScroll:o[0]||=(...e)=>u.onScroll&&u.onScroll(...e),onMouseenter:o[1]||=(...e)=>u.moveBar&&u.moveBar(...e)},e.ptm(`content`)),[n(e.$slots,`default`)],16,g)],16),a(`div`,r({ref:`xBar`,class:e.cx(`barx`),tabindex:`0`,role:`scrollbar`,"aria-orientation":`horizontal`,"aria-controls":u.contentId,"aria-valuenow":l.lastScrollLeft,onMousedown:o[2]||=(...e)=>u.onXBarMouseDown&&u.onXBarMouseDown(...e),onKeydown:o[3]||=e=>u.onKeyDown(e),onKeyup:o[4]||=(...e)=>u.onKeyUp&&u.onKeyUp(...e),onFocus:o[5]||=(...e)=>u.onFocus&&u.onFocus(...e),onBlur:o[6]||=(...e)=>u.onBlur&&u.onBlur(...e)},e.ptm(`barx`),{"data-pc-group-section":`bar`}),null,16,_),a(`div`,r({ref:`yBar`,class:e.cx(`bary`),tabindex:`0`,role:`scrollbar`,"aria-orientation":`vertical`,"aria-controls":u.contentId,"aria-valuenow":l.lastScrollTop,onMousedown:o[7]||=(...e)=>u.onYBarMouseDown&&u.onYBarMouseDown(...e),onKeydown:o[8]||=e=>u.onKeyDown(e),onKeyup:o[9]||=(...e)=>u.onKeyUp&&u.onKeyUp(...e),onFocus:o[10]||=(...e)=>u.onFocus&&u.onFocus(...e)},e.ptm(`bary`),{"data-pc-group-section":`bar`}),null,16,v)],16)}var b=d(h,[[`render`,y]]);export{m as n,f as r,b as t};