import{$ as e,B as t,Ft as n,Nt as r,Q as i,R as a,d as o,f as s,k as c,p as l,r as u,u as d,v as f,w as p,y as m}from"./C0jfPRRZ.js";import{n as h,s as g}from"./kMzrGQ2m.js";import{t as _}from"./BJe5RCUZ.js";import{t as v}from"./DIQzvK5r.js";import{t as y}from"./Bu2I9Izl.js";import{t as b}from"./DZuPBnNS.js";import{t as x}from"./BDNMzG2s.js";import{t as S}from"#entry";import{n as C,r as w,t as T}from"./YJ0vMrr-.js";import{n as E,t as D}from"./UnDkH7mC.js";import{t as O}from"./DL-XYGXz.js";import{n as ee,r as te,t as k}from"./Dnb0vtka.js";import{t as A}from"./CIbnC4CV.js";import{t as j}from"./CiMBWsLk.js";var M={};function N(e,t){let n=_,r=w;return a(),o(r,c({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[t[13]||=d(`h3`,null,`Screen Reader`,-1),t[14]||=d(`p`,null,[f(` Message component uses `),d(`i`,null,`alert`),f(` role that implicitly defines `),d(`i`,null,`aria-live`),f(` as "assertive" and `),d(`i`,null,`aria-atomic`),f(` as "true". Since any attribute is passed to the root element, attributes like `),d(`i`,null,`aria-labelledby`),f(` and `),d(`i`,null,`aria-label`),f(` can optionally be used as well. `)],-1),d(`p`,null,[t[1]||=f(` Close element is a `,-1),t[2]||=d(`i`,null,`button`,-1),t[3]||=f(` with an `,-1),t[4]||=d(`i`,null,`aria-label`,-1),t[5]||=f(` that refers to the `,-1),t[6]||=d(`i`,null,`aria.close`,-1),t[7]||=f(` property of the `,-1),m(n,{to:`/configuration/#locale`},{default:i(()=>[...t[0]||=[f(`locale`,-1)]]),_:1}),t[8]||=f(` API by default, you may use `,-1),t[9]||=d(`i`,null,`closeButtonProps`,-1),t[10]||=f(` to customize the element and override the default `,-1),t[11]||=d(`i`,null,`aria-label`,-1),t[12]||=f(`. `,-1)]),t[15]||=d(`h3`,null,`Close Button Keyboard Support`,-1),t[16]||=d(`div`,{class:`doc-tablewrapper`},[d(`table`,{class:`doc-table`},[d(`thead`,null,[d(`tr`,null,[d(`th`,null,`Key`),d(`th`,null,`Function`)])]),d(`tbody`,null,[d(`tr`,null,[d(`td`,null,[d(`i`,null,`enter`)]),d(`td`,null,`Closes the message.`)]),d(`tr`,null,[d(`td`,null,[d(`i`,null,`space`)]),d(`td`,null,`Closes the message.`)])])])],-1)]),_:1},16)}var P=x(M,[[`render`,N]]),F={data(){return{code:{basic:`
<Message>Message Content</Message>
`,options:`
<template>
    <div class="card">
        <Message>Message Content</Message>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Message>Message Content</Message>
    </div>
</template>

<script setup>
<\/script>
`}}}},I={class:`card`};function L(e,t,n,o,s,c){let h=w,g=b,_=O;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,`Message component requires a content to display.`,-1)]]),_:1},16),d(`div`,I,[m(g,null,{default:i(()=>[...t[1]||=[f(`Message Content`,-1)]]),_:1})]),m(_,{code:s.code},null,8,[`code`])],64)}var R=x(F,[[`render`,L]]),z={data(){return{code:{basic:`
<Message closable>Closable Message</Message>
`,options:`
<template>
    <div class="card">
        <Message closable>Closable Message</Message>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <Message closable>Closable Message</Message>
    </div>
</template>

<script setup>
<\/script>
`}}}},B={class:`card`};function V(e,t,n,o,s,c){let h=w,g=b,_=O;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Enable `),d(`i`,null,`closable`),f(` option to display an icon to remove a message.`)],-1)]]),_:1},16),d(`div`,B,[m(g,{closable:``},{default:i(()=>[...t[1]||=[f(`Closable Message`,-1)]]),_:1})]),m(_,{code:s.code},null,8,[`code`])],64)}var H=x(z,[[`render`,V]]),U={data(){return{messages:[],count:0,code:{basic:`
<Button label="Show" @click="addMessages()" />
<Button label="Clear" severity="secondary" class="ml-2" @click="clearMessages()" />
<transition-group name="p-message" tag="div" class="flex flex-col">
    <Message v-for="msg of messages" :key="msg.id" :severity="msg.severity" class="mt-4">{{ msg.content }}</Message>
</transition-group>
`,options:`
<template>
    <div class="card flex flex-col items-center justify-center gap-4">
        <div class="flex gap-2">
            <Button label="Show" @click="addMessages()" />
            <Button label="Clear" severity="secondary" @click="clearMessages()" />
        </div>
        <transition-group name="p-message" tag="div" class="flex flex-col">
            <Message v-for="msg of messages" :key="msg.id" :severity="msg.severity" class="mt-4">{{ msg.content }}</Message>
        </transition-group>
    </div>
</template>

<script>
export default {
    data() {
        return {
            messages: [],
            count: 0
        };
    },
    methods: {
        addMessages() {
            this.messages = [
                { severity: 'info', content: 'Dynamic Info Message', id: this.count++ },
                { severity: 'success', content: 'Dynamic Success Message', id: this.count++ },
                { severity: 'warn', content: 'Dynamic Warn Message', id: this.count++ }
            ];
        },
        clearMessages() {
            this.messages = [];
        }
    }
};
}
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center justify-center gap-4">
        <div class="flex gap-2">
            <Button label="Show" @click="addMessages()" />
            <Button label="Clear" severity="secondary" @click="clearMessages()" />
        </div>
        <transition-group name="p-message" tag="div" class="flex flex-col">
            <Message v-for="msg of messages" :key="msg.id" :severity="msg.severity" class="mt-4">{{ msg.content }}</Message>
        </transition-group>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const messages = ref([]);
