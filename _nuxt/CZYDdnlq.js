//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,h as l,hn as u,jr as d,lr as f,pn as p,t as ee,yr as m}from"#entry";import{n as h,r as g,t as _}from"./B8afjFUy.js";import{t as v}from"./DOkw7HVA.js";import{n as y,r as b,t as x}from"./ES4xfkVw.js";var S={data(){return{code1:{basic:`
primevue: {
    autoImport: true|false
}
`},code2:{basic:`
primevue: {
    autoImport: true|false,
    components: {
        prefix: 'org'
    },
    directives: {
        prefix: 'org'
    }
}
`}}}};function C(e,t,a,c,l,ee){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[n(`p`,null,[t[1]||=r(` The `,-1),u(p,{to:`/autoimport`},{default:m(()=>[...t[0]||=[r(`auto import`,-1)]]),_:1}),t[2]||=r(` feature registers components automatically with tree shaking support. Defaults to `,-1),t[3]||=n(`i`,null,`true`,-1),t[4]||=r(`, when disabled use include/exclude options of `,-1),t[5]||=n(`i`,null,`components`,-1),t[6]||=r(` and `,-1),t[7]||=n(`i`,null,`directives`,-1),t[8]||=r(` for manual registration. `,-1)]),s(v,{code:l.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[9]||=n(`p`,null,[r(`Use the `),n(`i`,null,`prefix`),r(` in `),n(`i`,null,`components`),r(` and `),n(`i`,null,`directives`),r(` to add a prefix for registration.`)],-1),s(v,{code:l.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var w=c(S,[[`render`,C]]),T={data(){return{code:{basic:`
# Using npm
npm install primevue @wawjs/css-prime-themes
npm install --save-dev @wawjs/vue-prime-nuxt-module

# Using yarn
yarn add primevue @wawjs/css-prime-themes
yarn add --dev @wawjs/vue-prime-nuxt-module

# Using pnpm
pnpm add primevue @wawjs/css-prime-themes
pnpm add -D @wawjs/vue-prime-nuxt-module
`}}}};function E(e,o,c,l,u,p){return f(),t(a,null,[s(g,d(i(e.$attrs)),{default:m(()=>[...o[0]||=[n(`p`,null,[r(` PrimeVue is available for download on `),n(`a`,{href:`https://www.npmjs.com/package/primevue`},`npm registry`),r(` along with the official `),n(`a`,{href:`https://www.npmjs.com/package/@wawjs/vue-prime-nuxt-module`,target:`_blank`,rel:`noopener noreferrer`},`@wawjs/vue-prime-nuxt-module`),r(`. `)],-1)]]),_:1},16),s(v,{code:u.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var D=c(T,[[`render`,E]]),O={};function k(e,t){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[...t[0]||=[n(`p`,null,[n(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples/tree/main/nuxt-quickstart`,target:`_blank`,rel:`noopener noreferrer`},`Nuxt based samples`),r(` with different options are available at PrimeVue examples repository.`)],-1)]]),_:1},16)}var A=c(O,[[`render`,k]]),j={data(){return{code1:{basic:`
export default defineNuxtConfig({
    modules: [
        '@wawjs/vue-prime-nuxt-module'
    ],
    primevue: {
        /* Configuration */
    }
})
`}}}};function M(e,t,a,c,l,u){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,[r(`In `),n(`i`,null,`nuxt.config`),r(` file, add the `),n(`i`,null,`@wawjs/vue-prime-nuxt-module`),r(` to the modules section and define `),n(`i`,null,`primevue`),r(` object for the configuration of the module.`)],-1),s(v,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var N=c(j,[[`render`,M]]),P={},F={class:`leading-relaxed`};function I(e,t){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[4]||=n(`p`,null,`Welcome to the Prime UI Ecosystem! Once you have PrimeVue up and running, we recommend exploring the following resources to gain a deeper understanding of the library.`,-1),n(`ul`,F,[n(`li`,null,[u(p,{to:`/configuration`,class:`doc-link`},{default:m(()=>[...t[0]||=[r(`Global configuration`,-1)]]),_:1})]),n(`li`,null,[u(p,{to:`/theming/styled`,class:`doc-link`},{default:m(()=>[...t[1]||=[r(`Customization of styles`,-1)]]),_:1})]),n(`li`,null,[u(p,{to:`/passthrough`,class:`doc-link`},{default:m(()=>[...t[2]||=[r(`Pass through attributes`,-1)]]),_:1})]),n(`li`,null,[u(p,{to:`/support`,class:`doc-link`},{default:m(()=>[...t[3]||=[r(`Getting support`,-1)]]),_:1})])])]),_:1},16)}var L=c(P,[[`render`,I]]),R={data(){return{code:{basic:`
import Aura from '@wawjs/css-prime-themes/aura';

