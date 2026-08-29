<script>
import Badge from '@wawjs/vue-prime/badge';
import OverlayBadgeStyle from '@wawjs/vue-prime/overlaybadge/style';

export default {
    name: 'OverlayBadge',
    extends: Badge,
    style: OverlayBadgeStyle,
    provide() {
        return {
            $pcOverlayBadge: this,
            $parentInstance: this
        };
    }
};
</script>
