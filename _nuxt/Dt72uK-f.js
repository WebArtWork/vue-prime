import{n as e}from"./hePW80VL.js";import{Ft as t,R as n,V as r,W as i,d as a,f as o,k as s,p as c,u as l}from"./C0jfPRRZ.js";import{r as u,t as d}from"./BEu0NvCe.js";import{t as f}from"./CRHlWn3X.js";import{t as p}from"./BDNMzG2s.js";var m=u.extend({name:`tag`,style:`
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`,classes:{root:({props:e})=>[`p-tag p-component`,{"p-tag-info":e.severity===`info`,"p-tag-success":e.severity===`success`,"p-tag-warn":e.severity===`warn`,"p-tag-danger":e.severity===`danger`,"p-tag-secondary":e.severity===`secondary`,"p-tag-contrast":e.severity===`contrast`,"p-tag-rounded":e.rounded}],icon:`p-tag-icon`,label:`p-tag-label`}}),h={name:`BaseTag`,extends:d,props:{value:null,severity:null,rounded:Boolean,icon:String},style:m,provide(){return{$pcTag:this,$parentInstance:this}}},g=e({default:()=>b}),_={name:`Tag`,extends:h,inheritAttrs:!1,computed:{dataP(){return f({rounded:this.rounded,[this.severity]:this.severity})}}},v=[`data-p`];function y(e,u,d,f,p,m){return n(),c(`span`,s({class:e.cx(`root`),"data-p":m.dataP},e.ptmi(`root`)),[e.$slots.icon?(n(),a(i(e.$slots.icon),s({key:0,class:e.cx(`icon`)},e.ptm(`icon`)),null,16,[`class`])):e.icon?(n(),c(`span`,s({key:1,class:[e.cx(`icon`),e.icon]},e.ptm(`icon`)),null,16)):o(``,!0),e.value!=null||e.$slots.default?r(e.$slots,`default`,{},()=>[l(`span`,s({class:e.cx(`label`)},e.ptm(`label`)),t(e.value),17)],void 0,2):o(``,!0)],16,v)}var b=p(_,[[`render`,y]]);export{g as n,m as r,b as t};