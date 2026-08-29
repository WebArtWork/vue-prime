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
import Stepper from '@wawjs/vue-prime/stepper';
import StepList from '@wawjs/vue-prime/steplist';
import StepPanels from '@wawjs/vue-prime/steppanels';
import StepItem from '@wawjs/vue-prime/stepitem';
import Step from '@wawjs/vue-prime/step';
import StepPanel from '@wawjs/vue-prime/steppanel';
`
            }
        };
    }
};
</script>
