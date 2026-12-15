## What changes for apps

<!--
Written for the developers of apps that use a @wawjs/vue-prime package: what they get, what they need to do.
The changeset repeats it in one or two sentences; that text goes into CHANGELOG.md and the GitHub release.
-->

## Components

<!-- For example `Select`, `DataTable`, and the packages they are in. -->

## Migration

<!-- Steps apps must take, or "None". A breaking change waits for the next Vue major and updates BREAKING.md. -->

None.

## How it was tested

<!-- Specs next to the code, the pkg.pr.new preview build installed in vue-app, browser checks. -->

## Checklist

- [ ] A changeset describes the change for apps (`.changeset/<package>-<topic>.md`), or this pull request releases nothing.
- [ ] `npm run format:check`, `npm run build:packages`, `npm test` and `npm run release:dry-run` pass.
- [ ] The package `README.md` (and `AI.md` of `@wawjs/vue-prime`) are updated where the setup changed, and `BREAKING.md` for a breaking change.
