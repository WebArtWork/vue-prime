import { style } from '@wawjs/css-prime-styles/blockui';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-blockui'
};

export default BaseStyle.extend({
    name: 'blockui',
    style,
    classes
});
