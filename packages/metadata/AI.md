# @wawjs/vue-prime-metadata: notes for coding agents

The list of components, composables and directives of `@wawjs/vue-prime` as data. Tools read it to know what exists
and where to import it from; it has no runtime code of its own.

## What is inside

- `components`, `directives`, `composables`: arrays of `MetaType` (`name`, `as`, `from`, `use`).
- `toMeta(list)`: fills `as` with the name and `from` with `@wawjs/vue-prime/<lowercased name>`.

```ts
import { components } from '@wawjs/vue-prime-metadata';

components.find((c) => c.name === 'Button')?.from; // '@wawjs/vue-prime/button'
```

## Rules

- It feeds `@wawjs/vue-prime-auto-import-resolver` and `@wawjs/vue-prime-nuxt-module`. Add a new component of
  `@wawjs/vue-prime` to `src/components/index.ts` in the same pull request, or auto import will not find it.
- Entry names are the PascalCase component names; `from` is the lower-cased entry of the main package.
- It depends on nothing, so it is the first package built and published.
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
