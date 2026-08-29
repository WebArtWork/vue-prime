import{Nt as e,Q as t,R as n,d as r,p as i,r as a,u as o,v as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./BJe5RCUZ.js";import{t as d}from"./BDNMzG2s.js";import{s as f,t as p}from"#entry";import{n as m,r as h,t as g}from"./BGi-knRH.js";import{t as _}from"./BJ_cuMFF.js";import{n as v,r as y,t as ee}from"./YJ0vMrr-.js";import{t as b}from"./DL-XYGXz.js";var x={data(){return{code1:{basic:`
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
`}}}};function S(i,a,d,f,p,m){let h=u,g=b,_=y;return n(),r(_,e(c(i.$attrs)),{default:t(()=>[o(`p`,null,[a[1]||=s(` The `,-1),l(h,{to:`/autoimport`},{default:t(()=>[...a[0]||=[s(`auto import`,-1)]]),_:1}),a[2]||=s(` feature registers components automatically with tree shaking support. Defaults to `,-1),a[3]||=o(`i`,null,`true`,-1),a[4]||=s(`, when disabled use include/exclude options of `,-1),a[5]||=o(`i`,null,`components`,-1),a[6]||=s(` and `,-1),a[7]||=o(`i`,null,`directives`,-1),a[8]||=s(` for manual registration. `,-1)]),l(g,{code:p.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[9]||=o(`p`,null,[s(`Use the `),o(`i`,null,`prefix`),s(` in `),o(`i`,null,`components`),s(` and `),o(`i`,null,`directives`),s(` to add a prefix for registration.`)],-1),l(g,{code:p.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var C=d(x,[[`render`,S]]),w={data(){return{code:{basic:`
# Using npm
npm install primevue @wawjs/css-prime-themes
npm install --save-dev @wawjs/vue-prime-nuxt-module

# Using yarn
yarn add primevue @wawjs/css-prime-themes
yarn add --dev @wawjs/vue-prime-nuxt-module

# Using pnpm
pnpm add primevue @wawjs/css-prime-themes
pnpm add -D @wawjs/vue-prime-nuxt-module
`}}}};function T(r,u,d,f,p,m){let h=y,g=b;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` PrimeVue is available for download on `),o(`a`,{href:`https://www.npmjs.com/package/primevue`},`npm registry`),s(` along with the official `),o(`a`,{href:`https://www.npmjs.com/package/@wawjs/vue-prime-nuxt-module`,target:`_blank`,rel:`noopener noreferrer`},`@wawjs/vue-prime-nuxt-module`),s(`. `)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var E=d(w,[[`render`,T]]),D={};function O(i,a){let l=y;return n(),r(l,e(c(i.$attrs)),{default:t(()=>[...a[0]||=[o(`p`,null,[o(`a`,{href:`https://github.com/WebArtWork/vue-prime-examples/tree/main/nuxt-quickstart`,target:`_blank`,rel:`noopener noreferrer`},`Nuxt based samples`),s(` with different options are available at PrimeVue examples repository.`)],-1)]]),_:1},16)}var k=d(D,[[`render`,O]]),A={data(){return{code1:{basic:`
export default defineNuxtConfig({
    modules: [
        '@wawjs/vue-prime-nuxt-module'
    ],
    primevue: {
        /* Configuration */
    }
})
`}}}};function j(i,a,u,d,f,p){let m=b,h=y;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(`In `),o(`i`,null,`nuxt.config`),s(` file, add the `),o(`i`,null,`@wawjs/vue-prime-nuxt-module`),s(` to the modules section and define `),o(`i`,null,`primevue`),s(` object for the configuration of the module.`)],-1),l(m,{code:f.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var M=d(A,[[`render`,j]]),N={},P={class:`leading-relaxed`};function F(i,a){let d=u,f=y;return n(),r(f,e(c(i.$attrs)),{default:t(()=>[a[4]||=o(`p`,null,`Welcome to the Prime UI Ecosystem! Once you have PrimeVue up and running, we recommend exploring the following resources to gain a deeper understanding of the library.`,-1),o(`ul`,P,[o(`li`,null,[l(d,{to:`/configuration`,class:`doc-link`},{default:t(()=>[...a[0]||=[s(`Global configuration`,-1)]]),_:1})]),o(`li`,null,[l(d,{to:`/theming/styled`,class:`doc-link`},{default:t(()=>[...a[1]||=[s(`Customization of styles`,-1)]]),_:1})]),o(`li`,null,[l(d,{to:`/passthrough`,class:`doc-link`},{default:t(()=>[...a[2]||=[s(`Pass through attributes`,-1)]]),_:1})]),o(`li`,null,[l(d,{to:`/support`,class:`doc-link`},{default:t(()=>[...a[3]||=[s(`Getting support`,-1)]]),_:1})])])]),_:1},16)}var I=d(N,[[`render`,F]]),L={data(){return{code:{basic:`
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
`}}}};function R(i,a,s,u,d,f){let p=b,m=y;return n(),r(m,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,`Configure the module to use a theme like Aura.`,-1),l(p,{code:d.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var z=d(L,[[`render`,R]]),B={data(){return{code:{basic:`
<Button label="Verify" />
`}}}},V={class:`card flex justify-center`};function H(r,s,u,d,f,m){let h=y,g=p,_=b;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...s[0]||=[o(`p`,null,`The nuxt-primevue module registers the components automatically with tree-shaking support so you may start using them instantly.`,-1)]]),_:1},16),o(`div`,V,[l(g,{label:`Verify`})]),l(_,{code:f.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var U=d(B,[[`render`,H]]),W={data(){return{code1:{basic:`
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
`}}}};function G(i,a,u,d,f,p){let m=b,h=y;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(`When `),o(`i`,null,`autoImport`),s(` is disabled, use the `),o(`i`,null,`include`),s(` and `),o(`i`,null,`exclude`),s(` for manual registration.`)],-1),a[1]||=o(`p`,null,[s(`The components to import and register are defined with the `),o(`i`,null,`include`),s(` option using a string array. When the value is ignored or set using the `),o(`i`,null,`*`),s(` alias, all of the components are registered.`)],-1),l(m,{code:f.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[2]||=o(`p`,null,[s(`In case all components are imported, particular components can still be excluded with the `),o(`i`,null,`exclude`),s(` option.`)],-1),l(m,{code:f.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[3]||=o(`p`,null,[s(`By default, for compatibility reasons, Chart and Editor components are excluded. To include them simply set the `),o(`i`,null,`exclude`),s(` option to an empty list.`)],-1),l(m,{code:f.code3,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[4]||=o(`p`,null,[s(`Use the `),o(`i`,null,`prefix`),s(` option to give a prefix to the registered component names.`)],-1),l(m,{code:f.code4,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[5]||=o(`p`,null,[s(` Component registration can be customized further by implementing the `),o(`i`,null,`name`),s(` function that gets an object representing the import metadata. `),o(`i`,null,`name`),s(` is the label of the component, `),o(`i`,null,`as`),s(` is the default export name and `),o(`i`,null,`from`),s(` is the import path. `)],-1),l(m,{code:f.code5,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var K=d(W,[[`render`,G]]),te={data(){return{code1:{basic:`
primevue: {
    composables: {
        include: ['useStyle']
    }
}
`}}}};function q(i,a,u,d,f,p){let m=b,h=y;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(`Determines the composables to use, when default value is ignored or set as `),o(`i`,null,`*`),s(` all composables are imported.`)],-1),l(m,{code:f.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var J=d(te,[[`render`,q]]),Y={data(){return{code1:{basic:`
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
`}}}};function X(i,a,u,d,f,p){let m=b,h=y;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(`When `),o(`i`,null,`autoImport`),s(` is disabled, use the `),o(`i`,null,`include`),s(` and `),o(`i`,null,`exclude`),s(` for manual registration.`)],-1),a[1]||=o(`p`,null,[s(`The names of the directives to import and register are provided using the `),o(`i`,null,`include`),s(` property. When the value is ignored or set using the `),o(`i`,null,`*`),s(` alias, all of the directives are registered.`)],-1),l(m,{code:f.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[2]||=o(`p`,null,`Similar to components, certain directives can be excluded and name registration can be customized.`,-1),l(m,{code:f.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),l(m,{code:f.code3,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var Z=d(Y,[[`render`,X]]),Q={data(){return{code1:{basic:`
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
`}}}};function ne(i,a,u,d,f,p){let m=b,h=y;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,`Configures the global pass through import path.`,-1),l(m,{code:f.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=o(`p`,null,[o(`i`,null,`mycustompt.js`),s(` file defines the configuration and exports it.`)],-1),l(m,{code:f.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var re=d(Q,[[`render`,ne]]),ie={data(){return{code1:{basic:`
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

`}}}};function ae(i,a,u,d,f,p){let m=b,h=y;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,`Configures the theme configuration path for the customizations of a theme in styled mode.`,-1),l(m,{code:f.code1,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=o(`p`,null,[s(`The `),o(`i`,null,`mytheme.js`),s(` file contains the theme configuration.`)],-1),l(m,{code:f.code2,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var oe=d(ie,[[`render`,ae]]),se={data(){return{code:{basic:`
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
`}}}};function ce(r,u,d,p,m,h){let g=f,_=y,v=b;return n(),i(a,null,[l(_,e(c(r.$attrs)),{default:t(()=>[o(`p`,null,[u[1]||=s(`Main configuration settings of PrimeVue, refer to the `,-1),l(g,{to:`/configuration`},{default:t(()=>[...u[0]||=[s(`configuration`,-1)]]),_:1}),u[2]||=s(` documentation for details.`,-1)])]),_:1},16),l(v,{code:m.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var le=d(se,[[`render`,ce]]),ue={data(){return{code:{basic:`
primevue: {
    usePrimeVue: true | false
}
`}}}};function de(r,s,u,d,f,p){let m=y,h=b;return n(),i(a,null,[l(m,e(c(r.$attrs)),{default:t(()=>[...s[0]||=[o(`p`,null,`The module installs the PrimeVue plugin by default. Disable this option if you prefer to configure PrimeVue manually e.g. with a Nuxt plugin.`,-1)]]),_:1},16),l(h,{code:f.code,importCode:``,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var fe=d(ue,[[`render`,de]]),pe={components:{DocCopyMarkdown:_},data(){return{docs:[{id:`download`,label:`Download`,component:E},{id:`module`,label:`Module`,component:M},{id:`theme`,label:`Theme`,component:z},{id:`verify`,label:`Verify`,component:U},{id:`configuration`,label:`Configuration`,children:[{id:`useprimevue`,label:`usePrimeVue`,component:fe},{id:`options`,label:`options`,component:le},{id:`autoimport`,label:`autoImport`,component:C},{id:`importpt`,label:`importPT`,component:re},{id:`importtheme`,label:`importTheme`,component:oe},{id:`components`,label:`components`,component:K},{id:`directives`,label:`directives`,component:Z},{id:`composables`,label:`composables`,component:J}]},{id:`examples`,label:`Examples`,component:k},{id:`nextsteps`,label:`Next Steps`,component:I}]}}},$={class:`doc`},me={class:`doc-main`},he={class:`doc-intro`},ge={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function _e(e,r,a,c,u,d){let f=h,p=m,y=g,b=_,x=v,S=ee;return n(),i(`div`,null,[l(y,null,{default:t(()=>[l(f,null,{default:t(()=>[...r[0]||=[s(`Install PrimeVue with Nuxt`,-1)]]),_:1}),l(p,{name:`description`,content:`Setting up PrimeVue in a Nuxt project`})]),_:1}),o(`div`,$,[o(`div`,me,[o(`div`,he,[o(`div`,ge,[r[1]||=o(`div`,{class:`flex-1`},[o(`h1`,null,`Install PrimeVue with Nuxt`),o(`p`,null,`Setting up PrimeVue in a Nuxt project.`)],-1),l(b,{docType:`page`,class:`flex-shrink-0`})])]),l(x,{docs:u.docs},null,8,[`docs`])]),l(S,{docs:u.docs},null,8,[`docs`])])])}var ve=d(pe,[[`render`,_e]]);export{ve as default};