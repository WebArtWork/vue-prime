<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import InputIconStyle from '@wawjs/vue-prime/inputicon/style';

export default {
    name: 'BaseInputIcon',
    extends: BaseComponent,
    style: InputIconStyle,
    props: {
        class: null
    },
    provide() {
        return {
            $pcInputIcon: this,
            $parentInstance: this
        };
    }
};
</script>
