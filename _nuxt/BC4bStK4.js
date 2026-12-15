//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Jn as r,Nr as i,Wn as a,Wt as o,_ as s,fr as c,lr as l,nr as u,s as d}from"#entry";var f=t.extend({name:`progressbar`,style:`
    .p-progressbar {
        display: block;
        position: relative;
        overflow: hidden;
        height: dt('progressbar.height');
        background: dt('progressbar.background');
        border-radius: dt('progressbar.border.radius');
    }

    .p-progressbar-value {
        margin: 0;
        background: dt('progressbar.value.background');
    }

    .p-progressbar-label {
        color: dt('progressbar.label.color');
        font-size: dt('progressbar.label.font.size');
        font-weight: dt('progressbar.label.font.weight');
    }

    .p-progressbar-determinate .p-progressbar-value {
        height: 100%;
        width: 0%;
        position: absolute;
        display: none;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        transition: width 1s ease-in-out;
    }

    .p-progressbar-determinate .p-progressbar-label {
        display: inline-flex;
    }

    .p-progressbar-indeterminate .p-progressbar-value::before {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    }

    .p-progressbar-indeterminate .p-progressbar-value::after {
        content: '';
        position: absolute;
        background: inherit;
        inset-block-start: 0;
        inset-inline-start: 0;
        inset-block-end: 0;
        will-change: inset-inline-start, inset-inline-end;
        animation: p-progressbar-indeterminate-anim-short 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;
        animation-delay: 1.15s;
    }

    @keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim {
        0% {
            inset-inline-start: -35%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
        100% {
            inset-inline-start: 100%;
            inset-inline-end: -90%;
        }
    }

    @keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
    @-webkit-keyframes p-progressbar-indeterminate-anim-short {
        0% {
            inset-inline-start: -200%;
            inset-inline-end: 100%;
        }
        60% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
        100% {
            inset-inline-start: 107%;
            inset-inline-end: -8%;
        }
    }
`,classes:{root:({instance:e})=>[`p-progressbar p-component`,{"p-progressbar-determinate":e.determinate,"p-progressbar-indeterminate":e.indeterminate}],value:`p-progressbar-value`,label:`p-progressbar-label`}}),p={name:`BaseProgressBar`,extends:d,props:{value:{type:Number,default:null},mode:{type:String,default:`determinate`},showValue:{type:Boolean,default:!0}},style:f,provide(){return{$pcProgressBar:this,$parentInstance:this}}},m=e({default:()=>x}),h={name:`ProgressBar`,extends:p,inheritAttrs:!1,computed:{progressStyle(){return{width:this.value+`%`,display:`flex`}},indeterminate(){return this.mode===`indeterminate`},determinate(){return this.mode===`determinate`},dataP(){return o({determinate:this.determinate,indeterminate:this.indeterminate})}}},g=[`aria-valuenow`,`data-p`],_=[`data-p`],v=[`data-p`],y=[`data-p`];function b(e,t,o,s,d,f){return l(),n(`div`,u({role:`progressbar`,class:e.cx(`root`),"aria-valuemin":`0`,"aria-valuenow":e.value,"aria-valuemax":`100`,"data-p":f.dataP},e.ptmi(`root`)),[f.determinate?(l(),n(`div`,u({key:0,class:e.cx(`value`),style:f.progressStyle,"data-p":f.dataP},e.ptm(`value`)),[e.value!=null&&e.value!==0&&e.showValue?(l(),n(`div`,u({key:0,class:e.cx(`label`),"data-p":f.dataP},e.ptm(`label`)),[c(e.$slots,`default`,{},()=>[r(i(e.value+`%`),1)])],16,v)):a(``,!0)],16,_)):f.indeterminate?(l(),n(`div`,u({key:1,class:e.cx(`value`),"data-p":f.dataP},e.ptm(`value`)),null,16,y)):a(``,!0)],16,g)}var x=s(h,[[`render`,b]]);export{m as n,f as r,x as t};