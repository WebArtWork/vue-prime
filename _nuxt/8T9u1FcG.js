//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Ar as t,Gn as n,Hn as r,Jn as i,Mr as a,Nr as o,Qn as s,Rn as c,Un as l,Yn as u,_ as d,dr as f,jr as p,lr as m,yr as h}from"#entry";import{n as g,r as _,t as ee}from"./B8afjFUy.js";import{t as te}from"./CedwN2Mo.js";import{t as v}from"./DOkw7HVA.js";import{t as y}from"./Bbl6VKL8.js";import{n as b,r as x,t as S}from"./ES4xfkVw.js";var C={};function w(e,t){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` PrimeVue is a design agnostic library so unlike some other UI libraries it does not enforce a certain styling such as material design. Styling is decoupled from the components using the themes instead. A theme consists of two parts; `),r(`i`,null,`base`),i(` and `),r(`i`,null,`preset`),i(`. The base is the style rules with CSS variables as placeholders whereas the preset is a set of design tokens to feed a base by mapping the tokens to CSS variables. A base may be configured with different presets, currently Aura, Material, Lara and Nora are the available built-in options. `)],-1),r(`img`,{alt:`Architecture`,src:`https://primefaces.org/cdn/primevue/images/primevue-v4-styled-architecture.png`,class:`w-full mb-4`},null,-1),r(`p`,null,[i(`The core of the styled mode architecture is based on a concept named `),r(`i`,null,`design token`),i(`, a preset defines the token configuration in 3 tiers; `),r(`i`,null,`primitive`),i(`, `),r(`i`,null,`semantic`),i(` and `),r(`i`,null,`component`),i(`.`)],-1),r(`h3`,null,`Primitive Tokens`,-1),r(`p`,null,[i(` Primitive tokens have no context, a color palette is a good example for a primitive token such as `),r(`i`,null,`blue-50`),i(` to `),r(`i`,null,`blue-900`),i(`. A token named `),r(`i`,null,`blue-500`),i(` may be used as the primary color, the background of a message however on its own, the name of the token does not indicate context. Usually they are utilized by the semantic tokens. `)],-1),r(`h3`,null,`Semantic Tokens`,-1),r(`p`,null,[i(` Semantic tokens define content and their names indicate where they are utilized, a well known example of a semantic token is the `),r(`i`,null,`primary.color`),i(`. Semantic tokens map to primitive tokens or other semantic tokens. The `),r(`i`,null,`colorScheme`),i(` token group is a special variable to define tokens based on the color scheme active in the application, this allows defining different tokens based on the color scheme like dark mode. `)],-1),r(`h3`,null,`Component Tokens`,-1),r(`p`,null,[i(` Component tokens are isolated tokens per component such as `),r(`i`,null,`inputtext.background`),i(` or `),r(`i`,null,`button.color`),i(` that map to the semantic tokens. As an example, `),r(`i`,null,`button.background`),i(` component token maps to the `),r(`i`,null,`primary.color`),i(` semantic token which maps to the `),r(`i`,null,`green.500`),i(` primitive token. `)],-1),r(`h3`,null,`Best Practices`,-1),r(`p`,null,` Use primitive tokens when defining the core color palette and semantic tokens to specify the common design elements such as focus ring, primary colors and surfaces. Components tokens should only be used when customizing a specific component. By defining your own design tokens as a custom preset, you'll be able to define your own style without touching CSS. Overriding the PrimeVue components using style classes is not a best practice and should be the last resort, design tokens are the suggested approach. `,-1),r(`h3`,null,`Video Tutorial`,-1),r(`p`,null,[i(`Watch the `),r(`b`,null,`PrimeVue Theming Demystified`),i(` series to learn more about the architecture with examples.`)],-1),r(`div`,{class:`video-container`},[r(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/videoseries?si=nlVVyxrwgiJCL9U7&list=PLC9bp-OHi-Wm2LqlXk1i-haW-1kESMIqh`,frameborder:`0`,allowfullscreen:``})],-1)]]),_:1},16)}var T=d(C,[[`render`,w]]),E={myinput:`_myinput_1f48w_2`},D={data(){return{code1:{basic:`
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
`}}}},O={class:`card flex justify-center`};function k(e,n,a,o,c,d){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[n[0]||=r(`p`,null,[r(`a`,{href:`https://github.com/css-modules/css-modules`},`CSS modules`),i(` are supported by enabling the `),r(`i`,null,`module`),i(` property on a style element within your SFC. Use the `),r(`i`,null,`$style`),i(` keyword to apply classes to a PrimeVue component. It is recommend to enable `),r(`i`,null,`cssLayer`),i(` when using CSS modules so that the PrimeVue styles have low CSS specificity. `)],-1),r(`div`,O,[u(te,{class:t(e.$style.myinput),placeholder:`Search`},null,8,[`class`])]),u(v,{code:c.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),u(v,{code:c.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var A=d(D,[[`render`,k],[`__cssModules`,{$style:E}]]),j={data(){return{shades:[50,100,200,300,400,500,600,700,800,900,950],colors:[`emerald`,`green`,`lime`,`red`,`orange`,`amber`,`yellow`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`],code1:{basic:`
// With CSS
var(--p-blue-500)

