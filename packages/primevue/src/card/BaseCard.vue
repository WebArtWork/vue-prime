<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import CardStyle from '@wawjs/vue-prime/card/style';

export default {
    name: 'BaseCard',
    extends: BaseComponent,
    style: CardStyle,
    provide() {
        return {
            $pcCard: this,
            $parentInstance: this
        };
    }
};
</script>
