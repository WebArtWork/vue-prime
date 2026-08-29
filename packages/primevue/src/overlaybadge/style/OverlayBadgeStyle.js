import { style } from '@wawjs/css-prime-styles/overlaybadge';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-overlaybadge'
};

export default BaseStyle.extend({
    name: 'overlaybadge',
    style,
    classes
});
