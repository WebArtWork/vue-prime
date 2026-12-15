# Contributing

vue-prime is the Web Art Work fork of PrimeVue, published as `@wawjs/vue-prime` and its companion packages
(`@wawjs/vue-prime-core`, `-forms`, `-icons`, `-metadata`, `-auto-import-resolver`, `-nuxt-module`, `-mcp`).

## Local setup

1. Fork and clone the repository.
2. `npm install` (Node.js 24). The packages are npm workspaces, so they use each other from this checkout.

## Scripts

- `npm run build:packages`: every package into `packages/<name>/dist`, in dependency order.
- `npm test`: the Vitest specs.
- `npm run format` and `npm run format:check`.
- `npm run release:dry-run`: what the release would publish, without publishing.
- `npm run changeset`: add a changeset interactively.

## From pull request to release

1. **Branch** from `master` (`fix/<package>-<topic>`, `feat/<package>-<topic>`).
2. **Change and test.** Add specs next to the code. Check the change in
   [vue-app](https://github.com/WebArtWork/vue-app) with the preview build (step 5) when apps can see it.
3. **Add a changeset** (`.changeset/<package>-<topic>.md`): the packages, the bump and a summary for app
   developers. A pull request that releases nothing but touches package files gets `npx changeset --empty`.
4. **Open the pull request** and fill in the template. The title is a conventional commit (`fix(forms): ...`).
5. **CI** checks the format, builds, tests, checks the changeset, runs a release dry run and publishes pkg.pr.new
   previews.
6. **Review and merge** (squash). The changesets wait on `master`.
7. **Release pull request.** The Release workflow opens or updates "chore(release): publish" with the version
   bumps and each package's `CHANGELOG.md`.
8. **Release.** Merging it publishes the changed packages (npm trusted publishing, with provenance), tags them
   (`@wawjs/vue-prime@3.1.0`) and creates a GitHub release per package.

Only the owner merges. Do not publish, tag or create a release by hand.

## Versions

The major of every package is the Vue major it supports: `3.x.y` for Vue 3. When Vue releases a new
major, all packages are released together as that major, with the changes in each package's `BREAKING.md`.
Between Vue majors there are no breaking releases. `minor` and `patch` are per package.

Packages that use each other declare it in `dependencies` with a caret range (`"@wawjs/vue-prime-core": "^3.0.0"`).
When a package needs a newer feature of another one, change both in the same pull request with a changeset for
each: the release pull request raises the range by itself.

## Files every package keeps

`README.md` for people, `AI.md` for coding agents, `BREAKING.md` and `CHANGELOG.md` (written by Changesets, never
by hand). The repository root has `AGENTS.md`, this file, the pull request template and the MIT `LICENSE.md`.
