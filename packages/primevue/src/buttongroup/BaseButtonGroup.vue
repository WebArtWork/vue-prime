<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import ButtonGroupStyle from '@wawjs/vue-prime/buttongroup/style';

export default {
    name: 'BaseButtonGroup',
    extends: BaseComponent,
    style: ButtonGroupStyle,
    provide() {
        return {
            $pcButtonGroup: this,
            $parentInstance: this
        };
    }
};
</script>
