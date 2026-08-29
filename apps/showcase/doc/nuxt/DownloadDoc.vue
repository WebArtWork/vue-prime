<template>
    <DocSectionText v-bind="$attrs">
        <p>
            PrimeVue is available for download on <a href="https://www.npmjs.com/package/primevue">npm registry</a> along with the official
            <a href="https://www.npmjs.com/package/@wawjs/vue-prime-nuxt-module" target="_blank" rel="noopener noreferrer">@wawjs/vue-prime-nuxt-module</a>.
        </p>
    </DocSectionText>
    <DocSectionCode :code="code" hideToggleCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
# Using npm
npm install primevue @wawjs/css-prime-themes
npm install --save-dev @wawjs/vue-prime-nuxt-module

# Using yarn
yarn add primevue @wawjs/css-prime-themes
yarn add --dev @wawjs/vue-prime-nuxt-module

# Using pnpm
pnpm add primevue @wawjs/css-prime-themes
pnpm add -D @wawjs/vue-prime-nuxt-module
`
            }
        };
    }
};
</script>
