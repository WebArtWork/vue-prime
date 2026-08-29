<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import IftaLabelStyle from '@wawjs/vue-prime/iftalabel/style';

export default {
    name: 'BaseIftaLabel',
    extends: BaseComponent,
    style: IftaLabelStyle,
    provide() {
        return {
            $pcIftaLabel: this,
            $parentInstance: this
        };
    }
};
</script>
