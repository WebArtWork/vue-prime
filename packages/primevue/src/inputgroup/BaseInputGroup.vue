<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import InputGroupStyle from '@wawjs/vue-prime/inputgroup/style';

export default {
    name: 'BaseInputGroup',
    extends: BaseComponent,
    style: InputGroupStyle,
    provide() {
        return {
            $pcInputGroup: this,
            $parentInstance: this
        };
    }
};
</script>