// With JS
$dt('blue.500').value
`}}}},M={class:`card`},N={class:`p-0 m-0 list-none flex sm:flex-col gap-4 flex-wrap sm:flex-nowrap`},P={class:`font-medium capitalize block mb-2 text-center sm:text-left`},F={class:`flex gap-4 flex-auto flex-col sm:flex-row`},I={class:`text-sm text-surface-500 dark:text-surface-400 font-medium`};function L(e,t,l,d,g,ee){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(`Color palette of a preset is defined by the `),r(`i`,null,`primitive`),i(` design token group. You can access colors using CSS variables or the `),r(`i`,null,`$dt`),i(` utility.`)],-1)]]),_:1},16),u(v,{code:g.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),r(`div`,M,[r(`ul`,N,[(m(!0),n(c,null,f(g.colors,(e,t)=>(m(),n(`li`,{key:t,class:`flex-auto`,style:{"min-width":`6rem`}},[r(`span`,P,o(e),1),r(`div`,F,[(m(!0),n(c,null,f(g.shades,(t,i)=>(m(),n(`div`,{key:t,class:`flex flex-col items-center gap-1 flex-1`},[r(`div`,{class:`rounded h-8 w-full`,style:a(`background-color: var(--p-${e}-${g.shades[i]})`)},null,4),r(`span`,I,o(g.shades[i]),1)]))),128))])]))),128))])])],64)}var R=d(j,[[`render`,L]]),z={data(){return{code1:{basic:`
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
`}}}};function B(e,t,n,a,o,c){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[t[0]||=r(`p`,null,[i(` PrimeVue uses the `),r(`i`,null,`system`),i(` as the default `),r(`i`,null,`darkModeSelector`),i(` in theme configuration. If you have a dark mode switch in your application, set the `),r(`i`,null,`darkModeSelector`),i(` to the selector you utilize such as `),r(`i`,null,`.my-app-dark`),i(` so that PrimeVue can fit in seamlessly with your color scheme. `)],-1),u(v,{code:o.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=r(`p`,null,[i(` Following is a very basic example implementation of a dark mode switch, you may extend it further by involving `),r(`i`,null,`prefers-color-scheme`),i(` to retrieve it from the system initially and use `),r(`i`,null,`localStorage`),i(` to make it stateful. See this `),r(`a`,{href:`https://dev.to/abbeyperini/dark-mode-toggle-and-prefers-color-scheme-4f3m`,target:`_blank`,rel:`noopener noreferrer`},`article`),i(` for more information. `)],-1),u(v,{code:o.code2,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),u(v,{code:o.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[2]||=r(`p`,null,[i(`In case you prefer to use dark mode all the time, apply the `),r(`i`,null,`darkModeSelector`),i(` initially and never change it.`)],-1),u(v,{code:o.code4,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[3]||=r(`p`,null,[i(`It is also possible to disable dark mode completely using `),r(`i`,null,`false`),i(` or `),r(`i`,null,`none`),i(` as the value of the selector.`)],-1),u(v,{code:o.code5,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var V=d(z,[[`render`,B]]),H={};function U(e,t){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` Aura, Material, Lara and Nora are the available built-in options, created to demonstrate the power of the design-agnostic theming. Aura is PrimeTek's own vision, Material follows Google Material Design v2, Lara is based on Bootstrap and Nora is inspired by enterprise applications. Visit the `),r(`a`,{href:`https://github.com/primefaces/primeuix/tree/main/packages/themes/src/presets`,target:`_blank`,rel:`noopener noreferrer`},`source code`),i(` to learn more about the structure of presets. You may use them out of the box with modifications or utilize them as reference in case you need to build your own presets from scratch. `)],-1)]]),_:1},16)}var W=d(H,[[`render`,U]]),G={};function K(e,t){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` Following keys are reserved in the preset scheme and cannot be used as a token name; `),r(`i`,null,`primitive`),i(`, `),r(`i`,null,`semantic`),i(`, `),r(`i`,null,`components`),i(`, `),r(`i`,null,`directives`),i(`, `),r(`i`,null,`colorscheme`),i(`, `),r(`i`,null,`light`),i(`, `),r(`i`,null,`dark`),i(`, `),r(`i`,null,`common`),i(`, `),r(`i`,null,`root`),i(`, `),r(`i`,null,`states`),i(`, and `),r(`i`,null,`extend`),i(`. `)],-1)]]),_:1},16)}var q=d(G,[[`render`,K]]),J={data(){return{code:{basic:`
html {
    font-size: 14px;
}
`}}}};function Y(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` PrimeVue UI component use `),r(`i`,null,`rem`),i(` units, 1rem equals to the font size of the `),r(`i`,null,`html`),i(` element which is `),r(`i`,null,`16px`),i(` by default. Use the root font-size to adjust the size of the components globally. This website uses `),r(`i`,null,`14px`),i(` as the base so it may differ from your application if your base font size is different. `)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var X=d(J,[[`render`,Y]]),Z={data(){return{checked1:!0,checked2:!0,amberSwitch:{handle:{borderRadius:`4px`},colorScheme:{light:{root:{checkedBackground:`{amber.500}`,checkedHoverBackground:`{amber.600}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.50}`,checkedHoverBackground:`{amber.100}`}},dark:{root:{checkedBackground:`{amber.400}`,checkedHoverBackground:`{amber.300}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.900}`,checkedHoverBackground:`{amber.800}`}}}},code1:{basic:`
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

