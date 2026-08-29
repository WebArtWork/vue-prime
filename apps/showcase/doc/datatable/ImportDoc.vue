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
import DataTable from '@wawjs/vue-prime/datatable';
import Column from '@wawjs/vue-prime/column';
import ColumnGroup from '@wawjs/vue-prime/columngroup';   // optional
import Row from '@wawjs/vue-prime/row';                   // optional
`
            }
        };
    }
};
</script>
