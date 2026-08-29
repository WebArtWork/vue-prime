import{n as e}from"./hePW80VL.js";import{Ft as t,R as n,f as r,k as i,ot as a,p as o,pt as s,u as c}from"./C0jfPRRZ.js";import{f as l,r as u}from"./BEu0NvCe.js";import{t as d}from"./BDNMzG2s.js";import{t as f}from"./BivimFW1.js";var p=u.extend({name:`knob`,style:`
    .p-knob-range {
        fill: none;
        transition: stroke 0.1s ease-in;
    }

    .p-knob-value {
        animation-name: p-knob-dash-frame;
        animation-fill-mode: forwards;
        fill: none;
    }

    .p-knob-text {
        font-size: 1.3rem;
        text-align: center;
    }

    .p-knob svg {
        border-radius: 50%;
        outline-color: transparent;
        transition:
            background dt('knob.transition.duration'),
            color dt('knob.transition.duration'),
            outline-color dt('knob.transition.duration'),
            box-shadow dt('knob.transition.duration');
    }

    .p-knob svg:focus-visible {
        box-shadow: dt('knob.focus.ring.shadow');
        outline: dt('knob.focus.ring.width') dt('knob.focus.ring.style') dt('knob.focus.ring.color');
        outline-offset: dt('knob.focus.ring.offset');
    }

    @keyframes p-knob-dash-frame {
        100% {
            stroke-dashoffset: 0;
        }
    }
`,classes:{root:({instance:e,props:t})=>[`p-knob p-component`,{"p-disabled":t.disabled,"p-invalid":e.$invalid}],range:`p-knob-range`,value:`p-knob-value`,text:`p-knob-text`}}),m={name:`BaseKnob`,extends:f,props:{size:{type:Number,default:100},readonly:{type:Boolean,default:!1},step:{type:Number,default:1},min:{type:Number,default:0},max:{type:Number,default:100},valueColor:{type:String,default:()=>l(`knob.value.background`).variable},rangeColor:{type:String,default:()=>l(`knob.range.background`).variable},textColor:{type:String,default:()=>l(`knob.text.color`).variable},strokeWidth:{type:Number,default:14},showValue:{type:Boolean,default:!0},valueTemplate:{type:[String,Function],default:`{value}`},tabindex:{type:Number,default:0},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:p,provide(){return{$pcKnob:this,$parentInstance:this}}},h=e({default:()=>C}),g=3.14159265358979,_={name:`Knob`,extends:m,inheritAttrs:!1,emits:[`change`],data(){return{radius:40,midX:50,midY:50,minRadians:4*g/3,maxRadians:-3.14159265358979/3}},methods:{updateValueByOffset(e,t){let n=e-this.size/2,r=this.size/2-t,i=Math.atan2(r,n),a=-3.14159265358979/2-g/6;this.updateModel(i,a)},updateModel(e,t){let n;if(e>this.maxRadians)n=this.mapRange(e,this.minRadians,this.maxRadians,this.min,this.max);else if(e<t)n=this.mapRange(e+2*g,this.minRadians,this.maxRadians,this.min,this.max);else return;let r=Math.round((n-this.min)/this.step)*this.step+this.min;this.writeValue(r),this.$emit(`change`,r)},updateModelValue(e){e>this.max?this.writeValue(this.max):e<this.min?this.writeValue(this.min):this.writeValue(e)},mapRange(e,t,n,r,i){return(e-t)*(i-r)/(n-t)+r},onClick(e){!this.disabled&&!this.readonly&&this.updateValueByOffset(e.offsetX,e.offsetY)},onBlur(e){this.formField.onBlur?.(e)},onMouseDown(e){!this.disabled&&!this.readonly&&(window.addEventListener(`mousemove`,this.onMouseMove),window.addEventListener(`mouseup`,this.onMouseUp),e.preventDefault())},onMouseUp(e){!this.disabled&&!this.readonly&&(window.removeEventListener(`mousemove`,this.onMouseMove),window.removeEventListener(`mouseup`,this.onMouseUp),e.preventDefault())},onTouchStart(e){!this.disabled&&!this.readonly&&(window.addEventListener(`touchmove`,this.onTouchMove),window.addEventListener(`touchend`,this.onTouchEnd),e.preventDefault())},onTouchEnd(e){!this.disabled&&!this.readonly&&(window.removeEventListener(`touchmove`,this.onTouchMove),window.removeEventListener(`touchend`,this.onTouchEnd),e.preventDefault())},onMouseMove(e){!this.disabled&&!this.readonly&&(this.updateValueByOffset(e.offsetX,e.offsetY),e.preventDefault())},onTouchMove(e){if(!this.disabled&&!this.readonly&&e.touches.length==1){let t=this.$el.getBoundingClientRect(),n=e.targetTouches.item(0),r=n.clientX-t.left,i=n.clientY-t.top;this.updateValueByOffset(r,i)}},onKeyDown(e){if(!this.disabled&&!this.readonly)switch(e.code){case`ArrowRight`:case`ArrowUp`:e.preventDefault(),this.updateModelValue(this.d_value+this.step);break;case`ArrowLeft`:case`ArrowDown`:e.preventDefault(),this.updateModelValue(this.d_value-this.step);break;case`Home`:e.preventDefault(),this.writeValue(this.min);break;case`End`:e.preventDefault(),this.writeValue(this.max);break;case`PageUp`:e.preventDefault(),this.updateModelValue(this.d_value+10);break;case`PageDown`:e.preventDefault(),this.updateModelValue(this.d_value-10)}}},computed:{rangePath(){return`M ${this.minX} ${this.minY} A ${this.radius} ${this.radius} 0 1 1 ${this.maxX} ${this.maxY}`},valuePath(){return`M ${this.zeroX} ${this.zeroY} A ${this.radius} ${this.radius} 0 ${this.largeArc} ${this.sweep} ${this.valueX} ${this.valueY}`},zeroRadians(){return this.min>0&&this.max>0?this.mapRange(this.min,this.min,this.max,this.minRadians,this.maxRadians):this.mapRange(0,this.min,this.max,this.minRadians,this.maxRadians)},valueRadians(){return this.mapRange(this.d_value,this.min,this.max,this.minRadians,this.maxRadians)},minX(){return this.midX+Math.cos(this.minRadians)*this.radius},minY(){return this.midY-Math.sin(this.minRadians)*this.radius},maxX(){return this.midX+Math.cos(this.maxRadians)*this.radius},maxY(){return this.midY-Math.sin(this.maxRadians)*this.radius},zeroX(){return this.midX+Math.cos(this.zeroRadians)*this.radius},zeroY(){return this.midY-Math.sin(this.zeroRadians)*this.radius},valueX(){return this.midX+Math.cos(this.valueRadians)*this.radius},valueY(){return this.midY-Math.sin(this.valueRadians)*this.radius},largeArc(){return Math.abs(this.zeroRadians-this.valueRadians)<g?0:1},sweep(){return this.valueRadians>this.zeroRadians?0:1},valueToDisplay(){return typeof this.valueTemplate==`string`?this.valueTemplate.replace(/{value}/g,this.d_value):this.valueTemplate(this.d_value)}}},v=[`width`,`height`,`tabindex`,`aria-valuemin`,`aria-valuemax`,`aria-valuenow`,`aria-labelledby`,`aria-label`],y=[`d`,`stroke-width`,`stroke`],b=[`d`,`stroke-width`,`stroke`],x=[`fill`];function S(e,l,u,d,f,p){return n(),o(`div`,i({class:e.cx(`root`)},e.ptmi(`root`)),[(n(),o(`svg`,i({viewBox:`0 0 100 100`,role:`slider`,width:e.size,height:e.size,tabindex:(`readonly`in e?e.readonly:s(a))||e.disabled?-1:e.tabindex,"aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":e.d_value,"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel,onClick:l[0]||=(...e)=>p.onClick&&p.onClick(...e),onBlur:l[1]||=(...e)=>p.onBlur&&p.onBlur(...e),onKeydown:l[2]||=(...e)=>p.onKeyDown&&p.onKeyDown(...e),onMousedown:l[3]||=(...e)=>p.onMouseDown&&p.onMouseDown(...e),onMouseup:l[4]||=(...e)=>p.onMouseUp&&p.onMouseUp(...e),onTouchstart:l[5]||=(...e)=>p.onTouchStart&&p.onTouchStart(...e),onTouchend:l[6]||=(...e)=>p.onTouchEnd&&p.onTouchEnd(...e)},e.ptm(`svg`)),[c(`path`,i({d:p.rangePath,"stroke-width":e.strokeWidth,stroke:e.rangeColor,class:e.cx(`range`)},e.ptm(`range`)),null,16,y),c(`path`,i({d:p.valuePath,"stroke-width":e.strokeWidth,stroke:e.valueColor,class:e.cx(`value`)},e.ptm(`value`)),null,16,b),e.showValue?(n(),o(`text`,i({key:0,x:50,y:57,"text-anchor":`middle`,fill:e.textColor,class:e.cx(`text`)},e.ptm(`text`)),t(p.valueToDisplay),17,x)):r(``,!0)],16,v))],16)}var C=d(_,[[`render`,S]]);export{h as n,p as r,C as t};