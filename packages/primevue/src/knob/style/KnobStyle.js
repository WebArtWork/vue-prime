import { style } from '@wawjs/css-prime-styles/knob';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: ({ instance, props }) => [
        'p-knob p-component',
        {
            'p-disabled': props.disabled,
            'p-invalid': instance.$invalid
        }
    ],
    range: 'p-knob-range',
    value: 'p-knob-value',
    text: 'p-knob-text'
};

export default BaseStyle.extend({
    name: 'knob',
    style,
    classes
});
