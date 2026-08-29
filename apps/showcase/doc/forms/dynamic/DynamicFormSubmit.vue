<template>
    <Button type="submit" :severity :label />
</template>

<script setup>
import Button from '@wawjs/vue-prime/button';

const props = defineProps({
    severity: {
        type: String,
        default: 'secondary'
    },
    label: {
        type: String,
        default: 'Submit'
    }
});
</script>
