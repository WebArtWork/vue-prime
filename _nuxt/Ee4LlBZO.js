//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{i as h,t as g}from"./DMW_Ulw3.js";import{t as _}from"./DOkw7HVA.js";import{r as v,t as y}from"./CX0eGGVu.js";import{n as b,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={};function E(e,r){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(`Terminal component has an input element that can be described with `),t(`i`,null,`aria-label`),n(` or `),t(`i`,null,`aria-labelledby`),n(` props. The element that lists the previous commands has `),t(`i`,null,`aria-live`),n(` so that changes are received by the screen reader.`)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Key`),t(`th`,null,`Function`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`tab`)]),t(`td`,null,`Moves focus through the input element.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`enter`)]),t(`td`,null,`Executes the command when focus in on the input element.`)])])])],-1)]]),_:1},16)}var D=s(T,[[`render`,E]]),O={data(){return{code:{basic:`
<Terminal
    welcomeMessage="Welcome to PrimeVue"
    prompt="primevue $"
    aria-label="PrimeVue Terminal Service"
/>
`,options:`
<template>
    <div>
        <p>Enter "date" to display the current date, "greet {0}" for a message and "random" to get a random number.</p>
        <Terminal
            welcomeMessage="Welcome to PrimeVue"
            prompt="primevue $"
            aria-label="PrimeVue Terminal Service"
        />
    </div>
</template>

<script>
import TerminalService from "@wawjs/vue-prime/terminalservice";

export default {
    methods: {
        commandHandler(text) {
            let response;
            let argsIndex = text.indexOf(' ');
            let command = argsIndex !== -1 ? text.substring(0, argsIndex) : text;

            switch(command) {
                case "date":
                    response = 'Today is ' + new Date().toDateString();
                    break;

                case "greet":
                    response = 'Hola ' + text.substring(argsIndex + 1);
                    break;

                case "random":
                    response = Math.floor(Math.random() * 100);
                    break;

                default:
                    response = "Unknown command: " + command;
            }
            
            TerminalService.emit('response', response);
        }
    },
    mounted() {
        TerminalService.on('command', this.commandHandler);
    },
    beforeUnmount() {
        TerminalService.off('command', this.commandHandler);
    }
}
<\/script>
`,composition:`
<template>
    <div>
        <p>Enter "date" to display the current date, "greet {0}" for a message and "random" to get a random number.</p>
        <Terminal
            welcomeMessage="Welcome to PrimeVue"
            prompt="primevue $"
            aria-label="PrimeVue Terminal Service"
        />
    </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import TerminalService from "@wawjs/vue-prime/terminalservice";

onMounted(() => {
    TerminalService.on('command', commandHandler);
})

onBeforeUnmount(() => {
    TerminalService.off('command', commandHandler);
})

const commandHandler = (text) => {
    let response;
    let argsIndex = text.indexOf(' ');
    let command = argsIndex !== -1 ? text.substring(0, argsIndex) : text;

    switch(command) {
        case "date":
            response = 'Today is ' + new Date().toDateString();
            break;

        case "greet":
            response = 'Hola ' + text.substring(argsIndex + 1);
            break;

        case "random":
            response = Math.floor(Math.random() * 100);
            break;

        default:
            response = "Unknown command: " + command;
    }
    
    TerminalService.emit('response', response);
}
<\/script>
`}}},mounted(){h.on(`command`,this.commandHandler)},beforeUnmount(){h.off(`command`,this.commandHandler)},methods:{commandHandler(e){let t,n=e.indexOf(` `),r=n===-1?e:e.substring(0,n);switch(r){case`date`:t=`Today is `+new Date().toDateString();break;case`greet`:t=`Hola `+e.substring(n+1);break;case`random`:t=Math.floor(Math.random()*100);break;default:t=`Unknown command: `+r}h.emit(`response`,t)}}},k={class:`card`};function A(a,s,u,f,m,h){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(` Commands are processed using an EventBus implementation called `),t(`i`,null,`TerminalService`),n(`. Import this service into your component and subscribe to the `),t(`i`,null,`command`),n(` event to process the commands by sending replies with the `),t(`i`,null,`response`),n(` event. `)],-1)]]),_:1},16),t(`div`,k,[s[1]||=t(`p`,null,[n(`Enter "`),t(`strong`,null,`date`),n(`" to display the current date, "`),t(`strong`,null,`greet {0}`),n(`" for a message and "`),t(`strong`,null,`random`),n(`" to get a random number.`)],-1),o(g,{welcomeMessage:`Welcome to PrimeVue`,prompt:`primevue $`,"aria-label":`PrimeVue Terminal Service`})]),o(_,{code:m.code},null,8,[`code`])],64)}var j=s(O,[[`render`,A]]),M={data(){return{code:{basic:`
import Terminal from '@wawjs/vue-prime/terminal';
import TerminalService from '@wawjs/vue-prime/terminalservice'
`}}}};function N(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=s(M,[[`render`,N]]),F={data(){return{docs:[{data:S(`Terminal`),key:`Terminal`}]}},mounted(){h.on(`command`,this.commandHandler)},beforeUnmount(){h.off(`command`,this.commandHandler)},methods:{commandHandler(e){let t,n=e.indexOf(` `),r=n===-1?e:e.substring(0,n);switch(r){case`date`:t=`Today is `+new Date().toDateString();break;case`greet`:t=`Hola `+e.substring(n+1);break;case`random`:t=Math.floor(Math.random()*100);break;default:t=`Unknown command: `+r}h.emit(`response`,t)}}};function I(e,r,i,s,c,u){return l(),a(C,{docs:c.docs},{default:d(()=>[t(`div`,null,[r[0]||=t(`p`,null,[n(`Enter "`),t(`strong`,null,`date`),n(`" to display the current date, "`),t(`strong`,null,`greet {0}`),n(`" for a message and "`),t(`strong`,null,`random`),n(`" to get a random number.`)],-1),o(g,{welcomeMessage:`Welcome to PrimeVue`,prompt:`primevue $`,"aria-label":`PrimeVue Terminal Service`})])]),_:1},8,[`docs`])}var L=s(F,[[`render`,I]]),R={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:L},{id:`pt.doc.terminal`,label:`Terminal PT Options`,component:v,data:S(`Terminal`)}]}}},z={class:`doc-main`};function B(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,z,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Terminal Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var V=s(R,[[`render`,B]]),H={};function U(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var W=s(H,[[`render`,U]]),G={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:b(`Terminal`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:v,data:x(`Terminal`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`terminal`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:W}]}]}}},K={class:`doc-main`};function q(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,K,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Terminal Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var J=s(G,[[`render`,q]]),Y={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:V,themingDoc:J}}};function X(e,t,n,r,i,o){return l(),a(y,{title:`Vue Terminal Component`,header:`Terminal`,description:`Terminal is a text based user interface.`,componentDocs:i.docs,apiDocs:[`Terminal`,`TerminalService`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Z=s(Y,[[`render`,X]]);export{Z as default};