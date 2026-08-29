import { style } from '@wawjs/css-prime-styles/accordion';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-accordion p-component'
};

export default BaseStyle.extend({
    name: 'accordion',
    style,
    classes
});
