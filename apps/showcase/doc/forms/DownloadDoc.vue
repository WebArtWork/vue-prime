<template>
    <DocSectionText v-bind="$attrs">
        <p>Forms add-on is available for download on npm registry.</p>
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
npm install @wawjs/vue-prime-forms

# Using yarn
yarn add @wawjs/vue-prime-forms

# Using pnpm
pnpm add @wawjs/vue-prime-forms
`
            }
        };
    }
};
</script>
