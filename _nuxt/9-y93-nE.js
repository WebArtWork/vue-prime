import{B as e,Ft as t,Mt as n,Nt as r,Pt as i,Q as a,R as o,d as s,p as c,r as l,u,v as d,w as f,y as p}from"./C0jfPRRZ.js";import{t as m}from"./Bu2I9Izl.js";import{t as h}from"./RdVSowL4.js";import{t as g}from"./BDNMzG2s.js";import{n as _,r as v,t as y}from"./BGi-knRH.js";import{t as b}from"./BJ_cuMFF.js";import{n as ee,r as x,t as te}from"./YJ0vMrr-.js";import{t as S}from"./DL-XYGXz.js";var C={};function w(e,t){let n=x;return o(),s(n,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` PrimeVue is a design agnostic library so unlike some other UI libraries it does not enforce a certain styling such as material design. Styling is decoupled from the components using the themes instead. A theme consists of two parts; `),u(`i`,null,`base`),d(` and `),u(`i`,null,`preset`),d(`. The base is the style rules with CSS variables as placeholders whereas the preset is a set of design tokens to feed a base by mapping the tokens to CSS variables. A base may be configured with different presets, currently Aura, Material, Lara and Nora are the available built-in options. `)],-1),u(`img`,{alt:`Architecture`,src:`https://primefaces.org/cdn/primevue/images/primevue-v4-styled-architecture.png`,class:`w-full mb-4`},null,-1),u(`p`,null,[d(`The core of the styled mode architecture is based on a concept named `),u(`i`,null,`design token`),d(`, a preset defines the token configuration in 3 tiers; `),u(`i`,null,`primitive`),d(`, `),u(`i`,null,`semantic`),d(` and `),u(`i`,null,`component`),d(`.`)],-1),u(`h3`,null,`Primitive Tokens`,-1),u(`p`,null,[d(` Primitive tokens have no context, a color palette is a good example for a primitive token such as `),u(`i`,null,`blue-50`),d(` to `),u(`i`,null,`blue-900`),d(`. A token named `),u(`i`,null,`blue-500`),d(` may be used as the primary color, the background of a message however on its own, the name of the token does not indicate context. Usually they are utilized by the semantic tokens. `)],-1),u(`h3`,null,`Semantic Tokens`,-1),u(`p`,null,[d(` Semantic tokens define content and their names indicate where they are utilized, a well known example of a semantic token is the `),u(`i`,null,`primary.color`),d(`. Semantic tokens map to primitive tokens or other semantic tokens. The `),u(`i`,null,`colorScheme`),d(` token group is a special variable to define tokens based on the color scheme active in the application, this allows defining different tokens based on the color scheme like dark mode. `)],-1),u(`h3`,null,`Component Tokens`,-1),u(`p`,null,[d(` Component tokens are isolated tokens per component such as `),u(`i`,null,`inputtext.background`),d(` or `),u(`i`,null,`button.color`),d(` that map to the semantic tokens. As an example, `),u(`i`,null,`button.background`),d(` component token maps to the `),u(`i`,null,`primary.color`),d(` semantic token which maps to the `),u(`i`,null,`green.500`),d(` primitive token. `)],-1),u(`h3`,null,`Best Practices`,-1),u(`p`,null,` Use primitive tokens when defining the core color palette and semantic tokens to specify the common design elements such as focus ring, primary colors and surfaces. Components tokens should only be used when customizing a specific component. By defining your own design tokens as a custom preset, you'll be able to define your own style without touching CSS. Overriding the PrimeVue components using style classes is not a best practice and should be the last resort, design tokens are the suggested approach. `,-1),u(`h3`,null,`Video Tutorial`,-1),u(`p`,null,[d(`Watch the `),u(`b`,null,`PrimeVue Theming Demystified`),d(` series to learn more about the architecture with examples.`)],-1),u(`div`,{class:`video-container`},[u(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/videoseries?si=nlVVyxrwgiJCL9U7&list=PLC9bp-OHi-Wm2LqlXk1i-haW-1kESMIqh`,frameborder:`0`,allowfullscreen:``})],-1)]]),_:1},16)}var T=g(C,[[`render`,w]]),E={myinput:`_myinput_1f48w_2`},D={data(){return{code1:{basic:`
<style module>
.myinput {
    border-radius: 2rem;
    padding: 1rem 2rem;
    border-width: 2px;
}
</style>
`},code2:{basic:`
<template>
    <InputText :class="$style.myinput" placeholder="Search" />
</template>
`}}}},O={class:`card flex justify-center`};function k(e,t,i,c,l,h){let g=m,_=S,v=x;return o(),s(v,r(f(e.$attrs)),{default:a(()=>[t[0]||=u(`p`,null,[u(`a`,{href:`https://github.com/css-modules/css-modules`},`CSS modules`),d(` are supported by enabling the `),u(`i`,null,`module`),d(` property on a style element within your SFC. Use the `),u(`i`,null,`$style`),d(` keyword to apply classes to a PrimeVue component. It is recommend to enable `),u(`i`,null,`cssLayer`),d(` when using CSS modules so that the PrimeVue styles have low CSS specificity. `)],-1),u(`div`,O,[p(g,{class:n(e.$style.myinput),placeholder:`Search`},null,8,[`class`])]),p(_,{code:l.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),p(_,{code:l.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var A=g(D,[[`render`,k],[`__cssModules`,{$style:E}]]),j={data(){return{shades:[50,100,200,300,400,500,600,700,800,900,950],colors:[`emerald`,`green`,`lime`,`red`,`orange`,`amber`,`yellow`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`],code1:{basic:`
// With CSS
var(--p-blue-500)

// With JS
$dt('blue.500').value
`}}}},M={class:`card`},N={class:`p-0 m-0 list-none flex sm:flex-col gap-4 flex-wrap sm:flex-nowrap`},P={class:`font-medium capitalize block mb-2 text-center sm:text-left`},F={class:`flex gap-4 flex-auto flex-col sm:flex-row`},I={class:`text-sm text-surface-500 dark:text-surface-400 font-medium`};function L(n,s,m,h,g,_){let v=x,y=S;return o(),c(l,null,[p(v,r(f(n.$attrs)),{default:a(()=>[...s[0]||=[u(`p`,null,[d(`Color palette of a preset is defined by the `),u(`i`,null,`primitive`),d(` design token group. You can access colors using CSS variables or the `),u(`i`,null,`$dt`),d(` utility.`)],-1)]]),_:1},16),p(y,{code:g.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),u(`div`,M,[u(`ul`,N,[(o(!0),c(l,null,e(g.colors,(n,r)=>(o(),c(`li`,{key:r,class:`flex-auto`,style:{"min-width":`6rem`}},[u(`span`,P,t(n),1),u(`div`,F,[(o(!0),c(l,null,e(g.shades,(e,r)=>(o(),c(`div`,{key:e,class:`flex flex-col items-center gap-1 flex-1`},[u(`div`,{class:`rounded h-8 w-full`,style:i(`background-color: var(--p-${n}-${g.shades[r]})`)},null,4),u(`span`,I,t(g.shades[r]),1)]))),128))])]))),128))])])],64)}var R=g(j,[[`render`,L]]),z={data(){return{code1:{basic:`
import PrimeVue from '@wawjs/vue-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

const app = createApp(App);

app.use(PrimeVue, {
    // Default theme configuration
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.my-app-dark',
        }
    }
 });
`},code2:{basic:`
<Button label="Toggle Dark Mode" @click="toggleDarkMode()" />
`},code3:{basic:`
function toggleDarkMode() {
    document.documentElement.classList.toggle('my-app-dark');
}
`},code4:{basic:`
<html class="my-app-dark">
`},code5:{basic:`
theme: {
    preset: Aura,
    options: {
        darkModeSelector: false || 'none',
    }
}
`}}}};function B(e,t,n,i,c,l){let m=S,h=x;return o(),s(h,r(f(e.$attrs)),{default:a(()=>[t[0]||=u(`p`,null,[d(` PrimeVue uses the `),u(`i`,null,`system`),d(` as the default `),u(`i`,null,`darkModeSelector`),d(` in theme configuration. If you have a dark mode switch in your application, set the `),u(`i`,null,`darkModeSelector`),d(` to the selector you utilize such as `),u(`i`,null,`.my-app-dark`),d(` so that PrimeVue can fit in seamlessly with your color scheme. `)],-1),p(m,{code:c.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=u(`p`,null,[d(` Following is a very basic example implementation of a dark mode switch, you may extend it further by involving `),u(`i`,null,`prefers-color-scheme`),d(` to retrieve it from the system initially and use `),u(`i`,null,`localStorage`),d(` to make it stateful. See this `),u(`a`,{href:`https://dev.to/abbeyperini/dark-mode-toggle-and-prefers-color-scheme-4f3m`,target:`_blank`,rel:`noopener noreferrer`},`article`),d(` for more information. `)],-1),p(m,{code:c.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),p(m,{code:c.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[2]||=u(`p`,null,[d(`In case you prefer to use dark mode all the time, apply the `),u(`i`,null,`darkModeSelector`),d(` initially and never change it.`)],-1),p(m,{code:c.code4,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[3]||=u(`p`,null,[d(`It is also possible to disable dark mode completely using `),u(`i`,null,`false`),d(` or `),u(`i`,null,`none`),d(` as the value of the selector.`)],-1),p(m,{code:c.code5,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var V=g(z,[[`render`,B]]),H={};function U(e,t){let n=x;return o(),s(n,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` Aura, Material, Lara and Nora are the available built-in options, created to demonstrate the power of the design-agnostic theming. Aura is PrimeTek's own vision, Material follows Google Material Design v2, Lara is based on Bootstrap and Nora is inspired by enterprise applications. Visit the `),u(`a`,{href:`https://github.com/primefaces/primeuix/tree/main/packages/themes/src/presets`,target:`_blank`,rel:`noopener noreferrer`},`source code`),d(` to learn more about the structure of presets. You may use them out of the box with modifications or utilize them as reference in case you need to build your own presets from scratch. `)],-1)]]),_:1},16)}var W=g(H,[[`render`,U]]),G={};function K(e,t){let n=x;return o(),s(n,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` Following keys are reserved in the preset scheme and cannot be used as a token name; `),u(`i`,null,`primitive`),d(`, `),u(`i`,null,`semantic`),d(`, `),u(`i`,null,`components`),d(`, `),u(`i`,null,`directives`),d(`, `),u(`i`,null,`colorscheme`),d(`, `),u(`i`,null,`light`),d(`, `),u(`i`,null,`dark`),d(`, `),u(`i`,null,`common`),d(`, `),u(`i`,null,`root`),d(`, `),u(`i`,null,`states`),d(`, and `),u(`i`,null,`extend`),d(`. `)],-1)]]),_:1},16)}var q=g(G,[[`render`,K]]),J={data(){return{code:{basic:`
html {
    font-size: 14px;
}
`}}}};function Y(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` PrimeVue UI component use `),u(`i`,null,`rem`),d(` units, 1rem equals to the font size of the `),u(`i`,null,`html`),d(` element which is `),u(`i`,null,`16px`),d(` by default. Use the root font-size to adjust the size of the components globally. This website uses `),u(`i`,null,`14px`),d(` as the base so it may differ from your application if your base font size is different. `)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var X=g(J,[[`render`,Y]]),Z={data(){return{checked1:!0,checked2:!0,amberSwitch:{handle:{borderRadius:`4px`},colorScheme:{light:{root:{checkedBackground:`{amber.500}`,checkedHoverBackground:`{amber.600}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.50}`,checkedHoverBackground:`{amber.100}`}},dark:{root:{checkedBackground:`{amber.400}`,checkedHoverBackground:`{amber.300}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.900}`,checkedHoverBackground:`{amber.800}`}}}},code1:{basic:`
<template>
    <div>
        <ToggleSwitch v-model="checked1" />
        <ToggleSwitch v-model="checked2" :dt="amberSwitch" />
    </div>