`}}}},Q={class:`card flex justify-center gap-4`};function ne(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[2]||=[r(`p`,null,[i(`Design tokens can be scoped to a certain component using the `),r(`i`,null,`dt`),i(` property. In this example, first switch uses the global tokens whereas second one overrides the global with its own tokens.`)],-1),r(`p`,null,[i(`This approach is recommended over the `),r(`i`,null,`:deep()`),i(` as it offers a cleaner API while avoiding the hassle of CSS rule overrides.`)],-1)]]),_:1},16),r(`div`,Q,[u(y,{modelValue:l.checked1,"onUpdate:modelValue":t[0]||=e=>l.checked1=e},null,8,[`modelValue`]),u(y,{modelValue:l.checked2,"onUpdate:modelValue":t[1]||=e=>l.checked2=e,dt:l.amberSwitch},null,8,[`modelValue`,`dt`])]),u(v,{code:l.code1,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var re=d(Z,[[`render`,ne]]),ie={data(){return{code1:{basic:`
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
`}}}};function ae(e,t,n,a,o,c){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[t[0]||=r(`p`,null,[i(`The `),r(`i`,null,`options`),i(` property defines the how the CSS would be generated from the design tokens of the preset.`)],-1),t[1]||=r(`h4`,null,`prefix`,-1),t[2]||=r(`p`,null,[i(`The prefix of the CSS variables, defaults to `),r(`i`,null,`p`),i(`. For instance, the `),r(`i`,null,`primary.color`),i(` design token would be `),r(`i`,null,`var(--p-primary-color)`),i(`.`)],-1),u(v,{code:o.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[3]||=r(`h4`,null,`darkModeSelector`,-1),t[4]||=r(`p`,null,[i(` The CSS rule to encapsulate the CSS variables of the dark mode, the default is the `),r(`i`,null,`system`),i(` to generate `),r(`i`,null,`@media (prefers-color-scheme: dark)`),i(`. If you need to make the dark mode toggleable based on the user selection define a class selector such as `),r(`i`,null,`.app-dark`),i(` and toggle this class at the document root. See the dark mode toggle section for an example. `)],-1),u(v,{code:o.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[5]||=r(`h4`,null,`cssLayer`,-1),t[6]||=r(`p`,null,[i(` Defines whether the styles should be defined inside a `),r(`a`,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,target:`_blank`,rel:`noopener noreferrer`},`CSS layer`),i(` by default or not. A CSS layer would be handy to declare a custom cascade layer for easier customization if necessary. The default is `),r(`i`,null,`false`),i(`. `)],-1),u(v,{code:o.code3,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var oe=d(ie,[[`render`,ae]]),se={data(){return{code:{basic:`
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
`}}}};function ce(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(`The `),r(`i`,null,`theme`),i(` property is used to customize the initial theme.`)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var le=d(se,[[`render`,ce]]),ue={data(){return{checked:!1,code:{basic:`
/* Order */
@layer reset, primevue;

