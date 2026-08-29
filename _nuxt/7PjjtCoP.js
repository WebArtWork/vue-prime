import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./DIQzvK5r.js";import{t as f}from"./DGQ_LMws.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{n as _,t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";import{n as b,r as x,t as S}from"./Dnb0vtka.js";import{t as C}from"./CIbnC4CV.js";import{t as ee}from"./CiMBWsLk.js";import{t as w}from"./BWzbr-PJ.js";var T={};function E(e,a){let o=h;return n(),r(o,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[...a[0]||=[s(`h3`,null,`Screen Reader`,-1),s(`p`,null,[c(` Avatar does not include any roles and attributes by default. Any attribute is passed to the root element so you may add a role like `),s(`i`,null,`img`),c(` along with `),s(`i`,null,`aria-labelledby`),c(` or `),s(`i`,null,`aria-label`),c(` to describe the component. In case avatars need to be tabbable, `),s(`i`,null,`tabindex`),c(` can be added as well to implement custom key handlers. `)],-1),s(`h3`,null,`Keyboard Support`,-1),s(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=p(T,[[`render`,E]]),O={data(){return{code:{basic:`
<AvatarGroup>
    <Avatar image="/images/avatar/amyelsner.png" shape="circle" />
    <Avatar image="/images/avatar/asiyajavayant.png" shape="circle" />
    <Avatar image="/images/avatar/onyamalimba.png" shape="circle" />
    <Avatar image="/images/avatar/ionibowcher.png" shape="circle" />
    <Avatar image="/images/avatar/xuxuefeng.png" shape="circle" />
    <Avatar label="+2" shape="circle" />
</AvatarGroup>
`,options:`
<template>
    <div class="card flex justify-center">
        <AvatarGroup>
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png" shape="circle" />
            <Avatar label="+2" shape="circle" />
        </AvatarGroup>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <AvatarGroup>
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png" shape="circle" />
            <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png" shape="circle" />
            <Avatar label="+2" shape="circle" />
        </AvatarGroup>
    </div>
</template>

<script setup>

<\/script>
`}}}},k={class:`card flex justify-center`};function A(r,i,c,f,p,m){let g=h,_=d,v=w,b=y;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Grouping is available by wrapping multiple Avatar components inside an AvatarGroup.`,-1)]]),_:1},16),s(`div`,k,[u(v,null,{default:t(()=>[u(_,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),u(_,{image:`https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png`,shape:`circle`}),u(_,{image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`,shape:`circle`}),u(_,{image:`https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png`,shape:`circle`}),u(_,{image:`https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png`,shape:`circle`}),u(_,{label:`+2`,shape:`circle`})]),_:1})]),u(b,{code:p.code},null,8,[`code`])],64)}var j=p(O,[[`render`,A]]),M={data(){return{code:{basic:`
<Avatar icon="pi pi-user" class="mr-2" size="xlarge" />
<Avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" />
<Avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" />

<Avatar icon="pi pi-user" class="mr-2" size="xlarge" shape="circle" />
<Avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
<Avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" shape="circle" />

<OverlayBadge value="4" severity="danger" class="inline-flex">
    <Avatar icon="pi pi-user" size="xlarge" />
</OverlayBadge>
`,options:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-8">
            <div class="flex-auto">
                <h5>Icon</h5>
                <Avatar icon="pi pi-user" class="mr-2" size="xlarge" />
                <Avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" />
                <Avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" />
            </div>

            <div class="flex-auto">
                <h5>Circle</h5>
                <Avatar icon="pi pi-user" class="mr-2" size="xlarge" shape="circle" />
                <Avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
                <Avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" shape="circle" />
            </div>

            <div class="flex-auto">
                <h5>Badge</h5>
                <OverlayBadge value="4" severity="danger" class="inline-flex">
                    <Avatar icon="pi pi-user" size="xlarge" />
                </OverlayBadge>
            </div>
        </div>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-8">
            <div class="flex-auto">
                <h5>Icon</h5>
                <Avatar icon="pi pi-user" class="mr-2" size="xlarge" />
                <Avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" />
                <Avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" />
            </div>

            <div class="flex-auto">
                <h5>Circle</h5>
                <Avatar icon="pi pi-user" class="mr-2" size="xlarge" shape="circle" />
                <Avatar icon="pi pi-user" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
                <Avatar icon="pi pi-user" style="background-color: #dee9fc; color: #1a2551" shape="circle" />
            </div>

            <div class="flex-auto">
                <h5>Badge</h5>
                <OverlayBadge value="4" severity="danger" class="inline-flex">
                    <Avatar icon="pi pi-user" size="xlarge" />
                </OverlayBadge>
            </div>
        </div>
    </div>
</template>

<script setup>

<\/script>
`}}}},N={class:`card`},P={class:`flex flex-wrap gap-8`},F={class:`flex-auto`},I={class:`flex-auto`},L={class:`flex-auto`};function R(r,i,p,m,g,_){let v=h,b=d,x=f,S=y;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A font icon is displayed as an Avatar with the `),s(`i`,null,`icon`),c(` property.`)],-1)]]),_:1},16),s(`div`,N,[s(`div`,P,[s(`div`,F,[i[1]||=s(`h5`,null,`Icon`,-1),u(b,{icon:`pi pi-user`,class:`mr-2`,size:`xlarge`}),u(b,{icon:`pi pi-user`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`}}),u(b,{icon:`pi pi-user`,style:{"background-color":`#dee9fc`,color:`#1a2551`}})]),s(`div`,I,[i[2]||=s(`h5`,null,`Circle`,-1),u(b,{icon:`pi pi-user`,class:`mr-2`,size:`xlarge`,shape:`circle`}),u(b,{icon:`pi pi-user`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`},shape:`circle`}),u(b,{icon:`pi pi-user`,style:{"background-color":`#dee9fc`,color:`#1a2551`},shape:`circle`})]),s(`div`,L,[i[3]||=s(`h5`,null,`Badge`,-1),u(x,{value:`4`,severity:`danger`,class:`inline-flex`},{default:t(()=>[u(b,{icon:`pi pi-user`,size:`xlarge`})]),_:1})])])]),u(S,{code:g.code},null,8,[`code`])],64)}var z=p(M,[[`render`,R]]),B={data(){return{code:{basic:`
<Avatar image="/images/avatar/amyelsner.png" class="mr-2" size="xlarge" shape="circle" />
<Avatar image="/images/avatar/asiyajavayant.png" class="mr-2" size="large" shape="circle" />
<Avatar image="/images/avatar/onyamalimba.png" shape="circle" />

<OverlayBadge value="4" severity="danger" class="inline-flex">
    <Avatar class="p-overlay-badge" image="https://primefaces.org/cdn/primevue/images/organization/walter.jpg" size="xlarge" />
</OverlayBadge>

<Avatar image="https://www.gravatar.com/avatar/05dfd4b41340d09cae045235eb0893c3?d=mp" class="flex items-center justify-center mr-2" size="xlarge" />
`,options:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-8">
            <div class="flex-auto">
                <h5>Image</h5>
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" class="mr-2" size="xlarge" shape="circle" />
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" class="mr-2" size="large" shape="circle" />
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" />
            </div>

            <div class="flex-auto">
                <h5>Badge</h5>
                <OverlayBadge value="4" severity="danger" class="inline-flex">
                    <Avatar class="p-overlay-badge" image="https://primefaces.org/cdn/primevue/images/organization/walter.jpg" size="xlarge" />
                </OverlayBadge>
            </div>

            <div class="flex-auto">
                <h5>Gravatar</h5>
                <Avatar image="https://www.gravatar.com/avatar/05dfd4b41340d09cae045235eb0893c3?d=mp" class="flex items-center justify-center mr-2" size="xlarge" />
            </div>
        </div>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex flex-wrap gap-8">
            <div class="flex-auto">
                <h5>Image</h5>
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" class="mr-2" size="xlarge" shape="circle" />
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" class="mr-2" size="large" shape="circle" />
                <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" />
            </div>

            <div class="flex-auto">
                <h5>Badge</h5>
                <OverlayBadge value="4" severity="danger" class="inline-flex">
                    <Avatar class="p-overlay-badge" image="https://primefaces.org/cdn/primevue/images/organization/walter.jpg" size="xlarge" />
                </OverlayBadge>
            </div>

            <div class="flex-auto">
                <h5>Gravatar</h5>
                <Avatar image="https://www.gravatar.com/avatar/05dfd4b41340d09cae045235eb0893c3?d=mp" class="flex items-center justify-center mr-2" size="xlarge" />
            </div>
        </div>
    </div>
</template>

<script setup>

<\/script>
`}}}},V={class:`card`},H={class:`flex flex-wrap gap-8`},U={class:`flex-auto`},W={class:`flex-auto`},G={class:`flex-auto`};function K(r,i,p,m,g,_){let v=h,b=d,x=f,S=y;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Use the `),s(`i`,null,`image`),c(` property to display an image as an Avatar.`)],-1)]]),_:1},16),s(`div`,V,[s(`div`,H,[s(`div`,U,[i[1]||=s(`h5`,null,`Image`,-1),u(b,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,class:`mr-2`,size:`xlarge`,shape:`circle`}),u(b,{image:`https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png`,class:`mr-2`,size:`large`,shape:`circle`}),u(b,{image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`,shape:`circle`})]),s(`div`,W,[i[2]||=s(`h5`,null,`Badge`,-1),u(x,{value:`4`,severity:`danger`,class:`inline-flex`},{default:t(()=>[u(b,{class:`p-overlay-badge`,image:`https://primefaces.org/cdn/primevue/images/organization/walter.jpg`,size:`xlarge`})]),_:1})]),s(`div`,G,[i[3]||=s(`h5`,null,`Gravatar`,-1),u(b,{image:`https://www.gravatar.com/avatar/05dfd4b41340d09cae045235eb0893c3?d=mp`,class:`flex items-center justify-center mr-2`,size:`xlarge`})])])]),u(S,{code:g.code},null,8,[`code`])],64)}var q=p(B,[[`render`,K]]),te={data(){return{code:{basic:`
import Avatar from '@wawjs/vue-prime/avatar';
import AvatarGroup from '@wawjs/vue-prime/avatargroup';   //Optional for grouping
`}}}};function J(t,r,i,s,c,d){let f=h,p=y;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Y=p(te,[[`render`,J]]),X={data(){return{code:{basic:`
<Avatar label="P" class="mr-2" size="xlarge" />
<Avatar label="V" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" />
<Avatar label="U" class="mr-2" style="background-color: #dee9fc; color: #1a2551" />

<Avatar label="P" class="mr-2" size="xlarge" shape="circle" />
<Avatar label="V" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
<Avatar label="U" class="mr-2" style="background-color: #dee9fc; color: #1a2551" shape="circle" />

<OverlayBadge value="4" severity="danger" class="inline-flex">
    <Avatar label="U" size="xlarge" />
</OverlayBadge>
`,options:`
<template>
    <div class="flex flex-wrap gap-8">
        <div class="flex-auto">
            <h5>Label</h5>
            <Avatar label="P" class="mr-2" size="xlarge" />
            <Avatar label="V" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" />
            <Avatar label="U" class="mr-2" style="background-color: #dee9fc; color: #1a2551" />
        </div>

        <div class="flex-auto">
            <h5>Circle</h5>
            <Avatar label="P" class="mr-2" size="xlarge" shape="circle" />
            <Avatar label="V" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
            <Avatar label="U" class="mr-2" style="background-color: #dee9fc; color: #1a2551" shape="circle" />
        </div>

        <div class="flex-auto">
            <h5>Badge</h5>
            <OverlayBadge value="4" severity="danger" class="inline-flex">
                <Avatar label="U" size="xlarge" />
            </OverlayBadge>
        </div>
    </div>
</template>

<script>

<\/script>
`,composition:`
<template>
    <div class="flex flex-wrap gap-8">
        <div class="flex-auto">
            <h5>Label</h5>
            <Avatar label="P" class="mr-2" size="xlarge" />
            <Avatar label="V" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" />
            <Avatar label="U" class="mr-2" style="background-color: #dee9fc; color: #1a2551" />
        </div>

        <div class="flex-auto">
            <h5>Circle</h5>
            <Avatar label="P" class="mr-2" size="xlarge" shape="circle" />
            <Avatar label="V" class="mr-2" size="large" style="background-color: #ece9fc; color: #2a1261" shape="circle" />
            <Avatar label="U" class="mr-2" style="background-color: #dee9fc; color: #1a2551" shape="circle" />
        </div>

        <div class="flex-auto">
            <h5>Badge</h5>
            <OverlayBadge value="4" severity="danger" class="inline-flex">
                <Avatar label="U" size="xlarge" />
            </OverlayBadge>
        </div>
    </div>
</template>

<script setup>

<\/script>
`}}}},Z={class:`card`},Q={class:`flex flex-wrap gap-8`},ne={class:`flex-auto`},re={class:`flex-auto`},ie={class:`flex-auto`};function ae(r,i,p,m,g,_){let v=h,b=d,x=f,S=y;return n(),a(o,null,[u(v,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A letter Avatar is defined with the `),s(`i`,null,`label`),c(` property.`)],-1)]]),_:1},16),s(`div`,Z,[s(`div`,Q,[s(`div`,ne,[i[1]||=s(`h5`,null,`Label`,-1),u(b,{label:`P`,class:`mr-2`,size:`xlarge`}),u(b,{label:`V`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`}}),u(b,{label:`U`,class:`mr-2`,style:{"background-color":`#dee9fc`,color:`#1a2551`}})]),s(`div`,re,[i[2]||=s(`h5`,null,`Circle`,-1),u(b,{label:`P`,class:`mr-2`,size:`xlarge`,shape:`circle`}),u(b,{label:`V`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`},shape:`circle`}),u(b,{label:`U`,class:`mr-2`,style:{"background-color":`#dee9fc`,color:`#1a2551`},shape:`circle`})]),s(`div`,ie,[i[3]||=s(`h5`,null,`Badge`,-1),u(x,{value:`4`,severity:`danger`,class:`inline-flex`},{default:t(()=>[u(b,{label:`U`,size:`xlarge`})]),_:1})])])]),u(S,{code:g.code},null,8,[`code`])],64)}var oe=p(X,[[`render`,ae]]),se={data(){return{docs:[{data:S(`Avatar`),key:`Avatar`},{data:S(`AvatarGroup`),key:`AvatarGroup`}]}}},ce={class:`flex flex-wrap gap-8`};function le(e,i,a,o,c,l){let f=d,p=w,m=C;return n(),r(m,{docs:c.docs},{default:t(()=>[s(`div`,ce,[u(p,null,{default:t(()=>[u(f,{label:`P`,size:`xlarge`,shape:`circle`}),u(f,{icon:`pi pi-user`,size:`xlarge`,shape:`circle`}),u(f,{image:`https://www.gravatar.com/avatar/05dfd4b41340d09cae045235eb0893c3?d=mp`,class:`flex items-center justify-center`,size:`xlarge`,shape:`circle`})]),_:1})])]),_:1},8,[`docs`])}var ue=p(se,[[`render`,le]]),de={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ue},{id:`pt.doc.avatar`,label:`Avatar PT Options`,component:_,data:S(`Avatar`)},{id:`pt.doc.avatar`,label:`AvatarGroup PT Options`,component:_,data:S(`AvatarGroup`)}]}}},fe={class:`doc-main`};function pe(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,fe,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Avatar Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var $=p(de,[[`render`,pe]]),me={};function he(i,a){let o=h;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ge=p(me,[[`render`,he]]),_e={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:_,data:b(`Avatar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:_,data:x(`Avatar`)},{id:`theming.preset`,label:`Built-in Presets`,component:ee,data:`avatar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ge}]}]}}},ve={class:`doc-main`};function ye(e,t,r,i,c,l){let d=m,f=g;return n(),a(o,null,[s(`div`,ve,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Avatar Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var be=p(_e,[[`render`,ye]]),xe={data(){return{docs:[{id:`import`,label:`Import`,component:Y},{id:`label`,label:`Label`,component:oe},{id:`icon`,label:`Icon`,component:z},{id:`image`,label:`Image`,component:q},{id:`avatargroup`,label:`AvatarGroup`,component:j},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:$,themingDoc:be}}};function Se(e,t,i,a,o,s){let c=v;return n(),r(c,{title:`Vue Avatar Component`,header:`Avatar`,description:`Avatar represents people using icons, labels and images.`,componentDocs:o.docs,apiDocs:[`Avatar`,`AvatarGroup`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ce=p(xe,[[`render`,Se]]);export{Ce as default};