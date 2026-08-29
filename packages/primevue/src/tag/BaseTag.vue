<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import TagStyle from '@wawjs/vue-prime/tag/style';

export default {
    name: 'BaseTag',
    extends: BaseComponent,
    props: {
        value: null,
        severity: null,
        rounded: Boolean,
        icon: String
    },
    style: TagStyle,
    provide() {
        return {
            $pcTag: this,
            $parentInstance: this
        };
    }
};
</script>