/* Reset CSS */
@layer reset {
    button,
    input {
        /* CSS to Reset */
    }
}
`}}}};function de(e,t,n,i,a,o){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[t[0]||=r(`p`,null,` In case PrimeVue components have visual issues in your application, a Reset CSS may be the culprit. CSS layers would be an efficient solution that involves enabling the PrimeVue layer, wrapping the Reset CSS in another layer and defining the layer order. This way, your Reset CSS does not get in the way of PrimeVue components. `,-1),u(v,{code:a.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var fe=d(ue,[[`render`,de]]),pe={};function me(e,t){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` The `),r(`i`,null,`@layer`),i(` is a standard CSS feature to define cascade layers for a customizable order of precedence. If you need to become more familiar with layers, visit the documentation at `),r(`a`,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,class:`doc-link`},`MDN`),i(` to begin with. `)],-1),r(`p`,null,[i(` The `),r(`i`,null,`cssLayer`),i(` is disabled by default, when it is enabled at theme configuration, PrimeVue wraps the built-in style classes under the `),r(`i`,null,`primevue`),i(` cascade layer to make the library styles easy to override. CSS in your app without a layer has the highest CSS specificity, so you'll be able to override styles regardless of the location or how strong a class is written. `)],-1),r(`p`,null,`Layers also make it easier to use CSS Modules, view the CSS Modules guide for examples.`,-1)]]),_:1},16)}var he=d(pe,[[`render`,me]]),ge={data(){return{code:{basic:`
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
`}}}};function _e(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` The design tokens of a specific component is defined at `),r(`i`,null,`components`),i(` layer. Overriding components tokens is not the recommended approach if you are building your own style, building your own preset should be preferred instead. This configuration is global and applies to all card components, in case you need to customize a particular component on a page locally, view the Scoped CSS section for an example. `)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ve=d(ge,[[`render`,_e]]),ye={data(){return{code:{basic:`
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
`}}}};function be(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(`The `),r(`i`,null,`definePreset`),i(` utility is used to customize an existing preset during the PrimeVue setup. The first parameter is the preset to customize and the second is the design tokens to override.`)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var xe=d(ye,[[`render`,be]]),Se={data(){return{code:{basic:`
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
`}}}};function Ce(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,` The theming system can be extended by adding custom design tokens and additional styles. This feature provides a high degree of customization, allowing you to adjust styles according to your needs, as you are not limited to the default tokens. `,-1),r(`p`,null,[i(`The example preset configuration adds a new `),r(`i`,null,`accent`),i(` button with custom `),r(`i`,null,`button.accent.color`),i(` and `),r(`i`,null,`button.accent.inverse.color`),i(` tokens. It is also possible to add tokens globally to share them within the components.`)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var we=d(Se,[[`render`,Ce]]),Te={data(){return{code:{basic:`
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
`}}}};function Ee(e,t,i,a,o,l){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,`Focus ring defines the outline width, style, color and offset. Let's use a thicker ring with the primary color for the outline.`,-1)]]),_:1},16),u(v,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var De=d(Te,[[`render`,Ee]]),Oe={};function ke(e,t){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,`There is no design for fonts as UI components inherit their font settings from the application.`,-1)]]),_:1},16)}var Ae=d(Oe,[[`render`,ke]]),je={data(){return{code1:{basic:`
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
`}}}};function Me(e,t,n,a,o,c){return m(),l(_,p(s(e.$attrs)),{default:h(()=>[t[0]||=r(`p`,null,[i(`A token can be defined per color scheme using `),r(`i`,null,`light`),i(` and `),r(`i`,null,`dark`),i(` properties of the `),r(`i`,null,`colorScheme`),i(` property. Each token can have specific values based on the current color scheme.`)],-1),u(v,{code:o.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=r(`div`,{class:`font-bold mb-4`},`Common Pitfall`,-1),t[2]||=r(`p`,null,[i(` When customizing an existing preset, your token overrides may be ignored if you don't properly account for color scheme variations. If the original preset defines a token using the `),r(`i`,null,`colorScheme`),i(` property, but your customization only provides a direct value, your override will be ignored because the `),r(`i`,null,`colorScheme`),i(` property takes precedence over direct values and the system will continue using the preset's scheme-specific values. When customizing tokens that are not defined with `),r(`i`,null,`colorScheme`),i(` in the original preset, your customizations will be applied successfully regardless of how you structure them; whether direct or under colorScheme. `)],-1),u(v,{code:o.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[3]||=r(`div`,{class:`font-bold mb-4`},`Best Practices`,-1),t[4]||=r(`ul`,{class:`leading-normal list-disc list-inside mb-4`},[r(`li`,null,[i(`Check how tokens are defined in the preset before customizing from the `),r(`a`,{href:`https://github.com/primefaces/primeuix/tree/main/packages/themes/src/presets`,target:`_blank`,rel:`noopener noreferrer`},`source`),i(`.`)]),r(`li`,null,`Always maintain the same structure (direct value or colorScheme) as the original preset.`),r(`li`,null,`Consider both light and dark mode values when overriding scheme-dependent tokens.`)],-1),u(v,{code:o.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[5]||=r(`p`,null,`This approach ensures your customizations will be applied correctly regardless of the user's selected color scheme.`,-1)]),_:1},16)}var Ne=d(je,[[`render`,Me]]),Pe={data(){return{code:{basic:`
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
`}}}};function Fe(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` The design tokens of the form input components are derived from the `),r(`i`,null,`form.field`),i(` token group. This customization example changes border color to primary on hover. Any component that depends on this semantic token such as `),r(`i`,null,`dropdown.hover.border.color`),i(` and `),r(`i`,null,`textarea.hover.border.color`),i(` would receive the change. `)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ie=d(Pe,[[`render`,Fe]]),Le={data(){return{code:{basic:`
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
`}}}};function Re(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` The `),r(`i`,null,`noir`),i(` mode is the nickname of a variant that uses surface tones as the primary and requires and additional `),r(`i`,null,`colorScheme`),i(` configuration to implement. A sample preset configuration with black and white variants as the primary color; `)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ze=d(Le,[[`render`,Re]]),Be={data(){return{code:{basic:`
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
`}}}};function Ve(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(`The `),r(`i`,null,`primary`),i(` defines the main color palette, default value maps to the `),r(`i`,null,`emerald`),i(` primitive token. Let's setup to use `),r(`i`,null,`indigo`),i(` instead.`)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var He=d(Be,[[`render`,Ve]]),Ue={data(){return{code:{basic:`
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
`}}}};function We(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(` The color scheme palette that varies between light and dark modes is specified with the surface tokens. Example below uses `),r(`i`,null,`zinc`),i(` for light mode and `),r(`i`,null,`slategray`),i(` for dark mode. With this setting, light mode, would have a grayscale tone and dark mode would include bluish tone. `)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ge=d(Ue,[[`render`,We]]),Ke={data(){return{code:{basic:`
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
`}}}};function qe(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(`The `),r(`i`,null,`$dt`),i(` function returns the information about a token like the full path and value. This would be useful if you need to access tokens programmatically.`)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Je=d(Ke,[[`render`,qe]]),Ye={data(){return{code:{basic:`
import { palette } from '@wawjs/css-prime-themes';

