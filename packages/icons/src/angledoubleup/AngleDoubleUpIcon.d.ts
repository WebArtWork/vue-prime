import type { DefineComponent } from '@wawjs/vue-prime-core';
import type { Icon } from '@wawjs/vue-prime-icons/baseicon';

declare class AngleDoubleUpIcon extends Icon {}

declare module 'vue' {
    export interface GlobalComponents {
        AngleDoubleUpIcon: DefineComponent<AngleDoubleUpIcon>;
    }
}

export default AngleDoubleUpIcon;
