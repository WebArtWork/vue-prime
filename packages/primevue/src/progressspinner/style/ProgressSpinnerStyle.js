import { style } from '@wawjs/css-prime-styles/progressspinner';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-progressspinner',
    spin: 'p-progressspinner-spin',
    circle: 'p-progressspinner-circle'
};

export default BaseStyle.extend({
    name: 'progressspinner',
    style,
    classes
});
