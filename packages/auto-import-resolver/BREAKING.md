# Breaking changes of @wawjs/vue-prime-auto-import-resolver

Breaking changes wait for the next Vue major; each one is listed here under the version that brings it.

## 3.0.0

The version line restarts at `3.0.0` to follow the Vue major; the code is the same as `4.5.5`.

- `npm install @wawjs/vue-prime-auto-import-resolver` installs `3.x` again (npm `latest`). An app that pinned `4.5.5` moves to `^3.0.0`.
- Our packages depend on each other with `^3.0.0`, so an app must not mix `4.5.5` and `3.x` packages.
- `vue` is a peer `^3.5.0` where the package needs Vue.
