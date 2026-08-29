<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import StepItemStyle from '@wawjs/vue-prime/stepitem/style';

export default {
    name: 'BaseStepItem',
    extends: BaseComponent,
    props: {
        value: {
            type: [String, Number],
            default: undefined
        }
    },
    style: StepItemStyle,
    provide() {
        return {
            $pcStepItem: this,
            $parentInstance: this
        };
    }
};
</script>
