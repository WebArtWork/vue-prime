<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import DynamicDialogStyle from '@wawjs/vue-prime/dynamicdialog/style';

export default {
    name: 'BaseDynamicDialog',
    extends: BaseComponent,
    props: {},
    style: DynamicDialogStyle,
    provide() {
        return {
            $pcDynamicDialog: this,
            $parentInstance: this
        };
    }
};
</script>