let count = ref(0);

const addMessages = () => {
    messages.value = [
        { severity: 'info', content: 'Dynamic Info Message', id: count.value++ },
        { severity: 'success', content: 'Dynamic Success Message', id: count.value++ },
        { severity: 'warn', content: 'Dynamic Warn Message', id: count.value++ }
    ];
};

const clearMessages = () => {
    messages.value = [];
};
<\/script>
`}}},methods:{addMessages(){this.messages=[{severity:`info`,content:`Dynamic Info Message`,id:this.count++},{severity:`success`,content:`Dynamic Success Message`,id:this.count++},{severity:`warn`,content:`Dynamic Warn Message`,id:this.count++}]},clearMessages(){this.messages=[]}}},W={class:`card flex flex-col items-center justify-center gap-4`},G={class:`flex gap-2`};function K(e,s,c,g,_,v){let y=w,x=S,C=b,T=O;return a(),l(u,null,[m(y,r(p(e.$attrs)),{default:i(()=>[...s[2]||=[d(`p`,null,`Multiple messages can be displayed using the standard v-for directive.`,-1)]]),_:1},16),d(`div`,W,[d(`div`,G,[m(x,{label:`Show`,onClick:s[0]||=e=>v.addMessages()}),m(x,{label:`Clear`,severity:`secondary`,onClick:s[1]||=e=>v.clearMessages()})]),m(h,{name:`p-message`,tag:`div`,class:`flex flex-col`},{default:i(()=>[(a(!0),l(u,null,t(_.messages,e=>(a(),o(C,{key:e.id,severity:e.severity,class:`mt-4`},{default:i(()=>[f(n(e.content),1)]),_:2},1032,[`severity`]))),128))]),_:1})]),m(T,{code:_.code},null,8,[`code`])],64)}var q=x(U,[[`render`,K]]),J={data(){return{username:null,email:null,code:{basic:`
<Message v-if="!username || !email" severity="error" icon="pi pi-times-circle" class="mb-2">Validation error</Message>
<Message v-if="username && email" severity="success" icon="pi pi-times-circle" class="mb-2">Form is valid</Message>
<div class="flex flex-col gap-1">
    <InputText v-model="username" placeholder="Username" aria-label="username" :invalid="!username" />
    <Message v-show="!username" severity="error" variant="simple" size="small">Username is required</Message>
