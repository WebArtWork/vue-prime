<script>
import BaseInput from '@wawjs/vue-prime-core/baseinput';
import InputTextStyle from '@wawjs/vue-prime/inputtext/style';

export default {
    name: 'BaseInputText',
    extends: BaseInput,
    style: InputTextStyle,
    provide() {
        return {
            $pcInputText: this,
            $parentInstance: this
        };
    }
};
</script>