// custom color
const values1 = palette('#10b981');

// copy an existing token set
const primaryColor = palette('{blue}');
`}}}};function Xe(e,t,i,a,o,l){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,`Returns shades and tints of a given color from 50 to 950 as an object.`,-1)]]),_:1},16),u(v,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var Ze=d(Ye,[[`render`,Xe]]),Qe={data(){return{code:{basic:`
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
`}}}};function $e(e,t,i,a,o,l){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,`Merges the provided tokens to the current preset, an example would be changing the primary color palette dynamically.`,-1)]]),_:1},16),u(v,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var et=d(Qe,[[`render`,$e]]),tt={data(){return{code:{basic:`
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
`}}}};function $(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(`Updates the primary colors, this is a shorthand to do the same update using `),r(`i`,null,`updatePreset`),i(`.`)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var nt=d(tt,[[`render`,$]]),rt={data(){return{code:{basic:`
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
`}}}};function it(e,t,a,o,l,d){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,[i(`Updates the surface colors, this is a shorthand to do the same update using `),r(`i`,null,`updatePreset`),i(`.`)],-1)]]),_:1},16),u(v,{code:l.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var at=d(rt,[[`render`,it]]),ot={data(){return{code:{basic:`
import { usePreset } from '@wawjs/css-prime-themes';

