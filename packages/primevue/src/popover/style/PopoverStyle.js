import { style } from '@wawjs/css-prime-styles/popover';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-popover p-component',
    content: 'p-popover-content'
};

export default BaseStyle.extend({
    name: 'popover',
    style,
    classes
});
