<script>
import BaseInput from '@wawjs/vue-prime-core/baseinput';
import TextareaStyle from '@wawjs/vue-prime/textarea/style';

export default {
    name: 'BaseTextarea',
    extends: BaseInput,
    props: {
        autoResize: Boolean
    },
    style: TextareaStyle,
    provide() {
        return {
            $pcTextarea: this,
            $parentInstance: this
        };
    }
};
</script>
