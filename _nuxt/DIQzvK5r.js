import{n as e}from"./hePW80VL.js";import{Ft as t,Mt as n,R as r,V as i,W as a,d as o,f as s,k as c,p as l}from"./C0jfPRRZ.js";import{r as u,t as d}from"./BEu0NvCe.js";import{t as f}from"./CRHlWn3X.js";import{t as p}from"./BDNMzG2s.js";var m=u.extend({name:`avatar`,style:`
    .p-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: dt('avatar.width');
        height: dt('avatar.height');
        font-size: dt('avatar.font.size');
        background: dt('avatar.background');
        color: dt('avatar.color');
        border-radius: dt('avatar.border.radius');
    }

    .p-avatar-image {
        background: transparent;
    }

    .p-avatar-circle {
        border-radius: 50%;
    }

    .p-avatar-circle img {
        border-radius: 50%;
    }

    .p-avatar-icon {
        font-size: dt('avatar.icon.size');
        width: dt('avatar.icon.size');
        height: dt('avatar.icon.size');
    }

    .p-avatar img {
        width: 100%;
        height: 100%;
    }

    .p-avatar-lg {
        width: dt('avatar.lg.width');
        height: dt('avatar.lg.width');
        font-size: dt('avatar.lg.font.size');
    }

    .p-avatar-lg .p-avatar-icon {
        font-size: dt('avatar.lg.icon.size');
        width: dt('avatar.lg.icon.size');
        height: dt('avatar.lg.icon.size');
    }

    .p-avatar-xl {
        width: dt('avatar.xl.width');
        height: dt('avatar.xl.width');
        font-size: dt('avatar.xl.font.size');
    }

    .p-avatar-xl .p-avatar-icon {
        font-size: dt('avatar.xl.icon.size');
        width: dt('avatar.xl.icon.size');
        height: dt('avatar.xl.icon.size');
    }

    .p-avatar-group {
        display: flex;
        align-items: center;
    }

    .p-avatar-group .p-avatar + .p-avatar {
        margin-inline-start: dt('avatar.group.offset');
    }

    .p-avatar-group .p-avatar {
        border: 2px solid dt('avatar.group.border.color');
    }

    .p-avatar-group .p-avatar-lg + .p-avatar-lg {
        margin-inline-start: dt('avatar.lg.group.offset');
    }

    .p-avatar-group .p-avatar-xl + .p-avatar-xl {
        margin-inline-start: dt('avatar.xl.group.offset');
    }
`,classes:{root:({props:e})=>[`p-avatar p-component`,{"p-avatar-image":e.image!=null,"p-avatar-circle":e.shape===`circle`,"p-avatar-lg":e.size===`large`,"p-avatar-xl":e.size===`xlarge`}],label:`p-avatar-label`,icon:`p-avatar-icon`}}),h={name:`BaseAvatar`,extends:d,props:{label:{type:String,default:null},icon:{type:String,default:null},image:{type:String,default:null},size:{type:String,default:`normal`},shape:{type:String,default:`square`},ariaLabelledby:{type:String,default:null},ariaLabel:{type:String,default:null}},style:m,provide(){return{$pcAvatar:this,$parentInstance:this}}},g=e({default:()=>C}),_={name:`Avatar`,extends:h,inheritAttrs:!1,emits:[`error`],methods:{onError(e){this.$emit(`error`,e)}},computed:{dataP(){return f({[this.shape]:this.shape,[this.size]:this.size})}}},v=[`aria-labelledby`,`aria-label`,`data-p`],y=[`data-p`],b=[`data-p`],x=[`src`,`alt`,`data-p`];function S(e,u,d,f,p,m){return r(),l(`div`,c({class:e.cx(`root`),"aria-labelledby":e.ariaLabelledby,"aria-label":e.ariaLabel},e.ptmi(`root`),{"data-p":m.dataP}),[i(e.$slots,`default`,{},()=>[e.label?(r(),l(`span`,c({key:0,class:e.cx(`label`)},e.ptm(`label`),{"data-p":m.dataP}),t(e.label),17,y)):e.$slots.icon?(r(),o(a(e.$slots.icon),{key:1,class:n(e.cx(`icon`))},null,8,[`class`])):e.icon?(r(),l(`span`,c({key:2,class:[e.cx(`icon`),e.icon]},e.ptm(`icon`),{"data-p":m.dataP}),null,16,b)):e.image?(r(),l(`img`,c({key:3,src:e.image,alt:e.ariaLabel,onError:u[0]||=(...e)=>m.onError&&m.onError(...e)},e.ptm(`image`),{"data-p":m.dataP}),null,16,x)):s(``,!0)])],16,v)}var C=p(_,[[`render`,S]]);export{g as n,m as r,C as t};