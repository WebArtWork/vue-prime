import{n as e}from"./hePW80VL.js";import{R as t,k as n,p as r}from"./C0jfPRRZ.js";import{r as i,t as a}from"./BEu0NvCe.js";import{t as o}from"./CRHlWn3X.js";import{t as s}from"./BDNMzG2s.js";var c=i.extend({name:`skeleton`,style:`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`,classes:{root:({props:e})=>[`p-skeleton p-component`,{"p-skeleton-circle":e.shape===`circle`,"p-skeleton-animation-none":e.animation===`none`}]},inlineStyles:{root:{position:`relative`}}}),l={name:`BaseSkeleton`,extends:a,props:{shape:{type:String,default:`rectangle`},size:{type:String,default:null},width:{type:String,default:`100%`},height:{type:String,default:`1rem`},borderRadius:{type:String,default:null},animation:{type:String,default:`wave`}},style:c,provide(){return{$pcSkeleton:this,$parentInstance:this}}},u=e({default:()=>m}),d={name:`Skeleton`,extends:l,inheritAttrs:!1,computed:{containerStyle(){return this.size?{width:this.size,height:this.size,borderRadius:this.borderRadius}:{width:this.width,height:this.height,borderRadius:this.borderRadius}},dataP(){return o({[this.shape]:this.shape})}}},f=[`data-p`];function p(e,i,a,o,s,c){return t(),r(`div`,n({class:e.cx(`root`),style:[e.sx(`root`),c.containerStyle],"aria-hidden":`true`},e.ptmi(`root`),{"data-p":c.dataP}),null,16,f)}var m=s(d,[[`render`,p]]);export{u as n,c as r,m as t};