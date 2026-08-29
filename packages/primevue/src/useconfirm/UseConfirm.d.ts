import type { ConfirmationOptions } from '@wawjs/vue-prime/confirmationoptions';

export declare function useConfirm(): {
    require: (option: ConfirmationOptions) => void;
    close: () => void;
};
