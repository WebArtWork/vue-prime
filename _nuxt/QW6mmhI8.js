import{n as e}from"./hePW80VL.js";import{B as t,R as n,V as r,f as i,k as a,p as o,r as s,u as c}from"./C0jfPRRZ.js";import{Pt as l,r as u,t as d}from"./BEu0NvCe.js";import{t as f}from"./CRHlWn3X.js";import{t as p}from"./BDNMzG2s.js";var m=u.extend({name:`timeline`,style:`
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
`,classes:{root:({props:e})=>[`p-timeline p-component`,`p-timeline-`+e.align,`p-timeline-`+e.layout],event:`p-timeline-event`,eventOpposite:`p-timeline-event-opposite`,eventSeparator:`p-timeline-event-separator`,eventMarker:`p-timeline-event-marker`,eventConnector:`p-timeline-event-connector`,eventContent:`p-timeline-event-content`}}),h={name:`BaseTimeline`,extends:d,props:{value:null,align:{mode:String,default:`left`},layout:{mode:String,default:`vertical`},dataKey:null},style:m,provide(){return{$pcTimeline:this,$parentInstance:this}}},g=e({default:()=>E}),_={name:`Timeline`,extends:h,inheritAttrs:!1,methods:{getKey(e,t){return this.dataKey?l(e,this.dataKey):t},getPTOptions(e,t){return this.ptm(e,{context:{index:t,count:this.value.length}})}},computed:{dataP(){return f({[this.layout]:this.layout,[this.align]:this.align})}}},v=[`data-p`],y=[`data-p`],b=[`data-p`],x=[`data-p`],S=[`data-p`],C=[`data-p`],w=[`data-p`];function T(e,l,u,d,f,p){return n(),o(`ol`,a({class:e.cx(`root`)},e.ptmi(`root`),{"data-p":p.dataP}),[(n(!0),o(s,null,t(e.value,(t,s)=>(n(),o(`li`,a({key:p.getKey(t,s),class:e.cx(`event`)},{ref_for:!0},p.getPTOptions(`event`,s),{"data-p":p.dataP}),[c(`div`,a({class:e.cx(`eventOpposite`,{index:s})},{ref_for:!0},p.getPTOptions(`eventOpposite`,s),{"data-p":p.dataP}),[r(e.$slots,`opposite`,{item:t,index:s})],16,b),c(`div`,a({class:e.cx(`eventSeparator`)},{ref_for:!0},p.getPTOptions(`eventSeparator`,s),{"data-p":p.dataP}),[r(e.$slots,`marker`,{item:t,index:s},()=>[c(`div`,a({class:e.cx(`eventMarker`)},{ref_for:!0},p.getPTOptions(`eventMarker`,s),{"data-p":p.dataP}),null,16,S)]),s===e.value.length-1?i(``,!0):r(e.$slots,`connector`,{item:t,index:s},()=>[c(`div`,a({class:e.cx(`eventConnector`)},{ref_for:!0},p.getPTOptions(`eventConnector`,s),{"data-p":p.dataP}),null,16,C)],void 0,0)],16,x),c(`div`,a({class:e.cx(`eventContent`)},{ref_for:!0},p.getPTOptions(`eventContent`,s),{"data-p":p.dataP}),[r(e.$slots,`content`,{item:t,index:s})],16,w)],16,y))),128))],16,v)}var E=p(_,[[`render`,T]]);export{g as n,m as r,E as t};