export default defineNuxtConfig({
    modules: [
        '@wawjs/vue-prime-nuxt-module'
    ],
    primevue: {
        options: {
            theme: {
                preset: Aura
            }
        }
    }
})
`}}}};function z(e,t,r,a,c,l){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,`Configure the module to use a theme like Aura.`,-1),s(v,{code:c.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var B=c(R,[[`render`,z]]),V={data(){return{code:{basic:`
<Button label="Verify" />
`}}}},H={class:`card flex justify-center`};function U(e,r,o,c,l,u){return f(),t(a,null,[s(g,d(i(e.$attrs)),{default:m(()=>[...r[0]||=[n(`p`,null,`The nuxt-primevue module registers the components automatically with tree-shaking support so you may start using them instantly.`,-1)]]),_:1},16),n(`div`,H,[s(ee,{label:`Verify`})]),s(v,{code:l.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var W=c(V,[[`render`,U]]),te={data(){return{code1:{basic:`
primevue: {
    components: {
        include: ['Button', 'DataTable']
    }
}
`},code2:{basic:`
primevue: {
    components: {
        include: '*',
        exclude: ['Galleria', 'Carousel']
    }
}
`},code3:{basic:`
primevue: {
    components: {
        exclude: []
    }
}
`},code4:{basic:`
primevue: {
    components: {
        prefix: 'Prime'
        include: ['Button', 'DataTable']    /* Used as <PrimeButton /> and <PrimeDataTable /> */
    }
}
`},code5:{basic:`
primevue: {
    components: {
        name: ({ name, as, from }) => {
            return name === 'Button' ? \`My\${name}\` : name;
        },
        include: ['Button', 'DataTable']    /* Used as <MyButton /> and <DataTable /> */
    }
}
`}}}};function G(e,t,a,c,l,u){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,[r(`When `),n(`i`,null,`autoImport`),r(` is disabled, use the `),n(`i`,null,`include`),r(` and `),n(`i`,null,`exclude`),r(` for manual registration.`)],-1),t[1]||=n(`p`,null,[r(`The components to import and register are defined with the `),n(`i`,null,`include`),r(` option using a string array. When the value is ignored or set using the `),n(`i`,null,`*`),r(` alias, all of the components are registered.`)],-1),s(v,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[2]||=n(`p`,null,[r(`In case all components are imported, particular components can still be excluded with the `),n(`i`,null,`exclude`),r(` option.`)],-1),s(v,{code:l.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[3]||=n(`p`,null,[r(`By default, for compatibility reasons, Chart and Editor components are excluded. To include them simply set the `),n(`i`,null,`exclude`),r(` option to an empty list.`)],-1),s(v,{code:l.code3,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[4]||=n(`p`,null,[r(`Use the `),n(`i`,null,`prefix`),r(` option to give a prefix to the registered component names.`)],-1),s(v,{code:l.code4,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[5]||=n(`p`,null,[r(` Component registration can be customized further by implementing the `),n(`i`,null,`name`),r(` function that gets an object representing the import metadata. `),n(`i`,null,`name`),r(` is the label of the component, `),n(`i`,null,`as`),r(` is the default export name and `),n(`i`,null,`from`),r(` is the import path. `)],-1),s(v,{code:l.code5,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var K=c(te,[[`render`,G]]),q={data(){return{code1:{basic:`
primevue: {
    composables: {
        include: ['useStyle']
    }
}
`}}}};function J(e,t,a,c,l,u){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,[r(`Determines the composables to use, when default value is ignored or set as `),n(`i`,null,`*`),r(` all composables are imported.`)],-1),s(v,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var Y=c(q,[[`render`,J]]),X={data(){return{code1:{basic:`
primevue: {
    directives: {
        include: ['Ripple', 'Tooltip']
    }
}
`},code2:{basic:`
primevue: {
    directives: {
        include: '*',
        exclude: ['Ripple']
    }
}
`},code3:{basic:`
primevue: {
    directives: {
        prefix: 'p'
        include: ['Ripple', 'Tooltip']    /* Used as v-pripple and v-ptooltip */
    }
}
`}}}};function Z(e,t,a,c,l,u){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,[r(`When `),n(`i`,null,`autoImport`),r(` is disabled, use the `),n(`i`,null,`include`),r(` and `),n(`i`,null,`exclude`),r(` for manual registration.`)],-1),t[1]||=n(`p`,null,[r(`The names of the directives to import and register are provided using the `),n(`i`,null,`include`),r(` property. When the value is ignored or set using the `),n(`i`,null,`*`),r(` alias, all of the directives are registered.`)],-1),s(v,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[2]||=n(`p`,null,`Similar to components, certain directives can be excluded and name registration can be customized.`,-1),s(v,{code:l.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),s(v,{code:l.code3,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var Q=c(X,[[`render`,Z]]),ne={data(){return{code1:{basic:`
primevue: {
    importPT: { from: '@/passthrough/mycustompt.js' }
}
`},code2:{basic:`
const MyCustomPT = {
    ...
    button: {
        root: 'my-button',
       ...
    },
    ...
}

export default MyCustomPT;
`}}}};function re(e,t,a,c,l,u){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,`Configures the global pass through import path.`,-1),s(v,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=n(`p`,null,[n(`i`,null,`mycustompt.js`),r(` file defines the configuration and exports it.`)],-1),s(v,{code:l.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var ie=c(ne,[[`render`,re]]),ae={data(){return{code1:{basic:`
primevue: {
    importTheme: { from: '@/themes/mytheme.js' },
}
`},code2:{basic:`
import { definePreset } from '@wawjs/css-prime-themes';
import Aura from '@wawjs/css-prime-themes/aura';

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

export default {
    preset: MyPreset,
    options: {
        darkModeSelector: '.p-dark'
    }
};

`}}}};function oe(e,t,a,c,l,u){return f(),o(g,d(i(e.$attrs)),{default:m(()=>[t[0]||=n(`p`,null,`Configures the theme configuration path for the customizations of a theme in styled mode.`,-1),s(v,{code:l.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=n(`p`,null,[r(`The `),n(`i`,null,`mytheme.js`),r(` file contains the theme configuration.`)],-1),s(v,{code:l.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var se=c(ae,[[`render`,oe]]),ce={data(){return{code:{basic:`
import Aura from '@wawjs/css-prime-themes/aura';

export default defineNuxtConfig({
    modules: [
        '@wawjs/vue-prime-nuxt-module'
    ],
    primevue: {
        options: {
            ripple: true,
            inputVariant: 'filled',
            theme: {
                preset: Aura,
                options: {
                    prefix: 'p',
                    darkModeSelector: 'system',
                    cssLayer: false
                }
            }
        }
    }
})
`}}}};function le(e,o,c,u,p,ee){return f(),t(a,null,[s(g,d(i(e.$attrs)),{default:m(()=>[n(`p`,null,[o[1]||=r(`Main configuration settings of PrimeVue, refer to the `,-1),s(l,{to:`/configuration`},{default:m(()=>[...o[0]||=[r(`configuration`,-1)]]),_:1}),o[2]||=r(` documentation for details.`,-1)])]),_:1},16),s(v,{code:p.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ue=c(ce,[[`render`,le]]),de={data(){return{code:{basic:`
primevue: {
    usePrimeVue: true | false
}
`}}}};function fe(e,r,o,c,l,u){return f(),t(a,null,[s(g,d(i(e.$attrs)),{default:m(()=>[...r[0]||=[n(`p`,null,`The module installs the PrimeVue plugin by default. Disable this option if you prefer to configure PrimeVue manually e.g. with a Nuxt plugin.`,-1)]]),_:1},16),s(v,{code:l.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var pe=c(de,[[`render`,fe]]),$={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`download`,label:`Download`,component:D},{id:`module`,label:`Module`,component:N},{id:`theme`,label:`Theme`,component:B},{id:`verify`,label:`Verify`,component:W},{id:`configuration`,label:`Configuration`,children:[{id:`useprimevue`,label:`usePrimeVue`,component:pe},{id:`options`,label:`options`,component:ue},{id:`autoimport`,label:`autoImport`,component:w},{id:`importpt`,label:`importPT`,component:ie},{id:`importtheme`,label:`importTheme`,component:se},{id:`components`,label:`components`,component:K},{id:`directives`,label:`directives`,component:Q},{id:`composables`,label:`composables`,component:Y}]},{id:`examples`,label:`Examples`,component:A},{id:`nextsteps`,label:`Next Steps`,component:L}]}}},me={class:`doc`},he={class:`doc-main`},ge={class:`doc-intro`},_e={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function ve(i,a,o,c,l,u){return f(),t(`div`,null,[s(x,null,{default:m(()=>[s(b,null,{default:m(()=>[...a[0]||=[r(`Install PrimeVue with Nuxt`,-1)]]),_:1}),s(y,{name:`description`,content:`Setting up PrimeVue in a Nuxt project`})]),_:1}),n(`div`,me,[n(`div`,he,[n(`div`,ge,[n(`div`,_e,[a[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Install PrimeVue with Nuxt`),n(`p`,null,`Setting up PrimeVue in a Nuxt project.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(h,{docs:l.docs},null,8,[`docs`])]),s(_,{docs:l.docs},null,8,[`docs`])])])}var ye=c($,[[`render`,ve]]);export{ye as default};