import { style } from '@wawjs/css-prime-styles/buttongroup';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-buttongroup p-component'
};

export default BaseStyle.extend({
    name: 'buttongroup',
    style,
    classes
});
