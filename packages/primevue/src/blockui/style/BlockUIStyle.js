import { style } from '@wawjs/css-prime-styles/blockui';
import BaseStyle from '@primevue/core/base/style';

const classes = {
    root: 'p-blockui'
};

export default BaseStyle.extend({
    name: 'blockui',
    style,
    classes
});
