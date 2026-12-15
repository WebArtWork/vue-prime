//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,_ as r,fr as i,lr as a,nr as o,s}from"#entry";var c=t.extend({name:`buttongroup`,style:`
    .p-buttongroup {
        display: inline-flex;
    }

    .p-buttongroup .p-button {
        margin: 0;
    }

    .p-buttongroup .p-button:not(:last-child),
    .p-buttongroup .p-button:not(:last-child):hover {
        border-inline-end: 0 none;
    }

    .p-buttongroup .p-button:not(:first-of-type):not(:last-of-type) {
        border-radius: 0;
    }

    .p-buttongroup .p-button:first-of-type:not(:only-of-type) {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .p-buttongroup .p-button:last-of-type:not(:only-of-type) {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }

    .p-buttongroup .p-button:focus {
        position: relative;
        z-index: 1;
    }
`,classes:{root:`p-buttongroup p-component`}}),l={name:`BaseButtonGroup`,extends:s,style:c,provide(){return{$pcButtonGroup:this,$parentInstance:this}}},u=e({default:()=>p}),d={name:`ButtonGroup`,extends:l,inheritAttrs:!1};function f(e,t,r,s,c,l){return a(),n(`span`,o({class:e.cx(`root`),role:`group`},e.ptmi(`root`)),[i(e.$slots,`default`)],16)}var p=r(d,[[`render`,f]]);export{u as n,c as r,p as t};