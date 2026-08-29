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
import TreeTable from '@wawjs/vue-prime/treetable';
import Column from '@wawjs/vue-prime/column';
`
            }
        };
    }
};
</script>
