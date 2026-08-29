import type { DefineComponent } from '@wawjs/vue-prime-core';
import type { Icon } from '@wawjs/vue-prime-icons/baseicon';

declare class SearchMinusIcon extends Icon {}

declare module 'vue' {
    export interface GlobalComponents {
        SearchMinusIcon: DefineComponent<SearchMinusIcon>;
    }
}

export default SearchMinusIcon;
