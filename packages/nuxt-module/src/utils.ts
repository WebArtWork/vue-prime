import { createStyleAsString } from '@wawjs/css-prime-utils/dom';
import { isFunction } from '@wawjs/css-prime-utils/object';
import type { MetaType } from '@wawjs/vue-prime-metadata';
import type { ConstructsType, ResolvePathOptions } from './types';

export const Utils = {
    object: {
        getName(item: MetaType, options: ConstructsType) {
            return isFunction(options?.name) ? options.name(item) : `${options.prefix}${item.name}`;
        },
        getPath(fn: any, options: ResolvePathOptions) {
            return isFunction(fn) ? fn(options) : options.from;
        },
        createStyleAsString(css: string, options = { name: '' }) {
            const { name, ...rest } = options;

            return createStyleAsString(css, { 'data-primevue-style-id': name, ...rest });
        }
    }
};
