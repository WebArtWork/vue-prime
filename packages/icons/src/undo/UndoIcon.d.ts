import type { DefineComponent } from '@wawjs/vue-prime-core';
import type { Icon } from '@wawjs/vue-prime-icons/baseicon';

declare class UndoIcon extends Icon {}

declare module 'vue' {
    export interface GlobalComponents {
        UndoIcon: DefineComponent<UndoIcon>;
    }
}

export default UndoIcon;
