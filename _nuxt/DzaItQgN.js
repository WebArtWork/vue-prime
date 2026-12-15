//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,br as c,hn as l,jr as u,lr as d,pn as f,qn as p,t as m,yr as h}from"#entry";import{t as g}from"./sC5pl5S8.js";import{r as _}from"./B8afjFUy.js";import{t as v}from"./DOkw7HVA.js";import{t as y}from"./CedwN2Mo.js";import{t as b}from"./CX0eGGVu.js";var x={data(){return{code:{basic:`
<div class="card flex items-center justify-center gap-8">
    <div class="flex flex-col items-center">
        <div>
            <Button v-styleclass="{ selector: '.box1', enterFromClass: 'my-hidden', enterActiveClass: 'my-fadein' }" label="FadeIn" class="mr-2" />
            <Button v-styleclass="{ selector: '.box1', leaveActiveClass: 'my-fadeout', leaveToClass: 'my-hidden' }" label="FadeOut" severity="secondary" />
        </div>
        <div class="h-32">
            <div class="my-hidden animate-duration-500 box1">
                <div class="flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32">Custom</div>
            </div>
        </div>
    </div>
    <div class="flex flex-col items-center">
        <div>
            <Button v-styleclass="{ selector: '.box2', enterFromClass: 'hidden', enterActiveClass: 'animate-slidedown' }" label="SlideDown" class="mr-2" />
            <Button v-styleclass="{ selector: '.box2', leaveActiveClass: 'animate-slideup', leaveToClass: 'hidden' }" label="SlideUp" severity="secondary" />
        </div>
        <div class="h-32">
            <div class="hidden animate-duration-500 box2 overflow-hidden">
                <div class="flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32">Content</div>
            </div>
        </div>
    </div>
</div>
`,options:`
<template>
    <div class="card flex items-center justify-center gap-8">
        <div class="flex flex-col items-center">
            <div>
                <Button v-styleclass="{ selector: '.box1', enterFromClass: 'my-hidden', enterActiveClass: 'my-fadein' }" label="FadeIn" class="mr-2" />
                <Button v-styleclass="{ selector: '.box1', leaveActiveClass: 'my-fadeout', leaveToClass: 'my-hidden' }" label="FadeOut" severity="secondary" />
            </div>
            <div class="h-32">
                <div class="my-hidden animate-duration-500 box1">
                    <div class="flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32">Custom</div>
                </div>
            </div>
        </div>
        <div class="flex flex-col items-center">
            <div>
                <Button v-styleclass="{ selector: '.box2', enterFromClass: 'hidden', enterActiveClass: 'animate-slidedown' }" label="SlideDown" class="mr-2" />
                <Button v-styleclass="{ selector: '.box2', leaveActiveClass: 'animate-slideup', leaveToClass: 'hidden' }" label="SlideUp" severity="secondary" />
            </div>
            <div class="h-32">
                <div class="hidden animate-duration-500 box2 overflow-hidden">
                    <div class="flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32">Content</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
<\/script>

<style scoped>
@keyframes my-fadein {
    0% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}

@keyframes my-fadeout {
    0% {
        opacity: 1;
    }
    100% {
        opacity: 0;
    }
}

.my-hidden {
    display: none;
}

.my-fadein {
    animation: my-fadein 150ms linear;
}

.my-fadeout {
    animation: my-fadeout 150ms linear;
}
</style>
`,composition:`
<template>
    <div class="card flex items-center justify-center gap-8">
        <div class="flex flex-col items-center">
            <div>
                <Button v-styleclass="{ selector: '.box1', enterFromClass: 'my-hidden', enterActiveClass: 'my-fadein' }" label="FadeIn" class="mr-2" />
                <Button v-styleclass="{ selector: '.box1', leaveActiveClass: 'my-fadeout', leaveToClass: 'my-hidden' }" label="FadeOut" severity="secondary" />
            </div>
            <div class="h-32">
                <div class="my-hidden animate-duration-500 box1">
                    <div class="flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32">Custom</div>
                </div>
            </div>
        </div>
        <div class="flex flex-col items-center">
            <div>
                <Button v-styleclass="{ selector: '.box2', enterFromClass: 'hidden', enterActiveClass: 'animate-slidedown' }" label="SlideDown" class="mr-2" />
                <Button v-styleclass="{ selector: '.box2', leaveActiveClass: 'animate-slideup', leaveToClass: 'hidden' }" label="SlideUp" severity="secondary" />
            </div>
            <div class="h-32">
                <div class="hidden animate-duration-500 box2 overflow-hidden">
                    <div class="flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32">Content</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
