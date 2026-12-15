import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

// Specs run against the sources (the workspace links resolve @wawjs/vue-prime* to packages/*/src), in jsdom for
// components and in Node for server rendering (`// @vitest-environment node` in the file).
export default defineConfig({
    plugins: [vue()],
    test: {
        environment: 'jsdom',
        include: ['packages/*/src/**/*.spec.{js,ts}', 'scripts/**/*.spec.mjs']
    }
});
