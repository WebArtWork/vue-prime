//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,_ as r,fr as i,lr as a,nr as o,s}from"#entry";var c=t.extend({name:`iftalabel`,style:`
    .p-iftalabel {
        display: block;
        position: relative;
    }

    .p-iftalabel label {
        position: absolute;
        pointer-events: none;
        top: dt('iftalabel.top');
        transition-property: all;
        transition-timing-function: ease;
        line-height: 1;
        font-size: dt('iftalabel.font.size');
        font-weight: dt('iftalabel.font.weight');
        inset-inline-start: dt('iftalabel.position.x');
        color: dt('iftalabel.color');
        transition-duration: dt('iftalabel.transition.duration');
    }

    .p-iftalabel .p-inputtext,
    .p-iftalabel .p-textarea,
    .p-iftalabel .p-select-label,
    .p-iftalabel .p-multiselect-label,
    .p-iftalabel .p-multiselect-label:has(.p-chip),
    .p-iftalabel .p-autocomplete-input-multiple,
    .p-iftalabel .p-cascadeselect-label,
    .p-iftalabel .p-treeselect-label {
        padding-block-start: dt('iftalabel.input.padding.top');
        padding-block-end: dt('iftalabel.input.padding.bottom');
    }

    .p-iftalabel:has(.p-invalid) label {
        color: dt('iftalabel.invalid.color');
    }

    .p-iftalabel:has(input:focus) label,
    .p-iftalabel:has(input:-webkit-autofill) label,
    .p-iftalabel:has(textarea:focus) label,
    .p-iftalabel:has(.p-inputwrapper-focus) label {
        color: dt('iftalabel.focus.color');
    }

    .p-iftalabel .p-inputicon {
        top: dt('iftalabel.input.padding.top');
        transform: translateY(25%);
        margin-top: 0;
    }
`,classes:{root:`p-iftalabel`}}),l={name:`BaseIftaLabel`,extends:s,style:c,provide(){return{$pcIftaLabel:this,$parentInstance:this}}},u=e({default:()=>p}),d={name:`IftaLabel`,extends:l,inheritAttrs:!1};function f(e,t,r,s,c,l){return a(),n(`span`,o({class:e.cx(`root`)},e.ptmi(`root`)),[i(e.$slots,`default`)],16)}var p=r(d,[[`render`,f]]);export{u as n,c as r,p as t};