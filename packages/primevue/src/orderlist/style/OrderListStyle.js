import { style } from '@wawjs/css-prime-styles/orderlist';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-orderlist p-component',
    controls: 'p-orderlist-controls'
};

export default BaseStyle.extend({
    name: 'orderlist',
    style,
    classes
});
