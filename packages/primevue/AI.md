# @wawjs/vue-prime: notes for coding agents

Vue 3 UI components (80+), the Vue UI library of App ITKP. Versions follow Vue: `3.x.y` needs Vue `^3.5.0`.

## Setup

```ts
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

createApp(App)
    .use(PrimeVue, { theme: { preset: Aura } })
    .mount('#app');
```

Import each component from its own entry, so the bundle holds only what the page uses:

```ts
import Button from '@wawjs/vue-prime/button';
import Select from '@wawjs/vue-prime/select';
```

## Rules

- Prefer the component's props and slots; style it with Tailwind through `pt` (pass-through) or `unstyled`, not by
  overriding its internal classes.
- Components render on the server, so they work in pre-rendered sites (vite-ssg). Browser-only work of an app stays
  in `onMounted`.
- Forms: `v-model` on inputs, labels with `for`, the right `type`, `inputmode` and `autocomplete` on `InputText`.
- Overlays (`Dialog`, `Menu` with `popup`, `Select`) append to the body; give phones a full screen or bottom sheet
  form where the App ITKP rules ask for it.
- Do not install `primevue`: `@wawjs/vue-prime` replaces it. Its companion packages are `@wawjs/vue-prime-icons`,
  `@wawjs/vue-prime-forms`, `@wawjs/vue-prime-nuxt-module` and `@wawjs/vue-prime-auto-import-resolver`.
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
