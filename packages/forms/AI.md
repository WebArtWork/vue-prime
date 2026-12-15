# @wawjs/vue-prime-forms: notes for coding agents

The `Form` and `FormField` components and the `useForm` composable of `@wawjs/vue-prime`, with schema resolvers.

## Usage

```vue
<script setup>
import Form from '@wawjs/vue-prime/form';
import InputText from '@wawjs/vue-prime/inputtext';
import { zodResolver } from '@wawjs/vue-prime-forms/resolvers/zod';
import { z } from 'zod';

const resolver = zodResolver(z.object({ email: z.string().email() }));
</script>

<template>
    <Form v-slot="$form" :resolver @submit="({ valid, values }) => valid && save(values)">
        <InputText name="email" type="email" autocomplete="email" />
        <small v-if="$form.email?.invalid">{{ $form.email.error?.message }}</small>
        <button type="submit">Send</button>
    </Form>
</template>
```

`Form` emits `submit` and `reset`; its default slot gets the field states plus `register`, `valid` and `reset`.

## Rules

- Resolvers are separate entries: `.../resolvers/zod`, `yup`, `joi`, `superstruct`, `valibot`. They re-export
  `@wawjs/css-prime-forms`. Install only the schema library you use; none is a dependency of this package.
- Give each input a `name`: the form tracks fields by it.
- A field with `novalidate` in its options is not registered.
- Validation is not a server check. Validate again on the back end.
- Depends on `@wawjs/vue-prime-core` and `@wawjs/css-prime-forms`; keep it on the same `3.x` as `@wawjs/vue-prime`.
- Breaking changes: `BREAKING.md`. Changes: `CHANGELOG.md`.
