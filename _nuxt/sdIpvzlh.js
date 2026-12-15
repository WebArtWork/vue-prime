//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,jr as c,lr as l,nr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./B7TjmrsL.js";import{t as g}from"./DEJ96EHj.js";import{t as _}from"./DOkw7HVA.js";import{t as v}from"./wPXrlxoW.js";import{r as y,t as b}from"./CX0eGGVu.js";import{n as ee,r as x,t as S}from"./BVho7Rb6.js";import{t as C}from"./DPxNq1LU.js";import{t as w}from"./D16u7m1l.js";var T={};function E(e,r){return l(),a(p,u({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:d(()=>[...r[0]||=[t(`h3`,null,`Screen Reader`,-1),t(`p`,null,[n(` Avatar does not include any roles and attributes by default. Any attribute is passed to the root element so you may add a role like `),t(`i`,null,`img`),n(` along with `),t(`i`,null,`aria-labelledby`),n(` or `),t(`i`,null,`aria-label`),n(` to describe the component. In case avatars need to be tabbable, `),t(`i`,null,`tabindex`),n(` can be added as well to implement custom key handlers. `)],-1),t(`h3`,null,`Keyboard Support`,-1),t(`p`,null,`Component does not include any interactive elements.`,-1)]]),_:1},16)}var D=s(T,[[`render`,E]]),O={data(){return{code:{basic:`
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
`}}}},k={class:`card flex justify-center`};function A(n,a,s,u,f,m){return l(),e(i,null,[o(p,c(r(n.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,`Grouping is available by wrapping multiple Avatar components inside an AvatarGroup.`,-1)]]),_:1},16),t(`div`,k,[o(h,null,{default:d(()=>[o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,shape:`circle`}),o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png`,shape:`circle`}),o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`,shape:`circle`}),o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/ionibowcher.png`,shape:`circle`}),o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/xuxuefeng.png`,shape:`circle`}),o(g,{label:`+2`,shape:`circle`})]),_:1})]),o(_,{code:f.code},null,8,[`code`])],64)}var j=s(O,[[`render`,A]]),M={data(){return{code:{basic:`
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
`}}}},N={class:`card`},P={class:`flex flex-wrap gap-8`},F={class:`flex-auto`},I={class:`flex-auto`},L={class:`flex-auto`};function R(a,s,u,f,m,h){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`A font icon is displayed as an Avatar with the `),t(`i`,null,`icon`),n(` property.`)],-1)]]),_:1},16),t(`div`,N,[t(`div`,P,[t(`div`,F,[s[1]||=t(`h5`,null,`Icon`,-1),o(g,{icon:`pi pi-user`,class:`mr-2`,size:`xlarge`}),o(g,{icon:`pi pi-user`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`}}),o(g,{icon:`pi pi-user`,style:{"background-color":`#dee9fc`,color:`#1a2551`}})]),t(`div`,I,[s[2]||=t(`h5`,null,`Circle`,-1),o(g,{icon:`pi pi-user`,class:`mr-2`,size:`xlarge`,shape:`circle`}),o(g,{icon:`pi pi-user`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`},shape:`circle`}),o(g,{icon:`pi pi-user`,style:{"background-color":`#dee9fc`,color:`#1a2551`},shape:`circle`})]),t(`div`,L,[s[3]||=t(`h5`,null,`Badge`,-1),o(v,{value:`4`,severity:`danger`,class:`inline-flex`},{default:d(()=>[o(g,{icon:`pi pi-user`,size:`xlarge`})]),_:1})])])]),o(_,{code:m.code},null,8,[`code`])],64)}var z=s(M,[[`render`,R]]),B={data(){return{code:{basic:`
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
`}}}},V={class:`card`},H={class:`flex flex-wrap gap-8`},U={class:`flex-auto`},W={class:`flex-auto`},G={class:`flex-auto`};function K(a,s,u,f,m,h){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`Use the `),t(`i`,null,`image`),n(` property to display an image as an Avatar.`)],-1)]]),_:1},16),t(`div`,V,[t(`div`,H,[t(`div`,U,[s[1]||=t(`h5`,null,`Image`,-1),o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png`,class:`mr-2`,size:`xlarge`,shape:`circle`}),o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png`,class:`mr-2`,size:`large`,shape:`circle`}),o(g,{image:`https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png`,shape:`circle`})]),t(`div`,W,[s[2]||=t(`h5`,null,`Badge`,-1),o(v,{value:`4`,severity:`danger`,class:`inline-flex`},{default:d(()=>[o(g,{class:`p-overlay-badge`,image:`https://primefaces.org/cdn/primevue/images/organization/walter.jpg`,size:`xlarge`})]),_:1})]),t(`div`,G,[s[3]||=t(`h5`,null,`Gravatar`,-1),o(g,{image:`https://www.gravatar.com/avatar/05dfd4b41340d09cae045235eb0893c3?d=mp`,class:`flex items-center justify-center mr-2`,size:`xlarge`})])])]),o(_,{code:m.code},null,8,[`code`])],64)}var q=s(B,[[`render`,K]]),J={data(){return{code:{basic:`
import Avatar from '@wawjs/vue-prime/avatar';
import AvatarGroup from '@wawjs/vue-prime/avatargroup';   //Optional for grouping
`}}}};function te(t,n,a,s,u,d){return l(),e(i,null,[o(p,c(r(t.$attrs)),null,16),o(_,{code:u.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Y=s(J,[[`render`,te]]),X={data(){return{code:{basic:`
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
`}}}},Z={class:`card`},Q={class:`flex flex-wrap gap-8`},ne={class:`flex-auto`},re={class:`flex-auto`},ie={class:`flex-auto`};function ae(a,s,u,f,m,h){return l(),e(i,null,[o(p,c(r(a.$attrs)),{default:d(()=>[...s[0]||=[t(`p`,null,[n(`A letter Avatar is defined with the `),t(`i`,null,`label`),n(` property.`)],-1)]]),_:1},16),t(`div`,Z,[t(`div`,Q,[t(`div`,ne,[s[1]||=t(`h5`,null,`Label`,-1),o(g,{label:`P`,class:`mr-2`,size:`xlarge`}),o(g,{label:`V`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`}}),o(g,{label:`U`,class:`mr-2`,style:{"background-color":`#dee9fc`,color:`#1a2551`}})]),t(`div`,re,[s[2]||=t(`h5`,null,`Circle`,-1),o(g,{label:`P`,class:`mr-2`,size:`xlarge`,shape:`circle`}),o(g,{label:`V`,class:`mr-2`,size:`large`,style:{"background-color":`#ece9fc`,color:`#2a1261`},shape:`circle`}),o(g,{label:`U`,class:`mr-2`,style:{"background-color":`#dee9fc`,color:`#1a2551`},shape:`circle`})]),t(`div`,ie,[s[3]||=t(`h5`,null,`Badge`,-1),o(v,{value:`4`,severity:`danger`,class:`inline-flex`},{default:d(()=>[o(g,{label:`U`,size:`xlarge`})]),_:1})])])]),o(_,{code:m.code},null,8,[`code`])],64)}var oe=s(X,[[`render`,ae]]),se={data(){return{docs:[{data:S(`Avatar`),key:`Avatar`},{data:S(`AvatarGroup`),key:`AvatarGroup`}]}}},ce={class:`flex flex-wrap gap-8`};function le(e,n,r,i,s,c){return l(),a(C,{docs:s.docs},{default:d(()=>[t(`div`,ce,[o(h,null,{default:d(()=>[o(g,{label:`P`,size:`xlarge`,shape:`circle`}),o(g,{icon:`pi pi-user`,size:`xlarge`,shape:`circle`}),o(g,{image:`https://www.gravatar.com/avatar/05dfd4b41340d09cae045235eb0893c3?d=mp`,class:`flex items-center justify-center`,size:`xlarge`,shape:`circle`})]),_:1})])]),_:1},8,[`docs`])}var ue=s(se,[[`render`,le]]),de={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ue},{id:`pt.doc.avatar`,label:`Avatar PT Options`,component:y,data:S(`Avatar`)},{id:`pt.doc.avatar`,label:`AvatarGroup PT Options`,component:y,data:S(`AvatarGroup`)}]}}},fe={class:`doc-main`};function pe(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,fe,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Avatar Pass Through`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var $=s(de,[[`render`,pe]]),me={};function he(e,i){return l(),a(p,c(r(e.$attrs)),{default:d(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ge=s(me,[[`render`,he]]),_e={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:y,data:ee(`Avatar`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:y,data:x(`Avatar`)},{id:`theming.preset`,label:`Built-in Presets`,component:w,data:`avatar`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ge}]}]}}},ve={class:`doc-main`};function ye(n,r,a,s,c,u){return l(),e(i,null,[t(`div`,ve,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Avatar Theming`)],-1),o(f,{docs:c.docs},null,8,[`docs`])]),o(m,{docs:c.docs},null,8,[`docs`])],64)}var be=s(_e,[[`render`,ye]]),xe={data(){return{docs:[{id:`import`,label:`Import`,component:Y},{id:`label`,label:`Label`,component:oe},{id:`icon`,label:`Icon`,component:z},{id:`image`,label:`Image`,component:q},{id:`avatargroup`,label:`AvatarGroup`,component:j},{id:`accessibility`,label:`Accessibility`,component:D}],ptComponent:$,themingDoc:be}}};function Se(e,t,n,r,i,o){return l(),a(b,{title:`Vue Avatar Component`,header:`Avatar`,description:`Avatar represents people using icons, labels and images.`,componentDocs:i.docs,apiDocs:[`Avatar`,`AvatarGroup`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ce=s(xe,[[`render`,Se]]);export{Ce as default};