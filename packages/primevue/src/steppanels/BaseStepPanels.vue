<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import StepPanelsStyle from '@wawjs/vue-prime/steppanels/style';

export default {
    name: 'BaseStepPanels',
    extends: BaseComponent,
    style: StepPanelsStyle,
    provide() {
        return {
            $pcStepPanels: this,
            $parentInstance: this
        };
    }
};
</script>
