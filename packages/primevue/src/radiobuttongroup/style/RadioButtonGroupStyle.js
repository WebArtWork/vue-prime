import { style } from '@wawjs/css-prime-styles/radiobuttongroup';
import BaseStyle from '@primevue/core/base/style';

const classes = {
    root: 'p-radiobutton-group p-component'
};

export default BaseStyle.extend({
    name: 'radiobuttongroup',
    style,
    classes
});
