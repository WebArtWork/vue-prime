<script>
import BaseEditableHolder from '@wawjs/vue-prime-core/baseeditableholder';
import CheckboxGroupStyle from '@wawjs/vue-prime/checkboxgroup/style';

export default {
    name: 'BaseCheckboxGroup',
    extends: BaseEditableHolder,
    style: CheckboxGroupStyle,
    provide() {
        return {
            $pcCheckboxGroup: this,
            $parentInstance: this
        };
    }
};
</script>