</template>

<script setup>
import { ref } from 'vue';

const checked1 = ref(true);
const checked2 = ref(true);
const amberSwitch = ref({
    handle: {
        borderRadius: '4px'
    },
    colorScheme: {
        light: {
            root: {
                checkedBackground: '{amber.500}',
                checkedHoverBackground: '{amber.600}',
                borderRadius: '4px'
            },
            handle: {
                checkedBackground: '{amber.50}',
                checkedHoverBackground: '{amber.100}'
            }
        },
        dark: {
            root: {
                checkedBackground: '{amber.400}',
                checkedHoverBackground: '{amber.300}',
                borderRadius: '4px'
            },
            handle: {
                checkedBackground: '{amber.900}',
                checkedHoverBackground: '{amber.800}'
            }
        }
    }
});
<\/script>

`}}}},Q={class:`card flex justify-center gap-4`};function ne(e,t,n,i,s,m){let g=x,_=h,v=S;return o(),c(l,null,[p(g,r(f(e.$attrs)),{default:a(()=>[...t[2]||=[u(`p`,null,[d(`Design tokens can be scoped to a certain component using the `),u(`i`,null,`dt`),d(` property. In this example, first switch uses the global tokens whereas second one overrides the global with its own tokens.`)],-1),u(`p`,null,[d(`This approach is recommended over the `),u(`i`,null,`:deep()`),d(` as it offers a cleaner API while avoiding the hassle of CSS rule overrides.`)],-1)]]),_:1},16),u(`div`,Q,[p(_,{modelValue:s.checked1,"onUpdate:modelValue":t[0]||=e=>s.checked1=e},null,8,[`modelValue`]),p(_,{modelValue:s.checked2,"onUpdate:modelValue":t[1]||=e=>s.checked2=e,dt:s.amberSwitch},null,8,[`modelValue`,`dt`])]),p(v,{code:s.code1,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var re=g(Z,[[`render`,ne]]),ie={data(){return{code1:{basic:`
options: {
    prefix: 'my'
}
`},code2:{basic:`
options: {
    darkModeSelector: '.my-app-dark'
}
`},code3:{basic:`
options: {
    cssLayer: {
        name: '@wawjs/vue-prime',
        order: 'app-styles, primevue, another-css-library'
    }
}
`}}}};function ae(e,t,n,i,c,l){let m=S,h=x;return o(),s(h,r(f(e.$attrs)),{default:a(()=>[t[0]||=u(`p`,null,[d(`The `),u(`i`,null,`options`),d(` property defines the how the CSS would be generated from the design tokens of the preset.`)],-1),t[1]||=u(`h4`,null,`prefix`,-1),t[2]||=u(`p`,null,[d(`The prefix of the CSS variables, defaults to `),u(`i`,null,`p`),d(`. For instance, the `),u(`i`,null,`primary.color`),d(` design token would be `),u(`i`,null,`var(--p-primary-color)`),d(`.`)],-1),p(m,{code:c.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[3]||=u(`h4`,null,`darkModeSelector`,-1),t[4]||=u(`p`,null,[d(` The CSS rule to encapsulate the CSS variables of the dark mode, the default is the `),u(`i`,null,`system`),d(` to generate `),u(`i`,null,`@media (prefers-color-scheme: dark)`),d(`. If you need to make the dark mode toggleable based on the user selection define a class selector such as `),u(`i`,null,`.app-dark`),d(` and toggle this class at the document root. See the dark mode toggle section for an example. `)],-1),p(m,{code:c.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[5]||=u(`h4`,null,`cssLayer`,-1),t[6]||=u(`p`,null,[d(` Defines whether the styles should be defined inside a `),u(`a`,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,target:`_blank`,rel:`noopener noreferrer`},`CSS layer`),d(` by default or not. A CSS layer would be handy to declare a custom cascade layer for easier customization if necessary. The default is `),u(`i`,null,`false`),d(`. `)],-1),p(m,{code:c.code3,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var oe=g(ie,[[`render`,ae]]),se={data(){return{code:{basic:`
import PrimeVue from '@wawjs/vue-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

