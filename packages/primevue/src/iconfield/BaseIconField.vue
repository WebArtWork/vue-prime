<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import IconFieldStyle from '@wawjs/vue-prime/iconfield/style';

export default {
    name: 'BaseIconField',
    extends: BaseComponent,
    style: IconFieldStyle,
    provide() {
        return {
            $pcIconField: this,
            $parentInstance: this
        };
    }
};
</script>