<\/script>

<style scoped>
@keyframes my-fadein {
    0% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}

@keyframes my-fadeout {
    0% {
        opacity: 1;
    }
    100% {
        opacity: 0;
    }
}

.my-hidden {
    display: none;
}

.my-fadein {
    animation: my-fadein 150ms linear;
}

.my-fadeout {
    animation: my-fadeout 150ms linear;
}
</style>
`}}}},S={class:`card flex items-center justify-center gap-8`},C={class:`flex flex-col items-center`},w={class:`flex flex-col items-center`};function T(a,s,p,y,b,x){let T=g;return d(),e(i,null,[o(_,u(r(a.$attrs)),{default:h(()=>[s[3]||=t(`p`,null,[n(` Classes to apply during enter and leave animations are specified using the `),t(`i`,null,`enterFromClass`),n(`, `),t(`i`,null,`enterActiveClass`),n(`, `),t(`i`,null,`enterToClass`),n(`, `),t(`i`,null,`leaveFromClass`),n(`, `),t(`i`,null,`leaveActiveClass`),n(`,`),t(`i`,null,`leaveToClass`),n(`properties. In addition in case the target is an overlay, `),t(`i`,null,`hideOnOutsideClick`),n(` would be handy to hide the target if outside of the popup is clicked. `)],-1),t(`p`,null,[s[1]||=n(`First example uses a custom fade animation, and second one uses animate-slide from `,-1),l(f,{to:`/tailwind/#animations`},{default:h(()=>[...s[0]||=[n(`tailwind-primeui`,-1)]]),_:1}),s[2]||=n(` plugin.`,-1)])]),_:1},16),t(`div`,S,[t(`div`,C,[t(`div`,null,[c(o(m,{label:`FadeIn`,class:`mr-2`},null,512),[[T,{selector:`.box1`,enterFromClass:`my-hidden`,enterActiveClass:`my-fadein`}]]),c(o(m,{label:`FadeOut`,severity:`secondary`},null,512),[[T,{selector:`.box1`,leaveActiveClass:`my-fadeout`,leaveToClass:`my-hidden`}]])]),s[4]||=t(`div`,{class:`h-32`},[t(`div`,{class:`my-hidden animate-duration-500 box1`},[t(`div`,{class:`flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32`},`Custom`)])],-1)]),t(`div`,w,[t(`div`,null,[c(o(m,{label:`SlideDown`,class:`mr-2`},null,512),[[T,{selector:`.box2`,enterFromClass:`hidden`,enterActiveClass:`animate-slidedown`}]]),c(o(m,{label:`SlideUp`,severity:`secondary`},null,512),[[T,{selector:`.box2`,leaveActiveClass:`animate-slideup`,leaveToClass:`hidden`}]])]),s[5]||=t(`div`,{class:`h-32`},[t(`div`,{class:`hidden animate-duration-500 box2 overflow-hidden`},[t(`div`,{class:`flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32`},`Content`)])],-1)])]),o(v,{code:b.code},null,8,[`code`])],64)}var E=s(x,[[`render`,T],[`__scopeId`,`data-v-99297007`]]),D={data(){return{code:{basic:`
<Button
    v-styleclass="{ selector: '.box', hideOnResize: true, enterFromClass: 'hidden', enterActiveClass: 'animate-fadein', leaveActiveClass: 'animate-fadeout', leaveToClass: 'hidden' }"
    label="Show Window Responsive Content"
/>
<div class="box hidden animate-duration-300 border border-lg border-surface">
    <div class="p-4 flex flex-col gap-2">
        <h3 class="text-xl font-bold">Window Responsive Panel</h3>
        <p class="text-sm">This panel will hide when you resize the browser window.</p>
        <p class="text-sm">Try resizing your browser window to see the effect.</p>
    </div>
</div>

<Button
    v-styleclass="{
        selector: '.resizable',
        resizeSelector: '.resizable',
        hideOnResize: true,
        enterFromClass: 'hidden',
        enterActiveClass: 'animate-fadein',
        leaveActiveClass: 'animate-fadeout',
        leaveToClass: 'hidden'
    }"
    label="Show Resizable Panel"