const app = createApp(App);

app.use(PrimeVue, {
    // Default theme configuration
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: 'system',
            cssLayer: false
        }
    }
 });
`}}}};function ce(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(`The `),u(`i`,null,`theme`),d(` property is used to customize the initial theme.`)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var le=g(se,[[`render`,ce]]),ue={data(){return{checked:!1,code:{basic:`
/* Order */
@layer reset, primevue;

/* Reset CSS */
@layer reset {
    button,
    input {
        /* CSS to Reset */
    }
}
`}}}};function de(e,t,n,i,c,l){let d=S,m=x;return o(),s(m,r(f(e.$attrs)),{default:a(()=>[t[0]||=u(`p`,null,` In case PrimeVue components have visual issues in your application, a Reset CSS may be the culprit. CSS layers would be an efficient solution that involves enabling the PrimeVue layer, wrapping the Reset CSS in another layer and defining the layer order. This way, your Reset CSS does not get in the way of PrimeVue components. `,-1),p(d,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var fe=g(ue,[[`render`,de]]),pe={};function me(e,t){let n=x;return o(),s(n,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` The `),u(`i`,null,`@layer`),d(` is a standard CSS feature to define cascade layers for a customizable order of precedence. If you need to become more familiar with layers, visit the documentation at `),u(`a`,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,class:`doc-link`},`MDN`),d(` to begin with. `)],-1),u(`p`,null,[d(` The `),u(`i`,null,`cssLayer`),d(` is disabled by default, when it is enabled at theme configuration, PrimeVue wraps the built-in style classes under the `),u(`i`,null,`primevue`),d(` cascade layer to make the library styles easy to override. CSS in your app without a layer has the highest CSS specificity, so you'll be able to override styles regardless of the location or how strong a class is written. `)],-1),u(`p`,null,`Layers also make it easier to use CSS Modules, view the CSS Modules guide for examples.`,-1)]]),_:1},16)}var he=g(pe,[[`render`,me]]),ge={data(){return{code:{basic:`
const MyPreset = definePreset(Aura, {
    components: {
        card: {
            colorScheme: {
                light: {
                    root: {
                        background: '{surface.0}',
                        color: '{surface.700}'
                    },
                    subtitle: {
                        color: '{surface.500}'
                    }
                },
                dark: {
                    root: {
                        background: '{surface.900}',
                        color: '{surface.0}'
                    },
                    subtitle: {
                        color: '{surface.400}'
                    }
                }
            }
        }
    }
});
`}}}};function _e(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` The design tokens of a specific component is defined at `),u(`i`,null,`components`),d(` layer. Overriding components tokens is not the recommended approach if you are building your own style, building your own preset should be preferred instead. This configuration is global and applies to all card components, in case you need to customize a particular component on a page locally, view the Scoped CSS section for an example. `)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ve=g(ge,[[`render`,_e]]),ye={data(){return{code:{basic:`
import PrimeVue from '@wawjs/vue-prime/config';
import { definePreset } from '@wawjs/css-prime-themes';
import Aura from '@wawjs/css-prime-themes/aura';

