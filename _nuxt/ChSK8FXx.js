import{n as e}from"./hePW80VL.js";import{Ft as t,R as n,V as r,W as i,d as a,f as o,k as s,p as c}from"./C0jfPRRZ.js";import{r as l,t as u}from"./BEu0NvCe.js";import{t as d}from"./CRHlWn3X.js";import{t as f}from"./BDNMzG2s.js";import{t as p}from"./CC5hJ6D7.js";var m=l.extend({name:`chip`,style:`
    .p-chip {
        display: inline-flex;
        align-items: center;
        background: dt('chip.background');
        color: dt('chip.color');
        border-radius: dt('chip.border.radius');
        padding-block: dt('chip.padding.y');
        padding-inline: dt('chip.padding.x');
        gap: dt('chip.gap');
    }

    .p-chip-icon {
        color: dt('chip.icon.color');
        font-size: dt('chip.icon.size');
        width: dt('chip.icon.size');
        height: dt('chip.icon.size');
    }

    .p-chip-image {
        border-radius: 50%;
        width: dt('chip.image.width');
        height: dt('chip.image.height');
        margin-inline-start: calc(-1 * dt('chip.padding.y'));
    }

    .p-chip:has(.p-chip-remove-icon) {
        padding-inline-end: dt('chip.padding.y');
    }

    .p-chip:has(.p-chip-image) {
        padding-block-start: calc(dt('chip.padding.y') / 2);
        padding-block-end: calc(dt('chip.padding.y') / 2);
    }

    .p-chip-remove-icon {
        cursor: pointer;
        font-size: dt('chip.remove.icon.size');
        width: dt('chip.remove.icon.size');
        height: dt('chip.remove.icon.size');
        color: dt('chip.remove.icon.color');
        border-radius: 50%;
        transition:
            outline-color dt('chip.transition.duration'),
            box-shadow dt('chip.transition.duration');
        outline-color: transparent;
    }

    .p-chip-remove-icon:focus-visible {
        box-shadow: dt('chip.remove.icon.focus.ring.shadow');
        outline: dt('chip.remove.icon.focus.ring.width') dt('chip.remove.icon.focus.ring.style') dt('chip.remove.icon.focus.ring.color');
        outline-offset: dt('chip.remove.icon.focus.ring.offset');
    }
`,classes:{root:`p-chip p-component`,image:`p-chip-image`,icon:`p-chip-icon`,label:`p-chip-label`,removeIcon:`p-chip-remove-icon`}}),h={name:`BaseChip`,extends:u,props:{label:{type:[String,Number],default:null},icon:{type:String,default:null},image:{type:String,default:null},removable:{type:Boolean,default:!1},removeIcon:{type:String,default:void 0}},style:m,provide(){return{$pcChip:this,$parentInstance:this}}},g=e({default:()=>x}),_={name:`Chip`,extends:h,inheritAttrs:!1,emits:[`remove`],data(){return{visible:!0}},methods:{onKeydown(e){(e.key===`Enter`||e.key===`Backspace`)&&this.close(e)},close(e){this.visible=!1,this.$emit(`remove`,e)}},computed:{dataP(){return d({removable:this.removable})}},components:{TimesCircleIcon:p}},v=[`aria-label`,`data-p`],y=[`src`];function b(e,l,u,d,f,p){return f.visible?(n(),c(`div`,s({key:0,class:e.cx(`root`),"aria-label":e.label},e.ptmi(`root`),{"data-p":p.dataP}),[r(e.$slots,`default`,{},()=>[e.image?(n(),c(`img`,s({key:0,src:e.image},e.ptm(`image`),{class:e.cx(`image`)}),null,16,y)):e.$slots.icon?(n(),a(i(e.$slots.icon),s({key:1,class:e.cx(`icon`)},e.ptm(`icon`)),null,16,[`class`])):e.icon?(n(),c(`span`,s({key:2,class:[e.cx(`icon`),e.icon]},e.ptm(`icon`)),null,16)):o(``,!0),e.label===null?o(``,!0):(n(),c(`div`,s({key:3,class:e.cx(`label`)},e.ptm(`label`)),t(e.label),17))]),e.removable?r(e.$slots,`removeicon`,{removeCallback:p.close,keydownCallback:p.onKeydown},()=>[(n(),a(i(e.removeIcon?`span`:`TimesCircleIcon`),s({class:[e.cx(`removeIcon`),e.removeIcon],onClick:p.close,onKeydown:p.onKeydown},e.ptm(`removeIcon`)),null,16,[`class`,`onClick`,`onKeydown`]))],void 0,0):o(``,!0)],16,v)):o(``,!0)}var x=f(_,[[`render`,b]]);export{g as n,m as r,x as t};