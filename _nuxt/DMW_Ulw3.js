//# allFunctionsCalledOnLoad
import{n as e}from"./Xw-lmErm.js";import{B as t,Gn as n,Gt as r,Hn as i,Nr as a,Pn as o,Rn as s,Wn as c,_ as l,br as u,dr as d,lr as f,nr as p,s as m}from"#entry";var h=`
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
`,g=r(),_=t.extend({name:`terminal`,style:h,classes:{root:`p-terminal p-component`,welcomeMessage:`p-terminal-welcome-message`,commandList:`p-terminal-command-list`,command:`p-terminal-command`,commandValue:`p-terminal-command-value`,commandResponse:`p-terminal-command-response`,prompt:`p-terminal-prompt`,promptLabel:`p-terminal-prompt-label`,promptValue:`p-terminal-prompt-value`}}),v={name:`BaseTerminal`,extends:m,props:{welcomeMessage:{type:String,default:null},prompt:{type:String,default:null}},style:_,provide(){return{$pcTerminal:this,$parentInstance:this}}},y=e({default:()=>S}),b={name:`Terminal`,extends:v,inheritAttrs:!1,data(){return{commandText:null,commands:[]}},mounted(){g.on(`response`,this.responseListener),this.$refs.input.focus()},updated(){this.$el.scrollTop=this.$el.scrollHeight},beforeUnmount(){g.off(`response`,this.responseListener)},methods:{onClick(){this.$refs.input.focus()},onKeydown(e){e.key===`Enter`&&this.commandText&&(this.commands.push({text:this.commandText}),g.emit(`command`,this.commandText),this.commandText=``)},responseListener(e){this.commands[this.commands.length-1].response=e}}};function x(e,t,r,l,m,h){return f(),n(`div`,p({class:e.cx(`root`),onClick:t[2]||=(...e)=>h.onClick&&h.onClick(...e)},e.ptmi(`root`)),[e.welcomeMessage?(f(),n(`div`,p({key:0,class:e.cx(`welcomeMessage`)},e.ptm(`welcomeMessage`)),a(e.welcomeMessage),17)):c(``,!0),i(`div`,p({class:e.cx(`commandList`)},e.ptm(`content`)),[(f(!0),n(s,null,d(m.commands,(t,r)=>(f(),n(`div`,p({key:t.text+r.toString(),class:e.cx(`command`)},{ref_for:!0},e.ptm(`commands`)),[i(`span`,p({class:e.cx(`promptLabel`)},{ref_for:!0},e.ptm(`prompt`)),a(e.prompt),17),i(`span`,p({class:e.cx(`commandValue`)},{ref_for:!0},e.ptm(`command`)),a(t.text),17),i(`div`,p({class:e.cx(`commandResponse`),"aria-live":`polite`},{ref_for:!0},e.ptm(`response`)),a(t.response),17)],16))),128))],16),i(`div`,p({class:e.cx(`prompt`)},e.ptm(`container`)),[i(`span`,p({class:e.cx(`promptLabel`)},e.ptm(`prompt`)),a(e.prompt),17),u(i(`input`,p({ref:`input`,"onUpdate:modelValue":t[0]||=e=>m.commandText=e,class:e.cx(`promptValue`),type:`text`,autocomplete:`off`,onKeydown:t[1]||=(...e)=>h.onKeydown&&h.onKeydown(...e)},e.ptm(`commandText`)),null,16),[[o,m.commandText]])],16)],16)}var S=l(b,[[`render`,x]]);export{g as i,y as n,_ as r,S as t};