</div>
<div class="flex flex-col gap-1">
    <InputText v-model="email" placeholder="Email" aria-label="email" :invalid="!email" />
    <Message v-show="!email" severity="error" variant="simple" size="small">Email is not valid</Message>
</div>
`,options:`
<template>
    <div class="flex flex-col gap-4">
        <Message v-if="!username || !email" severity="error" icon="pi pi-times-circle" class="mb-2">Validation error</Message>
        <Message v-if="username && email" severity="success" icon="pi pi-times-circle" class="mb-2">Form is valid</Message>
        <div class="flex flex-col gap-1">
            <InputText v-model="username" placeholder="Username" aria-label="username" :invalid="!username" />
            <Message v-show="!username" severity="error" variant="simple" size="small">Username is required</Message>
        </div>
        <div class="flex flex-col gap-1">
            <InputText v-model="email" placeholder="Email" aria-label="email" :invalid="!email" />
            <Message v-show="!email" severity="error" variant="simple" size="small">Email is not valid</Message>
        </div>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="flex flex-col gap-4">
        <Message v-if="!username || !email" severity="error" icon="pi pi-times-circle" class="mb-2">Validation error</Message>
        <Message v-if="username && email" severity="success" icon="pi pi-times-circle" class="mb-2">Form is valid</Message>
        <div class="flex flex-col gap-1">
            <InputText v-model="username" placeholder="Username" aria-label="username" :invalid="!username" />
            <Message v-show="!username" severity="error" variant="simple" size="small">Username is required</Message>
        </div>
        <div class="flex flex-col gap-1">
            <InputText v-model="email" placeholder="Email" aria-label="email" :invalid="!email" />
            <Message v-show="!email" severity="error" variant="simple" size="small">Email is not valid</Message>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const username = ref(null);
const email = ref(null);
<\/script>
`}}}},Y={class:`card flex justify-center`},X={class:`flex flex-col gap-4`},Z={class:`flex flex-col gap-1`},Q={class:`flex flex-col gap-1`};function ne(t,n,c,h,_,v){let x=w,S=b,C=y,T=O;return a(),l(u,null,[m(x,r(p(t.$attrs)),{default:i(()=>[...n[2]||=[d(`p`,null,[f(`Validation errors in a form are displayed with the `),d(`i`,null,`error`),f(` severity.`)],-1)]]),_:1},16),d(`div`,Y,[d(`div`,X,[!_.username||!_.email?(a(),o(S,{key:0,severity:`error`,icon:`pi pi-times-circle`,class:`mb-2`},{default:i(()=>[...n[3]||=[f(`Validation error`,-1)]]),_:1})):s(``,!0),_.username&&_.email?(a(),o(S,{key:1,severity:`success`,icon:`pi pi-times-circle`,class:`mb-2`},{default:i(()=>[...n[4]||=[f(`Form is valid`,-1)]]),_:1})):s(``,!0),d(`div`,Z,[m(C,{modelValue:_.username,"onUpdate:modelValue":n[0]||=e=>_.username=e,placeholder:`Username`,"aria-label":`username`,invalid:!_.username},null,8,[`modelValue`,`invalid`]),e(m(S,{severity:`error`,variant:`simple`,size:`small`},{default:i(()=>[...n[5]||=[f(`Username is required`,-1)]]),_:1},512),[[g,!_.username]])]),d(`div`,Q,[m(C,{modelValue:_.email,"onUpdate:modelValue":n[1]||=e=>_.email=e,placeholder:`Email`,"aria-label":`email`,invalid:!_.email},null,8,[`modelValue`,`invalid`]),e(m(S,{severity:`error`,variant:`simple`,size:`small`},{default:i(()=>[...n[6]||=[f(`Email is not valid`,-1)]]),_:1},512),[[g,!_.email]])])])]),m(T,{code:_.code},null,8,[`code`])],64)}var re=x(J,[[`render`,ne]]),ie={data(){return{code:{basic:`
<Message severity="info" icon="pi pi-send">Info Message</Message>
<Message severity="success">
    <template #icon>
        <Avatar image="/images/avatar/amyelsner.png" shape="circle" />
    </template>
    <span class="ml-2">How may I help you?</span>
