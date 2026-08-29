import{n as e}from"./hePW80VL.js";import{R as t,V as n,f as r,k as i,p as a,u as o}from"./C0jfPRRZ.js";import{r as s,t as c}from"./BEu0NvCe.js";import{t as l}from"./BDNMzG2s.js";var u=s.extend({name:`card`,style:`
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
`,classes:{root:`p-card p-component`,header:`p-card-header`,body:`p-card-body`,caption:`p-card-caption`,title:`p-card-title`,subtitle:`p-card-subtitle`,content:`p-card-content`,footer:`p-card-footer`}}),d={name:`BaseCard`,extends:c,style:u,provide(){return{$pcCard:this,$parentInstance:this}}},f=e({default:()=>h}),p={name:`Card`,extends:d,inheritAttrs:!1};function m(e,s,c,l,u,d){return t(),a(`div`,i({class:e.cx(`root`)},e.ptmi(`root`)),[e.$slots.header?(t(),a(`div`,i({key:0,class:e.cx(`header`)},e.ptm(`header`)),[n(e.$slots,`header`)],16)):r(``,!0),o(`div`,i({class:e.cx(`body`)},e.ptm(`body`)),[e.$slots.title||e.$slots.subtitle?(t(),a(`div`,i({key:0,class:e.cx(`caption`)},e.ptm(`caption`)),[e.$slots.title?(t(),a(`div`,i({key:0,class:e.cx(`title`)},e.ptm(`title`)),[n(e.$slots,`title`)],16)):r(``,!0),e.$slots.subtitle?(t(),a(`div`,i({key:1,class:e.cx(`subtitle`)},e.ptm(`subtitle`)),[n(e.$slots,`subtitle`)],16)):r(``,!0)],16)):r(``,!0),o(`div`,i({class:e.cx(`content`)},e.ptm(`content`)),[n(e.$slots,`content`)],16),e.$slots.footer?(t(),a(`div`,i({key:1,class:e.cx(`footer`)},e.ptm(`footer`)),[n(e.$slots,`footer`)],16)):r(``,!0)],16)],16)}var h=l(p,[[`render`,m]]);export{f as n,u as r,h as t};