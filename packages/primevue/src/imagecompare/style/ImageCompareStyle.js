import { style } from '@wawjs/css-prime-styles/imagecompare';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: 'p-imagecompare',
    slider: 'p-imagecompare-slider'
};

export default BaseStyle.extend({
    name: 'imagecompare',
    style,
    classes
});
