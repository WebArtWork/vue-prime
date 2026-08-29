<script>
import BaseComponent from '@wawjs/vue-prime-core/basecomponent';
import AvatarGroupStyle from '@wawjs/vue-prime/avatargroup/style';

export default {
    name: 'BaseAvatarGroup',
    extends: BaseComponent,
    style: AvatarGroupStyle,
    provide() {
        return {
            $pcAvatarGroup: this,
            $parentInstance: this
        };
    }
};
</script>
