# vue-prime Nuxt Module

Nuxt module for [@wawjs/vue-prime](https://github.com/WebArtWork/vue-prime), the independent MIT-licensed Vue 3 UI component library continuing from the PrimeVue v4 codebase.

- [Documentation](https://webartwork.github.io/vue-prime/nuxt/)

## Quick setup

```bash
npm install @wawjs/vue-prime @wawjs/vue-prime-nuxt-module
```

```ts
export default defineNuxtConfig({
    modules: ['@wawjs/vue-prime-nuxt-module'],
    primevue: {
        options: {
            theme: 'none'
        }
    }
});
```

## License

MIT — see [LICENSE.md](./LICENSE.md).