const MyPreset = definePreset(Aura, {
    //Your customizations, see the following sections for examples
});

app.use(PrimeVue, {
    theme: {
        preset: MyPreset
    }
 });
`}}}};function be(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(`The `),u(`i`,null,`definePreset`),d(` utility is used to customize an existing preset during the PrimeVue setup. The first parameter is the preset to customize and the second is the design tokens to override.`)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var xe=g(ye,[[`render`,be]]),Se={data(){return{code:{basic:`
const MyPreset = definePreset(Aura, {
    components: {
        // custom button tokens and additional style
        button: {
            extend: {
                accent: {
                    color: '#f59e0b',
                    inverseColor: '#ffffff'
                }
            }
        css: ({ dt }) => \`
.p-button-accent {
    background: \${dt('button.accent.color')};
    color: \${dt('button.accent.inverse.color')};
    transition-duration: \${dt('my.transition.fast')};
}
\`
        }
    },
    // common tokens and styles
    extend: {
        my: {
            transition: {
                slow: '0.75s'
                normal: '0.5s'
                fast: '0.25s'
            },
            imageDisplay: 'block' 
        }
    },
    css: ({ dt }) => \`
        /* Global CSS */
        img {
            display: \${dt('my.image.display')};
        }
    \`
});
`}}}};function Ce(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,` The theming system can be extended by adding custom design tokens and additional styles. This feature provides a high degree of customization, allowing you to adjust styles according to your needs, as you are not limited to the default tokens. `,-1),u(`p`,null,[d(`The example preset configuration adds a new `),u(`i`,null,`accent`),d(` button with custom `),u(`i`,null,`button.accent.color`),d(` and `),u(`i`,null,`button.accent.inverse.color`),d(` tokens. It is also possible to add tokens globally to share them within the components.`)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var we=g(Se,[[`render`,Ce]]),Te={data(){return{code:{basic:`
const MyPreset = definePreset(Aura, {
    semantic: {
        focusRing: {
            width: '2px',
            style: 'dashed',
            color: '{primary.color}',
            offset: '1px'
        }
    }
});
`}}}};function Ee(e,t,n,i,s,d){let m=x,h=S;return o(),c(l,null,[p(m,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,`Focus ring defines the outline width, style, color and offset. Let's use a thicker ring with the primary color for the outline.`,-1)]]),_:1},16),p(h,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var De=g(Te,[[`render`,Ee]]),Oe={};function ke(e,t){let n=x;return o(),s(n,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,`There is no design for fonts as UI components inherit their font settings from the application.`,-1)]]),_:1},16)}var Ae=g(Oe,[[`render`,ke]]),je={data(){return{code1:{basic:`
import PrimeVue from '@wawjs/vue-prime/config';
import { definePreset } from '@wawjs/css-prime-themes';
import Aura from '@wawjs/css-prime-themes/aura';

const MyPreset = definePreset(Aura, {
    semantic: {
        colorScheme: {
            light: {
                //...
            },
            dark: {
                //...
            }
        }
    }
});

app.use(PrimeVue, {
    theme: {
        preset: MyPreset
    }
 });
`},code2:{basic:`
/* Fails as Aura defines highlight tokens in colorScheme */
const MyPreset = definePreset(Aura, {
    semantic: {
        highlight: {
            background: '{primary.50}',
            color: '{primary.700}',
        }
    }
});
`},code3:{basic:`
/* Works because highlight tokens are defined under colorScheme */
const MyPreset = definePreset(Aura, {
    semantic: {
        colorScheme: {
            light: {
                semantic: {
                    highlight: {
                        background: '{primary.50}',
                        color: '{primary.700}',
                    }
                }
            },
            dark: {
                semantic: {
                    highlight: {
                        background: '{primary.200}',
                        color: '{primary.900}',
                    }
                }
            }
        }
    }
});
`}}}};function Me(e,t,n,i,c,l){let m=S,h=x;return o(),s(h,r(f(e.$attrs)),{default:a(()=>[t[0]||=u(`p`,null,[d(`A token can be defined per color scheme using `),u(`i`,null,`light`),d(` and `),u(`i`,null,`dark`),d(` properties of the `),u(`i`,null,`colorScheme`),d(` property. Each token can have specific values based on the current color scheme.`)],-1),p(m,{code:c.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=u(`div`,{class:`font-bold mb-4`},`Common Pitfall`,-1),t[2]||=u(`p`,null,[d(` When customizing an existing preset, your token overrides may be ignored if you don't properly account for color scheme variations. If the original preset defines a token using the `),u(`i`,null,`colorScheme`),d(` property, but your customization only provides a direct value, your override will be ignored because the `),u(`i`,null,`colorScheme`),d(` property takes precedence over direct values and the system will continue using the preset's scheme-specific values. When customizing tokens that are not defined with `),u(`i`,null,`colorScheme`),d(` in the original preset, your customizations will be applied successfully regardless of how you structure them; whether direct or under colorScheme. `)],-1),p(m,{code:c.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[3]||=u(`div`,{class:`font-bold mb-4`},`Best Practices`,-1),t[4]||=u(`ul`,{class:`leading-normal list-disc list-inside mb-4`},[u(`li`,null,[d(`Check how tokens are defined in the preset before customizing from the `),u(`a`,{href:`https://github.com/primefaces/primeuix/tree/main/packages/themes/src/presets`,target:`_blank`,rel:`noopener noreferrer`},`source`),d(`.`)]),u(`li`,null,`Always maintain the same structure (direct value or colorScheme) as the original preset.`),u(`li`,null,`Consider both light and dark mode values when overriding scheme-dependent tokens.`)],-1),p(m,{code:c.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[5]||=u(`p`,null,`This approach ensures your customizations will be applied correctly regardless of the user's selected color scheme.`,-1)]),_:1},16)}var Ne=g(je,[[`render`,Me]]),Pe={data(){return{code:{basic:`
const MyPreset = definePreset(Aura, {
    semantic: {
        colorScheme: {
            light: {
                formField: {
                    hoverBorderColor: '{primary.color}'
                }
            },
            dark: {
                formField: {
                    hoverBorderColor: '{primary.color}'
                }
            }
        }
    }
});
`}}}};function Fe(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` The design tokens of the form input components are derived from the `),u(`i`,null,`form.field`),d(` token group. This customization example changes border color to primary on hover. Any component that depends on this semantic token such as `),u(`i`,null,`dropdown.hover.border.color`),d(` and `),u(`i`,null,`textarea.hover.border.color`),d(` would receive the change. `)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ie=g(Pe,[[`render`,Fe]]),Le={data(){return{code:{basic:`
const Noir = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{zinc.50}',
            100: '{zinc.100}',
            200: '{zinc.200}',
            300: '{zinc.300}',
            400: '{zinc.400}',
            500: '{zinc.500}',
            600: '{zinc.600}',
            700: '{zinc.700}',
            800: '{zinc.800}',
            900: '{zinc.900}',
            950: '{zinc.950}'
        },
        colorScheme: {
            light: {
                primary: {
                    color: '{zinc.950}',
                    inverseColor: '#ffffff',
                    hoverColor: '{zinc.900}',
                    activeColor: '{zinc.800}'
                },
                highlight: {
                    background: '{zinc.950}',
                    focusBackground: '{zinc.700}',
                    color: '#ffffff',
                    focusColor: '#ffffff'
                }
            },
            dark: {
                primary: {
                    color: '{zinc.50}',
                    inverseColor: '{zinc.950}',
                    hoverColor: '{zinc.100}',
                    activeColor: '{zinc.200}'
                },
                highlight: {
                    background: 'rgba(250, 250, 250, .16)',
                    focusBackground: 'rgba(250, 250, 250, .24)',
                    color: 'rgba(255,255,255,.87)',
                    focusColor: 'rgba(255,255,255,.87)'
                }
            }
        }
    }
});
`}}}};function Re(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` The `),u(`i`,null,`noir`),d(` mode is the nickname of a variant that uses surface tones as the primary and requires and additional `),u(`i`,null,`colorScheme`),d(` configuration to implement. A sample preset configuration with black and white variants as the primary color; `)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ze=g(Le,[[`render`,Re]]),Be={data(){return{code:{basic:`
const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{indigo.50}',
            100: '{indigo.100}',
            200: '{indigo.200}',
            300: '{indigo.300}',
            400: '{indigo.400}',
            500: '{indigo.500}',
            600: '{indigo.600}',
            700: '{indigo.700}',
            800: '{indigo.800}',
            900: '{indigo.900}',
            950: '{indigo.950}'
        }
    }
});
`}}}};function Ve(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(`The `),u(`i`,null,`primary`),d(` defines the main color palette, default value maps to the `),u(`i`,null,`emerald`),d(` primitive token. Let's setup to use `),u(`i`,null,`indigo`),d(` instead.`)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var He=g(Be,[[`render`,Ve]]),Ue={data(){return{code:{basic:`
const MyPreset = definePreset(Aura, {
    semantic: {
        colorScheme: {
            light: {
                surface: {
                    0: '#ffffff',
                    50: '{zinc.50}',
                    100: '{zinc.100}',
                    200: '{zinc.200}',
                    300: '{zinc.300}',
                    400: '{zinc.400}',
                    500: '{zinc.500}',
                    600: '{zinc.600}',
                    700: '{zinc.700}',
                    800: '{zinc.800}',
                    900: '{zinc.900}',
                    950: '{zinc.950}'
                }
            },
            dark: {
                surface: {
                    0: '#ffffff',
                    50: '{slate.50}',
                    100: '{slate.100}',
                    200: '{slate.200}',
                    300: '{slate.300}',
                    400: '{slate.400}',
                    500: '{slate.500}',
                    600: '{slate.600}',
                    700: '{slate.700}',
                    800: '{slate.800}',
                    900: '{slate.900}',
                    950: '{slate.950}'
                }
            }
        }
    }
});
`}}}};function We(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(` The color scheme palette that varies between light and dark modes is specified with the surface tokens. Example below uses `),u(`i`,null,`zinc`),d(` for light mode and `),u(`i`,null,`slategray`),d(` for dark mode. With this setting, light mode, would have a grayscale tone and dark mode would include bluish tone. `)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ge=g(Ue,[[`render`,We]]),Ke={data(){return{code:{basic:`
import { $dt } from '@wawjs/css-prime-themes';

const duration = $dt('transition.duration');
/*
    duration: {
        name: '--transition-duration',
        variable: 'var(--p-transition-duration)',
        value: '0.2s'
    }
*/

const primaryColor = $dt('primary.color');
/*
    primaryColor: {
        name: '--primary-color',
        variable: 'var(--p-primary-color)',
        value: {
        light: {
            value: '#10b981',
            paths: {
                name: 'semantic.primary.color',
                binding: {
                    name: 'primitive.emerald.500'
                }
            }
        },
        dark: {
            value: '#34d399',
            paths: {
                name: 'semantic.primary.color',
                binding: {
                    name: 'primitive.emerald.400'
                }
            }
        }
    }
}
*/
`}}}};function qe(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(`The `),u(`i`,null,`$dt`),d(` function returns the information about a token like the full path and value. This would be useful if you need to access tokens programmatically.`)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Je=g(Ke,[[`render`,qe]]),Ye={data(){return{code:{basic:`
import { palette } from '@wawjs/css-prime-themes';

// custom color
const values1 = palette('#10b981');

// copy an existing token set
const primaryColor = palette('{blue}');
`}}}};function Xe(e,t,n,i,s,d){let m=x,h=S;return o(),c(l,null,[p(m,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,`Returns shades and tints of a given color from 50 to 950 as an object.`,-1)]]),_:1},16),p(h,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ze=g(Ye,[[`render`,Xe]]),Qe={data(){return{code:{basic:`
import { updatePreset } from '@wawjs/css-prime-themes';

const changePrimaryColor() {
    updatePreset({
        semantic: {
            primary: {
                50: '{indigo.50}',
                100: '{indigo.100}',
                200: '{indigo.200}',
                300: '{indigo.300}',
                400: '{indigo.400}',
                500: '{indigo.500}',
                600: '{indigo.600}',
                700: '{indigo.700}',
                800: '{indigo.800}',
                900: '{indigo.900}',
                950: '{indigo.950}'
            }
        }
    })
}
`}}}};function $e(e,t,n,i,s,d){let m=x,h=S;return o(),c(l,null,[p(m,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,`Merges the provided tokens to the current preset, an example would be changing the primary color palette dynamically.`,-1)]]),_:1},16),p(h,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var et=g(Qe,[[`render`,$e]]),tt={data(){return{code:{basic:`
import { updatePrimaryPalette } from '@wawjs/css-prime-themes';

const changePrimaryColor() {
    updatePrimaryPalette({
        50: '{indigo.50}',
        100: '{indigo.100}',
        200: '{indigo.200}',
        300: '{indigo.300}',
        400: '{indigo.400}',
        500: '{indigo.500}',
        600: '{indigo.600}',
        700: '{indigo.700}',
        800: '{indigo.800}',
        900: '{indigo.900}',
        950: '{indigo.950}'
    });
}
`}}}};function $(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(`Updates the primary colors, this is a shorthand to do the same update using `),u(`i`,null,`updatePreset`),d(`.`)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var nt=g(tt,[[`render`,$]]),rt={data(){return{code:{basic:`
import { updateSurfacePalette } from '@wawjs/css-prime-themes';

const changeSurfaces() {
    //changes surfaces both in light and dark mode
    updateSurfacePalette({
        50: '{zinc.50}',
        // ...
        950: '{zinc.950}'
    });
}

const changeLightSurfaces() {
    //changes surfaces only in light
    updateSurfacePalette({
        light: {
            50: '{zinc.50}',
            // ...
            950: '{zinc.950}'
        }
    });
}

const changeDarkSurfaces() {
    //changes surfaces only in dark mode
    updateSurfacePalette({
        dark: {
            50: '{zinc.50}',
            // ...
            950: '{zinc.950}'
        }
    });
}
`}}}};function it(e,t,n,i,s,m){let h=x,g=S;return o(),c(l,null,[p(h,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,[d(`Updates the surface colors, this is a shorthand to do the same update using `),u(`i`,null,`updatePreset`),d(`.`)],-1)]]),_:1},16),p(g,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var at=g(rt,[[`render`,it]]),ot={data(){return{code:{basic:`
import { usePreset } from '@wawjs/css-prime-themes';

const onButtonClick() {
    usePreset(MyPreset);
}
`}}}};function st(e,t,n,i,s,d){let m=x,h=S;return o(),c(l,null,[p(m,r(f(e.$attrs)),{default:a(()=>[...t[0]||=[u(`p`,null,`Replaces the current presets entirely, common use case is changing the preset dynamically at runtime.`,-1)]]),_:1},16),p(h,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ct=g(ot,[[`render`,st]]),lt={components:{DocCopyMarkdown:b},data(){return{docs:[{id:`architecture`,label:`Architecture`,component:T},{id:`configuration`,label:`Configuration API`,children:[{id:`theme`,label:`Theme`,component:le},{id:`options`,label:`Options`,component:oe}]},{id:`presets`,label:`Presets`,component:W},{id:`reserved`,label:`Reserved Keys`,component:q},{id:`colors`,label:`Colors`,component:R},{id:`darkmode`,label:`Dark Mode`,component:V},{id:`customization`,label:`Customization`,children:[{id:`definepreset`,label:`definePreset`,component:xe},{id:`colorscheme`,label:`Color Scheme`,component:Ne},{id:`primary`,label:`Primary`,component:He},{id:`surface`,label:`Surface`,component:Ge},{id:`noir`,label:`Noir`,component:ze},{id:`font`,label:`Font`,component:Ae},{id:`forms`,label:`Forms`,component:Ie},{id:`focusring`,label:`Focus Ring`,component:De},{id:`component`,label:`Component`,component:ve},{id:`extend`,label:`Extend`,component:we}]},{id:`scopedtokens`,label:`Scoped Tokens`,component:re},{id:`utils`,label:`Utils`,children:[{id:`usepreset`,label:`usePreset`,component:ct},{id:`updatepreset`,label:`updatePreset`,component:et},{id:`updateprimarypalette`,label:`updatePrimaryPalette`,component:nt},{id:`updatesurfacepalette`,label:`updateSurfacePalette`,component:at},{id:`dt`,label:`$dt`,component:Je},{id:`Palette`,label:`palette`,component:Ze}]},{id:`csslayer`,label:`CSS Layer`,description:`The PrimeVue CSS layer only applies to styled mode when layering is enabled explicitly at theme configuration, in unstyled mode the built-in CSS classes are not included and as a result no layer is necessary.`,children:[{id:`specificity`,label:`Specificity`,component:he},{id:`reset`,label:`Reset`,component:fe}]},{id:`cssmodules`,label:`CSS Modules`,component:A},{id:`scale`,label:`Scale`,component:X}]}}},ut={class:`doc`},dt={class:`doc-main`},ft={class:`doc-intro`},pt={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function mt(e,t,n,r,i,s){let l=v,f=_,m=y,h=b,g=ee,x=te;return o(),c(`div`,null,[p(m,null,{default:a(()=>[p(l,null,{default:a(()=>[...t[0]||=[d(`Styled Mode - PrimeVue`,-1)]]),_:1}),p(f,{name:`description`,content:`Choose from a variety of pre-styled themes or develop your own.`})]),_:1}),u(`div`,ut,[u(`div`,dt,[u(`div`,ft,[u(`div`,pt,[t[1]||=u(`div`,{class:`flex-1`},[u(`h1`,null,`Styled Mode`),u(`p`,null,`Choose from a variety of pre-styled themes or develop your own.`)],-1),p(h,{docType:`page`,class:`flex-shrink-0`})])]),p(g,{docs:i.docs},null,8,[`docs`])]),p(x,{docs:i.docs},null,8,[`docs`])])])}var ht=g(lt,[[`render`,mt]]);export{ht as default};