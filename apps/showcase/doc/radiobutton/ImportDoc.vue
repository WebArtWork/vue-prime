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
import RadioButton from '@wawjs/vue-prime/radiobutton';
import RadioButtonGroup from '@wawjs/vue-prime/radiobuttongroup';
`
            }
        };
    }
};
</script>
