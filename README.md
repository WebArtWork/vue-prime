# vue-prime

**An MIT-licensed Vue 3 UI component library continuing from the PrimeVue v4 codebase.**

### About vue-prime

vue-prime is an independent, free and open-source Vue UI library maintained by Web Art Work and contributors.

The project continues development from the MIT-licensed PrimeVue v4.5.5 codebase and will remain MIT licensed.

### Why this project exists

We love and greatly appreciate the work created by the PrimeVue team and community over the years.

**We hoped to see PrimeVue continue as an open-source MIT-licensed project. When that direction changed, we decided to continue the final MIT-licensed v4 codebase independently as vue-prime.**

Our goal is to preserve and build upon the substantial work already contributed by the PrimeVue team and community instead of starting another Vue UI library from zero.

vue-prime continues exclusively from the MIT-licensed PrimeVue v4 codebase and does not use any later, differently licensed source code.

### Project direction

Our initial goals are to:

- Bring the PrimeVue v4.5.5 codebase forward to the current Vue 3 ecosystem.
- Maintain compatibility with future Vue and Nuxt releases.
- Fix bugs and improve existing components.
- Continue developing the component library and its documentation.
- Keep the project free and open source under the MIT license.
- Welcome community contributions.

### Current status

vue-prime supports Vue 3.5+ as a continuation of the final MIT-licensed PrimeVue v4 codebase, and shares its styling foundation with [css-prime](https://github.com/WebArtWork/css-prime), the Web Art Work continuation of the PrimeUIX styles.

### Installation

```bash
npm install @wawjs/vue-prime
```

```js
import { createApp } from 'vue';
import PrimeVue from '@wawjs/vue-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

const app = createApp(App);

app.use(PrimeVue, { theme: { preset: Aura } });
```

Components are imported from subpath specifiers:

```js
import Button from '@wawjs/vue-prime/button';
```

### Documentation

The documentation site is published at [webartwork.github.io/vue-prime](https://webartwork.github.io/vue-prime/).

### Development

This repository uses npm workspaces. With a supported Node.js version installed:

```bash
npm install
npm run dev
```

Useful commands include:

- `npm run build`
- `npm run build:packages`
- `npm run format:check`

### Origin & attribution

- Based on [PrimeVue v4.5.5](https://github.com/primefaces/primevue).
- Original PrimeVue work remains attributed to its original authors and contributors.
- vue-prime modifications and ongoing development are maintained by Web Art Work and contributors.
- All legally required original copyright and license notices are retained.

We are grateful to everyone who contributed to PrimeVue over the years. vue-prime would not exist without that work.

### Related projects

- [css-prime](https://github.com/WebArtWork/css-prime) — continuation of the PrimeUIX styling packages.
- [ngx-prime](https://github.com/WebArtWork/ngx-prime) — continuation of PrimeNG for Angular.

### License

**MIT License**

vue-prime continues from the MIT-licensed PrimeVue v4 codebase and retains all required original copyright and license notices.

See [LICENSE.md](LICENSE.md).

### Trademark notice

PrimeVue, PrimeTek, and related names and trademarks belong to their respective owners.

vue-prime is an independent project and is not affiliated with, sponsored by, or endorsed by PrimeTek.
