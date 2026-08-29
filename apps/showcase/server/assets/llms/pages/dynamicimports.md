# Dynamic Imports

Dynamic imports enable the loading of multiple items as needed, streamlining the import process.

## Overview

With @wawjs/vue-prime-icons for icons and primevue for components (except Editor and Chart), multiple items can be imported together.

```vue
import { Button, InputText } from '@wawjs/vue-prime'; import { SearchIcon, BellIcon } from '@wawjs/vue-prime-icons';

<script setup>
import * as PrimeVue from '@wawjs/vue-prime';

const items = [
    { as: 'Button', class: 'my-button-class' },
    { as: 'InputText', class: 'my-inputtext-class' }
};
</script>

<template>
    <component v-for="item of items" :is="PrimeVue[item.as]" :class="item.class" />
</template>
```
