# @wawjs/vue-prime-auto-import-resolver: notes for coding agents

A resolver for `unplugin-vue-components` that turns `<Button />` or `v-tooltip` in a template into an import from
`@wawjs/vue-prime/<name>`. It reads the component and directive lists of `@wawjs/vue-prime-metadata`.

## Usage

```ts
// vite.config.ts
import Components from 'unplugin-vue-components/vite';
import { PrimeVueResolver } from '@wawjs/vue-prime-auto-import-resolver';

export default {
    plugins: [Components({ resolvers: [PrimeVueResolver()] })]
};
```

Options: `components.prefix` and `directives.prefix` (only names that start with the prefix resolve, and the prefix is
stripped before the lookup) and `resolve(meta, type)` to return your own import target.

## Rules

- Install `unplugin-vue-components` in the app: it is a build tool of the app, not a dependency of this package.
- Lookup ignores case, so `<button>` markup is never touched as long as no native tag shares a PrimeVue name. Give
  the resolver a `components.prefix` (for example `P`) when an HTML tag and a component clash.
- The resolver only knows what the metadata package lists. A new component of `@wawjs/vue-prime` appears here after
  `@wawjs/vue-prime-metadata` is updated, so keep the two on the same `3.x` line.
- Nuxt apps do not call it: `@wawjs/vue-prime-nuxt-module` registers it.
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
