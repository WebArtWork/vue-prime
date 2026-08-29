import { style } from '@wawjs/css-prime-styles/editor';
import BaseStyle from '@wawjs/vue-prime-core/base/style';

const classes = {
    root: ({ instance }) => [
        'p-editor',
        {
            'p-invalid': instance.$invalid
        }
    ],
    toolbar: 'p-editor-toolbar',
    content: 'p-editor-content'
};

export default BaseStyle.extend({
    name: 'editor',
    style,
    classes
});
