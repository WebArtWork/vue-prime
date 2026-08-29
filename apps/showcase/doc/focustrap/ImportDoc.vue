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
import FocusTrap from '@wawjs/vue-prime/focustrap';

app.directive('focustrap', FocusTrap);
`
            }
        };
    }
};
</script>
