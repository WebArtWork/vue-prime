import type { DefineComponent } from '@wawjs/vue-prime-core';
import type { Icon } from '@wawjs/vue-prime-icons/baseicon';

declare class AngleDoubleRightIcon extends Icon {}

declare module 'vue' {
    export interface GlobalComponents {
        AngleDoubleRightIcon: DefineComponent<AngleDoubleRightIcon>;
    }
}

export default AngleDoubleRightIcon;
