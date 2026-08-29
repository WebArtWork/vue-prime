<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import FluidStyle from '@wawjs/vue-prime/fluid/style';

export default {
    name: 'BaseFluid',
    extends: BaseComponent,
    style: FluidStyle,
    provide() {
        return {
            $pcFluid: this,
            $parentInstance: this
        };
    }
};
</script>