</Message>
`,options:`
<template>
    <div class="card flex justify-center gap-4">
        <Message severity="info" icon="pi pi-send">Info Message</Message>
        <Message severity="success">
            <template #icon>
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            </template>
            <span class="ml-2">How may I help you?</span>
        </Message>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center gap-4">
        <Message severity="info" icon="pi pi-send">Info Message</Message>
        <Message severity="success">
            <template #icon>
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            </template>
            <span class="ml-2">How may I help you?</span>
        </Message>
    </div>
</template>

<script setup>
<\/script>
`}}}},ae={class:`card flex justify-center items-center gap-4`};function oe(e,t,n,o,s,c){let h=w,g=b,_=v,y=O;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Icon property and the `),d(`i`,null,`icon`),f(` slots are available to customize the icon of the message.`)],-1)]]),_:1},16),d(`div`,ae,[m(g,{severity:`info`,icon:`pi pi-send`},{default:i(()=>[...t[1]||=[f(`Info Message`,-1)]]),_:1}),m(g,{severity:`success`},{icon:i(()=>[m(_,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`})]),default:i(()=>[t[2]||=d(`span`,{class:`ml-2`},`How may I help you?`,-1)]),_:1})]),m(y,{code:s.code},null,8,[`code`])],64)}var se=x(ie,[[`render`,oe]]),ce={data(){return{code:{basic:`
import Message from '@wawjs/vue-prime/message';
`}}}};function le(e,t,n,i,o,s){let c=w,d=O;return a(),l(u,null,[m(c,r(p(e.$attrs)),null,16),m(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ue=x(ce,[[`render`,le]]),de={data(){return{visible:!1,code:{basic:`
<Button label="Show" @click="showMessage" :disabled="visible" class="mb-4" />
<Message v-if="visible" severity="success" :life="3000">Auto Disappear Message</Message>
`,options:`
<template>
    <div class="card flex flex-col items-center justify-center">
        <Button label="Show" @click="showMessage" :disabled="visible" class="mb-4" />
        <Message v-if="visible" severity="success" :life="3000">Auto Disappear Message</Message>
    </div>
</template>

<script>
export default {
    data() {
        return {
            visible: false
        };
    },
    methods: {
        showMessage() {
            this.visible = true;

            setTimeout(() => {
                this.visible = false;
            }, 3500);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center justify-center">
        <Button label="Show" @click="showMessage" :disabled="visible" class="mb-4" />
        <Message v-if="visible" severity="success" :life="3000">Auto Disappear Message</Message>
    </div>
</template>

<script setup>
import { ref } from 'vue';

let visible = ref(false);

const showMessage = () => {
    visible.value = true;

    setTimeout(() => {
        visible.value = false;
    }, 3500);
}
<\/script>
`}}},methods:{showMessage(){this.visible=!0,setTimeout(()=>{this.visible=!1},3500)}}},fe={class:`card flex flex-col items-center justify-center`};function pe(e,t,n,c,h,g){let _=w,v=S,y=b,x=O;return a(),l(u,null,[m(_,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Messages can disappear automatically by defined the `),d(`i`,null,`life`),f(` in milliseconds.`)],-1)]]),_:1},16),d(`div`,fe,[m(v,{label:`Show`,onClick:g.showMessage,disabled:h.visible,class:`mb-4`},null,8,[`onClick`,`disabled`]),h.visible?(a(),o(y,{key:0,severity:`success`,life:3e3},{default:i(()=>[...t[1]||=[f(`Auto Disappear Message`,-1)]]),_:1})):s(``,!0)]),m(x,{code:h.code},null,8,[`code`])],64)}var me=x(de,[[`render`,pe]]),he={data(){return{code:{basic:`
<Message severity="success" variant="outlined">Success Message</Message>
<Message severity="info" variant="outlined">Info Message</Message>
<Message severity="warn" variant="outlined">Warn Message</Message>
<Message severity="error" variant="outlined">Error Message</Message>
<Message severity="secondary" variant="outlined">Secondary Message</Message>
<Message severity="contrast" variant="outlined">Contrast Message</Message>
`,options:`
<template>
    <div class="card flex flex-wrap gap-4 justify-center">
        <Message severity="success" variant="outlined">Success Message</Message>
        <Message severity="info" variant="outlined">Info Message</Message>
        <Message severity="warn" variant="outlined">Warn Message</Message>
        <Message severity="error" variant="outlined">Error Message</Message>
        <Message severity="secondary" variant="outlined">Secondary Message</Message>
        <Message severity="contrast" variant="outlined">Contrast Message</Message>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4 justify-center">
        <Message severity="success" variant="outlined">Success Message</Message>
        <Message severity="info" variant="outlined">Info Message</Message>
        <Message severity="warn" variant="outlined">Warn Message</Message>
        <Message severity="error" variant="outlined">Error Message</Message>
        <Message severity="secondary" variant="outlined">Secondary Message</Message>
        <Message severity="contrast" variant="outlined">Contrast Message</Message>
    </div>
</template>

<script setup>
<\/script>
`}}}},ge={class:`card flex flex-wrap gap-4 justify-center`};function _e(e,t,n,o,s,c){let h=w,g=b,_=O;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Configure the `),d(`i`,null,`variant`),f(` value as `),d(`i`,null,`outlined`),f(` for messages with borders and no background.`)],-1)]]),_:1},16),d(`div`,ge,[m(g,{severity:`success`,variant:`outlined`},{default:i(()=>[...t[1]||=[f(`Success Message`,-1)]]),_:1}),m(g,{severity:`info`,variant:`outlined`},{default:i(()=>[...t[2]||=[f(`Info Message`,-1)]]),_:1}),m(g,{severity:`warn`,variant:`outlined`},{default:i(()=>[...t[3]||=[f(`Warn Message`,-1)]]),_:1}),m(g,{severity:`error`,variant:`outlined`},{default:i(()=>[...t[4]||=[f(`Error Message`,-1)]]),_:1}),m(g,{severity:`secondary`,variant:`outlined`},{default:i(()=>[...t[5]||=[f(`Secondary Message`,-1)]]),_:1}),m(g,{severity:`contrast`,variant:`outlined`},{default:i(()=>[...t[6]||=[f(`Contrast Message`,-1)]]),_:1})]),m(_,{code:s.code},null,8,[`code`])],64)}var ve=x(he,[[`render`,_e]]),ye={data(){return{code:{basic:`
<Message severity="success" variant="simple">Success Message</Message>
<Message severity="info" variant="simple">Info Message</Message>
<Message severity="warn" variant="simple">Warn Message</Message>
<Message severity="error" variant="simple">Error Message</Message>
<Message severity="secondary" variant="simple">Secondary Message</Message>
<Message severity="contrast" variant="simple">Contrast Message</Message>
`,options:`
<template>
    <div class="card flex flex-wrap gap-8 justify-center">
        <Message severity="success" variant="simple">Success Message</Message>
        <Message severity="info" variant="simple">Info Message</Message>
        <Message severity="warn" variant="simple">Warn Message</Message>
        <Message severity="error" variant="simple">Error Message</Message>
        <Message severity="secondary" variant="simple">Secondary Message</Message>
        <Message severity="contrast" variant="simple">Contrast Message</Message>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-8 justify-center">
        <Message severity="success" variant="simple">Success Message</Message>
        <Message severity="info" variant="simple">Info Message</Message>
        <Message severity="warn" variant="simple">Warn Message</Message>
        <Message severity="error" variant="simple">Error Message</Message>
        <Message severity="secondary" variant="simple">Secondary Message</Message>
        <Message severity="contrast" variant="simple">Contrast Message</Message>
    </div>
</template>

<script setup>
<\/script>
`}}}},be={class:`card flex flex-wrap gap-8 justify-center`};function xe(e,t,n,o,s,c){let h=w,g=b,_=O;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Configure the `),d(`i`,null,`variant`),f(` value as `),d(`i`,null,`simple`),f(` for messages without borders, backgrounds and paddings.`)],-1)]]),_:1},16),d(`div`,be,[m(g,{severity:`success`,variant:`simple`},{default:i(()=>[...t[1]||=[f(`Success Message`,-1)]]),_:1}),m(g,{severity:`info`,variant:`simple`},{default:i(()=>[...t[2]||=[f(`Info Message`,-1)]]),_:1}),m(g,{severity:`warn`,variant:`simple`},{default:i(()=>[...t[3]||=[f(`Warn Message`,-1)]]),_:1}),m(g,{severity:`error`,variant:`simple`},{default:i(()=>[...t[4]||=[f(`Error Message`,-1)]]),_:1}),m(g,{severity:`secondary`,variant:`simple`},{default:i(()=>[...t[5]||=[f(`Secondary Message`,-1)]]),_:1}),m(g,{severity:`contrast`,variant:`simple`},{default:i(()=>[...t[6]||=[f(`Contrast Message`,-1)]]),_:1})]),m(_,{code:s.code},null,8,[`code`])],64)}var Se=x(ye,[[`render`,xe]]),Ce={data(){return{docs:[{data:k(`Message`),key:`Message`}]}}};function we(e,t,n,r,s,c){let l=b,u=A;return a(),o(u,{docs:s.docs},{default:i(()=>[m(l,{closable:``,severity:`info`,icon:`pi pi-send`},{default:i(()=>[...t[0]||=[f(`Info Message`,-1)]]),_:1})]),_:1},8,[`docs`])}var Te=x(Ce,[[`render`,we]]),Ee={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Te},{id:`pt.doc.message`,label:`Message PT Options`,component:E,data:k(`Message`)}]}}},De={class:`doc-main`};function Oe(e,t,n,r,i,o){let s=C,c=T;return a(),l(u,null,[d(`div`,De,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`Message Pass Through`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var ke=x(Ee,[[`render`,Oe]]),Ae={data(){return{code:{basic:`
<Message severity="success">Success Message</Message>
<Message severity="info">Info Message</Message>
<Message severity="warn">Warn Message</Message>
<Message severity="error">Error Message</Message>
<Message severity="secondary">Secondary Message</Message>
<Message severity="contrast">Contrast Message</Message>
`,options:`
<template>
    <div class="card flex flex-wrap gap-4 justify-center">
        <Message severity="success">Success Message</Message>
        <Message severity="info">Info Message</Message>
        <Message severity="warn">Warn Message</Message>
        <Message severity="error">Error Message</Message>
        <Message severity="secondary">Secondary Message</Message>
        <Message severity="contrast">Contrast Message</Message>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-wrap gap-4 justify-center">
        <Message severity="success">Success Message</Message>
        <Message severity="info">Info Message</Message>
        <Message severity="warn">Warn Message</Message>
        <Message severity="error">Error Message</Message>
        <Message severity="secondary">Secondary Message</Message>
        <Message severity="contrast">Contrast Message</Message>
    </div>
</template>

<script setup>
<\/script>
`}}}},je={class:`card flex flex-wrap gap-4 justify-center`};function Me(e,t,n,o,s,c){let h=w,g=b,_=O;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`The `),d(`i`,null,`severity`),f(` option specifies the type of the message.`)],-1)]]),_:1},16),d(`div`,je,[m(g,{severity:`success`},{default:i(()=>[...t[1]||=[f(`Success Message`,-1)]]),_:1}),m(g,{severity:`info`},{default:i(()=>[...t[2]||=[f(`Info Message`,-1)]]),_:1}),m(g,{severity:`warn`},{default:i(()=>[...t[3]||=[f(`Warn Message`,-1)]]),_:1}),m(g,{severity:`error`},{default:i(()=>[...t[4]||=[f(`Error Message`,-1)]]),_:1}),m(g,{severity:`secondary`},{default:i(()=>[...t[5]||=[f(`Secondary Message`,-1)]]),_:1}),m(g,{severity:`contrast`},{default:i(()=>[...t[6]||=[f(`Contrast Message`,-1)]]),_:1})]),m(_,{code:s.code},null,8,[`code`])],64)}var Ne=x(Ae,[[`render`,Me]]),Pe={data(){return{code:{basic:`
<Message size="small" icon="pi pi-send">Small Message</Message>
<Message icon="pi pi-user">Normal Message</Message>
<Message size="large" icon="pi pi-check">Large Message</Message>
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Message size="small" icon="pi pi-send">Small Message</Message>
        <Message icon="pi pi-user">Normal Message</Message>
        <Message size="large" icon="pi pi-check">Large Message</Message>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Message size="small" icon="pi pi-send">Small Message</Message>
        <Message icon="pi pi-user">Normal Message</Message>
        <Message size="large" icon="pi pi-check">Large Message</Message>
    </div>
</template>

<script setup>
<\/script>
`}}}},$={class:`card flex flex-col items-center gap-4`};function Fe(e,t,n,o,s,c){let h=w,g=b,_=O;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Message provides `),d(`i`,null,`small`),f(` and `),d(`i`,null,`large`),f(` sizes as alternatives to the base.`)],-1)]]),_:1},16),d(`div`,$,[m(g,{size:`small`,icon:`pi pi-send`},{default:i(()=>[...t[1]||=[f(`Small Message`,-1)]]),_:1}),m(g,{icon:`pi pi-user`},{default:i(()=>[...t[2]||=[f(`Normal Message`,-1)]]),_:1}),m(g,{size:`large`,icon:`pi pi-check`},{default:i(()=>[...t[3]||=[f(`Large Message`,-1)]]),_:1})]),m(_,{code:s.code},null,8,[`code`])],64)}var Ie=x(Pe,[[`render`,Fe]]),Le={};function Re(e,t){let n=w;return a(),o(n,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(` Visit `),d(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),f(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ze=x(Le,[[`render`,Re]]),Be={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:ee(`Message`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:te(`Message`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`message`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ze}]}]}}},Ve={class:`doc-main`};function He(e,t,n,r,i,o){let s=C,c=T;return a(),l(u,null,[d(`div`,Ve,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`Message Theming`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var Ue=x(Be,[[`render`,He]]),We={data(){return{docs:[{id:`import`,label:`Import`,component:ue},{id:`basic`,label:`Basic`,component:R},{id:`severity`,label:`Severity`,component:Ne},{id:`icon`,label:`Icon`,component:se},{id:`outlined`,label:`Outlined`,component:ve},{id:`simple`,label:`Simple`,component:Se},{id:`sizes`,label:`Sizes`,component:Ie},{id:`forms`,label:`Forms`,component:re},{id:`dynamic`,label:`Dynamic`,component:q},{id:`closable`,label:`Closable`,component:H},{id:`life`,label:`Life`,component:me},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:ke,themingDoc:Ue}}};function Ge(e,t,n,r,i,s){let c=D;return a(),o(c,{title:`Vue Message Component`,header:`Message`,description:`Message component is used to display inline messages.`,componentDocs:i.docs,apiDocs:[`Message`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ke=x(We,[[`render`,Ge]]);export{Ke as default};