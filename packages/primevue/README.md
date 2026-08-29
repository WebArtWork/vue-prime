[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# @wawjs/vue-prime

**An MIT-licensed Vue 3 UI component library continuing from the PrimeVue v4 codebase.**

vue-prime is an independent, free and open-source Vue UI library maintained by [Web Art Work](https://github.com/WebArtWork) and contributors. It continues development from the MIT-licensed PrimeVue v4.5.5 codebase and will remain MIT licensed.

Documentation and interactive demos: [webartwork.github.io/vue-prime](https://webartwork.github.io/vue-prime/)

## Installation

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

## Origin & attribution

Based on [PrimeVue v4.5.5](https://github.com/primefaces/primevue). Original PrimeVue work remains attributed to its original authors and contributors, and all required copyright and license notices are retained.

PrimeVue, PrimeTek, and related names and trademarks belong to their respective owners. vue-prime is an independent project and is not affiliated with, sponsored by, or endorsed by PrimeTek.

## License

MIT — see [LICENSE.md](./LICENSE.md).
