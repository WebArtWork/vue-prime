import { style } from '@wawjs/css-prime-styles/checkboxgroup';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-checkbox-group p-component'
};

export default BaseStyle.extend({
    name: 'checkboxgroup',
    style,
    classes
});
