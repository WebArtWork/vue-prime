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
import Accordion from '@wawjs/vue-prime/accordion';
import AccordionPanel from '@wawjs/vue-prime/accordionpanel';
import AccordionHeader from '@wawjs/vue-prime/accordionheader';
import AccordionContent from '@wawjs/vue-prime/accordioncontent';
`
            }
        };
    }
};
</script>
