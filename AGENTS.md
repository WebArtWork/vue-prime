# vue-prime: agent guide

`WebArtWork/vue-prime` is the Vue UI library of App ITKP: Web Art Work's MIT-licensed continuation of the PrimeVue
v4 code, published as `@wawjs/vue-prime` and its companion packages. Docs and showcase: `https://vue-prime.webart.work`.

Rule order: `../../AGENTS.md` (workspace), `../AGENTS.md` (App ITKP, section 12 for packages), then this file.
Plan and progress: `../plans/react-vue.md`, `../roadmap.md`.

## Packages

| Folder                          | npm                                     | Published from |
| ------------------------------- | --------------------------------------- | -------------- |
| `packages/metadata`             | `@wawjs/vue-prime-metadata`             | `dist/`        |
| `packages/auto-import-resolver` | `@wawjs/vue-prime-auto-import-resolver` | `dist/`        |
| `packages/core`                 | `@wawjs/vue-prime-core`                 | `dist/`        |
| `packages/icons`                | `@wawjs/vue-prime-icons`                | `dist/`        |
| `packages/forms`                | `@wawjs/vue-prime-forms`                | `dist/`        |
| `packages/primevue`             | `@wawjs/vue-prime` (the components)     | `dist/`        |
| `packages/mcp`                  | `@wawjs/vue-prime-mcp`                  | the folder     |
| `packages/nuxt-module`          | `@wawjs/vue-prime-nuxt-module`          | the folder     |
| `packages/themes`               | `@wawjs/vue-prime-themes` (private)     | not published  |

`@wawjs/vue-prime-monorepo` is only the name of the private repository root; it is never installed. The styles come
from `@wawjs/css-prime-*` (`WebArtWork/css-prime`). `apps/showcase` is the documentation site, `apps/volt` the
Tailwind variant; both are private.

## Rules

- **Our code only.** vue-prime continues the MIT-licensed PrimeVue v4 code. Never copy code from later PrimeVue
  releases or other upstream sources; fixes and features are written here.
- **Versions follow Vue.** Every package is `3.x.y` for Vue 3 (4.5.5 was the PrimeVue version; 3.0.0 restarted the
  line). Each package has its own `minor` and `patch`; `major` waits for Vue 4 and moves every package together.
- **Dependencies** (`../AGENTS.md` section 12): our packages depend on each other with `^3`; `vue` is a peer
  `^3.5.0`; never `>=` without an upper bound. `updateInternalDependencies: "minor"`, so ranges are never edited by
  hand.
- **Safe for pre-rendering.** Components render on the server (`packages/primevue/src/ssr.spec.js`): no `window` or
  `document` during setup or render.
- **Tests.** Vitest specs next to the code (`*.spec.js`), `npm test`. Add one for every fix.
- **Docs.** Each package has `README.md`, `CHANGELOG.md` (Changesets) and `BREAKING.md`; `packages/primevue/AI.md`
  is the guide for coding agents and ships in the package.

## Pull requests and releases (agents open them, the owner merges)

1. `git switch master && git pull`, then `git switch -c <type>/<topic>`.
2. Change, add specs, update docs. `npm run format:check`, `npm run build:packages`, `npm test`,
   `npm run release:dry-run`.
3. `.changeset/<package>-<topic>.md` for each package whose shipped files changed (`.changeset/README.md`).
4. Plain conventional commit, push, `gh pr create --base master`.
5. When it is ready: `gh pr edit <n> --repo WebArtWork/vue-prime --add-reviewer @copilot`; fix each comment or reply
   with a one-line reason for skipping it.
6. Watch CI to the end; the Preview job publishes pkg.pr.new builds to try in `vue-app` or a template.
7. After the merge the Release workflow opens "chore(release): publish"; merging it publishes the changed packages
   with trusted publishing and provenance (`--tag latest`, because 3.x is lower than the old 4.5.5), tags
   `<name>@<version>` and creates GitHub releases. Agents never merge, publish or tag.
