//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Hn as r,Wn as i,_ as a,fr as o,lr as s,nr as c,s as l}from"#entry";var u=t.extend({name:`card`,style:`
    .p-card {
        background: dt('card.background');
        color: dt('card.color');
        box-shadow: dt('card.shadow');
        border-radius: dt('card.border.radius');
        display: flex;
        flex-direction: column;
    }

    .p-card-caption {
        display: flex;
        flex-direction: column;
        gap: dt('card.caption.gap');
    }

    .p-card-body {
        padding: dt('card.body.padding');
        display: flex;
        flex-direction: column;
        gap: dt('card.body.gap');
    }

    .p-card-title {
        font-size: dt('card.title.font.size');
        font-weight: dt('card.title.font.weight');
    }

    .p-card-subtitle {
        color: dt('card.subtitle.color');
    }
`,classes:{root:`p-card p-component`,header:`p-card-header`,body:`p-card-body`,caption:`p-card-caption`,title:`p-card-title`,subtitle:`p-card-subtitle`,content:`p-card-content`,footer:`p-card-footer`}}),d={name:`BaseCard`,extends:l,style:u,provide(){return{$pcCard:this,$parentInstance:this}}},f=e({default:()=>h}),p={name:`Card`,extends:d,inheritAttrs:!1};function m(e,t,a,l,u,d){return s(),n(`div`,c({class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.header?(s(),n(`div`,c({key:0,class:e.cx(`header`)},e.ptm(`header`)),[o(e.$slots,`header`)],16)):i(``,!0),r(`div`,c({class:e.cx(`body`)},e.ptm(`body`)),[e.$slots.title||e.$slots.subtitle?(s(),n(`div`,c({key:0,class:e.cx(`caption`)},e.ptm(`caption`)),[e.$slots.title?(s(),n(`div`,c({key:0,class:e.cx(`title`)},e.ptm(`title`)),[o(e.$slots,`title`)],16)):i(``,!0),e.$slots.subtitle?(s(),n(`div`,c({key:1,class:e.cx(`subtitle`)},e.ptm(`subtitle`)),[o(e.$slots,`subtitle`)],16)):i(``,!0)],16)):i(``,!0),r(`div`,c({class:e.cx(`content`)},e.ptm(`content`)),[o(e.$slots,`content`)],16),e.$slots.footer?(s(),n(`div`,c({key:1,class:e.cx(`footer`)},e.ptm(`footer`)),[o(e.$slots,`footer`)],16)):i(``,!0)],16)],16)}var h=a(p,[[`render`,m]]);export{f as n,u as r,h as t};