//# allFunctionsCalledOnLoad
import{Fn as e,Gn as t,Hn as n,Jn as r,Mn as i,Nr as a,Qn as o,Rn as s,Un as c,Wn as l,Yn as u,_ as d,br as f,dr as p,hn as m,jr as h,lr as g,nr as _,pn as ee,t as v,yr as y}from"#entry";import{n as b,r as x,t as S}from"./B8afjFUy.js";import{t as C}from"./m0HD7MtZ.js";import{t as w}from"./DOkw7HVA.js";import{t as T}from"./CedwN2Mo.js";import{t as E}from"./DEJ96EHj.js";import{r as D,t as te}from"./CX0eGGVu.js";import{n as O,r as k,t as A}from"./BVho7Rb6.js";import{t as j}from"./DPxNq1LU.js";import{t as M}from"./D16u7m1l.js";var N={};function P(e,t){return g(),c(x,_({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:y(()=>[t[13]||=n(`h3`,null,`Screen Reader`,-1),t[14]||=n(`p`,null,[r(` Message component uses `),n(`i`,null,`alert`),r(` role that implicitly defines `),n(`i`,null,`aria-live`),r(` as "assertive" and `),n(`i`,null,`aria-atomic`),r(` as "true". Since any attribute is passed to the root element, attributes like `),n(`i`,null,`aria-labelledby`),r(` and `),n(`i`,null,`aria-label`),r(` can optionally be used as well. `)],-1),n(`p`,null,[t[1]||=r(` Close element is a `,-1),t[2]||=n(`i`,null,`button`,-1),t[3]||=r(` with an `,-1),t[4]||=n(`i`,null,`aria-label`,-1),t[5]||=r(` that refers to the `,-1),t[6]||=n(`i`,null,`aria.close`,-1),t[7]||=r(` property of the `,-1),m(ee,{to:`/configuration/#locale`},{default:y(()=>[...t[0]||=[r(`locale`,-1)]]),_:1}),t[8]||=r(` API by default, you may use `,-1),t[9]||=n(`i`,null,`closeButtonProps`,-1),t[10]||=r(` to customize the element and override the default `,-1),t[11]||=n(`i`,null,`aria-label`,-1),t[12]||=r(`. `,-1)]),t[15]||=n(`h3`,null,`Close Button Keyboard Support`,-1),t[16]||=n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Function`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,[n(`i`,null,`enter`)]),n(`td`,null,`Closes the message.`)]),n(`tr`,null,[n(`td`,null,[n(`i`,null,`space`)]),n(`td`,null,`Closes the message.`)])])])],-1)]),_:1},16)}var F=d(N,[[`render`,P]]),I={data(){return{code:{basic:`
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
`}}}},L={class:`card`};function R(e,i,a,c,l,d){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,`Message component requires a content to display.`,-1)]]),_:1},16),n(`div`,L,[u(C,null,{default:y(()=>[...i[1]||=[r(`Message Content`,-1)]]),_:1})]),u(w,{code:l.code},null,8,[`code`])],64)}var z=d(I,[[`render`,R]]),B={data(){return{code:{basic:`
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
`}}}},V={class:`card`};function H(e,i,a,c,l,d){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Enable `),n(`i`,null,`closable`),r(` option to display an icon to remove a message.`)],-1)]]),_:1},16),n(`div`,V,[u(C,{closable:``},{default:y(()=>[...i[1]||=[r(`Closable Message`,-1)]]),_:1})]),u(w,{code:l.code},null,8,[`code`])],64)}var U=d(B,[[`render`,H]]),W={data(){return{messages:[],count:0,code:{basic:`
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
`}}},methods:{addMessages(){this.messages=[{severity:`info`,content:`Dynamic Info Message`,id:this.count++},{severity:`success`,content:`Dynamic Success Message`,id:this.count++},{severity:`warn`,content:`Dynamic Warn Message`,id:this.count++}]},clearMessages(){this.messages=[]}}},G={class:`card flex flex-col items-center justify-center gap-4`},K={class:`flex gap-2`};function q(e,l,d,f,m,_){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...l[2]||=[n(`p`,null,`Multiple messages can be displayed using the standard v-for directive.`,-1)]]),_:1},16),n(`div`,G,[n(`div`,K,[u(v,{label:`Show`,onClick:l[0]||=e=>_.addMessages()}),u(v,{label:`Clear`,severity:`secondary`,onClick:l[1]||=e=>_.clearMessages()})]),u(i,{name:`p-message`,tag:`div`,class:`flex flex-col`},{default:y(()=>[(g(!0),t(s,null,p(m.messages,e=>(g(),c(C,{key:e.id,severity:e.severity,class:`mt-4`},{default:y(()=>[r(a(e.content),1)]),_:2},1032,[`severity`]))),128))]),_:1})]),u(w,{code:m.code},null,8,[`code`])],64)}var J=d(W,[[`render`,q]]),Y={data(){return{username:null,email:null,code:{basic:`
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
`}}}},X={class:`card flex justify-center`},Z={class:`flex flex-col gap-4`},Q={class:`flex flex-col gap-1`},ne={class:`flex flex-col gap-1`};function re(i,a,d,p,m,_){return g(),t(s,null,[u(x,h(o(i.$attrs)),{default:y(()=>[...a[2]||=[n(`p`,null,[r(`Validation errors in a form are displayed with the `),n(`i`,null,`error`),r(` severity.`)],-1)]]),_:1},16),n(`div`,X,[n(`div`,Z,[!m.username||!m.email?(g(),c(C,{key:0,severity:`error`,icon:`pi pi-times-circle`,class:`mb-2`},{default:y(()=>[...a[3]||=[r(`Validation error`,-1)]]),_:1})):l(``,!0),m.username&&m.email?(g(),c(C,{key:1,severity:`success`,icon:`pi pi-times-circle`,class:`mb-2`},{default:y(()=>[...a[4]||=[r(`Form is valid`,-1)]]),_:1})):l(``,!0),n(`div`,Q,[u(T,{modelValue:m.username,"onUpdate:modelValue":a[0]||=e=>m.username=e,placeholder:`Username`,"aria-label":`username`,invalid:!m.username},null,8,[`modelValue`,`invalid`]),f(u(C,{severity:`error`,variant:`simple`,size:`small`},{default:y(()=>[...a[5]||=[r(`Username is required`,-1)]]),_:1},512),[[e,!m.username]])]),n(`div`,ne,[u(T,{modelValue:m.email,"onUpdate:modelValue":a[1]||=e=>m.email=e,placeholder:`Email`,"aria-label":`email`,invalid:!m.email},null,8,[`modelValue`,`invalid`]),f(u(C,{severity:`error`,variant:`simple`,size:`small`},{default:y(()=>[...a[6]||=[r(`Email is not valid`,-1)]]),_:1},512),[[e,!m.email]])])])]),u(w,{code:m.code},null,8,[`code`])],64)}var ie=d(Y,[[`render`,re]]),ae={data(){return{code:{basic:`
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
`}}}},oe={class:`card flex justify-center items-center gap-4`};function se(e,i,a,c,l,d){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Icon property and the `),n(`i`,null,`icon`),r(` slots are available to customize the icon of the message.`)],-1)]]),_:1},16),n(`div`,oe,[u(C,{severity:`info`,icon:`pi pi-send`},{default:y(()=>[...i[1]||=[r(`Info Message`,-1)]]),_:1}),u(C,{severity:`success`},{icon:y(()=>[u(E,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`})]),default:y(()=>[i[2]||=n(`span`,{class:`ml-2`},`How may I help you?`,-1)]),_:1})]),u(w,{code:l.code},null,8,[`code`])],64)}var ce=d(ae,[[`render`,se]]),le={data(){return{code:{basic:`
import Message from '@wawjs/vue-prime/message';
`}}}};function ue(e,n,r,i,a,c){return g(),t(s,null,[u(x,h(o(e.$attrs)),null,16),u(w,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var de=d(le,[[`render`,ue]]),fe={data(){return{visible:!1,code:{basic:`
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
`}}},methods:{showMessage(){this.visible=!0,setTimeout(()=>{this.visible=!1},3500)}}},pe={class:`card flex flex-col items-center justify-center`};function me(e,i,a,d,f,p){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Messages can disappear automatically by defined the `),n(`i`,null,`life`),r(` in milliseconds.`)],-1)]]),_:1},16),n(`div`,pe,[u(v,{label:`Show`,onClick:p.showMessage,disabled:f.visible,class:`mb-4`},null,8,[`onClick`,`disabled`]),f.visible?(g(),c(C,{key:0,severity:`success`,life:3e3},{default:y(()=>[...i[1]||=[r(`Auto Disappear Message`,-1)]]),_:1})):l(``,!0)]),u(w,{code:f.code},null,8,[`code`])],64)}var he=d(fe,[[`render`,me]]),ge={data(){return{code:{basic:`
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
`}}}},_e={class:`card flex flex-wrap gap-4 justify-center`};function ve(e,i,a,c,l,d){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Configure the `),n(`i`,null,`variant`),r(` value as `),n(`i`,null,`outlined`),r(` for messages with borders and no background.`)],-1)]]),_:1},16),n(`div`,_e,[u(C,{severity:`success`,variant:`outlined`},{default:y(()=>[...i[1]||=[r(`Success Message`,-1)]]),_:1}),u(C,{severity:`info`,variant:`outlined`},{default:y(()=>[...i[2]||=[r(`Info Message`,-1)]]),_:1}),u(C,{severity:`warn`,variant:`outlined`},{default:y(()=>[...i[3]||=[r(`Warn Message`,-1)]]),_:1}),u(C,{severity:`error`,variant:`outlined`},{default:y(()=>[...i[4]||=[r(`Error Message`,-1)]]),_:1}),u(C,{severity:`secondary`,variant:`outlined`},{default:y(()=>[...i[5]||=[r(`Secondary Message`,-1)]]),_:1}),u(C,{severity:`contrast`,variant:`outlined`},{default:y(()=>[...i[6]||=[r(`Contrast Message`,-1)]]),_:1})]),u(w,{code:l.code},null,8,[`code`])],64)}var ye=d(ge,[[`render`,ve]]),be={data(){return{code:{basic:`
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
`}}}},xe={class:`card flex flex-wrap gap-8 justify-center`};function Se(e,i,a,c,l,d){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Configure the `),n(`i`,null,`variant`),r(` value as `),n(`i`,null,`simple`),r(` for messages without borders, backgrounds and paddings.`)],-1)]]),_:1},16),n(`div`,xe,[u(C,{severity:`success`,variant:`simple`},{default:y(()=>[...i[1]||=[r(`Success Message`,-1)]]),_:1}),u(C,{severity:`info`,variant:`simple`},{default:y(()=>[...i[2]||=[r(`Info Message`,-1)]]),_:1}),u(C,{severity:`warn`,variant:`simple`},{default:y(()=>[...i[3]||=[r(`Warn Message`,-1)]]),_:1}),u(C,{severity:`error`,variant:`simple`},{default:y(()=>[...i[4]||=[r(`Error Message`,-1)]]),_:1}),u(C,{severity:`secondary`,variant:`simple`},{default:y(()=>[...i[5]||=[r(`Secondary Message`,-1)]]),_:1}),u(C,{severity:`contrast`,variant:`simple`},{default:y(()=>[...i[6]||=[r(`Contrast Message`,-1)]]),_:1})]),u(w,{code:l.code},null,8,[`code`])],64)}var Ce=d(be,[[`render`,Se]]),we={data(){return{docs:[{data:A(`Message`),key:`Message`}]}}};function Te(e,t,n,i,a,o){return g(),c(j,{docs:a.docs},{default:y(()=>[u(C,{closable:``,severity:`info`,icon:`pi pi-send`},{default:y(()=>[...t[0]||=[r(`Info Message`,-1)]]),_:1})]),_:1},8,[`docs`])}var Ee=d(we,[[`render`,Te]]),De={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ee},{id:`pt.doc.message`,label:`Message PT Options`,component:D,data:A(`Message`)}]}}},Oe={class:`doc-main`};function ke(e,r,i,a,o,c){return g(),t(s,null,[n(`div`,Oe,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Message Pass Through`)],-1),u(b,{docs:o.docs},null,8,[`docs`])]),u(S,{docs:o.docs},null,8,[`docs`])],64)}var Ae=d(De,[[`render`,ke]]),je={data(){return{code:{basic:`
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
`}}}},Me={class:`card flex flex-wrap gap-4 justify-center`};function Ne(e,i,a,c,l,d){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`The `),n(`i`,null,`severity`),r(` option specifies the type of the message.`)],-1)]]),_:1},16),n(`div`,Me,[u(C,{severity:`success`},{default:y(()=>[...i[1]||=[r(`Success Message`,-1)]]),_:1}),u(C,{severity:`info`},{default:y(()=>[...i[2]||=[r(`Info Message`,-1)]]),_:1}),u(C,{severity:`warn`},{default:y(()=>[...i[3]||=[r(`Warn Message`,-1)]]),_:1}),u(C,{severity:`error`},{default:y(()=>[...i[4]||=[r(`Error Message`,-1)]]),_:1}),u(C,{severity:`secondary`},{default:y(()=>[...i[5]||=[r(`Secondary Message`,-1)]]),_:1}),u(C,{severity:`contrast`},{default:y(()=>[...i[6]||=[r(`Contrast Message`,-1)]]),_:1})]),u(w,{code:l.code},null,8,[`code`])],64)}var Pe=d(je,[[`render`,Ne]]),$={data(){return{code:{basic:`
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
`}}}},Fe={class:`card flex flex-col items-center gap-4`};function Ie(e,i,a,c,l,d){return g(),t(s,null,[u(x,h(o(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Message provides `),n(`i`,null,`small`),r(` and `),n(`i`,null,`large`),r(` sizes as alternatives to the base.`)],-1)]]),_:1},16),n(`div`,Fe,[u(C,{size:`small`,icon:`pi pi-send`},{default:y(()=>[...i[1]||=[r(`Small Message`,-1)]]),_:1}),u(C,{icon:`pi pi-user`},{default:y(()=>[...i[2]||=[r(`Normal Message`,-1)]]),_:1}),u(C,{size:`large`,icon:`pi pi-check`},{default:y(()=>[...i[3]||=[r(`Large Message`,-1)]]),_:1})]),u(w,{code:l.code},null,8,[`code`])],64)}var Le=d($,[[`render`,Ie]]),Re={};function ze(e,t){return g(),c(x,h(o(e.$attrs)),{default:y(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Be=d(Re,[[`render`,ze]]),Ve={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:D,data:O(`Message`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:D,data:k(`Message`)},{id:`theming.preset`,label:`Built-in Presets`,component:M,data:`message`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Be}]}]}}},He={class:`doc-main`};function Ue(e,r,i,a,o,c){return g(),t(s,null,[n(`div`,He,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`Message Theming`)],-1),u(b,{docs:o.docs},null,8,[`docs`])]),u(S,{docs:o.docs},null,8,[`docs`])],64)}var We=d(Ve,[[`render`,Ue]]),Ge={data(){return{docs:[{id:`import`,label:`Import`,component:de},{id:`basic`,label:`Basic`,component:z},{id:`severity`,label:`Severity`,component:Pe},{id:`icon`,label:`Icon`,component:ce},{id:`outlined`,label:`Outlined`,component:ye},{id:`simple`,label:`Simple`,component:Ce},{id:`sizes`,label:`Sizes`,component:Le},{id:`forms`,label:`Forms`,component:ie},{id:`dynamic`,label:`Dynamic`,component:J},{id:`closable`,label:`Closable`,component:U},{id:`life`,label:`Life`,component:he},{id:`accessibility`,label:`Accessibility`,component:F}],ptComponent:Ae,themingDoc:We}}};function Ke(e,t,n,r,i,a){return g(),c(te,{title:`Vue Message Component`,header:`Message`,description:`Message component is used to display inline messages.`,componentDocs:i.docs,apiDocs:[`Message`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var qe=d(Ge,[[`render`,Ke]]);export{qe as default};