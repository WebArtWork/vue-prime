import { style } from '@wawjs/css-prime-styles/ripple';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-ink'
};

export default BaseStyle.extend({
    name: 'ripple-directive',
    style,
    classes
});
