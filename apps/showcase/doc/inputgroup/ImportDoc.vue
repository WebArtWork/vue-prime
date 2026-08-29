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
import InputGroup from '@wawjs/vue-prime/inputgroup';
import InputGroupAddon from '@wawjs/vue-prime/inputgroupaddon';
`
            }
        };
    }
};
</script>
