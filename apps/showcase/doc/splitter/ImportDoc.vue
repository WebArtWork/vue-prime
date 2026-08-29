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
import Splitter from '@wawjs/vue-prime/splitter';
import SplitterPanel from '@wawjs/vue-prime/splitterpanel';
`
            }
        };
    }
};
</script>
