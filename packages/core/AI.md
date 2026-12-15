# @wawjs/vue-prime-core: notes for coding agents

The shared runtime of `@wawjs/vue-prime`: base classes, the `PrimeVue` plugin and its config, the service bus and the
style and id helpers. Components of `@wawjs/vue-prime` and its companion packages build on it. It depends on nothing
of ours except `@wawjs/css-prime-*`, so it is the lowest layer.

## What is inside

- `Base`, `BaseComponent`, `BaseDirective`, `BaseEditableHolder`, `BaseInput` (and `BaseStyle`): extend these to
  write a component or directive with pass-through (`pt`), theming and `unstyled` support.
- `PrimeVue` (`config`) and `PrimeVueService`: the plugin installed with `app.use(PrimeVue, options)`.
- `useStyle`, `useId`, `useAttrSelector`, `Api` and `utils`.

Each is its own entry (`@wawjs/vue-prime-core/basecomponent`, `.../config`, `.../usestyle`), and the root export
re-exports them all.

## Rules

- Apps rarely import this package. An app uses `@wawjs/vue-prime`, which re-exports `PrimeVue`, `useStyle` and the
  rest. Import from `@wawjs/vue-prime-core` only when you write your own component on top of `BaseComponent`.
- A lower package never imports a higher one: do not import `@wawjs/vue-prime`, `-forms` or `-icons` from here.
- `vue` is a peer dependency (`^3.5.0`). Never install a second Vue.
- Keep one copy of the package in an app (the same `3.x`), so the plugin, the service and the styles share state.
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
