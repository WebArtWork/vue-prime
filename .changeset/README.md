# Changesets

Every pull request that changes what a `@wawjs/vue-prime*` package ships adds one file here,
`.changeset/<package>-<topic>.md`: the bump of each changed package and one or two sentences for app developers.
Each package has its own `minor` (new components, props or exports) and `patch` (fixes, and changes to only
`README.md` or `AI.md`); `major` is used only for the next Vue major, when every package is released as
`<major>.0.0` together. On `master`, the Release workflow collects the changesets into the
"chore(release): publish" pull request; merging it publishes the changed packages. See
[changesets](https://github.com/changesets/changesets).

```md
---
'@wawjs/vue-prime': patch
---

`DataTable` keeps the sort order after the rows change.
```

The private workspace packages (`@wawjs/vue-prime-themes`, the `showcase` and `volt` apps) are never versioned or
published.
