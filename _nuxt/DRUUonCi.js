//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,K as r,_ as i,fr as a,lr as o,nr as s}from"#entry";import{t as c}from"./DG2I0Q2Z.js";var l=t.extend({name:`checkboxgroup`,style:`
    .p-checkbox-group {
        display: inline-flex;
    }
`,classes:{root:`p-checkbox-group p-component`}}),u={name:`BaseCheckboxGroup`,extends:c,style:l,provide(){return{$pcCheckboxGroup:this,$parentInstance:this}}},d=e({default:()=>m}),f={name:`CheckboxGroup`,extends:u,inheritAttrs:!1,data(){return{groupName:this.name}},watch:{name(e){this.groupName=e||r(`checkbox-group-`)}},mounted(){this.groupName=this.groupName||r(`checkbox-group-`)}};function p(e,t,r,i,c,l){return o(),n(`div`,s({class:e.cx(`root`)},e.ptmi(`root`)),[a(e.$slots,`default`)],16)}var m=i(f,[[`render`,p]]);export{d as n,l as r,m as t};