/>
<div class="resizable hidden animate-duration-300 border border-lg border-surface w-[20rem] w-max-[25rem] w-min-[15rem] overflow-auto resize">
    <div class="p-4 h-full flex flex-col gap-2">
        <h3 class="text-xl font-bold">Resizable Panel</h3>
        <p class="text-sm">Drag the resize handle in the bottom-right corner to resize this panel.</p>
        <p class="text-sm">The panel will hide when you resize it.</p>
    </div>
</div>
`,options:`
<template>
    <div class="card">
        <div class="flex justify-center">
            <div class="flex flex-col items-center gap-4 w-[25rem]">
                <Button
                    v-styleclass="{ selector: '.box', hideOnResize: true, enterFromClass: 'hidden', enterActiveClass: 'animate-fadein', leaveActiveClass: 'animate-fadeout', leaveToClass: 'hidden' }"
                    label="Show Window Responsive Content"
                />
                <div class="box hidden animate-duration-300 border border-lg border-surface">
                    <div class="p-4 flex flex-col gap-2">
                        <h3 class="text-xl font-bold">Window Responsive Panel</h3>
                        <p class="text-sm">This panel will hide when you resize the browser window.</p>
                        <p class="text-sm">Try resizing your browser window to see the effect.</p>
                    </div>
                </div>
            </div>

            <div class="flex flex-col items-center gap-4 w-[25rem]">
                <Button
                    v-styleclass="{
                        selector: '.resizable',
                        resizeSelector: '.resizable',
                        hideOnResize: true,
                        enterFromClass: 'hidden',
                        enterActiveClass: 'animate-fadein',
                        leaveActiveClass: 'animate-fadeout',
                        leaveToClass: 'hidden'
                    }"
                    label="Show Resizable Panel"
                />
                <div class="resizable hidden animate-duration-300 border border-lg border-surface w-[20rem] w-max-[25rem] w-min-[15rem] overflow-auto resize">
                    <div class="p-4 h-full flex flex-col gap-2">
                        <h3 class="text-xl font-bold">Resizable Panel</h3>
                        <p class="text-sm">Drag the resize handle in the bottom-right corner to resize this panel.</p>
                        <p class="text-sm">The panel will hide when you resize it.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card">
        <div class="flex justify-center">
            <div class="flex flex-col items-center gap-4 w-[25rem]">
                <Button
                    v-styleclass="{ selector: '.box', hideOnResize: true, enterFromClass: 'hidden', enterActiveClass: 'animate-fadein', leaveActiveClass: 'animate-fadeout', leaveToClass: 'hidden' }"
                    label="Show Window Responsive Content"
                />
                <div class="box hidden animate-duration-300 border border-lg border-surface">
                    <div class="p-4 flex flex-col gap-2">
                        <h3 class="text-xl font-bold">Window Responsive Panel</h3>
                        <p class="text-sm">This panel will hide when you resize the browser window.</p>
                        <p class="text-sm">Try resizing your browser window to see the effect.</p>
                    </div>
                </div>
            </div>

            <div class="flex flex-col items-center gap-4 w-[25rem]">
                <Button
                    v-styleclass="{
                        selector: '.resizable',
                        resizeSelector: '.resizable',
                        hideOnResize: true,
                        enterFromClass: 'hidden',
                        enterActiveClass: 'animate-fadein',
                        leaveActiveClass: 'animate-fadeout',
                        leaveToClass: 'hidden'
                    }"
                    label="Show Resizable Panel"
                />
                <div class="resizable hidden animate-duration-300 border border-lg border-surface w-[20rem] w-max-[25rem] w-min-[15rem] overflow-auto resize">
                    <div class="p-4 h-full flex flex-col gap-2">
                        <h3 class="text-xl font-bold">Resizable Panel</h3>
                        <p class="text-sm">Drag the resize handle in the bottom-right corner to resize this panel.</p>
                        <p class="text-sm">The panel will hide when you resize it.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
