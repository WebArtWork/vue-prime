<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import ConfirmPopupStyle from '@wawjs/vue-prime/confirmpopup/style';

export default {
    name: 'BaseConfirmPopup',
    extends: BaseComponent,
    props: {
        group: String
    },
    style: ConfirmPopupStyle,
    provide() {
        return {
            $pcConfirmPopup: this,
            $parentInstance: this
        };
    }
};
</script>
