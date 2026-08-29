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
import Tabs from '@wawjs/vue-prime/tabs';
import TabList from '@wawjs/vue-prime/tablist';
import Tab from '@wawjs/vue-prime/tab';
import TabPanels from '@wawjs/vue-prime/tabpanels';
import TabPanel from '@wawjs/vue-prime/tabpanel';
`
            }
        };
    }
};
</script>
