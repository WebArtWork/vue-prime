import { style } from '@wawjs/css-prime-styles/inputgroup';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-inputgroup'
};

export default BaseStyle.extend({
    name: 'inputgroup',
    style,
    classes
});
