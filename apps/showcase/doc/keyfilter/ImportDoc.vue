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
import KeyFilter from '@wawjs/vue-prime/keyfilter';

app.directive('keyfilter', KeyFilter);
`
            }
        };
    }
};
</script>
