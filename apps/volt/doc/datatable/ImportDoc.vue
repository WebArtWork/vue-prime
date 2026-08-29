<template>
    <DocSectionText v-bind="$attrs" />
    <DocSectionCode :code="code" lang="script" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const code = ref(`import DataTable from '@/volt/DataTable.vue';
import Column from '@wawjs/vue-prime/column';
import ColumnGroup from '@wawjs/vue-prime/columngroup';  // optional
import Row from '@wawjs/vue-prime/row';          // optional
`);
</script>
