import type { DynamicDialogInstance, DynamicDialogOptions } from '@wawjs/vue-prime/dynamicdialogoptions';

export declare function useDialog(): {
    open: (content: any, options?: DynamicDialogOptions) => DynamicDialogInstance;
};
