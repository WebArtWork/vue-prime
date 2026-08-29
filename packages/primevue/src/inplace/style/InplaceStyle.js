import { style } from '@wawjs/css-prime-styles/inplace';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-inplace p-component',
    display: ({ props }) => ['p-inplace-display', { 'p-disabled': props.disabled }],
    content: 'p-inplace-content'
};

export default BaseStyle.extend({
    name: 'inplace',
    style,
    classes
});
