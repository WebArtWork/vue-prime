//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Hn as r,Rn as i,Wn as a,Wt as o,_ as s,dr as c,fr as l,lr as u,nr as d,s as f,un as p}from"#entry";var m=t.extend({name:`timeline`,style:`
    .p-timeline {
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        direction: ltr;
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .p-timeline-left .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-left .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event {
        flex-direction: row-reverse;
    }

    .p-timeline-right .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-right .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: row-reverse;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-opposite {
        text-align: right;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(odd) .p-timeline-event-content {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-opposite {
        text-align: left;
    }

    .p-timeline-vertical.p-timeline-alternate .p-timeline-event:nth-child(even) .p-timeline-event-content {
        text-align: right;
    }

    .p-timeline-vertical .p-timeline-event-opposite,
    .p-timeline-vertical .p-timeline-event-content {
        padding: dt('timeline.vertical.event.content.padding');
    }

    .p-timeline-vertical .p-timeline-event-connector {
        width: dt('timeline.event.connector.size');
    }

    .p-timeline-event {
        display: flex;
        position: relative;
        min-height: dt('timeline.event.min.height');
    }

    .p-timeline-event:last-child {
        min-height: 0;
    }

    .p-timeline-event-opposite {
        flex: 1;
    }

    .p-timeline-event-content {
        flex: 1;
    }

    .p-timeline-event-separator {
        flex: 0;
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .p-timeline-event-marker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        align-self: baseline;
        border-width: dt('timeline.event.marker.border.width');
        border-style: solid;
        border-color: dt('timeline.event.marker.border.color');
        border-radius: dt('timeline.event.marker.border.radius');
        width: dt('timeline.event.marker.size');
        height: dt('timeline.event.marker.size');
        background: dt('timeline.event.marker.background');
    }

    .p-timeline-event-marker::before {
        content: ' ';
        border-radius: dt('timeline.event.marker.content.border.radius');
        width: dt('timeline.event.marker.content.size');
        height: dt('timeline.event.marker.content.size');
        background: dt('timeline.event.marker.content.background');
    }

    .p-timeline-event-marker::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('timeline.event.marker.border.radius');
        box-shadow: dt('timeline.event.marker.content.inset.shadow');
    }

    .p-timeline-event-connector {
        flex-grow: 1;
        background: dt('timeline.event.connector.color');
    }

    .p-timeline-horizontal {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event {
        flex-direction: column;
        flex: 1;
    }

    .p-timeline-horizontal .p-timeline-event:last-child {
        flex: 0;
    }

    .p-timeline-horizontal .p-timeline-event-separator {
        flex-direction: row;
    }

    .p-timeline-horizontal .p-timeline-event-connector {
        width: 100%;
        height: dt('timeline.event.connector.size');
    }

    .p-timeline-horizontal .p-timeline-event-opposite,
    .p-timeline-horizontal .p-timeline-event-content {
        padding: dt('timeline.horizontal.event.content.padding');
    }

    .p-timeline-horizontal.p-timeline-alternate .p-timeline-event:nth-child(even) {
        flex-direction: column-reverse;
    }

    .p-timeline-bottom .p-timeline-event {
        flex-direction: column-reverse;
    }
`,classes:{root:({props:e})=>[`p-timeline p-component`,`p-timeline-`+e.align,`p-timeline-`+e.layout],event:`p-timeline-event`,eventOpposite:`p-timeline-event-opposite`,eventSeparator:`p-timeline-event-separator`,eventMarker:`p-timeline-event-marker`,eventConnector:`p-timeline-event-connector`,eventContent:`p-timeline-event-content`}}),h={name:`BaseTimeline`,extends:f,props:{value:null,align:{mode:String,default:`left`},layout:{mode:String,default:`vertical`},dataKey:null},style:m,provide(){return{$pcTimeline:this,$parentInstance:this}}},g=e({default:()=>E}),_={name:`Timeline`,extends:h,inheritAttrs:!1,methods:{getKey(e,t){return this.dataKey?p(e,this.dataKey):t},getPTOptions(e,t){return this.ptm(e,{context:{index:t,count:this.value.length}})}},computed:{dataP(){return o({[this.layout]:this.layout,[this.align]:this.align})}}},v=[`data-p`],y=[`data-p`],b=[`data-p`],x=[`data-p`],S=[`data-p`],C=[`data-p`],w=[`data-p`];function T(e,t,o,s,f,p){return u(),n(`ol`,d({class:e.cx(`root`)},e.ptmi(`root`),{"data-p":p.dataP}),[(u(!0),n(i,null,c(e.value,(t,i)=>(u(),n(`li`,d({key:p.getKey(t,i),class:e.cx(`event`)},{ref_for:!0},p.getPTOptions(`event`,i),{"data-p":p.dataP}),[r(`div`,d({class:e.cx(`eventOpposite`,{index:i})},{ref_for:!0},p.getPTOptions(`eventOpposite`,i),{"data-p":p.dataP}),[l(e.$slots,`opposite`,{item:t,index:i})],16,b),r(`div`,d({class:e.cx(`eventSeparator`)},{ref_for:!0},p.getPTOptions(`eventSeparator`,i),{"data-p":p.dataP}),[l(e.$slots,`marker`,{item:t,index:i},()=>[r(`div`,d({class:e.cx(`eventMarker`)},{ref_for:!0},p.getPTOptions(`eventMarker`,i),{"data-p":p.dataP}),null,16,S)]),i===e.value.length-1?a(``,!0):l(e.$slots,`connector`,{item:t,index:i},()=>[r(`div`,d({class:e.cx(`eventConnector`)},{ref_for:!0},p.getPTOptions(`eventConnector`,i),{"data-p":p.dataP}),null,16,C)],void 0,0)],16,x),r(`div`,d({class:e.cx(`eventContent`)},{ref_for:!0},p.getPTOptions(`eventContent`,i),{"data-p":p.dataP}),[l(e.$slots,`content`,{item:t,index:i})],16,w)],16,y))),128))],16,v)}var E=s(_,[[`render`,T]]);export{g as n,m as r,E as t};