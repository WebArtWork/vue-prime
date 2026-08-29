<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import StepListStyle from '@wawjs/vue-prime/steplist/style';

export default {
    name: 'BaseStepList',
    extends: BaseComponent,
    style: StepListStyle,
    provide() {
        return {
            $pcStepList: this,
            $parentInstance: this
        };
    }
};
</script>
