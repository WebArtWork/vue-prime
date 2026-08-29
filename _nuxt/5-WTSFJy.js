import{n as e}from"./hePW80VL.js";import{R as t,V as n,k as r,p as i}from"./C0jfPRRZ.js";import{r as a,t as o}from"./BEu0NvCe.js";import{t as s}from"./BDNMzG2s.js";var c=a.extend({name:`iconfield`,style:`
    .p-iconfield {
        position: relative;
        display: block;
    }

    .p-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .p-iconfield .p-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputtext:not(:first-child),
    .p-iconfield .p-inputwrapper:not(:first-child) .p-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield .p-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield:has(.p-inputfield-sm) .p-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .p-iconfield:has(.p-inputfield-lg) .p-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`,classes:{root:`p-iconfield`}}),l={name:`BaseIconField`,extends:o,style:c,provide(){return{$pcIconField:this,$parentInstance:this}}},u=e({default:()=>p}),d={name:`IconField`,extends:l,inheritAttrs:!1};function f(e,a,o,s,c,l){return t(),i(`div`,r({class:e.cx(`root`)},e.ptmi(`root`)),[n(e.$slots,`default`)],16)}var p=s(d,[[`render`,f]]);export{u as n,c as r,p as t};