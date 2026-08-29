import{n as e}from"./hePW80VL.js";import{$ as t,B as n,Ft as r,R as i,f as a,k as o,p as s,r as c,u as l}from"./C0jfPRRZ.js";import{o as u}from"./kMzrGQ2m.js";import{ft as d,r as f,t as p}from"./BEu0NvCe.js";import{t as m}from"./BDNMzG2s.js";var h=`
    .p-terminal {
        display: block;
        height: dt('terminal.height');
        overflow: auto;
        background: dt('terminal.background');
        color: dt('terminal.color');
        border: 1px solid dt('terminal.border.color');
        padding: dt('terminal.padding');
        border-radius: dt('terminal.border.radius');
    }

    .p-terminal-prompt {
        display: flex;
        align-items: center;
    }

    .p-terminal-prompt-value {
        flex: 1 1 auto;
        border: 0 none;
        background: transparent;
        color: inherit;
        padding: 0;
        outline: 0 none;
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
    }

    .p-terminal-prompt-label {
        margin-inline-end: dt('terminal.prompt.gap');
    }

    .p-terminal-input::-ms-clear {
        display: none;
    }

    .p-terminal-command-response {
        margin: dt('terminal.command.response.margin');
    }
`,g=d(),_=f.extend({name:`terminal`,style:h,classes:{root:`p-terminal p-component`,welcomeMessage:`p-terminal-welcome-message`,commandList:`p-terminal-command-list`,command:`p-terminal-command`,commandValue:`p-terminal-command-value`,commandResponse:`p-terminal-command-response`,prompt:`p-terminal-prompt`,promptLabel:`p-terminal-prompt-label`,promptValue:`p-terminal-prompt-value`}}),v={name:`BaseTerminal`,extends:p,props:{welcomeMessage:{type:String,default:null},prompt:{type:String,default:null}},style:_,provide(){return{$pcTerminal:this,$parentInstance:this}}},y=e({default:()=>S}),b={name:`Terminal`,extends:v,inheritAttrs:!1,data(){return{commandText:null,commands:[]}},mounted(){g.on(`response`,this.responseListener),this.$refs.input.focus()},updated(){this.$el.scrollTop=this.$el.scrollHeight},beforeUnmount(){g.off(`response`,this.responseListener)},methods:{onClick(){this.$refs.input.focus()},onKeydown(e){e.key===`Enter`&&this.commandText&&(this.commands.push({text:this.commandText}),g.emit(`command`,this.commandText),this.commandText=``)},responseListener(e){this.commands[this.commands.length-1].response=e}}};function x(e,d,f,p,m,h){return i(),s(`div`,o({class:e.cx(`root`),onClick:d[2]||=(...e)=>h.onClick&&h.onClick(...e)},e.ptmi(`root`)),[e.welcomeMessage?(i(),s(`div`,o({key:0,class:e.cx(`welcomeMessage`)},e.ptm(`welcomeMessage`)),r(e.welcomeMessage),17)):a(``,!0),l(`div`,o({class:e.cx(`commandList`)},e.ptm(`content`)),[(i(!0),s(c,null,n(m.commands,(t,n)=>(i(),s(`div`,o({key:t.text+n.toString(),class:e.cx(`command`)},{ref_for:!0},e.ptm(`commands`)),[l(`span`,o({class:e.cx(`promptLabel`)},{ref_for:!0},e.ptm(`prompt`)),r(e.prompt),17),l(`span`,o({class:e.cx(`commandValue`)},{ref_for:!0},e.ptm(`command`)),r(t.text),17),l(`div`,o({class:e.cx(`commandResponse`),"aria-live":`polite`},{ref_for:!0},e.ptm(`response`)),r(t.response),17)],16))),128))],16),l(`div`,o({class:e.cx(`prompt`)},e.ptm(`container`)),[l(`span`,o({class:e.cx(`promptLabel`)},e.ptm(`prompt`)),r(e.prompt),17),t(l(`input`,o({ref:`input`,"onUpdate:modelValue":d[0]||=e=>m.commandText=e,class:e.cx(`promptValue`),type:`text`,autocomplete:`off`,onKeydown:d[1]||=(...e)=>h.onKeydown&&h.onKeydown(...e)},e.ptm(`commandText`)),null,16),[[u,m.commandText]])],16)],16)}var S=m(b,[[`render`,x]]);export{g as i,y as n,_ as r,S as t};