import { style } from '@wawjs/css-prime-styles/toolbar';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-toolbar p-component',
    start: 'p-toolbar-start',
    center: 'p-toolbar-center',
    end: 'p-toolbar-end'
};

export default BaseStyle.extend({
    name: 'toolbar',
    style,
    classes
});