<\/script>
`}}}},O={class:`card`},k={class:`flex justify-center`},A={class:`flex flex-col items-center gap-4 w-[25rem]`},j={class:`flex flex-col items-center gap-4 w-[25rem]`};function M(a,s,l,f,y,b){let x=g;return d(),e(i,null,[o(_,u(r(a.$attrs)),{default:h(()=>[...s[0]||=[t(`p`,null,[n(` When `),t(`i`,null,`hideOnResize`),n(` is enabled, the leave animation is triggered automatically when resizing occurs. Use the `),t(`i`,null,`resizeSelector`),n(` property to specify whether to listen to window resize events or element-specific resize events. Set `),t(`i`,null,`resizeSelector`),n(` to "window" (default) or "document" for browser resize, or a CSS selector to observe the target element's dimensions. `)],-1)]]),_:1},16),t(`div`,O,[t(`div`,k,[t(`div`,A,[c(o(m,{label:`Show Window Responsive Content`},null,512),[[x,{selector:`.box`,hideOnResize:!0,enterFromClass:`hidden`,enterActiveClass:`animate-fadein`,leaveActiveClass:`animate-fadeout`,leaveToClass:`hidden`}]]),s[1]||=p(`<div class="box hidden animate-duration-300 border border-lg border-surface"><div class="p-4 flex flex-col gap-2"><h3 class="text-xl font-bold">Window Responsive Panel</h3><p class="text-sm">This panel will hide when you resize the browser window.</p><p class="text-sm">Try resizing your browser window to see the effect.</p></div></div>`,1)]),t(`div`,j,[c(o(m,{label:`Show Resizable Panel`},null,512),[[x,{selector:`.resizable`,resizeSelector:`.resizable`,hideOnResize:!0,enterFromClass:`hidden`,enterActiveClass:`animate-fadein`,leaveActiveClass:`animate-fadeout`,leaveToClass:`hidden`}]]),s[2]||=p(`<div class="resizable hidden animate-duration-300 border border-lg border-surface w-[20rem] w-max-[25rem] w-min-[15rem] overflow-auto resize"><div class="p-4 h-full flex flex-col gap-2"><h3 class="text-xl font-bold">Resizable Panel</h3><p class="text-sm">Drag the resize handle in the bottom-right corner to resize this panel.</p><p class="text-sm">The panel will hide when you resize it.</p></div></div>`,1)])])]),o(v,{code:y.code},null,8,[`code`])],64)}var N=s(D,[[`render`,M]]),P={data(){return{code:{basic:`
import StyleClass from '@wawjs/vue-prime/styleclass';

app.directive('styleclass', StyleClass);
`}}}};function F(t,n,a,s,c,l){return d(),e(i,null,[o(_,u(r(t.$attrs)),null,16),o(v,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var I=s(P,[[`render`,F]]),L={data(){return{code:{basic:`
<Button v-styleclass="{ selector: '@next', toggleClass: 'p-disabled' }" label="Toggle p-disabled" />
<InputText />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Button v-styleclass="{ selector: '@next', toggleClass: 'p-disabled' }" label="Toggle .p-disabled" />
        <InputText />
    </div>
</template>

<script>
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-4">
        <Button v-styleclass="{ selector: '@next', toggleClass: 'p-disabled' }" label="Toggle .p-disabled" />
        <InputText />
    </div>
</template>

<script setup>
<\/script>
`}}}},R={class:`card flex flex-col items-center gap-4`};function z(a,s,l,f,p,b){let x=g;return d(),e(i,null,[o(_,u(r(a.$attrs)),{default:h(()=>[...s[0]||=[t(`p`,null,[n(`StyleClass has two modes, `),t(`i`,null,`toggleClass`),n(` to simply add-remove a class and enter/leave animations.`)],-1)]]),_:1},16),t(`div`,R,[c(o(m,{label:`Toggle .p-disabled`},null,512),[[x,{selector:`@next`,toggleClass:`p-disabled`}]]),o(y)]),o(v,{code:p.code},null,8,[`code`])],64)}var B=s(L,[[`render`,z]]),V={data(){return{docs:[{id:`import`,label:`Import`,component:I},{id:`toggleClass`,label:`Toggle Class`,component:B},{id:`animation`,label:`Animation`,component:E},{id:`hideOnResize`,label:`Hide On Resize`,component:N}]}}};function H(e,t,n,r,i,o){return d(),a(b,{title:`Vue StyleClass Directive`,header:`StyleClass`,description:`StyleClass manages css classes declaratively to during enter/leave animations or just to toggle classes on an element.`,componentDocs:i.docs,apiDocs:[`StyleClass`]},null,8,[`componentDocs`])}var U=s(V,[[`render`,H]]);export{U as default};