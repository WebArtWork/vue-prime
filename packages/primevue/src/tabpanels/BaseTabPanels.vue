<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import TabPanelsStyle from '@wawjs/vue-prime/tabpanels/style';

export default {
    name: 'BaseTabPanels',
    extends: BaseComponent,
    props: {},
    style: TabPanelsStyle,
    provide() {
        return {
            $pcTabPanels: this,
            $parentInstance: this
        };
    }
};
</script>
