import { style } from '@wawjs/css-prime-styles/scrolltop';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: ({ props }) => ['p-scrolltop', { 'p-scrolltop-sticky': props.target !== 'window' }],
    icon: 'p-scrolltop-icon'
};

export default BaseStyle.extend({
    name: 'scrolltop',
    style,
    classes
});