const onButtonClick() {
    usePreset(MyPreset);
}
`}}}};function st(e,t,i,a,o,l){return m(),n(c,null,[u(_,p(s(e.$attrs)),{default:h(()=>[...t[0]||=[r(`p`,null,`Replaces the current presets entirely, common use case is changing the preset dynamically at runtime.`,-1)]]),_:1},16),u(v,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ct=d(ot,[[`render`,st]]),lt={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`architecture`,label:`Architecture`,component:T},{id:`configuration`,label:`Configuration API`,children:[{id:`theme`,label:`Theme`,component:le},{id:`options`,label:`Options`,component:oe}]},{id:`presets`,label:`Presets`,component:W},{id:`reserved`,label:`Reserved Keys`,component:q},{id:`colors`,label:`Colors`,component:R},{id:`darkmode`,label:`Dark Mode`,component:V},{id:`customization`,label:`Customization`,children:[{id:`definepreset`,label:`definePreset`,component:xe},{id:`colorscheme`,label:`Color Scheme`,component:Ne},{id:`primary`,label:`Primary`,component:He},{id:`surface`,label:`Surface`,component:Ge},{id:`noir`,label:`Noir`,component:ze},{id:`font`,label:`Font`,component:Ae},{id:`forms`,label:`Forms`,component:Ie},{id:`focusring`,label:`Focus Ring`,component:De},{id:`component`,label:`Component`,component:ve},{id:`extend`,label:`Extend`,component:we}]},{id:`scopedtokens`,label:`Scoped Tokens`,component:re},{id:`utils`,label:`Utils`,children:[{id:`usepreset`,label:`usePreset`,component:ct},{id:`updatepreset`,label:`updatePreset`,component:et},{id:`updateprimarypalette`,label:`updatePrimaryPalette`,component:nt},{id:`updatesurfacepalette`,label:`updateSurfacePalette`,component:at},{id:`dt`,label:`$dt`,component:Je},{id:`Palette`,label:`palette`,component:Ze}]},{id:`csslayer`,label:`CSS Layer`,description:`The PrimeVue CSS layer only applies to styled mode when layering is enabled explicitly at theme configuration, in unstyled mode the built-in CSS classes are not included and as a result no layer is necessary.`,children:[{id:`specificity`,label:`Specificity`,component:he},{id:`reset`,label:`Reset`,component:fe}]},{id:`cssmodules`,label:`CSS Modules`,component:A},{id:`scale`,label:`Scale`,component:X}]}}},ut={class:`doc`},dt={class:`doc-main`},ft={class:`doc-intro`},pt={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function mt(t,a,o,s,c,l){return m(),n(`div`,null,[u(S,null,{default:h(()=>[u(x,null,{default:h(()=>[...a[0]||=[i(`Styled Mode - PrimeVue`,-1)]]),_:1}),u(b,{name:`description`,content:`Choose from a variety of pre-styled themes or develop your own.`})]),_:1}),r(`div`,ut,[r(`div`,dt,[r(`div`,ft,[r(`div`,pt,[a[1]||=r(`div`,{class:`flex-1`},[r(`h1`,null,`Styled Mode`),r(`p`,null,`Choose from a variety of pre-styled themes or develop your own.`)],-1),u(e,{docType:`page`,class:`flex-shrink-0`})])]),u(g,{docs:c.docs},null,8,[`docs`])]),u(ee,{docs:c.docs},null,8,[`docs`])])])}var ht=d(lt,[[`render`,mt]]);export{ht as default};