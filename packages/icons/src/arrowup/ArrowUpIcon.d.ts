import type { DefineComponent } from '@wawjs/vue-prime-core';
import type { Icon } from '@wawjs/vue-prime-icons/baseicon';

declare class ArrowUpIcon extends Icon {}

declare module 'vue' {
    export interface GlobalComponents {
        ArrowUpIcon: DefineComponent<ArrowUpIcon>;
    }
}

export default ArrowUpIcon;
