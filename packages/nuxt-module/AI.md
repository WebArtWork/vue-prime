# @wawjs/vue-prime-nuxt-module: notes for coding agents

The Nuxt module of `@wawjs/vue-prime`. It registers the `PrimeVue` plugin on the client and the server, auto imports
components, directives and composables, and loads styles and the theme.

## Usage

```bash
npm install @wawjs/vue-prime @wawjs/vue-prime-nuxt-module
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
    modules: ['@wawjs/vue-prime-nuxt-module'],
    primevue: {
        options: { theme: 'none' }
    }
});
```

Options (`ModuleOptions` in `src/types.d.ts`): `usePrimeVue`, `autoImport`, `loadStyles`, `importTheme`, `importPT`,
`options` (the `PrimeVue` config: theme, `unstyled`, ripple), and `components`, `directives`, `composables` with
`prefix`, `include`, `exclude` and `name`.

## Rules

- Auto import uses `@wawjs/vue-prime-auto-import-resolver` and the lists of `@wawjs/vue-prime-metadata`. `Editor`
  and `Chart` are excluded by default because they need extra packages: import them yourself.
- With a theme set (and `unstyled` off) the module adds `@wawjs/vue-prime-themes` and `@wawjs/css-prime-themes` to
  `build.transpile`. The app installs the theme package it uses; the module does not depend on it.
- The module's `configKey` in `src/module.ts` is `@wawjs/vue-prime`, while the README and the playground configure
  it under `primevue`. If options are ignored, check which key Nuxt reads before changing either.
- Nuxt 3 and 4 (`compatibility.nuxt` is `>=3.0.0`). Vue stays a peer of `@wawjs/vue-prime`.
- Published from this folder (`dist` built by `nuxt-module-build`), not from a `dist/` copy like most packages.
- Test changes in `playground/` (`npm run dev` inside the package).
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
