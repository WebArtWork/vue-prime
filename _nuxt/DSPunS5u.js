import{$ as e,Nt as t,Q as n,R as r,_ as i,d as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./BJe5RCUZ.js";import{t as p}from"./Bu2I9Izl.js";import{t as m}from"./BDNMzG2s.js";import{t as h}from"#entry";import{t as g}from"./DYpDGPP-.js";import{r as _}from"./YJ0vMrr-.js";import{t as v}from"./UnDkH7mC.js";import{t as y}from"./DL-XYGXz.js";var b={data(){return{code:{basic:`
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
`}}}},x={class:`card flex items-center justify-center gap-8`},S={class:`flex flex-col items-center`},C={class:`flex flex-col items-center`};function w(i,a,p,m,v,b){let w=f,T=_,E=h,D=y,O=g;return r(),o(s,null,[d(T,t(u(i.$attrs)),{default:n(()=>[a[3]||=c(`p`,null,[l(` Classes to apply during enter and leave animations are specified using the `),c(`i`,null,`enterFromClass`),l(`, `),c(`i`,null,`enterActiveClass`),l(`, `),c(`i`,null,`enterToClass`),l(`, `),c(`i`,null,`leaveFromClass`),l(`, `),c(`i`,null,`leaveActiveClass`),l(`,`),c(`i`,null,`leaveToClass`),l(`properties. In addition in case the target is an overlay, `),c(`i`,null,`hideOnOutsideClick`),l(` would be handy to hide the target if outside of the popup is clicked. `)],-1),c(`p`,null,[a[1]||=l(`First example uses a custom fade animation, and second one uses animate-slide from `,-1),d(w,{to:`/tailwind/#animations`},{default:n(()=>[...a[0]||=[l(`tailwind-primeui`,-1)]]),_:1}),a[2]||=l(` plugin.`,-1)])]),_:1},16),c(`div`,x,[c(`div`,S,[c(`div`,null,[e(d(E,{label:`FadeIn`,class:`mr-2`},null,512),[[O,{selector:`.box1`,enterFromClass:`my-hidden`,enterActiveClass:`my-fadein`}]]),e(d(E,{label:`FadeOut`,severity:`secondary`},null,512),[[O,{selector:`.box1`,leaveActiveClass:`my-fadeout`,leaveToClass:`my-hidden`}]])]),a[4]||=c(`div`,{class:`h-32`},[c(`div`,{class:`my-hidden animate-duration-500 box1`},[c(`div`,{class:`flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32`},`Custom`)])],-1)]),c(`div`,C,[c(`div`,null,[e(d(E,{label:`SlideDown`,class:`mr-2`},null,512),[[O,{selector:`.box2`,enterFromClass:`hidden`,enterActiveClass:`animate-slidedown`}]]),e(d(E,{label:`SlideUp`,severity:`secondary`},null,512),[[O,{selector:`.box2`,leaveActiveClass:`animate-slideup`,leaveToClass:`hidden`}]])]),a[5]||=c(`div`,{class:`h-32`},[c(`div`,{class:`hidden animate-duration-500 box2 overflow-hidden`},[c(`div`,{class:`flex bg-primary text-primary-contrast items-center justify-center py-4 rounded-md mt-4 font-bold w-32 h-32`},`Content`)])],-1)])]),d(D,{code:v.code},null,8,[`code`])],64)}var T=m(b,[[`render`,w],[`__scopeId`,`data-v-99297007`]]),E={data(){return{code:{basic:`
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
`}}}},D={class:`card`},O={class:`flex justify-center`},k={class:`flex flex-col items-center gap-4 w-[25rem]`},A={class:`flex flex-col items-center gap-4 w-[25rem]`};function j(a,f,p,m,v,b){let x=_,S=h,C=y,w=g;return r(),o(s,null,[d(x,t(u(a.$attrs)),{default:n(()=>[...f[0]||=[c(`p`,null,[l(` When `),c(`i`,null,`hideOnResize`),l(` is enabled, the leave animation is triggered automatically when resizing occurs. Use the `),c(`i`,null,`resizeSelector`),l(` property to specify whether to listen to window resize events or element-specific resize events. Set `),c(`i`,null,`resizeSelector`),l(` to "window" (default) or "document" for browser resize, or a CSS selector to observe the target element's dimensions. `)],-1)]]),_:1},16),c(`div`,D,[c(`div`,O,[c(`div`,k,[e(d(S,{label:`Show Window Responsive Content`},null,512),[[w,{selector:`.box`,hideOnResize:!0,enterFromClass:`hidden`,enterActiveClass:`animate-fadein`,leaveActiveClass:`animate-fadeout`,leaveToClass:`hidden`}]]),f[1]||=i(`<div class="box hidden animate-duration-300 border border-lg border-surface"><div class="p-4 flex flex-col gap-2"><h3 class="text-xl font-bold">Window Responsive Panel</h3><p class="text-sm">This panel will hide when you resize the browser window.</p><p class="text-sm">Try resizing your browser window to see the effect.</p></div></div>`,1)]),c(`div`,A,[e(d(S,{label:`Show Resizable Panel`},null,512),[[w,{selector:`.resizable`,resizeSelector:`.resizable`,hideOnResize:!0,enterFromClass:`hidden`,enterActiveClass:`animate-fadein`,leaveActiveClass:`animate-fadeout`,leaveToClass:`hidden`}]]),f[2]||=i(`<div class="resizable hidden animate-duration-300 border border-lg border-surface w-[20rem] w-max-[25rem] w-min-[15rem] overflow-auto resize"><div class="p-4 h-full flex flex-col gap-2"><h3 class="text-xl font-bold">Resizable Panel</h3><p class="text-sm">Drag the resize handle in the bottom-right corner to resize this panel.</p><p class="text-sm">The panel will hide when you resize it.</p></div></div>`,1)])])]),d(C,{code:v.code},null,8,[`code`])],64)}var M=m(E,[[`render`,j]]),N={data(){return{code:{basic:`
import StyleClass from '@wawjs/vue-prime/styleclass';

app.directive('styleclass', StyleClass);
`}}}};function P(e,n,i,a,c,l){let f=_,p=y;return r(),o(s,null,[d(f,t(u(e.$attrs)),null,16),d(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var F=m(N,[[`render`,P]]),I={data(){return{code:{basic:`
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
`}}}},L={class:`card flex flex-col items-center gap-4`};function R(i,a,f,m,v,b){let x=_,S=h,C=p,w=y,T=g;return r(),o(s,null,[d(x,t(u(i.$attrs)),{default:n(()=>[...a[0]||=[c(`p`,null,[l(`StyleClass has two modes, `),c(`i`,null,`toggleClass`),l(` to simply add-remove a class and enter/leave animations.`)],-1)]]),_:1},16),c(`div`,L,[e(d(S,{label:`Toggle .p-disabled`},null,512),[[T,{selector:`@next`,toggleClass:`p-disabled`}]]),d(C)]),d(w,{code:v.code},null,8,[`code`])],64)}var z=m(I,[[`render`,R]]),B={data(){return{docs:[{id:`import`,label:`Import`,component:F},{id:`toggleClass`,label:`Toggle Class`,component:z},{id:`animation`,label:`Animation`,component:T},{id:`hideOnResize`,label:`Hide On Resize`,component:M}]}}};function V(e,t,n,i,o,s){let c=v;return r(),a(c,{title:`Vue StyleClass Directive`,header:`StyleClass`,description:`StyleClass manages css classes declaratively to during enter/leave animations or just to toggle classes on an element.`,componentDocs:o.docs,apiDocs:[`StyleClass`]},null,8,[`componentDocs`])}var H=m(B,[[`render`,V]]);export{H as default};