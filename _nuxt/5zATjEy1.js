//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Nr as r,Un as i,Wn as a,Wt as o,_ as s,fr as c,hr as l,lr as u,nr as d,s as f}from"#entry";import{t as p}from"./UmDfQUUY.js";var m=t.extend({name:`chip`,style:`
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
`,classes:{root:`p-chip p-component`,image:`p-chip-image`,icon:`p-chip-icon`,label:`p-chip-label`,removeIcon:`p-chip-remove-icon`}}),h={name:`BaseChip`,extends:f,props:{label:{type:[String,Number],default:null},icon:{type:String,default:null},image:{type:String,default:null},removable:{type:Boolean,default:!1},removeIcon:{type:String,default:void 0}},style:m,provide(){return{$pcChip:this,$parentInstance:this}}},g=e({default:()=>x}),_={name:`Chip`,extends:h,inheritAttrs:!1,emits:[`remove`],data(){return{visible:!0}},methods:{onKeydown(e){(e.key===`Enter`||e.key===`Backspace`)&&this.close(e)},close(e){this.visible=!1,this.$emit(`remove`,e)}},computed:{dataP(){return o({removable:this.removable})}},components:{TimesCircleIcon:p}},v=[`aria-label`,`data-p`],y=[`src`];function b(e,t,o,s,f,p){return f.visible?(u(),n(`div`,d({key:0,class:e.cx(`root`),"aria-label":e.label},e.ptmi(`root`),{"data-p":p.dataP}),[c(e.$slots,`default`,{},()=>[e.image?(u(),n(`img`,d({key:0,src:e.image},e.ptm(`image`),{class:e.cx(`image`)}),null,16,y)):e.$slots.icon?(u(),i(l(e.$slots.icon),d({key:1,class:e.cx(`icon`)},e.ptm(`icon`)),null,16,[`class`])):e.icon?(u(),n(`span`,d({key:2,class:[e.cx(`icon`),e.icon]},e.ptm(`icon`)),null,16)):a(``,!0),e.label===null?a(``,!0):(u(),n(`div`,d({key:3,class:e.cx(`label`)},e.ptm(`label`)),r(e.label),17))]),e.removable?c(e.$slots,`removeicon`,{removeCallback:p.close,keydownCallback:p.onKeydown},()=>[(u(),i(l(e.removeIcon?`span`:`TimesCircleIcon`),d({class:[e.cx(`removeIcon`),e.removeIcon],onClick:p.close,onKeydown:p.onKeydown},e.ptm(`removeIcon`)),null,16,[`class`,`onClick`,`onKeydown`]))],void 0,0):a(``,!0)],16,v)):a(``,!0)}var x=s(_,[[`render`,b]]);export{g as n,m as r,x as t};