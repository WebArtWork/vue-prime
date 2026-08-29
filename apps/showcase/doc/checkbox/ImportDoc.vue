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
import Checkbox from '@wawjs/vue-prime/checkbox';
import CheckboxGroup from '@wawjs/vue-prime/checkboxgroup';
`
            }
        };
    }
};
</script>
