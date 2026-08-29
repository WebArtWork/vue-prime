import BaseDirective from '@wawjs/vue-prime-core/basedirective';
import AnimateOnScrollStyle from '@wawjs/vue-prime/animateonscroll/style';

const BaseAnimateOnScroll = BaseDirective.extend({
    style: AnimateOnScrollStyle
});

export default BaseAnimateOnScroll;
