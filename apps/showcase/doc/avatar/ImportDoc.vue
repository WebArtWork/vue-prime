<template>
    <DocSectionText v-bind="$attrs"></DocSectionText>
    <DocSectionCode :code="code" hideToggleCode importCode hideStackBlitz />
</template>

<script>
export default {
    data() {
        return {
            code: {
                basic: `
import Avatar from '@wawjs/vue-prime/avatar';
import AvatarGroup from '@wawjs/vue-prime/avatargroup';   //Optional for grouping
`
            }
        };
    }
};
</script>
