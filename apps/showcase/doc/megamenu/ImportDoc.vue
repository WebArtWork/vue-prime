<template>
    <DocSectionText v-bind="$attrs" />
    <DocSectionCode :code="code" hideToggleCode importCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
import MegaMenu from '@wawjs/vue-prime/megamenu';
`
            }
        };
    }
};
</script>
