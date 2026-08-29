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
import Terminal from '@wawjs/vue-prime/terminal';
import TerminalService from '@wawjs/vue-prime/terminalservice'
`
            }
        };
    }
};
</script>
