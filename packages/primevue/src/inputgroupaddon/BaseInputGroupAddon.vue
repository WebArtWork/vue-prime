<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import InputGroupAddonStyle from '@wawjs/vue-prime/inputgroupaddon/style';

export default {
    name: 'BaseInputGroupAddon',
    extends: BaseComponent,
    style: InputGroupAddonStyle,
    provide() {
        return {
            $pcInputGroupAddon: this,
            $parentInstance: this
        };
    }
};
</script>
