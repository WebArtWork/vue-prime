# @wawjs/vue-prime-icons: notes for coding agents

SVG icon components for `@wawjs/vue-prime` (`CheckIcon`, `ChevronDownIcon`, `SearchIcon`, about 50 in all). Each
extends `BaseIcon`, so it takes `label`, `spin`, `pt` and the usual attributes.

## Usage

```vue
<script setup>
import SearchIcon from '@wawjs/vue-prime-icons/search';
</script>

<template>
    <SearchIcon label="Search" />
</template>
```

Every icon has its own entry named after the lower-cased icon (`.../check`, `.../angledoubleleft`, `.../eyeslash`).
`BaseIcon` is at `.../baseicon`. Components of `@wawjs/vue-prime` use these icons, so apps get them with it.

## Rules

- Import each icon from its entry, never from a barrel, so the bundle keeps only the icons the page uses.
- An icon with no `label` is hidden from screen readers (decorative). Give a `label` when the icon is the only
  content of a button, or put the text in the button's `aria-label`.
- Colour comes from `currentColor`: set it with Tailwind text classes, not with `fill`.
- A new icon is a folder `src/<name>/<Name>Icon.vue` with its `.d.ts`, plus the `exports` entry in `package.json`.
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
