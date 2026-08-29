import{n as e}from"./hePW80VL.js";import{Ft as t,R as n,V as r,k as i,p as a,v as o}from"./C0jfPRRZ.js";import{It as s,jt as c,r as l,t as u}from"./BEu0NvCe.js";import{t as d}from"./CRHlWn3X.js";import{t as f}from"./BDNMzG2s.js";var p=l.extend({name:`badge`,style:`
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`,classes:{root:({props:e,instance:t})=>[`p-badge p-component`,{"p-badge-circle":s(e.value)&&String(e.value).length===1,"p-badge-dot":c(e.value)&&!t.$slots.default,"p-badge-sm":e.size===`small`,"p-badge-lg":e.size===`large`,"p-badge-xl":e.size===`xlarge`,"p-badge-info":e.severity===`info`,"p-badge-success":e.severity===`success`,"p-badge-warn":e.severity===`warn`,"p-badge-danger":e.severity===`danger`,"p-badge-secondary":e.severity===`secondary`,"p-badge-contrast":e.severity===`contrast`}]}}),m={name:`BaseBadge`,extends:u,props:{value:{type:[String,Number],default:null},severity:{type:String,default:null},size:{type:String,default:null}},style:p,provide(){return{$pcBadge:this,$parentInstance:this}}},h=e({default:()=>y}),g={name:`Badge`,extends:m,inheritAttrs:!1,computed:{dataP(){return d({circle:this.value!=null&&String(this.value).length===1,empty:this.value==null&&!this.$slots.default,[this.severity]:this.severity,[this.size]:this.size})}}},_=[`data-p`];function v(e,s,c,l,u,d){return n(),a(`span`,i({class:e.cx(`root`),"data-p":d.dataP},e.ptmi(`root`)),[r(e.$slots,`default`,{},()=>[o(t(e.value),1)])],16,_)}var y=f(g,[[`render`,v]]);export{h as n,p as r,y as t};