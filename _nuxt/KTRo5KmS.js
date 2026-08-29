import{n as e}from"./hePW80VL.js";import{R as t,f as n,k as r,p as i,u as a}from"./C0jfPRRZ.js";import{B as o,N as s,m as c,nt as l,r as u}from"./BEu0NvCe.js";import{t as d}from"./CRHlWn3X.js";import{t as f}from"./BDNMzG2s.js";import{t as p}from"./BivimFW1.js";var m=u.extend({name:`slider`,style:`
    .p-slider {
        display: block;
        position: relative;
        background: dt('slider.track.background');
        border-radius: dt('slider.track.border.radius');
    }

    .p-slider-handle {
        cursor: grab;
        touch-action: none;
        user-select: none;
        display: flex;
        justify-content: center;
        align-items: center;
        height: dt('slider.handle.height');
        width: dt('slider.handle.width');
        background: dt('slider.handle.background');
        border-radius: dt('slider.handle.border.radius');
        transition:
            background dt('slider.transition.duration'),
            color dt('slider.transition.duration'),
            border-color dt('slider.transition.duration'),
            box-shadow dt('slider.transition.duration'),
            outline-color dt('slider.transition.duration');
        outline-color: transparent;
    }

    .p-slider-handle::before {
        content: '';
        width: dt('slider.handle.content.width');
        height: dt('slider.handle.content.height');
        display: block;
        background: dt('slider.handle.content.background');
        border-radius: dt('slider.handle.content.border.radius');
        box-shadow: dt('slider.handle.content.shadow');
        transition: background dt('slider.transition.duration');
    }

    .p-slider:not(.p-disabled) .p-slider-handle:hover {
        background: dt('slider.handle.hover.background');
    }

    .p-slider:not(.p-disabled) .p-slider-handle:hover::before {
        background: dt('slider.handle.content.hover.background');
    }

    .p-slider-handle:focus-visible {
        box-shadow: dt('slider.handle.focus.ring.shadow');
        outline: dt('slider.handle.focus.ring.width') dt('slider.handle.focus.ring.style') dt('slider.handle.focus.ring.color');
        outline-offset: dt('slider.handle.focus.ring.offset');
    }

    .p-slider-range {
        display: block;
        background: dt('slider.range.background');
        border-radius: dt('slider.track.border.radius');
    }

    .p-slider.p-slider-horizontal {
        height: dt('slider.track.size');
    }

    .p-slider-horizontal .p-slider-range {
        inset-block-start: 0;
        inset-inline-start: 0;
        height: 100%;
    }

    .p-slider-horizontal .p-slider-handle {
        inset-block-start: 50%;
        margin-block-start: calc(-1 * calc(dt('slider.handle.height') / 2));
        margin-inline-start: calc(-1 * calc(dt('slider.handle.width') / 2));
    }

    .p-slider-vertical {
        min-height: 100px;
        width: dt('slider.track.size');
    }

    .p-slider-vertical .p-slider-handle {
        inset-inline-start: 50%;
        margin-inline-start: calc(-1 * calc(dt('slider.handle.width') / 2));
        margin-block-end: calc(-1 * calc(dt('slider.handle.height') / 2));
    }

    .p-slider-vertical .p-slider-range {
        inset-block-end: 0;
        inset-inline-start: 0;
        width: 100%;
    }
`,classes:{root:({instance:e,props:t})=>[`p-slider p-component`,{"p-disabled":t.disabled,"p-invalid":e.$invalid,"p-slider-horizontal":t.orientation===`horizontal`,"p-slider-vertical":t.orientation===`vertical`}],range:`p-slider-range`,handle:`p-slider-handle`},inlineStyles:{handle:{position:`absolute`},range:{position:`absolute`}}}),h={name:`BaseSlider`,extends:p,props:{min:{type:Number,default:0},max:{type:Number,default:100},orientation:{type:String,default:`horizontal`},step:{type:Number,default:null},range:{type:Boolean,default:!1},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:m,provide(){return{$pcSlider:this,$parentInstance:this}}},g=e({default:()=>w}),_={name:`Slider`,extends:h,inheritAttrs:!1,emits:[`change`,`slideend`],dragging:!1,handleIndex:null,initX:null,initY:null,barWidth:null,barHeight:null,dragListener:null,dragEndListener:null,beforeUnmount(){this.unbindDragListeners()},methods:{updateDomData(){let e=this.$el.getBoundingClientRect();this.initX=e.left+l(),this.initY=e.top+c(),this.barWidth=this.$el.offsetWidth,this.barHeight=this.$el.offsetHeight},setValue(e){let t,n=e.touches?e.touches[0].pageX:e.pageX,r=e.touches?e.touches[0].pageY:e.pageY;t=this.orientation===`horizontal`?o(this.$el)?(this.initX+this.barWidth-n)*100/this.barWidth:(n-this.initX)*100/this.barWidth:(this.initY+this.barHeight-r)*100/this.barHeight;let i=(this.max-this.min)*(t/100)+this.min;if(this.step){let e=this.range?this.value[this.handleIndex]:this.value,t=i-e;t<0?i=e+Math.ceil(i/this.step-e/this.step)*this.step:t>0&&(i=e+Math.floor(i/this.step-e/this.step)*this.step)}else i=Math.floor(i);this.updateModel(e,i)},updateModel(e,t){let n=Math.round(t*100)/100,r;this.range?(r=this.value?[...this.value]:[],this.handleIndex==0?(n<this.min?n=this.min:n>=this.max&&(n=this.max),r[0]=n):(n>this.max?n=this.max:n<=this.min&&(n=this.min),r[1]=n)):(n<this.min?n=this.min:n>this.max&&(n=this.max),r=n),this.writeValue(r,e),this.$emit(`change`,r)},onDragStart(e,t){this.disabled||(this.$el.setAttribute(`data-p-sliding`,!0),this.dragging=!0,this.updateDomData(),this.handleIndex=this.range&&this.value[0]===this.max?0:t,e.currentTarget.focus())},onDrag(e){this.dragging&&this.setValue(e)},onDragEnd(e){this.dragging&&(this.dragging=!1,this.$el.setAttribute(`data-p-sliding`,!1),this.$emit(`slideend`,{originalEvent:e,value:this.value}))},onBarClick(e){this.disabled||s(e.target,`data-pc-section`)!==`handle`&&(this.updateDomData(),this.setValue(e))},onMouseDown(e,t){this.bindDragListeners(),this.onDragStart(e,t)},onKeyDown(e,t){switch(this.handleIndex=t,e.code){case`ArrowDown`:case`ArrowLeft`:this.decrementValue(e,t),e.preventDefault();break;case`ArrowUp`:case`ArrowRight`:this.incrementValue(e,t),e.preventDefault();break;case`PageDown`:this.decrementValue(e,t,!0),e.preventDefault();break;case`PageUp`:this.incrementValue(e,t,!0),e.preventDefault();break;case`Home`:this.updateModel(e,this.min),e.preventDefault();break;case`End`:this.updateModel(e,this.max),e.preventDefault()}},onBlur(e,t){this.formField.onBlur?.(e)},decrementValue(e,t,n=!1){let r;r=this.range?this.step?this.value[t]-this.step:this.value[t]-1:this.step?this.value-this.step:!this.step&&n?this.value-10:this.value-1,this.updateModel(e,r),e.preventDefault()},incrementValue(e,t,n=!1){let r;r=this.range?this.step?this.value[t]+this.step:this.value[t]+1:this.step?this.value+this.step:!this.step&&n?this.value+10:this.value+1,this.updateModel(e,r),e.preventDefault()},bindDragListeners(){this.dragListener||(this.dragListener=this.onDrag.bind(this),document.addEventListener(`mousemove`,this.dragListener)),this.dragEndListener||(this.dragEndListener=this.onDragEnd.bind(this),document.addEventListener(`mouseup`,this.dragEndListener))},unbindDragListeners(){this.dragListener&&=(document.removeEventListener(`mousemove`,this.dragListener),null),this.dragEndListener&&=(document.removeEventListener(`mouseup`,this.dragEndListener),null)},rangeStyle(){if(this.range){let e=this.rangeEndPosition>this.rangeStartPosition?this.rangeEndPosition-this.rangeStartPosition:this.rangeStartPosition-this.rangeEndPosition,t=this.rangeEndPosition>this.rangeStartPosition?this.rangeStartPosition:this.rangeEndPosition;return this.horizontal?{"inset-inline-start":t+`%`,width:e+`%`}:{bottom:t+`%`,height:e+`%`}}return this.horizontal?{width:this.handlePosition+`%`}:{height:this.handlePosition+`%`}},handleStyle(){return this.horizontal?{"inset-inline-start":this.handlePosition+`%`}:{bottom:this.handlePosition+`%`}},rangeStartHandleStyle(){return this.horizontal?{"inset-inline-start":this.rangeStartPosition+`%`}:{bottom:this.rangeStartPosition+`%`}},rangeEndHandleStyle(){return this.horizontal?{"inset-inline-start":this.rangeEndPosition+`%`}:{bottom:this.rangeEndPosition+`%`}}},computed:{value(){return this.range?[this.d_value?.[0]??this.min,this.d_value?.[1]??this.max]:this.d_value??this.min},horizontal(){return this.orientation===`horizontal`},vertical(){return this.orientation===`vertical`},handlePosition(){return this.value<this.min?0:this.value>this.max?100:(this.value-this.min)*100/(this.max-this.min)},rangeStartPosition(){return this.value&&this.value[0]!==void 0?this.value[0]<this.min?0:(this.value[0]-this.min)*100/(this.max-this.min):0},rangeEndPosition(){return this.value&&this.value.length===2&&this.value[1]!==void 0?this.value[1]>this.max?100:(this.value[1]-this.min)*100/(this.max-this.min):100},dataP(){return d({[this.orientation]:this.orientation})}}},v=[`data-p`],y=[`data-p`],b=[`tabindex`,`aria-valuemin`,`aria-valuenow`,`aria-valuemax`,`aria-labelledby`,`aria-label`,`aria-orientation`,`data-p`],x=[`tabindex`,`aria-valuemin`,`aria-valuenow`,`aria-valuemax`,`aria-labelledby`,`aria-label`,`aria-orientation`,`data-p`],S=[`tabindex`,`aria-valuemin`,`aria-valuenow`,`aria-valuemax`,`aria-labelledby`,`aria-label`,`aria-orientation`,`data-p`];function C(e,o,s,c,l,u){return t(),i(`div`,r({class:e.cx(`root`),onClick:o[18]||=(...e)=>u.onBarClick&&u.onBarClick(...e)},e.ptmi(`root`),{"data-p-sliding":!1,"data-p":u.dataP}),[a(`span`,r({class:e.cx(`range`),style:[e.sx(`range`),u.rangeStyle()]},e.ptm(`range`),{"data-p":u.dataP}),null,16,y),e.range?n(``,!0):(t(),i(`span`,r({key:0,class:e.cx(`handle`),style:[e.sx(`handle`),u.handleStyle()],onTouchstartPassive:o[0]||=e=>u.onDragStart(e),onTouchmovePassive:o[1]||=e=>u.onDrag(e),onTouchend:o[2]||=e=>u.onDragEnd(e),onMousedown:o[3]||=e=>u.onMouseDown(e),onKeydown:o[4]||=e=>u.onKeyDown(e),onBlur:o[5]||=e=>u.onBlur(e),tabindex:e.tabindex,role:`slider`,"aria-valuemin":e.min,"aria-valuenow":e.d_value,"aria-valuemax":e.max,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-orientation":e.orientation},e.ptm(`handle`),{"data-p":u.dataP}),null,16,b)),e.range?(t(),i(`span`,r({key:1,class:e.cx(`handle`),style:[e.sx(`handle`),u.rangeStartHandleStyle()],onTouchstartPassive:o[6]||=e=>u.onDragStart(e,0),onTouchmovePassive:o[7]||=e=>u.onDrag(e),onTouchend:o[8]||=e=>u.onDragEnd(e),onMousedown:o[9]||=e=>u.onMouseDown(e,0),onKeydown:o[10]||=e=>u.onKeyDown(e,0),onBlur:o[11]||=e=>u.onBlur(e,0),tabindex:e.tabindex,role:`slider`,"aria-valuemin":e.min,"aria-valuenow":e.d_value?e.d_value[0]:null,"aria-valuemax":e.max,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-orientation":e.orientation},e.ptm(`startHandler`),{"data-p":u.dataP}),null,16,x)):n(``,!0),e.range?(t(),i(`span`,r({key:2,class:e.cx(`handle`),style:[e.sx(`handle`),u.rangeEndHandleStyle()],onTouchstartPassive:o[12]||=e=>u.onDragStart(e,1),onTouchmovePassive:o[13]||=e=>u.onDrag(e),onTouchend:o[14]||=e=>u.onDragEnd(e),onMousedown:o[15]||=e=>u.onMouseDown(e,1),onKeydown:o[16]||=e=>u.onKeyDown(e,1),onBlur:o[17]||=e=>u.onBlur(e,1),tabindex:e.tabindex,role:`slider`,"aria-valuemin":e.min,"aria-valuenow":e.d_value?e.d_value[1]:null,"aria-valuemax":e.max,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,"aria-orientation":e.orientation},e.ptm(`endHandler`),{"data-p":u.dataP}),null,16,S)):n(``,!0)],16,v)}var w=f(_,[[`render`,C]]);export{g as n,m as r,w as t};