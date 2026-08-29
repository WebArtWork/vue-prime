import { style } from '@wawjs/css-prime-styles/inputotp';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-inputotp p-component',
    pcInputText: 'p-inputotp-input'
};

export default BaseStyle.extend({
    name: 'inputotp',
    style,
    classes
});
