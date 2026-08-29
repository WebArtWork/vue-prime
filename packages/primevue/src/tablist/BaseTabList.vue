<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import TabListStyle from '@wawjs/vue-prime/tablist/style';

export default {
    name: 'BaseTabList',
    extends: BaseComponent,
    props: {},
    style: TabListStyle,
    provide() {
        return {
            $pcTabList: this,
            $parentInstance: this
        };
    }
};
</script>
