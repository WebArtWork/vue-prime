<script>
import BaseEditableHolder from '@wawjs/vue-prime-core/baseeditableholder';
import RadioButtonGroupStyle from '@wawjs/vue-prime/radiobuttongroup/style';

export default {
    name: 'BaseRadioButtonGroup',
    extends: BaseEditableHolder,
    style: RadioButtonGroupStyle,
    provide() {
        return {
            $pcRadioButtonGroup: this,
            $parentInstance: this
        };
    }
};
</script>
