import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{i as d,t as f}from"./Bl9WOVYF.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as C}from"./CIbnC4CV.js";import{t as w}from"./CiMBWsLk.js";var T={};function E(e,a){let o=h;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(`Terminal component has an input element that can be described with `),s(`i`,null,`aria-label`),c(` or `),s(`i`,null,`aria-labelledby`),c(` props. The element that lists the previous commands has `),s(`i`,null,`aria-live`),c(` so that changes are received by the screen reader.`)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`div`,{class:`doc-tablewrapper`},[s(`table`,{class:`doc-table`},[s(`thead`,null,[s(`tr`,null,[s(`th`,null,`Key`),s(`th`,null,`Function`)])]),s(`tbody`,null,[s(`tr`,null,[s(`td`,null,[s(`i`,null,`tab`)]),s(`td`,null,`Moves focus through the input element.`)]),s(`tr`,null,[s(`td`,null,[s(`i`,null,`enter`)]),s(`td`,null,`Executes the command when focus in on the input element.`)])])])],-1)]]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{code:{basic:`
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
`}}},mounted(){d.on(`command`,this.commandHandler)},beforeUnmount(){d.off(`command`,this.commandHandler)},methods:{commandHandler(e){let t,n=e.indexOf(` `),r=n===-1?e:e.substring(0,n);switch(r){case`date`:t=`Today is `+new Date().toDateString();break;case`greet`:t=`Hola `+e.substring(n+1);break;case`random`:t=Math.floor(Math.random()*100);break;default:t=`Unknown command: `+r}d.emit(`response`,t)}}},k={class:`card`};function A(r,i,d,p,m,g){let _=h,v=f,b=y;return n(),a(o,null,[u(_,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(` Commands are processed using an EventBus implementation called `),s(`i`,null,`TerminalService`),c(`. Import this service into your component and subscribe to the `),s(`i`,null,`command`),c(` event to process the commands by sending replies with the `),s(`i`,null,`response`),c(` event. `)],-1)]]),_:1},16),s(`div`,k,[i[1]||=s(`p`,null,[c(`Enter "`),s(`strong`,null,`date`),c(`" to display the current date, "`),s(`strong`,null,`greet {0}`),c(`" for a message and "`),s(`strong`,null,`random`),c(`" to get a random number.`)],-1),u(v,{welcomeMessage:`Welcome to PrimeVue`,prompt:`primevue $`,"aria-label":`PrimeVue Terminal Service`})]),u(b,{code:m.code},null,8,[`code`])],64)}var j=p(O,[[`render`,A]]),M={data(){return{code:{basic:`
import Terminal from '@wawjs/vue-prime/terminal';
import TerminalService from '@wawjs/vue-prime/terminalservice'
`}}}};function N(t,r,i,s,c,d){let f=h,p=y;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var P=p(M,[[`render`,N]]),F={data(){return{docs:[{data:S(`Terminal`),key:`Terminal`}]}},mounted(){d.on(`command`,this.commandHandler)},beforeUnmount(){d.off(`command`,this.commandHandler)},methods:{commandHandler(e){let t,n=e.indexOf(` `),r=n===-1?e:e.substring(0,n);switch(r){case`date`:t=`Today is `+new Date().toDateString();break;case`greet`:t=`Hola `+e.substring(n+1);break;case`random`:t=Math.floor(Math.random()*100);break;default:t=`Unknown command: `+r}d.emit(`response`,t)}}};function I(e,i,a,o,l,d){let p=f,m=C;return n(),r(m,{docs:l.docs},{default:t(()=>[s(`div`,null,[i[0]||=s(`p`,null,[c(`Enter "`),s(`strong`,null,`date`),c(`" to display the current date, "`),s(`strong`,null,`greet {0}`),c(`" for a message and "`),s(`strong`,null,`random`),c(`" to get a random number.`)],-1),u(p,{welcomeMessage:`Welcome to PrimeVue`,prompt:`primevue $`,"aria-label":`PrimeVue Terminal Service`})])]),_:1},8,[`docs`])}var L=p(F,[[`render`,I]]),R={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:L},{id:`pt.doc.terminal`,label:`Terminal PT Options`,component:_,data:S(`Terminal`)}]}}},z={class:`doc-main`};function B(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,z,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Terminal Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var V=p(R,[[`render`,B]]),H={};function U(i,a){let o=h;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var W=p(H,[[`render`,U]]),G={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`Terminal`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`Terminal`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`terminal`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:W}]}]}}},K={class:`doc-main`};function q(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,K,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Terminal Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var J=p(G,[[`render`,q]]),Y={data(){return{docs:[{id:`import`,label:`Import`,component:P},{id:`basic`,label:`Basic`,component:j},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:V,themingDoc:J}}};function X(e,t,i,a,o,s){let c=v;return n(),r(c,{title:`Vue Terminal Component`,header:`Terminal`,description:`Terminal is a text based user interface.`,componentDocs:o.docs,apiDocs:[`Terminal`,`TerminalService`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Z=p(Y,[[`render`,X]]);export{Z as default};