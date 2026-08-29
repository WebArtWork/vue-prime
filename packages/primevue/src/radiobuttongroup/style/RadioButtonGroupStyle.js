import { style } from '@wawjs/css-prime-styles/radiobuttongroup';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-radiobutton-group p-component'
};

export default BaseStyle.extend({
    name: 'radiobuttongroup',
    style,
    classes
});
