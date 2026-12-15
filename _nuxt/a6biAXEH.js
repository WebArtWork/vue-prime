//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{Ar as t,B as n,Gn as r,Hn as i,Nr as a,Rn as o,Wn as s,Wt as c,Yn as l,_ as u,dr as d,fr as f,lr as p,nr as m,pr as h,s as g}from"#entry";var _=n.extend({name:`metergroup`,style:`
    .p-metergroup {
        display: flex;
        gap: dt('metergroup.gap');
    }

    .p-metergroup-meters {
        display: flex;
        background: dt('metergroup.meters.background');
        border-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-label-list {
        display: flex;
        flex-wrap: wrap;
        margin: 0;
        padding: 0;
        list-style-type: none;
    }

    .p-metergroup-label {
        display: inline-flex;
        align-items: center;
        gap: dt('metergroup.label.gap');
    }

    .p-metergroup-label-marker {
        display: inline-flex;
        width: dt('metergroup.label.marker.size');
        height: dt('metergroup.label.marker.size');
        border-radius: 100%;
    }

    .p-metergroup-label-icon {
        font-size: dt('metergroup.label.icon.size');
        width: dt('metergroup.label.icon.size');
        height: dt('metergroup.label.icon.size');
    }

    .p-metergroup-horizontal {
        flex-direction: column;
    }

    .p-metergroup-label-list-horizontal {
        gap: dt('metergroup.label.list.horizontal.gap');
    }

    .p-metergroup-horizontal .p-metergroup-meters {
        height: dt('metergroup.meters.size');
    }

    .p-metergroup-horizontal .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-end-start-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-horizontal .p-metergroup-meter:last-of-type {
        border-start-end-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical {
        flex-direction: row;
    }

    .p-metergroup-label-list-vertical {
        flex-direction: column;
        gap: dt('metergroup.label.list.vertical.gap');
    }

    .p-metergroup-vertical .p-metergroup-meters {
        flex-direction: column;
        width: dt('metergroup.meters.size');
        height: 100%;
    }

    .p-metergroup-vertical .p-metergroup-label-list {
        align-items: flex-start;
    }

    .p-metergroup-vertical .p-metergroup-meter:first-of-type {
        border-start-start-radius: dt('metergroup.border.radius');
        border-start-end-radius: dt('metergroup.border.radius');
    }

    .p-metergroup-vertical .p-metergroup-meter:last-of-type {
        border-end-start-radius: dt('metergroup.border.radius');
        border-end-end-radius: dt('metergroup.border.radius');
    }
`,classes:{root:({props:e})=>[`p-metergroup p-component`,{"p-metergroup-horizontal":e.orientation===`horizontal`,"p-metergroup-vertical":e.orientation===`vertical`}],meters:`p-metergroup-meters`,meter:`p-metergroup-meter`,labelList:({props:e})=>[`p-metergroup-label-list`,{"p-metergroup-label-list-vertical":e.labelOrientation===`vertical`,"p-metergroup-label-list-horizontal":e.labelOrientation===`horizontal`}],label:`p-metergroup-label`,labelIcon:`p-metergroup-label-icon`,labelMarker:`p-metergroup-label-marker`,labelText:`p-metergroup-label-text`}}),v={name:`MeterGroup`,extends:g,props:{value:{type:Array,default:null},min:{type:Number,default:0},max:{type:Number,default:100},orientation:{type:String,default:`horizontal`},labelPosition:{type:String,default:`end`},labelOrientation:{type:String,default:`horizontal`}},style:_,provide(){return{$pcMeterGroup:this,$parentInstance:this}}},y={name:`MeterGroupLabel`,hostName:`MeterGroup`,extends:g,inheritAttrs:!1,inject:[`$pcMeterGroup`],props:{value:{type:Array,default:null},labelPosition:{type:String,default:`end`},labelOrientation:{type:String,default:`horizontal`}},computed:{dataP(){return c({[this.$pcMeterGroup.labelOrientation]:this.$pcMeterGroup.labelOrientation})}}},b=[`data-p`];function x(e,n,s,c,l,u){return p(),r(`ol`,m({class:e.cx(`labelList`),"data-p":u.dataP},e.ptm(`labelList`)),[(p(!0),r(o,null,d(s.value,(n,o)=>(p(),r(`li`,m({key:o+`_label`,class:e.cx(`label`)},{ref_for:!0},e.ptm(`label`)),[f(e.$slots,`icon`,{value:n,class:t(e.cx(`labelIcon`))},()=>[n.icon?(p(),r(`i`,m({key:0,class:[n.icon,e.cx(`labelIcon`)],style:{color:n.color}},{ref_for:!0},e.ptm(`labelIcon`)),null,16)):(p(),r(`span`,m({key:1,class:e.cx(`labelMarker`),style:{backgroundColor:n.color}},{ref_for:!0},e.ptm(`labelMarker`)),null,16))]),i(`span`,m({class:e.cx(`labelText`)},{ref_for:!0},e.ptm(`labelText`)),a(n.label)+` (`+a(e.$parentInstance.percentValue(n.value))+`)`,17)],16))),128))],16,b)}var S=u(y,[[`render`,x]]),C=e({default:()=>k}),w={name:`MeterGroup`,extends:v,inheritAttrs:!1,methods:{getPTOptions(e,t,n){return this.ptm(e,{context:{value:t,index:n}})},percent(e=0){let t=(e-this.min)/(this.max-this.min)*100;return Math.max(0,Math.min(100,t))},roundedPercent(e=0){return Math.round(this.percent(e))},percentValue(e){return this.roundedPercent(e)+`%`},meterCalculatedStyles(e){return{backgroundColor:e.color,width:this.orientation===`horizontal`&&this.percent(e.value)+`%`,height:this.orientation===`vertical`&&this.percent(e.value)+`%`}}},computed:{totalPercent(){return this.roundedPercent(this.value.reduce((e,t)=>e+t.value,0))},percentages(){let e=0,t=[];return this.value.forEach(n=>{e+=n.value,t.push(e)}),t},dataP(){return c({[this.orientation]:this.orientation})}},components:{MeterGroupLabel:S}},T=[`aria-valuemin`,`aria-valuemax`,`aria-valuenow`,`data-p`],E=[`data-p`],D=[`data-p`];function O(e,n,a,c,u,g){let _=h(`MeterGroupLabel`);return p(),r(`div`,m({class:e.cx(`root`),role:`meter`,"aria-valuemin":e.min,"aria-valuemax":e.max,"aria-valuenow":g.totalPercent,"data-p":g.dataP},e.ptmi(`root`)),[e.labelPosition===`start`?f(e.$slots,`label`,{value:e.value,totalPercent:g.totalPercent,percentages:g.percentages},()=>[l(_,{value:e.value,labelPosition:e.labelPosition,labelOrientation:e.labelOrientation,unstyled:e.unstyled,pt:e.pt},null,8,[`value`,`labelPosition`,`labelOrientation`,`unstyled`,`pt`])],void 0,0):s(``,!0),f(e.$slots,`start`,{value:e.value,totalPercent:g.totalPercent,percentages:g.percentages}),i(`div`,m({class:e.cx(`meters`),"data-p":g.dataP},e.ptm(`meters`)),[(p(!0),r(o,null,d(e.value,(n,i)=>f(e.$slots,`meter`,{value:n,index:i,class:t(e.cx(`meter`)),orientation:e.orientation,size:g.percentValue(n.value),totalPercent:g.totalPercent},()=>[g.roundedPercent(n.value)?(p(),r(`span`,m({key:0,class:e.cx(`meter`),style:g.meterCalculatedStyles(n),"data-p":g.dataP},{ref_for:!0},g.getPTOptions(`meter`,n,i)),null,16,D)):s(``,!0)],void 0,i)),128))],16,E),f(e.$slots,`end`,{value:e.value,totalPercent:g.totalPercent,percentages:g.percentages}),e.labelPosition===`end`?f(e.$slots,`label`,{value:e.value,totalPercent:g.totalPercent,percentages:g.percentages},()=>[l(_,{value:e.value,labelPosition:e.labelPosition,labelOrientation:e.labelOrientation,unstyled:e.unstyled,pt:e.pt},null,8,[`value`,`labelPosition`,`labelOrientation`,`unstyled`,`pt`])],void 0,1):s(``,!0)],16,T)}var k=u(w,[[`render`,O]]);export{C as n,_ as r,k as t};